import Card from "../components/Card";
import { FiAlertTriangle, FiBarChart2, FiLayers, FiMap, FiShield } from "react-icons/fi";

const highlightCards = [
  { title: "Emergency Alerts", icon: FiAlertTriangle, description: "Real-time alerts for new disaster incidents and urgent help requests." },
  { title: "Volunteer Network", icon: FiShield, description: "Connect volunteers with nearby requests and resource contributions." },
  { title: "Resource Tracker", icon: FiLayers, description: "Monitor available relief resources and update shelter stock instantly." },
  { title: "Geo Intelligence", icon: FiMap, description: "Location-aware request tracking with district and map-based status updates." },
  { title: "Analytics", icon: FiBarChart2, description: "Admin insights and request metrics for faster coordination." },
];

function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-10 shadow-soft">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-sky-400">Disaster Relief Command Center</p>
            <h1 className="mt-4 text-4xl font-semibold text-white">A modern dashboard for emergency requests, volunteers and resources.</h1>
            <p className="mt-4 max-w-2xl text-slate-300">Fast response coordination with role-based access for users, volunteers, and admins. Submit emergency requests, manage rescue teams, and keep workflows moving.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-sky-500/15 px-4 py-2 text-sm text-sky-300">Dark + Light dashboard</span>
              <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">Realtime-like UI</span>
              <span className="rounded-full bg-slate-800 px-4 py-2 text-sm text-slate-300">OpenStreetMap locations</span>
            </div>
          </div>
          <div className="rounded-[2rem] bg-gradient-to-br from-slate-950 to-slate-900 p-6 shadow-soft">
            <div className="space-y-5">
              <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5 text-white">
                <h2 className="text-xl font-semibold">Emergency Statistics</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-900 p-4">
                    <p className="text-sm uppercase text-slate-400">Active Alerts</p>
                    <p className="text-3xl font-semibold text-sky-300">24</p>
                  </div>
                  <div className="rounded-3xl bg-slate-900 p-4">
                    <p className="text-sm uppercase text-slate-400">Volunteers</p>
                    <p className="text-3xl font-semibold text-emerald-300">96</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                  <p className="text-sm uppercase text-slate-400">SOS Contacts</p>
                  <p className="mt-2 text-2xl font-semibold">112</p>
                </div>
                <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                  <p className="text-sm uppercase text-slate-400">Ongoing Rescues</p>
                  <p className="mt-2 text-2xl font-semibold">18</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {highlightCards.map((item) => (
          <Card key={item.title} title={item.title}>
            <div className="flex items-start gap-3">
              <item.icon className="mt-1 h-6 w-6 text-sky-400" />
              <p className="text-slate-300">{item.description}</p>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}

export default HomePage;
