function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 60px",
        background: "#0b1220",
        borderBottom: "1px solid #333",
      }}
    >
      <h2 style={{ color: "#00d4ff" }}>InsightIQ</h2>

      <div style={{ display: "flex", gap: "30px" }}>
        <a href="#" style={{ color: "white", textDecoration: "none" }}>Home</a>
        <a href="#" style={{ color: "white", textDecoration: "none" }}>Features</a>
        <a href="#" style={{ color: "white", textDecoration: "none" }}>Contact</a>
      </div>

      <button
        style={{
          padding: "10px 20px",
          background: "#00d4ff",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        Login
      </button>
    </nav>
  );
}

export default Navbar;