
import os
import re
import string
import pickle
import tempfile
from pathlib import Path

import numpy as np
import nltk
import speech_recognition as sr

from nltk.corpus import stopwords
from nltk.tokenize import word_tokenize
from nltk.stem import PorterStemmer

from moviepy.editor import VideoFileClip


PROJECT_ROOT = Path(__file__).resolve().parents[3]

VIDEO_MODEL_DIR = PROJECT_ROOT / "models" / "video"

MODEL_PATH = VIDEO_MODEL_DIR / "Toxic_lightgbm_model.pkl"
VECTORIZER_PATH = VIDEO_MODEL_DIR / "Toxic_tfidf_vectorizer.pkl"

LABEL_COLUMNS = [
    "toxic",
    "severe_toxic",
    "obscene",
    "threat",
    "insult",
    "identity_hate"
]


class VideoToxicityPredictor:

    def __init__(self):

        if not MODEL_PATH.exists():
            raise FileNotFoundError(
                f"Video model not found: {MODEL_PATH}"
            )

        if not VECTORIZER_PATH.exists():
            raise FileNotFoundError(
                f"TF-IDF vectorizer not found: {VECTORIZER_PATH}"
            )

        print("Loading video toxicity models...")

        # Load trusted friend-provided pickle files
        with open(MODEL_PATH, "rb") as file:
            self.model = pickle.load(file)

        with open(VECTORIZER_PATH, "rb") as file:
            self.vectorizer = pickle.load(file)

        # Check model output count
        if len(self.model.estimators_) != len(LABEL_COLUMNS):
            raise ValueError(
                "Video model must contain six classifiers."
            )

        print("Video models loaded successfully!")

    @staticmethod
    def expand_contractions(text):

        contractions = {
            "can't": "cannot",
            "won't": "will not",
            "n't": " not",
            "'ll": " will",
            "'ve": " have",
            "'s": " is",
            "'re": " are",
            "'d": " would",
            "'m": " am"
        }

        for contraction, expansion in contractions.items():
            text = text.replace(contraction, expansion)

        return text

    @classmethod
    def clean_text(cls, text):

        text = text.lower()
        text = cls.expand_contractions(text)

        tokens = word_tokenize(text)

        tokens = [
            re.sub(r"[^a-zA-Z]", "", word)
            for word in tokens
        ]

        tokens = [
            word for word in tokens
            if word not in string.punctuation
        ]

        stop_words = set(stopwords.words("english"))

        tokens = [
            word for word in tokens
            if word not in stop_words
        ]

        tokens = [
            word for word in tokens
            if not word.isdigit()
        ]

        stemmer = PorterStemmer()

        tokens = [
            stemmer.stem(word)
            for word in tokens
        ]

        return " ".join(tokens)

    def predict_transcript(self, transcript, threshold=0.5):

        if not transcript or not transcript.strip():
            raise ValueError(
                "No speech transcript was generated."
            )

        cleaned_text = self.clean_text(transcript)

        if not cleaned_text.strip():
            raise ValueError(
                "Transcript became empty after preprocessing."
            )

        # Same saved TF-IDF vectorizer used during training
        transformed_text = self.vectorizer.transform(
            [cleaned_text]
        )

        # Six independent classifier probabilities
        probabilities = self.model.predict_proba(
            transformed_text
        )[0]
     
        results = []

        for label, probability in zip(
            LABEL_COLUMNS,
            probabilities
        ):

            probability = float(probability)

            results.append({
                "category": label,
                "probability": round(probability, 4),
                "percentage": round(probability * 100, 2),
                "prediction": (
                    "Toxic"
                    if probability > threshold
                    else "Non-toxic"
                )
            })

        detected_categories = [
            item["category"]
            for item in results
            if item["probability"] > threshold
        ]

        return {
            "toxicity_detected": len(detected_categories) > 0,
            "detected_categories": detected_categories,
            "results": results
        }

    @staticmethod
    def speech_to_text(audio_path):

        recognizer = sr.Recognizer()

        with sr.AudioFile(audio_path) as source:

            audio_data = recognizer.record(source)

        transcript = recognizer.recognize_google(
            audio_data
        )

        return transcript

    def analyze_video(self, video_path, threshold=0.4):

        if not os.path.isfile(video_path):
            raise FileNotFoundError("Video file not found.")

        temp_audio_path = None
        video = None

        try:
            # Create temporary WAV file
            with tempfile.NamedTemporaryFile(
                suffix=".wav",
                delete=False
            ) as temp_audio:

                temp_audio_path = temp_audio.name

            # Extract audio from video
            video = VideoFileClip(video_path)

            if video.audio is None:
                raise ValueError(
                    "Uploaded video does not contain audio."
                )

            video.audio.write_audiofile(
                temp_audio_path,
                fps=16000,
                nbytes=2,
                codec="pcm_s16le",
                logger=None
            )

            video.close()
            video = None

            # Speech to text
            transcript = self.speech_to_text(
                temp_audio_path
            )

            # Text toxicity prediction
            prediction = self.predict_transcript(
                transcript,
                threshold
            )

            return {
                "transcript": transcript,
                "model": "LightGBM + TF-IDF",
                "threshold": threshold,
                **prediction
            }

        finally:

            if video is not None:
                video.close()

            if temp_audio_path and os.path.exists(
                temp_audio_path
            ):
                os.remove(temp_audio_path)
