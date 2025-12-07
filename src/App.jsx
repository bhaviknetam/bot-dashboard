import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import BotInit from "./components/BotInit";

import { useAuthStore } from "./store/authStore";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import BotStatus from "./pages/BotStatus";
import TaskCenter from "./pages/TaskCenter";
import Analytics from "./pages/Analytics";
import MapPage from "./pages/MapPage";

export default function App() {
  const user = useAuthStore((s) => s.user);

  const Protected = ({ children }) =>
    user ? children : <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <BotInit />
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 pb-10">
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected */}
          <Route
            path="/"
            element={
              <Protected>
                <Dashboard />
              </Protected>
            }
          />
          <Route
            path="/bots"
            element={
              <Protected>
                <BotStatus />
              </Protected>
            }
          />
          <Route
            path="/tasks"
            element={
              <Protected>
                <TaskCenter />
              </Protected>
            }
          />
          <Route
            path="/analytics"
            element={
              <Protected>
                <Analytics />
              </Protected>
            }
          />
          <Route
            path="/map"
            element={
              <Protected>
                <MapPage />
              </Protected>
            }
          />

          {/* Fallback */}
          <Route
            path="*"
            element={<Navigate to={user ? "/" : "/login"} replace />}
          />
        </Routes>
      </main>
    </div>
  );
}
