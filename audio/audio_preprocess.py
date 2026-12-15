from pathlib import Path
import librosa

import numpy as np 

class AudioPreprocessor:
    """loads and preprocesses audio for audio models."""

    def __init__(self,sample_rate:int = 16000):
        self.sample_rate = sample_rate

    def load(self, audio_path:Path) -> tuple[np.ndarray,int]:
        audio_path = Path(audio_path)

        if not audio_path :
            raise FileNotFoundError(f"Audio file is not found: {audio_path}")

        wave, sample_rate = librosa(str(audio_path),sr=self.sample_rate,mono=True,)

        return wave, sample_rate

    def get_duration(self,audio_path:Path) -> float:
        waveform, sample_rate = self.load(audio_path)

        return len(waveform) / sample_rate
                                               