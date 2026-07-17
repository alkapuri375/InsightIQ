import { useState } from "react";
import Layout from "../components/layout/Layout";
import { FiSend } from "react-icons/fi";

export default function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Hi! Upload a dataset and ask me anything about it.",
    },
  ]);

  const askAI = async () => {
    if (!question.trim() || loading) return;

    const userQuestion = question;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userQuestion,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userQuestion,
        }),
      });

      const result = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: result.answer || "No response received.",
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "❌ Unable to connect to backend.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <Layout>
      <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">

        <h1 className="text-4xl font-bold text-white">
          🤖 AI Data Assistant
        </h1>

        <p className="mt-3 text-slate-400">
          Ask questions about your uploaded dataset.
        </p>

        <div className="mt-8 h-[450px] overflow-y-auto rounded-3xl bg-[#0f172a] p-6">

          {messages.map((msg, index) => (
            <div
              key={index}
              className={`mb-5 w-fit max-w-[80%] rounded-2xl px-5 py-3 whitespace-pre-line text-white ${
                msg.sender === "user"
                  ? "ml-auto bg-blue-600"
                  : "bg-cyan-500/20"
              }`}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="mb-5 w-fit rounded-2xl bg-cyan-500/20 px-5 py-3 text-white animate-pulse">
              Thinking...
            </div>
          )}

        </div>

        <div className="mt-6 flex gap-4">

          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                askAI();
              }
            }}
            type="text"
            placeholder="Ask anything about your dataset..."
            className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none"
          />

          <button
            onClick={askAI}
            disabled={loading}
            className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 text-white transition hover:scale-105 disabled:opacity-50"
          >
            <FiSend size={20} />
          </button>

        </div>

      </div>
    </Layout>
  );
}