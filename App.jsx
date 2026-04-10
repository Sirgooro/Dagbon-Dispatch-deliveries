import { useState } from "react";

const COLORS = {
  primary: "#E8500A",
  primaryDark: "#C43D00",
  primaryLight: "#FF6B2B",
  accent: "#FFB020",
  dark: "#1A1200",
  darkCard: "#2A1F05",
  text: "#FFF8EE",
  muted: "#B8A88A",
  success: "#2ECC71",
  danger: "#E74C3C",
  bg: "#0F0900",
};

const style = {
  app: {
    fontFamily: "'Outfit', sans-serif",
    background: COLORS.bg,
    minHeight: "100vh",
    color: COLORS.text,
    maxWidth: 430,
    margin: "0 auto",
    position: "relative",
    overflow: "hidden",
  },
};

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const TOWNS = ["Tamale", "Gushegu", "Yendi", "Savelugu", "Damongo", "Bimbilla", "Walewale", "Tolon"];
const MOCK_ORDERS = [
  { id: "ORD-001", customer: "Abiba Fuseini", from: "Tamale", to: "Gushegu", item: "Groceries (5kg)", status: "delivered", price: 35, rider: "Yakubu A.", date: "Apr 7" },
  { id: "ORD-002", customer: "Issifu Mahama", from: "Yendi", to: "Tamale", item: "Electronics", status: "in_transit", price: 80, rider: "Alhassan B.", date: "Apr 9" },
  { id: "ORD-003", customer: "Zenabu Seidu", from: "Tamale", to: "Savelugu", item: "Fabric (2 bags)", status: "pending", price: 25, rider: null, date: "Apr 9" },
  { id: "ORD-004", customer: "Rashida Zakari", from: "Damongo", to: "Tamale", item: "Fresh vegetables", status: "pending", price: 45, rider: null, date: "Apr 9" },
];
const MOCK_RIDERS = [
  { id: 1, name: "Yakubu Alhassan", phone: "0244-xxx-xxx", vehicle: "Motorbike", rating: 4.8, deliveries: 124, status: "available", earnings: 850 },
  { id: 2, name: "Alhassan Baba", phone: "0556-xxx-xxx", vehicle: "Tricycle", rating: 4.6, deliveries: 89, status: "busy", earnings: 640 },
  { id: 3, name: "Fuseini Dramani", phone: "0200-xxx-xxx", vehicle: "Motorbike", rating: 4.9, deliveries: 201, status: "available", earnings: 1120 },
];
const MOCK_BUSINESSES = [
  { id: 1, name: "Central Market Tamale", owner: "Hajia Mariama", orders: 34, revenue: 1200, status: "active" },
  { id: 2, name: "Gushegu Fresh Produce", owner: "Mr. Kofi Asante", orders: 12, revenue: 480, status: "active" },
];

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────
const Badge = ({ status }) => {
  const map = {
    pending: { bg: "#3A2800", color: COLORS.accent, label: "Pending" },
    in_transit: { bg: "#0A2A40", color: "#4FC3F7", label: "In Transit" },
    delivered: { bg: "#0A2A0F", color: COLORS.success, label: "Delivered" },
    available: { bg: "#0A2A0F", color: COLORS.success, label: "Available" },
    busy: { bg: "#3A0A0A", color: COLORS.danger, label: "Busy" },
    active: { bg: "#0A2A0F", color: COLORS.success, label: "Active" },
  };
  const s = map[status] || map.pending;
  return (
    <span style={{ background: s.bg, color: s.color, borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700, letterSpacing: 0.5 }}>
      {s.label}
    </span>
  );
};

const Card = ({ children, style: s = {} }) => (
  <div style={{ background: COLORS.darkCard, borderRadius: 16, padding: 16, marginBottom: 12, border: "1px solid #3A2800", ...s }}>
    {children}
  </div>
);

const Btn = ({ children, onClick, variant = "primary", style: s = {} }) => {
  const base = { borderRadius: 12, padding: "12px 20px", fontWeight: 700, fontSize: 14, border: "none", cursor: "pointer", transition: "all .15s", fontFamily: "'Outfit', sans-serif" };
  const variants = {
    primary: { background: `linear-gradient(135deg, ${COLORS.primaryLight}, ${COLORS.primaryDark})`, color: "#fff" },
    secondary: { background: "#2A1F05", color: COLORS.accent, border: `1px solid ${COLORS.accent}` },
    ghost: { background: "transparent", color: COLORS.muted, border: "1px solid #3A2800" },
    success: { background: "#0A3A15", color: COLORS.success, border: `1px solid ${COLORS.success}` },
  };
  return <button style={{ ...base, ...variants[variant], ...s }} onClick={onClick}>{children}</button>;
};

const Input = ({ label, placeholder, value, onChange, type = "text" }) => (
  <div style={{ marginBottom: 14 }}>
    {label && <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 6, fontWeight: 600, letterSpacing: 0.5 }}>{label}</div>}
    <input
      type={type}
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder={placeholder}
      style={{ width: "100%", background: "#1A1200", border: "1px solid #3A2800", borderRadius: 10, padding: "11px 14px", color: COLORS.text, fontSize: 14, fontFamily: "'Outfit', sans-serif", boxSizing: "border-box", outline: "none" }}
    />
  </div>
);

const Select = ({ label, value, onChange, options }) => (
  <div style={{ marginBottom: 14 }}>
    {label && <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 6, fontWeight: 600, letterSpacing: 0.5 }}>{label}</div>}
    <select value={value} onChange={e => onChange(e.target.value)}
      style={{ width: "100%", background: "#1A1200", border: "1px solid #3A2800", borderRadius: 10, padding: "11px 14px", color: COLORS.text, fontSize: 14, fontFamily: "'Outfit', sans-serif", boxSizing: "border-box", outline: "none" }}>
      {options.map(o => <option key={o} value={o}>{o}</option>)}
    </select>
  </div>
);

// ─── HEADER ──────────────────────────────────────────────────────────────────
const Header = ({ role, onSwitch }) => (
  <div style={{ background: `linear-gradient(135deg, ${COLORS.primaryDark} 0%, #1A0800 100%)`, padding: "20px 20px 16px", position: "sticky", top: 0, zIndex: 10 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <div style={{ fontSize: 10, color: COLORS.accent, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Northern Region</div>
        <div style={{ fontSize: 22, fontWeight: 800, color: "#fff", lineHeight: 1.1 }}>🚚 Dagbon Dispatch</div>
      </div>
      <button onClick={onSwitch} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,176,32,0.4)", borderRadius: 20, padding: "6px 14px", color: COLORS.accent, fontSize: 11, fontWeight: 700, cursor: "pointer", fontFamily: "'Outfit', sans-serif" }}>
        {role} ▾
      </button>
    </div>
  </div>
);

// ─── ROLE SWITCHER ────────────────────────────────────────────────────────────
const RoleSwitcher = ({ onSelect }) => (
  <div style={{ padding: 20 }}>
    <div style={{ textAlign: "center", marginBottom: 28 }}>
      <div style={{ fontSize: 32, marginBottom: 8 }}>🌍</div>
      <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.text }}>Who are you?</div>
      <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 4 }}>Select your role to continue</div>
    </div>
    {[
      { role: "Customer", icon: "🛍️", desc: "Send or receive goods across Northern Region" },
      { role: "Rider", icon: "🏍️", desc: "Pick up & deliver orders, earn money" },
      { role: "Business", icon: "🏪", desc: "Offer delivery for your market goods" },
      { role: "Admin", icon: "⚙️", desc: "Manage the entire platform" },
    ].map(r => (
      <Card key={r.role} style={{ cursor: "pointer", marginBottom: 12 }}>
        <div onClick={() => onSelect(r.role)} style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ fontSize: 32, background: "#1A1200", borderRadius: 12, width: 54, height: 54, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #3A2800" }}>{r.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 16, color: COLORS.text }}>{r.role}</div>
            <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 2 }}>{r.desc}</div>
          </div>
          <div style={{ color: COLORS.primary, fontSize: 18 }}>›</div>
        </div>
      </Card>
    ))}
  </div>
);

// ─── CUSTOMER VIEW ────────────────────────────────────────────────────────────
const CustomerView = () => {
  const [tab, setTab] = useState("home");
  const [from, setFrom] = useState("Tamale");
  const [to, setTo] = useState("Gushegu");
  const [item, setItem] = useState("");
  const [phone, setPhone] = useState("");
  const [booked, setBooked] = useState(false);
  const [orders] = useState(MOCK_ORDERS.filter(o => o.customer.includes("Abiba") || o.customer.includes("Zenabu")));

  const estimatePrice = () => {
    if (from === to) return 0;
    const pairs = { "Tamale-Gushegu": 35, "Tamale-Yendi": 50, "Tamale-Savelugu": 20, "Yendi-Tamale": 50, "Gushegu-Tamale": 35 };
    return pairs[`${from}-${to}`] || 40;
  };

  if (booked) return (
    <div style={{ padding: 20, textAlign: "center" }}>
      <div style={{ fontSize: 60, marginBottom: 16 }}>✅</div>
      <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.success, marginBottom: 8 }}>Order Placed!</div>
      <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 24 }}>A rider will be assigned shortly. You'll receive an SMS confirmation.</div>
      <Card>
        <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 4 }}>PAYMENT METHOD</div>
        <div style={{ fontSize: 16, fontWeight: 700, color: COLORS.accent }}>📱 Mobile Money — GH₵ {estimatePrice()}</div>
        <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>MTN / Vodafone Cash accepted</div>
      </Card>
      <Btn onClick={() => setBooked(false)} variant="secondary" style={{ width: "100%" }}>Book Another Delivery</Btn>
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #3A2800", marginBottom: 0 }}>
        {["home", "track", "history"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ flex: 1, padding: "12px 0", background: "none", border: "none", borderBottom: tab === t ? `2px solid ${COLORS.primary}` : "2px solid transparent", color: tab === t ? COLORS.primary : COLORS.muted, fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "'Outfit', sans-serif", textTransform: "capitalize" }}>
            {t === "home" ? "📦 Send" : t === "track" ? "📍 Track" : "🕒 History"}
          </button>
        ))}
      </div>

      <div style={{ padding: 20 }}>
        {tab === "home" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Book a Delivery</div>
            <Select label="FROM (Pickup Location)" value={from} onChange={setFrom} options={TOWNS} />
            <Select label="TO (Destination)" value={to} onChange={setTo} options={TOWNS} />
            <Input label="ITEM DESCRIPTION" placeholder="e.g. Groceries, clothes, electronics..." value={item} onChange={setItem} />
            <Input label="YOUR PHONE (for SMS updates)" placeholder="e.g. 0244-123-456" value={phone} onChange={setPhone} />
            {from !== to && (
              <Card style={{ background: "#1A0D00", border: `1px solid ${COLORS.accent}`, marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 11, color: COLORS.muted }}>ESTIMATED COST</div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: COLORS.accent }}>GH₵ {estimatePrice()}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 11, color: COLORS.muted }}>PAYMENT</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: COLORS.text }}>📱 MoMo</div>
                  </div>
                </div>
              </Card>
            )}
            <Btn onClick={() => item && phone && setBooked(true)} style={{ width: "100%" }}>
              🚀 Confirm Delivery
            </Btn>
          </>
        )}

        {tab === "track" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Track Orders</div>
            {MOCK_ORDERS.filter(o => o.status === "in_transit").map(o => (
              <Card key={o.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ fontWeight: 700 }}>{o.id}</div>
                  <Badge status={o.status} />
                </div>
                <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 6 }}>{o.from} → {o.to}</div>
                <div style={{ fontSize: 13, color: COLORS.text, marginBottom: 10 }}>{o.item}</div>
                <div style={{ background: "#1A1200", borderRadius: 10, padding: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ fontSize: 12, color: COLORS.muted }}>🏍️ Rider</div>
                    <div style={{ fontSize: 13, fontWeight: 700 }}>{o.rider}</div>
                  </div>
                  <div style={{ marginTop: 8, height: 6, background: "#2A2000", borderRadius: 3 }}>
                    <div style={{ height: "100%", width: "60%", background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`, borderRadius: 3 }} />
                  </div>
                  <div style={{ fontSize: 11, color: COLORS.muted, marginTop: 4 }}>Estimated: ~45 minutes away</div>
                </div>
              </Card>
            ))}
          </>
        )}

        {tab === "history" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>My Orders</div>
            {MOCK_ORDERS.map(o => (
              <Card key={o.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{o.id}</div>
                  <Badge status={o.status} />
                </div>
                <div style={{ fontSize: 13, color: COLORS.muted }}>{o.from} → {o.to}</div>
                <div style={{ fontSize: 13, color: COLORS.text, margin: "4px 0" }}>{o.item}</div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                  <div style={{ fontSize: 12, color: COLORS.muted }}>{o.date}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.accent }}>GH₵ {o.price}</div>
                </div>
              </Card>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

// ─── RIDER VIEW ───────────────────────────────────────────────────────────────
const RiderView = () => {
  const [tab, setTab] = useState("jobs");
  const [accepted, setAccepted] = useState(null);
  const rider = MOCK_RIDERS[0];

  return (
    <div>
      <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #3A2800" }}>
        {["jobs", "active", "earnings"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ flex: 1, padding: "12px 0", background: "none", border: "none", borderBottom: tab === t ? `2px solid ${COLORS.primary}` : "2px solid transparent", color: tab === t ? COLORS.primary : COLORS.muted, fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "'Outfit', sans-serif", textTransform: "capitalize" }}>
            {t === "jobs" ? "📋 Jobs" : t === "active" ? "🚦 Active" : "💰 Earnings"}
          </button>
        ))}
      </div>

      <div style={{ padding: 20 }}>
        {tab === "jobs" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>Available Jobs</div>
            <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 16 }}>Tap to accept a delivery</div>
            {MOCK_ORDERS.filter(o => o.status === "pending").map(o => (
              <Card key={o.id} style={accepted === o.id ? { border: `1px solid ${COLORS.success}` } : {}}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ fontWeight: 700 }}>{o.from} → {o.to}</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.accent }}>GH₵ {o.price}</div>
                </div>
                <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 4 }}>📦 {o.item}</div>
                <div style={{ fontSize: 12, color: COLORS.muted, marginBottom: 12 }}>👤 {o.customer}</div>
                {accepted === o.id
                  ? <div style={{ color: COLORS.success, fontWeight: 700, fontSize: 13 }}>✅ Accepted — Call customer to confirm pickup</div>
                  : <Btn onClick={() => setAccepted(o.id)} variant="success" style={{ width: "100%" }}>Accept Job</Btn>
                }
              </Card>
            ))}
          </>
        )}

        {tab === "active" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Active Delivery</div>
            {MOCK_ORDERS.filter(o => o.status === "in_transit").map(o => (
              <Card key={o.id} style={{ border: `1px solid #4FC3F7` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ fontWeight: 700 }}>{o.id}</div>
                  <Badge status="in_transit" />
                </div>
                <div style={{ fontSize: 14, marginBottom: 4 }}>📦 {o.item}</div>
                <div style={{ fontSize: 13, color: COLORS.muted, marginBottom: 12 }}>{o.from} → {o.to}</div>
                <div style={{ display: "flex", gap: 10 }}>
                  <Btn variant="secondary" style={{ flex: 1 }}>📞 Call Customer</Btn>
                  <Btn variant="success" style={{ flex: 1 }}>✅ Mark Delivered</Btn>
                </div>
              </Card>
            ))}
          </>
        )}

        {tab === "earnings" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>My Earnings</div>
            <Card style={{ background: `linear-gradient(135deg, #2A1500, #1A0D00)`, border: `1px solid ${COLORS.accent}` }}>
              <div style={{ fontSize: 12, color: COLORS.muted }}>TOTAL EARNED (MTN MoMo)</div>
              <div style={{ fontSize: 36, fontWeight: 900, color: COLORS.accent, margin: "6px 0" }}>GH₵ {rider.earnings}</div>
              <div style={{ fontSize: 12, color: COLORS.muted }}>⭐ {rider.rating} rating · {rider.deliveries} deliveries</div>
            </Card>
            <Card>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Recent Payments</div>
              {MOCK_ORDERS.filter(o => o.status === "delivered").map(o => (
                <div key={o.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid #2A1F05" }}>
                  <div>
                    <div style={{ fontSize: 13 }}>{o.from} → {o.to}</div>
                    <div style={{ fontSize: 11, color: COLORS.muted }}>{o.date}</div>
                  </div>
                  <div style={{ color: COLORS.success, fontWeight: 700 }}>+GH₵ {o.price}</div>
                </div>
              ))}
            </Card>
            <Btn style={{ width: "100%" }}>📱 Withdraw to MoMo</Btn>
          </>
        )}
      </div>
    </div>
  );
};

// ─── BUSINESS VIEW ────────────────────────────────────────────────────────────
const BusinessView = () => {
  const [tab, setTab] = useState("overview");
  const biz = MOCK_BUSINESSES[0];

  return (
    <div>
      <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #3A2800" }}>
        {["overview", "orders", "post"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ flex: 1, padding: "12px 0", background: "none", border: "none", borderBottom: tab === t ? `2px solid ${COLORS.primary}` : "2px solid transparent", color: tab === t ? COLORS.primary : COLORS.muted, fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "'Outfit', sans-serif", textTransform: "capitalize" }}>
            {t === "overview" ? "📊 Overview" : t === "orders" ? "📦 Orders" : "➕ Post"}
          </button>
        ))}
      </div>

      <div style={{ padding: 20 }}>
        {tab === "overview" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>{biz.name}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              {[
                { label: "Total Orders", val: biz.orders, icon: "📦" },
                { label: "Revenue", val: `GH₵ ${biz.revenue}`, icon: "💰" },
                { label: "Active Riders", val: 3, icon: "🏍️" },
                { label: "Avg Delivery", val: "52 min", icon: "⏱️" },
              ].map(s => (
                <Card key={s.label} style={{ textAlign: "center", padding: 14 }}>
                  <div style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: COLORS.accent }}>{s.val}</div>
                  <div style={{ fontSize: 11, color: COLORS.muted }}>{s.label}</div>
                </Card>
              ))}
            </div>
            <Card>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>Top Destinations</div>
              {[["Gushegu", 40], ["Yendi", 25], ["Savelugu", 20], ["Other", 15]].map(([t, p]) => (
                <div key={t} style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 12 }}>
                    <span>{t}</span><span style={{ color: COLORS.muted }}>{p}%</span>
                  </div>
                  <div style={{ height: 5, background: "#2A1F05", borderRadius: 3 }}>
                    <div style={{ height: "100%", width: `${p}%`, background: `linear-gradient(90deg, ${COLORS.primary}, ${COLORS.accent})`, borderRadius: 3 }} />
                  </div>
                </div>
              ))}
            </Card>
          </>
        )}

        {tab === "orders" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Business Orders</div>
            {MOCK_ORDERS.map(o => (
              <Card key={o.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{o.id}</div>
                  <Badge status={o.status} />
                </div>
                <div style={{ fontSize: 13, color: COLORS.muted }}>{o.from} → {o.to}</div>
                <div style={{ fontSize: 13, color: COLORS.text, margin: "4px 0 8px" }}>{o.item}</div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ fontSize: 12, color: COLORS.muted }}>👤 {o.customer}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.accent }}>GH₵ {o.price}</div>
                </div>
              </Card>
            ))}
          </>
        )}

        {tab === "post" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Post Delivery Request</div>
            <Input label="ITEM / GOODS DESCRIPTION" placeholder="e.g. Rice 10kg, yam tubers..." value="" onChange={() => {}} />
            <Select label="PICKUP TOWN" value="Tamale" onChange={() => {}} options={TOWNS} />
            <Select label="DESTINATION" value="Gushegu" onChange={() => {}} options={TOWNS} />
            <Input label="CONTACT PHONE" placeholder="Customer's phone number" value="" onChange={() => {}} />
            <Input label="AGREED PRICE (GH₵)" placeholder="e.g. 45" value="" onChange={() => {}} type="number" />
            <Btn style={{ width: "100%" }}>📤 Post Delivery Request</Btn>
          </>
        )}
      </div>
    </div>
  );
};

// ─── ADMIN VIEW ───────────────────────────────────────────────────────────────
const AdminView = () => {
  const [tab, setTab] = useState("dashboard");

  return (
    <div>
      <div style={{ display: "flex", gap: 0, borderBottom: "1px solid #3A2800", overflowX: "auto" }}>
        {["dashboard", "orders", "riders", "businesses"].map(t => (
          <button key={t} onClick={() => setTab(t)}
            style={{ flex: "0 0 auto", padding: "12px 14px", background: "none", border: "none", borderBottom: tab === t ? `2px solid ${COLORS.primary}` : "2px solid transparent", color: tab === t ? COLORS.primary : COLORS.muted, fontWeight: 700, fontSize: 12, cursor: "pointer", fontFamily: "'Outfit', sans-serif", textTransform: "capitalize", whiteSpace: "nowrap" }}>
            {t === "dashboard" ? "📊 Dashboard" : t === "orders" ? "📦 Orders" : t === "riders" ? "🏍️ Riders" : "🏪 Businesses"}
          </button>
        ))}
      </div>

      <div style={{ padding: 20 }}>
        {tab === "dashboard" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Platform Overview</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
              {[
                { label: "Total Orders", val: MOCK_ORDERS.length, icon: "📦", color: COLORS.accent },
                { label: "Active Riders", val: 2, icon: "🏍️", color: COLORS.success },
                { label: "Total Revenue", val: "GH₵ 2,890", icon: "💰", color: COLORS.primaryLight },
                { label: "Businesses", val: MOCK_BUSINESSES.length, icon: "🏪", color: "#4FC3F7" },
              ].map(s => (
                <Card key={s.label} style={{ padding: 14 }}>
                  <div style={{ fontSize: 22 }}>{s.icon}</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: s.color, marginTop: 4 }}>{s.val}</div>
                  <div style={{ fontSize: 11, color: COLORS.muted }}>{s.label}</div>
                </Card>
              ))}
            </div>
            <Card>
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Order Status Summary</div>
              {[
                { label: "Pending", count: 2, color: COLORS.accent },
                { label: "In Transit", count: 1, color: "#4FC3F7" },
                { label: "Delivered", count: 1, color: COLORS.success },
              ].map(s => (
                <div key={s.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #2A1F05" }}>
                  <span style={{ fontSize: 13 }}>{s.label}</span>
                  <span style={{ fontWeight: 800, color: s.color }}>{s.count}</span>
                </div>
              ))}
            </Card>
          </>
        )}

        {tab === "orders" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>All Orders</div>
            {MOCK_ORDERS.map(o => (
              <Card key={o.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{o.id}</div>
                  <Badge status={o.status} />
                </div>
                <div style={{ fontSize: 13, color: COLORS.text }}>{o.customer}</div>
                <div style={{ fontSize: 12, color: COLORS.muted, margin: "4px 0" }}>{o.from} → {o.to} · {o.item}</div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                  <div style={{ fontSize: 12, color: COLORS.muted }}>🏍️ {o.rider || "Unassigned"}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: COLORS.accent }}>GH₵ {o.price}</div>
                </div>
                {o.status === "pending" && (
                  <Btn variant="secondary" style={{ width: "100%", marginTop: 10 }}>Assign Rider</Btn>
                )}
              </Card>
            ))}
          </>
        )}

        {tab === "riders" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Registered Riders</div>
            {MOCK_RIDERS.map(r => (
              <Card key={r.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{r.name}</div>
                    <div style={{ fontSize: 12, color: COLORS.muted }}>{r.vehicle} · {r.phone}</div>
                  </div>
                  <Badge status={r.status} />
                </div>
                <div style={{ display: "flex", gap: 16, fontSize: 12, color: COLORS.muted }}>
                  <span>⭐ {r.rating}</span>
                  <span>📦 {r.deliveries} deliveries</span>
                  <span>💰 GH₵ {r.earnings}</span>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <Btn variant="ghost" style={{ flex: 1, padding: "8px" }}>📞 Contact</Btn>
                  <Btn variant="secondary" style={{ flex: 1, padding: "8px" }}>Assign Job</Btn>
                </div>
              </Card>
            ))}
            <Btn variant="secondary" style={{ width: "100%" }}>➕ Add New Rider</Btn>
          </>
        )}

        {tab === "businesses" && (
          <>
            <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 16 }}>Registered Businesses</div>
            {MOCK_BUSINESSES.map(b => (
              <Card key={b.id}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{b.name}</div>
                    <div style={{ fontSize: 12, color: COLORS.muted }}>👤 {b.owner}</div>
                  </div>
                  <Badge status={b.status} />
                </div>
                <div style={{ display: "flex", gap: 16, fontSize: 12, color: COLORS.muted }}>
                  <span>📦 {b.orders} orders</span>
                  <span>💰 GH₵ {b.revenue} revenue</span>
                </div>
              </Card>
            ))}
            <Btn variant="secondary" style={{ width: "100%" }}>➕ Register Business</Btn>
          </>
        )}
      </div>
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [role, setRole] = useState(null);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;700;800;900&display=swap" rel="stylesheet" />
      <div style={style.app}>
        {!role ? (
          <>
            <div style={{ background: `linear-gradient(135deg, ${COLORS.primaryDark} 0%, #1A0800 100%)`, padding: "28px 20px 20px", textAlign: "center" }}>
              <div style={{ fontSize: 44, marginBottom: 8 }}>🚚</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#fff" }}>Dagbon Dispatch</div>
              <div style={{ fontSize: 13, color: COLORS.accent, marginTop: 4 }}>Fast Delivery Across Northern Region</div>
              <div style={{ fontSize: 12, color: COLORS.muted, marginTop: 4 }}>Tamale · Gushegu · Yendi · Savelugu & more</div>
            </div>
            <RoleSwitcher onSelect={setRole} />
          </>
        ) : (
          <>
            <Header role={role} onSwitch={() => setRole(null)} />
            {role === "Customer" && <CustomerView />}
            {role === "Rider" && <RiderView />}
            {role === "Business" && <BusinessView />}
            {role === "Admin" && <AdminView />}
          </>
        )}
      </div>
    </>
  );
}
