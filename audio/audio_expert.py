# used for gunshot  explosion sream glass glass breaking 
from pathlib import Path
from audio.audio_preprocess import AudioPreprocessor

class AudioExpert:
    """Analyzes non-speach audio events."""

    def __init__(self):
        self.preprocessor = AudioPreprocessor()

    def analyze(self, audio_path: Path) -> dict:
        waveform ,sample_rate = self.preproces.load(audio_path) 

        duration = len(waveform) / sample_rate

        return {'duration': duration,
                "sample_rate":sample_rate,
                "status":"ready_for_audio_model"}