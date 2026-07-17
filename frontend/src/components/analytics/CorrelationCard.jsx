import { useEffect, useState } from "react";

export default function CorrelationCard() {

  const [correlation, setCorrelation] = useState({});

  useEffect(() => {
    fetch("http://127.0.0.1:5000/correlation")
      .then((res) => res.json())
      .then((data) => setCorrelation(data))
      .catch(() => {});
  }, []);

  const columns = Object.keys(correlation);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Correlation Matrix
      </h2>

      {columns.length === 0 ? (

        <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-cyan-500/30 text-slate-400">
          Upload dataset to view correlation.
        </div>

      ) : (

        <div className="overflow-auto">

          <table className="min-w-full border border-white/10 text-center text-white">

            <thead>

              <tr>

                <th className="border border-white/10 p-3"></th>

                {columns.map((col) => (
                  <th
                    key={col}
                    className="border border-white/10 p-3"
                  >
                    {col}
                  </th>
                ))}

              </tr>

            </thead>

            <tbody>

              {columns.map((row) => (

                <tr key={row}>

                  <td className="border border-white/10 bg-white/5 p-3 font-bold">
                    {row}
                  </td>

                  {columns.map((col) => {

                    const value = correlation[row][col];

                    let color = "text-white";

                    if (value > 0.7)
                      color = "text-green-400";

                    else if (value < -0.7)
                      color = "text-red-400";

                    else if (Math.abs(value) < 0.3)
                      color = "text-yellow-400";

                    return (
                      <td
                        key={col}
                        className={`border border-white/10 p-3 font-semibold ${color}`}
                      >
                        {value}
                      </td>
                    );

                  })}

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}