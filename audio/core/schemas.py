from dataclasses import dataclass, field
from pathlib import Path

@dataclass 
class VideoInput:
    path: Path


@dataclass
class VideoMetadata:
    path:str
    duration: float
    fps:float
    width:int
    height:int


@dataclass
class  FrameResult:
    frame_path: list[Path] = field(default_factory=list)

@dataclass
class AudioResult:
    audio_path : Path | None = None


    


