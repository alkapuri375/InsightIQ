import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

export default function DatasetInfo() {
  const { summary } = useContext(DataContext);

  if (!summary) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-slate-400">
        Upload a dataset to view information.
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
      <h2 className="mb-6 text-2xl font-bold text-white">
        Dataset Information
      </h2>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <Card title="Rows" value={summary.rows} />

        <Card title="Columns" value={summary.columns} />

        <Card title="Missing" value={summary.missing} />

        <Card title="Duplicates" value={summary.duplicates} />

      </div>
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="rounded-2xl bg-slate-900/50 p-5">
      <p className="text-slate-400">{title}</p>

      <h2 className="mt-3 text-4xl font-bold text-cyan-400">
        {value}
      </h2>
    </div>
  );
}