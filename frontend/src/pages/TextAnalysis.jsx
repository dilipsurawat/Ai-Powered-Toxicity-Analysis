
import { useState } from "react";
import {
  FileText,
  ShieldCheck,
  ShieldAlert,
  AlertCircle,
  LoaderCircle,
  RotateCcw,
  BrainCircuit,
  Info,
  CheckCircle2,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { analyzeText } from "../services/api";

const categoryInfo = {
  toxic: {
    label: "Toxic",
    description: "Generally harmful, abusive or disrespectful language.",
  },
  severe_toxic: {
    label: "Severe Toxic",
    description: "Extremely aggressive or highly abusive language.",
  },
  obscene: {
    label: "Obscene",
    description: "Profane or sexually explicit language.",
  },
  threat: {
    label: "Threat",
    description: "Language that expresses an intention to cause harm.",
  },
  insult: {
    label: "Insult",
    description: "Language that attacks or demeans another person.",
  },
  identity_hate: {
    label: "Identity Hate",
    description: "Hateful language targeting a group or identity.",
  },
};

function TextAnalysis() {
  const [text, setText] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!text.trim()) {
      setError("Please enter some text before starting analysis.");
      return;
    }

    setLoading(true);
    setError("");
    setAnalysis(null);

    try {
      const data = await analyzeText(text.trim());
      setAnalysis(data);
    } catch (err) {
      const detail = err.response?.data?.detail;

      setError(
        typeof detail === "string"
          ? detail
          : detail
            ? JSON.stringify(detail)
            : "Unable to connect to the AI server. Please check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setText("");
    setAnalysis(null);
    setError("");
  };

  const results = analysis?.results || [];

  const highestResult = results.length
    ? results.reduce((highest, current) =>
        current.percentage > highest.percentage ? current : highest
      )
    : null;

  const detectedCategories = analysis?.detected_categories || [];

  const chartData = results.map((item) => ({
    category: categoryInfo[item.category]?.label || item.category,
    percentage: item.percentage,
  }));

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#A17B55]">
          <FileText size={17} />
          CONTENT MODERATION / TEXT
        </div>

        <h1 className="text-2xl font-bold text-[#21151A] sm:text-3xl">
          Text Intelligence
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
          Analyze written content with AI and identify potentially harmful
          language across six toxicity categories.
        </p>
      </section>

      {/* Text input */}
      <section className="rounded-2xl border border-[#EAE2DC] bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-xl bg-[#F7EEEE] p-3 text-[#4B0715]">
            <FileText size={22} />
          </div>

          <div>
            <h2 className="font-bold text-[#21151A]">
              Enter Content for Analysis
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              Paste or type the text you want to check.
            </p>
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your text here to analyze its toxicity..."
          rows={7}
          className="w-full resize-y rounded-xl border border-[#EAE2DC] bg-[#FAF8F6] p-4 text-sm leading-7 text-[#21151A] outline-none transition placeholder:text-gray-400 focus:border-[#7A182B] focus:ring-2 focus:ring-[#7A182B]/10"
        />

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-gray-400">
            {text.length} characters
          </p>

          <p className="text-xs text-gray-400">
            AI-powered multi-label classification
          </p>
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={handleAnalyze}
            disabled={loading || !text.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4B0715] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#651326] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <ShieldCheck size={18} />
                Analyze Content
              </>
            )}
          </button>

          <button
            onClick={handleReset}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#EAE2DC] px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-[#F8F5F2] disabled:opacity-50"
          >
            <RotateCcw size={17} />
            Reset
          </button>
        </div>
      </section>

      {/* Loading state */}
      {loading && (
        <div className="rounded-2xl border border-[#EAE2DC] bg-white p-10 text-center">
          <LoaderCircle
            size={36}
            className="mx-auto animate-spin text-[#7A182B]"
          />
          <h3 className="mt-4 font-semibold text-[#21151A]">
            Analyzing your content
          </h3>
          <p className="mt-2 text-sm text-gray-500">
            The AI model is evaluating six toxicity categories.
          </p>
        </div>
      )}

      {/* Results */}
      {analysis && !loading && (
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-[#A17B55]">
                ANALYSIS REPORT
              </p>
              <h2 className="mt-1 text-xl font-bold text-[#21151A]">
                Your Analysis Results
              </h2>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-[#F7EEEE] px-3 py-2 text-xs font-semibold text-[#4B0715]">
              <BrainCircuit size={16} />
              {analysis.model || "AI Model"}
            </div>
          </div>

          {/* Overall result */}
          <div
            className={`overflow-hidden rounded-2xl border p-5 sm:p-7 ${
              analysis.toxicity_detected
                ? "border-red-200 bg-red-50"
                : "border-green-200 bg-green-50"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className={`rounded-2xl p-3 ${
                    analysis.toxicity_detected
                      ? "bg-red-100 text-red-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {analysis.toxicity_detected ? (
                    <ShieldAlert size={30} />
                  ) : (
                    <ShieldCheck size={30} />
                  )}
                </div>

                <div>
                  <p className="text-sm text-gray-600">
                    Overall moderation status
                  </p>

                  <h3
                    className={`mt-1 text-2xl font-bold ${
                      analysis.toxicity_detected
                        ? "text-red-800"
                        : "text-green-800"
                    }`}
                  >
                    {analysis.toxicity_detected
                      ? "Toxic Content Detected"
                      : "No Toxicity Detected"}
                  </h3>
                </div>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-xs text-gray-500">
                  Detected Categories
                </p>
                <p className="mt-1 text-2xl font-bold text-[#21151A]">
                  {detectedCategories.length} / 6
                </p>
              </div>
            </div>

            <p className="mt-5 border-t border-black/10 pt-4 text-sm leading-6 text-gray-600">
              {analysis.toxicity_detected
                ? "The AI model detected one or more categories above its configured decision threshold. Review the category-wise results below."
                : "The AI model did not detect any category above its configured decision threshold."}
            </p>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#EAE2DC] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-gray-500">
                <AlertCircle size={18} />
                <span className="text-sm">Highest category score</span>
              </div>

              <h3 className="mt-3 text-3xl font-bold text-[#4B0715]">
                {highestResult
                  ? `${highestResult.percentage.toFixed(2)}%`
                  : "—"}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                {highestResult
                  ? categoryInfo[highestResult.category]?.label ||
                    highestResult.category
                  : "No category result"}
              </p>
            </div>

            <div className="rounded-2xl border border-[#EAE2DC] bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-gray-500">
                <BrainCircuit size={18} />
                <span className="text-sm">Model threshold</span>
              </div>

              <h3 className="mt-3 text-3xl font-bold text-[#4B0715]">
                {analysis.threshold ?? "—"}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Configured classification threshold
              </p>
            </div>
          </div>

          {/* Category results */}
          <div className="rounded-2xl border border-[#EAE2DC] bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-[#21151A]">
                Category-wise Detection
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                Individual model predictions and probability scores.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {results.map((item) => {
                const info = categoryInfo[item.category] || {
                  label: item.category,
                  description: "Model classification category.",
                };

                const isToxic = item.prediction === "Toxic";

                return (
                  <div
                    key={item.category}
                    className="rounded-xl border border-[#EAE2DC] bg-[#FDFCFB] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-semibold text-[#21151A]">
                        {info.label}
                      </h4>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          isToxic
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {item.prediction}
                      </span>
                    </div>

                    <p className="mt-2 min-h-10 text-xs leading-5 text-gray-500">
                      {info.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        Probability score
                      </span>
                      <span className="text-lg font-bold text-[#4B0715]">
                        {Number(item.percentage).toFixed(2)}%
                      </span>
                    </div>

                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#EEE8E3]">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${
                          isToxic ? "bg-[#9B3445]" : "bg-[#579B75]"
                        }`}
                        style={{
                          width: `${Math.min(
                            100,
                            Math.max(0, Number(item.percentage) || 0)
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chart */}
          {chartData.length > 0 && (
            <div className="rounded-2xl border border-[#EAE2DC] bg-white p-5 shadow-sm sm:p-7">
              <h3 className="text-lg font-bold text-[#21151A]">
                Toxicity Score Comparison
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Compare the probability scores across all categories.
              </p>

              <div className="mt-6 h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    margin={{ top: 10, right: 10, left: -15, bottom: 5 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="category"
                      tick={{ fontSize: 11 }}
                      interval={0}
                      angle={-20}
                      textAnchor="end"
                      height={65}
                    />

                    <YAxis
                      domain={[0, 100]}
                      tick={{ fontSize: 11 }}
                    />

                    <Tooltip
                      formatter={(value) => [`${value}%`, "Probability"]}
                    />

                    <Bar
                      dataKey="percentage"
                      name="Probability"
                      fill="#7A182B"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Explanation */}
          <div className="rounded-2xl border border-[#EAE2DC] bg-white p-5 shadow-sm sm:p-6">
            <div className="flex items-center gap-2">
              <Info size={20} className="text-[#A17B55]" />
              <h3 className="font-bold text-[#21151A]">
                Understanding Your Results
              </h3>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-6 text-gray-600">
              <p>
                <strong className="text-[#21151A]">Probability:</strong>{" "}
                Indicates the model's estimated score for each category.
              </p>

              <p>
                <strong className="text-[#21151A]">Threshold:</strong>{" "}
                The configured cutoff used by the model to classify each
                category.
              </p>

              <p>
                <strong className="text-[#21151A]">Prediction:</strong>{" "}
                Shows the actual category decision returned by your backend.
              </p>

              <p>
                <strong className="text-[#21151A]">Important:</strong>{" "}
                Probability is not a guarantee of correctness. Always
                interpret the result in its text context.
              </p>
            </div>
          </div>

          {/* Model footer */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F0EAE5] px-5 py-4">
            <div className="flex items-center gap-2 text-sm text-[#4B0715]">
              <CheckCircle2 size={18} />
              Analysis completed
            </div>

            <p className="text-xs text-gray-500">
              Model: {analysis.model || "DistilBERT"} · Threshold:{" "}
              {analysis.threshold ?? "—"}
            </p>
          </div>
        </section>
      )}
    </div>
  );
}

export default TextAnalysis;
