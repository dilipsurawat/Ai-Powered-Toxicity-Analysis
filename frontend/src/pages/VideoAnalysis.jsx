
import { useRef, useState } from "react";
import {
  Upload,
  Video,
  Play,
  Pause,
  Trash2,
  RefreshCw,
  FileVideo,
  ShieldCheck,
  ShieldAlert,
  Loader2,
  Copy,
  Download,
  AlertCircle,
} from "lucide-react";
import { analyzeVideo } from "../services/api";

export default function VideoAnalysis() {
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [showTranscript, setShowTranscript] = useState(true);

  const selectVideo = (selectedFile) => {
    if (!selectedFile) return;

    if (!selectedFile.type.startsWith("video/")) {
      setError("Please select a valid video file.");
      return;
    }

    // Previous video preview URL cleanup
    if (preview) URL.revokeObjectURL(preview);

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
    setResult(null);
    setError("");
    setIsPlaying(false);
  };

  const removeVideo = () => {
    if (preview) URL.revokeObjectURL(preview);

    setFile(null);
    setPreview("");
    setResult(null);
    setError("");
    setIsPlaying(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const togglePlayback = () => {
    if (!videoRef.current) return;

    if (videoRef.current.paused) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await analyzeVideo(file);
      setResult(response);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
        "Video analysis failed. Please check your backend connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const copyTranscript = async () => {
    if (!result?.transcript) return;

    try {
      await navigator.clipboard.writeText(result.transcript);
    } catch {
      setError("Unable to copy transcript.");
    }
  };

  const downloadReport = () => {
    if (!result) return;

    const report = {
      file: file?.name,
      analysis: result,
    };

    const blob = new Blob(
      [JSON.stringify(report, null, 2)],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "video-moderation-report.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const isToxic = result?.toxicity_detected;

  return (
    <div className="min-h-screen bg-[#F8F5F2] p-4 md:p-7">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#8B6A43]">
            <Video size={17} />
            CONTENT MODERATION / VIDEO
          </div>

          <h1 className="text-3xl font-bold text-[#4B0715]">
            Video Intelligence
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            Upload, review and analyze video audio for toxic content.
          </p>
        </div>

        {/* Upload and Preview */}
        <div className="grid gap-6 lg:grid-cols-2">

          {/* Upload */}
          <div className="rounded-2xl border border-[#eadfd7] bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-[#4B0715]">
                  Upload Video
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Select a video for moderation analysis
                </p>
              </div>
              <FileVideo className="text-[#8B6A43]" size={25} />
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => selectVideo(e.target.files?.[0])}
            />

            {!file ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  selectVideo(e.dataTransfer.files?.[0]);
                }}
                className={`flex min-h-72 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition ${
                  isDragging
                    ? "border-[#8B6A43] bg-[#f8eee8]"
                    : "border-[#dfcfc4] bg-[#FCFAF8] hover:border-[#8B6A43]"
                }`}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="mb-4 rounded-full bg-[#f3e8e3] p-5">
                  <Upload size={30} className="text-[#4B0715]" />
                </div>

                <h3 className="font-semibold text-[#4B0715]">
                  Drag & Drop your video
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  or browse files from your device
                </p>

                <button
                  type="button"
                  className="mt-5 rounded-lg bg-[#4B0715] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#3B0710]"
                >
                  Browse Video
                </button>

                <p className="mt-4 text-xs text-gray-400">
                  Select a supported video file
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-xl bg-[#FCFAF8] p-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-[#f3e8e3] p-3">
                      <FileVideo className="text-[#4B0715]" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#4B0715]">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-[#8B6A43] py-2.5 text-sm font-semibold text-[#4B0715] hover:bg-[#FCFAF8]"
                  >
                    <RefreshCw size={16} />
                    Change Video
                  </button>

                  <button
                    onClick={removeVideo}
                    className="flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Video Preview */}
          <div className="rounded-2xl border border-[#eadfd7] bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-[#4B0715]">
                  Video Preview
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Review your video before analysis
                </p>
              </div>
              <Play className="text-[#8B6A43]" size={24} />
            </div>

            <div className="flex min-h-72 items-center justify-center overflow-hidden rounded-xl bg-[#21151A]">
              {preview ? (
                <video
                  ref={videoRef}
                  src={preview}
                  controls
                  className="max-h-72 w-full"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />
              ) : (
                <div className="text-center text-white/60">
                  <Video size={45} className="mx-auto mb-3" />
                  <p className="text-sm">Video preview will appear here</p>
                </div>
              )}
            </div>

            {preview && (
              <button
                onClick={togglePlayback}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#F8F5F2] py-3 text-sm font-semibold text-[#4B0715] hover:bg-[#f0e8e1]"
              >
                {isPlaying ? <Pause size={17} /> : <Play size={17} />}
                {isPlaying ? "Pause Video" : "Play Video"}
              </button>
            )}
          </div>
        </div>

        {/* Analyze Button */}
        <div className="rounded-2xl bg-[#4B0715] p-6 text-white shadow-md">
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
            <div>
              <h2 className="text-xl font-bold">Ready to Analyze?</h2>
              <p className="mt-1 text-sm text-white/70">
                Our AI will extract speech and check the transcript for toxicity.
              </p>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={!file || loading}
              className="flex min-w-52 items-center justify-center gap-2 rounded-xl bg-[#D6A45C] px-7 py-3.5 font-bold text-[#3B0710] transition hover:bg-[#e7b976] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={19} />
                  Analyzing...
                </>
              ) : (
                <>
                  <ShieldCheck size={19} />
                  Analyze Video
                </>
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle size={20} className="shrink-0" />
            {error}
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="space-y-6">

            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-bold text-[#4B0715]">
                  Moderation Report
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Analysis results from your uploaded video
                </p>
              </div>

              <button
                onClick={downloadReport}
                className="flex items-center justify-center gap-2 rounded-lg border border-[#8B6A43] px-4 py-2.5 text-sm font-semibold text-[#4B0715] hover:bg-white"
              >
                <Download size={17} />
                Download Report
              </button>
            </div>

            {/* Status */}
            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[#eadfd7] bg-white p-6 shadow-sm">
                <p className="text-sm text-gray-500">Moderation Status</p>

                <div className="mt-4 flex items-center gap-3">
                  {isToxic ? (
                    <ShieldAlert size={35} className="text-red-600" />
                  ) : (
                    <ShieldCheck size={35} className="text-green-600" />
                  )}

                  <div>
                    <h3 className={`text-2xl font-bold ${
                      isToxic ? "text-red-600" : "text-green-600"
                    }`}>
                      {isToxic ? "Toxic Content Detected" : "Non-Toxic Content"}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      Based on the video transcript analysis
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#eadfd7] bg-white p-6 shadow-sm">
                <p className="text-sm text-gray-500">Detected Categories</p>
                <h3 className="mt-3 text-3xl font-bold text-[#4B0715]">
                  {result.detected_categories?.length ?? 0}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  Categories identified by the model
                </p>
              </div>
            </div>

            {/* Category results */}
            {result.results && (
              <div className="rounded-2xl border border-[#eadfd7] bg-white p-6 shadow-sm">
                <h3 className="mb-5 font-bold text-[#4B0715]">
                  Toxicity Category Breakdown
                </h3>

                <div className="space-y-5">
                  {result.results.map((item) => (
                    <div key={item.category}>
                      <div className="mb-2 flex justify-between gap-3 text-sm">
                        <span className="font-medium capitalize text-[#4B0715]">
                          {item.category.replaceAll("_", " ")}
                        </span>
                        <span className="font-semibold text-[#8B6A43]">
                          {item.percentage ?? (item.probability * 100).toFixed(2)}%
                        </span>
                      </div>

                      <div className="h-2.5 overflow-hidden rounded-full bg-[#F1EAE5]">
                        <div
                          className="h-full rounded-full bg-[#8B6A43] transition-all duration-700"
                          style={{
                            width: `${Math.min(
                              100,
                              item.percentage ?? item.probability * 100
                            )}%`,
                          }}
                        />
                      </div>

                      <p className="mt-1 text-xs text-gray-400">
                        Prediction: {item.prediction ?? "Not available"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Transcript */}
            <div className="rounded-2xl border border-[#eadfd7] bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-[#4B0715]">
                    Extracted Audio Transcript
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">
                    Speech recognized from the uploaded video
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={copyTranscript}
                    disabled={!result.transcript}
                    className="flex items-center gap-2 rounded-lg border border-[#eadfd7] px-3 py-2 text-xs font-semibold text-[#4B0715] disabled:opacity-40"
                  >
                    <Copy size={15} />
                    Copy
                  </button>

                  <button
                    onClick={() => setShowTranscript(!showTranscript)}
                    className="rounded-lg bg-[#F8F5F2] px-3 py-2 text-xs font-semibold text-[#4B0715]"
                  >
                    {showTranscript ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {showTranscript && (
                <div className="mt-5 rounded-xl bg-[#FCFAF8] p-5 text-sm leading-7 text-gray-700">
                  {result.transcript || "No transcript was returned by the API."}
                </div>
              )}
            </div>

            <p className="text-xs text-gray-400">
              Model predictions are automated indicators and may require human review.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

