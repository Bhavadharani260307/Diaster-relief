import { Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import API from "./services/api";
import HomePage from "./pages/HomePage";
import AuthPage from "./pages/AuthPage";
import DisastersPage from "./pages/DisastersPage";
import ResourcesPage from "./pages/ResourcesPage";
import DashboardPage from "./pages/DashboardPage";
import RequestHelpPage from "./pages/RequestHelpPage";
import NotificationsPage from "./pages/NotificationsPage";
import ViewRequestsPage from "./pages/ViewRequestsPage";

function App() {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  const onAuth = ({ token, user: authUser }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(authUser));
    setUser(authUser);
  };

  const onLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  useEffect(() => {
    const onSessionExpired = () => setUser(null);
    window.addEventListener("session-expired", onSessionExpired);
    return () => window.removeEventListener("session-expired", onSessionExpired);
  }, []);

  useEffect(() => {
    if (!user) {
      setUnreadNotifications(0);
      return;
    }
    API.get("/notifications")
      .then((res) => {
        setUnreadNotifications(res.data.filter((notification) => !notification.isRead).length);
      })
      .catch(() => {});
  }, [user]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar user={user} onLogout={onLogout} unreadNotifications={unreadNotifications} />
      <main className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<AuthPage mode="login" onAuth={onAuth} />} />
          <Route path="/register" element={<AuthPage mode="register" onAuth={onAuth} />} />
          <Route path="/disasters" element={<DisastersPage user={user} />} />
          <Route path="/resources" element={<ResourcesPage user={user} />} />
          <Route path="/request-help" element={<RequestHelpPage user={user} />} />
          <Route path="/dashboard" element={<DashboardPage user={user} />} />
          <Route path="/admin/requests" element={<ViewRequestsPage user={user} />} />
          <Route path="/notifications" element={<NotificationsPage user={user} />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
