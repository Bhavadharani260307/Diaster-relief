import { useEffect, useState } from "react";
import API from "../services/api";
import Card from "../components/Card";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import StatusBadge from "../components/StatusBadge";

function RequestsPage({ user }) {
  const [resources, setResources] = useState([]);
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ resource_id: "", quantity_needed: 1, location: "" });

  const canApprove = user && user.role === "admin";

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resourcesRes, requestsRes] = await Promise.all([
        API.get("/resources"),
        user ? API.get("/requests") : Promise.resolve({ data: [] }),
      ]);
      setResources(resourcesRes.data);
      setRequests(requestsRes.data);
      if (!form.resource_id && resourcesRes.data.length) {
        setForm((prev) => ({ ...prev, resource_id: resourcesRes.data[0]._id }));
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load request data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const submitRequest = async (e) => {
    e.preventDefault();
    try {
      await API.post("/requests", { ...form, quantity_needed: Number(form.quantity_needed) });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit request");
    }
  };

  const approveRequest = async (requestId, quantity) => {
    try {
      await API.post("/allocations", { request_id: requestId, quantity });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to approve request");
    }
  };

  const rejectRequest = async (requestId) => {
    try {
      await API.put(`/requests/${requestId}/status`, { status: "Rejected" });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to reject request");
    }
  };

  if (loading) return <Loading />;

  return (
    <div>
      <Alert message={error} type="error" />
      {user ? (
        <form className="inline-form" onSubmit={submitRequest}>
          <select
            value={form.resource_id}
            onChange={(e) => setForm({ ...form, resource_id: e.target.value })}
            required
          >
            {resources.map((resource) => (
              <option key={resource._id} value={resource._id}>
                {resource.name} ({resource.quantity} left)
              </option>
            ))}
          </select>
          <input
            type="number"
            min="1"
            value={form.quantity_needed}
            onChange={(e) => setForm({ ...form, quantity_needed: e.target.value })}
            required
          />
          <input
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
          />
          <button>Request</button>
        </form>
      ) : (
        <p>Please login to create requests.</p>
      )}

      <div className="grid">
        {requests.map((request) => (
          <Card key={request._id} title={`Request - ${request.status}`}>
            <p><strong>Resource:</strong> {request.resource_id?.name || "N/A"}</p>
            <p><strong>Needed:</strong> {request.quantity_needed}</p>
            <p><strong>Location:</strong> {request.location}</p>
            <p><strong>Priority:</strong> {request.priority || "Normal"}</p>
            <p><StatusBadge status={request.status} /></p>
            {canApprove && request.status === "Pending" && (
              <div className="toolbar">
                <button onClick={() => approveRequest(request._id, request.quantity_needed)}>Approve</button>
                <button onClick={() => rejectRequest(request._id)}>Reject</button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

export default RequestsPage;
