
import os
import tempfile

from pathlib import Path

from fastapi import APIRouter, UploadFile, File, HTTPException, Request, Form


router = APIRouter()

ALLOWED_EXTENSIONS = {
    ".mov",
    ".mp4",
    ".avi",
    ".mkv",
    ".webm"
}


@router.post("/analyze")
async def analyze_video(
    request: Request,
    video: UploadFile = File(...),
    threshold: float = Form(0.5)
):

    extension = Path(video.filename or "").suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Unsupported video format."
        )

    if not 0 <= threshold <= 1:
        raise HTTPException(
            status_code=400,
            detail="Threshold must be between 0 and 1."
        )

    temp_video_path = None

    try:

        # Save uploaded video temporarily
        with tempfile.NamedTemporaryFile(
            suffix=extension,
            delete=False
        ) as temp_video:

            temp_video_path = temp_video.name

            while chunk := await video.read(1024 * 1024):
                temp_video.write(chunk)

        predictor = request.app.state.video_predictor

        result = predictor.analyze_video(
            temp_video_path,
            threshold
        )

        return {
            "filename": video.filename,
            **result
        }

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"Video analysis failed: {str(error)}"
        )

    finally:

        await video.close()

        if temp_video_path and os.path.exists(
            temp_video_path
        ):
            os.remove(temp_video_path)
