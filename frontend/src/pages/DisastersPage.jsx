import { useEffect, useState } from "react";
import API from "../services/api";
import Card from "../components/Card";
import Loading from "../components/Loading";
import Alert from "../components/Alert";
import { LOCATIONS } from "../constants/locations";

function DisastersPage({ user }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [form, setForm] = useState({
    title: "",
    type: "",
    location: LOCATIONS[0],
    description: "",
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (location.trim()) params.set("location", location.trim());
      if (type.trim()) params.set("type", type.trim());
      const query = params.toString();
      const { data } = await API.get(`/disasters${query ? `?${query}` : ""}`);
      setItems(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load disasters");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addDisaster = async (e) => {
    e.preventDefault();
    try {
      await API.post("/disasters", form);
      setForm({ title: "", type: "", location: LOCATIONS[0], description: "" });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add disaster");
    }
  };

  return (
    <div>
      <div className="toolbar">
        <input
          placeholder="Search disasters"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <input
          placeholder="Type"
          value={type}
          onChange={(e) => setType(e.target.value)}
        />
        <button onClick={fetchData}>Search</button>
      </div>
      <Alert message={error} type="error" />
      {user && (
        <form className="inline-form" onSubmit={addDisaster}>
          <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input placeholder="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} required />
          <select value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <button>Add</button>
        </form>
      )}
      {loading ? (
        <Loading />
      ) : (
        <div className="grid">
          {items.map((item) => (
            <Card key={item._id} title={item.title}>
              <p><strong>Type:</strong> {item.type}</p>
              <p><strong>Location:</strong> {item.location}</p>
              <p>{item.description}</p>
              <p><strong>Reported By:</strong> {item.reportedBy?.name || "Unknown"}</p>
              <p><strong>Date:</strong> {new Date(item.createdAt).toLocaleString()}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default DisastersPage;
