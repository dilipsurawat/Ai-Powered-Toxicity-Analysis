
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Video,
  ChartNoAxesCombined,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

const navigation = [
  {
    name: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    name: "Text Analysis",
    path: "/text-analysis",
    icon: FileText,
  },
  {
    name: "Video Analysis",
    path: "/video-analysis",
    icon: Video,
  },
  {
    name: "Analytics",
    path: "/analytics",
    icon: ChartNoAxesCombined,
  },
];

function Sidebar() {
  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col bg-[#4B0715] px-5 py-6 text-white">
      {/* Logo */}
      <div className="mb-12 flex items-center gap-3 px-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
          <ShieldCheck size={26} className="text-[#D6A45C]" />
        </div>

        <div>
          <h1 className="text-lg font-bold tracking-wide">
            AI Moderation
          </h1>
          <p className="text-xs text-white/55">
            Content Safety Platform
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div>
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-widest text-white/40">
          Main Menu
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3 py-3 text-sm transition ${
                    isActive
                      ? " text-[#4B0715] shadow-lg"
                      : " hover:bg-white/10 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3">
                      <Icon size={19} />
                      <span className="font-medium">{item.name}</span>
                    </div>

                    {isActive && <ChevronRight size={17} />}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom section */}
      <div className="mt-auto rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="mb-2 flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-green-400" />
          <span className="text-xs font-medium text-white/90">
            Moderation System
          </span>
        </div>

        <p className="text-xs leading-5 text-white/50">
          Your AI moderation workspace is ready.
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
