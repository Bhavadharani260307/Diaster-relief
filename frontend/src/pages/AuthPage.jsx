import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Alert from "../components/Alert";
import { FiEye, FiEyeOff } from "react-icons/fi";

const ROLES = [
  { value: "user", label: "Community User" },
  { value: "volunteer", label: "Volunteer / NGO" },
  { value: "admin", label: "Admin" },
];

function AuthPage({ mode, onAuth }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "user",
    district: "",
    location: "",
    profileImage: null,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const passwordStrength = useMemo(() => {
    const { password } = form;
    if (!password) return "";
    if (password.length >= 12 && /[A-Z]/.test(password) && /\d/.test(password)) return "Strong";
    if (password.length >= 8) return "Medium";
    return "Weak";
  }, [form.password]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    if (mode === "register" && form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      setLoading(false);
      return;
    }

    try {
      if (mode === "login") {
        const { data } = await API.post("/auth/login", {
          email: form.email,
          password: form.password,
        });
        onAuth(data);
      } else {
        const payload = new FormData();
        payload.append("name", form.name);
        payload.append("email", form.email);
        payload.append("phone", form.phone);
        payload.append("password", form.password);
        payload.append("role", form.role);
        payload.append("district", form.district);
        payload.append("location", form.location);
        if (form.profileImage) payload.append("profileImage", form.profileImage);

        const { data } = await API.post("/auth/register", payload);
        onAuth(data);
      }
      navigate("/dashboard");
    } catch (err) {
      console.error("Auth error", err?.response?.data || err.message || err);
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          err.message ||
          "Authentication failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-soft backdrop-blur-lg sm:p-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.25em] text-sky-400">Disaster Relief</p>
          <h1 className="text-3xl font-semibold text-white">{mode === "login" ? "Welcome Back" : "Create Account"}</h1>
          <p className="mt-2 text-slate-400">Secure access for users, volunteers and admins.</p>
        </div>
      </div>

      <Alert message={error || message} type={error ? "error" : "success"} />

      <form className="space-y-4" onSubmit={handleSubmit}>
        {mode === "register" && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm text-slate-300">Full Name</span>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
                  placeholder="Aarthi K"
                  required
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-300">Phone Number</span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
                  placeholder="+91 98765 43210"
                />
              </label>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm text-slate-300">District</span>
                <input
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
                  placeholder="Chennai"
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-300">Current Location</span>
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
                  placeholder="T Nagar, Chennai"
                />
              </label>
            </div>
            <label className="block">
              <span className="text-sm text-slate-300">Role</span>
              <select
                className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                {ROLES.map((role) => (
                  <option key={role.value} value={role.value}>
                    {role.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="text-sm text-slate-300">Profile Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setForm({ ...form, profileImage: e.target.files?.[0] })}
                className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 file:cursor-pointer file:border-0 file:bg-slate-800 file:px-3 file:text-slate-100"
              />
            </label>
          </>
        )}

        <label className="block">
          <span className="text-sm text-slate-300">Email</span>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
            placeholder="email@example.com"
            required
          />
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block relative">
            <span className="text-sm text-slate-300">Password</span>
            <input
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 pr-12 text-slate-100 focus:border-sky-400 focus:outline-none"
              placeholder="••••••••"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-4 top-[2.55rem] text-slate-400"
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </label>
          {mode === "register" && (
            <label className="block">
              <span className="text-sm text-slate-300">Confirm Password</span>
              <input
                type="password"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 focus:border-sky-400 focus:outline-none"
                placeholder="••••••••"
                required
              />
            </label>
          )}
        </div>

        {mode === "register" && (
          <p className="text-sm text-slate-400">Password strength: <span className="font-semibold text-sky-300">{passwordStrength}</span></p>
        )}

        <button
          className="w-full rounded-2xl bg-sky-500 px-5 py-3 text-base font-semibold text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={loading}
        >
          {loading ? "Processing..." : mode === "login" ? "Login" : "Register"}
        </button>

        {mode === "login" && (
          <p className="text-center text-sm text-slate-500">Forgot password? Contact support for access recovery.</p>
        )}
      </form>
    </div>
  );
}

export default AuthPage;
