import { useEffect, useState } from "react";
import API from "../services/api";
import StatusBadge from "../components/StatusBadge";
import Alert from "../components/Alert";

function ViewRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [error, setError] = useState("");
  const [selectedVolunteer, setSelectedVolunteer] = useState({});
  const [message, setMessage] = useState("");

  const fetchData = async () => {
    try {
      const [reqRes, volRes] = await Promise.all([API.get("/requests/all"), API.get("/volunteers")]);
      setRequests(reqRes.data);
      setVolunteers(volRes.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load requests");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await API.put(`/requests/status/${id}`, { status });
      setMessage("Request status updated.");
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update status.");
    }
  };

  const assignVolunteer = async (requestId) => {
    const volunteerId = selectedVolunteer[requestId];
    if (!volunteerId) return;
    try {
      await API.put(`/requests/status/${requestId}`, { assignedVolunteerId: volunteerId });
      setMessage("Volunteer assigned.");
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to assign volunteer.");
    }
  };

  return (
    <div className="space-y-6">
      <Alert message={error || message} type={error ? "error" : "success"} />
      <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900/90 p-4 shadow-soft">
        <table className="min-w-full divide-y divide-slate-800 text-sm text-slate-200">
          <thead>
            <tr>
              <th className="py-3 px-4 text-left">Track ID</th>
              <th className="py-3 px-4 text-left">User</th>
              <th className="py-3 px-4 text-left">Location</th>
              <th className="py-3 px-4 text-left">Status</th>
              <th className="py-3 px-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {requests.map((request) => (
              <tr key={request._id} className="hover:bg-slate-900/80">
                <td className="py-3 px-4">{request.trackId}</td>
                <td className="py-3 px-4">{request.userId?.name}</td>
                <td className="py-3 px-4">{request.location}</td>
                <td className="py-3 px-4"><StatusBadge status={request.status} /></td>
                <td className="py-3 px-4 space-y-2">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <button
                      onClick={() => updateStatus(request._id, "In Progress")}
                      className="rounded-2xl bg-slate-800 px-3 py-2 text-xs text-slate-200 hover:bg-slate-700"
                    >
                      In Progress
                    </button>
                    <button
                      onClick={() => updateStatus(request._id, "Completed")}
                      className="rounded-2xl bg-sky-500 px-3 py-2 text-xs text-slate-950 hover:bg-sky-400"
                    >
                      Complete
                    </button>
                  </div>
                  <div className="flex flex-col gap-2">
                    <select
                      value={selectedVolunteer[request._id] || ""}
                      onChange={(e) => setSelectedVolunteer((prev) => ({ ...prev, [request._id]: e.target.value }))}
                      className="rounded-2xl border border-slate-800 bg-slate-950 px-3 py-2 text-slate-200"
                    >
                      <option value="">Assign Volunteer</option>
                      {volunteers.map((volunteer) => (
                        <option key={volunteer._id} value={volunteer._id}>
                          {volunteer.name}
                        </option>
                      ))}
                    </select>
                    <button
                      onClick={() => assignVolunteer(request._id)}
                      className="rounded-2xl bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                    >
                      Assign
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewRequestsPage;
