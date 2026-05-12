import { Link, useNavigate } from "react-router-dom";
import { FiBell, FiHome, FiLogOut, FiShield, FiUsers } from "react-icons/fi";

function Navbar({ user, onLogout, unreadNotifications }) {
  const navigate = useNavigate();

  const logout = () => {
    onLogout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 text-lg font-semibold text-sky-300">
          <FiShield className="h-5 w-5" />
          Disaster Relief RMS
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-slate-200">
          <Link className="rounded-xl px-3 py-2 hover:bg-slate-800" to="/">Home</Link>
          <Link className="rounded-xl px-3 py-2 hover:bg-slate-800" to="/disasters">Disasters</Link>
          <Link className="rounded-xl px-3 py-2 hover:bg-slate-800" to="/resources">Resources</Link>
          <Link className="rounded-xl px-3 py-2 hover:bg-slate-800" to="/request-help">Request Help</Link>
          <Link className="rounded-xl px-3 py-2 hover:bg-slate-800" to="/dashboard">Dashboard</Link>
          {user?.role === "admin" && (
            <Link className="rounded-xl px-3 py-2 hover:bg-slate-800" to="/admin/requests">Manage</Link>
          )}
        </nav>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <Link
                to="/notifications"
                className="relative rounded-xl px-3 py-2 text-slate-200 hover:bg-slate-800"
              >
                <FiBell className="inline h-5 w-5" />
                {unreadNotifications > 0 && (
                  <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-rose-500 px-1.5 text-[0.65rem] font-semibold text-white">
                    {unreadNotifications}
                  </span>
                )}
              </Link>
              <span className="hidden rounded-full bg-slate-800 px-3 py-2 text-sm uppercase text-slate-200 sm:inline-flex">
                {user.role}
              </span>
              <button
                onClick={logout}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-3 py-2 text-sm text-slate-200 transition hover:bg-slate-700"
              >
                <FiLogOut className="h-4 w-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link className="rounded-xl bg-slate-800 px-3 py-2 text-sm text-slate-200 transition hover:bg-slate-700" to="/login">
                Login
              </Link>
              <Link className="rounded-xl bg-sky-500 px-3 py-2 text-sm text-slate-950 transition hover:bg-sky-400" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
