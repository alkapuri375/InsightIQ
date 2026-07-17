import { useContext, useState } from "react";
import Layout from "../components/layout/Layout";
import UploadCard from "../components/upload/UploadCard";
import { DataContext } from "../context/DataContext";

export default function Upload() {
  const {
    preview,
    setPreview,
    summary,
    setSummary,
    numericColumns,
    setNumericColumns,
  } = useContext(DataContext);

  const [loading, setLoading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);

      const response = await fetch("http://127.0.0.1:5000/upload", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      setPreview(result.preview || []);
      setSummary(result.summary || null);
      setNumericColumns(result.numeric_columns || []);
    } catch (error) {
      console.error(error);
      alert("Backend connection failed!");
    } finally {
      setLoading(false);
    }
  };

  const removeMissing = async () => {
    try {
      setLoading(true);

      await fetch("http://127.0.0.1:5000/remove-missing", {
        method: "POST",
      });

      alert("Missing values removed successfully.");
    } catch {
      alert("Operation failed.");
    } finally {
      setLoading(false);
    }
  };

  const fillMissing = async () => {
    try {
      setLoading(true);

      await fetch("http://127.0.0.1:5000/fill-missing", {
        method: "POST",
      });

      alert("Missing values filled successfully.");
    } catch {
      alert("Operation failed.");
    } finally {
      setLoading(false);
    }
  };

  const removeDuplicates = async () => {
    try {
      setLoading(true);

      await fetch("http://127.0.0.1:5000/remove-duplicates", {
        method: "POST",
      });

      alert("Duplicate rows removed successfully.");
    } catch {
      alert("Operation failed.");
    } finally {
      setLoading(false);
    }
  };

  const downloadCSV = () => {
    window.open("http://127.0.0.1:5000/download-cleaned", "_blank");
  };

  return (
    <Layout>
      <UploadCard onFileChange={handleFile} />

      {loading && (
        <div className="mt-6 rounded-2xl bg-cyan-500/20 p-4 text-center text-white">
          Processing...
        </div>
      )}

      {summary && (
        <div className="mt-8 grid gap-6 md:grid-cols-4">
          <div className="rounded-3xl bg-white/5 p-6 backdrop-blur-xl">
            <h3 className="text-slate-400">Rows</h3>
            <p className="text-4xl font-bold text-cyan-400">
              {summary.rows}
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 p-6 backdrop-blur-xl">
            <h3 className="text-slate-400">Columns</h3>
            <p className="text-4xl font-bold text-cyan-400">
              {summary.columns}
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 p-6 backdrop-blur-xl">
            <h3 className="text-slate-400">Missing</h3>
            <p className="text-4xl font-bold text-orange-400">
              {summary.missing}
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 p-6 backdrop-blur-xl">
            <h3 className="text-slate-400">Duplicates</h3>
            <p className="text-4xl font-bold text-emerald-400">
              {summary.duplicates}
            </p>
          </div>
        </div>
      )}

      {numericColumns.length > 0 && (
        <div className="mt-8 rounded-3xl bg-white/5 p-6 backdrop-blur-xl">
          <h2 className="mb-5 text-2xl font-bold text-white">
            Numeric Columns
          </h2>

          <div className="flex flex-wrap gap-3">
            {numericColumns.map((col) => (
              <span
                key={col}
                className="rounded-full bg-cyan-500/20 px-4 py-2 text-white"
              >
                {col}
              </span>
            ))}
          </div>
        </div>
      )}

      {preview.length > 0 && (
        <>
          <div className="mt-8 flex flex-wrap gap-4">

            <button
              onClick={removeMissing}
              className="rounded-xl bg-red-500 px-5 py-3 text-white hover:bg-red-600"
            >
              Remove Missing
            </button>

            <button
              onClick={fillMissing}
              className="rounded-xl bg-blue-500 px-5 py-3 text-white hover:bg-blue-600"
            >
              Fill Missing
            </button>

            <button
              onClick={removeDuplicates}
              className="rounded-xl bg-emerald-500 px-5 py-3 text-white hover:bg-emerald-600"
            >
              Remove Duplicates
            </button>

            <button
              onClick={downloadCSV}
              className="rounded-xl bg-cyan-500 px-5 py-3 text-white hover:bg-cyan-600"
            >
              Download Cleaned CSV
            </button>

          </div>

          <div className="mt-8 rounded-3xl bg-white/5 p-8 overflow-auto backdrop-blur-xl">

            <h2 className="mb-6 text-2xl font-bold text-white">
              Dataset Preview
            </h2>

            <table className="min-w-full text-white">

              <thead>
                <tr className="border-b border-white/10">
                  {Object.keys(preview[0]).map((key) => (
                    <th
                      key={key}
                      className="px-4 py-3 text-left"
                    >
                      {key}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {preview.map((row, index) => (
                  <tr
                    key={index}
                    className="border-b border-white/5 hover:bg-white/5"
                  >
                    {Object.values(row).map((value, i) => (
                      <td
                        key={i}
                        className="px-4 py-3"
                      >
                        {String(value)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>

            </table>

          </div>
        </>
      )}
    </Layout>
  );
}