import { useEffect, useState } from "react";
import API from "../services/api";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";
import Alert from "../components/Alert";

function VolunteerDashboardPage() {
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [resource, setResource] = useState({ name: "", category: "food", quantity: 1, location: "Chennai" });

  const fetchTasks = async () => {
    try {
      const { data } = await API.get("/requests");
      setTasks(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load tasks.");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const updateStatus = async (requestId, status) => {
    try {
      await API.put(`/requests/status/${requestId}`, { status });
      fetchTasks();
      setMessage("Task status updated.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not update status.");
    }
  };

  const addResource = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      await API.post("/volunteers/add-resource", resource);
      setMessage("Resource added successfully.");
      setResource({ name: "", category: "food", quantity: 1, location: "Chennai" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add resource.");
    }
  };

  return (
    <div className="space-y-6">
      <Alert message={error || message} type={error ? "error" : "success"} />
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <Card title="Your Assigned Requests">
          {tasks.length === 0 ? (
            <p className="text-slate-400">No assigned rescues yet. Check back for new assignments.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-800 text-left text-sm text-slate-200">
                <thead>
                  <tr>
                    <th className="py-3 px-4">Track ID</th>
                    <th className="py-3 px-4">Location</th>
                    <th className="py-3 px-4">Priority</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {tasks.map((task) => (
                    <tr key={task._id} className="hover:bg-slate-900/80">
                      <td className="py-3 px-4">{task.trackId}</td>
                      <td className="py-3 px-4">{task.location}</td>
                      <td className="py-3 px-4">{task.priority}</td>
                      <td className="py-3 px-4"><StatusBadge status={task.status} /></td>
                      <td className="py-3 px-4">
                        <select
                          className="rounded-2xl border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100"
                          value={task.status}
                          onChange={(e) => updateStatus(task._id, e.target.value)}
                        >
                          <option>Assigned</option>
                          <option>In Progress</option>
                          <option>Completed</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card title="Add Available Resources">
          <form className="space-y-4" onSubmit={addResource}>
            <input
              value={resource.name}
              onChange={(e) => setResource({ ...resource, name: e.target.value })}
              className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
              placeholder="Resource name"
              required
            />
            <select
              value={resource.category}
              onChange={(e) => setResource({ ...resource, category: e.target.value })}
              className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
            >
              <option value="food">Food</option>
              <option value="water">Water</option>
              <option value="medicine">Medicine</option>
              <option value="clothes">Clothes</option>
              <option value="other">Other</option>
            </select>
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="number"
                min="1"
                value={resource.quantity}
                onChange={(e) => setResource({ ...resource, quantity: Number(e.target.value) })}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
                placeholder="Quantity"
                required
              />
              <input
                value={resource.location}
                onChange={(e) => setResource({ ...resource, location: e.target.value })}
                className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
                placeholder="Location"
                required
              />
            </div>
            <button className="w-full rounded-3xl bg-sky-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-sky-400">
              Add Resource
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default VolunteerDashboardPage;
