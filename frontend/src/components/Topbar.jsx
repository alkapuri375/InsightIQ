import { FiBell, FiSearch } from "react-icons/fi";
import { motion } from "framer-motion";

export default function Topbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-8 flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-8 py-5 backdrop-blur-2xl"
    >
      <div>
        <p className="text-sm text-slate-400">Welcome Back 👋</p>
        <h2 className="text-3xl font-bold">
          Insight<span className="text-cyan-400">IQ</span>
        </h2>
      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/60 px-4 py-3">
          <FiSearch className="text-cyan-400" />
          <input
            type="text"
            placeholder="Search datasets..."
            className="bg-transparent text-white outline-none placeholder:text-slate-500"
          />
        </div>

        <button className="rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:bg-cyan-500/20">
          <FiBell size={20} />
        </button>

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 font-bold">
          A
        </div>
      </div>
    </motion.header>
  );
}