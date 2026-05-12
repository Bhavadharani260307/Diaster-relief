import { useEffect, useState } from "react";
import API from "../services/api";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";
import Alert from "../components/Alert";

function AdminDashboardPage() {
  const [stats, setStats] = useState({});
  const [requests, setRequests] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const [statsRes, reqRes, volRes] = await Promise.all([
        API.get("/dashboard/stats"),
        API.get("/requests/all"),
        API.get("/volunteers"),
      ]);
      setStats(statsRes.data);
      setRequests(reqRes.data);
      setVolunteers(volRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load admin dashboard");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const assignVolunteer = async (requestId, volunteerId) => {
    try {
      await API.put(`/requests/status/${requestId}`, { assignedVolunteerId: volunteerId });
      setMessage("Volunteer assigned successfully.");
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to assign volunteer.");
    }
  };

  return (
    <div className="space-y-6">
      <Alert message={error || message} type={error ? "error" : "success"} />

      <div className="grid gap-6 lg:grid-cols-4">
        <Card title="Total Requests">
          <p className="text-4xl font-semibold text-white">{stats.requests || 0}</p>
        </Card>
        <Card title="Pending">
          <p className="text-4xl font-semibold text-white">{stats.pendingRequests || 0}</p>
        </Card>
        <Card title="Active Volunteers">
          <p className="text-4xl font-semibold text-white">{volunteers.length}</p>
        </Card>
        <Card title="Disaster Reports">
          <p className="text-4xl font-semibold text-white">{stats.disasters || 0}</p>
        </Card>
      </div>

      <Card title="Request Management">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-800 text-left text-sm text-slate-200">
            <thead>
              <tr>
                <th className="py-3 px-4">Track</th>
                <th className="py-3 px-4">Location</th>
                <th className="py-3 px-4">Priority</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Assign</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {requests.map((request) => (
                <tr key={request._id} className="hover:bg-slate-900/80">
                  <td className="py-3 px-4">{request.trackId}</td>
                  <td className="py-3 px-4">{request.location}</td>
                  <td className="py-3 px-4">{request.priority}</td>
                  <td className="py-3 px-4"><StatusBadge status={request.status} /></td>
                  <td className="py-3 px-4">
                    <select
                      className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-3 py-2 text-slate-100"
                      value={request.assignedVolunteer?._id || ""}
                      onChange={(e) => assignVolunteer(request._id, e.target.value)}
                    >
                      <option value="">Assign volunteer</option>
                      {volunteers.map((volunteer) => (
                        <option key={volunteer._id} value={volunteer._id}>
                          {volunteer.name}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export default AdminDashboardPage;
