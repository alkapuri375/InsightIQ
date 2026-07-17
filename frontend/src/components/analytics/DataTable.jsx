import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

export default function DataTable() {
  const { preview } = useContext(DataContext);

  if (!preview || preview.length === 0) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-slate-400">
        No dataset uploaded.
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
      <h2 className="mb-6 text-2xl font-bold text-white">
        Dataset Preview
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full text-white">
          <thead>
            <tr className="border-b border-white/10">
              {Object.keys(preview[0]).map((key) => (
                <th key={key} className="px-4 py-3 text-left">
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
                  <td key={i} className="px-4 py-3">
                    {String(value)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}