import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function Navbar() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-4 py-3 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        {/* LEFT — BRAND */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 text-slate-900 font-bold
                          rounded-lg flex items-center justify-center text-sm font-mono">
            BOT
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-[10px] text-emerald-400 font-mono">
              WAREHOUSE CONTROL
            </span>
            <span className="text-lg text-slate-100 font-semibold">
              Robotics Console
            </span>
          </div>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center gap-6 text-sm font-mono">
          {user && (
            <>
              <Link to="/" className="nav-link">Dashboard</Link>
              <Link to="/bots" className="nav-link">Bots</Link>
              <Link to="/tasks" className="nav-link">Tasks</Link>
              <Link to="/analytics" className="nav-link">Analytics</Link>
              <Link to="/map" className="nav-link">Map</Link>
            </>
          )}

          {!user && (
            <>
              <Link to="/login" className="nav-link">Login</Link>
              <Link to="/signup" className="nav-link">Signup</Link>
            </>
          )}

          {user && (
            <button
              onClick={logout}
              className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700
                         text-slate-200 hover:bg-slate-700 transition text-xs"
            >
              LOG OUT
            </button>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-slate-200 text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE COLLAPSIBLE MENU */}
      {open && (
        <div className="md:hidden mt-3 bg-slate-800 border border-slate-700
                        rounded-lg p-4 flex flex-col gap-3 text-sm font-mono">

          {user && (
            <>
              <Link to="/" className="mobile-link" onClick={() => setOpen(false)}>Dashboard</Link>
              <Link to="/bots" className="mobile-link" onClick={() => setOpen(false)}>Bots</Link>
              <Link to="/tasks" className="mobile-link" onClick={() => setOpen(false)}>Tasks</Link>
              <Link to="/analytics" className="mobile-link" onClick={() => setOpen(false)}>Analytics</Link>
              <Link to="/map" className="mobile-link" onClick={() => setOpen(false)}>Map</Link>

              <button
                onClick={() => { logout(); setOpen(false); }}
                className="w-full py-2 rounded-md bg-slate-900 text-slate-200 
                           border border-slate-600 text-xs"
              >
                LOG OUT
              </button>
            </>
          )}

          {!user && (
            <>
              <Link to="/login" className="mobile-link" onClick={() => setOpen(false)}>Login</Link>
              <Link to="/signup" className="mobile-link" onClick={() => setOpen(false)}>Signup</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

/* Tailwind utility overrides */
const navLink =
  "text-slate-300 hover:text-emerald-400 transition tracking-wide";

const mobileLink =
  "text-slate-200 hover:text-emerald-400 transition py-1";
