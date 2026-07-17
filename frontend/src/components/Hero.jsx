import { motion } from "framer-motion";
import { FiUploadCloud, FiSparkles } from "react-icons/fi";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative overflow-hidden rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-2xl"
    >
      {/* Glow Effects */}
      <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="absolute -bottom-24 left-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

      <div className="relative z-10 max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
          <FiSparkles />
          AI Powered Analytics Platform
        </span>

        <h1 className="mt-6 text-6xl font-bold leading-tight">
          Analyze Your Data
          <br />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
            Like Never Before
          </span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Upload CSV or Excel files, visualize data instantly, ask AI
          questions, generate insights, and export beautiful reports —
          all in one platform.
        </p>

        <div className="mt-10 flex gap-5">
          <button className="flex items-center gap-3 rounded-2xl bg-cyan-400 px-8 py-4 font-semibold text-slate-900 transition hover:scale-105">
            <FiUploadCloud />
            Upload Dataset
          </button>

          <button className="rounded-2xl border border-white/20 px-8 py-4 transition hover:bg-white/10">
            Explore Demo
          </button>
        </div>
      </div>
    </motion.section>
  );
}