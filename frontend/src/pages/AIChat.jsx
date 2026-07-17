function AIChat() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#050816",
        color: "white",
        padding: "40px",
      }}
    >
      <h1 style={{ marginBottom: "30px" }}>🤖 AI Data Assistant</h1>

      <div
        style={{
          background: "#111827",
          padding: "20px",
          borderRadius: "12px",
          minHeight: "350px",
          marginBottom: "20px",
        }}
      >
        <p><b>AI:</b> Hello! Upload a dataset and ask me anything.</p>
      </div>

      <input
        type="text"
        placeholder="Ask a question about your data..."
        style={{
          width: "100%",
          padding: "15px",
          borderRadius: "10px",
          border: "none",
          marginBottom: "15px",
          fontSize: "16px",
        }}
      />

      <button
        style={{
          padding: "12px 25px",
          background: "#00d4ff",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontSize: "16px",
        }}
      >
        Ask AI
      </button>
    </div>
  );
}

export default AIChat;