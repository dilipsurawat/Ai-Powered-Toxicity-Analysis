
import { Bell, Search, UserRound } from "lucide-react";

function Navbar() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-[#EAE2DC] bg-white px-5 sm:px-8">
      <div>
        <h2 className="text-lg font-semibold text-[#21151A]">
          Welcome to AI Moderation
        </h2>
        <p className="text-xs text-gray-500">
          Monitor and analyze content safety
        </p>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden items-center gap-2 rounded-xl border border-[#EAE2DC] bg-[#F8F5F2] px-3 py-2 sm:flex">
          <Search size={17} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="w-28 bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </div>

        <button
          type="button"
          aria-label="Notifications"
          className="rounded-full p-2 text-gray-500 transition hover:bg-[#F8F5F2]"
        >
          <Bell size={20} />
        </button>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3E8E8] text-[#4B0715]">
          <UserRound size={20} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
