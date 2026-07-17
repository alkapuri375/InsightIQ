import { useContext } from "react";
import { DataContext } from "../../context/DataContext";
import { motion } from "framer-motion";
import { FiDatabase } from "react-icons/fi";

export default function AnalyticsPanel() {

  const { summary, numericColumns } = useContext(DataContext);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl"
    >

      <div className="flex items-center justify-between">

        <h2 className="text-2xl font-bold text-white">
          Dataset Insights
        </h2>

        <div className="rounded-xl bg-cyan-500/20 p-3 text-cyan-400">
          <FiDatabase size={22} />
        </div>

      </div>

      <div className="mt-8 space-y-5">

        <Insight
          title="Rows"
          value={summary ? summary.rows : "--"}
        />

        <Insight
          title="Columns"
          value={summary ? summary.columns : "--"}
        />

        <Insight
          title="Missing Values"
          value={summary ? summary.missing : "--"}
        />

        <Insight
          title="Numeric Columns"
          value={numericColumns.length}
        />

      </div>

    </motion.div>
  );
}

function Insight({ title, value }) {
  return (
    <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4">

      <span className="text-slate-300">
        {title}
      </span>

      <span className="font-bold text-cyan-400">
        {value}
      </span>

    </div>
  );
}