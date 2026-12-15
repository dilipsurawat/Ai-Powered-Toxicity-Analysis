
from pathlib import Path

import torch
from transformers import (
    AutoTokenizer,
    AutoModelForSequenceClassification
)


# Project root directory
# AI-Moderation/
PROJECT_ROOT = Path(__file__).resolve().parents[3]

# Saved trained model directory
MODEL_DIR = PROJECT_ROOT / "models" / "text" / "best_model"


# Exact label order from your training notebook
LABEL_COLUMNS = [
    "toxic",
    "severe_toxic",
    "obscene",
    "threat",
    "insult",
    "identity_hate"
]


class TextToxicityPredictor:

    def __init__(self):

        # Select available device
        self.device = torch.device(
            "cuda" if torch.cuda.is_available() else "cpu"
        )

        # Check saved model directory
        if not MODEL_DIR.exists():
            raise FileNotFoundError(
                f"Model directory not found: {MODEL_DIR}"
            )

        print("Loading Text Toxicity Model...")

        # Load saved tokenizer
        self.tokenizer = AutoTokenizer.from_pretrained(
            str(MODEL_DIR),
            local_files_only=True
        )

        # Load saved DistilBERT model
        self.model = AutoModelForSequenceClassification.from_pretrained(
            str(MODEL_DIR),
            local_files_only=True
        )

        # Check label count
        if self.model.config.num_labels != len(LABEL_COLUMNS):
            raise ValueError(
                "Model output count does not match label count."
            )

        self.model.to(self.device)
        self.model.eval()

        print("Text Model loaded successfully!")
        print("Device:", self.device)


    @torch.inference_mode()
    def predict(self, text: str, threshold: float = 0.5):

        if not isinstance(text, str) or not text.strip():
            raise ValueError("Please provide valid text.")

        if not 0 <= threshold <= 1:
            raise ValueError("Threshold must be between 0 and 1.")

        # Tokenization: same max_length as training
        inputs = self.tokenizer(
            text.strip(),
            truncation=True,
            padding=True,
            max_length=128,
            return_tensors="pt"
        )

        # Move inputs to CPU/GPU
        inputs = {
            key: value.to(self.device)
            for key, value in inputs.items()
        }

        # Model prediction
        outputs = self.model(**inputs)

        # Multi-label probabilities
        probabilities = torch.sigmoid(
            outputs.logits
        )[0].cpu().tolist()

        # Prepare category-wise result
        predictions = []

        for label, probability in zip(
            LABEL_COLUMNS,
            probabilities
        ):

            is_toxic = probability >= threshold

            predictions.append({
                "category": label,
                "probability": round(probability, 4),
                "percentage": round(probability * 100, 2),
                "prediction": (
                    "Toxic" if is_toxic else "Non-toxic"
                )
            })

        detected_categories = [
            item["category"]
            for item in predictions
            if item["probability"] >= threshold
        ]

        return {
            "text": text,
            "model": "DistilBERT",
            "threshold": threshold,
            "toxicity_detected": len(detected_categories) > 0,
            "detected_categories": detected_categories,
            "results": predictions
        }
