
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.services.text_expert import TextToxicityPredictor
from app.services.video_expert import VideoToxicityPredictor

from app.routes.text_routes import router as text_router
from app.routes.video_routes import router as video_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("Loading AI models...")

    # Load Text Toxicity Model
    app.state.text_predictor = TextToxicityPredictor()
    print("Text model loaded successfully.")

    # Load Video Toxicity Model
    app.state.video_predictor = VideoToxicityPredictor()
    print("Video model loaded successfully.")

    print("All AI models are ready.")

    yield

    print("Application shutting down...")


app = FastAPI(
    title="AI Toxicity Detection API",
    description="Text and Video Toxicity Detection using Machine Learning and Deep Learning",
    version="1.0.0",
    lifespan=lifespan
)


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Root Route
@app.get("/")
async def root():
    return {
        "message": "AI Toxicity Detection API is running",
        "text_endpoint": "/api/text/analyze",
        "video_endpoint": "/api/video/analyze",
        "docs": "/docs"
    }


# Health Check
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "text_model_loaded": hasattr(app.state, "text_predictor"),
        "video_model_loaded": hasattr(app.state, "video_predictor")
    }


# Register API Routes
app.include_router(
    text_router,
    prefix="/api/text",
    tags=["Text Toxicity"]
)

app.include_router(
    video_router,
    prefix="/api/video",
    tags=["Video Toxicity"]
)
