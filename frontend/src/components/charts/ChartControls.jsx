export default function ChartControls({
  columns,
  numericColumns,
  xAxis,
  yAxis,
  setXAxis,
  setYAxis,
}) {
  return (
    <div className="mb-8 grid gap-6 md:grid-cols-2">

      {/* X Axis */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          X Axis
        </label>

        <select
          value={xAxis}
          onChange={(e) => setXAxis(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
        >
          <option value="">Select X Axis</option>

          {columns.map((col) => (
            <option key={col} value={col}>
              {col}
            </option>
          ))}
        </select>
      </div>

      {/* Y Axis */}
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-300">
          Y Axis
        </label>

        <select
          value={yAxis}
          onChange={(e) => setYAxis(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
        >
          <option value="">Select Y Axis</option>

          {numericColumns.map((col) => (
            <option key={col} value={col}>
              {col}
            </option>
          ))}
        </select>
      </div>

    </div>
  );
}