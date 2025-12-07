import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

export default function Signup() {
  const signup = useAuthStore((s) => s.login);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      alert("Enter a valid email address.");
      return;
    }
    signup(email);
    navigate("/");
  };

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center bg-slate-950">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-xl p-6 shadow-lg">
        <div className="mb-6">
          <div className="text-xs font-mono text-emerald-400 mb-1">
            NEW OPERATOR
          </div>
          <h1 className="text-2xl font-semibold text-slate-100">
            Register Access
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Create a console identity for warehouse control.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-mono text-slate-400">
              EMAIL ADDRESS
            </label>
            <input
              className="bg-slate-950 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
              placeholder="you@warehouse.example"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm py-2 rounded-md"
          >
            SIGN UP
          </button>
        </form>

        <p className="mt-4 text-xs text-slate-500">
          Already registered?{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-emerald-400 hover:underline"
          >
            Go to login
          </button>
        </p>
      </div>
    </div>
  );
}
