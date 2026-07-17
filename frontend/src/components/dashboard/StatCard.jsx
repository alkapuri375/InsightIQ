import { motion } from "framer-motion";
import { FiTrendingUp } from "react-icons/fi";

export default function StatCard({ title, value }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
      }}
      className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-7 backdrop-blur-2xl"
    >
      <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-cyan-500/10 blur-3xl"></div>

      <p className="text-slate-400">
        {title}
      </p>

      <h2 className="mt-5 text-5xl font-black text-white">
        {value}
      </h2>

      <div className="mt-8 flex items-center justify-between">

        <div className="flex items-center gap-2 text-emerald-400">

          <FiTrendingUp />

          <span>+12%</span>

        </div>

        <span className="text-xs text-slate-500">
          This Month
        </span>

      </div>

    </motion.div>
  );
}