# project ke path, frame interval , limits our featre model setting ek jagah rakhata hai 
from pathlib import Path

PROJECT_ROOT = Path(_file_).resolve().parent.parent

DATA_DIR = PROJECT_ROOT / "data"
RAW_DATA_DIR = DATA_DIR / "raw"
PROCESSED_DATA_DIR = DATA_DIR / "processed"

JIGSAW_DIR = RAW_DATA_DIR / "jigsaw"
JIGSAW_TRAIN_FILE = JIGSAW_DIR / "train.csv"

INPUT_DIR = DATA_DIR / "inputs"
OUTPUT_DIR = DATA_DIR / "outputs"
TEMP_DIR = DATA_DIR / "temp"

MODEL_DIR = PROJECT_ROOT / "models"

FRAME_INTERVAL_SECONDS = 2.0
MAX_FRAMES = 10

for directory in (
    RAW_DATA_DIR,
    PROCESSED_DATA_DIR,
    INPUT_DIR,
    OUTPUT_DIR,
    TEMP_DIR,
    MODEL_DIR,
):
    directory.mkdir(parents=True, exist_ok=True)
    













