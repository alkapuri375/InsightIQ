import { useContext } from "react";
import { DataContext } from "../../context/DataContext";
import StatCard from "./StatCard";

export default function StatsGrid() {
  const { summary } = useContext(DataContext);

  const stats = [
    {
      title: "Rows",
      value: summary ? summary.rows : "--",
    },
    {
      title: "Columns",
      value: summary ? summary.columns : "--",
    },
    {
      title: "Missing",
      value: summary ? summary.missing : "--",
    },
    {
      title: "Duplicates",
      value: summary ? summary.duplicates : "--",
    },
  ];

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <StatCard
          key={item.title}
          title={item.title}
          value={item.value}
        />
      ))}
    </div>
  );
}