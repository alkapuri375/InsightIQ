import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import AuroraBackground from "../common/AuroraBackground";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen text-white">
      <AuroraBackground />

      <Sidebar />

      <main className="ml-72 min-h-screen p-8 relative z-10">
        <Topbar />
        {children}
      </main>
    </div>
  );
}