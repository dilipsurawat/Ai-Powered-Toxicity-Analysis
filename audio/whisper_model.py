from pathlib import Path

import whisper

class WhispeModel:
    """convert speech to text into using the whisper """

    def __init__(self,model_name: str = "tiny"):

        self.model_name = model_name
        self.model = whisper.load_model(model_name)

    def transcribe(self,audio_path) -> str:
        audio_path = Path(audio_path)

        if not audio_path.exists():
            raise FileNotFoundError(f"Audio file not found:{audio_path}")

        result = self.model.transcribe(str(audio_path),fp16=False) # ye transcribe fun built in whisper fun he not we create above

        return result.get("text","").strip()
    