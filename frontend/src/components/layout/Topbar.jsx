import {
  FiSearch,
  FiBell,
  FiSun,
  FiChevronDown,
} from "react-icons/fi";

export default function Topbar() {
  return (
    <header className="mb-10 flex items-center justify-between">

      <div>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">
          Welcome Back,
          <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
            {" "}Alka 👋
          </span>
        </h1>

        <p className="mt-2 text-slate-400 text-lg">
          AI Powered Data Analytics Platform
        </p>
      </div>

      <div className="flex items-center gap-5">

        {/* Search */}

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">

          <FiSearch className="text-cyan-400 text-xl" />

          <input
            type="text"
            placeholder="Search datasets..."
            className="bg-transparent outline-none text-white placeholder:text-slate-500 w-64"
          />

        </div>

        {/* Theme */}

        <button className="rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-cyan-500/20 transition">

          <FiSun className="text-xl text-yellow-300" />

        </button>

        {/* Notification */}

        <button className="relative rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-cyan-500/20 transition">

          <FiBell className="text-xl text-white" />

          <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500"></span>

        </button>

        {/* Profile */}

        <button className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 font-bold">

            A

          </div>

          <div className="text-left">

            <p className="text-sm font-semibold text-white">

              Alka Puri

            </p>

            <p className="text-xs text-slate-400">

              Data Analyst

            </p>

          </div>

          <FiChevronDown className="text-slate-400" />

        </button>

      </div>

    </header>
  );
}