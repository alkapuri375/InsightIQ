import { useContext, useMemo, useState } from "react";
import { DataContext } from "../../context/DataContext";
import ChartControls from "./ChartControls";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#06b6d4",
  "#3b82f6",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
];

export default function ChartSection() {
  const { preview, numericColumns } = useContext(DataContext);

  const [chartType, setChartType] = useState("bar");
  const [xAxis, setXAxis] = useState("");
  const [yAxis, setYAxis] = useState("");

  const columns =
    preview.length > 0 ? Object.keys(preview[0]) : [];

  const chartData = useMemo(() => {
    if (!preview.length || !xAxis || !yAxis) return [];

    return preview.map((row) => ({
      name: row[xAxis],
      value: Number(row[yAxis]) || 0,
    }));
  }, [preview, xAxis, yAxis]);

  return (
    <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

      <div className="mb-8 flex items-center justify-between">

        <h2 className="text-3xl font-bold text-white">
          Live Analytics
        </h2>

        <select
          value={chartType}
          onChange={(e) => setChartType(e.target.value)}
          className="rounded-xl bg-slate-900 px-4 py-2 text-white border border-white/10"
        >
          <option value="bar">Bar Chart</option>
          <option value="line">Line Chart</option>
          <option value="area">Area Chart</option>
          <option value="pie">Pie Chart</option>
        </select>

      </div>

      <ChartControls
  columns={columns}
  numericColumns={numericColumns}
  xAxis={xAxis}
  yAxis={yAxis}
  setXAxis={setXAxis}
  setYAxis={setYAxis}
/>

      {!preview.length && (
        <div className="flex h-80 items-center justify-center rounded-3xl border border-dashed border-cyan-500/30 text-slate-400">
          Upload a CSV file to generate charts.
        </div>
      )}

      {preview.length > 0 && (!xAxis || !yAxis) && (
        <div className="flex h-80 items-center justify-center rounded-3xl border border-dashed border-cyan-500/30 text-slate-400">
          Select X-Axis and Y-Axis to view charts.
        </div>
      )}

      {chartData.length > 0 && (
        <div className="mt-8 h-[450px]">

          <ResponsiveContainer width="100%" height="100%">

            {chartType === "bar" && (
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#06b6d4" radius={[8,8,0,0]} />
              </BarChart>
            )}

            {chartType === "line" && (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#3b82f6"
                  strokeWidth={3}
                />
              </LineChart>
            )}

            {chartType === "area" && (
              <AreaChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#8b5cf6"
                  fill="#8b5cf6"
                />
              </AreaChart>
            )}

            {chartType === "pie" && (
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={150}
                  label
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            )}

          </ResponsiveContainer>

        </div>
      )}

    </div>
  );
}