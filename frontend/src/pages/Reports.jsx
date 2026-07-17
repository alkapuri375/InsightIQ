import Layout from "../components/layout/Layout";

export default function Reports() {

  const downloadCleaned = () => {
    window.open("http://127.0.0.1:5000/download-cleaned", "_blank");
  };

  const downloadStatistics = () => {
    window.open("http://127.0.0.1:5000/download-statistics", "_blank");
  };

  const viewAISummary = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/ai-summary");
      const data = await res.json();

      let text = "";

      Object.keys(data).forEach((key) => {
        const value = Array.isArray(data[key])
          ? data[key].join(", ")
          : data[key];

        text += `${key} : ${value}\n\n`;
      });

      alert(text);

    } catch (err) {
      alert("Backend not running.");
    }
  };

  return (
    <Layout>

      <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">

        <h1 className="text-4xl font-bold text-white">
          📄 Reports
        </h1>

        <p className="mt-3 text-slate-400">
          Generate and download analysis reports.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          <button
            onClick={downloadCleaned}
            className="rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 p-8 text-xl font-bold text-white transition hover:scale-105"
          >
            📥 Download Cleaned CSV
          </button>

          <button
            onClick={downloadStatistics}
            className="rounded-3xl bg-gradient-to-r from-emerald-500 to-green-600 p-8 text-xl font-bold text-white transition hover:scale-105"
          >
            📊 Download Statistics
          </button>

          <button
            onClick={viewAISummary}
            className="rounded-3xl bg-gradient-to-r from-violet-500 to-fuchsia-600 p-8 text-xl font-bold text-white transition hover:scale-105"
          >
            🤖 AI Summary
          </button>

        </div>

      </div>

    </Layout>
  );
}