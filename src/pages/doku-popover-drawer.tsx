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
  wrnBg:"#FFFBF0", wrnTx:"#734A00", wrnBdr:"#FFD24A",
  errBg:"#FFF0F0", errTx:"#A0170F", errBdr:"#F76B68", err:"#B91C1C",
  infBg:"#F0F6FF", infTx:"#07469E", infBdr:"#6AABFD", inf:"#1D4ED8",
  sh:"0 1px 3px rgba(9,9,13,.08)",
  shMd:"0 4px 12px rgba(9,9,13,.10)",
  shLg:"0 8px 32px rgba(9,9,13,.16)",
};

const COMP_TABS = ["Popover","Drawer / Side Sheet"];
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
              <span style={{ color:col.tx, flexShrink:0 }}>·</span>{it}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// POPOVER COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
function Popover({ trigger, content, placement="bottom-start", width=240 }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  const placementStyles = {
    "bottom-start": { top:"calc(100% + 6px)", left:0 },
    "bottom-end":   { top:"calc(100% + 6px)", right:0 },
    "bottom":       { top:"calc(100% + 6px)", left:"50%", transform:"translateX(-50%)" },
    "top-start":    { bottom:"calc(100% + 6px)", left:0 },
    "top-end":      { bottom:"calc(100% + 6px)", right:0 },
  };

  return (
    <div ref={ref} style={{ position:"relative", display:"inline-block" }}>
      <div onClick={() => setOpen(o => !o)}>{trigger(open)}</div>
      {open && (
        <div style={{
          position:"absolute", zIndex:100, width,
          backgroundColor:C.bg, border:`1px solid ${C.bdr}`,
          borderRadius:8, boxShadow:C.shLg,
          animation:"popIn 120ms ease-out",
          ...placementStyles[placement],
        }}>
          {content(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}

// Trigger button helper
function TriggerBtn({ label, open, icon }) {
  return (
    <button style={{
      display:"flex", alignItems:"center", gap:6, padding:"7px 12px",
      fontSize:13, fontWeight:500, borderRadius:6, cursor:"pointer",
      border:`1px solid ${open ? C.black : C.bdr}`,
      backgroundColor: open ? C.bgS : C.bg,
      color:C.t1, fontFamily:"Inter,sans-serif",
      boxShadow: open ? `0 0 0 3px ${C.focusRing}` : "none",
      transition:"all 120ms",
    }}>
      {icon && <span style={{ fontSize:14 }}>{icon}</span>}
      {label}
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ marginLeft:2, transform:open?"rotate(180deg)":"none", transition:"transform 120ms" }}>
        <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

// Menu item helper
function MenuItem({ label, icon, shortcut, danger, onClick, dividerAfter }) {
  const [hov, setHov] = useState(false);
  return (
    <>
      <div onClick={onClick}
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 12px",
          cursor:"pointer", borderRadius:6, margin:"2px 4px",
          backgroundColor: hov ? C.bgS : "transparent",
          color: danger ? C.err : C.t1, transition:"background 80ms" }}>
        {icon && <span style={{ fontSize:14, width:18, textAlign:"center", flexShrink:0 }}>{icon}</span>}
        <span style={{ flex:1, fontSize:13 }}>{label}</span>
        {shortcut && <span style={{ fontSize:11, color:C.t3 }}>{shortcut}</span>}
      </div>
      {dividerAfter && <div style={{ height:1, backgroundColor:C.bdr, margin:"4px 0" }}/>}
    </>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// DRAWER COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
function Drawer({ open, onClose, side="right", size="md", title, subtitle, children, footer }) {
  const sizes = { sm:360, md:480, lg:600 };
  const w = sizes[size];

  const slideIn = side === "right"
    ? { transform: open ? "translateX(0)" : "translateX(100%)" }
    : { transform: open ? "translateX(0)" : "translateX(-100%)" };

  // Prevent body scroll when open
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  if (!open) return null;

  return (
    <div style={{ position:"fixed", inset:0, zIndex:200, display:"flex",
      justifyContent: side==="right" ? "flex-end" : "flex-start" }}>
      {/* Backdrop */}
      <div onClick={onClose} style={{
        position:"absolute", inset:0, backgroundColor:"rgba(9,9,13,.45)",
        animation:"fadeIn 200ms ease-out",
      }}/>
      {/* Panel */}
      <div style={{
        position:"relative", width:w, maxWidth:"100vw", height:"100%",
        backgroundColor:C.bg, display:"flex", flexDirection:"column",
        boxShadow: side==="right" ? "-8px 0 32px rgba(9,9,13,.16)" : "8px 0 32px rgba(9,9,13,.16)",
        transition:"transform 260ms cubic-bezier(.4,0,.2,1)",
        ...slideIn,
      }}>
        {/* Header */}
        <div style={{ padding:"20px 24px", borderBottom:`1px solid ${C.bdr}`, flexShrink:0 }}>
          <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:12 }}>
            <div>
              <div style={{ fontSize:16, fontWeight:700, color:C.t1, lineHeight:1.3 }}>{title}</div>
              {subtitle && <div style={{ fontSize:12, color:C.t3, marginTop:3 }}>{subtitle}</div>}
            </div>
            <button onClick={onClose} style={{
              width:32, height:32, borderRadius:6, border:`1px solid ${C.bdr}`,
              backgroundColor:C.bg, cursor:"pointer", display:"flex", alignItems:"center",
              justifyContent:"center", fontSize:16, color:C.t3, flexShrink:0,
              fontFamily:"Inter,sans-serif", transition:"all 100ms",
            }}>×</button>
          </div>
        </div>
        {/* Body */}
        <div style={{ flex:1, overflowY:"auto", padding:"24px" }}>
          {children}
        </div>
        {/* Footer */}
        {footer && (
          <div style={{ padding:"16px 24px", borderTop:`1px solid ${C.bdr}`, flexShrink:0, backgroundColor:C.bg }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

// Helper UI for drawer demos
function Btn({ label, variant="secondary", onClick, size="md" }) {
  const h = size==="sm" ? 32 : 38;
  const fs = size==="sm" ? 12 : 13;
  const styles = {
    primary:   { bg:C.black, color:"#fff", border:`1px solid ${C.black}` },
    secondary: { bg:C.bg, color:C.t1, border:`1px solid ${C.bdr}` },
    danger:    { bg:C.bg, color:C.err, border:`1px solid ${C.errBdr}` },
    ghost:     { bg:"transparent", color:C.t2, border:"1px solid transparent" },
  };
  const s = styles[variant];
  return (
    <button onClick={onClick} style={{
      height:h, padding:`0 ${size==="sm"?10:16}px`, fontSize:fs, fontWeight:500,
      borderRadius:6, cursor:"pointer", fontFamily:"Inter,sans-serif",
      backgroundColor:s.bg, color:s.color, border:s.border, transition:"all 100ms",
    }}>{label}</button>
  );
}

function FormField({ label, placeholder, value, type="text" }) {
  return (
    <div style={{ marginBottom:16 }}>
      <label style={{ display:"block", fontSize:12, fontWeight:600, color:C.t2, marginBottom:6 }}>{label}</label>
      <input type={type} defaultValue={value} placeholder={placeholder} style={{
        width:"100%", height:38, padding:"0 12px", fontSize:13, fontFamily:"Inter,sans-serif",
        border:`1px solid ${C.bdr}`, borderRadius:6, outline:"none", color:C.t1,
        backgroundColor:C.bg,
      }}/>
    </div>
  );
}

// Transaction detail content
function TxDetail() {
  return (
    <div>
      {/* Status badge */}
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:20 }}>
        <span style={{ fontSize:13, fontWeight:700, padding:"4px 10px", borderRadius:4,
          backgroundColor:C.sucBg, color:C.sucTx, border:`1px solid ${C.sucBdr}` }}>● Success</span>
        <span style={{ fontSize:12, color:C.t3 }}>28 Feb 2026 · 14:32 WIB</span>
      </div>
      {/* Amount */}
      <div style={{ marginBottom:20, padding:"16px", backgroundColor:C.bgS, borderRadius:8 }}>
        <div style={{ fontSize:11, color:C.t3, marginBottom:4, textTransform:"uppercase", letterSpacing:.5, fontWeight:600 }}>Amount</div>
        <div style={{ fontSize:28, fontWeight:700, color:C.t1 }}>IDR 1,500,000</div>
        <div style={{ fontSize:12, color:C.t3, marginTop:2 }}>After fee: IDR 1,485,750</div>
      </div>
      {/* Details */}
      {[
        ["Transaction ID","TRX-20260228-001842"],
        ["Payment Method","QRIS"],
        ["Customer","PT Maju Bersama"],
        ["Reference","INV-2024-0089"],
        ["Settlement","Expected 1 Mar 2026"],
        ["MDR","0.7%"],
      ].map(([k,v]) => (
        <div key={k} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0",
          borderBottom:`1px solid ${C.bdr}`, fontSize:13 }}>
          <span style={{ color:C.t3 }}>{k}</span>
          <span style={{ fontWeight:500, color:C.t1, fontFamily:k==="Transaction ID"?"monospace":"inherit", fontSize:k==="Transaction ID"?12:13 }}>{v}</span>
        </div>
      ))}
      {/* Timeline */}
      <div style={{ marginTop:20 }}>
        <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:12 }}>Timeline</div>
        {[
          { time:"14:32:01", label:"Payment initiated", done:true },
          { time:"14:32:03", label:"Payment gateway processing", done:true },
          { time:"14:32:05", label:"Payment confirmed", done:true },
          { time:"14:32:06", label:"Settlement queued", done:true },
        ].map((ev,i) => (
          <div key={i} style={{ display:"flex", gap:12, marginBottom:10 }}>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
              <div style={{ width:10, height:10, borderRadius:"50%", backgroundColor:ev.done?C.suc:C.bdrS, flexShrink:0, marginTop:3 }}/>
              {i < 3 && <div style={{ width:1, flex:1, backgroundColor:C.bdr, marginTop:3 }}/>}
            </div>
            <div style={{ paddingBottom:i<3?10:0 }}>
              <div style={{ fontSize:13, fontWeight:500, color:C.t1 }}>{ev.label}</div>
              <div style={{ fontSize:11, color:C.t3, marginTop:1 }}>{ev.time} WIB</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Filter panel content
function FilterPanel({ onClose }) {
  const [status, setStatus] = useState([]);
  const [method, setMethod] = useState([]);
  return (
    <div>
      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:12, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:10 }}>Status</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {["Success","Pending","Failed","Refunded"].map(s => (
            <button key={s} onClick={() => setStatus(p => p.includes(s) ? p.filter(x=>x!==s) : [...p,s])} style={{
              padding:"5px 12px", fontSize:12, fontWeight:500, borderRadius:6, cursor:"pointer",
              fontFamily:"Inter,sans-serif", transition:"all 100ms",
              border:`1px solid ${status.includes(s)?C.black:C.bdr}`,
              backgroundColor:status.includes(s)?C.black:C.bg,
              color:status.includes(s)?"#fff":C.t2,
            }}>{s}</button>
          ))}
        </div>
      </div>
      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:12, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:10 }}>Payment Method</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
          {["QRIS","VA BCA","VA Mandiri","Credit Card","GoPay","OVO"].map(m => (
            <button key={m} onClick={() => setMethod(p => p.includes(m) ? p.filter(x=>x!==m) : [...p,m])} style={{
              padding:"5px 12px", fontSize:12, fontWeight:500, borderRadius:6, cursor:"pointer",
              fontFamily:"Inter,sans-serif", transition:"all 100ms",
              border:`1px solid ${method.includes(m)?C.black:C.bdr}`,
              backgroundColor:method.includes(m)?C.black:C.bg,
              color:method.includes(m)?"#fff":C.t2,
            }}>{m}</button>
          ))}
        </div>
      </div>
      <div style={{ marginBottom:20 }}>
        <FormField label="Minimum amount (IDR)" placeholder="0" />
        <FormField label="Maximum amount (IDR)" placeholder="No limit" />
      </div>
      <div style={{ marginBottom:20 }}>
        <div style={{ fontSize:12, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:10 }}>Settlement account</div>
        <input placeholder="Search account…" style={{ width:"100%", height:36, padding:"0 12px", fontSize:13, fontFamily:"Inter,sans-serif", border:`1px solid ${C.bdr}`, borderRadius:6, outline:"none", color:C.t1 }}/>
      </div>
      {(status.length > 0 || method.length > 0) && (
        <div style={{ padding:"10px 12px", backgroundColor:C.bgS, borderRadius:6, fontSize:12, color:C.t2, marginBottom:8 }}>
          {status.length+method.length} filter{status.length+method.length>1?"s":""} active
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [comp, setComp] = useState("Popover");
  const [specTab, setSpecTab] = useState("Overview");

  // Popover playground
  const [popPlacement, setPopPlacement] = useState("bottom-start");
  const [popVariant, setPopVariant] = useState("menu");

  // Drawer playground
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerSide, setDrawerSide] = useState("right");
  const [drawerSize, setDrawerSize] = useState("md");
  const [drawerContent, setDrawerContent] = useState("transaction");
  const [drawerFooter, setDrawerFooter] = useState(true);

  useEffect(() => { setSpecTab("Overview"); }, [comp]);

  const drawerTitles = {
    transaction: { title:"Transaction Detail", subtitle:"TRX-20260228-001842" },
    filter:      { title:"Filter Transactions", subtitle:"Advanced filters" },
    form:        { title:"Edit Payment Link", subtitle:"Last edited 2 hours ago" },
  };

  return (
    <div style={{ fontFamily:"Inter,-apple-system,sans-serif", backgroundColor:C.bgS, minHeight:"100vh", color:C.t1, fontSize:14 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:${C.bdr};border-radius:4px}
        @keyframes popIn{from{opacity:0;transform:scale(.96) translateY(-4px)}to{opacity:1;transform:scale(1) translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        input::placeholder{color:${C.t3}}
      `}</style>

      {/* HEADER */}
      <div style={{ backgroundColor:C.black, color:"#fff", padding:"20px 32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:34, height:34, backgroundColor:C.accent, borderRadius:7,
            display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13 }}>DK</div>
          <div>
            <div style={{ fontWeight:700, fontSize:17, letterSpacing:"-.3px" }}>DOKU Design System</div>
            <div style={{ fontSize:11, color:"#8E8E9A", marginTop:2 }}>Popover · Drawer / Side Sheet — Component Spec v0.1</div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
            {["P1","Components 25–26 / 31"].map(l => (
              <span key={l} style={{ fontSize:11, fontWeight:600, padding:"3px 8px", borderRadius:4,
                backgroundColor:l==="P1"?"#363640":"#1E1E26", color:"#fff" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* COMPONENT SELECTOR */}
      <div style={{ backgroundColor:C.bg, borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex" }}>
        {COMP_TABS.map(t => (
          <button key={t} onClick={() => setComp(t)} style={{
            padding:"11px 20px", fontSize:14, fontWeight:600, border:"none", background:"none",
            cursor:"pointer", fontFamily:"Inter,sans-serif",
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

        {/* ══════════ POPOVER ══════════ */}
        {comp==="Popover" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Popover</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                Popovers are floating panels anchored to a trigger element. They display richer content than a Tooltip and require an explicit click to open and close. In DOKU Dashboard they power context menus on table rows, user profile dropdowns in the top nav, filter panels, and action menus on payment links.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"🖱️", title:"Click-triggered", desc:"Popovers open on click, not hover. This prevents accidental opens while moving the cursor across the page." },
                  { e:"📋", title:"Rich content", desc:"Unlike Tooltip, Popover can contain menus, forms, user info cards, or filter controls — any interactive content." },
                  { e:"🔒", title:"Focus-trapped", desc:"When a popover is open, clicking outside dismisses it. Escape key also closes it. Only one popover open at a time." },
                ].map(c => (
                  <div key={c.title} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16 }}>
                    <div style={{ fontSize:20, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontWeight:600, fontSize:13, marginBottom:6 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
              <Section title="Live examples — click each trigger">
                <Card style={{ display:"flex", gap:32, flexWrap:"wrap", alignItems:"flex-start" }}>
                  {/* Context menu */}
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.5, textTransform:"uppercase", marginBottom:8 }}>Context menu</div>
                    <Popover
                      trigger={open => <TriggerBtn label="Row actions" open={open} icon="⋯"/>}
                      content={close => (
                        <div style={{ padding:"4px 0" }}>
                          <MenuItem label="View detail" icon="👁" onClick={close}/>
                          <MenuItem label="Copy ID" icon="📋" shortcut="⌘C" onClick={close}/>
                          <MenuItem label="Download receipt" icon="⬇️" onClick={close} dividerAfter/>
                          <MenuItem label="Refund" icon="↩️" onClick={close} dividerAfter/>
                          <MenuItem label="Flag as fraud" icon="🚩" danger onClick={close}/>
                        </div>
                      )}
                    />
                  </div>
                  {/* User profile */}
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.5, textTransform:"uppercase", marginBottom:8 }}>User profile</div>
                    <Popover width={260}
                      trigger={open => (
                        <button style={{ display:"flex", alignItems:"center", gap:8, padding:"5px 10px",
                          border:`1px solid ${open?C.black:C.bdr}`, borderRadius:6, cursor:"pointer",
                          backgroundColor:open?C.bgS:C.bg, fontFamily:"Inter,sans-serif" }}>
                          <div style={{ width:28, height:28, borderRadius:"50%", backgroundColor:C.black,
                            color:"#fff", fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" }}>AB</div>
                          <span style={{ fontSize:13, fontWeight:500 }}>Andi Budiman</span>
                          <svg width="10" height="10" viewBox="0 0 12 12" fill="none" style={{ transform:open?"rotate(180deg)":"none", transition:"transform 120ms" }}>
                            <path d="M2 4l4 4 4-4" stroke={C.t3} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                      )}
                      content={close => (
                        <div>
                          <div style={{ padding:"14px 16px", borderBottom:`1px solid ${C.bdr}` }}>
                            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                              <div style={{ width:36, height:36, borderRadius:"50%", backgroundColor:C.black,
                                color:"#fff", fontSize:13, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center" }}>AB</div>
                              <div>
                                <div style={{ fontSize:13, fontWeight:600 }}>Andi Budiman</div>
                                <div style={{ fontSize:11, color:C.t3 }}>andi@tokomerch.id</div>
                                <div style={{ fontSize:11, color:C.t3, marginTop:1 }}>Admin · PT Toko Merch</div>
                              </div>
                            </div>
                          </div>
                          <div style={{ padding:"4px 0" }}>
                            <MenuItem label="Account settings" icon="⚙️" onClick={close}/>
                            <MenuItem label="Switch merchant" icon="🔄" onClick={close}/>
                            <MenuItem label="API keys" icon="🔑" onClick={close} dividerAfter/>
                            <MenuItem label="Sign out" icon="→" danger onClick={close}/>
                          </div>
                        </div>
                      )}
                    />
                  </div>
                  {/* Info popover */}
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.5, textTransform:"uppercase", marginBottom:8 }}>Rich info</div>
                    <Popover width={280}
                      trigger={open => (
                        <button style={{ width:24, height:24, borderRadius:"50%", border:`1px solid ${open?C.black:C.bdr}`,
                          backgroundColor:open?C.bgS:C.bg, cursor:"pointer", fontSize:12, fontWeight:700,
                          color:C.t2, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Inter,sans-serif" }}>?</button>
                      )}
                      content={close => (
                        <div style={{ padding:"14px 16px" }}>
                          <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>MDR (Merchant Discount Rate)</div>
                          <div style={{ fontSize:12, color:C.t2, lineHeight:1.6, marginBottom:10 }}>
                            MDR is the fee charged per transaction, expressed as a percentage of the transaction value. It covers payment gateway costs, fraud detection, and settlement services.
                          </div>
                          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:10 }}>
                            {[["QRIS","0.7%"],["Credit Card","2.5%"],["VA","IDR 4,000"],["GoPay","2.0%"]].map(([m,r]) => (
                              <div key={m} style={{ backgroundColor:C.bgS, borderRadius:6, padding:"8px 10px" }}>
                                <div style={{ fontSize:11, color:C.t3 }}>{m}</div>
                                <div style={{ fontSize:13, fontWeight:600 }}>{r}</div>
                              </div>
                            ))}
                          </div>
                          <button onClick={close} style={{ fontSize:12, fontWeight:600, color:C.inf,
                            background:"none", border:"none", cursor:"pointer", padding:0, fontFamily:"Inter,sans-serif" }}>
                            View full rate sheet →
                          </button>
                        </div>
                      )}
                    />
                  </div>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Placement</div>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                    {["bottom-start","bottom-end","bottom","top-start","top-end"].map(p => (
                      <Chip key={p} label={p} active={popPlacement===p} onClick={() => setPopPlacement(p)}/>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Content type</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["menu","info","form"].map(v => <Chip key={v} label={v} active={popVariant===v} onClick={() => setPopVariant(v)}/>)}
                  </div>
                </div>
              </div>
              <Card style={{ display:"flex", justifyContent:"center", minHeight:200, alignItems:popPlacement.startsWith("top")?"flex-end":"flex-start", paddingTop:popPlacement.startsWith("top")?80:40 }}>
                <Popover placement={popPlacement} width={popVariant==="info"?280:220}
                  trigger={open => <TriggerBtn label="Open popover" open={open}/>}
                  content={close => (
                    <div>
                      {popVariant==="menu" && (
                        <div style={{ padding:"4px 0" }}>
                          <MenuItem label="Edit" icon="✏️" onClick={close}/>
                          <MenuItem label="Duplicate" icon="📄" onClick={close}/>
                          <MenuItem label="Export" icon="⬇️" onClick={close} dividerAfter/>
                          <MenuItem label="Delete" icon="🗑" danger onClick={close}/>
                        </div>
                      )}
                      {popVariant==="info" && (
                        <div style={{ padding:"14px 16px" }}>
                          <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>Settlement cycle</div>
                          <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>Funds are settled to your registered bank account within T+1 business days after transaction confirmation.</div>
                          <button onClick={close} style={{ marginTop:10, fontSize:12, fontWeight:600, color:C.inf, background:"none", border:"none", cursor:"pointer", padding:0, fontFamily:"Inter,sans-serif" }}>Learn more →</button>
                        </div>
                      )}
                      {popVariant==="form" && (
                        <div style={{ padding:"14px 16px" }}>
                          <div style={{ fontSize:13, fontWeight:700, marginBottom:12 }}>Quick note</div>
                          <textarea placeholder="Add a note to this transaction…" style={{ width:"100%", height:80, padding:"8px 10px", fontSize:12, fontFamily:"Inter,sans-serif", border:`1px solid ${C.bdr}`, borderRadius:6, outline:"none", resize:"none", color:C.t1 }}/>
                          <div style={{ display:"flex", justifyContent:"flex-end", gap:6, marginTop:10 }}>
                            <Btn label="Cancel" variant="ghost" size="sm" onClick={close}/>
                            <Btn label="Save" variant="primary" size="sm" onClick={close}/>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                />
              </Card>
              <div style={{ marginTop:12, fontSize:12, color:C.t3 }}>Placement: <strong>{popPlacement}</strong> · Content: <strong>{popVariant}</strong></div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                <div style={{ position:"relative", display:"inline-block" }}>
                  <TriggerBtn label="Row actions" open={true} icon="⋯"/>
                  <div style={{ position:"absolute", top:"calc(100% + 6px)", left:0, width:200,
                    backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, boxShadow:C.shLg, zIndex:10 }}>
                    <div style={{ padding:"4px 0" }}>
                      <MenuItem label="View detail" icon="👁"/>
                      <MenuItem label="Copy ID" icon="📋" shortcut="⌘C"/>
                      <MenuItem label="Refund" icon="↩️" dividerAfter/>
                      <MenuItem label="Delete" icon="🗑" danger/>
                    </div>
                  </div>
                </div>
                <div style={{ flex:1, minWidth:280 }}>
                  <AnatomyRow items={[
                    { n:"①", name:"Trigger", spec:"Any clickable element — button, icon, avatar, row. Receives open/closed state to show focus ring and active bg." },
                    { n:"②", name:"Anchor gap", spec:"6px between trigger bottom and panel top. Ensures the panel doesn't feel stuck to the trigger." },
                    { n:"③", name:"Panel container", spec:"bg #FFFFFF, border 1px bdr, border-radius 8px, box-shadow shLg (0 8px 32px rgba(9,9,13,.16)). Min-width 180px, max-width 320px." },
                    { n:"④", name:"Menu item", spec:"padding 8px 12px, margin 2px 4px, border-radius 6px. Hover: bgS. Font: 13px / 400. Icon: 14px, 18px fixed width for alignment." },
                    { n:"⑤", name:"Divider", spec:"1px solid bdr. margin 4px 0. Separates logical groups of actions." },
                    { n:"⑥", name:"Destructive item", spec:"color: err (#B91C1C). Still uses bgS on hover — no red background. Icon inherits color." },
                    { n:"⑦", name:"Shortcut label", spec:"fontSize 11px, color t3. Right-aligned. Shows keyboard shortcut for power users." },
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants — Live</h2>
              <Section title="Context menu — table row actions" desc="Right-click or ⋯ button on a row. Contains view, copy, export, and danger actions.">
                <Card style={{ display:"inline-flex", gap:12 }}>
                  <Popover trigger={open => <TriggerBtn label="⋯ Row actions" open={open}/>}
                    content={close => (
                      <div style={{ padding:"4px 0" }}>
                        <MenuItem label="View detail" icon="👁" onClick={close}/>
                        <MenuItem label="Copy transaction ID" icon="📋" onClick={close}/>
                        <MenuItem label="Download receipt" icon="⬇️" onClick={close} dividerAfter/>
                        <MenuItem label="Request refund" icon="↩️" onClick={close} dividerAfter/>
                        <MenuItem label="Flag as suspicious" icon="🚩" danger onClick={close}/>
                      </div>
                    )}
                  />
                </Card>
              </Section>
              <Section title="Sort menu — table column header" desc="Inline sort options from a column header click.">
                <Card style={{ display:"inline-flex" }}>
                  <Popover trigger={open => <TriggerBtn label="Amount ↕" open={open}/>}
                    content={close => (
                      <div style={{ padding:"4px 0" }}>
                        <MenuItem label="Sort ascending" icon="↑" onClick={close}/>
                        <MenuItem label="Sort descending" icon="↓" onClick={close}/>
                        <MenuItem label="Clear sort" icon="✕" onClick={close}/>
                      </div>
                    )}
                  />
                </Card>
              </Section>
              <Section title="Rich info — financial term explainer" desc="? icon next to form labels. Explains MDR, settlement cycle, NPWP.">
                <Card style={{ display:"inline-flex" }}>
                  <Popover width={280}
                    trigger={open => (
                      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                        <span style={{ fontSize:13, color:C.t2 }}>Settlement fee</span>
                        <button style={{ width:18, height:18, borderRadius:"50%", border:`1px solid ${open?C.black:C.bdr}`,
                          backgroundColor:open?C.bgS:C.bg, cursor:"pointer", fontSize:10, fontWeight:700, color:C.t3,
                          display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Inter,sans-serif" }}>?</button>
                      </div>
                    )}
                    content={close => (
                      <div style={{ padding:"14px 16px" }}>
                        <div style={{ fontSize:13, fontWeight:700, marginBottom:6 }}>Settlement fee</div>
                        <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>A fixed fee of IDR 4,000 or 0.3% (whichever is higher) deducted from each settlement batch.</div>
                      </div>
                    )}
                  />
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Popover</h2>
              <TokenTable rows={[
                ["popover.bg",               "#FFFFFF",                      "Panel background"],
                ["popover.border",           "1px solid #E2E2E6",            "bdr"],
                ["popover.radius",           "8px",                          "radius-lg"],
                ["popover.shadow",           "0 8px 32px rgba(9,9,13,.16)", "shLg — stronger than card"],
                ["popover.min-width",        "180px",                        "Prevents very narrow menus"],
                ["popover.max-width",        "320px",                        "Info/form popovers"],
                ["popover.anchor-gap",       "6px",                          "Space between trigger and panel"],
                ["popover.z-index",          "100",                          "Above page, below Drawer/Modal"],
                ["popover.animation",        "popIn 120ms ease-out",         "Scale + translate-y fade-in"],
                ["popover.item.padding.x",   "12px",                         ""],
                ["popover.item.padding.y",   "8px",                          ""],
                ["popover.item.margin",      "2px 4px",                      "Inset from panel edge"],
                ["popover.item.radius",      "6px",                          "radius-md"],
                ["popover.item.hover.bg",    "#F7F7F8",                      "bgS"],
                ["popover.item.font-size",   "13px",                         ""],
                ["popover.item.icon.width",  "18px",                         "Fixed — keeps text aligned"],
                ["popover.item.icon.size",   "14px",                         ""],
                ["popover.item.danger.color","#B91C1C",                      "err — no red bg on hover"],
                ["popover.divider.color",    "#E2E2E6",                      "bdr"],
                ["popover.divider.margin",   "4px 0",                        ""],
                ["popover.shortcut.size",    "11px",                         ""],
                ["popover.shortcut.color",   "#8E8E9A",                      "t3"],
                ["popover.header.padding",   "14px 16px",                    "Rich / info variant"],
                ["popover.header.font-size", "13px",                         "fontWeight 700"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Popover</h2>
              <DoDont
                dos={[
                  "Open popovers on click — never on hover. Hover triggers are for Tooltips only.",
                  "Close the popover when the user clicks outside or presses Escape.",
                  "Use dividers to separate logical groups of actions (view/copy vs. destructive).",
                  "Keep menus under 8 items. If more, consider a Drawer with a searchable list.",
                  "Always put destructive actions last, separated by a divider.",
                  "Use fixed icon width (18px) to align all menu item labels perfectly.",
                ]}
                donts={[
                  "Don't use Popover for content that needs more than 320px — use a Drawer instead.",
                  "Don't open multiple popovers at the same time. Opening a new one should close the previous.",
                  "Don't put primary CTAs inside a popover — they should be visible on the page.",
                  "Don't use red background on destructive hover — red text on neutral hover is sufficient.",
                  "Don't use Popover for confirmation dialogs — use a Modal with explicit Confirm/Cancel.",
                  "Don't animate with complex transitions — keep it fast: 120ms scale + fade is enough.",
                ]}
              />
            </div>
          )}
        </>)}


        {/* ══════════ DRAWER ══════════ */}
        {comp==="Drawer / Side Sheet" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Drawer / Side Sheet</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                Drawers are full-height panels that slide in from the side of the viewport. They keep the user in context while showing detailed information or capturing form input — without the full interruption of a Modal. In DOKU Dashboard, Drawers power transaction detail panels, advanced filter panels, and edit forms for payment links and API keys.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"📋", title:"Transaction detail", desc:"Right drawer shows full transaction info — status, amount, timeline, customer — without leaving the transactions list." },
                  { e:"🔽", title:"Filter panel", desc:"Advanced filters that don't fit in the toolbar (>4 filters, range inputs, dependent selects) live in a right-side filter drawer." },
                  { e:"✏️", title:"Edit form", desc:"Inline editing of Payment Links, webhooks, or API key settings. Form drawer keeps the list visible behind the backdrop." },
                ].map(c => (
                  <div key={c.title} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16 }}>
                    <div style={{ fontSize:20, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontWeight:600, fontSize:13, marginBottom:6 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
              <Section title="Open a drawer — click any example below">
                <Card style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                  {[
                    { label:"Transaction detail →", content:"transaction", size:"md" },
                    { label:"Filter panel →", content:"filter", size:"md" },
                    { label:"Edit form →", content:"form", size:"sm" },
                  ].map(ex => (
                    <Btn key={ex.content} label={ex.label} onClick={() => {
                      setDrawerContent(ex.content);
                      setDrawerSize(ex.size);
                      setDrawerSide("right");
                      setDrawerFooter(true);
                      setDrawerOpen(true);
                    }}/>
                  ))}
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Side</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["right","left"].map(s => <Chip key={s} label={s} active={drawerSide===s} onClick={() => setDrawerSide(s)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Size</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {[["sm","SM 360px"],["md","MD 480px"],["lg","LG 600px"]].map(([v,l]) => (
                      <Chip key={v} label={l} active={drawerSize===v} onClick={() => setDrawerSize(v)}/>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Content</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["transaction","filter","form"].map(c => <Chip key={c} label={c} active={drawerContent===c} onClick={() => setDrawerContent(c)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Footer</div>
                  <div style={{ display:"flex", gap:6 }}>
                    <Chip label="Show footer" active={drawerFooter} onClick={() => setDrawerFooter(v=>!v)}/>
                  </div>
                </div>
              </div>
              <Card>
                <Btn label="Open Drawer" variant="primary" onClick={() => setDrawerOpen(true)}/>
                <span style={{ fontSize:12, color:C.t3, marginLeft:12 }}>
                  {drawerSide} · {drawerSize} · {drawerContent} content
                </span>
              </Card>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap" }}>
                {/* Static anatomy diagram */}
                <div style={{ flex:1, minWidth:280, border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden", height:360, position:"relative", backgroundColor:C.bgS }}>
                  <div style={{ position:"absolute", inset:0, backgroundColor:"rgba(9,9,13,.2)" }}/>
                  <div style={{ position:"absolute", top:0, right:0, bottom:0, width:280,
                    backgroundColor:C.bg, borderLeft:`1px solid ${C.bdr}`, display:"flex", flexDirection:"column" }}>
                    {/* Header */}
                    <div style={{ padding:"14px 16px", borderBottom:`1px solid ${C.bdr}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <div>
                        <div style={{ fontSize:13, fontWeight:700 }}>Transaction Detail</div>
                        <div style={{ fontSize:11, color:C.t3 }}>TRX-001</div>
                      </div>
                      <div style={{ width:26, height:26, border:`1px solid ${C.bdr}`, borderRadius:5,
                        display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, color:C.t3 }}>×</div>
                    </div>
                    {/* Body */}
                    <div style={{ flex:1, padding:"14px 16px", overflowY:"hidden" }}>
                      {[80,60,100,60,60].map((w,i) => (
                        <div key={i} style={{ height:10, width:`${w}%`, backgroundColor:C.bgM, borderRadius:4, marginBottom:10 }}/>
                      ))}
                    </div>
                    {/* Footer */}
                    <div style={{ padding:"12px 16px", borderTop:`1px solid ${C.bdr}`, display:"flex", gap:8, justifyContent:"flex-end" }}>
                      <div style={{ height:30, width:70, backgroundColor:C.bgM, borderRadius:6 }}/>
                      <div style={{ height:30, width:90, backgroundColor:C.black, borderRadius:6 }}/>
                    </div>
                  </div>
                </div>
                <div style={{ flex:1, minWidth:280 }}>
                  <AnatomyRow items={[
                    { n:"①", name:"Backdrop", spec:"position fixed, inset 0. backgroundColor rgba(9,9,13,.45). Clicking it closes the drawer. animation: fadeIn 200ms." },
                    { n:"②", name:"Panel", spec:"position fixed. Side: right or left. Width: SM 360px, MD 480px, LG 600px. Height 100%. box-shadow: ±8px 0 32px rgba(9,9,13,.16)." },
                    { n:"③", name:"Header", spec:"padding 20px 24px. borderBottom 1px bdr. flexShrink 0 — never scrolls. Contains title (16px/700), subtitle (12px/t3), and × close button." },
                    { n:"④", name:"Close button", spec:"32×32px. border 1px bdr, radius 6px. × character. Top-right corner. Also closes on Esc key." },
                    { n:"⑤", name:"Body", spec:"flex 1, overflowY auto. padding 24px. Contains all scrollable content — detail rows, filter controls, form fields." },
                    { n:"⑥", name:"Footer (optional)", spec:"padding 16px 24px. borderTop 1px bdr. flexShrink 0 — sticks to bottom. Contains action buttons. Right-aligned: Cancel + Primary CTA." },
                    { n:"⑦", name:"Slide transition", spec:"transform: translateX(100%) → translateX(0). Duration: 260ms. Easing: cubic-bezier(.4,0,.2,1). Matches Material motion spec." },
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants — Live</h2>
              <Section title="Transaction detail — right, MD" desc="Most common pattern. Slides from right, shows full transaction breakdown with timeline.">
                <Card style={{ display:"flex", gap:8 }}>
                  <Btn label="Open transaction detail" onClick={() => { setDrawerContent("transaction"); setDrawerSize("md"); setDrawerSide("right"); setDrawerFooter(true); setDrawerOpen(true); }}/>
                </Card>
              </Section>
              <Section title="Advanced filter panel — right, MD" desc="Triggered by a 'Filter' button in the table toolbar. Contains status chips, method checkboxes, amount range.">
                <Card style={{ display:"flex", gap:8 }}>
                  <Btn label="Open filter panel" onClick={() => { setDrawerContent("filter"); setDrawerSize("md"); setDrawerSide("right"); setDrawerFooter(true); setDrawerOpen(true); }}/>
                </Card>
              </Section>
              <Section title="Edit form — right, SM" desc="Compact drawer for editing a single entity. Narrower than detail — 360px. Contains form fields and Save/Cancel footer.">
                <Card style={{ display:"flex", gap:8 }}>
                  <Btn label="Open edit form" onClick={() => { setDrawerContent("form"); setDrawerSize("sm"); setDrawerSide("right"); setDrawerFooter(true); setDrawerOpen(true); }}/>
                </Card>
              </Section>
              <Section title="Left-side drawer" desc="Used for mobile navigation or secondary panel patterns. Rare in dashboard context.">
                <Card style={{ display:"flex", gap:8 }}>
                  <Btn label="Open from left" onClick={() => { setDrawerContent("transaction"); setDrawerSize("md"); setDrawerSide("left"); setDrawerFooter(false); setDrawerOpen(true); }}/>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Drawer</h2>
              <TokenTable rows={[
                ["drawer.width.sm",           "360px",                            "Compact form / settings"],
                ["drawer.width.md",           "480px",                            "Default — detail / filter"],
                ["drawer.width.lg",           "600px",                            "Wide — complex forms"],
                ["drawer.bg",                 "#FFFFFF",                          "Panel surface"],
                ["drawer.shadow.right",       "-8px 0 32px rgba(9,9,13,.16)",    "Right-side shadow"],
                ["drawer.shadow.left",        "8px 0 32px rgba(9,9,13,.16)",     "Left-side shadow"],
                ["drawer.transition",         "260ms cubic-bezier(.4,0,.2,1)",    "Slide animation"],
                ["drawer.backdrop.color",     "rgba(9,9,13,.45)",                 "Overlay behind panel"],
                ["drawer.backdrop.animation", "fadeIn 200ms ease-out",            ""],
                ["drawer.z-index",            "200",                              "Above Popover (100), below Alert"],
                ["drawer.header.padding",     "20px 24px",                        ""],
                ["drawer.header.border",      "1px solid #E2E2E6",                "bdr"],
                ["drawer.header.title.size",  "16px",                             "fontWeight 700"],
                ["drawer.header.subtitle.size","12px",                            "color t3"],
                ["drawer.close.size",         "32px",                             "Width and height"],
                ["drawer.close.radius",       "6px",                              "radius-md"],
                ["drawer.body.padding",       "24px",                             "Scrollable area"],
                ["drawer.footer.padding",     "16px 24px",                        ""],
                ["drawer.footer.border",      "1px solid #E2E2E6",                "bdr — top border"],
                ["drawer.footer.bg",          "#FFFFFF",                          "Opaque — hides scrolled content"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Drawer</h2>
              <DoDont
                dos={[
                  "Use Drawer when the user needs to see list context while viewing detail — e.g., transaction list + detail side-by-side.",
                  "Always include a close button (×) in the header AND support Esc key to close.",
                  "Stick the footer to the bottom — never let action buttons scroll out of view inside the drawer.",
                  "Use SM (360px) for simple edit forms. MD (480px) for detail panels. LG (600px) for complex multi-section forms.",
                  "Show a loading skeleton in the body while the drawer content is fetching.",
                  "For filter drawers, show a badge on the trigger button indicating how many filters are active.",
                ]}
                donts={[
                  "Don't use Drawer for confirmation dialogs — use a Modal. Drawers are for detail/form, not decisions.",
                  "Don't open a Drawer from inside another Drawer — stack complexity belongs in a full page.",
                  "Don't put critical page-level actions in a Drawer footer — they should live on the main page.",
                  "Don't use Drawer on mobile for primary navigation — use a dedicated bottom sheet or full-page nav.",
                  "Don't skip the backdrop — without it, users lose spatial context of where the drawer came from.",
                  "Don't animate body content separately from the panel — the whole panel slides as one unit.",
                ]}
              />
            </div>
          )}
        </>)}

      </div>

      {/* ── DRAWER INSTANCE ── */}
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        side={drawerSide}
        size={drawerSize}
        title={drawerTitles[drawerContent]?.title}
        subtitle={drawerTitles[drawerContent]?.subtitle}
        footer={drawerFooter ? (
          <div style={{ display:"flex", justifyContent:"flex-end", gap:8 }}>
            {drawerContent==="transaction" ? (
              <>
                <Btn label="Download PDF" variant="secondary" onClick={() => setDrawerOpen(false)}/>
                <Btn label="Request refund" variant="primary" onClick={() => setDrawerOpen(false)}/>
              </>
            ) : drawerContent==="filter" ? (
              <>
                <Btn label="Clear all" variant="ghost" onClick={() => setDrawerOpen(false)}/>
                <Btn label="Apply filters" variant="primary" onClick={() => setDrawerOpen(false)}/>
              </>
            ) : (
              <>
                <Btn label="Cancel" variant="secondary" onClick={() => setDrawerOpen(false)}/>
                <Btn label="Save changes" variant="primary" onClick={() => setDrawerOpen(false)}/>
              </>
            )}
          </div>
        ) : null}
      >
        {drawerContent==="transaction" && <TxDetail/>}
        {drawerContent==="filter" && <FilterPanel onClose={() => setDrawerOpen(false)}/>}
        {drawerContent==="form" && (
          <div>
            <FormField label="Link name" value="Flash Sale Jan 2025"/>
            <FormField label="Amount (IDR)" value="150000"/>
            <FormField label="Expiry date" placeholder="DD MMM YYYY"/>
            <FormField label="Max uses" value="500"/>
            <div style={{ marginBottom:16 }}>
              <label style={{ display:"block", fontSize:12, fontWeight:600, color:C.t2, marginBottom:6 }}>Description</label>
              <textarea defaultValue="Special discount for flash sale customers" style={{ width:"100%", height:80, padding:"8px 12px", fontSize:13, fontFamily:"Inter,sans-serif", border:`1px solid ${C.bdr}`, borderRadius:6, outline:"none", resize:"none", color:C.t1 }}/>
            </div>
            <div style={{ padding:"12px 14px", backgroundColor:C.wrnBg, border:`1px solid ${C.wrnBdr}`, borderRadius:6, fontSize:12, color:C.wrnTx }}>
              Editing an active payment link may affect in-progress transactions.
            </div>
          </div>
        )}
      </Drawer>

    </div>
  );
}
