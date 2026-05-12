import { useMemo, useState } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import API from "../services/api";
import Alert from "../components/Alert";

const LOCATION_SUGGESTIONS = [
  { label: "Chennai", district: "Chennai", state: "Tamil Nadu", lat: 13.0827, lng: 80.2707 },
  { label: "T Nagar", district: "Chennai", state: "Tamil Nadu", lat: 13.0419, lng: 80.2372 },
  { label: "Coimbatore", district: "Coimbatore", state: "Tamil Nadu", lat: 11.0168, lng: 76.9558 },
  { label: "Madurai", district: "Madurai", state: "Tamil Nadu", lat: 9.9252, lng: 78.1198 },
  { label: "Trichy", district: "Tiruchirappalli", state: "Tamil Nadu", lat: 10.7905, lng: 78.7047 },
  { label: "Salem", district: "Salem", state: "Tamil Nadu", lat: 11.6643, lng: 78.1460 },
  { label: "Erode", district: "Erode", state: "Tamil Nadu", lat: 11.3410, lng: 77.7172 },
  { label: "Tirunelveli", district: "Tirunelveli", state: "Tamil Nadu", lat: 8.7140, lng: 77.7314 },
];

function RequestHelpPage({ user }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [trackId, setTrackId] = useState("");
  const [form, setForm] = useState({
    disasterType: "Flood",
    description: "",
    priority: "Urgent",
    location: "Chennai",
    district: "Chennai",
    state: "Tamil Nadu",
    latitude: 13.0827,
    longitude: 80.2707,
    image: null,
  });

  const mapCenter = useMemo(() => [form.latitude || 13.0827, form.longitude || 80.2707], [form.latitude, form.longitude]);

  const selectLocation = (suggestion) => {
    setForm((prev) => ({
      ...prev,
      location: suggestion.label,
      district: suggestion.district,
      state: suggestion.state,
      latitude: suggestion.lat,
      longitude: suggestion.lng,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const payload = new FormData();
      payload.append("disasterType", form.disasterType);
      payload.append("description", form.description);
      payload.append("priority", form.priority);
      payload.append("location", form.location);
      payload.append("district", form.district);
      payload.append("state", form.state);
      payload.append("latitude", String(form.latitude));
      payload.append("longitude", String(form.longitude));
      if (form.image) payload.append("image", form.image);

      const { data } = await API.post("/requests/create", payload);
      setSuccess("Request submitted successfully.");
      setTrackId(data.trackId || "N/A");
      setForm((prev) => ({ ...prev, description: "", priority: "Urgent", image: null }));
    } catch (err) {
      console.error("Request help error", err?.response?.data || err.message || err);
      setError(err.response?.data?.message || err.message || "Unable to submit request.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-8 text-slate-200 shadow-soft">
        <h2 className="text-2xl font-semibold">Please login to submit an emergency request.</h2>
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-soft">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-sky-400">Emergency Help</p>
            <h1 className="text-3xl font-semibold text-white">Report a Disaster Situation</h1>
          </div>
          <div className="rounded-3xl bg-slate-800 px-4 py-3 text-sm text-slate-300">
            Track ID: <span className="font-semibold text-white">{trackId || "Pending"}</span>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <Alert message={error || success} type={error ? "error" : "success"} />

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-slate-300">
                Disaster Type
                <select
                  value={form.disasterType}
                  onChange={(e) => setForm({ ...form, disasterType: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
                >
                  <option>Flood</option>
                  <option>Cyclone</option>
                  <option>Earthquake</option>
                  <option>Fire</option>
                  <option>Landslide</option>
                  <option>Storm</option>
                  <option>Medical</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="block text-sm text-slate-300">
                Priority
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
                >
                  <option>Urgent</option>
                  <option>Normal</option>
                </select>
              </label>
            </div>

            <label className="block text-sm text-slate-300">
              Description
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows="5"
                placeholder="Share details about the disaster situation"
                className="mt-2 w-full rounded-3xl border border-slate-800 bg-slate-950 px-4 py-4 text-slate-100 focus:border-sky-400 focus:outline-none"
                required
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm text-slate-300">
                Location
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
                  placeholder="Select city or area"
                  required
                />
              </label>
              <label className="block text-sm text-slate-300">
                Image (optional)
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setForm({ ...form, image: e.target.files?.[0] })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 file:cursor-pointer file:border-0 file:bg-slate-800 file:px-3 file:text-slate-100"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-300">
                <p className="font-semibold text-slate-100">District</p>
                <p>{form.district}</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-300">
                <p className="font-semibold text-slate-100">State</p>
                <p>{form.state}</p>
              </div>
              <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4 text-sm text-slate-300">
                <p className="font-semibold text-slate-100">Coordinates</p>
                <p>{form.latitude.toFixed(4)}, {form.longitude.toFixed(4)}</p>
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full rounded-3xl bg-sky-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Submitting request..." : "Submit Emergency Request"}
            </button>
          </form>

          <div className="space-y-4 rounded-3xl border border-slate-800 bg-slate-950/90 p-4">
            <div className="grid gap-3 sm:grid-cols-2">
              {LOCATION_SUGGESTIONS.map((option) => (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => selectLocation(option)}
                  className="rounded-3xl border border-slate-800 bg-slate-900 px-4 py-3 text-left text-slate-100 transition hover:border-sky-400"
                >
                  <p className="font-semibold">{option.label}</p>
                  <p className="text-sm text-slate-400">{option.district}, {option.state}</p>
                </button>
              ))}
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-3">
              <MapContainer center={mapCenter} zoom={11} scrollWheelZoom={false} className="leaflet-container">
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <CircleMarker center={mapCenter} radius={12} pathOptions={{ color: "#38bdf8", fillColor: "#0ea5e9", fillOpacity: 0.75 }}>
                  <Popup>{form.location}</Popup>
                </CircleMarker>
              </MapContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RequestHelpPage;
