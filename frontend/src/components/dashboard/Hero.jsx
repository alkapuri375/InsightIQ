import { motion } from "framer-motion";
import { FiUploadCloud, FiArrowRight } from "react-icons/fi";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-2xl"
    >
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-violet-500/20 blur-[120px]" />

      <div className="relative z-10">

        <p className="mb-3 inline-flex rounded-full bg-cyan-500/20 px-4 py-2 text-sm text-cyan-300">
          🚀 AI Powered Analytics
        </p>

        <h1 className="max-w-3xl text-6xl font-black leading-tight text-white">

          Analyze Data

          <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">

            {" "}10x Faster

          </span>

        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">

          Upload CSV or Excel files, generate beautiful charts,
          clean datasets automatically and chat with your data
          using Artificial Intelligence.

        </p>

        <div className="mt-10 flex gap-5">

          <button className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-cyan-500/30 transition hover:scale-105">

            <FiUploadCloud />

            Upload Dataset

          </button>

          <button className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-7 py-4 text-white transition hover:bg-white/10">

            Try Demo

            <FiArrowRight />

          </button>

        </div>

      </div>
    </motion.section>
  );
}