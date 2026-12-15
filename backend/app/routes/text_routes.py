
from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field


router = APIRouter()


class TextAnalyzeRequest(BaseModel):

    text: str = Field(
        min_length=1,
        max_length=10000
    )

    threshold: float = Field(
        default=0.5,
        ge=0.0,
        le=1.0
    )


@router.post("/analyze")
def analyze_text(
    payload: TextAnalyzeRequest,
    request: Request
):

    try:
        predictor = request.app.state.text_predictor

        result = predictor.predict(
            text=payload.text,
            threshold=payload.threshold
        )

        return result

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Text analysis failed: {str(error)}"
        )
