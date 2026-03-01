import { useState, useRef, useEffect } from "react";

const C = {
  black:"#09090D", near:"#1E1E26",
  t1:"#09090D", t2:"#52525E", t3:"#8E8E9A", t4:"#C8C8CF",
  bg:"#FFFFFF", bgS:"#F7F7F8", bgM:"#F0F0F2",
  bdr:"#E2E2E6", bdrS:"#C8C8CF",
  accent:"#E1251B",
  focusRing:"rgba(9,9,13,.12)",
  sucBg:"#F0FBF6", sucTx:"#005535", sucBdr:"#4AB98A", suc:"#008856",
  wrnBg:"#FFFBF0", wrnTx:"#734A00", wrnBdr:"#FFD24A",
  errBg:"#FFF0F0", errTx:"#A0170F", errBdr:"#F76B68", err:"#B91C1C",
  infBg:"#F0F6FF", infTx:"#07469E", infBdr:"#6AABFD", inf:"#1D4ED8",
  sh:"0 1px 3px rgba(9,9,13,.08)",
  shMd:"0 4px 12px rgba(9,9,13,.10)",
  shLg:"0 8px 32px rgba(9,9,13,.18)",
};

const COMP_TABS = ["Stepper / Wizard","Command Palette","Data Filter Bar"];
const SPEC_TABS = ["Overview","Playground","Anatomy","Variants","Tokens","Do / Don't"];

// ─── SHARED ────────────────────────────────────────────────────────────────────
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
            {["Token","Value","Notes"].map(h=>(
              <th key={h} style={{ padding:"8px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([t,v,n],i)=>(
            <tr key={i} style={{ borderTop:`1px solid ${C.bdr}`, backgroundColor:i%2===0?C.bg:C.bgS }}>
              <td style={{ padding:"9px 14px", fontFamily:"monospace", fontSize:12, fontWeight:600 }}>{t}</td>
              <td style={{ padding:"9px 14px", fontFamily:"monospace", fontSize:12, color:C.inf }}>{v}</td>
              <td style={{ padding:"9px 14px", fontSize:12, color:C.t2 }}>{n}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function AnatomyList({ items }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
      {items.map(a=>(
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
      {[{title:"✅ Do",items:dos,bg:C.sucBg,bdr:C.sucBdr,tx:C.sucTx},
        {title:"❌ Don't",items:donts,bg:C.errBg,bdr:C.errBdr,tx:C.errTx}].map(col=>(
        <div key={col.title} style={{ backgroundColor:col.bg, border:`1px solid ${col.bdr}`, borderRadius:8, padding:16 }}>
          <div style={{ fontWeight:700, fontSize:13, color:col.tx, marginBottom:12 }}>{col.title}</div>
          {col.items.map((it,i)=>(
            <div key={i} style={{ display:"flex", gap:8, marginBottom:8, fontSize:13, color:C.t1, lineHeight:1.5 }}>
              <span style={{ color:col.tx, flexShrink:0 }}>·</span>{it}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// STEPPER COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
function Stepper({ steps, current, onStep, orientation="horizontal", showLabels=true, showDesc=false }) {
  return orientation === "horizontal"
    ? <HorizStepper steps={steps} current={current} onStep={onStep} showLabels={showLabels}/>
    : <VertStepper steps={steps} current={current} onStep={onStep} showDesc={showDesc}/>;
}

function HorizStepper({ steps, current, onStep, showLabels }) {
  return (
    <div style={{ display:"flex", alignItems:"flex-start", gap:0, width:"100%" }}>
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        const future = i > current;
        return (
          <div key={i} style={{ display:"flex", alignItems:"flex-start", flex: i < steps.length-1 ? 1 : 0 }}>
            {/* Step + label column */}
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8, flexShrink:0 }}>
              {/* Circle */}
              <div onClick={()=>done && onStep?.(i)} style={{
                width:28, height:28, borderRadius:"50%", flexShrink:0,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:12, fontWeight:700, transition:"all 200ms",
                cursor: done ? "pointer" : "default",
                backgroundColor: done ? C.black : active ? C.black : "transparent",
                border: `2px solid ${done||active ? C.black : C.bdr}`,
                color: done||active ? "#fff" : C.t4,
              }}>
                {done ? "✓" : i+1}
              </div>
              {/* Label */}
              {showLabels && (
                <div style={{ textAlign:"center", maxWidth:72 }}>
                  <div style={{ fontSize:11, fontWeight: active?700:500, color: active?C.t1:done?C.t2:C.t3, lineHeight:1.3 }}>{s.label}</div>
                </div>
              )}
            </div>
            {/* Connector */}
            {i < steps.length-1 && (
              <div style={{ flex:1, height:2, marginTop:13, marginLeft:4, marginRight:4,
                backgroundColor: done ? C.black : C.bdr, transition:"background 300ms" }}/>
            )}
          </div>
        );
      })}
    </div>
  );
}

function VertStepper({ steps, current, onStep, showDesc }) {
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        const last = i === steps.length - 1;
        return (
          <div key={i} style={{ display:"flex", gap:16, alignItems:"flex-start" }}>
            {/* Left: circle + line */}
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center", flexShrink:0 }}>
              <div onClick={()=>done && onStep?.(i)} style={{
                width:28, height:28, borderRadius:"50%",
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:12, fontWeight:700, transition:"all 200ms",
                cursor: done ? "pointer" : "default",
                backgroundColor: done ? C.black : active ? C.black : "transparent",
                border: `2px solid ${done||active ? C.black : C.bdr}`,
                color: done||active ? "#fff" : C.t4,
              }}>
                {done ? "✓" : i+1}
              </div>
              {!last && <div style={{ width:2, flex:1, minHeight:32, backgroundColor: done?C.black:C.bdr, margin:"4px 0", transition:"background 300ms" }}/>}
            </div>
            {/* Right: content */}
            <div style={{ paddingBottom: last?0:20, paddingTop:2, flex:1 }}>
              <div style={{ fontSize:13, fontWeight:active?700:500, color:active?C.t1:done?C.t2:C.t3, marginBottom: showDesc&&s.desc?4:0 }}>{s.label}</div>
              {showDesc && s.desc && (active||done) && (
                <div style={{ fontSize:12, color:C.t3, lineHeight:1.5 }}>{s.desc}</div>
              )}
              {active && s.content && (
                <div style={{ marginTop:12 }}>{s.content}</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// COMMAND PALETTE
// ══════════════════════════════════════════════════════════════════════════════
const CMD_ITEMS = [
  { id:"txn",    category:"Navigate",  label:"Transactions",         desc:"View all transactions",         icon:"⚡", shortcut:"G T" },
  { id:"settle", category:"Navigate",  label:"Settlements",          desc:"View settlement reports",       icon:"🏦", shortcut:"G S" },
  { id:"links",  category:"Navigate",  label:"Payment Links",        desc:"Manage payment links",          icon:"🔗", shortcut:"G L" },
  { id:"api",    category:"Navigate",  label:"API Keys",             desc:"Manage API keys",               icon:"🔑", shortcut:"G A" },
  { id:"devs",   category:"Navigate",  label:"Developer Portal",     desc:"Webhooks, logs, sandbox",       icon:"⚙️" },
  { id:"clink",  category:"Create",    label:"New Payment Link",     desc:"Create a shareable payment URL",icon:"➕" },
  { id:"disbur", category:"Create",    label:"New Disbursement",     desc:"Send funds to recipients",      icon:"📤" },
  { id:"apikey", category:"Create",    label:"Generate API Key",     desc:"Create a new API credential",   icon:"🗝️" },
  { id:"export", category:"Action",    label:"Export Transactions",  desc:"Download as CSV or XLSX",       icon:"⬇️" },
  { id:"refund", category:"Action",    label:"Request Refund",       desc:"Initiate a transaction refund", icon:"↩️" },
  { id:"docs",   category:"Help",      label:"Documentation",        desc:"API reference & guides",        icon:"📖" },
  { id:"status", category:"Help",      label:"System Status",        desc:"Check DOKU service uptime",     icon:"🟢" },
  { id:"support",category:"Help",      label:"Contact Support",      desc:"Open a support ticket",         icon:"💬" },
];

function CommandPalette({ open, onClose }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const filtered = q.trim()
    ? CMD_ITEMS.filter(it =>
        it.label.toLowerCase().includes(q.toLowerCase()) ||
        it.desc.toLowerCase().includes(q.toLowerCase()) ||
        it.category.toLowerCase().includes(q.toLowerCase())
      )
    : CMD_ITEMS;

  const grouped = filtered.reduce((acc, it) => {
    if (!acc[it.category]) acc[it.category] = [];
    acc[it.category].push(it);
    return acc;
  }, {});

  const flat = Object.values(grouped).flat();

  useEffect(() => { if (open) { setQ(""); setActive(0); setTimeout(()=>inputRef.current?.focus(), 50); } }, [open]);

  useEffect(() => { setActive(0); }, [q]);

  useEffect(() => {
    if (!open) return;
    const h = e => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") { e.preventDefault(); setActive(a => Math.min(a+1, flat.length-1)); }
      if (e.key === "ArrowUp")   { e.preventDefault(); setActive(a => Math.max(a-1, 0)); }
      if (e.key === "Enter") { onClose(); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, flat.length]);

  // Highlight match
  const hi = (text) => {
    if (!q.trim()) return text;
    const i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i === -1) return text;
    return <>{text.slice(0,i)}<mark style={{ backgroundColor:C.bgM, borderRadius:2, padding:"0 1px", fontWeight:700 }}>{text.slice(i,i+q.length)}</mark>{text.slice(i+q.length)}</>;
  };

  if (!open) return null;

  let flatIdx = 0;
  return (
    <div style={{ position:"fixed", inset:0, zIndex:300, display:"flex", alignItems:"flex-start", justifyContent:"center", paddingTop:80 }}>
      {/* Backdrop */}
      <div onClick={onClose} style={{ position:"absolute", inset:0, backgroundColor:"rgba(9,9,13,.5)", animation:"fadeIn 150ms ease-out" }}/>
      {/* Panel */}
      <div style={{ position:"relative", width:560, maxWidth:"90vw", backgroundColor:C.bg,
        borderRadius:10, border:`1px solid ${C.bdr}`, boxShadow:C.shLg,
        animation:"cmdIn 150ms ease-out", overflow:"hidden", display:"flex", flexDirection:"column", maxHeight:"70vh" }}>
        {/* Search input */}
        <div style={{ display:"flex", alignItems:"center", gap:10, padding:"14px 16px", borderBottom:`1px solid ${C.bdr}` }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink:0, color:C.t3 }}>
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input ref={inputRef} value={q} onChange={e=>setQ(e.target.value)}
            placeholder="Search commands, pages, actions…"
            style={{ flex:1, fontSize:15, fontFamily:"Inter,sans-serif", border:"none", outline:"none",
              color:C.t1, backgroundColor:"transparent" }}/>
          {q && <button onClick={()=>setQ("")} style={{ background:"none", border:"none", cursor:"pointer", color:C.t3, fontSize:16, lineHeight:1, padding:2 }}>×</button>}
          <kbd style={{ fontSize:11, padding:"2px 6px", border:`1px solid ${C.bdr}`, borderRadius:4,
            backgroundColor:C.bgS, color:C.t3, flexShrink:0 }}>Esc</kbd>
        </div>

        {/* Results */}
        <div ref={listRef} style={{ overflowY:"auto", flex:1 }}>
          {flat.length === 0 && (
            <div style={{ padding:"28px 16px", textAlign:"center", color:C.t3, fontSize:13 }}>
              No results for "<strong>{q}</strong>"
            </div>
          )}
          {Object.entries(grouped).map(([cat, items]) => (
            <div key={cat}>
              <div style={{ padding:"10px 16px 4px", fontSize:10, fontWeight:700, color:C.t3,
                letterSpacing:.8, textTransform:"uppercase" }}>{cat}</div>
              {items.map(it => {
                const idx = flatIdx++;
                const isActive = idx === active;
                return (
                  <div key={it.id}
                    onClick={onClose}
                    onMouseEnter={()=>setActive(idx)}
                    style={{ display:"flex", alignItems:"center", gap:12, padding:"9px 14px", margin:"2px 6px",
                      borderRadius:6, cursor:"pointer",
                      backgroundColor: isActive ? C.bgM : "transparent",
                      transition:"background 60ms" }}>
                    <span style={{ width:32, height:32, borderRadius:7, backgroundColor:C.bgS,
                      display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, flexShrink:0 }}>{it.icon}</span>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:13, fontWeight:500, color:C.t1 }}>{hi(it.label)}</div>
                      <div style={{ fontSize:11, color:C.t3 }}>{hi(it.desc)}</div>
                    </div>
                    {it.shortcut && (
                      <div style={{ display:"flex", gap:3, flexShrink:0 }}>
                        {it.shortcut.split(" ").map(k=>(
                          <kbd key={k} style={{ fontSize:10, padding:"2px 5px", border:`1px solid ${C.bdr}`,
                            borderRadius:4, backgroundColor:C.bgS, color:C.t3 }}>{k}</kbd>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ padding:"8px 16px", borderTop:`1px solid ${C.bdr}`, display:"flex", gap:14, backgroundColor:C.bgS }}>
          {[["↑↓","navigate"],["↵","select"],["Esc","close"]].map(([k,l])=>(
            <span key={k} style={{ display:"flex", alignItems:"center", gap:5, fontSize:11, color:C.t3 }}>
              <kbd style={{ fontSize:10, padding:"1px 5px", border:`1px solid ${C.bdr}`, borderRadius:3, backgroundColor:C.bg }}>{k}</kbd>
              {l}
            </span>
          ))}
          <span style={{ marginLeft:"auto", fontSize:11, color:C.t4 }}>{flat.length} result{flat.length!==1?"s":""}</span>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// DATA FILTER BAR
// ══════════════════════════════════════════════════════════════════════════════
const STATUS_OPTS = ["Success","Pending","Failed","Refunded","Expired"];
const METHOD_OPTS = ["QRIS","VA BCA","VA Mandiri","Credit Card","GoPay","OVO","ShopeePay"];
const DATE_OPTS   = [
  { id:"today", label:"Today" },
  { id:"7d",    label:"Last 7 days" },
  { id:"30d",   label:"Last 30 days" },
  { id:"month", label:"This month" },
  { id:"3m",    label:"Last 3 months" },
];

function FilterDropdown({ label, options, selected, onChange, type="checkbox" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const hasActive = selected && (Array.isArray(selected) ? selected.length > 0 : selected !== null);

  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h);
  }, []);

  const toggle = v => {
    if (Array.isArray(selected)) {
      onChange(selected.includes(v) ? selected.filter(x=>x!==v) : [...selected, v]);
    } else {
      onChange(selected===v ? null : v);
    }
  };

  return (
    <div ref={ref} style={{ position:"relative" }}>
      <button onClick={()=>setOpen(o=>!o)} style={{
        display:"flex", alignItems:"center", gap:6, padding:"6px 10px",
        fontSize:12, fontWeight:500, borderRadius:6, cursor:"pointer",
        border:`1px solid ${hasActive?C.black:C.bdr}`,
        backgroundColor: hasActive?C.black:C.bg,
        color: hasActive?"#fff":C.t2,
        fontFamily:"Inter,sans-serif", transition:"all 100ms", whiteSpace:"nowrap",
      }}>
        {label}
        {hasActive && (
          <span style={{ fontSize:10, fontWeight:700, padding:"1px 5px", borderRadius:10,
            backgroundColor:"rgba(255,255,255,.25)", color:"#fff" }}>
            {Array.isArray(selected) ? selected.length : "1"}
          </span>
        )}
        <svg width="10" height="10" viewBox="0 0 12 12" fill="none" style={{ transform:open?"rotate(180deg)":"none", transition:"transform 120ms", opacity:.6 }}>
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {open && (
        <div style={{ position:"absolute", top:"calc(100% + 4px)", left:0, zIndex:50, minWidth:180,
          backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, boxShadow:C.shMd,
          overflow:"hidden", animation:"popIn 100ms ease-out" }}>
          {options.map(opt => {
            const val = typeof opt === "string" ? opt : opt.id;
            const lbl = typeof opt === "string" ? opt : opt.label;
            const isSelected = Array.isArray(selected) ? selected.includes(val) : selected===val;
            return (
              <div key={val} onClick={()=>toggle(val)} style={{
                display:"flex", alignItems:"center", gap:8, padding:"8px 12px",
                cursor:"pointer", fontSize:13, color:C.t1,
                backgroundColor: isSelected ? C.bgS : "transparent",
                transition:"background 60ms",
              }}
                onMouseEnter={e=>e.currentTarget.style.backgroundColor=C.bgS}
                onMouseLeave={e=>e.currentTarget.style.backgroundColor=isSelected?C.bgS:"transparent"}>
                {type==="checkbox" && (
                  <div style={{ width:14, height:14, borderRadius:3, border:`1.5px solid ${isSelected?C.black:C.bdrS}`,
                    backgroundColor:isSelected?C.black:"transparent", flexShrink:0,
                    display:"flex", alignItems:"center", justifyContent:"center" }}>
                    {isSelected && <span style={{ color:"#fff", fontSize:9, lineHeight:1 }}>✓</span>}
                  </div>
                )}
                {type==="radio" && (
                  <div style={{ width:14, height:14, borderRadius:"50%", border:`1.5px solid ${isSelected?C.black:C.bdrS}`,
                    backgroundColor:"transparent", flexShrink:0,
                    display:"flex", alignItems:"center", justifyContent:"center" }}>
                    {isSelected && <div style={{ width:6, height:6, borderRadius:"50%", backgroundColor:C.black }}/>}
                  </div>
                )}
                {lbl}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function FilterChip({ label, onRemove }) {
  return (
    <div style={{ display:"inline-flex", alignItems:"center", gap:5, padding:"3px 8px 3px 10px",
      fontSize:12, fontWeight:500, color:C.t1, borderRadius:4,
      border:`1px solid ${C.bdr}`, backgroundColor:C.bg }}>
      {label}
      <button onClick={onRemove} style={{ background:"none", border:"none", cursor:"pointer",
        color:C.t3, fontSize:14, lineHeight:1, padding:0, display:"flex", alignItems:"center" }}>×</button>
    </div>
  );
}

function DataFilterBar({ title="Transactions", total=1248 }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState([]);
  const [method, setMethod] = useState([]);
  const [date,   setDate]   = useState(null);
  const [selected, setSelected] = useState([]);

  const allChips = [
    ...status.map(s=>({ key:`status-${s}`, label:s, clear:()=>setStatus(p=>p.filter(x=>x!==s)) })),
    ...method.map(m=>({ key:`method-${m}`, label:m, clear:()=>setMethod(p=>p.filter(x=>x!==m)) })),
    ...(date ? [{ key:"date", label: DATE_OPTS.find(d=>d.id===date)?.label||date, clear:()=>setDate(null) }] : []),
  ];
  const hasFilters = allChips.length > 0;
  const clearAll = () => { setStatus([]); setMethod([]); setDate(null); };

  const isBulk = selected.length > 0;

  // Fake rows
  const rows = [
    { id:"TRX-001", merchant:"PT Maju Bersama",     amount:"IDR 1,500,000", method:"QRIS",        status:"Success",  date:"28 Feb 2026" },
    { id:"TRX-002", merchant:"CV Sukses Mandiri",   amount:"IDR 250,000",   method:"VA BCA",      status:"Pending",  date:"28 Feb 2026" },
    { id:"TRX-003", merchant:"PT Berkah Jaya",      amount:"IDR 4,800,000", method:"Credit Card", status:"Success",  date:"27 Feb 2026" },
    { id:"TRX-004", merchant:"Toko Bunga Melati",   amount:"IDR 75,000",    method:"GoPay",       status:"Failed",   date:"27 Feb 2026" },
    { id:"TRX-005", merchant:"PT Teknologi Maju",   amount:"IDR 12,000,000",method:"VA Mandiri",  status:"Success",  date:"26 Feb 2026" },
  ].filter(r =>
    (!search || r.id.toLowerCase().includes(search.toLowerCase()) || r.merchant.toLowerCase().includes(search.toLowerCase())) &&
    (status.length===0 || status.includes(r.status)) &&
    (method.length===0 || method.includes(r.method))
  );

  const statusColor = { Success:{ bg:C.sucBg, tx:C.sucTx }, Pending:{ bg:"#FFFBF0", tx:"#734A00" }, Failed:{ bg:C.errBg, tx:C.errTx }, Refunded:{ bg:C.infBg, tx:C.infTx } };

  return (
    <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden", boxShadow:C.sh }}>
      {/* ── TOOLBAR ── */}
      <div style={{ padding:"10px 16px", borderBottom:`1px solid ${C.bdr}`, display:"flex", alignItems:"center", gap:10, flexWrap:"wrap", minHeight:52 }}>
        {/* Title */}
        <span style={{ fontSize:14, fontWeight:600, color:C.t1 }}>{title}</span>
        <span style={{ fontSize:12, color:C.t3, backgroundColor:C.bgM, padding:"2px 7px", borderRadius:4 }}>{total.toLocaleString()}</span>

        {isBulk ? (
          // ── BULK MODE ──
          <>
            <div style={{ width:1, height:16, backgroundColor:C.bdr, margin:"0 4px" }}/>
            <span style={{ fontSize:13, fontWeight:600, color:C.accent }}>{selected.length} selected</span>
            <div style={{ width:1, height:16, backgroundColor:C.bdr, margin:"0 4px" }}/>
            {[["Refund","secondary"],["Export","secondary"],["Void","danger"]].map(([l,v])=>(
              <button key={l} onClick={()=>setSelected([])} style={{
                padding:"5px 12px", fontSize:12, fontWeight:500, borderRadius:6, cursor:"pointer",
                fontFamily:"Inter,sans-serif", transition:"all 100ms",
                border:`1px solid ${v==="danger"?C.errBdr:C.bdr}`,
                backgroundColor:C.bg, color:v==="danger"?C.err:C.t1,
              }}>{l}</button>
            ))}
            <button onClick={()=>setSelected([])} style={{ marginLeft:"auto", padding:"5px 12px", fontSize:12,
              fontWeight:500, borderRadius:6, cursor:"pointer", border:`1px solid ${C.bdr}`,
              backgroundColor:C.bg, color:C.t2, fontFamily:"Inter,sans-serif" }}>Deselect all</button>
          </>
        ) : (
          // ── FILTER MODE ──
          <>
            {/* Search */}
            <div style={{ flex:1, maxWidth:260, position:"relative", marginLeft:8 }}>
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" style={{ position:"absolute", left:9, top:"50%", transform:"translateY(-50%)", color:C.t3, pointerEvents:"none" }}>
                <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 10L13 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search ID, merchant…"
                style={{ width:"100%", height:32, paddingLeft:30, paddingRight:search?28:10,
                  fontSize:12, fontFamily:"Inter,sans-serif", border:`1px solid ${C.bdr}`, borderRadius:6,
                  outline:"none", color:C.t1, transition:"border-color 120ms" }}
                onFocus={e=>e.target.style.borderColor=C.black}
                onBlur={e=>e.target.style.borderColor=C.bdr}
              />
              {search && <button onClick={()=>setSearch("")} style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", cursor:"pointer", color:C.t3, fontSize:14, lineHeight:1 }}>×</button>}
            </div>
            {/* Filters */}
            <FilterDropdown label="Date" options={DATE_OPTS} selected={date} onChange={setDate} type="radio"/>
            <FilterDropdown label="Status" options={STATUS_OPTS} selected={status} onChange={setStatus}/>
            <FilterDropdown label="Method" options={METHOD_OPTS} selected={method} onChange={setMethod}/>
            {/* Export */}
            <button style={{ marginLeft:"auto", padding:"5px 12px", fontSize:12, fontWeight:500,
              borderRadius:6, cursor:"pointer", border:`1px solid ${C.bdr}`, backgroundColor:C.bg,
              color:C.t2, fontFamily:"Inter,sans-serif", display:"flex", alignItems:"center", gap:5 }}>
              <span style={{ fontSize:11 }}>⬇</span> Export
            </button>
          </>
        )}
      </div>

      {/* ── ACTIVE CHIPS ROW ── */}
      {hasFilters && !isBulk && (
        <div style={{ padding:"8px 16px", borderBottom:`1px solid ${C.bdr}`, backgroundColor:C.bgS,
          display:"flex", alignItems:"center", gap:6, flexWrap:"wrap" }}>
          {allChips.map(chip=>(
            <FilterChip key={chip.key} label={chip.label} onRemove={chip.clear}/>
          ))}
          <button onClick={clearAll} style={{ fontSize:11, fontWeight:600, color:C.accent,
            background:"none", border:"none", cursor:"pointer", padding:0, marginLeft:4, fontFamily:"Inter,sans-serif" }}>
            Clear all
          </button>
        </div>
      )}

      {/* ── TABLE ── */}
      <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
        <thead>
          <tr style={{ backgroundColor:C.bgS, borderBottom:`1px solid ${C.bdr}` }}>
            <th style={{ width:36, padding:"9px 12px" }}>
              <div onClick={()=>setSelected(s=>s.length===rows.length?[]:rows.map(r=>r.id))} style={{
                width:14, height:14, borderRadius:3, border:`1.5px solid ${selected.length===rows.length&&rows.length>0?C.black:C.bdrS}`,
                backgroundColor:selected.length===rows.length&&rows.length>0?C.black:"transparent",
                cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
              }}>
                {selected.length===rows.length&&rows.length>0&&<span style={{ color:"#fff", fontSize:9 }}>✓</span>}
                {selected.length>0&&selected.length<rows.length&&<span style={{ color:"#fff", fontSize:9, backgroundColor:C.black, display:"block", width:8, height:2, borderRadius:1 }}/>}
              </div>
            </th>
            {["Transaction ID","Merchant","Amount","Method","Status","Date"].map(h=>(
              <th key={h} style={{ padding:"9px 12px", textAlign:"left", fontSize:11, fontWeight:600,
                color:C.t2, letterSpacing:.4, textTransform:"uppercase", cursor:"pointer", userSelect:"none",
                whiteSpace:"nowrap" }}>{h} <span style={{ color:C.t4 }}>↕</span></th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 && (
            <tr><td colSpan={7} style={{ padding:"40px 16px", textAlign:"center", color:C.t3, fontSize:13 }}>
              No results match your filters
            </td></tr>
          )}
          {rows.map((r,i)=>{
            const isSel = selected.includes(r.id);
            const sc = statusColor[r.status]||statusColor.Success;
            return (
              <tr key={r.id} style={{ borderBottom:`1px solid ${C.bdr}`,
                backgroundColor: isSel?"#F5F9FF":i%2===0?C.bg:C.bgS, transition:"background 80ms" }}>
                <td style={{ padding:"10px 12px" }}>
                  <div onClick={()=>setSelected(s=>s.includes(r.id)?s.filter(x=>x!==r.id):[...s,r.id])} style={{
                    width:14, height:14, borderRadius:3, border:`1.5px solid ${isSel?C.black:C.bdrS}`,
                    backgroundColor:isSel?C.black:"transparent", cursor:"pointer",
                    display:"flex", alignItems:"center", justifyContent:"center",
                  }}>
                    {isSel&&<span style={{ color:"#fff", fontSize:9 }}>✓</span>}
                  </div>
                </td>
                <td style={{ padding:"10px 12px", fontFamily:"monospace", fontSize:12, color:C.inf, fontWeight:500 }}>{r.id}</td>
                <td style={{ padding:"10px 12px", fontWeight:500 }}>{r.merchant}</td>
                <td style={{ padding:"10px 12px", fontWeight:600 }}>{r.amount}</td>
                <td style={{ padding:"10px 12px", color:C.t2 }}>{r.method}</td>
                <td style={{ padding:"10px 12px" }}>
                  <span style={{ fontSize:11, fontWeight:600, padding:"3px 8px", borderRadius:4,
                    backgroundColor:sc.bg, color:sc.tx }}>● {r.status}</span>
                </td>
                <td style={{ padding:"10px 12px", color:C.t3 }}>{r.date}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {/* Pagination */}
      <div style={{ padding:"10px 16px", borderTop:`1px solid ${C.bdr}`, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <span style={{ fontSize:12, color:C.t3 }}>Showing {rows.length} of {total.toLocaleString()} transactions</span>
        <div style={{ display:"flex", gap:4 }}>
          {["←","1","2","3","…","124","→"].map((p,i)=>(
            <button key={i} style={{ width:30, height:28, fontSize:12, borderRadius:5, cursor:"pointer",
              border:`1px solid ${p==="1"?C.black:C.bdr}`, backgroundColor:p==="1"?C.black:C.bg,
              color:p==="1"?"#fff":C.t2, fontFamily:"Inter,sans-serif" }}>{p}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════════════════════

// Wizard step definitions
const KYC_STEPS = [
  { label:"Business Info",  desc:"Legal name, address, business type" },
  { label:"Documents",      desc:"SIUP, NPWP, bank statement" },
  { label:"Bank Account",   desc:"Settlement account details" },
  { label:"Review",         desc:"Confirm all information" },
  { label:"Live",           desc:"Account activated" },
];
const LINK_STEPS = [
  { label:"Details",   desc:"Name, amount, expiry" },
  { label:"Settings",  desc:"Limits, payment methods" },
  { label:"Preview",   desc:"Review before publishing" },
];
const ONBOARD_STEPS = [
  { label:"Welcome",   desc:"Introduction and requirements" },
  { label:"Profile",   desc:"Business & contact info" },
  { label:"Verify",    desc:"Phone & email verification" },
  { label:"Documents", desc:"KYC document upload" },
  { label:"Complete",  desc:"Account ready" },
];

function FieldRow({ label, placeholder }) {
  return (
    <div style={{ marginBottom:12 }}>
      <label style={{ display:"block", fontSize:12, fontWeight:600, color:C.t2, marginBottom:5 }}>{label}</label>
      <input placeholder={placeholder} style={{ width:"100%", height:36, padding:"0 10px", fontSize:13, fontFamily:"Inter,sans-serif", border:`1px solid ${C.bdr}`, borderRadius:6, outline:"none", color:C.t1 }}/>
    </div>
  );
}

export default function App() {
  const [comp, setComp] = useState("Stepper / Wizard");
  const [specTab, setSpecTab] = useState("Overview");

  // Stepper playground
  const [stepSet, setStepSet] = useState("kyc");
  const [stepOrientation, setStepOrientation] = useState("horizontal");
  const [stepCurrent, setStepCurrent] = useState(2);
  const [stepShowDesc, setStepShowDesc] = useState(true);

  // Command palette
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => { setSpecTab("Overview"); }, [comp]);

  // ⌘K shortcut
  useEffect(() => {
    const h = e => { if ((e.metaKey||e.ctrlKey) && e.key==="k") { e.preventDefault(); setCmdOpen(true); } };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, []);

  const stepSets = { kyc:KYC_STEPS, link:LINK_STEPS, onboard:ONBOARD_STEPS };
  const currentSteps = stepSets[stepSet];

  const vertStepsWithContent = LINK_STEPS.map((s,i)=>({
    ...s,
    content: i===0 ? (
      <div style={{ backgroundColor:C.bgS, borderRadius:8, padding:14 }}>
        <FieldRow label="Link name" placeholder="e.g. Flash Sale Jan 2025"/>
        <FieldRow label="Amount (IDR)" placeholder="0"/>
        <FieldRow label="Expiry date" placeholder="DD MMM YYYY"/>
        <div style={{ display:"flex", justifyContent:"flex-end" }}>
          <button style={{ padding:"7px 16px", fontSize:12, fontWeight:600, borderRadius:6, cursor:"pointer", border:"none", backgroundColor:C.black, color:"#fff", fontFamily:"Inter,sans-serif" }}>
            Continue →
          </button>
        </div>
      </div>
    ) : null,
  }));

  return (
    <div style={{ fontFamily:"Inter,-apple-system,sans-serif", backgroundColor:C.bgS, minHeight:"100vh", color:C.t1, fontSize:14 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:${C.bdr};border-radius:4px}
        @keyframes popIn{from{opacity:0;transform:scale(.96) translateY(-4px)}to{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes cmdIn{from{opacity:0;transform:scale(.97) translateY(-8px)}to{opacity:1;transform:scale(1) translateY(0)}}
        input::placeholder{color:${C.t3}}
      `}</style>

      {/* HEADER */}
      <div style={{ backgroundColor:C.black, color:"#fff", padding:"20px 32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:34, height:34, backgroundColor:C.accent, borderRadius:7,
            display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13 }}>DK</div>
          <div>
            <div style={{ fontWeight:700, fontSize:17, letterSpacing:"-.3px" }}>DOKU Design System</div>
            <div style={{ fontSize:11, color:"#8E8E9A", marginTop:2 }}>Stepper · Command Palette · Data Filter Bar — Component Spec v0.1</div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
            {["P2","Components 29–31 / 31 ✅"].map(l=>(
              <span key={l} style={{ fontSize:11, fontWeight:600, padding:"3px 8px", borderRadius:4,
                backgroundColor:l==="P2"?"#363640":"#008856", color:"#fff" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* COMPONENT SELECTOR */}
      <div style={{ backgroundColor:C.bg, borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex", overflowX:"auto" }}>
        {COMP_TABS.map(t=>(
          <button key={t} onClick={()=>setComp(t)} style={{
            padding:"11px 20px", fontSize:14, fontWeight:600, border:"none", background:"none",
            cursor:"pointer", fontFamily:"Inter,sans-serif", whiteSpace:"nowrap",
            color:t===comp?C.t1:C.t3,
            borderBottom:t===comp?`2px solid ${C.accent}`:"2px solid transparent", marginBottom:-1,
          }}>{t}</button>
        ))}
      </div>

      {/* SPEC TABS */}
      <div style={{ backgroundColor:C.bg, borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex", gap:4 }}>
        {SPEC_TABS.map(t=>(
          <button key={t} onClick={()=>setSpecTab(t)} style={{
            padding:"9px 14px", fontSize:12, fontWeight:500, border:"none", background:"none",
            cursor:"pointer", fontFamily:"Inter,sans-serif",
            color:t===specTab?C.t1:C.t3,
            borderBottom:t===specTab?`2px solid ${C.black}`:"2px solid transparent", marginBottom:-1,
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding:"32px", maxWidth:1100 }}>

        {/* ══════════ STEPPER ══════════ */}
        {comp==="Stepper / Wizard" && (<>
          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Stepper / Wizard</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                Steppers guide users through multi-step processes by showing progress, completed steps, and upcoming steps at a glance. In DOKU Dashboard they power KYC onboarding (5 steps), payment link creation (3 steps), and merchant account setup (5 steps).
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"↔️", title:"Horizontal", desc:"Used in page headers above multi-step forms. Best for 3–5 steps. Connector line fills black as steps complete." },
                  { e:"↕️", title:"Vertical", desc:"Used in side panels or narrow containers. Each step has optional description. Active step can expand to show inline content." },
                  { e:"🔙", title:"Non-linear navigation", desc:"Completed steps (black ✓) are clickable — user can go back to review. Active and future steps are not clickable." },
                ].map(c=>(
                  <div key={c.title} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16 }}>
                    <div style={{ fontSize:20, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontWeight:600, fontSize:13, marginBottom:6 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
              <Section title="KYC onboarding — horizontal (step 3 of 5 active)">
                <Card>
                  <Stepper steps={KYC_STEPS} current={2} orientation="horizontal"/>
                  <div style={{ marginTop:24, padding:"16px", backgroundColor:C.bgS, borderRadius:8 }}>
                    <div style={{ fontSize:14, fontWeight:700, marginBottom:4 }}>Bank Account Details</div>
                    <div style={{ fontSize:12, color:C.t3, marginBottom:16 }}>Enter your settlement bank account information</div>
                    <FieldRow label="Bank Name" placeholder="e.g. Bank Central Asia"/>
                    <FieldRow label="Account Number" placeholder="10–16 digits"/>
                    <div style={{ display:"flex", justifyContent:"space-between", marginTop:8 }}>
                      <button style={{ padding:"7px 16px", fontSize:12, fontWeight:500, borderRadius:6, cursor:"pointer", border:`1px solid ${C.bdr}`, backgroundColor:C.bg, color:C.t2, fontFamily:"Inter,sans-serif" }}>← Back</button>
                      <button style={{ padding:"7px 16px", fontSize:12, fontWeight:600, borderRadius:6, cursor:"pointer", border:"none", backgroundColor:C.black, color:"#fff", fontFamily:"Inter,sans-serif" }}>Save & Continue →</button>
                    </div>
                  </div>
                </Card>
              </Section>
              <Section title="Payment link creation — vertical with inline content">
                <Card style={{ maxWidth:400 }}>
                  <VertStepper steps={vertStepsWithContent} current={0} showDesc/>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Flow</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {[["kyc","KYC (5 steps)"],["link","Payment Link (3)"],["onboard","Onboarding (5)"]].map(([v,l])=>(
                      <Chip key={v} label={l} active={stepSet===v} onClick={()=>{ setStepSet(v); setStepCurrent(0); }}/>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Orientation</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["horizontal","vertical"].map(v=><Chip key={v} label={v} active={stepOrientation===v} onClick={()=>setStepOrientation(v)}/>)}
                  </div>
                </div>
                {stepOrientation==="vertical" && (
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Show desc</div>
                    <Chip label={stepShowDesc?"On":"Off"} active={stepShowDesc} onClick={()=>setStepShowDesc(v=>!v)}/>
                  </div>
                )}
              </div>
              <Card style={{ maxWidth: stepOrientation==="vertical" ? 380 : "100%" }}>
                <Stepper steps={currentSteps} current={stepCurrent} orientation={stepOrientation}
                  showDesc={stepShowDesc} onStep={setStepCurrent}/>
                {stepOrientation==="horizontal" && (
                  <div style={{ display:"flex", justifyContent:"space-between", marginTop:24 }}>
                    <button disabled={stepCurrent===0} onClick={()=>setStepCurrent(c=>c-1)} style={{
                      padding:"7px 16px", fontSize:12, fontWeight:500, borderRadius:6, cursor:stepCurrent===0?"not-allowed":"pointer",
                      border:`1px solid ${C.bdr}`, backgroundColor:C.bg, color:stepCurrent===0?C.t4:C.t2, fontFamily:"Inter,sans-serif",
                    }}>← Back</button>
                    <div style={{ fontSize:12, color:C.t3, alignSelf:"center" }}>Step {stepCurrent+1} of {currentSteps.length}</div>
                    <button disabled={stepCurrent===currentSteps.length-1} onClick={()=>setStepCurrent(c=>c+1)} style={{
                      padding:"7px 16px", fontSize:12, fontWeight:600, borderRadius:6, cursor:stepCurrent===currentSteps.length-1?"not-allowed":"pointer",
                      border:"none", backgroundColor:stepCurrent===currentSteps.length-1?C.bgM:C.black,
                      color:stepCurrent===currentSteps.length-1?C.t4:"#fff", fontFamily:"Inter,sans-serif",
                    }}>{stepCurrent===currentSteps.length-1?"Done":"Continue →"}</button>
                  </div>
                )}
              </Card>
              <div style={{ marginTop:12, fontSize:12, color:C.t3 }}>Step <strong>{stepCurrent+1}</strong> of <strong>{currentSteps.length}</strong> · {stepOrientation} · {stepSet} flow {stepCurrent>0?"· click ✓ steps to go back":""}</div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy — Horizontal</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap" }}>
                <Card style={{ flex:1, minWidth:320 }}>
                  <Stepper steps={KYC_STEPS.slice(0,4)} current={2} orientation="horizontal"/>
                </Card>
                <div style={{ flex:1, minWidth:260 }}>
                  <AnatomyList items={[
                    { n:"①", name:"Step circle — done", spec:"28×28px, borderRadius 50%, bg black, border 2px black. White ✓ checkmark. cursor: pointer — user can click to revisit." },
                    { n:"②", name:"Step circle — active", spec:"28×28px, bg black, border 2px black. White step number. cursor: default — cannot navigate forward." },
                    { n:"③", name:"Step circle — future", spec:"28×28px, bg transparent, border 2px bdr. Step number in t4. cursor: default — not accessible." },
                    { n:"④", name:"Connector line", spec:"height 2px, flex 1. Done segments: bg black. Future segments: bg bdr. Margin: 0 4px on each side. marginTop 13px to align with circle center." },
                    { n:"⑤", name:"Step label", spec:"fontSize 11px. Active: 700/t1. Done: 500/t2. Future: 400/t3. Centered below circle. max-width 72px. 2-line max." },
                    { n:"⑥", name:"Container", spec:"display flex, alignItems flex-start, width 100%. Each step+connector is a flex item. Last step has no connector." },
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants — Live</h2>
              <Section title="3-step flow — Payment Link creation">
                <Card><Stepper steps={LINK_STEPS} current={1} orientation="horizontal"/></Card>
              </Section>
              <Section title="5-step flow — KYC onboarding (step 1)">
                <Card><Stepper steps={KYC_STEPS} current={0} orientation="horizontal"/></Card>
              </Section>
              <Section title="5-step flow — KYC onboarding (all done)">
                <Card><Stepper steps={KYC_STEPS} current={5} orientation="horizontal"/></Card>
              </Section>
              <Section title="Vertical — with descriptions">
                <Card style={{ maxWidth:360 }}>
                  <VertStepper steps={ONBOARD_STEPS} current={2} showDesc/>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Stepper</h2>
              <TokenTable rows={[
                ["stepper.circle.size",         "28px",    "Width and height of step indicator"],
                ["stepper.circle.radius",        "50%",     "Always circular"],
                ["stepper.circle.border",        "2px",     "Border width — all states"],
                ["stepper.circle.bg.done",       "#09090D", "Black fill — completed"],
                ["stepper.circle.bg.active",     "#09090D", "Black fill — current"],
                ["stepper.circle.bg.future",     "transparent","No fill — upcoming"],
                ["stepper.circle.border.done",   "#09090D", ""],
                ["stepper.circle.border.active", "#09090D", ""],
                ["stepper.circle.border.future", "#E2E2E6", "bdr"],
                ["stepper.circle.color.done",    "#FFFFFF",  "✓ checkmark"],
                ["stepper.circle.color.active",  "#FFFFFF",  "Step number"],
                ["stepper.circle.color.future",  "#C8C8CF",  "t4 — step number"],
                ["stepper.connector.height",     "2px",      ""],
                ["stepper.connector.color.done", "#09090D",  "Black — filled segment"],
                ["stepper.connector.color.future","#E2E2E6", "bdr — empty segment"],
                ["stepper.connector.margin",     "0 4px",    "Inset from circles"],
                ["stepper.connector.offset",     "13px",     "marginTop to align with circle center"],
                ["stepper.label.font-size",      "11px",     ""],
                ["stepper.label.weight.active",  "700",      ""],
                ["stepper.label.weight.done",    "500",      ""],
                ["stepper.label.weight.future",  "400",      ""],
                ["stepper.label.color.active",   "#09090D",  "t1"],
                ["stepper.label.color.done",     "#52525E",  "t2"],
                ["stepper.label.color.future",   "#8E8E9A",  "t3"],
                ["stepper.label.max-width",      "72px",     "Horizontal — prevents overflow"],
                ["stepper.transition",           "all 200ms","Circle + connector color change"],
                ["stepper.vertical.connector.width","2px",   "Vertical line width"],
                ["stepper.vertical.connector.min-height","32px","Minimum connector height"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Stepper</h2>
              <DoDont
                dos={[
                  "Use Stepper for flows with 3–7 discrete steps where order matters.",
                  "Make completed steps (✓) clickable so users can go back and correct earlier inputs.",
                  "Show the active step's content directly below the horizontal stepper — not in a separate accordion.",
                  "Use vertical orientation when steps have meaningful descriptions or when the content area is narrow.",
                  "Show 'Step X of Y' text near the navigation buttons to reinforce location.",
                  "Mark the final step completion with a success state and clear next action (e.g. 'Go to Dashboard').",
                ]}
                donts={[
                  "Don't use Stepper for flows with more than 7 steps — break into sub-flows or a different navigation pattern.",
                  "Don't use Stepper for non-sequential tasks — use Tabs instead.",
                  "Don't let users jump to future steps — they must progress linearly through validation.",
                  "Don't use DOKU Red for the active step indicator — black is the correct active state color.",
                  "Don't hide step labels — they're essential for orientation, especially in long flows.",
                  "Don't place a Stepper inside a Modal — steppers need full-page or large-drawer context.",
                ]}
              />
            </div>
          )}
        </>)}

        {/* ══════════ COMMAND PALETTE ══════════ */}
        {comp==="Command Palette" && (<>
          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Command Palette</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                The Command Palette gives power users instant keyboard access to any page, action, or resource in DOKU Dashboard. Triggered by <kbd style={{ fontSize:12, padding:"2px 6px", border:`1px solid ${C.bdr}`, borderRadius:4, backgroundColor:C.bgS }}>⌘ K</kbd>, it overlays the current page with a centered search modal. Results are grouped by category and keyboard-navigable.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"⌨️", title:"⌘K shortcut", desc:"Universal shortcut. Always available. The trigger button in the top nav shows the ⌘K hint. Esc to close." },
                  { e:"🗂️", title:"Categorized results", desc:"Navigate, Create, Action, Help — 4 categories cover all use cases. Results update in real-time as you type." },
                  { e:"🚀", title:"Shortcut hints", desc:"Frequently-used destinations show their direct keyboard shortcuts (e.g. G T for Transactions) to help users learn faster paths." },
                ].map(c=>(
                  <div key={c.title} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16 }}>
                    <div style={{ fontSize:20, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontWeight:600, fontSize:13, marginBottom:6 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
              <Section title="Open the Command Palette">
                <Card style={{ display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
                  <button onClick={()=>setCmdOpen(true)} style={{
                    display:"flex", alignItems:"center", gap:8, padding:"8px 16px",
                    fontSize:13, fontWeight:600, borderRadius:6, cursor:"pointer",
                    border:`1px solid ${C.bdr}`, backgroundColor:C.bg, color:C.t1,
                    fontFamily:"Inter,sans-serif",
                  }}>
                    Open Command Palette
                  </button>
                  <span style={{ fontSize:12, color:C.t3 }}>or press</span>
                  <div style={{ display:"flex", gap:4 }}>
                    {["⌘","K"].map(k=>(
                      <kbd key={k} style={{ fontSize:12, fontWeight:600, padding:"3px 8px", border:`1px solid ${C.bdr}`,
                        borderRadius:5, backgroundColor:C.bgS, color:C.t2 }}>{k}</kbd>
                    ))}
                  </div>
                  <span style={{ fontSize:12, color:C.t3 }}>· Try typing "payment", "API", "refund"</span>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <Card>
                <p style={{ fontSize:13, color:C.t2, marginTop:0, marginBottom:16, lineHeight:1.6 }}>
                  The Command Palette is a global overlay — it renders on top of the entire page. Click the button or press <kbd style={{ fontSize:11, padding:"1px 5px", border:`1px solid ${C.bdr}`, borderRadius:4, backgroundColor:C.bgS }}>⌘K</kbd> to open it. Try keyboard navigation: ↑↓ to move, ↵ to select, Esc to close.
                </p>
                <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                  <button onClick={()=>setCmdOpen(true)} style={{ padding:"8px 16px", fontSize:13, fontWeight:600, borderRadius:6, cursor:"pointer", border:"none", backgroundColor:C.black, color:"#fff", fontFamily:"Inter,sans-serif" }}>
                    Open Palette
                  </button>
                  <div style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, color:C.t3 }}>
                    <span>or</span>
                    {["⌘","K"].map(k=><kbd key={k} style={{ fontSize:11, padding:"2px 5px", border:`1px solid ${C.bdr}`, borderRadius:4, backgroundColor:C.bgS, color:C.t2 }}>{k}</kbd>)}
                  </div>
                </div>
                <div style={{ marginTop:16, backgroundColor:C.bgS, borderRadius:8, padding:14 }}>
                  <div style={{ fontSize:12, fontWeight:600, color:C.t3, marginBottom:8 }}>AVAILABLE CATEGORIES</div>
                  {["Navigate (5 items)","Create (3 items)","Action (2 items)","Help (3 items)"].map(c=>(
                    <div key={c} style={{ fontSize:12, color:C.t2, padding:"4px 0", borderBottom:`1px solid ${C.bdr}` }}>{c}</div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <AnatomyList items={[
                { n:"①", name:"Backdrop", spec:"position fixed, inset 0, bg rgba(9,9,13,.5). Click to close. animation: fadeIn 150ms." },
                { n:"②", name:"Panel", spec:"width 560px, maxWidth 90vw, bg #fff, borderRadius 10px, border 1px bdr, boxShadow shLg. maxHeight 70vh. animation: cmdIn 150ms (scale + translateY)." },
                { n:"③", name:"Search input", spec:"fontSize 15px. Full-width inside header row. paddingLeft 40px (icon offset). No border — the header row is the container. × clear button appears when value is non-empty." },
                { n:"④", name:"Category header", spec:"10px, fontWeight 700, color t3, uppercase, letterSpacing .8. padding 10px 16px 4px. Not interactive." },
                { n:"⑤", name:"Result row", spec:"padding 9px 14px, margin 2px 6px, borderRadius 6px. Hover/active: bg bgM. 32×32px icon square (radius 7px, bg bgS). Label 13px/500 + description 11px/t3." },
                { n:"⑥", name:"Shortcut badge", spec:"fontSize 10px, color t3. Each key in its own <kbd> with border bdr + bg bgS. Right-aligned. Only shown for frequently-used navigate items." },
                { n:"⑦", name:"Footer hints", spec:"8px 16px padding, bg bgS, borderTop bdr. ↑↓ navigate · ↵ select · Esc close. fontSize 11px, color t3. Result count right-aligned." },
              ]}/>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants</h2>
              <Section title="Empty / recent state" desc="Shows all categories with full item list when input is empty.">
                <Card style={{ fontSize:13, color:C.t2 }}>Open the palette with no query to see all categories. Navigate, Create, Action, Help are all shown.</Card>
              </Section>
              <Section title="Filtered results" desc="Type to filter across all item labels and descriptions simultaneously.">
                <Card style={{ fontSize:13, color:C.t2 }}>Try: "payment" → shows Payment Links nav + New Payment Link create. "API" → API Keys nav + Generate API Key + Documentation.</Card>
              </Section>
              <Section title="No results" desc="When no items match the query, a clear message is shown with the query echoed back.">
                <Card style={{ fontSize:13, color:C.t2 }}>Type a nonsense string (e.g. "zzzzz") → shows 'No results for "zzzzz"'.</Card>
              </Section>
              <div style={{ marginTop:16 }}>
                <button onClick={()=>setCmdOpen(true)} style={{ padding:"8px 20px", fontSize:13, fontWeight:600, borderRadius:6, cursor:"pointer", border:"none", backgroundColor:C.black, color:"#fff", fontFamily:"Inter,sans-serif" }}>
                  Try all variants →
                </button>
              </div>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Command Palette</h2>
              <TokenTable rows={[
                ["cmd.panel.width",          "560px",                          ""],
                ["cmd.panel.max-width",      "90vw",                           "Mobile responsive"],
                ["cmd.panel.max-height",     "70vh",                           "Scroll for long lists"],
                ["cmd.panel.bg",             "#FFFFFF",                        ""],
                ["cmd.panel.radius",         "10px",                           "Slightly more than cards"],
                ["cmd.panel.border",         "1px solid #E2E2E6",              "bdr"],
                ["cmd.panel.shadow",         "0 8px 32px rgba(9,9,13,.18)",    "shLg"],
                ["cmd.panel.animation",      "cmdIn 150ms ease-out",           "Scale + translateY"],
                ["cmd.backdrop.bg",          "rgba(9,9,13,.5)",                "Darker than Drawer (.45)"],
                ["cmd.input.font-size",      "15px",                           "Larger for readability"],
                ["cmd.input.padding-left",   "40px",                           "Icon offset"],
                ["cmd.input.header.padding", "14px 16px",                      ""],
                ["cmd.input.header.border",  "1px solid #E2E2E6",              "borderBottom"],
                ["cmd.category.font-size",   "10px",                           "Uppercase header"],
                ["cmd.category.padding",     "10px 16px 4px",                  ""],
                ["cmd.item.padding",         "9px 14px",                       ""],
                ["cmd.item.margin",          "2px 6px",                        "Inset from panel"],
                ["cmd.item.radius",          "6px",                            ""],
                ["cmd.item.active.bg",       "#F0F0F2",                        "bgM"],
                ["cmd.item.icon.size",       "32px",                           "Width and height"],
                ["cmd.item.icon.radius",     "7px",                            ""],
                ["cmd.item.icon.bg",         "#F7F7F8",                        "bgS"],
                ["cmd.item.label.size",      "13px",                           "fontWeight 500"],
                ["cmd.item.desc.size",       "11px",                           "color t3"],
                ["cmd.shortcut.size",        "10px",                           ""],
                ["cmd.footer.padding",       "8px 16px",                       ""],
                ["cmd.footer.bg",            "#F7F7F8",                        "bgS"],
                ["cmd.z-index",              "300",                            "Above Drawer (200)"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Command Palette</h2>
              <DoDont
                dos={[
                  "Register ⌘K (Mac) and Ctrl+K (Windows) as the universal shortcut — always active regardless of focus.",
                  "Show all categories when the input is empty — helps users discover available commands.",
                  "Show keyboard shortcut hints (G T, G A) next to frequently-used items to teach shortcuts.",
                  "Group results by category with clear uppercase headers — don't mix all items into a flat list.",
                  "Support full keyboard navigation: ↑↓ to move, ↵ to select, Esc to close.",
                  "Show 'No results for X' when the query matches nothing — never show an empty blank state.",
                ]}
                donts={[
                  "Don't replace the Search Bar with the Command Palette — Search is for data, Palette is for navigation/actions.",
                  "Don't show more than 5 items per category without pagination or 'View all' — it becomes overwhelming.",
                  "Don't open the Palette on mobile by default — it's a keyboard-first pattern. On mobile, use the Search Bar.",
                  "Don't animate with long duration — 150ms is the max. Faster feels native, slower feels sluggish.",
                  "Don't auto-execute actions on selection — navigate to the page and let the user confirm actions.",
                  "Don't add the Palette to every page — it's a global component, mounted once at the app root.",
                ]}
              />
            </div>
          )}
        </>)}

        {/* ══════════ DATA FILTER BAR ══════════ */}
        {comp==="Data Filter Bar" && (<>
          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Data Filter Bar</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                The Data Filter Bar is the complete toolbar system for DOKU's data tables. It combines live search, filter dropdowns (Date, Status, Method), active filter chips, and bulk action mode into a single composable bar. It shifts between two macro-states: Filter Mode and Bulk Action Mode.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"🔍", title:"Filter mode", desc:"Default state. Search + Date + Status + Method filter dropdowns. Active filters render as dismissible chips in a second row below the toolbar." },
                  { e:"⚡", title:"Bulk action mode", desc:"Activates when ≥1 row is checked. Replaces filter controls with: N selected count + Refund / Export / Void buttons. Chips row hides." },
                  { e:"🏷️", title:"Active chips row", desc:"Only visible when filters are active. Each chip shows the filter value + × to remove. 'Clear all' resets everything. Hidden in bulk mode." },
                ].map(c=>(
                  <div key={c.title} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16 }}>
                    <div style={{ fontSize:20, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontWeight:600, fontSize:13, marginBottom:6 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
              <Section title="Live demo — try search, filters, and row selection">
                <p style={{ fontSize:12, color:C.t3, margin:"0 0 10px" }}>
                  Try: <strong>search</strong> "PT" · <strong>filter Status</strong> → Success · <strong>filter Method</strong> → QRIS · <strong>check rows</strong> to enter bulk mode
                </p>
                <DataFilterBar/>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <p style={{ fontSize:13, color:C.t2, marginTop:0, marginBottom:16 }}>
                The Data Filter Bar is a fully stateful component. Interact directly with it below:
              </p>
              <DataFilterBar title="Settlements" total={384}/>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <AnatomyList items={[
                { n:"①", name:"Title + count", spec:"14px/600 title. Count: 12px, bgM pill, color t3. Always visible in both filter and bulk modes." },
                { n:"②", name:"Inline search", spec:"height 32px (SM), max-width 260px, flex-grow. paddingLeft 30px (icon). Clears with × button. Filters table rows in real-time (debounce 200ms)." },
                { n:"③", name:"Date filter button", spec:"Radio select — only one date range at a time. Active: bg black + white text + count badge '1'. Idle: white bg + bdr border." },
                { n:"④", name:"Status filter button", spec:"Multi-select checkbox list. Active: filled black + count badge with selected count. Chevron rotates on open." },
                { n:"⑤", name:"Method filter button", spec:"Same as Status filter — multi-select. Count badge shows number of selected methods." },
                { n:"⑥", name:"Export button", spec:"Secondary, right-aligned. Always visible in both modes. Opens export format picker." },
                { n:"⑦", name:"Active chips row", spec:"Separate row below toolbar. bg bgS, padding 8px 16px. Visible only when hasFilters && !isBulk. Chips are 4px radius (square, not pill)." },
                { n:"⑧", name:"Filter chip", spec:"bg white, border 1px bdr, borderRadius 4px. Label + × remove button. Click × removes that specific filter." },
                { n:"⑨", name:"Clear all link", spec:"fontSize 11px, fontWeight 600, color accent (#E1251B). Only use of red in the toolbar. Clears all active filters at once." },
                { n:"⑩", name:"Bulk: N selected", spec:"fontSize 13px, fontWeight 600, color accent (#E1251B). Replaces search + filters. Shows exact count." },
                { n:"⑪", name:"Bulk: action buttons", spec:"Refund + Export: secondary SM. Void: danger SM (red border). Clicking any bulk action should trigger confirmation." },
              ]}/>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants — Live</h2>
              <Section title="Filter mode — default, no active filters">
                <DataFilterBar title="Transactions" total={1248}/>
              </Section>
              <Section title="Settlements table — different title and count">
                <DataFilterBar title="Settlements" total={384}/>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Data Filter Bar</h2>
              <TokenTable rows={[
                ["filterbar.toolbar.height",        "52px",                        "Min-height"],
                ["filterbar.toolbar.padding.x",     "16px",                        ""],
                ["filterbar.toolbar.padding.y",     "10px",                        ""],
                ["filterbar.toolbar.gap",           "10px",                        "Between toolbar elements"],
                ["filterbar.toolbar.border",        "1px solid #E2E2E6",           "Bottom border"],
                ["filterbar.search.height",         "32px",                        "SM size"],
                ["filterbar.search.max-width",      "260px",                       ""],
                ["filterbar.filter.btn.idle.bg",    "#FFFFFF",                     ""],
                ["filterbar.filter.btn.idle.border","1px solid #E2E2E6",           "bdr"],
                ["filterbar.filter.btn.idle.color", "#52525E",                     "t2"],
                ["filterbar.filter.btn.active.bg",  "#09090D",                     "black filled"],
                ["filterbar.filter.btn.active.color","#FFFFFF",                    ""],
                ["filterbar.filter.badge.bg",       "rgba(255,255,255,0.25)",      "On filled button"],
                ["filterbar.chips.row.bg",          "#F7F7F8",                     "bgS"],
                ["filterbar.chips.row.padding",     "8px 16px",                    ""],
                ["filterbar.chip.bg",               "#FFFFFF",                     ""],
                ["filterbar.chip.border",           "1px solid #E2E2E6",           "bdr"],
                ["filterbar.chip.radius",           "4px",                         "Square — not pill"],
                ["filterbar.chip.padding",          "3px 8px 3px 10px",            ""],
                ["filterbar.chip.font-size",        "12px",                        ""],
                ["filterbar.clearall.color",        "#E1251B",                     "accent — only red in toolbar"],
                ["filterbar.clearall.font-size",    "11px",                        "fontWeight 600"],
                ["filterbar.bulk.count.color",      "#E1251B",                     "accent"],
                ["filterbar.bulk.count.font-size",  "13px",                        "fontWeight 600"],
                ["filterbar.bulk.void.border",      "1px solid #F76B68",           "errBdr"],
                ["filterbar.bulk.void.color",       "#B91C1C",                     "err"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Data Filter Bar</h2>
              <DoDont
                dos={[
                  "Filter table rows in real time as the user types — debounce 200ms to avoid excessive queries.",
                  "Show the chips row only when filters are active — never show an empty chips row.",
                  "Replace the entire filter area with bulk actions when rows are selected — don't add a third row.",
                  "Keep filter dropdowns to max 4 in the toolbar. If more are needed, use a Filter Drawer instead.",
                  "Make filter buttons turn black (filled) when active — a clear visual indicator of applied filters.",
                  "Always show the Export button in both modes — it's a persistent action not tied to filter state.",
                ]}
                donts={[
                  "Don't use 'Apply' to activate filters — filters should be instant. No confirm button.",
                  "Don't show chips during bulk mode — they create confusion with two active states simultaneously.",
                  "Don't use the Data Filter Bar for non-table contexts — it's specifically for tabular data.",
                  "Don't use pills (borderRadius 9999px) for chips — use borderRadius 4px (square) to distinguish from Badge component.",
                  "Don't place the search input on the left of filters — search should come first (after title) and filters follow.",
                  "Don't require page reload to apply filters — all filtering is client-side or instant API-based.",
                ]}
              />
            </div>
          )}
        </>)}

      </div>

      {/* Global Command Palette */}
      <CommandPalette open={cmdOpen} onClose={()=>setCmdOpen(false)}/>
    </div>
  );
}
