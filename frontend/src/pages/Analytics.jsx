import Layout from "../components/layout/Layout";
import DatasetInfo from "../components/analytics/DatasetInfo";
import Statistics from "../components/analytics/Statistics";
import CorrelationCard from "../components/analytics/CorrelationCard";
import DataTable from "../components/analytics/DataTable";
import ChartSection from "../components/charts/ChartSection";

export default function Analytics() {
  return (
    <Layout>
      <div className="space-y-8">

        <div>
          <h1 className="text-4xl font-bold text-white">
            📊 Analytics Dashboard
          </h1>

          <p className="mt-3 text-slate-400">
            Analyze your uploaded dataset with interactive charts and
            statistical insights.
          </p>
        </div>

        <DatasetInfo />

        <Statistics />

        <ChartSection />

        <CorrelationCard />

        <DataTable />

      </div>
    </Layout>
  );
}