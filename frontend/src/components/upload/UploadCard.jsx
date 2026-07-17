import { motion } from "framer-motion";
import { FiUploadCloud } from "react-icons/fi";

export default function UploadCard({ onFileChange }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="rounded-[30px] border-2 border-dashed border-cyan-500/40 bg-white/5 backdrop-blur-2xl p-12 text-center transition"
    >
      <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-cyan-500/10">
        <FiUploadCloud size={48} className="text-cyan-400" />
      </div>

      <h2 className="text-3xl font-bold text-white">
        Upload Dataset
      </h2>

      <p className="mt-3 text-slate-400">
        Drag & Drop your CSV file here
      </p>

      <p className="my-5 text-slate-500">or</p>

      <label className="cursor-pointer rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white transition hover:scale-105">
        Browse File

        <input
          type="file"
          accept=".csv"
          className="hidden"
          onChange={onFileChange}
        />
      </label>

      <p className="mt-6 text-sm text-slate-500">
        Supported format: CSV
      </p>
    </motion.div>
  );
}