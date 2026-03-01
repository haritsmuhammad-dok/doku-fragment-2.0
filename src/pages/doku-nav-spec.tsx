import React, { useState } from "react";

// ─── TOKENS ───────────────────────────────────────────────────────────────────
const LT = {
  bg: "#FFFFFF", bgHover: "#F0F0F2", bgActive: "#FFF0F0",
  border: "#E2E2E6", divider: "#F0F0F2",
  textPrimary: "#09090D", textSecondary: "#52525E", textTertiary: "#8E8E9A",
  textDisabled: "#C8C8CF", textAccent: "#E1251B",
  iconDefault: "#8E8E9A", iconActive: "#E1251B",
  sectionLabel: "#ABABB5", badgeBg: "#E1251B", badgeText: "#FFFFFF",
};
const DT = {
  bg: "#09090D", bgHover: "#1E1E26", bgActive: "#2D0A0A",
  border: "#2C2C36", divider: "#1E1E26",
  textPrimary: "#F0F0F2", textSecondary: "#8E8E9A", textTertiary: "#6E6E7C",
  textDisabled: "#363640", textAccent: "#F76B68",
  iconDefault: "#6E6E7C", iconActive: "#F76B68",
  sectionLabel: "#363640", badgeBg: "#B91C1C", badgeText: "#FFFFFF",
};

const TABS = ["Overview", "Anatomy", "Behavior", "States", "Mobile", "Dark Mode", "Tokens", "Figma Guide"];

// ─── ICONS ────────────────────────────────────────────────────────────────────
const IC = {
  home: <path d="M2 8L8 2l6 6M3 7v7h4v-4h2v4h4V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />,
  reports: <><rect x="2" y="3" width="12" height="13" rx="1" stroke="currentColor" strokeWidth="1.5" /><path d="M5 7h6M5 10h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  balances: <><rect x="2" y="5" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="M2 8h12" stroke="currentColor" strokeWidth="1.5" /><circle cx="5" cy="11" r="1" fill="currentColor" /></>,
  customers: <><circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" /><path d="M2 14c0-3 2.5-5 6-5s6 2 6 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  developer: <><polyline points="4,5 1,8 4,11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><polyline points="12,5 15,8 12,11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><line x1="9" y1="3" x2="7" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  settings: <><circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.5" /><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3.05 3.05l1.41 1.41M11.54 11.54l1.41 1.41M3.05 12.95l1.41-1.41M11.54 4.46l1.41-1.41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  payment: <><rect x="1" y="4" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="M1 7h14" stroke="currentColor" strokeWidth="1.5" /></>,
  wallet: <><rect x="1" y="5" width="14" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="M11 9.5a.5.5 0 110 1 .5.5 0 010-1z" fill="currentColor" /><path d="M1 8h13" stroke="currentColor" strokeWidth="1.5" /></>,
  billing: <><rect x="3" y="2" width="10" height="13" rx="1" stroke="currentColor" strokeWidth="1.5" /><path d="M6 6h4M6 9h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  catalog: <><rect x="2" y="2" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="M5 6h6M5 9h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  terminal: <><rect x="1" y="3" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="M4 7l2 2-2 2M8 11h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></>,
  link: <><path d="M7 9a3 3 0 004.24.06l2-2a3 3 0 00-4.24-4.24l-1.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><path d="M9 7a3 3 0 00-4.24-.06l-2 2a3 3 0 004.24 4.24l1.5-1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  star: <path d="M8 2l1.5 3.5L13 6l-2.5 2.5.5 3.5L8 10.5 5 12l.5-3.5L3 6l3.5-.5L8 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />,
  starFill: <path d="M8 2l1.5 3.5L13 6l-2.5 2.5.5 3.5L8 10.5 5 12l.5-3.5L3 6l3.5-.5L8 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" fill="currentColor" />,
  chevD: <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />,
  chevR: <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />,
  explore: <><path d="M8 2a6 6 0 100 12A6 6 0 008 2z" stroke="currentColor" strokeWidth="1.5" /><path d="M10.5 5.5l-2 4-4 2 2-4 4-2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" /></>,
  warning: <><path d="M8 2L15 14H1L8 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /><path d="M8 6v4M8 11.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
  dsystem: <><circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.5" /><circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" /></>,
  nocode: <><path d="M2 5l4 3-4 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M9 11h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /></>,
};

function Ico({ n, sz = 16 }) {
  return <svg width={sz} height={sz} viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>{IC[n]}</svg>;
}

// ─── PRIMITIVES ───────────────────────────────────────────────────────────────
function Badge({ count, T }) {
  return <span style={{ backgroundColor: T.badgeBg, color: T.badgeText, fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 999, fontFamily: "Inter,sans-serif", flexShrink: 0 }}>{count > 99 ? "99+" : count}</span>;
}

function SectionLabel({ label, collapsed, T }) {
  if (collapsed) return <div style={{ height: 1, backgroundColor: T.divider, margin: "8px 10px" }} />;
  return <div style={{ fontSize: 11, fontWeight: 600, color: T.sectionLabel, letterSpacing: .8, textTransform: "uppercase", padding: "14px 14px 4px", fontFamily: "Inter,sans-serif" }}>{label}</div>;
}

// ─── NAV ITEM ─────────────────────────────────────────────────────────────────
function NavItem({ icon, label, active, badge, collapsed, indent = 0, T, hasChev, expanded, onClick, canFav, isFav, onFav, isHovered, onHover }) {
  const bg = active ? T.bgActive : isHovered ? T.bgHover : "transparent";
  const tCol = active ? T.textAccent : T.textPrimary;
  const iCol = active ? T.iconActive : T.iconDefault;
  const bLeft = collapsed ? "none" : active ? `2px solid ${T.textAccent}` : "2px solid transparent";

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => onHover && onHover(true)}
      onMouseLeave={() => onHover && onHover(false)}
      style={{
        display: "flex", alignItems: "center", gap: 8,
        padding: collapsed ? "10px 0" : `8px ${12 + indent * 12}px 8px 14px`,
        justifyContent: collapsed ? "center" : "flex-start",
        backgroundColor: bg, borderLeft: bLeft,
        borderRadius: collapsed ? 8 : 0,
        cursor: "pointer", transition: "background 120ms", userSelect: "none",
        margin: collapsed ? "2px 8px" : 0,
      }}
    >
      {icon && <span style={{ color: iCol, display: "flex" }}><Ico n={icon} sz={16} /></span>}
      {!collapsed && (
        <>
          <span style={{ fontSize: 13, fontWeight: active ? 600 : 400, color: tCol, flex: 1, fontFamily: "Inter,sans-serif", lineHeight: "20px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</span>
          {badge && <Badge count={badge} T={T} />}
          {canFav && isHovered && (
            <span onClick={e => { e.stopPropagation(); onFav(); }} style={{ color: isFav ? T.textAccent : T.textTertiary, display: "flex", flexShrink: 0, padding: "0 2px" }}>
              <Ico n={isFav ? "starFill" : "star"} sz={13} />
            </span>
          )}
          {hasChev && <span style={{ color: T.textTertiary, display: "flex", flexShrink: 0 }}><Ico n={expanded ? "chevD" : "chevR"} sz={13} /></span>}
        </>
      )}
    </div>
  );
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
function Sidebar({ collapsed = false, dark = false, active = "home", showError = false }) {
  const T = dark ? DT : LT;
  const [exp, setExp] = useState({ reports: false, nocode: false, billing: false, wallet: false });
  const [exp2, setExp2] = useState({ paylink: false });
  const [favs, setFavs] = useState(["transactions", "payment-link"]);
  const [hov, setHov] = useState(null);

  const tog = k => setExp(p => ({ ...p, [k]: !p[k] }));
  const tog2 = k => setExp2(p => ({ ...p, [k]: !p[k] }));
  const toggleFav = key => setFavs(p => p.includes(key) ? p.filter(x => x !== key) : [...p, key]);

  const w = collapsed ? 64 : 240;

  // All leaf items (non-parent) eligible to be favourited
  const ALL_LEAVES = [
    { key: "home", icon: "home", label: "Home" },
    { key: "transactions", icon: "reports", label: "Transactions" },
    { key: "settlements", icon: "reports", label: "Settlements" },
    { key: "balances", icon: "balances", label: "Balances" },
    { key: "customers", icon: "customers", label: "Customers" },
    { key: "developer", icon: "developer", label: "Developer" },
    { key: "settings", icon: "settings", label: "Settings" },
    { key: "dsystem", icon: "dsystem", label: "Design System" },
    { key: "payment-link", icon: "link", label: "Payment Link" },
    { key: "digital-catalog", icon: "catalog", label: "Digital Catalog" },
    { key: "virtual-terminal", icon: "terminal", label: "Virtual Terminal" },
    { key: "pl-create", icon: "link", label: "Create Link" },
    { key: "pl-list", icon: "link", label: "All Links" },
    { key: "pl-settings", icon: "settings", label: "Link Settings" },
    { key: "plans", icon: "billing", label: "Plans" },
    { key: "invoices", icon: "billing", label: "Invoices" },
    { key: "subscribers", icon: "billing", label: "Subscribers" },
    { key: "wallets", icon: "wallet", label: "Wallets" },
    { key: "topup", icon: "wallet", label: "Top Up" },
    { key: "disbursement", icon: "wallet", label: "Disbursement" },
  ];

  const favItems = ALL_LEAVES.filter(i => favs.includes(i.key));

  const item = (key, icon, label, opts = {}) => (
    <NavItem
      key={key} icon={icon} label={label}
      active={active === key} T={T} collapsed={collapsed}
      badge={opts.badge} indent={opts.indent || 0}
      hasChev={opts.hasChev} expanded={opts.expanded}
      onClick={opts.onClick}
      canFav={opts.canFav} isFav={favs.includes(key)}
      onFav={() => toggleFav(key)}
      isHovered={hov === key} onHover={v => setHov(v ? key : null)}
    />
  );

  return (
    <div style={{ width: w, minHeight: 520, backgroundColor: T.bg, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", transition: "width 200ms ease", overflow: "hidden", flexShrink: 0 }}>

      {/* ── Workspace ── */}
      {!collapsed ? (
        <div style={{ padding: "14px 14px 10px", borderBottom: `1px solid ${T.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, backgroundColor: "#E1251B", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#fff", flexShrink: 0 }}>KT</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: T.textPrimary, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontFamily: "Inter,sans-serif" }}>Kain Tenun Jakarta</div>
              <div style={{ fontSize: 11, color: T.textTertiary, fontFamily: "Inter,sans-serif" }}>BRN-0206-172137</div>
            </div>
            <span style={{ color: T.textTertiary, display: "flex" }}><Ico n="chevD" sz={14} /></span>
          </div>
          {showError && (
            <div style={{ marginTop: 8, backgroundColor: dark ? "#2D0A0A" : "#FEF2F2", border: `1px solid ${dark ? "#991B1B" : "#FCA5A5"}`, borderRadius: 6, padding: "6px 8px", display: "flex", gap: 6, alignItems: "flex-start" }}>
              <span style={{ color: "#B91C1C", flexShrink: 0, marginTop: 1 }}><Ico n="warning" sz={12} /></span>
              <span style={{ fontSize: 11, color: dark ? "#FCA5A5" : "#7F1D1D", fontFamily: "Inter,sans-serif", lineHeight: 1.5 }}>Verification required to enable settlements.</span>
            </div>
          )}
        </div>
      ) : (
        <div style={{ padding: "12px 0", borderBottom: `1px solid ${T.border}`, display: "flex", justifyContent: "center" }}>
          <div style={{ width: 28, height: 28, backgroundColor: "#E1251B", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "#fff" }}>KT</div>
        </div>
      )}

      {/* ── Scrollable nav ── */}
      <div style={{ flex: 1, overflowY: "auto", padding: `${collapsed ? 8 : 4}px 0` }}>

        {/* MAIN MENU */}
        <SectionLabel label="Menu" collapsed={collapsed} T={T} />
        {item("home", "home", "Home", { canFav: true })}
        {/* Reports — 1 level only */}
        <NavItem icon="reports" label="Reports" active={active === "reports"} T={T} collapsed={collapsed}
          hasChev expanded={exp.reports} onClick={() => tog("reports")}
          isHovered={hov === "reports-p"} onHover={v => setHov(v ? "reports-p" : null)} />
        {exp.reports && !collapsed && (
          <>
            {item("transactions", "reports", "Transactions", { indent: 1, canFav: true })}
            {item("settlements", "reports", "Settlements", { indent: 1, canFav: true })}
          </>
        )}
        {item("balances", "balances", "Balances", { canFav: true })}
        {item("customers", "customers", "Customers", { canFav: true })}
        {item("developer", "developer", "Developer", { badge: 3, canFav: true })}
        {item("settings", "settings", "Settings", { canFav: true })}
        {item("dsystem", "dsystem", "Design System", { canFav: true })}

        {/* FAVORITES — above DOKU Products */}
        <SectionLabel label="Favorites" collapsed={collapsed} T={T} />
        {favItems.length === 0 && !collapsed && (
          <div style={{ margin: "4px 12px 8px", border: `1px dashed ${T.border}`, borderRadius: 6, padding: "8px 12px", fontSize: 12, color: T.textTertiary, fontFamily: "Inter,sans-serif", textAlign: "center" }}>
            Click ☆ icon to pin menus
          </div>
        )}
        {favItems.map(fi => item(fi.key, fi.icon, fi.label, { canFav: true }))}

        {/* DOKU PRODUCTS — 2-level dropdown */}
        <SectionLabel label="Doku Products" collapsed={collapsed} T={T} />

        {/* No Code Payment — Level 1 parent */}
        <NavItem icon="nocode" label="No Code Payment" active={active === "nocode"} T={T} collapsed={collapsed}
          hasChev expanded={exp.nocode} onClick={() => tog("nocode")}
          isHovered={hov === "nocode-p"} onHover={v => setHov(v ? "nocode-p" : null)} />
        {exp.nocode && !collapsed && (
          <>
            {/* Payment Link — Level 2 parent (has its own children) */}
            <NavItem icon="link" label="Payment Link" active={active === "payment-link"} T={T} indent={1}
              hasChev expanded={exp2.paylink} onClick={() => tog2("paylink")}
              isHovered={hov === "paylink-p"} onHover={v => setHov(v ? "paylink-p" : null)} />
            {exp2.paylink && (
              <>
                {item("pl-create", "link", "Create Link", { indent: 2, canFav: true })}
                {item("pl-list", "link", "All Links", { indent: 2, canFav: true })}
                {item("pl-settings", "settings", "Link Settings", { indent: 2, canFav: true })}
              </>
            )}
            {/* Digital Catalog — Level 2 leaf */}
            {item("digital-catalog", "catalog", "Digital Catalog", { indent: 1, canFav: true })}
            {/* Virtual Terminal — Level 2 leaf */}
            {item("virtual-terminal", "terminal", "Virtual Terminal", { indent: 1, canFav: true })}
          </>
        )}

        {/* Subscription & Billing — Level 1 parent */}
        <NavItem icon="billing" label="Subscription & Billing" T={T} collapsed={collapsed}
          hasChev expanded={exp.billing} onClick={() => tog("billing")}
          isHovered={hov === "billing-p"} onHover={v => setHov(v ? "billing-p" : null)} />
        {exp.billing && !collapsed && (
          <>
            {item("plans", "billing", "Plans", { indent: 1, canFav: true })}
            {item("invoices", "billing", "Invoices", { indent: 1, canFav: true })}
            {item("subscribers", "customers", "Subscribers", { indent: 1, canFav: true })}
          </>
        )}

        {/* Wallet as a Service — Level 1 parent */}
        <NavItem icon="wallet" label="Wallet as a Service" T={T} collapsed={collapsed}
          hasChev expanded={exp.wallet} onClick={() => tog("wallet")}
          isHovered={hov === "wallet-p"} onHover={v => setHov(v ? "wallet-p" : null)} />
        {exp.wallet && !collapsed && (
          <>
            {item("wallets", "wallet", "Wallets", { indent: 1, canFav: true })}
            {item("topup", "balances", "Top Up", { indent: 1, canFav: true })}
            {item("disbursement", "payment", "Disbursement", { indent: 1, canFav: true })}
          </>
        )}

      </div>

      {/* ── Explore Products CTA ── */}
      <div style={{ borderTop: `1px solid ${T.border}`, padding: collapsed ? "10px 0" : "12px 14px" }}>
        {collapsed ? (
          <div style={{ display: "flex", justifyContent: "center", cursor: "pointer" }}>
            <span style={{ color: T.textAccent, display: "flex" }}><Ico n="explore" sz={18} /></span>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", backgroundColor: dark ? "#1E1E26" : "#F7F7F8", borderRadius: 8, cursor: "pointer", border: `1px solid ${T.border}` }}>
              <span style={{ color: T.textAccent, display: "flex" }}><Ico n="explore" sz={16} /></span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: T.textAccent, fontFamily: "Inter,sans-serif" }}>Explore Products</div>
                <div style={{ fontSize: 11, color: T.textTertiary, fontFamily: "Inter,sans-serif", marginTop: 1 }}>Manage &amp; activate DOKU products</div>
              </div>
              <span style={{ color: T.textTertiary, display: "flex" }}><Ico n="chevR" sz={12} /></span>
            </div>
            <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#4AB98A", flexShrink: 0 }} />
              <span style={{ fontSize: 11, color: T.textTertiary, fontFamily: "Inter,sans-serif" }}>Sandbox Mode</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── LAYOUT HELPERS ───────────────────────────────────────────────────────────
function Sec({ title, children, dark = false }) {
  return (
    <div style={{ backgroundColor: dark ? "#09090D" : "#fff", border: `1px solid ${dark ? "#2C2C36" : "#E2E2E6"}`, borderRadius: 8, padding: 24, marginBottom: 16 }}>
      {title && <div style={{ fontSize: 12, fontWeight: 600, color: dark ? "#52525E" : "#8E8E9A", letterSpacing: .6, textTransform: "uppercase", marginBottom: 20 }}>{title}</div>}
      {children}
    </div>
  );
}
function Chip({ label, active, onClick }) {
  return <button onClick={onClick} style={{ padding: "4px 10px", fontSize: 12, fontWeight: 500, border: `1px solid ${active ? "#09090D" : "#E2E2E6"}`, borderRadius: 4, backgroundColor: active ? "#09090D" : "#fff", color: active ? "#fff" : "#52525E", cursor: "pointer", fontFamily: "Inter,sans-serif" }}>{label}</button>;
}
function Tbl({ headers, rows, mono = [] }) {
  return (
    <div style={{ border: "1px solid #E2E2E6", borderRadius: 8, overflow: "hidden" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr style={{ backgroundColor: "#F7F7F8", borderBottom: "1px solid #E2E2E6" }}>{headers.map(h => <th key={h} style={{ padding: "10px 14px", textAlign: "left", fontWeight: 600, color: "#8E8E9A", fontSize: 12, fontFamily: "Inter,sans-serif" }}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={i} style={{ borderBottom: "1px solid #F0F0F2", backgroundColor: i % 2 === 0 ? "#fff" : "#FAFAFA" }}>
            {r.map((v, j) => <td key={j} style={{ padding: "10px 14px", fontFamily: mono.includes(j) ? "monospace" : "Inter,sans-serif", color: j === 0 ? "#09090D" : "#52525E", fontWeight: j === 0 ? 700 : 400, fontSize: mono.includes(j) ? 12 : 13 }}>{v}</td>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
function Code({ text }) {
  return <div style={{ backgroundColor: "#09090D", borderRadius: 8, padding: "20px 24px", fontFamily: "monospace", fontSize: 12, color: "#E2E2E6", lineHeight: 1.9, overflowX: "auto", whiteSpace: "pre" }}>{text}</div>;
}
function InfoBox({ color = "#F0F6FF", border = "#6AABFD", text = "#07469E", title, children }) {
  return (
    <div style={{ backgroundColor: color, border: `1px solid ${border}`, borderRadius: 6, padding: 14, marginBottom: 16 }}>
      {title && <div style={{ fontSize: 12, fontWeight: 700, color: text, marginBottom: 6 }}>{title}</div>}
      <div style={{ fontSize: 12, color: text, lineHeight: 1.8 }}>{children}</div>
    </div>
  );
}

// ─── TOKEN STRINGS ────────────────────────────────────────────────────────────
const tokJSON = `{
  "nav": {
    "bg":               { "value": "{color.background.base}" },
    "bg-hover":         { "value": "{color.background.muted}" },
    "bg-active":        { "value": "#FFF0F0" },
    "border":           { "value": "{color.border.default}" },
    "divider":          { "value": "{color.background.muted}" },
    "width":            { "value": "240px" },
    "width-collapsed":  { "value": "64px" },
    "item-height":      { "value": "38px" },
    "item-px":          { "value": "14px" },
    "item-indent-l1":   { "value": "26px" },
    "item-indent-l2":   { "value": "38px" },
    "text-default":     { "value": "{color.text.primary}" },
    "text-active":      { "value": "{color.brand.red.50}" },
    "text-section":     { "value": "#ABABB5" },
    "icon-default":     { "value": "{color.text.tertiary}" },
    "icon-active":      { "value": "{color.brand.red.50}" },
    "indicator-w":      { "value": "2px" },
    "indicator-color":  { "value": "{color.brand.red.50}" },
    "badge-bg":         { "value": "{color.brand.red.50}" },
    "fav-icon-active":  { "value": "{color.brand.red.50}" },
    "explore-accent":   { "value": "{color.brand.red.50}" }
  },
  "nav-dark": {
    "bg":               { "value": "#09090D" },
    "bg-hover":         { "value": "#1E1E26" },
    "bg-active":        { "value": "#2D0A0A" },
    "border":           { "value": "#2C2C36" },
    "text-default":     { "value": "#F0F0F2" },
    "text-active":      { "value": "#F76B68" },
    "text-section":     { "value": "#363640" },
    "icon-default":     { "value": "#6E6E7C" },
    "icon-active":      { "value": "#F76B68" },
    "indicator-color":  { "value": "#F76B68" },
    "badge-bg":         { "value": "#B91C1C" },
    "fav-icon-active":  { "value": "#F76B68" },
    "explore-accent":   { "value": "#F76B68" }
  }
}`;

const cssVarsText = `:root {
  --nav-bg:              #FFFFFF;
  --nav-bg-hover:        #F0F0F2;
  --nav-bg-active:       #FFF0F0;
  --nav-border:          #E2E2E6;
  --nav-width:           240px;
  --nav-width-collapsed: 64px;
  --nav-item-height:     38px;
  --nav-indent-l1:       26px;
  --nav-indent-l2:       38px;
  --nav-text:            #09090D;
  --nav-text-active:     #E1251B;
  --nav-text-section:    #ABABB5;
  --nav-icon:            #8E8E9A;
  --nav-icon-active:     #E1251B;
  --nav-indicator:       #E1251B;
  --nav-badge-bg:        #E1251B;
  --nav-fav-active:      #E1251B;
  --nav-explore-accent:  #E1251B;
}
[data-theme="dark"] {
  --nav-bg:              #09090D;
  --nav-bg-hover:        #1E1E26;
  --nav-bg-active:       #2D0A0A;
  --nav-border:          #2C2C36;
  --nav-text:            #F0F0F2;
  --nav-text-active:     #F76B68;
  --nav-text-section:    #363640;
  --nav-icon:            #6E6E7C;
  --nav-icon-active:     #F76B68;
  --nav-indicator:       #F76B68;
  --nav-badge-bg:        #B91C1C;
  --nav-fav-active:      #F76B68;
  --nav-explore-accent:  #F76B68;
}`;

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("Overview");
  const [collapsed, setCollapsed] = useState(false);
  const [darkPrev, setDarkPrev] = useState(false);
  const [activeItem, setActiveItem] = useState("home");
  const [showError, setShowError] = useState(false);

  return (
    <div style={{ fontFamily: "Inter,-apple-system,sans-serif", backgroundColor: "#F7F7F8", minHeight: "100vh", color: "#09090D", fontSize: 14 }}>
      <style>{"*{box-sizing:border-box}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:#E2E2E6;border-radius:4px}"}</style>

      {/* HEADER */}
      <div style={{ backgroundColor: "#09090D", padding: "20px 32px", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 32, height: 32, backgroundColor: "#E1251B", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 11, color: "#fff", flexShrink: 0 }}>DK</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 16, color: "#fff" }}>Navigation Sidebar</div>
          <div style={{ fontSize: 12, color: "#6E6E7C", marginTop: 2 }}>DOKU Design System — v0.1 · Internal Only</div>
        </div>
      </div>

      {/* TABS */}
      <div style={{ backgroundColor: "#fff", borderBottom: "1px solid #E2E2E6", padding: "0 32px", display: "flex", gap: 2, overflowX: "auto" }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: "11px 14px", fontSize: 12, fontWeight: 500, border: "none", background: "none", cursor: "pointer", whiteSpace: "nowrap", color: tab === t ? "#09090D" : "#8E8E9A", borderBottom: tab === t ? "2px solid #E1251B" : "2px solid transparent", marginBottom: -1, fontFamily: "Inter,sans-serif" }}>
            {t}
          </button>
        ))}
      </div>

      <div style={{ padding: "32px", maxWidth: 1100 }}>

        {/* ══ OVERVIEW ══ */}
        {tab === "Overview" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Navigation Sidebar</h2>
            <p style={{ color: "#52525E", lineHeight: 1.7, maxWidth: 660, marginBottom: 20 }}>
              DOKU's primary navigation surface. Structured into 5 zones: workspace header, main menu, favorites, DOKU products, and explore CTA. Fully interactive below — expand dropdowns, star items to favorite, and toggle modes.
            </p>

            <InfoBox title="💡 Design notes on 3 enhancements">
              <strong>1. Favorites section</strong> — Sits between main menu and DOKU Products. Only leaf (non-parent) items can be starred. Parent items with dropdowns can't be favorited because they don't resolve to a single page — pinning them would confuse destination vs. category. Empty state shows a dashed placeholder. Stars appear on hover to keep the UI clean.<br /><br />
              <strong>2. 2-level dropdown in DOKU Products only</strong> — Main menu stays at max 1 level to protect navigation speed. DOKU Products can go 2 levels because each product is feature-rich (e.g. No Code Payment → Payment Link → Create / All Links / Settings). Adding a 3rd level is architecturally banned — if needed, use a dedicated sub-page nav instead.<br /><br />
              <strong>3. Explore Products as a footer CTA, not a nav item</strong> — Placing it in the nav list would imply it's a destination page like "Home" or "Balances." It's actually a discovery/activation surface — a different intent. Treating it as a styled CTA in the footer visually separates it and gives it stronger affordance. Collapsed mode shows icon only.
            </InfoBox>

            <Sec title="Live Preview — Fully Interactive">
              <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                <Chip label={collapsed ? "→ Expand" : "← Collapse"} active={collapsed} onClick={() => setCollapsed(p => !p)} />
                <Chip label="Dark Mode" active={darkPrev} onClick={() => setDarkPrev(p => !p)} />
                <Chip label="Error Banner" active={showError} onClick={() => setShowError(p => !p)} />
              </div>
              <div style={{ fontSize: 11, color: "#8E8E9A", marginBottom: 10 }}>Hover any leaf item to reveal the ☆ star icon. Click to pin/unpin from Favorites.</div>
              <div style={{ display: "flex", gap: 0, borderRadius: 8, overflow: "hidden", border: "1px solid #E2E2E6", height: 540 }}>
                <Sidebar collapsed={collapsed} dark={darkPrev} active={activeItem} showError={showError} />
                <div style={{ flex: 1, backgroundColor: darkPrev ? "#13131A" : "#F7F7F8", display: "flex", flexDirection: "column", minWidth: 0 }}>
                  <div style={{ padding: "12px 16px", borderBottom: `1px solid ${darkPrev ? "#2C2C36" : "#E2E2E6"}`, display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: darkPrev ? "#6E6E7C" : "#8E8E9A", marginRight: 4 }}>Set active:</span>
                    {["home", "transactions", "settlements", "balances", "developer", "payment-link", "digital-catalog", "plans"].map(i => (
                      <button key={i} onClick={() => setActiveItem(i)} style={{ padding: "2px 8px", fontSize: 11, fontWeight: 500, border: `1px solid ${activeItem === i ? "#E1251B" : "#E2E2E6"}`, borderRadius: 4, backgroundColor: activeItem === i ? "#FFF0F0" : "transparent", color: activeItem === i ? "#E1251B" : darkPrev ? "#8E8E9A" : "#52525E", cursor: "pointer", fontFamily: "Inter,sans-serif" }}>{i}</button>
                    ))}
                  </div>
                  <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontSize: 13, color: darkPrev ? "#2C2C36" : "#C8C8CF" }}>Page content area</span>
                  </div>
                </div>
              </div>
            </Sec>
          </div>
        )}

        {/* ══ ANATOMY ══ */}
        {tab === "Anatomy" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Anatomy</h2>
            <p style={{ color: "#52525E", fontSize: 13, lineHeight: 1.7, maxWidth: 640, marginBottom: 28 }}>The sidebar has 5 structural zones, each with a distinct role and token set.</p>
            <Sec title="Zone Map">
              <div style={{ display: "flex", gap: 24, alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ width: 220, border: "1px solid #E2E2E6", borderRadius: 8, overflow: "hidden", fontSize: 12, fontFamily: "Inter,sans-serif", flexShrink: 0 }}>
                  {[
                    { bg: "#F7F7F8", label: "① Workspace Header", content: "Kain Tenun Jakarta / BRN-0206", border: "#E2E2E6" },
                    { bg: "#fff", label: "② Main Menu", content: "Home · Reports · Balances…", border: "#F0F0F2" },
                    { bg: "#fff", label: "③ Favorites", content: "Pinned leaf pages", border: "#F0F0F2" },
                    { bg: "#fff", label: "④ DOKU Products", content: "2-level dropdowns", border: "#F0F0F2" },
                    { bg: "#F7F7F8", label: "⑤ Explore CTA", content: "Footer — branded action", border: "none" },
                  ].map(z => (
                    <div key={z.label} style={{ backgroundColor: z.bg, padding: "10px 12px", borderBottom: `1px solid ${z.border}` }}>
                      <div style={{ fontSize: 10, fontWeight: 700, color: "#E1251B", marginBottom: 2 }}>{z.label}</div>
                      <div style={{ fontSize: 11, color: "#6E6E7C" }}>{z.content}</div>
                    </div>
                  ))}
                </div>
                <div style={{ flex: 1, minWidth: 280 }}>
                  {[
                    { n: "①", c: "#8E8E9A", name: "Workspace Header", desc: "Merchant logo, name, BRN code. Dropdown to switch workspaces. Error/warning banners appear here when account action is required." },
                    { n: "②", c: "#E1251B", name: "Main Menu", desc: "Core navigation: Home, Reports (1-level), Balances, Customers, Developer, Settings. Max 1 level of nesting to keep navigation fast." },
                    { n: "③", c: "#F5A800", name: "Favorites", desc: "User-curated shortcut list. Only leaf (non-parent) items eligible. Empty state shows dashed placeholder. Star icon revealed on hover, filled when pinned." },
                    { n: "④", c: "#1A78F0", name: "DOKU Products", desc: "Product navigation with 2-level dropdown support. Level 1 = product category, Level 2 = feature area, Level 3 = sub-feature (e.g. Payment Link → All Links). Max depth: 2." },
                    { n: "⑤", c: "#008856", name: "Explore Products CTA", desc: "Persistent footer action. Styled as a card, not a nav item — signals different intent. DOKU Red accent. Links to the product catalogue/activation page." },
                  ].map(a => (
                    <div key={a.n} style={{ display: "flex", gap: 14, padding: "10px 0", borderBottom: "1px solid #F0F0F2", alignItems: "flex-start" }}>
                      <span style={{ fontWeight: 800, color: a.c, minWidth: 22, fontSize: 14, flexShrink: 0 }}>{a.n}</span>
                      <span style={{ fontWeight: 600, minWidth: 160, fontSize: 13, flexShrink: 0 }}>{a.name}</span>
                      <span style={{ color: "#6E6E7C", fontSize: 13, lineHeight: 1.6 }}>{a.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Sec>
            <Sec title="Nav Item Anatomy">
              <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
                <div style={{ position: "relative", width: 220, padding: "20px 0" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 14px", backgroundColor: "#FFF0F0", borderLeft: "2px solid #E1251B" }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color: "#E1251B", flexShrink: 0 }}>{IC.reports}</svg>
                    <span style={{ fontSize: 13, fontWeight: 600, color: "#E1251B", fontFamily: "Inter,sans-serif", flex: 1 }}>Transactions</span>
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" style={{ color: "#E1251B" }}>{IC.starFill}</svg>
                  </div>
                  <div style={{ position: "absolute", top: 2, left: 0, fontSize: 10, fontWeight: 700, color: "#E1251B", whiteSpace: "nowrap" }}>Active indicator (2px)</div>
                  <div style={{ position: "absolute", bottom: 2, left: 14, fontSize: 10, fontWeight: 700, color: "#1A78F0", whiteSpace: "nowrap" }}>① Icon</div>
                  <div style={{ position: "absolute", bottom: 2, left: "42%", fontSize: 10, fontWeight: 700, color: "#52525E", whiteSpace: "nowrap" }}>② Label</div>
                  <div style={{ position: "absolute", bottom: 2, right: 6, fontSize: 10, fontWeight: 700, color: "#008856", whiteSpace: "nowrap" }}>③ Star</div>
                </div>
                <div style={{ flex: 1, minWidth: 260 }}>
                  <Tbl
                    headers={["Element", "Default", "Active", "Notes"]}
                    rows={[
                      ["Icon", "#8E8E9A", "#E1251B", "16×16px, flexShrink:0"],
                      ["Label", "#09090D / 400", "#E1251B / 600", "13px Inter, truncates"],
                      ["Left bar", "transparent", "#E1251B", "2px border-left"],
                      ["BG", "transparent", "#FFF0F0", "full row width"],
                      ["Star icon", "hidden", "filled red", "appears on hover only"],
                      ["Badge", "—", "#E1251B pill", "10px font, number count"],
                      ["Chevron", "#8E8E9A", "#8E8E9A", "14px, rotates on expand"],
                      ["Height", "38px", "38px", "consistent across all levels"],
                    ]}
                  />
                </div>
              </div>
            </Sec>
            <Sec title="Spacing & Dimensions">
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {[["Sidebar width", "240px"], ["Collapsed", "64px"], ["Item height", "38px"], ["Padding X", "14px"], ["L1 indent", "26px"], ["L2 indent", "38px"], ["Icon", "16×16px"], ["Icon-label gap", "8px"], ["Indicator", "2px"], ["Section label", "11px / 600"], ["Transition", "200ms ease"]].map(([k, v]) => (
                  <div key={k} style={{ backgroundColor: "#F7F7F8", borderRadius: 6, padding: "10px 14px" }}>
                    <div style={{ fontSize: 11, color: "#8E8E9A", marginBottom: 2 }}>{k}</div>
                    <div style={{ fontFamily: "monospace", fontWeight: 700, fontSize: 13 }}>{v}</div>
                  </div>
                ))}
              </div>
            </Sec>
          </div>
        )}

        {/* ══ BEHAVIOR ══ */}
        {tab === "Behavior" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Behavior</h2>
            <p style={{ color: "#52525E", fontSize: 13, lineHeight: 1.7, maxWidth: 640, marginBottom: 28 }}>Key interaction rules for favorites, dropdown nesting, and the Explore CTA.</p>

            <Sec title="Favorites — Rules">
              <InfoBox color="#FFFBF0" border="#FFD24A" text="#734A00" title="⭐ Favorites design intent">
                Favorites is a power-user feature. It reduces the navigation depth for frequently visited pages. It's NOT a bookmarking system for sections — only final destination pages (leaves) are pinnable.
              </InfoBox>
              <Tbl
                headers={["Rule", "Detail"]}
                rows={[
                  ["Who can be favorited", "Leaf items only — items with no children. Parent items (with dropdowns) are excluded."],
                  ["How to favorite", "Hover over any eligible item → star icon appears → click to toggle."],
                  ["Starred state", "Star icon fills with DOKU Red. Item appears in Favorites section."],
                  ["Ordering", "Items appear in Favorites in the order they were pinned."],
                  ["Empty state", "Dashed placeholder: 'Click ☆ icon to pin menus'. Hidden when favorites exist."],
                  ["Collapsed mode", "Favorites items show as icon-only, same as other items. No section label (replaced by divider)."],
                  ["Max favorites", "No hard limit — but recommend UX guidance of 5–8 max."],
                  ["Persistence", "Stored per-user in browser/account preferences. Survives page refresh."],
                ]}
              />
            </Sec>

            <Sec title="Dropdown Nesting — Main Menu vs DOKU Products">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                <div style={{ border: "1px solid #E2E2E6", borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ backgroundColor: "#F7F7F8", padding: "10px 14px", fontSize: 12, fontWeight: 600, color: "#52525E", borderBottom: "1px solid #E2E2E6" }}>Main Menu — Max 1 Level</div>
                  <div style={{ padding: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderLeft: "2px solid #E1251B", backgroundColor: "#FFF0F0", borderRadius: "0 4px 4px 0", marginBottom: 4 }}>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ color: "#E1251B" }}>{IC.reports}</svg>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#E1251B", fontFamily: "Inter,sans-serif" }}>Reports</span>
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" style={{ marginLeft: "auto", color: "#8E8E9A" }}>{IC.chevD}</svg>
                    </div>
                    {["Transactions", "Settlements", "Refunds"].map(c => (
                      <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px 7px 26px", marginBottom: 2 }}>
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ color: "#8E8E9A" }}>{IC.reports}</svg>
                        <span style={{ fontSize: 12, color: "#52525E", fontFamily: "Inter,sans-serif" }}>{c}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ padding: "8px 14px", backgroundColor: "#F0FBF6", borderTop: "1px solid #E2E2E6", fontSize: 11, color: "#005535", fontWeight: 600 }}>✓ Max depth: 1 level</div>
                </div>
                <div style={{ border: "1px solid #E2E2E6", borderRadius: 8, overflow: "hidden" }}>
                  <div style={{ backgroundColor: "#F7F7F8", padding: "10px 14px", fontSize: 12, fontWeight: 600, color: "#52525E", borderBottom: "1px solid #E2E2E6" }}>DOKU Products — Max 2 Levels</div>
                  <div style={{ padding: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 12px", borderLeft: "2px solid #E1251B", backgroundColor: "#FFF0F0", borderRadius: "0 4px 4px 0", marginBottom: 4 }}>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ color: "#E1251B" }}>{IC.nocode}</svg>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#E1251B", fontFamily: "Inter,sans-serif" }}>No Code Payment</span>
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" style={{ marginLeft: "auto", color: "#8E8E9A" }}>{IC.chevD}</svg>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px 7px 26px", marginBottom: 2 }}>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ color: "#52525E" }}>{IC.link}</svg>
                      <span style={{ fontSize: 12, color: "#52525E", fontFamily: "Inter,sans-serif", flex: 1 }}>Payment Link</span>
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="none" style={{ color: "#8E8E9A" }}>{IC.chevD}</svg>
                    </div>
                    {["Create Link", "All Links", "Link Settings"].map(c => (
                      <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px 6px 38px", marginBottom: 2 }}>
                        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" style={{ color: "#8E8E9A" }}>{IC.link}</svg>
                        <span style={{ fontSize: 12, color: "#8E8E9A", fontFamily: "Inter,sans-serif" }}>{c}</span>
                      </div>
                    ))}
                    {["Digital Catalog", "Virtual Terminal"].map(c => (
                      <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 12px 7px 26px", marginBottom: 2 }}>
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ color: "#8E8E9A" }}>{IC.catalog}</svg>
                        <span style={{ fontSize: 12, color: "#52525E", fontFamily: "Inter,sans-serif" }}>{c}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ padding: "8px 14px", backgroundColor: "#F0FBF6", borderTop: "1px solid #E2E2E6", fontSize: 11, color: "#005535", fontWeight: 600 }}>✓ Max depth: 2 levels</div>
                </div>
              </div>
              <Tbl
                headers={["Rule", "Main Menu", "DOKU Products"]}
                rows={[
                  ["Max nesting depth", "1 level", "2 levels"],
                  ["Parent items", "Have icons", "Have icons"],
                  ["Child items (L1)", "Indented 12px, icon", "Indented 12px, icon"],
                  ["Child items (L2)", "Not supported", "Indented 24px, smaller icon"],
                  ["L2 leaf favoritable", "—", "Yes — can be pinned"],
                  ["Expand trigger", "Click parent row", "Click parent row (both levels)"],
                  ["Expand animation", "Instant show/hide", "Instant show/hide"],
                  ["Active state on parent", "If child is active, parent shows active", "Same"],
                ]}
              />
            </Sec>

            <Sec title="Explore Products CTA — Rules">
              <Tbl
                headers={["Property", "Value"]}
                rows={[
                  ["Position", "Pinned to footer, above sandbox/env indicator"],
                  ["Style", "Filled card (F7F7F8 bg, 1px border) — not a plain nav item"],
                  ["Expanded", "Icon + title + subtitle + chevron-right"],
                  ["Collapsed", "Explore icon only, centered"],
                  ["Accent color", "DOKU Red for icon, title, and chevron"],
                  ["Action", "Navigates to /products — full product catalogue + activation"],
                  ["Intent signal", "Card style distinguishes it from navigation destinations"],
                ]}
              />
            </Sec>
          </div>
        )}

        {/* ══ STATES ══ */}
        {tab === "States" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>States</h2>
            <p style={{ color: "#52525E", fontSize: 13, lineHeight: 1.7, maxWidth: 640, marginBottom: 28 }}>Nav items have 5 states. Active state uses DOKU Red — the most deliberate brand color application in the product.</p>
            <Sec title="Item State Reference">
              <div style={{ width: 240, border: "1px solid #E2E2E6", borderRadius: 8, overflow: "hidden", marginBottom: 20 }}>
                {[
                  { label: "Default", bg: "transparent", border: "2px solid transparent", tCol: "#09090D", iCol: "#8E8E9A", note: "Idle" },
                  { label: "Hover", bg: "#F0F0F2", border: "2px solid transparent", tCol: "#09090D", iCol: "#52525E", note: "Mouse over" },
                  { label: "Active", bg: "#FFF0F0", border: "2px solid #E1251B", tCol: "#E1251B", iCol: "#E1251B", note: "Current page" },
                  { label: "Disabled", bg: "transparent", border: "2px solid transparent", tCol: "#C8C8CF", iCol: "#C8C8CF", note: "Not permitted" },
                ].map(s => (
                  <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", backgroundColor: s.bg, borderLeft: s.border, borderBottom: "1px solid #F0F0F2" }}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ color: s.iCol, flexShrink: 0 }}>{IC.home}</svg>
                    <span style={{ fontSize: 13, fontWeight: s.label === "Active" ? 600 : 400, color: s.tCol, fontFamily: "Inter,sans-serif", flex: 1 }}>Home</span>
                    <span style={{ fontSize: 11, color: "#ABABB5" }}>{s.note}</span>
                  </div>
                ))}
              </div>
              <Tbl
                headers={["State", "Trigger", "BG", "Border-left", "Text", "Icon"]}
                mono={[2, 3, 4, 5]}
                rows={[
                  ["default", "Idle", "transparent", "transparent", "#09090D", "#8E8E9A"],
                  ["hover", "Mouse over", "#F0F0F2", "transparent", "#09090D", "#52525E"],
                  ["active", "Current route", "#FFF0F0", "#E1251B", "#E1251B", "#E1251B"],
                  ["disabled", "Not permitted", "transparent", "transparent", "#C8C8CF", "#C8C8CF"],
                  ["loading", "Route change", "transparent", "transparent", "#8E8E9A", "#8E8E9A"],
                ]}
              />
            </Sec>
            <Sec title="Collapsed vs Expanded">
              <div style={{ display: "flex", gap: 20, alignItems: "flex-start", flexWrap: "wrap" }}>
                <div><div style={{ fontSize: 12, fontWeight: 600, color: "#52525E", marginBottom: 8 }}>Expanded — 240px</div><Sidebar active="home" /></div>
                <div><div style={{ fontSize: 12, fontWeight: 600, color: "#52525E", marginBottom: 8 }}>Collapsed — 64px</div><Sidebar active="home" collapsed /></div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <Tbl
                    headers={["Element", "Expanded", "Collapsed"]}
                    rows={[
                      ["Width", "240px", "64px"],
                      ["Labels", "Visible", "Hidden"],
                      ["Icons", "Left-aligned", "Centered"],
                      ["Section labels", "Text visible", "1px divider line"],
                      ["Active indicator", "2px left border", "Hidden; icon stays red"],
                      ["Badges", "Visible", "Hidden"],
                      ["Favorites items", "Visible", "Icons only"],
                      ["Explore CTA", "Card with text", "Icon only"],
                      ["Transition", "200ms ease", "200ms ease"],
                    ]}
                  />
                </div>
              </div>
            </Sec>
          </div>
        )}

        {/* ══ MOBILE ══ */}
        {tab === "Mobile" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Mobile Specs</h2>
            <p style={{ color: "#52525E", fontSize: 13, lineHeight: 1.7, maxWidth: 640, marginBottom: 28 }}>On mobile (&lt;768px) the sidebar transforms into a bottom tab bar for primary navigation and a slide-in drawer for the full menu including Favorites and DOKU Products.</p>
            <Sec title="Breakpoint Behavior">
              <Tbl
                headers={["Breakpoint", "Nav Pattern", "DOKU Products", "Favorites"]}
                rows={[
                  ["≥1280px — Desktop", "Fixed sidebar 240px", "2-level in sidebar", "Section in sidebar"],
                  ["≥1024px — Laptop", "Collapsible sidebar", "2-level in sidebar", "Section in sidebar"],
                  ["≥768px — Tablet", "Collapsed 64px icons", "2-level (expanded on tap)", "Icons only"],
                  ["<768px — Mobile", "Bottom tab (4–5 items) + Drawer", "In drawer", "In drawer"],
                ]}
              />
            </Sec>
            <Sec title="Mobile Bottom Tab Bar">
              <div style={{ width: 320, border: "1px solid #E2E2E6", borderRadius: 16, overflow: "hidden", marginBottom: 20 }}>
                <div style={{ height: 140, backgroundColor: "#F7F7F8", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: 12, color: "#C8C8CF" }}>App content</span>
                </div>
                <div style={{ backgroundColor: "#fff", borderTop: "1px solid #E2E2E6", display: "flex", padding: "10px 0 18px" }}>
                  {[
                    { icon: "home", label: "Home", active: true },
                    { icon: "balances", label: "Balances", active: false },
                    { icon: "payment", label: "Products", active: false },
                    { icon: "explore", label: "Explore", active: false },
                  ].map(it => (
                    <div key={it.label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                      <svg width="22" height="22" viewBox="0 0 16 16" fill="none" style={{ color: it.active ? "#E1251B" : "#8E8E9A" }}>{IC[it.icon]}</svg>
                      <span style={{ fontSize: 10, fontWeight: it.active ? 600 : 400, color: it.active ? "#E1251B" : "#8E8E9A", fontFamily: "Inter,sans-serif" }}>{it.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <InfoBox color="#F0FBF6" border="#4AB98A" text="#005535" title="Mobile tab bar — Explore Products">
                On mobile, "Explore Products" becomes a tab bar item (compass icon + "Explore" label). This maintains the CTA's visibility without competing with the main navigation destinations. It's the last tab, before the "More" overflow if needed.
              </InfoBox>
              <Tbl
                headers={["Property", "Web Sidebar", "Mobile Tab"]}
                rows={[
                  ["Item height", "38px", "48px (touch target)"],
                  ["Icon size", "16×16px", "22×22px"],
                  ["Active signal", "Red left border + text", "Red icon + red label"],
                  ["Favorites", "Section in sidebar", "In full-screen drawer"],
                  ["DOKU Products", "2-level in sidebar", "In drawer, same structure"],
                  ["Explore", "Footer CTA card", "Tab bar item"],
                ]}
              />
            </Sec>
          </div>
        )}

        {/* ══ DARK MODE ══ */}
        {tab === "Dark Mode" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Dark Mode</h2>
            <p style={{ color: "#52525E", fontSize: 13, lineHeight: 1.7, maxWidth: 640, marginBottom: 28 }}>Dark mode surfaces and borders invert. Active accent shifts from #E1251B to #F76B68 to maintain WCAG AA on dark backgrounds.</p>
            <Sec title="Side-by-side" dark>
              <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                <div><div style={{ fontSize: 11, color: "#52525E", marginBottom: 8 }}>Light</div><Sidebar active="developer" /></div>
                <div><div style={{ fontSize: 11, color: "#52525E", marginBottom: 8 }}>Dark — expanded</div><Sidebar dark active="developer" /></div>
                <div><div style={{ fontSize: 11, color: "#52525E", marginBottom: 8 }}>Dark — collapsed</div><Sidebar dark active="developer" collapsed /></div>
                <div><div style={{ fontSize: 11, color: "#52525E", marginBottom: 8 }}>Dark — error</div><Sidebar dark active="home" showError /></div>
              </div>
            </Sec>
            <Sec title="Token Map">
              <Tbl
                headers={["Token", "Light", "Dark", "Notes"]}
                mono={[1, 2]}
                rows={[
                  ["nav.bg", "#FFFFFF", "#09090D", "Full invert"],
                  ["nav.bg-hover", "#F0F0F2", "#1E1E26", "Subtle dark hover"],
                  ["nav.bg-active", "#FFF0F0", "#2D0A0A", "Dark crimson tint"],
                  ["nav.border", "#E2E2E6", "#2C2C36", "Subtle on dark"],
                  ["nav.text-default", "#09090D", "#F0F0F2", "Near white"],
                  ["nav.text-active", "#E1251B", "#F76B68", "Lighter red for dark bg"],
                  ["nav.text-section", "#ABABB5", "#363640", "Dimmed on dark"],
                  ["nav.icon-default", "#8E8E9A", "#6E6E7C", "Slightly dimmer"],
                  ["nav.icon-active", "#E1251B", "#F76B68", "Matches text-active"],
                  ["nav.indicator", "#E1251B", "#F76B68", "Left border accent"],
                  ["nav.badge-bg", "#E1251B", "#B91C1C", "Deeper on dark"],
                  ["nav.fav-active", "#E1251B", "#F76B68", "Filled star color"],
                  ["nav.explore-accent", "#E1251B", "#F76B68", "CTA icon + title"],
                ]}
              />
            </Sec>
            <Sec title="Why #F76B68 for dark mode active?">
              <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap", marginBottom: 12 }}>
                {[
                  { bg: "#FFFFFF", col: "#E1251B", label: "Light — #E1251B", ratio: "4.6:1 AA ✓" },
                  { bg: "#09090D", col: "#E1251B", label: "Dark — #E1251B", ratio: "3.7:1 ✗ FAILS" },
                  { bg: "#09090D", col: "#F76B68", label: "Dark — #F76B68", ratio: "4.8:1 AA ✓" },
                ].map(c => (
                  <div key={c.label} style={{ backgroundColor: c.bg, border: "1px solid #E2E2E6", borderRadius: 8, padding: "14px 20px", textAlign: "center" }}>
                    <div style={{ fontSize: 16, fontWeight: 700, color: c.col, fontFamily: "Inter,sans-serif", marginBottom: 4 }}>Home</div>
                    <div style={{ fontSize: 11, color: c.col }}>{c.label}</div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: c.col, marginTop: 4 }}>{c.ratio}</div>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 13, color: "#52525E", lineHeight: 1.7 }}>DOKU Red (#E1251B) on dark (#09090D) only achieves 3.7:1 — below WCAG AA for text (4.5:1). #F76B68 achieves 4.8:1, passes AA, and stays clearly within the DOKU red family.</div>
            </Sec>
          </div>
        )}

        {/* ══ TOKENS ══ */}
        {tab === "Tokens" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Design Tokens</h2>
            <p style={{ color: "#52525E", fontSize: 13, lineHeight: 1.7, maxWidth: 640, marginBottom: 28 }}>Component tokens reference semantic tokens. Paste into Tokens Studio for Figma.</p>
            <Code text={tokJSON} />
            <div style={{ marginTop: 16 }}>
              <Sec title="CSS Variables Output"><Code text={cssVarsText} /></Sec>
            </div>
          </div>
        )}

        {/* ══ FIGMA GUIDE ══ */}
        {tab === "Figma Guide" && (
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Figma Guide</h2>
            <p style={{ color: "#52525E", fontSize: 13, lineHeight: 1.7, maxWidth: 640, marginBottom: 28 }}>Step-by-step for building the Navigation Sidebar in Figma with all 3 enhancements.</p>
            {[
              {
                phase: "1 — Tokens & Variables", items: [
                  "Import nav token JSON into Tokens Studio",
                  "Create Variable collections: Light Mode + Dark Mode",
                  "Map all nav.* tokens — zero hardcoded hex in components",
                  "Create Text Styles: Nav/Item, Nav/Item-Active, Nav/Section-Label, Nav/Helper",
                ]
              },
              {
                phase: "2 — Nav Item Base Component", items: [
                  "Frame: Auto Layout Horizontal, 38px min-height, padding 8px 14px",
                  "Left border: 2px — transparent default, nav.indicator-color on active (via state Variant)",
                  "Background: transparent default, nav.bg-active on active",
                  "Icon slot: 16×16 instance swap",
                  "Label: 13px Inter, color via Variable",
                  "Star slot: 13×13, hidden by default, show on hover state, filled=isFav",
                  "Badge slot: pill component, boolean visibility",
                  "Chevron slot: 13×13, rotates 90° when expanded=true",
                  "Indent variants: L0=14px padding-left, L1=26px, L2=38px",
                ]
              },
              {
                phase: "3 — Favorites Section", items: [
                  "Section label: 'FAVORITES' — same component as other section labels",
                  "Empty state: separate frame with dashed border, '☆ Click to pin' hint text",
                  "Swap empty state → populated list when favItems.length > 0",
                  "Star icon: use filled (nav.fav-icon-active) vs outline (nav.icon-default)",
                  "Favorites items use same NavItem component — no special treatment",
                  "In collapsed mode: section label → 1px divider, items show icon only",
                ]
              },
              {
                phase: "4 — DOKU Products 2-Level Dropdown", items: [
                  "Level 1 parent: NavItem with hasChev=true, indent=0",
                  "Level 2 parent: NavItem with hasChev=true, indent=1 (26px padding-left)",
                  "Level 2 leaf: NavItem with canFav=true, indent=1",
                  "Level 3 leaf: NavItem with canFav=true, indent=2 (38px padding-left)",
                  "Visually distinguish L1 vs L2 parents by indent only — no font size change",
                  "Max 2 levels in DOKU Products — never create L3 parents",
                  "Main menu section: max 1 level — never add L2 parents here",
                ]
              },
              {
                phase: "5 — Explore Products CTA", items: [
                  "Separate component — NOT a NavItem",
                  "Frame: Auto Layout Horizontal, background F7F7F8 / dark 1E1E26, border 1px",
                  "Explore icon: nav.explore-accent Variable (DOKU Red / #F76B68 dark)",
                  "Title: 12px Inter 600, nav.explore-accent color",
                  "Subtitle: 11px Inter 400, nav.text-section color",
                  "Chevron-right: 12px, nav.icon-default",
                  "Collapsed variant: icon only, centered",
                  "Place in Footer zone, above env indicator row",
                ]
              },
              {
                phase: "6 — Dark Mode", items: [
                  "Create Dark Variable collection mirroring all nav.* tokens",
                  "Active text: #F76B68 (NOT #E1251B — fails contrast at 3.7:1 on dark)",
                  "Active bg: #2D0A0A (dark crimson tint)",
                  "Test all states: default, hover, active, disabled in dark mode",
                  "Verify #F76B68 on #09090D = 4.8:1 (AA pass)",
                  "Error banner: dark bg #2D0A0A, border #991B1B, text #FCA5A5",
                ]
              },
              {
                phase: "7 — QA Checklist", items: [
                  "All fills, borders, text use Variables — zero hardcoded hex",
                  "Active state: left border = nav.indicator-color, icon + text = nav.text-active",
                  "Only ONE item can be active at a time — enforce in prototype flow",
                  "Favorites section: empty state shows when no items pinned",
                  "Star appears on hover only — hidden in default/active state",
                  "DOKU Products allows L2 parents — Main Menu does not",
                  "Explore CTA is a card, not a nav item — uses different component",
                  "Dark mode: active uses #F76B68, not #E1251B",
                  "Collapsed: labels hidden, icons centered, section labels → dividers",
                  "Mobile: bottom tab bar has 48px touch targets",
                  "Component description + link to spec added in Figma",
                ]
              },
            ].map(({ phase, items }) => (
              <div key={phase} style={{ backgroundColor: "#fff", border: "1px solid #E2E2E6", borderRadius: 8, padding: 20, marginBottom: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#E1251B", flexShrink: 0 }} />
                  {phase}
                </div>
                {items.map(it => (
                  <div key={it} style={{ display: "flex", gap: 10, padding: "6px 0", borderBottom: "1px solid #F7F7F8", alignItems: "flex-start" }}>
                    <div style={{ width: 15, height: 15, borderRadius: 3, border: "1.5px solid #C8C8CF", flexShrink: 0, marginTop: 2 }} />
                    <span style={{ color: "#52525E", fontSize: 13, lineHeight: 1.5 }}>{it}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
