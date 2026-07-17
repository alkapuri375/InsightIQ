import { motion } from "framer-motion";
import {
  FiFileText,
  FiCheckCircle,
  FiClock,
} from "react-icons/fi";

const datasets = [
  {
    name: "Sales_Data.csv",
    rows: "5,240 Rows",
    status: "Ready",
    icon: <FiCheckCircle className="text-emerald-400" />,
    color: "text-emerald-400",
  },
  {
    name: "Customer_Data.csv",
    rows: "8,120 Rows",
    status: "Analyzing",
    icon: <FiClock className="text-yellow-400" />,
    color: "text-yellow-400",
  },
  {
    name: "Employees.xlsx",
    rows: "1,350 Rows",
    status: "Ready",
    icon: <FiCheckCircle className="text-cyan-400" />,
    color: "text-cyan-400",
  },
];

export default function RecentDatasets() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl"
    >
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">
          Recent Datasets
        </h2>

        <button className="rounded-xl border border-cyan-500/30 px-4 py-2 text-cyan-400 transition hover:bg-cyan-500/10">
          View All
        </button>
      </div>

      <div className="space-y-5">
        {datasets.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/5 p-5 transition hover:bg-white/10"
          >
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-cyan-500/10 p-4 text-cyan-400">
                <FiFileText size={24} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  {item.name}
                </h3>

                <p className="text-sm text-slate-400">
                  {item.rows}
                </p>
              </div>
            </div>

            <div className={`flex items-center gap-2 ${item.color}`}>
              {item.icon}
              <span>{item.status}</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}queueMicrotask