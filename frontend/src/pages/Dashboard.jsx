
import {
  FileText,
  ShieldAlert,
  ShieldCheck,
  Activity,
  ArrowUpRight,
  Video,
} from "lucide-react";
import { Link } from "react-router-dom";

const overviewCards = [
  {
    title: "Total Analyses",
    value: "—",
    description: "Analysis records will appear here",
    icon: FileText,
  },
  {
    title: "Toxic Content",
    value: "—",
    description: "Based on completed analyses",
    icon: ShieldAlert,
  },
  {
    title: "Safe Content",
    value: "—",
    description: "Based on completed analyses",
    icon: ShieldCheck,
  },
  {
    title: "System Status",
    value: "Ready",
    description: "AI models loaded in backend",
    icon: Activity,
  },
];

const analysisOptions = [
  {
    title: "Text Toxicity Analysis",
    description:
      "Analyze written content and detect toxic language across six categories.",
    icon: FileText,
    path: "/text-analysis",
    action: "Analyze text",
  },
  {
    title: "Video Toxicity Analysis",
    description:
      "Upload a video and analyze its extracted speech transcript for toxicity.",
    icon: Video,
    path: "/video-analysis",
    action: "Analyze video",
  },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Page heading */}
      <section>
        <p className="mb-2 text-sm font-medium text-[#A17B55]">
          OVERVIEW
        </p>

        <h1 className="text-2xl font-bold text-[#21151A] sm:text-3xl">
          Dashboard
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Your central workspace for AI-powered content moderation.
        </p>
      </section>

      {/* Overview cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-[#EAE2DC] bg-white p-5 shadow-sm"
            >
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                  {card.title}
                </p>

                <div className="rounded-xl bg-[#F7EEEE] p-2.5 text-[#4B0715]">
                  <Icon size={20} />
                </div>
              </div>

              <h2 className="text-3xl font-bold text-[#4B0715]">
                {card.value}
              </h2>

              <p className="mt-2 text-xs text-gray-400">
                {card.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Analysis options */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#21151A]">
            Start an Analysis
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Choose the type of content you want to analyze.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {analysisOptions.map((option) => {
            const Icon = option.icon;

            return (
              <div
                key={option.path}
                className="group rounded-2xl border border-[#EAE2DC] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F7EEEE] text-[#4B0715]">
                  <Icon size={24} />
                </div>

                <h3 className="text-lg font-bold text-[#21151A]">
                  {option.title}
                </h3>

                <p className="mt-2 min-h-12 text-sm leading-6 text-gray-500">
                  {option.description}
                </p>

                <Link
                  to={option.path}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#7A182B] hover:text-[#4B0715]"
                >
                  {option.action}
                  <ArrowUpRight
                    size={17}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent activity */}
      <section className="rounded-2xl border border-[#EAE2DC] bg-white p-6 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-[#21151A]">
            Recent Activity
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Your latest content analysis records.
          </p>
        </div>

        <div className="flex min-h-40 flex-col items-center justify-center text-center">
          <div className="mb-3 rounded-full bg-[#F7EEEE] p-4 text-[#4B0715]">
            <Activity size={25} />
          </div>

          <h3 className="font-semibold text-[#21151A]">
            No activity available
          </h3>

          <p className="mt-1 max-w-sm text-sm text-gray-400">
            Your analysis history will appear here once we add persistent
            history support.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
