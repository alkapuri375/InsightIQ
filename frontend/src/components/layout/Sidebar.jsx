import {
  FiHome,
  FiUploadCloud,
  FiBarChart2,
  FiMessageSquare,
  FiFileText,
  FiSettings,
} from "react-icons/fi";

import { NavLink } from "react-router-dom";

const menu = [
  {
    icon: <FiHome />,
    title: "Dashboard",
    path: "/",
  },
  {
    icon: <FiUploadCloud />,
    title: "Upload",
    path: "/upload",
  },
  {
    icon: <FiBarChart2 />,
    title: "Analytics",
    path: "/analytics",
  },
  {
    icon: <FiMessageSquare />,
    title: "AI Assistant",
    path: "/ai",
  },
  {
    icon: <FiFileText />,
    title: "Reports",
    path: "/reports",
  },
  {
    icon: <FiSettings />,
    title: "Settings",
    path: "/settings",
  },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-72 border-r border-white/10 bg-white/5 p-6 text-white backdrop-blur-2xl">

      <h1 className="mb-12 text-3xl font-bold text-cyan-400">
        InsightIQ
      </h1>

      <nav className="space-y-3">

        {menu.map((item) => (

          <NavLink
            key={item.title}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg"
                  : "hover:bg-white/10 text-slate-300"
              }`
            }
          >
            <span className="text-xl">
              {item.icon}
            </span>

            <span className="font-medium">
              {item.title}
            </span>

          </NavLink>

        ))}

      </nav>

    </aside>
  );
}