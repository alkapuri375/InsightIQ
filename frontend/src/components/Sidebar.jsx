import {
  FiHome,
  FiUploadCloud,
  FiBarChart2,
  FiMessageSquare,
  FiFileText,
  FiSettings,
} from "react-icons/fi";

const menu = [
  { icon: <FiHome />, title: "Dashboard" },
  { icon: <FiUploadCloud />, title: "Upload" },
  { icon: <FiBarChart2 />, title: "Analytics" },
  { icon: <FiMessageSquare />, title: "AI Assistant" },
  { icon: <FiFileText />, title: "Reports" },
  { icon: <FiSettings />, title: "Settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-72 h-screen bg-white/5 backdrop-blur-2xl border-r border-white/10 flex flex-col p-6 fixed left-0 top-0">
      <div className="mb-12">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
          InsightIQ
        </h1>

        <p className="text-slate-400 text-sm mt-2">
          AI Analytics Platform
        </p>
      </div>

      <nav className="space-y-3">
        {menu.map((item) => (
          <button
            key={item.title}
            className="w-full flex items-center gap-4 rounded-2xl px-5 py-4 text-slate-300 hover:bg-cyan-500/20 hover:text-cyan-300 transition-all"
          >
            <span className="text-xl">{item.icon}</span>
            {item.title}
          </button>
        ))}
      </nav>
    </aside>
  );
}