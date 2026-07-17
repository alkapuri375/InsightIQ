import Layout from "../components/layout/Layout";

export default function Settings() {
  return (
    <Layout>
      <div className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl">

        <h1 className="text-4xl font-bold text-white">
          ⚙️ Settings
        </h1>

        <div className="mt-8 space-y-6">

          <div className="rounded-2xl bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">
              Profile
            </h2>

            <p className="mt-2 text-slate-400">
              Manage your account information.
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">
              Theme
            </h2>

            <p className="mt-2 text-slate-400">
              Dark mode enabled.
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-6">
            <h2 className="text-xl font-semibold text-white">
              Notifications
            </h2>

            <p className="mt-2 text-slate-400">
              Configure alert preferences.
            </p>
          </div>

        </div>

      </div>
    </Layout>
  );
}