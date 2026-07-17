import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { name: "Jan", sales: 4000 },
  { name: "Feb", sales: 3000 },
  { name: "Mar", sales: 5000 },
  { name: "Apr", sales: 4200 },
  { name: "May", sales: 6100 },
  { name: "Jun", sales: 7000 },
];

const COLORS = [
  "#06b6d4",
  "#3b82f6",
  "#8b5cf6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
];

export default function Charts() {
  return (
    <div className="grid gap-8 lg:grid-cols-2">

      {/* Line Chart */}

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

        <h2 className="mb-6 text-xl font-bold text-white">
          Sales Trend
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid stroke="#334155" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="sales"
              stroke="#06b6d4"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>

      </div>

      {/* Bar Chart */}

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

        <h2 className="mb-6 text-xl font-bold text-white">
          Monthly Revenue
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid stroke="#334155" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Bar dataKey="sales" fill="#3b82f6" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

      </div>

      {/* Pie Chart */}

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

        <h2 className="mb-6 text-xl font-bold text-white">
          Sales Distribution
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              dataKey="sales"
              nameKey="name"
              outerRadius={110}
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

      </div>

      {/* Dataset Summary */}

      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">

        <h2 className="mb-8 text-xl font-bold text-white">
          Dataset Summary
        </h2>

        <div className="space-y-5">

          <div className="flex justify-between">
            <span className="text-slate-400">Rows</span>
            <span className="font-bold text-cyan-400">5240</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">Columns</span>
            <span className="font-bold text-cyan-400">18</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">Missing Values</span>
            <span className="font-bold text-orange-400">7</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">Duplicates</span>
            <span className="font-bold text-emerald-400">2</span>
          </div>

        </div>

      </div>

    </div>
  );
}