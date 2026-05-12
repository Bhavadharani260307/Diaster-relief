import { useEffect, useState } from "react";
import API from "../services/api";
import Card from "../components/Card";
import Loading from "../components/Loading";
import Alert from "../components/Alert";
import { LOCATIONS } from "../constants/locations";

function ResourcesPage({ user }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [form, setForm] = useState({
    name: "",
    category: "food",
    quantity: 1,
    location: LOCATIONS[0],
  });
  const [editMap, setEditMap] = useState({});

  const canManage = user && (user.role === "admin" || user.role === "volunteer");

  const fetchData = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (locationFilter.trim()) params.set("location", locationFilter.trim());
      if (categoryFilter.trim()) params.set("category", categoryFilter.trim());
      const query = params.toString();
      const { data } = await API.get(`/resources${query ? `?${query}` : ""}`);
      setItems(data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load resources");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addResource = async (e) => {
    e.preventDefault();
    try {
      await API.post("/resources", { ...form, quantity: Number(form.quantity) });
      setForm({ name: "", category: "food", quantity: 1, location: LOCATIONS[0] });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add resource");
    }
  };

  const updateResource = async (id) => {
    try {
      const payload = editMap[id];
      await API.put(`/resources/${id}`, {
        quantity: Number(payload.quantity),
        status: payload.status,
      });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update resource");
    }
  };

  return (
    <div>
      <div className="toolbar">
        <input placeholder="Search resources" value={search} onChange={(e) => setSearch(e.target.value)} />
        <input placeholder="Location" value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} />
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All Categories</option>
          <option value="food">Food</option>
          <option value="water">Water</option>
          <option value="medicine">Medicine</option>
          <option value="clothes">Clothes</option>
          <option value="other">Other</option>
        </select>
        <button onClick={fetchData}>Search</button>
      </div>
      <Alert message={error} type="error" />
      {canManage && (
        <form className="inline-form" onSubmit={addResource}>
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="food">Food</option>
            <option value="water">Water</option>
            <option value="medicine">Medicine</option>
            <option value="clothes">Clothes</option>
            <option value="other">Other</option>
          </select>
          <input type="number" min="1" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required />
          <select value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}>
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
          <button>Add</button>
        </form>
      )}
      {loading ? (
        <Loading />
      ) : (
        <div className="grid">
          {items.map((item) => (
            <Card key={item._id} title={item.name}>
              <p><strong>Category:</strong> {item.category}</p>
              <p><strong>Quantity:</strong> {item.quantity}</p>
              <p><strong>Location:</strong> {item.location}</p>
              <p><strong>Status:</strong> {item.status}</p>
              {canManage && (
                <div className="inline-form">
                  <input
                    type="number"
                    min="0"
                    value={editMap[item._id]?.quantity ?? item.quantity}
                    onChange={(e) =>
                      setEditMap((prev) => ({
                        ...prev,
                        [item._id]: {
                          quantity: e.target.value,
                          status: prev[item._id]?.status ?? item.status,
                        },
                      }))
                    }
                  />
                  <select
                    value={editMap[item._id]?.status ?? item.status}
                    onChange={(e) =>
                      setEditMap((prev) => ({
                        ...prev,
                        [item._id]: {
                          quantity: prev[item._id]?.quantity ?? item.quantity,
                          status: e.target.value,
                        },
                      }))
                    }
                  >
                    <option value="available">Available</option>
                    <option value="depleted">Depleted</option>
                    <option value="limited">Limited</option>
                  </select>
                  <button onClick={() => updateResource(item._id)}>Update Quantity/Status</button>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export default ResourcesPage;
