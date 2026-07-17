import { useContext } from "react";
import { DataContext } from "../../context/DataContext";

export default function Statistics() {

  const { numericColumns } = useContext(DataContext);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Numeric Columns
      </h2>

      {numericColumns.length === 0 ? (

        <p className="text-slate-400">
          No numeric columns available.
        </p>

      ) : (

        <div className="flex flex-wrap gap-3">

          {numericColumns.map((col) => (

            <span
              key={col}
              className="rounded-full bg-cyan-500/20 px-5 py-2 text-cyan-300"
            >
              {col}
            </span>

          ))}

        </div>

      )}

    </div>
  );
}