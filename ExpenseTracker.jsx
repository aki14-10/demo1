import { useState, useEffect, useRef } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend } from "recharts";

// ─── Palette & Constants ────────────────────────────────────────────────
const COLORS = {
  food: "#FF6B6B",
  medical: "#4ECDC4",
  clothes: "#A78BFA",
  transport: "#FBBF24",
  entertainment: "#34D399",
  miscellaneous: "#F97316",
  utilities: "#60A5FA",
  education: "#F472B6",
};

const CATEGORIES = ["food", "medical", "clothes", "transport", "entertainment", "miscellaneous", "utilities", "education"];

const WALLETS = [
  { id: "phonepe", name: "PhonePe", color: "#5F259F", icon: "📱", bg: "#EDE9F6" },
  { id: "paytm", name: "Paytm", color: "#00BAF2", icon: "💙", bg: "#E0F6FE" },
  { id: "googlepay", name: "Google Pay", color: "#4285F4", icon: "🔵", bg: "#E8F0FE" },
  { id: "cash", name: "Cash", color: "#22C55E", icon: "💵", bg: "#DCFCE7" },
  { id: "card", name: "Debit/Credit", color: "#EF4444", icon: "💳", bg: "#FEE2E2" },
];

const SAMPLE_EXPENSES = [
  { id: 1, title: "Swiggy Order", amount: 320, category: "food", wallet: "googlepay", date: "2025-05-14", note: "Dinner" },
  { id: 2, title: "Apollo Pharmacy", amount: 850, category: "medical", wallet: "phonepe", date: "2025-05-13", note: "Medicines" },
  { id: 3, title: "Zara T-Shirt", amount: 1499, category: "clothes", wallet: "paytm", date: "2025-05-12", note: "" },
  { id: 4, title: "Ola Cab", amount: 240, category: "transport", wallet: "googlepay", date: "2025-05-12", note: "Office commute" },
  { id: 5, title: "PVR Movies", amount: 580, category: "entertainment", wallet: "paytm", date: "2025-05-11", note: "Weekend" },
  { id: 6, title: "Electricity Bill", amount: 1200, category: "utilities", wallet: "phonepe", date: "2025-05-10", note: "" },
  { id: 7, title: "Zepto Groceries", amount: 760, category: "food", wallet: "googlepay", date: "2025-05-09", note: "Weekly groceries" },
  { id: 8, title: "Gym Membership", amount: 2000, category: "miscellaneous", wallet: "card", date: "2025-05-08", note: "Monthly" },
  { id: 9, title: "BYJU's Course", amount: 3500, category: "education", wallet: "card", date: "2025-05-07", note: "" },
  { id: 10, title: "Dominos Pizza", amount: 445, category: "food", wallet: "phonepe", date: "2025-05-06", note: "" },
  { id: 11, title: "Doctor Visit", amount: 700, category: "medical", wallet: "cash", date: "2025-05-05", note: "GP Consultation" },
  { id: 12, title: "Myntra Jeans", amount: 1200, category: "clothes", wallet: "paytm", date: "2025-05-04", note: "" },
  { id: 13, title: "Metro Card", amount: 200, category: "transport", wallet: "googlepay", date: "2025-05-03", note: "Recharge" },
  { id: 14, title: "Spotify Premium", amount: 119, category: "entertainment", wallet: "card", date: "2025-05-02", note: "" },
  { id: 15, title: "Water Bill", amount: 350, category: "utilities", wallet: "phonepe", date: "2025-05-01", note: "" },
];

// ─── Utility Functions ───────────────────────────────────────────────────
const formatINR = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const getDayName = (dateStr) => new Date(dateStr).toLocaleDateString("en-IN", { weekday: "short" });
const getDateLabel = (dateStr) => new Date(dateStr).toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
const getMonthLabel = (dateStr) => new Date(dateStr).toLocaleDateString("en-IN", { month: "short", year: "2-digit" });

// ─── Login Screen ────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("login");

  const handleSubmit = () => {
    if (!form.email || !form.password) { setError("Please fill all fields"); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin({ name: "Arjun Sharma", email: form.email, avatar: "AS" }); }, 900);
  };

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #0F0F1A 0%, #1A1A2E 50%, #16213E 100%)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", padding: "20px" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap'); * { box-sizing: border-box; } :root { scrollbar-width: thin; scrollbar-color: #A78BFA #1A1A2E; }`}</style>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div style={{ width: "64px", height: "64px", background: "linear-gradient(135deg, #A78BFA, #60A5FA)", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", margin: "0 auto 16px", boxShadow: "0 0 40px rgba(167,139,250,0.4)" }}>₹</div>
          <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "28px", fontWeight: 800, color: "#fff", margin: 0 }}>Kharch<span style={{ color: "#A78BFA" }}>Wise</span></h1>
          <p style={{ color: "#6B7280", fontSize: "14px", marginTop: "6px" }}>Your smart expense companion</p>
        </div>

        {/* Card */}
        <div style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)", borderRadius: "24px", border: "1px solid rgba(255,255,255,0.08)", padding: "32px", boxShadow: "0 32px 64px rgba(0,0,0,0.5)" }}>
          {/* Tabs */}
          <div style={{ display: "flex", background: "rgba(255,255,255,0.05)", borderRadius: "12px", padding: "4px", marginBottom: "28px" }}>
            {["login", "signup"].map(t => (
              <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: "10px", borderRadius: "9px", border: "none", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "14px", transition: "all 0.2s", background: tab === t ? "rgba(167,139,250,0.3)" : "transparent", color: tab === t ? "#A78BFA" : "#6B7280" }}>
                {t === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          {tab === "signup" && (
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", color: "#9CA3AF", fontSize: "12px", fontWeight: 600, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Full Name</label>
              <input placeholder="Arjun Sharma" style={{ width: "100%", padding: "14px 16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff", fontSize: "15px", outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
            </div>
          )}

          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", color: "#9CA3AF", fontSize: "12px", fontWeight: 600, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Email</label>
            <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="arjun@example.com" type="email" style={{ width: "100%", padding: "14px 16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff", fontSize: "15px", outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
          </div>

          <div style={{ marginBottom: "24px" }}>
            <label style={{ display: "block", color: "#9CA3AF", fontSize: "12px", fontWeight: 600, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Password</label>
            <input value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} onKeyDown={e => e.key === "Enter" && handleSubmit()} placeholder="••••••••" type="password" style={{ width: "100%", padding: "14px 16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff", fontSize: "15px", outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
          </div>

          {error && <p style={{ color: "#FF6B6B", fontSize: "13px", marginBottom: "16px", textAlign: "center" }}>{error}</p>}

          <button onClick={handleSubmit} style={{ width: "100%", padding: "15px", background: "linear-gradient(135deg, #A78BFA, #60A5FA)", border: "none", borderRadius: "12px", color: "#fff", fontSize: "16px", fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", transition: "opacity 0.2s", opacity: loading ? 0.7 : 1 }}>
            {loading ? "Signing in..." : tab === "login" ? "Sign In →" : "Create Account →"}
          </button>

          <div style={{ marginTop: "24px", textAlign: "center" }}>
            <p style={{ color: "#4B5563", fontSize: "12px", marginBottom: "12px" }}>Or continue with</p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              {WALLETS.slice(0, 3).map(w => (
                <button key={w.id} onClick={() => onLogin({ name: "Demo User", email: "demo@kharchwise.in", avatar: "DU" })} style={{ padding: "10px 16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", color: "#fff", fontSize: "13px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: "6px" }}>
                  {w.icon} {w.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p style={{ textAlign: "center", color: "#374151", fontSize: "12px", marginTop: "20px" }}>🔒 256-bit encrypted • Your data stays private</p>
      </div>
    </div>
  );
}

// ─── Add Expense Modal ───────────────────────────────────────────────────
function AddExpenseModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ title: "", amount: "", category: "food", wallet: "googlepay", date: new Date().toISOString().split("T")[0], note: "" });
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleAdd = () => {
    if (!form.title || !form.amount) return;
    onAdd({ ...form, id: Date.now(), amount: parseFloat(form.amount) });
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "20px" }}>
      <div style={{ background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "24px", padding: "32px", width: "100%", maxWidth: "480px", boxShadow: "0 40px 80px rgba(0,0,0,0.6)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "28px" }}>
          <h2 style={{ fontFamily: "'Syne', sans-serif", color: "#fff", margin: 0, fontSize: "20px" }}>Add Expense</h2>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.08)", border: "none", borderRadius: "10px", color: "#9CA3AF", width: "36px", height: "36px", cursor: "pointer", fontSize: "18px" }}>×</button>
        </div>

        {[
          { label: "Title", key: "title", type: "text", placeholder: "e.g. Swiggy Order" },
          { label: "Amount (₹)", key: "amount", type: "number", placeholder: "0.00" },
          { label: "Date", key: "date", type: "date" },
        ].map(f => (
          <div key={f.key} style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", color: "#9CA3AF", fontSize: "12px", fontWeight: 600, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>{f.label}</label>
            <input value={form[f.key]} onChange={e => set(f.key, e.target.value)} type={f.type} placeholder={f.placeholder} style={{ width: "100%", padding: "13px 16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff", fontSize: "15px", outline: "none", fontFamily: "'DM Sans', sans-serif", colorScheme: "dark" }} />
          </div>
        ))}

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", color: "#9CA3AF", fontSize: "12px", fontWeight: 600, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Category</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {CATEGORIES.map(c => (
              <button key={c} onClick={() => set("category", c)} style={{ padding: "7px 14px", borderRadius: "20px", border: `2px solid ${form.category === c ? COLORS[c] : "rgba(255,255,255,0.08)"}`, background: form.category === c ? `${COLORS[c]}22` : "transparent", color: form.category === c ? COLORS[c] : "#6B7280", fontSize: "13px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, textTransform: "capitalize", transition: "all 0.15s" }}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label style={{ display: "block", color: "#9CA3AF", fontSize: "12px", fontWeight: 600, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Payment via</label>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {WALLETS.map(w => (
              <button key={w.id} onClick={() => set("wallet", w.id)} style={{ padding: "7px 14px", borderRadius: "20px", border: `2px solid ${form.wallet === w.id ? w.color : "rgba(255,255,255,0.08)"}`, background: form.wallet === w.id ? `${w.color}22` : "transparent", color: form.wallet === w.id ? w.color : "#6B7280", fontSize: "13px", cursor: "pointer", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, transition: "all 0.15s" }}>
                {w.icon} {w.name}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: "24px" }}>
          <label style={{ display: "block", color: "#9CA3AF", fontSize: "12px", fontWeight: 600, marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.05em" }}>Note (optional)</label>
          <input value={form.note} onChange={e => set("note", e.target.value)} placeholder="Quick note..." style={{ width: "100%", padding: "13px 16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "12px", color: "#fff", fontSize: "15px", outline: "none", fontFamily: "'DM Sans', sans-serif" }} />
        </div>

        <button onClick={handleAdd} style={{ width: "100%", padding: "15px", background: "linear-gradient(135deg, #A78BFA, #60A5FA)", border: "none", borderRadius: "12px", color: "#fff", fontSize: "16px", fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>
          + Add Expense
        </button>
      </div>
    </div>
  );
}

// ─── Main App ────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [expenses, setExpenses] = useState(SAMPLE_EXPENSES);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [showAdd, setShowAdd] = useState(false);
  const [filterPeriod, setFilterPeriod] = useState("month");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterWallet, setFilterWallet] = useState("all");
  const [search, setSearch] = useState("");

  if (!user) return <LoginScreen onLogin={setUser} />;

  // ─── Derived Data ──────────────────────────────────────────────────────
  const filtered = expenses.filter(e => {
    const now = new Date("2025-05-14");
    const d = new Date(e.date);
    let inPeriod = true;
    if (filterPeriod === "day") inPeriod = e.date === "2025-05-14";
    else if (filterPeriod === "week") inPeriod = (now - d) / 86400000 < 7;
    else if (filterPeriod === "month") inPeriod = d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    return inPeriod && (filterCategory === "all" || e.category === filterCategory) && (filterWallet === "all" || e.wallet === filterWallet) && (search === "" || e.title.toLowerCase().includes(search.toLowerCase()));
  });

  const total = filtered.reduce((s, e) => s + e.amount, 0);
  const maxExp = filtered.reduce((m, e) => e.amount > (m?.amount || 0) ? e : m, null);
  const minExp = filtered.reduce((m, e) => e.amount < (m?.amount || Infinity) ? e : m, null);

  // Category breakdown
  const catData = CATEGORIES.map(c => ({ name: c, value: filtered.filter(e => e.category === c).reduce((s, e) => s + e.amount, 0) })).filter(d => d.value > 0).sort((a, b) => b.value - a.value);

  // Wallet breakdown
  const walletData = WALLETS.map(w => ({ name: w.name, value: filtered.filter(e => e.wallet === w.id).reduce((s, e) => s + e.amount, 0), color: w.color })).filter(d => d.value > 0);

  // Pareto data (sorted desc, cumulative %)
  const paretoData = [...catData].sort((a, b) => b.value - a.value).reduce((acc, d, i) => {
    const cum = (acc[i - 1]?.cum || 0) + d.value;
    acc.push({ ...d, cum, cumPct: ((cum / total) * 100).toFixed(1) });
    return acc;
  }, []);

  // Day-wise (last 7)
  const dayData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date("2025-05-14"); d.setDate(d.getDate() - (6 - i));
    const ds = d.toISOString().split("T")[0];
    return { name: getDayName(ds), date: ds, amount: expenses.filter(e => e.date === ds).reduce((s, e) => s + e.amount, 0) };
  });

  // Nav items
  const NAV = [
    { id: "dashboard", icon: "⊞", label: "Dashboard" },
    { id: "expenses", icon: "📋", label: "Expenses" },
    { id: "analytics", icon: "📊", label: "Analytics" },
    { id: "wallets", icon: "💰", label: "Wallets" },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];

  const addExpense = (exp) => setExpenses(prev => [exp, ...prev]);

  // ─── Shared Styles ─────────────────────────────────────────────────────
  const card = (extra = {}) => ({ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "20px", padding: "24px", ...extra });
  const sectionTitle = { fontFamily: "'Syne', sans-serif", color: "#fff", fontSize: "18px", fontWeight: 700, marginBottom: "20px" };

  return (
    <div style={{ minHeight: "100vh", background: "#0A0A14", fontFamily: "'DM Sans', sans-serif", color: "#fff", display: "flex" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #0A0A14; } ::-webkit-scrollbar-thumb { background: #374151; border-radius: 2px; }
        input[type=date]::-webkit-calendar-picker-indicator { filter: invert(1); }
        button:hover { opacity: 0.88; }
      `}</style>

      {/* ── Sidebar ── */}
      <div style={{ width: "220px", minHeight: "100vh", background: "#0F0F1A", borderRight: "1px solid rgba(255,255,255,0.06)", padding: "28px 16px", display: "flex", flexDirection: "column", position: "sticky", top: 0, height: "100vh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "40px", paddingLeft: "8px" }}>
          <div style={{ width: "36px", height: "36px", background: "linear-gradient(135deg,#A78BFA,#60A5FA)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: 800 }}>₹</div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "18px" }}>Kharch<span style={{ color: "#A78BFA" }}>Wise</span></span>
        </div>

        <nav style={{ flex: 1 }}>
          {NAV.map(n => (
            <button key={n.id} onClick={() => setActiveTab(n.id)} style={{ width: "100%", display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", borderRadius: "12px", border: "none", background: activeTab === n.id ? "rgba(167,139,250,0.15)" : "transparent", color: activeTab === n.id ? "#A78BFA" : "#6B7280", fontSize: "14px", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", marginBottom: "4px", textAlign: "left", transition: "all 0.15s", borderLeft: activeTab === n.id ? "3px solid #A78BFA" : "3px solid transparent" }}>
              <span style={{ fontSize: "16px" }}>{n.icon}</span> {n.label}
            </button>
          ))}
        </nav>

        {/* User */}
        <div style={{ padding: "14px", background: "rgba(255,255,255,0.04)", borderRadius: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
            <div style={{ width: "36px", height: "36px", background: "linear-gradient(135deg,#A78BFA,#60A5FA)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 700 }}>{user.avatar}</div>
            <div><p style={{ color: "#fff", fontSize: "13px", fontWeight: 600 }}>{user.name}</p><p style={{ color: "#6B7280", fontSize: "11px" }}>{user.email.slice(0, 18)}…</p></div>
          </div>
          <button onClick={() => setUser(null)} style={{ width: "100%", padding: "8px", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "8px", color: "#EF4444", fontSize: "12px", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>Sign Out</button>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div style={{ flex: 1, padding: "32px", overflowY: "auto", maxWidth: "calc(100% - 220px)" }}>

        {/* Top Bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
          <div>
            <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: "26px", fontWeight: 800, color: "#fff" }}>
              {NAV.find(n => n.id === activeTab)?.label}
            </h1>
            <p style={{ color: "#6B7280", fontSize: "14px", marginTop: "2px" }}>May 2025 · India 🇮🇳</p>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍  Search expenses..." style={{ padding: "11px 16px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", color: "#fff", fontSize: "14px", outline: "none", fontFamily: "'DM Sans', sans-serif", width: "200px" }} />
            <button onClick={() => setShowAdd(true)} style={{ padding: "11px 20px", background: "linear-gradient(135deg,#A78BFA,#60A5FA)", border: "none", borderRadius: "12px", color: "#fff", fontSize: "14px", fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap" }}>+ Add Expense</button>
          </div>
        </div>

        {/* Period Filter */}
        <div style={{ display: "flex", gap: "8px", marginBottom: "28px", flexWrap: "wrap" }}>
          {["day", "week", "month", "all"].map(p => (
            <button key={p} onClick={() => setFilterPeriod(p)} style={{ padding: "8px 18px", borderRadius: "20px", border: `2px solid ${filterPeriod === p ? "#A78BFA" : "rgba(255,255,255,0.08)"}`, background: filterPeriod === p ? "rgba(167,139,250,0.2)" : "transparent", color: filterPeriod === p ? "#A78BFA" : "#6B7280", fontSize: "13px", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif", textTransform: "capitalize" }}>
              {p === "all" ? "All Time" : `This ${p.charAt(0).toUpperCase() + p.slice(1)}`}
            </button>
          ))}
        </div>

        {/* ═══ DASHBOARD ═══ */}
        {activeTab === "dashboard" && (
          <div>
            {/* KPI Cards */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
              {[
                { label: "Total Spent", value: formatINR(total), sub: `${filtered.length} transactions`, color: "#A78BFA", icon: "₹" },
                { label: "Highest Expense", value: maxExp ? formatINR(maxExp.amount) : "—", sub: maxExp?.title || "No data", color: "#FF6B6B", icon: "↑" },
                { label: "Lowest Expense", value: minExp ? formatINR(minExp.amount) : "—", sub: minExp?.title || "No data", color: "#34D399", icon: "↓" },
                { label: "Avg per Day", value: formatINR(Math.round(total / 14)), sub: "This month", color: "#FBBF24", icon: "≈" },
              ].map(k => (
                <div key={k.label} style={{ ...card(), position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: "16px", right: "16px", width: "40px", height: "40px", background: `${k.color}22`, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", color: k.color, fontWeight: 700 }}>{k.icon}</div>
                  <p style={{ color: "#6B7280", fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "8px" }}>{k.label}</p>
                  <p style={{ color: "#fff", fontSize: "22px", fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>{k.value}</p>
                  <p style={{ color: "#4B5563", fontSize: "12px", marginTop: "4px" }}>{k.sub}</p>
                </div>
              ))}
            </div>

            {/* Charts Row 1 */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "20px" }}>
              {/* Pie Chart */}
              <div style={card()}>
                <p style={sectionTitle}>Spending by Category</p>
                <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                  <ResponsiveContainer width="60%" height={220}>
                    <PieChart>
                      <Pie data={catData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                        {catData.map((e, i) => <Cell key={i} fill={COLORS[e.name]} />)}
                      </Pie>
                      <Tooltip formatter={(v) => formatINR(v)} contentStyle={{ background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#fff" }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ flex: 1 }}>
                    {catData.map(c => (
                      <div key={c.name} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                        <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: COLORS[c.name], flexShrink: 0 }} />
                        <span style={{ color: "#9CA3AF", fontSize: "12px", textTransform: "capitalize", flex: 1 }}>{c.name}</span>
                        <span style={{ color: "#fff", fontSize: "12px", fontWeight: 600 }}>{formatINR(c.value)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Daily Bar Chart */}
              <div style={card()}>
                <p style={sectionTitle}>Daily Spending (Last 7 Days)</p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={dayData} barSize={28}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#6B7280", fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "#6B7280", fontSize: 11 }} tickFormatter={v => `₹${v}`} />
                    <Tooltip formatter={v => formatINR(v)} contentStyle={{ background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#fff" }} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                    <Bar dataKey="amount" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
                    <defs><linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#A78BFA" /><stop offset="100%" stopColor="#60A5FA" /></linearGradient></defs>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pareto Chart */}
            <div style={{ ...card(), marginBottom: "20px" }}>
              <p style={sectionTitle}>Pareto Analysis — Where does 80% of spending go?</p>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={paretoData} margin={{ top: 10, right: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12, textTransform: "capitalize" }} />
                  <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 11 }} tickFormatter={v => `₹${v}`} />
                  <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tick={{ fill: "#FBBF24", fontSize: 11 }} tickFormatter={v => `${v}%`} domain={[0, 100]} />
                  <Tooltip contentStyle={{ background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#fff" }} formatter={(v, n) => n === "value" ? formatINR(v) : `${v}%`} />
                  <Legend wrapperStyle={{ color: "#9CA3AF", fontSize: "12px" }} />
                  <Bar yAxisId="left" dataKey="value" name="Amount" radius={[6, 6, 0, 0]}>
                    {paretoData.map((e, i) => <Cell key={i} fill={COLORS[e.name]} />)}
                  </Bar>
                  <Line yAxisId="right" type="monotone" dataKey="cumPct" name="Cumulative %" stroke="#FBBF24" strokeWidth={2.5} dot={{ fill: "#FBBF24", r: 4 }} />
                </BarChart>
              </ResponsiveContainer>
              <p style={{ color: "#4B5563", fontSize: "12px", marginTop: "8px" }}>💡 The top 2-3 categories usually account for 80% of spending — focus reduction there for maximum impact.</p>
            </div>

            {/* Recent Transactions */}
            <div style={card()}>
              <p style={sectionTitle}>Recent Transactions</p>
              {filtered.slice(0, 6).map(e => {
                const w = WALLETS.find(w => w.id === e.wallet);
                return (
                  <div key={e.id} style={{ display: "flex", alignItems: "center", gap: "14px", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    <div style={{ width: "42px", height: "42px", background: `${COLORS[e.category]}22`, borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", flexShrink: 0 }}>
                      {e.category === "food" ? "🍽️" : e.category === "medical" ? "🏥" : e.category === "clothes" ? "👕" : e.category === "transport" ? "🚗" : e.category === "entertainment" ? "🎬" : e.category === "utilities" ? "⚡" : e.category === "education" ? "📚" : "📦"}
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>{e.title}</p>
                      <p style={{ color: "#6B7280", fontSize: "12px" }}>{getDateLabel(e.date)} · <span style={{ color: w?.color }}>{w?.name}</span> · <span style={{ color: COLORS[e.category], textTransform: "capitalize" }}>{e.category}</span></p>
                    </div>
                    <span style={{ color: "#FF6B6B", fontWeight: 700, fontSize: "15px" }}>-{formatINR(e.amount)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ═══ EXPENSES LIST ═══ */}
        {activeTab === "expenses" && (
          <div>
            {/* Filters */}
            <div style={{ display: "flex", gap: "12px", marginBottom: "20px", flexWrap: "wrap" }}>
              <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} style={{ padding: "10px 14px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#fff", fontSize: "13px", fontFamily: "'DM Sans', sans-serif", cursor: "pointer" }}>
                <option value="all">All Categories</option>
                {CATEGORIES.map(c => <option key={c} value={c} style={{ background: "#1A1A2E", textTransform: "capitalize" }}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
              </select>
              <select value={filterWallet} onChange={e => setFilterWallet(e.target.value)} style={{ padding: "10px 14px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#fff", fontSize: "13px", fontFamily: "'DM Sans', sans-serif", cursor: "pointer" }}>
                <option value="all">All Wallets</option>
                {WALLETS.map(w => <option key={w.id} value={w.id} style={{ background: "#1A1A2E" }}>{w.name}</option>)}
              </select>
              <div style={{ marginLeft: "auto", padding: "10px 18px", background: "rgba(255,107,107,0.1)", border: "1px solid rgba(255,107,107,0.2)", borderRadius: "10px", color: "#FF6B6B", fontSize: "14px", fontWeight: 700 }}>
                Total: {formatINR(total)}
              </div>
            </div>

            <div style={card({ padding: 0, overflow: "hidden" })}>
              {/* Table Header */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: "16px", padding: "16px 24px", background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                {["Transaction", "Amount", "Category", "Wallet", "Date"].map(h => (
                  <span key={h} style={{ color: "#6B7280", fontSize: "12px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }}>{h}</span>
                ))}
              </div>

              {filtered.length === 0 ? (
                <div style={{ padding: "60px", textAlign: "center", color: "#4B5563" }}>No expenses found</div>
              ) : filtered.map((e, i) => {
                const w = WALLETS.find(w => w.id === e.wallet);
                return (
                  <div key={e.id} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: "16px", padding: "14px 24px", borderBottom: "1px solid rgba(255,255,255,0.04)", background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.01)", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "36px", height: "36px", background: `${COLORS[e.category]}22`, borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" }}>
                        {e.category === "food" ? "🍽️" : e.category === "medical" ? "🏥" : e.category === "clothes" ? "👕" : e.category === "transport" ? "🚗" : e.category === "entertainment" ? "🎬" : e.category === "utilities" ? "⚡" : e.category === "education" ? "📚" : "📦"}
                      </div>
                      <div><p style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>{e.title}</p>{e.note && <p style={{ color: "#4B5563", fontSize: "11px" }}>{e.note}</p>}</div>
                    </div>
                    <span style={{ color: "#FF6B6B", fontWeight: 700 }}>-{formatINR(e.amount)}</span>
                    <span style={{ padding: "4px 10px", background: `${COLORS[e.category]}22`, color: COLORS[e.category], borderRadius: "20px", fontSize: "12px", fontWeight: 600, textTransform: "capitalize", display: "inline-block" }}>{e.category}</span>
                    <span style={{ color: w?.color, fontSize: "13px", fontWeight: 600 }}>{w?.icon} {w?.name}</span>
                    <span style={{ color: "#6B7280", fontSize: "13px" }}>{getDateLabel(e.date)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ═══ ANALYTICS ═══ */}
        {activeTab === "analytics" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {/* Line trend */}
            <div style={card()}>
              <p style={sectionTitle}>Spending Trend (Day-wise)</p>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={dayData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" tick={{ fill: "#9CA3AF", fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#9CA3AF", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}`} />
                  <Tooltip contentStyle={{ background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#fff" }} formatter={v => formatINR(v)} />
                  <Line type="monotone" dataKey="amount" stroke="#A78BFA" strokeWidth={3} dot={{ fill: "#A78BFA", r: 5, strokeWidth: 2, stroke: "#0A0A14" }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
              {/* Category bar */}
              <div style={card()}>
                <p style={sectionTitle}>Category Breakdown</p>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={catData} layout="vertical" barSize={18}>
                    <XAxis type="number" tick={{ fill: "#9CA3AF", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}`} />
                    <YAxis type="category" dataKey="name" width={90} tick={{ fill: "#9CA3AF", fontSize: 12, textTransform: "capitalize" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#fff" }} formatter={v => formatINR(v)} />
                    <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                      {catData.map((e, i) => <Cell key={i} fill={COLORS[e.name]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Wallet Pie */}
              <div style={card()}>
                <p style={sectionTitle}>Wallet Usage</p>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie data={walletData} cx="50%" cy="50%" outerRadius={90} paddingAngle={4} dataKey="value">
                      {walletData.map((e, i) => <Cell key={i} fill={e.color} />)}
                    </Pie>
                    <Tooltip contentStyle={{ background: "#1A1A2E", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "10px", color: "#fff" }} formatter={v => formatINR(v)} />
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "8px", justifyContent: "center" }}>
                  {walletData.map(w => (
                    <div key={w.name} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: w.color }} />
                      <span style={{ color: "#9CA3AF", fontSize: "12px" }}>{w.name}: <strong style={{ color: "#fff" }}>{formatINR(w.value)}</strong></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Savings tips */}
            <div style={card()}>
              <p style={sectionTitle}>💡 Smart Reduction Tips</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
                {paretoData.slice(0, 3).map((c, i) => (
                  <div key={c.name} style={{ padding: "16px", background: "rgba(255,255,255,0.03)", borderRadius: "14px", border: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <span style={{ color: COLORS[c.name], textTransform: "capitalize", fontWeight: 700, fontSize: "14px" }}>#{i + 1} {c.name}</span>
                      <span style={{ color: "#FBBF24", fontSize: "12px" }}>{c.cumPct}% cum.</span>
                    </div>
                    <p style={{ color: "#fff", fontWeight: 700, fontSize: "18px" }}>{formatINR(c.value)}</p>
                    <p style={{ color: "#6B7280", fontSize: "12px", marginTop: "4px" }}>Cut by 20% → save {formatINR(Math.round(c.value * 0.2))}/mo</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══ WALLETS ═══ */}
        {activeTab === "wallets" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" }}>
              {WALLETS.map(w => {
                const spent = expenses.filter(e => e.wallet === w.id).reduce((s, e) => s + e.amount, 0);
                const txCount = expenses.filter(e => e.wallet === w.id).length;
                return (
                  <div key={w.id} style={{ ...card(), borderTop: `3px solid ${w.color}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                      <div>
                        <div style={{ fontSize: "32px", marginBottom: "8px" }}>{w.icon}</div>
                        <p style={{ color: "#fff", fontSize: "16px", fontWeight: 700 }}>{w.name}</p>
                        <p style={{ color: "#6B7280", fontSize: "12px" }}>{txCount} transactions</p>
                      </div>
                      <div style={{ padding: "6px 12px", background: `${w.color}22`, borderRadius: "20px", color: w.color, fontSize: "12px", fontWeight: 600 }}>Connected</div>
                    </div>
                    <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "14px" }}>
                      <p style={{ color: "#9CA3AF", fontSize: "12px", marginBottom: "4px" }}>Total Spent</p>
                      <p style={{ color: "#fff", fontSize: "22px", fontWeight: 700, fontFamily: "'Syne', sans-serif" }}>{formatINR(spent)}</p>
                    </div>
                    <div style={{ marginTop: "14px", height: "6px", background: "rgba(255,255,255,0.06)", borderRadius: "3px" }}>
                      <div style={{ width: `${Math.min((spent / total) * 100, 100)}%`, height: "100%", background: w.color, borderRadius: "3px" }} />
                    </div>
                    <p style={{ color: "#4B5563", fontSize: "11px", marginTop: "6px" }}>{((spent / total) * 100).toFixed(1)}% of total spend</p>
                  </div>
                );
              })}
            </div>

            <div style={card()}>
              <p style={sectionTitle}>🔗 Link New Wallet / UPI</p>
              <p style={{ color: "#6B7280", fontSize: "14px", marginBottom: "20px" }}>Connect more payment methods to auto-track all your transactions in one place.</p>
              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                {["Amazon Pay", "BHIM UPI", "Mobikwik", "Airtel Money", "JioMoney"].map(w => (
                  <div key={w} style={{ padding: "12px 20px", background: "rgba(255,255,255,0.04)", border: "1px dashed rgba(255,255,255,0.15)", borderRadius: "12px", display: "flex", align: "center", gap: "8px" }}>
                    <span style={{ color: "#6B7280", fontSize: "14px" }}>{w}</span>
                    <button style={{ background: "rgba(167,139,250,0.2)", border: "none", borderRadius: "6px", color: "#A78BFA", fontSize: "11px", fontWeight: 700, cursor: "pointer", padding: "3px 8px", fontFamily: "'DM Sans', sans-serif" }}>+ Add</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ═══ SETTINGS ═══ */}
        {activeTab === "settings" && (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {[
              {
                title: "👤 Profile Settings", items: [
                  { label: "Full Name", value: user.name, type: "text" },
                  { label: "Email Address", value: user.email, type: "email" },
                  { label: "Currency", value: "Indian Rupee (₹)", type: "text" },
                ]
              },
              {
                title: "🔔 Notifications", items: [
                  { label: "Daily Spending Alerts", value: "Enabled", type: "toggle" },
                  { label: "Budget Limit Warning (80%)", value: "Enabled", type: "toggle" },
                  { label: "Weekly Summary", value: "Disabled", type: "toggle" },
                ]
              },
              {
                title: "💾 Data & Privacy", items: [
                  { label: "Export Data (CSV)", value: "Download", type: "action" },
                  { label: "Backup to Cloud", value: "Last: Today", type: "action" },
                  { label: "Delete All Data", value: "⚠️ Danger Zone", type: "danger" },
                ]
              },
              {
                title: "🛠️ Maintenance & Updates", items: [
                  { label: "App Version", value: "v1.0.0 (latest)", type: "info" },
                  { label: "Budget Limits", value: "Set monthly limits per category", type: "action" },
                  { label: "Custom Categories", value: "Add your own categories (coming soon)", type: "info" },
                  { label: "Recurring Expenses", value: "Auto-log subscriptions (coming soon)", type: "info" },
                  { label: "Multi-currency Support", value: "Planned for v1.2", type: "info" },
                ]
              },
            ].map(section => (
              <div key={section.title} style={card()}>
                <p style={sectionTitle}>{section.title}</p>
                {section.items.map(item => (
                  <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                    <span style={{ color: "#D1D5DB", fontSize: "14px" }}>{item.label}</span>
                    {item.type === "text" || item.type === "email" ? (
                      <input defaultValue={item.value} style={{ padding: "8px 14px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", color: "#fff", fontSize: "13px", outline: "none", fontFamily: "'DM Sans', sans-serif", width: "220px" }} />
                    ) : item.type === "toggle" ? (
                      <div style={{ padding: "6px 14px", background: item.value === "Enabled" ? "rgba(52,211,153,0.15)" : "rgba(107,114,128,0.15)", border: `1px solid ${item.value === "Enabled" ? "rgba(52,211,153,0.3)" : "rgba(107,114,128,0.3)"}`, borderRadius: "20px", color: item.value === "Enabled" ? "#34D399" : "#6B7280", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>{item.value}</div>
                    ) : item.type === "danger" ? (
                      <button style={{ padding: "6px 14px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "8px", color: "#EF4444", fontSize: "12px", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif" }}>{item.value}</button>
                    ) : (
                      <span style={{ color: "#6B7280", fontSize: "13px" }}>{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
      </div>

      {showAdd && <AddExpenseModal onClose={() => setShowAdd(false)} onAdd={addExpense} />}
    </div>
  );
}
