
import axios from "axios";

// Common backend connection
export const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// Text Toxicity Analysis
export const analyzeText = async (text) => {
  try {
    const response = await api.post("/api/text/analyze", {
      text,
    });

    return response.data;
  } catch (error) {
    console.error("Text API Error:", error.response?.data || error.message);
    throw error;
  }
};

// Video Toxicity Analysis
export const analyzeVideo = async (videoFile, threshold = 0.5) => {
  if (!videoFile) {
    throw new Error("Please select a video first.");
  }

  const formData = new FormData();

  // Must match FastAPI parameter: video
  formData.append("video", videoFile);

  // Must match FastAPI Form parameter: threshold
  formData.append("threshold", String(threshold));

  try {
    const response = await api.post(
      "/api/video/analyze",
      formData
    );

    return response.data;
  } catch (error) {
    console.error("Video API Error:", error.response?.data || error.message);
    throw error;
  }
};
