import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { FormEvent } from "react";
import { motion } from "motion/react";
import { Terminal } from "lucide-react";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        const data = await res.json();
        localStorage.setItem("adminToken", data.token);
        navigate("/admin");
      } else {
        setError("Invalid credentials");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-item-hover p-8 rounded-2xl border border-border-subtle shadow-xl"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 border border-accent-red rounded-2xl flex items-center justify-center mb-4">
            <Terminal className="w-8 h-8 text-accent-red" />
          </div>
          <h1 className="text-2xl font-bold uppercase tracking-tight">Admin Access</h1>
          <p className="text-secondary text-sm text-center">Authorize secure system entry.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-secondary">Email</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-bg border border-border-subtle p-4 rounded-xl outline-none focus:border-ink transition-colors"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-secondary">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-bg border border-border-subtle p-4 rounded-xl outline-none focus:border-ink transition-colors"
            />
          </div>

          {error && <p className="text-accent-red text-xs font-bold uppercase tracking-widest text-center">{error}</p>}

          <button
            disabled={loading}
            className="w-full border border-accent-red text-accent-red p-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center transition-opacity disabled:opacity-50"
          >
            {loading ? "Authenticating..." : "Login"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
