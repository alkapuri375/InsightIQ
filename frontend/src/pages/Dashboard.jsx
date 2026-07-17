import Layout from "../components/layout/Layout";
import Hero from "../components/dashboard/Hero";
import StatsGrid from "../components/dashboard/StatsGrid";
import AnalyticsPanel from "../components/dashboard/AnalyticsPanel";
import ChartSection from "../components/charts/ChartSection";
import RecentDatasets from "../components/dashboard/RecentDatasets";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {

  const navigate = useNavigate();

  return (
    <Layout>

      <Hero />

      <StatsGrid />

      <div className="mt-10 grid gap-6 xl:grid-cols-3">

        <div className="xl:col-span-2 rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-xl">

          <div className="mb-8 flex items-center justify-between">

            <div>

              <h2 className="text-3xl font-bold text-white">
                📊 Analytics Overview
              </h2>

              <p className="mt-2 text-slate-400">
                Visualize your uploaded datasets in real time.
              </p>

            </div>

            <button
              onClick={() => navigate("/analytics")}
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 font-semibold text-white transition hover:scale-105"
            >
              Generate Charts
            </button>

          </div>

          <ChartSection />

        </div>

        <AnalyticsPanel />

      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">

        {/* Recent Activity */}

        <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-xl">

          <h2 className="mb-6 text-2xl font-bold text-white">
            Recent Activity
          </h2>

          <div className="space-y-5">

            <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4">

              <div>

                <p className="font-semibold text-white">
                  📂 Dataset Uploaded
                </p>

                <p className="text-sm text-slate-400">
                  Upload your CSV file to begin analysis.
                </p>

              </div>

              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-400">
                Ready
              </span>

            </div>

            <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4">

              <div>

                <p className="font-semibold text-white">
                  📊 Analytics
                </p>

                <p className="text-sm text-slate-400">
                  Interactive charts & statistics.
                </p>

              </div>

              <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm text-cyan-400">
                Available
              </span>

            </div>

            <div className="flex items-center justify-between rounded-2xl bg-white/5 p-4">

              <div>

                <p className="font-semibold text-white">
                  🤖 AI Assistant
                </p>

                <p className="text-sm text-slate-400">
                  Ask questions about your dataset.
                </p>

              </div>

              <span className="rounded-full bg-violet-500/20 px-3 py-1 text-sm text-violet-400">
                Online
              </span>

            </div>

          </div>

        </div>

        {/* Quick Actions */}

        <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-xl">

          <h2 className="mb-6 text-2xl font-bold text-white">
            Quick Actions
          </h2>

          <div className="grid grid-cols-2 gap-5">

            <button
              onClick={() => navigate("/upload")}
              className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 p-6 text-lg font-semibold text-white transition hover:scale-105"
            >
              📂 Upload Dataset
            </button>

            <button
              onClick={() => navigate("/analytics")}
              className="rounded-2xl bg-gradient-to-r from-violet-500 to-fuchsia-600 p-6 text-lg font-semibold text-white transition hover:scale-105"
            >
              📊 Analytics
            </button>

            <button
              onClick={() => navigate("/ai")}
              className="rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 p-6 text-lg font-semibold text-white transition hover:scale-105"
            >
              🤖 Ask AI
            </button>

            <button
              onClick={() => navigate("/reports")}
              className="rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 p-6 text-lg font-semibold text-white transition hover:scale-105"
            >
              📄 Reports
            </button>

          </div>

        </div>

      </div>

      <div className="mt-10">
        <RecentDatasets />
      </div>

    </Layout>
  );
}