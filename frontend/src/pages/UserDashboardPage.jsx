import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import API from "../services/api";
import Card from "../components/Card";
import StatusBadge from "../components/StatusBadge";
import Alert from "../components/Alert";

function UserDashboardPage() {
  const [requests, setRequests] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState({ request_id: "", rating: 5, comment: "" });

  const completedRequests = useMemo(
    () => requests.filter((request) => request.status === "Completed"),
    [requests]
  );

  const summary = useMemo(
    () => [
      { name: "Pending", value: requests.filter((r) => r.status === "Pending").length },
      { name: "Assigned", value: requests.filter((r) => r.status === "Assigned").length },
      { name: "In Progress", value: requests.filter((r) => r.status === "In Progress").length },
      { name: "Completed", value: completedRequests.length },
    ],
    [requests, completedRequests.length]
  );

  const fetchData = async () => {
    try {
      const [reqRes, notifRes] = await Promise.all([API.get("/requests"), API.get("/notifications")]);
      setRequests(reqRes.data);
      setNotifications(notifRes.data);
      const completed = reqRes.data.find((request) => request.status === "Completed");
      if (completed) setFeedback((prev) => ({ ...prev, request_id: completed._id }));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load dashboard");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const submitFeedback = async (e) => {
    e.preventDefault();
    try {
      await API.post("/feedback/add", { request_id: feedback.request_id, rating: Number(feedback.rating), comment: feedback.comment });
      setFeedback({ request_id: "", rating: 5, comment: "" });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit feedback");
    }
  };

  return (
    <div className="space-y-6">
      <Alert message={error} type="error" />
      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <Card title="Your Emergency Requests">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-800 text-left text-sm text-slate-200">
              <thead>
                <tr>
                  <th className="py-3 px-4">Track</th>
                  <th className="py-3 px-4">Type</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {requests.map((request) => (
                  <tr key={request._id} className="hover:bg-slate-900/80">
                    <td className="py-3 px-4">{request.trackId}</td>
                    <td className="py-3 px-4">{request.disasterType}</td>
                    <td className="py-3 px-4">{request.location}</td>
                    <td className="py-3 px-4"><StatusBadge status={request.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card title="Quick Status Overview">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summary} margin={{ top: 10, right: 10, left: -12, bottom: 0 }}>
                <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: "#0f172a", border: "none" }} />
                <Bar dataKey="value" fill="#38bdf8" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_0.75fr]">
        <Card title="Notifications">
          <div className="space-y-3">
            {notifications.map((notification) => (
              <div key={notification._id} className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
                <p className="text-sm text-slate-300">{notification.message}</p>
                <p className="mt-2 text-xs text-slate-500">{new Date(notification.createdAt).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Feedback & Rating">
          <form className="space-y-4" onSubmit={submitFeedback}>
            <select
              value={feedback.request_id}
              onChange={(e) => setFeedback({ ...feedback, request_id: e.target.value })}
              className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
              required
            >
              <option value="">Select completed request</option>
              {completedRequests.map((request) => (
                <option key={request._id} value={request._id}>{request.trackId} • {request.location}</option>
              ))}
            </select>
            <select
              value={feedback.rating}
              onChange={(e) => setFeedback({ ...feedback, rating: e.target.value })}
              className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
            >
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>{value} Stars</option>
              ))}
            </select>
            <textarea
              rows="4"
              value={feedback.comment}
              onChange={(e) => setFeedback({ ...feedback, comment: e.target.value })}
              className="w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-slate-100 focus:border-sky-400 focus:outline-none"
              placeholder="Share your feedback after rescue completion"
              required
            />
            <button className="w-full rounded-3xl bg-sky-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-sky-400">
              Submit Feedback
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default UserDashboardPage;
