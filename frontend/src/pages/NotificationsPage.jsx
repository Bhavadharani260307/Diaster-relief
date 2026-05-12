import { useEffect, useState } from "react";
import API from "../services/api";
import Card from "../components/Card";
import Loading from "../components/Loading";
import Alert from "../components/Alert";

function NotificationsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotifications = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await API.get("/notifications");
      setItems(data);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to fetch notifications.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markRead = async (id) => {
    try {
      await API.put(`/notifications/${id}/read`);
      fetchNotifications();
    } catch (err) {
      setError(err.response?.data?.message || "Could not mark read.");
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="space-y-4">
      <Alert message={error} type="error" />
      {items.length === 0 ? (
        <Card title="Notifications">
          <p className="text-slate-400">No notifications yet. All systems are stable.</p>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {items.map((item) => (
            <Card key={item._id} title={item.type}>
              <p className="text-slate-300">{item.message}</p>
              <p className="mt-2 text-xs text-slate-500">{new Date(item.createdAt).toLocaleString()}</p>
              {!item.isRead && (
                <button
                  onClick={() => markRead(item._id)}
                  className="mt-4 inline-flex rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  Mark as Read
                </button>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotificationsPage;
