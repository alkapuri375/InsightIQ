function StatCard({ title, value }) {
  return (
    <div
      style={{
        background: "#1e293b",
        color: "white",
        padding: "25px",
        borderRadius: "12px",
        flex: 1,
      }}
    >
      <h3>{title}</h3>

      <h1
        style={{
          color: "#38bdf8",
          marginTop: "15px",
          fontSize: "40px",
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default StatCard;