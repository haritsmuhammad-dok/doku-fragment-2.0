import { useState, useRef, useEffect } from "react";

// ─── TOKENS ──────────────────────────────────────────────────────────────────
const C = {
  black:"#09090D", near:"#1E1E26",
  t1:"#09090D", t2:"#52525E", t3:"#8E8E9A", t4:"#C8C8CF",
  bg:"#FFFFFF", bgS:"#F7F7F8", bgM:"#F0F0F2",
  bdr:"#E2E2E6", bdrS:"#C8C8CF",
  accent:"#E1251B",
  focusRing:"rgba(9,9,13,.12)",
  sucBg:"#F0FBF6", sucTx:"#005535", sucBdr:"#4AB98A", suc:"#008856",
  wrnBg:"#FFFBF0", wrnTx:"#734A00", wrnBdr:"#FFD24A", wrn:"#B45309",
  errBg:"#FFF0F0", errTx:"#A0170F", errBdr:"#F76B68", err:"#B91C1C",
  infBg:"#F0F6FF", infTx:"#07469E", infBdr:"#6AABFD", inf:"#1D4ED8",
  sh:"0 1px 3px rgba(9,9,13,.08)",
  shMd:"0 4px 12px rgba(9,9,13,.10)",
  shLg:"0 8px 28px rgba(9,9,13,.13)",
};

const COMP_TABS = ["Switch / Toggle","Alert / Banner","Search Bar"];
const SPEC_TABS = ["Overview","Playground","Anatomy","Variants","Tokens","Do / Don't"];

// ─── SHARED UI ────────────────────────────────────────────────────────────────
function Chip({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding:"5px 12px", fontSize:12, fontWeight:active?600:400, borderRadius:6,
      cursor:"pointer", border:`1px solid ${active?C.black:C.bdr}`,
      backgroundColor:active?C.black:C.bg, color:active?"#fff":C.t2,
      fontFamily:"Inter,sans-serif", transition:"all 100ms",
    }}>{label}</button>
  );
}
function Section({ title, desc, children, mb=28 }) {
  return (
    <div style={{ marginBottom:mb }}>
      {title && <div style={{ fontSize:12, fontWeight:700, color:C.t3, letterSpacing:.7, textTransform:"uppercase", marginBottom:desc?4:10 }}>{title}</div>}
      {desc && <div style={{ fontSize:12, color:C.t3, marginBottom:10, lineHeight:1.5 }}>{desc}</div>}
      {children}
    </div>
  );
}
function Card({ children, style={} }) {
  return <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:20, boxShadow:C.sh, ...style }}>{children}</div>;
}
function TokenTable({ rows }) {
  return (
    <div style={{ border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden" }}>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead>
          <tr style={{ backgroundColor:C.bgS }}>
            {["Token","Value","Notes"].map(h => (
              <th key={h} style={{ padding:"8px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([tok,val,note],i) => (
            <tr key={i} style={{ borderTop:`1px solid ${C.bdr}`, backgroundColor:i%2===0?C.bg:C.bgS }}>
              <td style={{ padding:"9px 14px", fontFamily:"monospace", fontSize:12, color:C.t1, fontWeight:600 }}>{tok}</td>
              <td style={{ padding:"9px 14px", fontFamily:"monospace", fontSize:12, color:C.inf }}>{val}</td>
              <td style={{ padding:"9px 14px", fontSize:12, color:C.t2 }}>{note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function AnatomyRow({ items }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
      {items.map(a => (
        <div key={a.n} style={{ display:"flex", gap:10 }}>
          <span style={{ width:22, height:22, borderRadius:11, backgroundColor:C.accent, color:"#fff",
            fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{a.n}</span>
          <div>
            <div style={{ fontSize:13, fontWeight:600 }}>{a.name}</div>
            <div style={{ fontSize:12, color:C.t3, lineHeight:1.5 }}>{a.spec}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
function DoDont({ dos, donts }) {
  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
      {[{title:"✅ Do", items:dos, bg:C.sucBg, bdr:C.sucBdr, tx:C.sucTx},
        {title:"❌ Don't", items:donts, bg:C.errBg, bdr:C.errBdr, tx:C.errTx}].map(col => (
        <div key={col.title} style={{ backgroundColor:col.bg, border:`1px solid ${col.bdr}`, borderRadius:8, padding:16 }}>
          <div style={{ fontWeight:700, fontSize:13, color:col.tx, marginBottom:12 }}>{col.title}</div>
          {col.items.map((it,i) => (
            <div key={i} style={{ display:"flex", gap:8, marginBottom:8, fontSize:13, color:C.t1, lineHeight:1.5 }}>
              <span style={{ color:col.tx, flexShrink:0 }}>{col.title.startsWith("✅")?"·":"·"}</span>
              {it}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// SWITCH COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
function Switch({ checked=false, onChange, size="md", disabled=false, loading=false, label, labelPos="right", helperText }) {
  const sizes = {
    sm:{ track:{width:32,height:18}, thumb:{size:12}, thumbOn:12, fontSize:12 },
    md:{ track:{width:40,height:22}, thumb:{size:16}, thumbOn:16, fontSize:13 },
    lg:{ track:{width:48,height:26}, thumb:{size:20}, thumbOn:20, fontSize:14 },
  };
  const s = sizes[size];
  const isOn = checked && !loading;
  const trackBg = disabled ? C.bgM : loading ? C.bdrS : isOn ? C.black : C.bdrS;
  const thumbLeft = isOn ? s.track.width - s.thumb.size - 3 : 3;

  const el = (
    <div onClick={()=>!disabled && !loading && onChange?.(!checked)}
      role="switch" aria-checked={checked}
      style={{ position:"relative", width:s.track.width, height:s.track.height, borderRadius:9999,
        backgroundColor:trackBg, cursor:disabled||loading?"not-allowed":"pointer",
        transition:"background 180ms", flexShrink:0, outline:"none" }}>
      {/* thumb */}
      <div style={{ position:"absolute", top:"50%", left:thumbLeft, transform:"translateY(-50%)",
        width:s.thumb.size, height:s.thumb.size, borderRadius:"50%",
        backgroundColor: disabled?"#C8C8CF":"#fff",
        boxShadow:"0 1px 3px rgba(9,9,13,.22)", transition:"left 180ms cubic-bezier(.4,0,.2,1)" }}>
        {loading && (
          <div style={{ position:"absolute", inset:2, borderRadius:"50%",
            border:"2px solid #C8C8CF", borderTopColor:C.t2,
            animation:"spin 600ms linear infinite" }}/>
        )}
      </div>
    </div>
  );

  if (!label) return el;

  const labelEl = (
    <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
      <span style={{ fontSize:s.fontSize, fontWeight:500, color:disabled?C.t4:C.t1, lineHeight:1.3 }}>{label}</span>
      {helperText && <span style={{ fontSize:11, color:C.t3, lineHeight:1.4 }}>{helperText}</span>}
    </div>
  );

  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, cursor:disabled?"not-allowed":"pointer" }}
      onClick={()=>!disabled&&!loading&&onChange?.(!checked)}>
      {labelPos==="left" && labelEl}
      {el}
      {labelPos==="right" && labelEl}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// ALERT / BANNER COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
const alertConfig = {
  success:{ bg:C.sucBg, bdr:C.sucBdr, tx:C.sucTx, icon:"✓", iconBg:"#008856" },
  warning:{ bg:C.wrnBg, bdr:C.wrnBdr, tx:C.wrn,   icon:"!", iconBg:C.wrn },
  danger: { bg:C.errBg, bdr:C.errBdr, tx:C.err,   icon:"!", iconBg:C.err },
  info:   { bg:C.infBg, bdr:C.infBdr, tx:C.inf,   icon:"i", iconBg:C.inf },
};

function Alert({ variant="info", title, children, dismissible=false, onDismiss, action, actionLabel, inline=false }) {
  const cfg = alertConfig[variant];
  return (
    <div style={{ backgroundColor:cfg.bg, border:`1px solid ${cfg.bdr}`, borderRadius:inline?8:6,
      padding:inline?"14px 16px":"12px 16px", display:"flex", gap:12, alignItems:"flex-start" }}>
      {/* Icon */}
      <div style={{ width:20, height:20, borderRadius:"50%", backgroundColor:cfg.iconBg,
        color:"#fff", fontSize:11, fontWeight:700, display:"flex", alignItems:"center",
        justifyContent:"center", flexShrink:0, marginTop:1 }}>{cfg.icon}</div>
      {/* Body */}
      <div style={{ flex:1, minWidth:0 }}>
        {title && <div style={{ fontSize:13, fontWeight:700, color:C.t1, marginBottom:children?3:0 }}>{title}</div>}
        {children && <div style={{ fontSize:13, color:C.t2, lineHeight:1.55 }}>{children}</div>}
        {action && (
          <button onClick={action} style={{ marginTop:8, fontSize:12, fontWeight:600, color:cfg.tx,
            background:"none", border:"none", cursor:"pointer", padding:0, fontFamily:"Inter,sans-serif" }}>
            {actionLabel} →
          </button>
        )}
      </div>
      {/* Dismiss */}
      {dismissible && (
        <button onClick={onDismiss} style={{ background:"none", border:"none", cursor:"pointer",
          color:C.t3, fontSize:16, lineHeight:1, padding:"0 2px", flexShrink:0 }}>×</button>
      )}
    </div>
  );
}

// Page-level banner (full-width, no border-radius on sides)
function Banner({ variant="info", title, children, dismissible=false, onDismiss, action, actionLabel }) {
  const cfg = alertConfig[variant];
  return (
    <div style={{ backgroundColor:cfg.bg, borderBottom:`2px solid ${cfg.bdr}`,
      padding:"10px 24px", display:"flex", gap:12, alignItems:"center" }}>
      <div style={{ width:18, height:18, borderRadius:"50%", backgroundColor:cfg.iconBg,
        color:"#fff", fontSize:10, fontWeight:700, display:"flex", alignItems:"center",
        justifyContent:"center", flexShrink:0 }}>{cfg.icon}</div>
      <div style={{ flex:1, display:"flex", alignItems:"center", gap:16, flexWrap:"wrap" }}>
        {title && <span style={{ fontSize:13, fontWeight:700, color:C.t1 }}>{title}</span>}
        {children && <span style={{ fontSize:13, color:C.t2 }}>{children}</span>}
        {action && (
          <button onClick={action} style={{ fontSize:12, fontWeight:600, color:cfg.tx,
            background:"none", border:"none", cursor:"pointer", padding:0, fontFamily:"Inter,sans-serif", whiteSpace:"nowrap" }}>
            {actionLabel} →
          </button>
        )}
      </div>
      {dismissible && (
        <button onClick={onDismiss} style={{ background:"none", border:"none", cursor:"pointer",
          color:C.t3, fontSize:16, padding:"0 2px", flexShrink:0 }}>×</button>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// SEARCH BAR COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
const SUGGESTIONS = [
  { label:"TRX-20240115-001", category:"Transaction" },
  { label:"TRX-20240114-089", category:"Transaction" },
  { label:"Payment Link – Webinar Jan 2024", category:"Payment Link" },
  { label:"PT Maju Bersama", category:"Customer" },
  { label:"API Keys", category:"Settings" },
  { label:"Settlement Report – Jan 2024", category:"Report" },
  { label:"Webhook Configuration", category:"Settings" },
  { label:"QRIS Payment Method", category:"Developer" },
];

const RECENT = [
  { label:"TRX-20240110-042", category:"Transaction" },
  { label:"PT Sejahtera Mandiri", category:"Customer" },
  { label:"Payment Link – Flash Sale", category:"Payment Link" },
];

function SearchBar({ size="md", variant="default", placeholder="Search transactions, customers, settings…" }) {
  const [val, setVal] = useState("");
  const [open, setOpen] = useState(false);
  const [focused, setFocused] = useState(false);
  const ref = useRef(null);

  const filtered = val.length > 1 ? SUGGESTIONS.filter(s =>
    s.label.toLowerCase().includes(val.toLowerCase()) ||
    s.category.toLowerCase().includes(val.toLowerCase())
  ) : [];

  const showDropdown = focused && (val.length === 0 || filtered.length > 0);

  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setFocused(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const heights = { sm:32, md:38, lg:44 };
  const fontSizes = { sm:12, md:13, lg:14 };
  const h = heights[size];
  const fs = fontSizes[size];
  const isGlobal = variant === "global";

  const groupedSuggestions = filtered.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <div ref={ref} style={{ position:"relative", width:"100%" }}>
      {/* Input */}
      <div style={{ position:"relative", display:"flex", alignItems:"center" }}>
        {/* Search icon */}
        <div style={{ position:"absolute", left:10, color:focused?C.t1:C.t3, fontSize:14, pointerEvents:"none", lineHeight:1 }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M10 10L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <input
          value={val}
          onChange={e => setVal(e.target.value)}
          onFocus={() => setFocused(true)}
          placeholder={placeholder}
          style={{
            width:"100%", height:h, paddingLeft:34, paddingRight:val?34:12,
            fontSize:fs, fontFamily:"Inter,sans-serif", color:C.t1,
            border:`1px solid ${focused?C.black:C.bdr}`,
            borderRadius: showDropdown ? "6px 6px 0 0" : 6,
            outline:"none", backgroundColor:C.bg,
            boxShadow: focused ? `0 0 0 3px ${C.focusRing}` : "none",
            transition:"border-color 120ms, box-shadow 120ms",
          }}
        />
        {/* Shortcut hint or clear */}
        {!val && isGlobal && !focused && (
          <div style={{ position:"absolute", right:10, display:"flex", gap:3 }}>
            {["⌘","K"].map(k => (
              <span key={k} style={{ fontSize:10, fontWeight:600, padding:"1px 5px", border:`1px solid ${C.bdr}`,
                borderRadius:4, color:C.t3, backgroundColor:C.bgS }}>{k}</span>
            ))}
          </div>
        )}
        {val && (
          <button onClick={() => { setVal(""); }} style={{
            position:"absolute", right:10, background:"none", border:"none", cursor:"pointer",
            color:C.t3, fontSize:16, lineHeight:1, padding:2,
          }}>×</button>
        )}
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div style={{
          position:"absolute", top:"100%", left:0, right:0, zIndex:50,
          backgroundColor:C.bg, border:`1px solid ${C.black}`, borderTop:"none",
          borderRadius:"0 0 6px 6px", boxShadow:C.shMd, overflow:"hidden",
        }}>
          {/* Loading */}
          {val.length > 1 && filtered.length === 0 && (
            <div style={{ padding:"14px 16px", fontSize:13, color:C.t3 }}>No results for "{val}"</div>
          )}

          {/* Recent searches */}
          {val.length === 0 && (
            <>
              <div style={{ padding:"8px 14px 4px", fontSize:11, fontWeight:700, color:C.t3,
                letterSpacing:.6, textTransform:"uppercase" }}>Recent</div>
              {RECENT.map(r => (
                <SearchRow key={r.label} item={r} query="" onSelect={() => { setVal(r.label); setFocused(false); }}/>
              ))}
            </>
          )}

          {/* Grouped results */}
          {Object.entries(groupedSuggestions).map(([cat, items]) => (
            <div key={cat}>
              <div style={{ padding:"8px 14px 4px", fontSize:11, fontWeight:700, color:C.t3,
                letterSpacing:.6, textTransform:"uppercase" }}>{cat}</div>
              {items.map(item => (
                <SearchRow key={item.label} item={item} query={val}
                  onSelect={() => { setVal(item.label); setFocused(false); }}/>
              ))}
            </div>
          ))}

          {/* Footer */}
          <div style={{ padding:"8px 14px", borderTop:`1px solid ${C.bdr}`,
            fontSize:11, color:C.t3, display:"flex", gap:12 }}>
            <span><kbd style={{ fontSize:10, padding:"1px 4px", border:`1px solid ${C.bdr}`, borderRadius:3, backgroundColor:C.bgS }}>↑↓</kbd> navigate</span>
            <span><kbd style={{ fontSize:10, padding:"1px 4px", border:`1px solid ${C.bdr}`, borderRadius:3, backgroundColor:C.bgS }}>↵</kbd> select</span>
            <span><kbd style={{ fontSize:10, padding:"1px 4px", border:`1px solid ${C.bdr}`, borderRadius:3, backgroundColor:C.bgS }}>Esc</kbd> close</span>
          </div>
        </div>
      )}
    </div>
  );
}

function SearchRow({ item, query, onSelect }) {
  const hi = (text) => {
    if (!query) return text;
    const i = text.toLowerCase().indexOf(query.toLowerCase());
    if (i === -1) return text;
    return <>{text.slice(0,i)}<mark style={{ backgroundColor:"#F0F0F2", borderRadius:2, padding:"0 1px" }}>{text.slice(i,i+query.length)}</mark>{text.slice(i+query.length)}</>;
  };
  return (
    <div onClick={onSelect} style={{ padding:"8px 14px", display:"flex", alignItems:"center", gap:10,
      cursor:"pointer", transition:"background 80ms" }}
      onMouseEnter={e => e.currentTarget.style.backgroundColor=C.bgS}
      onMouseLeave={e => e.currentTarget.style.backgroundColor="transparent"}>
      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" style={{ flexShrink:0, color:C.t3 }}>
        <circle cx="5.5" cy="5.5" r="4" stroke="currentColor" strokeWidth="1.4"/>
        <path d="M9 9L12 12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
      </svg>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ fontSize:13, color:C.t1, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{hi(item.label)}</div>
      </div>
      <span style={{ fontSize:11, color:C.t3, backgroundColor:C.bgM, padding:"2px 6px", borderRadius:4, whiteSpace:"nowrap" }}>{item.category}</span>
    </div>
  );
}


// ══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [comp, setComp] = useState("Switch / Toggle");
  const [specTab, setSpecTab] = useState("Overview");

  // Switch playground state
  const [swChecked, setSwChecked] = useState(true);
  const [swSize, setSwSize] = useState("md");
  const [swDisabled, setSwDisabled] = useState(false);
  const [swLoading, setSwLoading] = useState(false);
  const [swLabelPos, setSwLabelPos] = useState("right");

  // Alert playground state
  const [alVariant, setAlVariant] = useState("info");
  const [alDismissible, setAlDismissible] = useState(true);
  const [alHasTitle, setAlHasTitle] = useState(true);
  const [alHasAction, setAlHasAction] = useState(true);
  const [alType, setAlType] = useState("inline");
  const [alVisible, setAlVisible] = useState(true);

  // Search playground state
  const [srSize, setSrSize] = useState("md");
  const [srVariant, setSrVariant] = useState("default");

  useEffect(() => { setSpecTab("Overview"); }, [comp]);

  return (
    <div style={{ fontFamily:"Inter,-apple-system,sans-serif", backgroundColor:C.bgS, minHeight:"100vh", color:C.t1, fontSize:14 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:${C.bdr};border-radius:4px}
        @keyframes spin{to{transform:rotate(360deg)}}
        input::placeholder{color:${C.t3}}
      `}</style>

      {/* HEADER */}
      <div style={{ backgroundColor:C.black, color:"#fff", padding:"20px 32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:34, height:34, backgroundColor:C.accent, borderRadius:7,
            display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13 }}>DK</div>
          <div>
            <div style={{ fontWeight:700, fontSize:17, letterSpacing:"-.3px" }}>DOKU Design System</div>
            <div style={{ fontSize:11, color:"#8E8E9A", marginTop:2 }}>Switch · Alert/Banner · Search Bar — Component Spec v0.1</div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
            {["P1","Components 22–24 / 31"].map(l => (
              <span key={l} style={{ fontSize:11, fontWeight:600, padding:"3px 8px", borderRadius:4,
                backgroundColor:l==="P1"?"#363640":"#1E1E26", color:"#fff" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* COMPONENT SELECTOR */}
      <div style={{ backgroundColor:C.bg, borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex", overflowX:"auto" }}>
        {COMP_TABS.map(t => (
          <button key={t} onClick={() => { setComp(t); }} style={{
            padding:"11px 20px", fontSize:14, fontWeight:600, border:"none", background:"none",
            cursor:"pointer", whiteSpace:"nowrap", fontFamily:"Inter,sans-serif",
            color:t===comp?C.t1:C.t3,
            borderBottom:t===comp?`2px solid ${C.accent}`:"2px solid transparent",
            marginBottom:-1,
          }}>{t}</button>
        ))}
      </div>

      {/* SPEC TABS */}
      <div style={{ backgroundColor:C.bg, borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex", gap:4 }}>
        {SPEC_TABS.map(t => (
          <button key={t} onClick={() => setSpecTab(t)} style={{
            padding:"9px 14px", fontSize:12, fontWeight:500, border:"none", background:"none",
            cursor:"pointer", fontFamily:"Inter,sans-serif",
            color:t===specTab?C.t1:C.t3,
            borderBottom:t===specTab?`2px solid ${C.black}`:"2px solid transparent",
            marginBottom:-1,
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding:"32px", maxWidth:1100 }}>

        {/* ══════════ SWITCH ══════════ */}
        {comp==="Switch / Toggle" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Switch / Toggle</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                Switches control binary on/off settings that take effect immediately without requiring a form submission. In DOKU Dashboard they appear in Settings (enable webhooks, 2FA, notifications), API key management (activate/deactivate), and feature toggles in developer tools.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"⚡", title:"Immediate effect", desc:"Unlike a checkbox, a switch applies its change instantly. No Save button needed. Show a loading state for async operations." },
                  { e:"🏷️", title:"Always labeled", desc:"A switch must always have an adjacent label. Icon-only switches are not permitted — users must know what they're toggling." },
                  { e:"⏳", title:"Loading state", desc:"When the toggle triggers an API call, enter loading state immediately. Re-enable the thumb once the server confirms the change." },
                ].map(c => (
                  <div key={c.title} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16 }}>
                    <div style={{ fontSize:20, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontWeight:600, fontSize:13, marginBottom:6 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </div>
                ))}
              </div>

              <Section title="All Sizes + States at a glance">
                <Card>
                  <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
                    {[["sm","Small — Settings rows, compact panels"],["md","Medium — Default for most use cases"],["lg","Large — Prominent feature toggles"]].map(([sz,desc]) => (
                      <div key={sz}>
                        <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:10 }}>{desc}</div>
                        <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"center" }}>
                          <Switch size={sz} checked={false} label="Off state" />
                          <Switch size={sz} checked={true} label="On state" />
                          <Switch size={sz} checked={false} disabled label="Disabled off" />
                          <Switch size={sz} checked={true} disabled label="Disabled on" />
                          <Switch size={sz} checked={true} loading label="Loading…" />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Size</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["sm","md","lg"].map(s => <Chip key={s} label={s.toUpperCase()} active={swSize===s} onClick={() => setSwSize(s)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Label position</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["left","right"].map(p => <Chip key={p} label={p} active={swLabelPos===p} onClick={() => setSwLabelPos(p)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Modifiers</div>
                  <div style={{ display:"flex", gap:6 }}>
                    <Chip label="Disabled" active={swDisabled} onClick={() => setSwDisabled(d => !d)}/>
                    <Chip label="Loading" active={swLoading} onClick={() => setSwLoading(l => !l)}/>
                  </div>
                </div>
              </div>
              <Card>
                <div style={{ display:"flex", flexDirection:"column", gap:20, maxWidth:400 }}>
                  <Switch size={swSize} checked={swChecked} onChange={setSwChecked}
                    disabled={swDisabled} loading={swLoading} labelPos={swLabelPos}
                    label="Enable webhook notifications"
                    helperText="Receive real-time POST requests on payment events" />
                  <div style={{ borderTop:`1px solid ${C.bdr}`, paddingTop:16 }}>
                    <Switch size={swSize} checked={!swChecked} onChange={v => setSwChecked(!v)}
                      disabled={swDisabled} loading={swLoading} labelPos={swLabelPos}
                      label="Two-factor authentication" />
                  </div>
                  <div style={{ borderTop:`1px solid ${C.bdr}`, paddingTop:16 }}>
                    <Switch size={swSize} checked={swChecked} onChange={setSwChecked}
                      disabled={true} labelPos={swLabelPos}
                      label="Auto-settlement (coming soon)"
                      helperText="Not available for your account type" />
                  </div>
                </div>
              </Card>
              <div style={{ marginTop:12, fontSize:12, color:C.t3 }}>
                State: <strong>{swChecked?"ON":"OFF"}</strong> · Size: <strong>{swSize}</strong> · {swDisabled?"Disabled":"Enabled"} · {swLoading?"Loading":"Ready"}
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                <Card style={{ flexShrink:0 }}>
                  <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
                    <Switch size="lg" checked={true} label="Enable feature" helperText="Helper text goes here" />
                    <Switch size="lg" checked={false} label="Disabled example" disabled />
                  </div>
                </Card>
                <div style={{ flex:1, minWidth:280 }}>
                  <AnatomyRow items={[
                    { n:"①", name:"Track", spec:"Pill-shaped container. ON: bg #09090D. OFF: bg #C8C8CF. Disabled: bg #F0F0F2. Sizes: SM 32×18px, MD 40×22px, LG 48×26px." },
                    { n:"②", name:"Thumb", spec:"White circle. Transitions left↔right with cubic-bezier(.4,0,.2,1) over 180ms. Disabled: #C8C8CF fill. Drop shadow: 0 1px 3px rgba(9,9,13,.22)." },
                    { n:"③", name:"Loading spinner", spec:"2px border ring inside thumb. Rotates 600ms linear infinite. Shown only in loading state. Thumb is non-interactive while loading." },
                    { n:"④", name:"Label", spec:"fontSize matches size: SM 12px, MD 13px, LG 14px. fontWeight 500. Disabled: color t4. Clickable — clicking label triggers toggle." },
                    { n:"⑤", name:"Helper text", spec:"Optional. fontSize 11px, color t3. Always below label. Max 1 line preferred. Describes the effect of the toggle." },
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants — Live</h2>
              <Section title="Settings page row — with helper text">
                <Card>
                  <div style={{ display:"flex", flexDirection:"column" }}>
                    {[
                      { label:"Email notifications", helper:"Receive payment confirmations and alerts", on:true },
                      { label:"Two-factor authentication", helper:"Adds an extra layer of login security", on:false },
                      { label:"API access", helper:"Allow apps to connect via the DOKU API", on:true },
                      { label:"Auto-settlement", helper:"Not available for your account type", on:false, disabled:true },
                    ].map((item,i) => (
                      <div key={item.label} style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
                        padding:"14px 0", borderBottom:i<3?`1px solid ${C.bdr}`:"none" }}>
                        <div>
                          <div style={{ fontSize:13, fontWeight:500, color:item.disabled?C.t4:C.t1 }}>{item.label}</div>
                          <div style={{ fontSize:12, color:C.t3, marginTop:2 }}>{item.helper}</div>
                        </div>
                        <Switch checked={item.on} disabled={item.disabled} />
                      </div>
                    ))}
                  </div>
                </Card>
              </Section>
              <Section title="Inline form field — label left">
                <Card style={{ maxWidth:360 }}>
                  <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                    <Switch checked={true} label="Active" labelPos="left" />
                    <Switch checked={false} label="Send copy to email" labelPos="left" />
                  </div>
                </Card>
              </Section>
              <Section title="Loading state — async API call">
                <Card style={{ maxWidth:360 }}>
                  <Switch checked={true} loading label="Enabling 2FA…" helperText="Please wait while we configure your account" />
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Switch</h2>
              <TokenTable rows={[
                ["switch.track.bg.on",       "#09090D",                     "ON track — primary black"],
                ["switch.track.bg.off",      "#C8C8CF",                     "OFF track — neutral-30"],
                ["switch.track.bg.disabled", "#F0F0F2",                     "Disabled track — bgM"],
                ["switch.track.bg.loading",  "#C8C8CF",                     "Loading track — same as off"],
                ["switch.track.radius",      "9999px",                      "Full pill"],
                ["switch.track.width.sm",    "32px",                        "Small size"],
                ["switch.track.width.md",    "40px",                        "Medium size (default)"],
                ["switch.track.width.lg",    "48px",                        "Large size"],
                ["switch.track.height.sm",   "18px",                        "Small"],
                ["switch.track.height.md",   "22px",                        "Medium"],
                ["switch.track.height.lg",   "26px",                        "Large"],
                ["switch.thumb.bg",          "#FFFFFF",                     "Active thumb fill"],
                ["switch.thumb.bg.disabled", "#C8C8CF",                     "Disabled thumb fill"],
                ["switch.thumb.shadow",      "0 1px 3px rgba(9,9,13,.22)", "Thumb elevation"],
                ["switch.thumb.size.sm",     "12px",                        ""],
                ["switch.thumb.size.md",     "16px",                        ""],
                ["switch.thumb.size.lg",     "20px",                        ""],
                ["switch.transition",        "180ms cubic-bezier(.4,0,.2,1)","Smooth slide"],
                ["switch.label.font-size.sm","12px",                        ""],
                ["switch.label.font-size.md","13px",                        ""],
                ["switch.label.font-size.lg","14px",                        ""],
                ["switch.label.gap",         "10px",                        "Gap between track and label"],
                ["switch.helper.font-size",  "11px",                        ""],
                ["switch.helper.color",      "#8E8E9A",                     "t3"],
                ["switch.spinner.duration",  "600ms",                       "Loading spin speed"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Switch</h2>
              <DoDont
                dos={[
                  "Use Switch for settings that take effect immediately — no Save button needed.",
                  "Always show a loading state (spinner in thumb) for async operations like API calls.",
                  "Always pair the switch with a visible text label. Never use a switch without a label.",
                  "Use helper text to explain the consequence of toggling (e.g. 'You will be logged out on all devices').",
                  "Group related switches in a Settings card with dividers between each row.",
                  "Allow clicking the label to toggle the switch — not just the track itself.",
                ]}
                donts={[
                  "Don't use Switch for choices that require a Save action — use Checkbox instead.",
                  "Don't use red/green color to indicate ON/OFF state — use black/grey only (DOKU system).",
                  "Don't put a Switch inside a form that has a Submit button — it creates conflicting mental models.",
                  "Don't use Switch for multi-value options (e.g., choosing between 3 plans) — use Radio or Select.",
                  "Don't disable a Switch without explaining why in the helper text or a tooltip.",
                  "Don't use Switch for destructive actions (e.g., delete account) — use a Confirm modal.",
                ]}
              />
            </div>
          )}
        </>)}


        {/* ══════════ ALERT / BANNER ══════════ */}
        {comp==="Alert / Banner" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Alert / Banner</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                Alerts communicate important contextual feedback within a page section. Banners communicate system-wide or page-level messages at the top of the viewport. Both are distinct from Toast (ephemeral) — Alerts and Banners persist until the user takes action or the condition resolves.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"📍", title:"Inline Alert", desc:"Appears within a form, card, or section. Contextual to that specific area. Has border-radius 8px. Used for field-level errors, form warnings, and section notices." },
                  { e:"📢", title:"Page Banner", desc:"Full-width, sits below the top navigation. No lateral border-radius. Used for account-level issues, system maintenance, or global announcements that affect the entire session." },
                  { e:"🗑️", title:"Dismissible", desc:"Both types can be dismissed with an × button. Non-critical info and warnings should be dismissible. Critical danger or system alerts may be non-dismissible." },
                  { e:"🔗", title:"With Action", desc:"Alerts and banners can include a text link CTA (e.g. 'Verify now →', 'View details →'). Action is always colored to match the variant's text color." },
                ].map(c => (
                  <div key={c.title} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16 }}>
                    <div style={{ fontSize:20, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontWeight:600, fontSize:13, marginBottom:6 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
              <Section title="All variants at a glance">
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  <Alert variant="success" title="Payment successful" dismissible>Your payment of IDR 1,500,000 has been processed. Settlement expected within 1 business day.</Alert>
                  <Alert variant="warning" title="Verification required" dismissible action={()=>{}} actionLabel="Verify now">Your business documents expire in 14 days. Unverified accounts will be suspended.</Alert>
                  <Alert variant="danger" title="API key compromised" dismissible={false}>Suspicious activity detected on key sk_live_***abc. Rotate your API key immediately.</Alert>
                  <Alert variant="info" dismissible>DOKU will undergo scheduled maintenance on 30 Jan 2025, 02:00–04:00 WIB.</Alert>
                </div>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Variant</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["success","warning","danger","info"].map(v => <Chip key={v} label={v} active={alVariant===v} onClick={() => setAlVariant(v)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Type</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["inline","banner"].map(t => <Chip key={t} label={t} active={alType===t} onClick={() => { setAlType(t); setAlVisible(true); }}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Options</div>
                  <div style={{ display:"flex", gap:6 }}>
                    <Chip label="Title" active={alHasTitle} onClick={() => setAlHasTitle(v => !v)}/>
                    <Chip label="Action" active={alHasAction} onClick={() => setAlHasAction(v => !v)}/>
                    <Chip label="Dismissible" active={alDismissible} onClick={() => setAlDismissible(v => !v)}/>
                  </div>
                </div>
              </div>

              {!alVisible && (
                <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:16 }}>
                  <span style={{ fontSize:13, color:C.t3 }}>Alert dismissed.</span>
                  <button onClick={() => setAlVisible(true)} style={{ fontSize:12, fontWeight:600, color:C.inf,
                    background:"none", border:"none", cursor:"pointer", padding:0, fontFamily:"Inter,sans-serif" }}>Show again</button>
                </div>
              )}

              {alVisible && alType==="inline" && (
                <Alert
                  variant={alVariant}
                  title={alHasTitle ? {success:"Payment verified",warning:"Action required",danger:"Critical issue detected",info:"Heads up"}[alVariant] : undefined}
                  dismissible={alDismissible}
                  onDismiss={() => setAlVisible(false)}
                  action={alHasAction ? () => {} : undefined}
                  actionLabel={{success:"View receipt",warning:"Resolve now",danger:"Rotate key",info:"Learn more"}[alVariant]}
                  inline
                >
                  {{ success:"Your KYC documents have been verified. Full withdrawal limits are now active.",
                     warning:"Your settlement account expires in 7 days. Update your bank details to avoid delays.",
                     danger:"Your live API key was used from an unrecognized IP. Revoke and regenerate immediately.",
                     info:"A new DOKU Disbursement API (v3) is available. Migration deadline: 31 March 2025.",
                  }[alVariant]}
                </Alert>
              )}

              {alVisible && alType==="banner" && (
                <div style={{ border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden" }}>
                  <Banner
                    variant={alVariant}
                    title={alHasTitle ? {success:"All systems operational",warning:"Scheduled maintenance",danger:"Service disruption",info:"New feature available"}[alVariant] : undefined}
                    dismissible={alDismissible}
                    onDismiss={() => setAlVisible(false)}
                    action={alHasAction ? () => {} : undefined}
                    actionLabel={{success:"View status",warning:"View schedule",danger:"View incidents",info:"Learn more"}[alVariant]}
                  >
                    {{ success:"Payment processing, settlement, and all APIs are operating normally.",
                       warning:"DOKU will undergo maintenance on 30 Jan 2025, 02:00–04:00 WIB. Transactions may be delayed.",
                       danger:"Payment processing is experiencing elevated error rates. Our team is actively investigating.",
                       info:"DOKU Dashboard now supports dark mode. Enable it in Settings → Appearance.",
                    }[alVariant]}
                  </Banner>
                  <div style={{ padding:20, backgroundColor:C.bgS, fontSize:13, color:C.t3, textAlign:"center" }}>
                    ↑ Page banner sits directly below the navigation bar (full-width, no side radius)
                  </div>
                </div>
              )}
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                <div style={{ flex:1, minWidth:300 }}>
                  <Alert variant="warning" title="Account verification required" dismissible onDismiss={() => {}} action={() => {}} actionLabel="Verify now" inline>
                    Upload your business license to unlock full transaction limits.
                  </Alert>
                </div>
                <div style={{ flex:1, minWidth:280 }}>
                  <AnatomyRow items={[
                    { n:"①", name:"Status icon", spec:"20×20px circle. Color matches variant. Icon: ✓ success, ! warning/danger, i info. Always present — never hidden." },
                    { n:"②", name:"Title (optional)", spec:"fontSize 13px, fontWeight 700, color t1. Use for alerts that need a scannable header. Omit for single-line contextual messages." },
                    { n:"③", name:"Body text", spec:"fontSize 13px, color t2, lineHeight 1.55. Describes the situation and what the user should do. Max 2–3 lines." },
                    { n:"④", name:"Action link (optional)", desc:"fontSize 12px, fontWeight 600. Color matches variant text token. Format: 'Label →'. Never a button — always a text link." },
                    { n:"⑤", name:"Dismiss button (×)", spec:"16px ×. Only shown when dismissible=true. Non-critical alerts should always be dismissible." },
                    { n:"⑥", name:"Container", spec:"Inline: border 1px, border-radius 8px, bg matches variant. Banner: border-bottom 2px, no border-radius, full-width." },
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants — Live</h2>
              <Section title="Inline alerts — all semantic variants">
                <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                  <Alert variant="success" title="Settlement completed" dismissible>IDR 24,500,000 has been transferred to your registered bank account (BCA ****1234).</Alert>
                  <Alert variant="warning" title="NPWP missing" action={() => {}} actionLabel="Add NPWP">Transactions above IDR 5,000,000 require a valid NPWP. Add yours to continue.</Alert>
                  <Alert variant="danger" title="Payment link expired">This payment link expired on 15 Jan 2025. Create a new link to accept payments.</Alert>
                  <Alert variant="info">Your account has been upgraded to Premium. New limits apply starting today.</Alert>
                </div>
              </Section>
              <Section title="Page banners — system-wide messages">
                <div style={{ border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden" }}>
                  <Banner variant="warning" title="Scheduled maintenance" action={() => {}} actionLabel="View details" dismissible>30 Jan 2025, 02:00–04:00 WIB — payment processing may be temporarily unavailable.</Banner>
                  <Banner variant="info" title="New: Batch Disbursement" action={() => {}} actionLabel="Try it now">Send payments to up to 10,000 recipients in a single API call.</Banner>
                </div>
              </Section>
              <Section title="Minimal — no title, no action">
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  <Alert variant="success">Your changes have been saved.</Alert>
                  <Alert variant="info" dismissible>Read-only mode: you're viewing another merchant's account.</Alert>
                </div>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Alert / Banner</h2>
              <TokenTable rows={[
                ["alert.success.bg",       "#F0FBF6", "sucBg"],
                ["alert.success.border",   "#4AB98A", "sucBdr"],
                ["alert.success.text",     "#005535", "sucTx"],
                ["alert.success.icon-bg",  "#008856", "suc"],
                ["alert.warning.bg",       "#FFFBF0", "wrnBg"],
                ["alert.warning.border",   "#FFD24A", "wrnBdr"],
                ["alert.warning.text",     "#734A00", "wrnTx"],
                ["alert.warning.icon-bg",  "#B45309", "wrn"],
                ["alert.danger.bg",        "#FFF0F0", "errBg"],
                ["alert.danger.border",    "#F76B68", "errBdr"],
                ["alert.danger.text",      "#A0170F", "errTx"],
                ["alert.danger.icon-bg",   "#B91C1C", "err"],
                ["alert.info.bg",          "#F0F6FF", "infBg"],
                ["alert.info.border",      "#6AABFD", "infBdr"],
                ["alert.info.text",        "#07469E", "infTx"],
                ["alert.info.icon-bg",     "#1D4ED8", "inf"],
                ["alert.icon.size",        "20px",    "Status icon circle"],
                ["alert.icon.font-size",   "11px",    "Icon character size"],
                ["alert.padding.x",        "16px",    ""],
                ["alert.padding.y",        "14px",    "Inline variant"],
                ["alert.radius",           "8px",     "Inline — radius-lg"],
                ["alert.title.font-size",  "13px",    "fontWeight 700"],
                ["alert.body.font-size",   "13px",    "color t2, lineHeight 1.55"],
                ["alert.action.font-size", "12px",    "fontWeight 600, text link"],
                ["banner.border-bottom",   "2px",     "Stronger visual weight"],
                ["banner.padding.x",       "24px",    "Full-width breathing room"],
                ["banner.padding.y",       "10px",    "Compact — always 1 line"],
                ["banner.radius",          "0px",     "No radius — flush to nav"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Alert / Banner</h2>
              <DoDont
                dos={[
                  "Use Alert for contextual, in-page feedback. Use Banner for global, session-wide messages.",
                  "Always include an icon — it provides fast visual scanning without reading the text.",
                  "Make non-critical alerts (info, warning) dismissible. Let users clear them once acknowledged.",
                  "Use action links sparingly — one clear next step is enough. Don't add 2+ actions.",
                  "Keep body text to 2–3 lines maximum. Long content belongs in a modal or a dedicated page.",
                  "Use Danger only for actual errors or critical security issues — not for general warnings.",
                ]}
                donts={[
                  "Don't use Alert as a Toast substitute — Alerts persist. Toasts are ephemeral (auto-dismiss).",
                  "Don't use brand red #E1251B for danger alerts — use the semantic dark crimson #B91C1C.",
                  "Don't stack more than 2 alerts on a single page — it creates visual noise and alarm fatigue.",
                  "Don't put interactive form inputs inside an alert — it's a message, not a form container.",
                  "Don't use Banner for section-level messages — Banner is for the entire page/session only.",
                  "Don't make a Danger alert dismissible if the user must act on it first (e.g. compromised key).",
                ]}
              />
            </div>
          )}
        </>)}


        {/* ══════════ SEARCH BAR ══════════ */}
        {comp==="Search Bar" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Search Bar</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                The Search Bar provides fast access to transactions, customers, payment links, and settings across DOKU Dashboard. It appears in two contexts: a <strong>global search</strong> in the top navigation (⌘K shortcut), and <strong>inline table search</strong> within data tables for filtering rows.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"🌐", title:"Global search", desc:"Lives in the top nav. Triggered by ⌘K or clicking the bar. Opens a full dropdown with categorized results: Transactions, Customers, Settings, Reports." },
                  { e:"📋", title:"Table inline search", desc:"Embedded in a table toolbar. Filters visible rows in real-time. Compact, no dropdown. Works alongside filter chips and date pickers." },
                  { e:"⌨️", title:"Keyboard-first", desc:"Full keyboard navigation: ↑↓ to move between results, ↵ to select, Esc to close. Shortcut hint (⌘K) shows in the unfocused global bar." },
                ].map(c => (
                  <div key={c.title} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16 }}>
                    <div style={{ fontSize:20, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontWeight:600, fontSize:13, marginBottom:6 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
              <Section title="Live preview — click to focus, type to search">
                <Card>
                  <div style={{ maxWidth:520 }}>
                    <SearchBar variant="global" />
                  </div>
                  <div style={{ marginTop:10, fontSize:12, color:C.t3 }}>↑ Try typing "TRX", "Payment", "API" — or click to see recent searches</div>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Size</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["sm","md","lg"].map(s => <Chip key={s} label={s.toUpperCase()} active={srSize===s} onClick={() => setSrSize(s)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Variant</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {[["default","Table inline"],["global","Global nav"]].map(([v,l]) => (
                      <Chip key={v} label={l} active={srVariant===v} onClick={() => setSrVariant(v)}/>
                    ))}
                  </div>
                </div>
              </div>
              <Card>
                <SearchBar size={srSize} variant={srVariant}
                  placeholder={srVariant==="global" ? "Search transactions, customers, settings…" : "Search…"}/>
              </Card>
              <div style={{ marginTop:12, fontSize:12, color:C.t3 }}>
                Size: <strong>{srSize}</strong> · Variant: <strong>{srVariant}</strong> · {srVariant==="global"?"⌘K shortcut shown when unfocused":"No shortcut hint in table context"}
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                <div style={{ flex:1, minWidth:320 }}>
                  <SearchBar variant="global" />
                </div>
                <div style={{ flex:1, minWidth:280 }}>
                  <AnatomyRow items={[
                    { n:"①", name:"Search icon", spec:"14×14px SVG. Left-aligned at 10px. Color: t3 when idle, t1 when focused. Non-interactive, pointer-events none." },
                    { n:"②", name:"Input field", spec:"Height: SM 32px, MD 38px, LG 44px. paddingLeft 34px (icon offset). border 1px bdr. Focus: border #09090D + 3px focus ring rgba(9,9,13,.12)." },
                    { n:"③", name:"Shortcut hint (global only)", desc:"⌘ K key badges. Shown only when unfocused and empty. Disappears on focus. fontSize 10px, bg bgS." },
                    { n:"④", name:"Clear button (×)", spec:"Appears when value is non-empty. 16px ×. Clears input and keeps focus. Right-aligned at 10px." },
                    { n:"⑤", name:"Dropdown container", spec:"position: absolute, top: 100%, z-index 50. border 1px #09090D (matches focused input). border-top: none. borderRadius 0 0 6px 6px. boxShadow shMd." },
                    { n:"⑥", name:"Category header", spec:"11px, fontWeight 700, color t3, uppercase, letterSpacing .6. padding 8px 14px 4px. Not interactive." },
                    { n:"⑦", name:"Result row", spec:"padding 8px 14px. Hover: bgS. Matched text: highlighted with bgM background. Category pill: 11px, bgM, right-aligned." },
                    { n:"⑧", name:"Keyboard footer", spec:"Border-top bdr. Shows ↑↓ ↵ Esc hints. fontSize 11px, color t3. Always visible when dropdown is open." },
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants — Live</h2>
              <Section title="Global search — in navigation context" desc="Full-width dropdown with categories, recent searches, and keyboard hints. Type to filter.">
                <div style={{ backgroundColor:C.near, padding:"12px 24px", borderRadius:8 }}>
                  <div style={{ maxWidth:480 }}>
                    <SearchBar variant="global" size="md"/>
                  </div>
                </div>
              </Section>
              <Section title="Table inline search — compact, filters in place" desc="No dropdown. Real-time row filtering. Smaller height, lives in table toolbar.">
                <Card style={{ padding:0, overflow:"hidden" }}>
                  <div style={{ padding:"10px 16px", borderBottom:`1px solid ${C.bdr}`, display:"flex", gap:8, alignItems:"center", backgroundColor:C.bg }}>
                    <span style={{ fontSize:13, fontWeight:600 }}>Transactions</span>
                    <span style={{ fontSize:12, color:C.t3, backgroundColor:C.bgM, padding:"2px 8px", borderRadius:4 }}>1,248</span>
                    <div style={{ flex:1, maxWidth:280, marginLeft:"auto" }}>
                      <SearchBar size="sm" placeholder="Search by ID, amount, merchant…"/>
                    </div>
                  </div>
                  <div style={{ padding:"12px 16px", fontSize:12, color:C.t3 }}>Table rows here…</div>
                </Card>
              </Section>
              <Section title="Size variants">
                <Card>
                  <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                    {[["sm","SM — 32px, table toolbars, compact panels"],["md","MD — 38px, default global / nav"],["lg","LG — 44px, prominent hero search"]].map(([s,label]) => (
                      <div key={s}>
                        <div style={{ fontSize:11, color:C.t3, marginBottom:6 }}>{label}</div>
                        <SearchBar size={s} variant={s==="lg"?"global":"default"}/>
                      </div>
                    ))}
                  </div>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Search Bar</h2>
              <TokenTable rows={[
                ["search.height.sm",           "32px",                      "Table toolbar size"],
                ["search.height.md",           "38px",                      "Default / nav size"],
                ["search.height.lg",           "44px",                      "Hero / prominent size"],
                ["search.padding.left",        "34px",                      "Icon offset"],
                ["search.padding.right",       "12px",                      "Default right pad"],
                ["search.padding.right.clear", "34px",                      "When clear (×) visible"],
                ["search.icon.size",           "14px",                      "Search SVG icon"],
                ["search.icon.color.idle",     "#8E8E9A",                   "t3"],
                ["search.icon.color.focus",    "#09090D",                   "t1"],
                ["search.border.idle",         "1px solid #E2E2E6",         "bdr"],
                ["search.border.focus",        "1px solid #09090D",         "Active"],
                ["search.focus-ring",          "0 0 0 3px rgba(9,9,13,.12)","Matches Input focus"],
                ["search.radius",              "6px",                       "radius-md"],
                ["search.radius.open",         "6px 6px 0 0",               "When dropdown is open"],
                ["search.shortcut.font-size",  "10px",                      "⌘K badge text"],
                ["search.shortcut.bg",         "#F7F7F8",                   "bgS"],
                ["search.dropdown.z-index",    "50",                        "Above table, below modal"],
                ["search.dropdown.shadow",     "0 4px 12px rgba(9,9,13,.10)","shMd"],
                ["search.result.padding.x",    "14px",                      ""],
                ["search.result.padding.y",    "8px",                       ""],
                ["search.result.hover.bg",     "#F7F7F8",                   "bgS"],
                ["search.highlight.bg",        "#F0F0F2",                   "bgM — matched text"],
                ["search.category.font-size",  "11px",                      "Uppercase header"],
                ["search.footer.font-size",    "11px",                      "Keyboard hint text"],
                ["search.font-size.sm",        "12px",                      ""],
                ["search.font-size.md",        "13px",                      ""],
                ["search.font-size.lg",        "14px",                      ""],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Search Bar</h2>
              <DoDont
                dos={[
                  "Show recent searches when the dropdown opens with an empty input — helps users repeat common lookups.",
                  "Group results by category (Transaction, Customer, Settings) with uppercase headers for fast scanning.",
                  "Highlight the matched query text in results using a subtle background — not color or bold.",
                  "Always show a keyboard hint footer (↑↓ ↵ Esc) in the global search dropdown.",
                  "Show a 'No results' state with the query echoed back: 'No results for \"abc123\"'.",
                  "For table search, filter in real-time as the user types (debounce 200ms to avoid excessive queries).",
                ]}
                donts={[
                  "Don't show more than 10 results per category — truncate and add 'View all X results →'.",
                  "Don't use the global Search Bar as a form input — it's for navigation, not data entry.",
                  "Don't remove the search icon when focused — it helps users understand the field's purpose.",
                  "Don't use a full-page overlay for search results — a dropdown is sufficient for DOKU's use case.",
                  "Don't show error states in the search bar — if search fails, show 'Something went wrong. Try again.' in the results dropdown.",
                  "Don't place inline table search on the left side — it should always be on the right of the toolbar, after filter chips.",
                ]}
              />
            </div>
          )}
        </>)}

      </div>
    </div>
  );
}
