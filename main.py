from pathlib import path 

from core.config import (INPUT_DIR, TEMP_DIR, FRAME_INTERVAL_SECONDS, MAX_FRAMES,)
from core.hardware import get_device_info
from video.video_processor import VideoProcessor 
from video.frame_sampler import FrameSampler

def process_video(video_path:path) -> None:

    print('\n=== Ai moderiation pipeline ===')

    print("hardware: ", get_device_info())

    processor = VideoProcessor(video_path)

    metadata = processor.get_metadata()

    print('\n video:')
    print("Duration:",round(metadata.duration, 2),
          "seconds")
    print("fps", round(metadata.fps,2))
    print("resolution", metadata.width, 'X', metadata.height)
    print("frames" , metadata.frame_count)

    sampler = FrameSampler(interval_seconds=FRAME_INTERVAL_SECONDS, max_frames=MAX_FRAMES)

    frame_result = sampler.extract(video_path=video_path, output_dir=TEMP_DIR/ "frames")

    print("\n Extrexted frames:", len(frame_result.frame_path))

    for frame in frame_result.frame_path:
        print("frame")

if __name__ == "__main__":

    video_files = list(INPUT_DIR.glob("*.mp4"))

    if not video_files:
        print(f"put an mp4 video inside :{INPUT_DIR}") 

    else:
        process_video(video_files[0])


