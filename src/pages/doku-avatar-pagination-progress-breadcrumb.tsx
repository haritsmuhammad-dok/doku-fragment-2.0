import { useState, useEffect } from "react";

// ─── TOKENS ──────────────────────────────────────────────────────────────────
const C = {
  black:"#09090D", near:"#1E1E26",
  t1:"#09090D", t2:"#52525E", t3:"#8E8E9A", t4:"#ABABB5",
  bg:"#FFFFFF", bgS:"#F7F7F8", bgM:"#F0F0F2",
  bdr:"#E2E2E6", bdrS:"#C8C8CF",
  accent:"#E1251B", danger:"#B91C1C",
  sucBg:"#F0FBF6", sucTx:"#005535", sucBdr:"#4AB98A", suc:"#008856",
  wrnBg:"#FFFBF0", wrnTx:"#734A00", wrnBdr:"#FFD24A", wrn:"#F5A800",
  errBg:"#FFF0F0", errTx:"#A0170F", errBdr:"#F76B68", err:"#B91C1C",
  infBg:"#F0F6FF", infTx:"#07469E", infBdr:"#6AABFD", inf:"#1A78F0",
  sh:"0 1px 3px rgba(9,9,13,.08)",
  shMd:"0 4px 12px rgba(9,9,13,.10)",
};

const COMP_TABS = ["Avatar","Pagination","Progress Bar","Breadcrumb"];
const SPEC_TABS = ["Overview","Playground","Anatomy","Variants","Tokens","Do / Don't"];

// ─── SHARED UI ────────────────────────────────────────────────────────────────
function Chip({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{ padding:"5px 12px", fontSize:12, fontWeight:active?600:400, borderRadius:6, cursor:"pointer", border:`1px solid ${active?C.black:C.bdr}`, backgroundColor:active?C.black:C.bg, color:active?"#fff":C.t2, fontFamily:"Inter,sans-serif", transition:"all 100ms" }}>{label}</button>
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
  return <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16, boxShadow:C.sh, ...style }}>{children}</div>;
}
function TokenTable({ rows }) {
  return (
    <div style={{ border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden" }}>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead><tr style={{ backgroundColor:C.bgS }}>{["Token","Value","Notes"].map(h=><th key={h} style={{ padding:"8px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase" }}>{h}</th>)}</tr></thead>
        <tbody>{rows.map(([tok,val,note],i)=>(
          <tr key={i} style={{ borderTop:`1px solid ${C.bdr}`, backgroundColor:i%2===0?C.bg:C.bgS }}>
            <td style={{ padding:"8px 14px", fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:C.t1 }}>{tok}</td>
            <td style={{ padding:"8px 14px", fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:C.accent }}>{val}</td>
            <td style={{ padding:"8px 14px", fontSize:12, color:C.t2 }}>{note}</td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}
function DoDont({ dos, donts }) {
  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
      {[["✅ Do",dos,"#005535","#F0FBF6","#4AB98A"],["❌ Don't",donts,"#A0170F","#FFF0F0","#F76B68"]].map(([label,items,tc,bg,bc])=>(
        <div key={label} style={{ backgroundColor:bg, border:`1px solid ${bc}`, borderRadius:8, padding:16 }}>
          <div style={{ fontSize:12, fontWeight:700, color:tc, marginBottom:10 }}>{label}</div>
          {items.map((t,i)=><div key={i} style={{ fontSize:12, color:C.t1, marginBottom:8, lineHeight:1.6, paddingLeft:8, borderLeft:`2px solid ${bc}` }}>{t}</div>)}
        </div>
      ))}
    </div>
  );
}
function AnatomyRow({ items }) {
  return items.map(a=>(
    <div key={a.n} style={{ display:"flex", gap:10, marginBottom:12 }}>
      <span style={{ width:22, height:22, borderRadius:11, backgroundColor:C.accent, color:"#fff", fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{a.n}</span>
      <div>
        <div style={{ fontSize:13, fontWeight:600 }}>{a.name}</div>
        <div style={{ fontSize:12, color:C.t3, lineHeight:1.5 }}>{a.spec}</div>
      </div>
    </div>
  ));
}

// ─── AVATAR COMPONENT ─────────────────────────────────────────────────────────
const AVATAR_SIZES = { xs:24, sm:32, md:40, lg:48, xl:64 };
const AVATAR_FONT  = { xs:9,  sm:11, md:13, lg:15, xl:20 };
const AVATAR_COLORS = [
  ["#FFF0F0","#B91C1C"],["#FFFBF0","#734A00"],["#F0FBF6","#005535"],
  ["#F0F6FF","#07469E"],["#F5F0FF","#5B21B6"],["#F0F0F2","#52525E"],
];
function getInitials(name) {
  const p = name.trim().split(" ");
  return p.length >= 2 ? (p[0][0]+p[p.length-1][0]).toUpperCase() : p[0].slice(0,2).toUpperCase();
}
function getAvatarColor(name) {
  let h=0; for(let c of name) h=(h*31+c.charCodeAt(0))%AVATAR_COLORS.length;
  return AVATAR_COLORS[h];
}

function Avatar({ name="User", src, size="md", status, shape="circle", badge }) {
  const sz = AVATAR_SIZES[size] || 40;
  const fs = AVATAR_FONT[size] || 13;
  const radius = shape==="square" ? Math.round(sz*0.22) : sz/2;
  const [bg,tx] = getAvatarColor(name);
  const initials = getInitials(name);
  const statusColors = { online:C.suc, offline:C.t4, busy:C.err, away:C.wrn };
  const statusSz = sz <= 32 ? 8 : sz <= 48 ? 10 : 12;

  return (
    <div style={{ position:"relative", display:"inline-flex", flexShrink:0 }}>
      <div style={{ width:sz, height:sz, borderRadius:radius, backgroundColor:bg, border:`1.5px solid ${C.bdr}`, display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden", flexShrink:0 }}>
        {src ? (
          <img src={src} alt={name} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
        ) : (
          <span style={{ fontSize:fs, fontWeight:700, color:tx, letterSpacing:-.3, userSelect:"none" }}>{initials}</span>
        )}
      </div>
      {status && (
        <div style={{ position:"absolute", bottom:0, right:0, width:statusSz, height:statusSz, borderRadius:"50%", backgroundColor:statusColors[status]||C.t4, border:`2px solid #fff` }}/>
      )}
      {badge !== undefined && (
        <div style={{ position:"absolute", top:-4, right:-4, minWidth:16, height:16, borderRadius:8, backgroundColor:C.accent, border:"2px solid #fff", display:"flex", alignItems:"center", justifyContent:"center", padding:"0 3px" }}>
          <span style={{ fontSize:9, fontWeight:700, color:"#fff", lineHeight:1 }}>{badge > 99 ? "99+" : badge}</span>
        </div>
      )}
    </div>
  );
}

function AvatarGroup({ names=[], size="md", max=4 }) {
  const sz = AVATAR_SIZES[size] || 40;
  const overlap = Math.round(sz * 0.3);
  const visible = names.slice(0, max);
  const rest = names.length - max;
  return (
    <div style={{ display:"flex", alignItems:"center" }}>
      {visible.map((name,i) => (
        <div key={i} style={{ marginLeft: i===0?0:-overlap, zIndex:visible.length-i }}>
          <Avatar name={name} size={size}/>
        </div>
      ))}
      {rest > 0 && (
        <div style={{ marginLeft:-overlap, zIndex:0, width:sz, height:sz, borderRadius:sz/2, backgroundColor:C.bgM, border:`1.5px solid ${C.bdr}`, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <span style={{ fontSize:AVATAR_FONT[size]-1, fontWeight:700, color:C.t2 }}>+{rest}</span>
        </div>
      )}
    </div>
  );
}

// ─── PAGINATION ───────────────────────────────────────────────────────────────
function Pagination({ total=1, current=1, onChange, siblings=1, variant="numbered" }) {
  const pages = [];
  const delta = siblings;
  const left = Math.max(2, current - delta);
  const right = Math.min(total - 1, current + delta);

  pages.push(1);
  if (left > 2) pages.push("...");
  for (let i = left; i <= right; i++) pages.push(i);
  if (right < total - 1) pages.push("...");
  if (total > 1) pages.push(total);

  const btnStyle = (active, disabled) => ({
    minWidth:34, height:34, borderRadius:6, border:`1px solid ${active?C.black:C.bdr}`,
    backgroundColor:active?C.black:C.bg, color:active?"#fff":disabled?C.t4:C.t1,
    display:"flex", alignItems:"center", justifyContent:"center",
    fontSize:13, fontWeight:active?600:400, cursor:disabled?"default":"pointer",
    fontFamily:"Inter,sans-serif", transition:"all 100ms", padding:"0 4px",
    pointerEvents:disabled?"none":"auto",
  });

  if (variant === "simple") {
    return (
      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
        <button onClick={()=>onChange(current-1)} disabled={current===1} style={btnStyle(false, current===1)}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 11L5 7l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <span style={{ fontSize:13, color:C.t2, minWidth:80, textAlign:"center" }}>Page {current} of {total}</span>
        <button onClick={()=>onChange(current+1)} disabled={current===total} style={btnStyle(false, current===total)}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
      </div>
    );
  }

  return (
    <div style={{ display:"flex", alignItems:"center", gap:4 }}>
      <button onClick={()=>onChange(current-1)} disabled={current===1} style={btnStyle(false, current===1)}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 11L5 7l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
      {pages.map((p,i) => p==="..." ? (
        <span key={i} style={{ width:34, textAlign:"center", color:C.t3, fontSize:13 }}>…</span>
      ) : (
        <button key={i} onClick={()=>onChange(p)} style={btnStyle(p===current, false)}>{p}</button>
      ))}
      <button onClick={()=>onChange(current+1)} disabled={current===total} style={btnStyle(false, current===total)}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
    </div>
  );
}

// ─── PROGRESS BAR ─────────────────────────────────────────────────────────────
const PROGRESS_COLORS = {
  default: C.black,
  success: C.suc,
  warning: C.wrn,
  danger:  C.err,
  info:    C.inf,
};
const PROGRESS_HEIGHTS = { sm:4, md:8, lg:12 };

function ProgressBar({ value=0, size="md", variant="default", label, showValue=false, striped=false, animated=false }) {
  const h = PROGRESS_HEIGHTS[size] || 8;
  const clamp = Math.min(100, Math.max(0, value));
  const color = PROGRESS_COLORS[variant] || C.black;
  return (
    <div>
      {(label || showValue) && (
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
          {label && <span style={{ fontSize:13, fontWeight:500, color:C.t1 }}>{label}</span>}
          {showValue && <span style={{ fontSize:12, fontWeight:600, color:C.t2 }}>{clamp}%</span>}
        </div>
      )}
      <div style={{ width:"100%", height:h, backgroundColor:C.bgM, borderRadius:9999, overflow:"hidden" }}>
        <div style={{
          width:`${clamp}%`, height:"100%", borderRadius:9999, backgroundColor:color,
          backgroundImage: striped ? `repeating-linear-gradient(45deg, rgba(255,255,255,.15) 0, rgba(255,255,255,.15) 4px, transparent 4px, transparent 8px)` : "none",
          transition:"width 400ms ease",
        }}/>
      </div>
    </div>
  );
}

function StepProgress({ steps=[], current=0 }) {
  return (
    <div style={{ display:"flex", alignItems:"flex-start", gap:0 }}>
      {steps.map((step, i) => {
        const done = i < current;
        const active = i === current;
        const isLast = i === steps.length - 1;
        return (
          <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:"center", flex: isLast ? "0 0 auto" : 1 }}>
            <div style={{ display:"flex", alignItems:"center", width:"100%" }}>
              <div style={{ width:28, height:28, borderRadius:14, flexShrink:0,
                backgroundColor: done?C.black:active?C.black:C.bgM,
                border: `2px solid ${done||active?C.black:C.bdr}`,
                display:"flex", alignItems:"center", justifyContent:"center" }}>
                {done ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                ) : (
                  <span style={{ fontSize:11, fontWeight:700, color:active?"#fff":C.t4 }}>{i+1}</span>
                )}
              </div>
              {!isLast && <div style={{ flex:1, height:2, backgroundColor: done?C.black:C.bdr, margin:"0 4px", transition:"background 300ms" }}/>}
            </div>
            <div style={{ marginTop:6, fontSize:11, fontWeight:active?600:400, color:active?C.t1:done?C.t2:C.t3, textAlign:"center", maxWidth:72 }}>{step}</div>
          </div>
        );
      })}
    </div>
  );
}

// ─── BREADCRUMB ───────────────────────────────────────────────────────────────
function Breadcrumb({ items=[], separator="chevron", maxVisible=0 }) {
  const [expanded, setExpanded] = useState(false);
  const visible = (maxVisible > 0 && !expanded && items.length > maxVisible)
    ? [...items.slice(0,1), {label:"...", collapsed:true}, ...items.slice(-(maxVisible-1))]
    : items;

  const Sep = () => {
    if (separator === "slash") return <span style={{ color:C.t4, fontSize:13, margin:"0 4px" }}>/</span>;
    return <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink:0, margin:"0 2px" }}><path d="M5 3l4 4-4 4" stroke={C.t4} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>;
  };

  return (
    <nav style={{ display:"flex", alignItems:"center", flexWrap:"wrap", gap:0 }}>
      {visible.map((item, i) => {
        const isLast = i === visible.length - 1;
        if (item.collapsed) {
          return (
            <span key="collapsed" style={{ display:"flex", alignItems:"center" }}>
              <button onClick={()=>setExpanded(true)} style={{ fontSize:13, color:C.t3, background:"none", border:`1px solid ${C.bdr}`, borderRadius:4, padding:"1px 6px", cursor:"pointer", fontFamily:"Inter,sans-serif", lineHeight:1.4 }}>•••</button>
              {!isLast && <Sep/>}
            </span>
          );
        }
        return (
          <span key={i} style={{ display:"flex", alignItems:"center" }}>
            {item.icon && <span style={{ marginRight:4, display:"flex", alignItems:"center", opacity:.7 }}>{item.icon}</span>}
            <span style={{
              fontSize:13, fontWeight: isLast?600:400,
              color: isLast?C.t1:C.t3,
              cursor: (!isLast&&item.href)?"pointer":"default",
              textDecoration:"none",
            }}>{item.label}</span>
            {!isLast && <Sep/>}
          </span>
        );
      })}
    </nav>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [comp, setComp] = useState("Avatar");
  const [specTab, setSpecTab] = useState("Overview");

  // Avatar playground
  const [avSize, setAvSize] = useState("md");
  const [avStatus, setAvStatus] = useState("none");
  const [avShape, setAvShape] = useState("circle");
  const [avType, setAvType] = useState("initials");

  // Pagination playground
  const [pgTotal, setPgTotal] = useState(10);
  const [pgCurrent, setPgCurrent] = useState(1);
  const [pgVariant, setPgVariant] = useState("numbered");

  // Progress playground
  const [prValue, setPrValue] = useState(65);
  const [prSize, setPrSize] = useState("md");
  const [prVariant, setPrVariant] = useState("default");
  const [prStriped, setPrStriped] = useState(false);
  const [prShowVal, setPrShowVal] = useState(true);
  const [prStep, setPrStep] = useState(1);

  // Breadcrumb playground
  const [bcSep, setBcSep] = useState("chevron");
  const [bcCollapse, setBcCollapse] = useState(false);

  useEffect(()=>{setSpecTab("Overview");},[comp]);

  return (
    <div style={{ fontFamily:"Inter,-apple-system,sans-serif", backgroundColor:C.bgS, minHeight:"100vh", color:C.t1, fontSize:14 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:${C.bdr};border-radius:4px}
      `}</style>

      {/* HEADER */}
      <div style={{ backgroundColor:C.black, color:"#fff", padding:"20px 32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:34, height:34, backgroundColor:C.accent, borderRadius:7, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13, flexShrink:0 }}>DK</div>
          <div>
            <div style={{ fontWeight:700, fontSize:17, letterSpacing:"-.3px" }}>DOKU Design System</div>
            <div style={{ fontSize:11, color:"#8E8E9A", marginTop:2 }}>Avatar · Pagination · Progress Bar · Breadcrumb — Component Spec v0.1</div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
            {["P1","Components 15–18 / ~20"].map(l=>(
              <span key={l} style={{ fontSize:11, fontWeight:600, padding:"3px 8px", borderRadius:4, backgroundColor:l==="P1"?"#363640":"#1E1E26", color:"#fff" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* COMPONENT TABS */}
      <div style={{ backgroundColor:C.bg, borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex", overflowX:"auto" }}>
        {COMP_TABS.map(t=>(
          <button key={t} onClick={()=>setComp(t)} style={{ padding:"11px 20px", fontSize:14, fontWeight:600, border:"none", background:"none", cursor:"pointer", fontFamily:"Inter,sans-serif", color:t===comp?C.t1:C.t3, borderBottom:t===comp?`2px solid ${C.accent}`:"2px solid transparent", marginBottom:-1, whiteSpace:"nowrap" }}>{t}</button>
        ))}
      </div>

      {/* SPEC TABS */}
      <div style={{ backgroundColor:C.bgS, borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex", overflowX:"auto" }}>
        {SPEC_TABS.map(t=>(
          <button key={t} onClick={()=>setSpecTab(t)} style={{ padding:"8px 16px", fontSize:12, fontWeight:500, border:"none", background:"none", cursor:"pointer", fontFamily:"Inter,sans-serif", color:t===specTab?C.t1:C.t3, borderBottom:t===specTab?`2px solid ${C.t1}`:"2px solid transparent", marginBottom:-1, whiteSpace:"nowrap" }}>{t}</button>
        ))}
      </div>

      <div style={{ padding:"28px 32px", maxWidth:1000 }}>

        {/* ══════════════ AVATAR ══════════════ */}
        {comp==="Avatar" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Avatar</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                Avatars represent people or entities across DOKU Dashboard — merchant accounts, team members, transaction initiators, and API key owners. They appear in table rows, comment threads, user menus, and notification feeds. Initials-based avatars are the default; image avatars are opt-in.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  {e:"🔤",title:"Initials by default",desc:"When no image URL is provided, show 2-letter initials derived from the user's name. Color is deterministically generated from the name hash."},
                  {e:"⚡",title:"5 sizes",desc:"XS (24px) through XL (64px). Use MD (40px) for table rows and forms. Use LG/XL for profile pages and user menus."},
                  {e:"🟢",title:"Status indicator",desc:"Optional presence dot: online (green), offline (grey), busy (red), away (amber). Anchored to bottom-right of the avatar."},
                ].map(c=>(
                  <Card key={c.title}>
                    <div style={{ fontSize:22, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </Card>
                ))}
              </div>
              <Section title="All sizes — initials">
                <Card>
                  <div style={{ display:"flex", alignItems:"center", gap:20, flexWrap:"wrap" }}>
                    {["xs","sm","md","lg","xl"].map(s=>(
                      <div key={s} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
                        <Avatar name="Budi Santoso" size={s}/>
                        <span style={{ fontSize:11, color:C.t3, textTransform:"uppercase", fontWeight:600 }}>{s}</span>
                        <span style={{ fontSize:10, color:C.t4 }}>{AVATAR_SIZES[s]}px</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </Section>
              <Section title="Color variety — deterministic by name">
                <Card>
                  <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                    {["Andi Wijaya","Budi Santoso","Citra Dewi","Dinda Putri","Eko Prasetyo","Fira Rahma","Gilang Putra"].map(n=>(
                      <div key={n} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
                        <Avatar name={n} size="md"/>
                        <span style={{ fontSize:10, color:C.t3, maxWidth:60, textAlign:"center", lineHeight:1.3 }}>{n.split(" ")[0]}</span>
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
              <div style={{ display:"flex", gap:20, flexWrap:"wrap", marginBottom:24 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Size</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["xs","sm","md","lg","xl"].map(s=><Chip key={s} label={s.toUpperCase()} active={avSize===s} onClick={()=>setAvSize(s)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Status</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["none","online","offline","busy","away"].map(s=><Chip key={s} label={s} active={avStatus===s} onClick={()=>setAvStatus(s)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Shape</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["circle","square"].map(s=><Chip key={s} label={s} active={avShape===s} onClick={()=>setAvShape(s)}/>)}
                  </div>
                </div>
              </div>
              <Card style={{ display:"flex", alignItems:"center", justifyContent:"center", padding:48, minHeight:160 }}>
                <Avatar name="Budi Santoso" size={avSize} status={avStatus==="none"?undefined:avStatus} shape={avShape}/>
              </Card>
              <div style={{ marginTop:10, fontSize:12, color:C.t3, textAlign:"center" }}>
                Size: {AVATAR_SIZES[avSize]}px · Initials: BS · {avStatus!=="none"?`Status: ${avStatus}`:"No status dot"} · Shape: {avShape}
              </div>

              <div style={{ marginTop:28 }}>
                <Section title="Avatar Group — overlap demo">
                  <Card>
                    <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
                      {["sm","md","lg"].map(s=>(
                        <div key={s} style={{ display:"flex", alignItems:"center", gap:16 }}>
                          <span style={{ fontSize:11, fontWeight:700, color:C.t3, width:20, textTransform:"uppercase" }}>{s}</span>
                          <AvatarGroup names={["Andi Wijaya","Budi Santoso","Citra Dewi","Dinda Putri","Eko Prasetyo","Fira Rahma"]} size={s} max={4}/>
                        </div>
                      ))}
                    </div>
                  </Card>
                </Section>
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                <Card style={{ padding:32, display:"flex", flexDirection:"column", gap:24, alignItems:"center", width:200, flexShrink:0 }}>
                  <Avatar name="Budi Santoso" size="xl" status="online"/>
                  <Avatar name="Citra Dewi" size="xl" badge={3}/>
                </Card>
                <div style={{ flex:1, minWidth:280 }}>
                  <AnatomyRow items={[
                    {n:"①",name:"Container",spec:"Circle (default) or rounded square. Size from token map: xs=24, sm=32, md=40, lg=48, xl=64px. Border: 1.5px solid bdr."},
                    {n:"②",name:"Initials",spec:"2 letters: first char of first + last name. Font: Inter 700. Size = container - 28px. Color: deterministic bg/text pair from name hash."},
                    {n:"③",name:"Image",spec:"If src provided, fills container with object-fit: cover. Falls back to initials on load error."},
                    {n:"④",name:"Status dot",spec:"Bottom-right anchor. Size: 8px (xs/sm), 10px (md/lg), 12px (xl). 2px white ring separates from avatar. Colors: online=#008856, offline=t4, busy=#B91C1C, away=#F5A800."},
                    {n:"⑤",name:"Badge (count)",spec:"Top-right anchor. Min 16×16px pill. Red bg (#E1251B), white text. 2px white ring. Max displays '99+'. Used for notification count."},
                    {n:"⑥",name:"Overflow (+N)",spec:"In AvatarGroup, the last slot shows '+N' in bgM when names exceed max. Same size/shape as member avatars."},
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants</h2>
              <Section title="Status indicators — all states">
                <Card>
                  <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-end" }}>
                    {[["online","Online"],["offline","Offline"],["busy","Busy"],["away","Away"],[undefined,"No status"]].map(([s,label])=>(
                      <div key={label} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
                        <Avatar name="Budi Santoso" size="md" status={s}/>
                        <span style={{ fontSize:11, color:C.t3 }}>{label}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </Section>
              <Section title="Shape variants">
                <Card>
                  <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-end" }}>
                    {[["circle","Circle (default)"],["square","Square (merchant logo)"]].map(([shape,label])=>(
                      <div key={shape} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
                        <Avatar name="Tokopedia" size="lg" shape={shape}/>
                        <span style={{ fontSize:11, color:C.t3 }}>{label}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </Section>
              <Section title="With notification badge">
                <Card>
                  <div style={{ display:"flex", gap:24, alignItems:"center" }}>
                    {[1,5,12,99,150].map(n=>(
                      <div key={n} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
                        <Avatar name="Andi Wijaya" size="md" badge={n}/>
                        <span style={{ fontSize:11, color:C.t3 }}>{n} notif</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </Section>
              <Section title="In context — table row">
                <Card style={{ padding:0, overflow:"hidden" }}>
                  {[["Andi Wijaya","andi@tokobaju.id","Active","online"],["Budi Santoso","budi@warungkopi.id","Active","away"],["Citra Dewi","citra@fashionco.id","Inactive","offline"]].map(([name,email,status,dot])=>(
                    <div key={name} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 16px", borderBottom:`1px solid ${C.bdr}` }}>
                      <Avatar name={name} size="sm" status={dot}/>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:13, fontWeight:600 }}>{name}</div>
                        <div style={{ fontSize:11, color:C.t3 }}>{email}</div>
                      </div>
                      <span style={{ fontSize:11, fontWeight:600, padding:"2px 8px", borderRadius:9999, backgroundColor:status==="Active"?C.sucBg:C.bgM, color:status==="Active"?C.sucTx:C.t3 }}>{status}</span>
                    </div>
                  ))}
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Avatar</h2>
              <TokenTable rows={[
                ["avatar.size.xs","24px","Extra small"],
                ["avatar.size.sm","32px","Small — table compact"],
                ["avatar.size.md","40px","Default — table rows"],
                ["avatar.size.lg","48px","Large — user menu"],
                ["avatar.size.xl","64px","Extra large — profile page"],
                ["avatar.radius.circle","9999px","Circle shape"],
                ["avatar.radius.square","22% of size","Rounded square"],
                ["avatar.border","1.5px solid #E2E2E6","Ring separator"],
                ["avatar.font.xs","9px / 700","XS initials"],
                ["avatar.font.sm","11px / 700","SM initials"],
                ["avatar.font.md","13px / 700","MD initials"],
                ["avatar.font.lg","15px / 700","LG initials"],
                ["avatar.font.xl","20px / 700","XL initials"],
                ["avatar.status.size.sm","8px","xs/sm avatars"],
                ["avatar.status.size.md","10px","md/lg avatars"],
                ["avatar.status.size.lg","12px","xl avatars"],
                ["avatar.status.ring","2px solid #FFFFFF","Status dot separator"],
                ["avatar.status.online","#008856","Green"],
                ["avatar.status.offline","#ABABB5","Gray t4"],
                ["avatar.status.busy","#B91C1C","Red"],
                ["avatar.status.away","#F5A800","Amber"],
                ["avatar.badge.bg","#E1251B","Notification count"],
                ["avatar.badge.min-size","16px","Min badge size"],
                ["avatar.group.overlap","30% of size","Overlap in group"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Avatar</h2>
              <DoDont
                dos={["Use initials as the default — never show an empty or broken avatar state.","Generate initials color deterministically from name so the same person always gets the same color.","Use status dots only for real-time presence data. Don't use them decoratively.","Use MD (40px) in table rows. Use LG/XL only on profile or settings pages.","Show +N overflow in AvatarGroup — never silently hide members.","Use square shape for merchant/business logos, circle for individual people."]}
                donts={["Don't show more than 5 avatars in a group without the overflow indicator.","Don't use DOKU red (#E1251B) for initials background — it implies danger/error.","Don't add status dots to merchant/org avatars — only to individual person avatars.","Don't use XL avatars inside table rows — they break vertical rhythm.","Don't show a person's full name as tooltip on every avatar — only when truncated.","Don't use avatar as a clickable button without a visible affordance (chevron/underline)."]}
              />
            </div>
          )}
        </>)}

        {/* ══════════════ PAGINATION ══════════════ */}
        {comp==="Pagination" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Pagination</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                Pagination splits large data sets across multiple pages. In DOKU Dashboard it appears at the bottom of Transaction tables, Settlement reports, Webhook logs, and API key lists. Two variants serve different contexts: Numbered for long lists where page jumping matters, Simple for short wizard steps or side-by-side reports.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  {e:"🔢",title:"Numbered variant",desc:"Shows page numbers with smart ellipsis truncation. Active page is black-filled. Use for tables with >5 pages."},
                  {e:"←→",title:"Simple variant",desc:"Prev/Next only with 'Page X of Y' label. Use for wizard flows, report navigation, or when total pages are unknown."},
                  {e:"📍",title:"Ellipsis logic",desc:"Always shows first and last page. Middle pages collapse into … when total > 7. Siblings prop controls how many pages show around current."},
                ].map(c=>(
                  <Card key={c.title}>
                    <div style={{ fontSize:22, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </Card>
                ))}
              </div>
              <Section title="Numbered pagination — live">
                <Card>
                  <Pagination total={12} current={5} onChange={()=>{}}/>
                </Card>
              </Section>
              <Section title="Simple pagination — live">
                <Card>
                  <Pagination total={8} current={3} onChange={()=>{}} variant="simple"/>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex", gap:20, flexWrap:"wrap", marginBottom:24 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Variant</div>
                  <div style={{ display:"flex", gap:6 }}>
                    <Chip label="Numbered" active={pgVariant==="numbered"} onClick={()=>setPgVariant("numbered")}/>
                    <Chip label="Simple" active={pgVariant==="simple"} onClick={()=>setPgVariant("simple")}/>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Total pages: {pgTotal}</div>
                  <input type="range" min={2} max={20} value={pgTotal} onChange={e=>{setPgTotal(+e.target.value);setPgCurrent(1);}} style={{ width:140 }}/>
                </div>
              </div>
              <Card style={{ display:"flex", flexDirection:"column", gap:16, alignItems:"flex-start" }}>
                <Pagination total={pgTotal} current={pgCurrent} onChange={p=>setPgCurrent(Math.max(1,Math.min(pgTotal,p)))} variant={pgVariant}/>
                <div style={{ fontSize:12, color:C.t3 }}>
                  Page {pgCurrent} of {pgTotal} · {pgCurrent===1?"First page":pgCurrent===pgTotal?"Last page":""} · Click page numbers to navigate
                </div>
              </Card>

              <div style={{ marginTop:28 }}>
                <Section title="In context — transaction table footer">
                  <Card style={{ padding:0, overflow:"hidden" }}>
                    <div style={{ padding:"10px 16px", borderBottom:`1px solid ${C.bdr}`, display:"flex", justifyContent:"space-between", alignItems:"center", backgroundColor:C.bgS }}>
                      <span style={{ fontSize:12, color:C.t2 }}>Showing {(pgCurrent-1)*10+1}–{Math.min(pgCurrent*10, pgTotal*10)} of {pgTotal*10} transactions</span>
                      <span style={{ fontSize:12, color:C.t3 }}>Rows per page: 10</span>
                    </div>
                    {[["TRX-001","Tokopedia","Rp 1.250.000","Success"],["TRX-002","Shopee","Rp 870.000","Pending"],["TRX-003","Gojek","Rp 2.100.000","Success"]].map(([id,merchant,amt,status])=>(
                      <div key={id} style={{ display:"flex", padding:"11px 16px", borderBottom:`1px solid ${C.bdr}`, fontSize:13, gap:16 }}>
                        <span style={{ color:C.t3, width:80, flexShrink:0 }}>{id}</span>
                        <span style={{ flex:1 }}>{merchant}</span>
                        <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12 }}>{amt}</span>
                        <span style={{ fontSize:11, fontWeight:600, padding:"2px 8px", borderRadius:9999, backgroundColor:status==="Success"?C.sucBg:C.wrnBg, color:status==="Success"?C.sucTx:C.wrnTx, width:60, textAlign:"center" }}>{status}</span>
                      </div>
                    ))}
                    <div style={{ padding:"12px 16px", display:"flex", justifyContent:"flex-end" }}>
                      <Pagination total={pgTotal} current={pgCurrent} onChange={p=>setPgCurrent(Math.max(1,Math.min(pgTotal,p)))} variant={pgVariant}/>
                    </div>
                  </Card>
                </Section>
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                <Card style={{ padding:24, width:360, flexShrink:0 }}>
                  <Pagination total={10} current={5} onChange={()=>{}}/>
                </Card>
                <div style={{ flex:1, minWidth:280 }}>
                  <AnatomyRow items={[
                    {n:"①",name:"Prev button",spec:"34×34px. Border radius 6px. Chevron-left icon 14px. Disabled when on page 1: color t4, pointer-events none."},
                    {n:"②",name:"Page button",spec:"34×34px min-width. radius 6px. Active: bg #09090D, text white, no border. Inactive: bg white, border bdr, text t1."},
                    {n:"③",name:"Ellipsis",spec:"34px wide text node '…'. Not interactive. color t3. Appears when there are hidden pages between segments."},
                    {n:"④",name:"Next button",spec:"Same as Prev. Disabled when on last page."},
                    {n:"⑤",name:"Row count label",spec:"'Showing X–Y of Z'. fontSize 12, color t2. Shown in table footer context. Not part of Pagination component itself."},
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants</h2>
              <Section title="Numbered — with ellipsis (many pages)">
                <Card><Pagination total={20} current={10} onChange={()=>{}}/></Card>
              </Section>
              <Section title="Numbered — few pages (no ellipsis)">
                <Card><Pagination total={5} current={3} onChange={()=>{}}/></Card>
              </Section>
              <Section title="Numbered — first page">
                <Card><Pagination total={8} current={1} onChange={()=>{}}/></Card>
              </Section>
              <Section title="Numbered — last page">
                <Card><Pagination total={8} current={8} onChange={()=>{}}/></Card>
              </Section>
              <Section title="Simple — prev / next">
                <Card><Pagination total={10} current={4} onChange={()=>{}} variant="simple"/></Card>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Pagination</h2>
              <TokenTable rows={[
                ["pagination.btn.size","34px","Height and min-width"],
                ["pagination.btn.radius","6px","radius-md"],
                ["pagination.btn.border","1px solid #E2E2E6","Inactive border"],
                ["pagination.btn.gap","4px","Between buttons"],
                ["pagination.btn.font-size","13px","Page number"],
                ["pagination.btn.active.bg","#09090D","Active page bg"],
                ["pagination.btn.active.color","#FFFFFF","Active page text"],
                ["pagination.btn.disabled.color","#ABABB5","t4 — disabled arrow"],
                ["pagination.ellipsis.width","34px","Consistent spacing"],
                ["pagination.ellipsis.color","#8E8E9A","t3"],
                ["pagination.icon.size","14px","Arrow icon size"],
                ["pagination.simple.label.size","13px","Page X of Y text"],
                ["pagination.simple.label.color","#52525E","t2"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Pagination</h2>
              <DoDont
                dos={["Always show first and last page in numbered pagination — gives users orientation.","Use Simple variant for wizard flows and when total pages are unknown or dynamic.","Right-align pagination in table footers. Left-align the row count label.","Always disable Prev on page 1 and Next on the last page — never wrap around.","Show 'Showing X–Y of Z' row count alongside pagination for data tables.","Keep page buttons at minimum 34px for comfortable tap targets on mobile."]}
                donts={["Don't use numbered pagination when there are fewer than 3 pages — just show Prev/Next.","Don't show more than 7 page buttons without ellipsis — it creates visual noise.","Don't use pagination for infinite scroll tables — pick one pattern per table.","Don't change the active page color to DOKU red — black signals selection, red signals action.","Don't add page size selector inside the Pagination component — put it in the table toolbar.","Don't reset to page 1 silently when filters change — notify the user."]}
              />
            </div>
          )}
        </>)}

        {/* ══════════════ PROGRESS BAR ══════════════ */}
        {comp==="Progress Bar" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Progress Bar</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                Progress bars communicate completion state for multi-step processes, KYC onboarding, file uploads, and settlement percentages. DOKU uses two variants: Linear for continuous 0–100% values, and Step for discrete wizard flows (Create Payment Link, KYC submission, API setup).
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  {e:"📊",title:"Linear progress",desc:"Continuous fill from 0–100%. Optional label (left) and value percentage (right). 3 height sizes: SM (4px), MD (8px), LG (12px)."},
                  {e:"🪜",title:"Step progress",desc:"Discrete step indicators connected by a line. Completed steps show a checkmark. Active step is filled black. Future steps are empty."},
                  {e:"🎨",title:"Semantic variants",desc:"Default (black), Success (green), Warning (amber), Danger (red), Info (blue). Use semantic colors to signal state — not just aesthetics."},
                ].map(c=>(
                  <Card key={c.title}>
                    <div style={{ fontSize:22, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </Card>
                ))}
              </div>
              <Section title="Linear — all semantic variants">
                <Card>
                  <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                    {[["KYC Verification","default",72],["Settlement Rate","success",100],["API Rate Limit","warning",85],["Failed Transactions","danger",23],["Sync Progress","info",45]].map(([label,variant,val])=>(
                      <ProgressBar key={label} label={label} value={val} variant={variant} showValue size="md"/>
                    ))}
                  </div>
                </Card>
              </Section>
              <Section title="Step progress — KYC onboarding">
                <Card>
                  <StepProgress steps={["Business Info","Documents","Bank Account","Review","Live"]} current={2}/>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex", gap:20, flexWrap:"wrap", marginBottom:24 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Value: {prValue}%</div>
                  <input type="range" min={0} max={100} value={prValue} onChange={e=>setPrValue(+e.target.value)} style={{ width:180 }}/>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Size</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["sm","md","lg"].map(s=><Chip key={s} label={s.toUpperCase()} active={prSize===s} onClick={()=>setPrSize(s)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Variant</div>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                    {["default","success","warning","danger","info"].map(v=><Chip key={v} label={v} active={prVariant===v} onClick={()=>setPrVariant(v)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Options</div>
                  <div style={{ display:"flex", gap:6 }}>
                    <Chip label="Show %" active={prShowVal} onClick={()=>setPrShowVal(v=>!v)}/>
                    <Chip label="Striped" active={prStriped} onClick={()=>setPrStriped(v=>!v)}/>
                  </div>
                </div>
              </div>
              <Card>
                <ProgressBar value={prValue} size={prSize} variant={prVariant} label="Progress" showValue={prShowVal} striped={prStriped}/>
              </Card>

              <div style={{ marginTop:28 }}>
                <Section title="Step progress playground">
                  <Card>
                    <div style={{ display:"flex", gap:8, justifyContent:"center", marginBottom:20 }}>
                      {[0,1,2,3,4].map(i=><Chip key={i} label={`Step ${i+1}`} active={prStep===i} onClick={()=>setPrStep(i)}/>)}
                    </div>
                    <StepProgress steps={["Business Info","Documents","Bank Account","Review","Live"]} current={prStep}/>
                  </Card>
                </Section>
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <Section title="Linear progress bar">
                <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                  <Card style={{ width:320, flexShrink:0 }}>
                    <ProgressBar value={65} label="KYC Verification" showValue size="md" variant="default"/>
                  </Card>
                  <div style={{ flex:1 }}>
                    <AnatomyRow items={[
                      {n:"①",name:"Label",spec:"13px / 500. Left-aligned above track. Describes what is being measured."},
                      {n:"②",name:"Value text",spec:"12px / 600. Right-aligned above track. Shows numeric percentage. Optional."},
                      {n:"③",name:"Track",spec:"Full-width container. Height: sm=4px, md=8px, lg=12px. bg: bgM (#F0F0F2). radius 9999px. overflow hidden."},
                      {n:"④",name:"Fill bar",spec:"Animates width change (400ms ease). Color from semantic variant token. Optional striped overlay (repeating-gradient)."},
                    ]}/>
                  </div>
                </div>
              </Section>
              <Section title="Step progress">
                <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                  <Card style={{ width:340, flexShrink:0 }}>
                    <StepProgress steps={["Info","Documents","Bank","Review"]} current={2}/>
                  </Card>
                  <div style={{ flex:1 }}>
                    <AnatomyRow items={[
                      {n:"①",name:"Step circle (done)",spec:"28×28px. bg #09090D. White ✓ checkmark inside. border: 2px solid black."},
                      {n:"②",name:"Step circle (active)",spec:"28×28px. bg #09090D. White step number. border: 2px solid black."},
                      {n:"③",name:"Step circle (future)",spec:"28×28px. bg bgM. Step number in t4. border: 2px solid bdr."},
                      {n:"④",name:"Connector line",spec:"Flex:1. Height 2px. Done segments: bg black. Future: bg bdr. Margin 0 4px."},
                      {n:"⑤",name:"Step label",spec:"11px. Active: 600/t1. Done: 400/t2. Future: 400/t3. Centered below circle. max-width 72px."},
                    ]}/>
                  </div>
                </div>
              </Section>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants</h2>
              <Section title="Sizes">
                <Card>
                  <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                    {[["sm","SM — 4px",60],["md","MD — 8px (default)",75],["lg","LG — 12px",88]].map(([s,label,val])=>(
                      <ProgressBar key={s} label={label} value={val} size={s} showValue/>
                    ))}
                  </div>
                </Card>
              </Section>
              <Section title="Semantic variants">
                <Card>
                  <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                    {[["Default","default",65],["Success","success",100],["Warning","warning",80],["Danger","danger",30],["Info","info",50]].map(([label,v,val])=>(
                      <ProgressBar key={v} label={label} value={val} variant={v} showValue/>
                    ))}
                  </div>
                </Card>
              </Section>
              <Section title="Striped (in-progress state)">
                <Card>
                  <ProgressBar value={55} label="Upload in progress" showValue striped variant="info"/>
                </Card>
              </Section>
              <Section title="Step progress — all stages">
                <Card>
                  <div style={{ display:"flex", flexDirection:"column", gap:28 }}>
                    {[0,2,4].map(step=>(
                      <div key={step}>
                        <div style={{ fontSize:11, fontWeight:700, color:C.t3, textTransform:"uppercase", letterSpacing:.6, marginBottom:12 }}>Step {step+1} active</div>
                        <StepProgress steps={["Business","Docs","Bank","Review","Live"]} current={step}/>
                      </div>
                    ))}
                  </div>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Progress Bar</h2>
              <TokenTable rows={[
                ["progress.track.bg","#F0F0F2","bgM — track background"],
                ["progress.track.radius","9999px","Full pill"],
                ["progress.height.sm","4px","Small"],
                ["progress.height.md","8px","Default"],
                ["progress.height.lg","12px","Large"],
                ["progress.fill.default","#09090D","Black"],
                ["progress.fill.success","#008856","Green"],
                ["progress.fill.warning","#F5A800","Amber"],
                ["progress.fill.danger","#B91C1C","Dark crimson"],
                ["progress.fill.info","#1A78F0","Blue"],
                ["progress.label.size","13px / 500",""],
                ["progress.value.size","12px / 600",""],
                ["progress.label.gap","6px","Below labels, above track"],
                ["progress.transition","width 400ms ease","Fill animation"],
                ["progress.striped.gradient","rgba(255,255,255,.15)","Stripe opacity"],
                ["step.circle.size","28px",""],
                ["step.circle.radius","14px","Full circle"],
                ["step.circle.active.bg","#09090D","Active + done"],
                ["step.circle.future.bg","#F0F0F2","bgM"],
                ["step.connector.height","2px",""],
                ["step.connector.done","#09090D","Completed segment"],
                ["step.connector.future","#E2E2E6","bdr"],
                ["step.label.size","11px",""],
                ["step.label.active.weight","600",""],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Progress Bar</h2>
              <DoDont
                dos={["Always include a label so users understand what is being measured.","Use Success variant (green) when a process is 100% complete — not default black.","Use Warning variant when a threshold is near (e.g. API rate limit at 80%+).","Use Danger variant for failed states or critically low values (e.g. balance near zero).","Use Step Progress for wizard flows — never use Linear progress for discrete steps.","Use striped pattern for in-progress/indeterminate states where exact % isn't known."]}
                donts={["Don't use DOKU red (#E1251B) as a progress fill — it signals brand, not danger.","Don't use progress bars for binary states — use a badge or icon instead.","Don't omit the label — a bar without context is meaningless.","Don't animate beyond 400ms — faster feels snappy, slower feels broken.","Don't show step numbers beyond 7 — break into sub-flows instead.","Don't mix Linear and Step progress for the same flow."]}
              />
            </div>
          )}
        </>)}

        {/* ══════════════ BREADCRUMB ══════════════ */}
        {comp==="Breadcrumb" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Breadcrumb</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                Breadcrumbs show the user's location within the DOKU Dashboard hierarchy and provide one-click navigation to parent pages. They appear at the top of nested pages: Settings → Team → Member Detail, Payments → Payment Links → Link Detail, and Reports → Settlement → Export Detail.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  {e:"🗺",title:"Wayfinding",desc:"Breadcrumbs answer 'Where am I?' at a glance. They reflect the URL hierarchy, not the user's click history."},
                  {e:"✂️",title:"Smart collapse",desc:"When breadcrumbs exceed max visible items, middle segments collapse into a ••• button. Click to expand."},
                  {e:"⚡",title:"Two separators",desc:"Chevron (›) is the default — cleaner and directional. Slash (/) is available for developer-facing pages where URL path is familiar."},
                ].map(c=>(
                  <Card key={c.title}>
                    <div style={{ fontSize:22, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </Card>
                ))}
              </div>
              <Section title="Live examples — real DOKU pages">
                <Card>
                  <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                    {[
                      [{label:"Dashboard",href:"/"},{label:"Payments",href:"/payments"},{label:"Payment Links",href:"/payments/links"},{label:"PL-20250127",href:"#"}],
                      [{label:"Dashboard",href:"/"},{label:"Settings",href:"/settings"},{label:"Team",href:"/settings/team"},{label:"Budi Santoso",href:"#"}],
                      [{label:"Dashboard",href:"/"},{label:"Reports",href:"/reports"},{label:"Settlement",href:"/reports/settlement"},{label:"January 2025",href:"#"}],
                    ].map((items,i)=>(
                      <div key={i} style={{ padding:"10px 12px", backgroundColor:C.bgS, borderRadius:6 }}>
                        <Breadcrumb items={items}/>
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
              <div style={{ display:"flex", gap:20, flexWrap:"wrap", marginBottom:24 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Separator</div>
                  <div style={{ display:"flex", gap:6 }}>
                    <Chip label="Chevron ›" active={bcSep==="chevron"} onClick={()=>setBcSep("chevron")}/>
                    <Chip label="Slash /" active={bcSep==="slash"} onClick={()=>setBcSep("slash")}/>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Collapse long paths</div>
                  <div style={{ display:"flex", gap:6 }}>
                    <Chip label="Off" active={!bcCollapse} onClick={()=>setBcCollapse(false)}/>
                    <Chip label="On (max 3 visible)" active={bcCollapse} onClick={()=>setBcCollapse(true)}/>
                  </div>
                </div>
              </div>
              <Card>
                <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, textTransform:"uppercase", letterSpacing:.6, marginBottom:4 }}>Short path (3 items)</div>
                  <div style={{ padding:"10px 12px", backgroundColor:C.bgS, borderRadius:6 }}>
                    <Breadcrumb items={[{label:"Dashboard"},{label:"Payments"},{label:"Payment Links"}]} separator={bcSep} maxVisible={bcCollapse?3:0}/>
                  </div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, textTransform:"uppercase", letterSpacing:.6, marginTop:8 }}>Long path (6 items)</div>
                  <div style={{ padding:"10px 12px", backgroundColor:C.bgS, borderRadius:6 }}>
                    <Breadcrumb items={[{label:"Dashboard"},{label:"Settings"},{label:"Integrations"},{label:"Webhooks"},{label:"Endpoint Config"},{label:"PL-20250127"}]} separator={bcSep} maxVisible={bcCollapse?3:0}/>
                  </div>
                </div>
              </Card>
              <div style={{ marginTop:10, fontSize:12, color:C.t3 }}>
                {bcCollapse ? "↑ Click ••• to expand collapsed middle items." : "↑ Toggle 'Collapse' above to see truncation behavior."}
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                <Card style={{ width:360, flexShrink:0, padding:20 }}>
                  <Breadcrumb items={[{label:"Dashboard"},{label:"Reports"},{label:"Settlement"},{label:"January 2025"}]}/>
                </Card>
                <div style={{ flex:1, minWidth:280 }}>
                  <AnatomyRow items={[
                    {n:"①",name:"Root item",spec:"First breadcrumb. Always 'Dashboard' or home-equivalent. fontSize 13, color t3, weight 400. Has href."},
                    {n:"②",name:"Intermediate item",spec:"Parent pages in the hierarchy. fontSize 13, color t3, weight 400. cursor pointer. Has href."},
                    {n:"③",name:"Separator",spec:"Chevron: 14×14px SVG, color t4. Slash: '/' text, color t4, margin 0 4px. Not interactive."},
                    {n:"④",name:"Current item (last)",spec:"The current page. fontSize 13, color t1, weight 600. No href. Not interactive. Not underlined."},
                    {n:"⑤",name:"Collapse button",spec:"'•••' pill button. border bdr, radius 4px, padding 1px 6px. Click expands all items. Hidden when not needed."},
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants</h2>
              <Section title="Separator — chevron vs slash">
                <Card>
                  <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                    {["chevron","slash"].map(sep=>(
                      <div key={sep} style={{ padding:"10px 12px", backgroundColor:C.bgS, borderRadius:6 }}>
                        <div style={{ fontSize:10, fontWeight:700, color:C.t4, textTransform:"uppercase", letterSpacing:.6, marginBottom:6 }}>{sep}</div>
                        <Breadcrumb items={[{label:"Dashboard"},{label:"Reports"},{label:"Settlement"},{label:"Jan 2025"}]} separator={sep}/>
                      </div>
                    ))}
                  </div>
                </Card>
              </Section>
              <Section title="Collapsed — long paths">
                <Card>
                  <div style={{ padding:"10px 12px", backgroundColor:C.bgS, borderRadius:6, marginBottom:8 }}>
                    <div style={{ fontSize:10, fontWeight:700, color:C.t4, textTransform:"uppercase", letterSpacing:.6, marginBottom:6 }}>Collapsed (max 3 visible)</div>
                    <Breadcrumb items={[{label:"Dashboard"},{label:"Settings"},{label:"Integrations"},{label:"Webhooks"},{label:"Config"},{label:"PL-001"}]} maxVisible={3}/>
                  </div>
                  <div style={{ fontSize:12, color:C.t3 }}>↑ Click ••• to expand all items</div>
                </Card>
              </Section>
              <Section title="Page header context">
                <Card style={{ padding:0, overflow:"hidden" }}>
                  <div style={{ padding:"16px 20px", borderBottom:`1px solid ${C.bdr}`, backgroundColor:C.bg }}>
                    <Breadcrumb items={[{label:"Dashboard"},{label:"Payments"},{label:"Payment Links"},{label:"PL-20250127-001"}]}/>
                    <div style={{ fontSize:20, fontWeight:700, marginTop:8 }}>PL-20250127-001</div>
                    <div style={{ fontSize:13, color:C.t3, marginTop:2 }}>Created 27 Jan 2025 · Expires 3 Feb 2025</div>
                  </div>
                  <div style={{ padding:"16px 20px", backgroundColor:C.bgS }}>
                    <div style={{ fontSize:12, color:C.t2 }}>↑ Breadcrumb at top of a detail page header. The current page title (PL number) is the last breadcrumb item, also shown as the H1.</div>
                  </div>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Breadcrumb</h2>
              <TokenTable rows={[
                ["breadcrumb.item.font-size","13px",""],
                ["breadcrumb.item.font-weight.default","400","Ancestor items"],
                ["breadcrumb.item.font-weight.current","600","Active/current page"],
                ["breadcrumb.item.color.default","#8E8E9A","t3 — ancestors"],
                ["breadcrumb.item.color.current","#09090D","t1 — current page"],
                ["breadcrumb.item.color.hover","#52525E","t2 on hover"],
                ["breadcrumb.separator.color","#ABABB5","t4"],
                ["breadcrumb.separator.size","14px","Chevron icon"],
                ["breadcrumb.separator.margin","0 2px","Chevron spacing"],
                ["breadcrumb.slash.margin","0 4px","Slash spacing"],
                ["breadcrumb.collapse.border","1px solid #E2E2E6","bdr"],
                ["breadcrumb.collapse.radius","4px","radius-xs"],
                ["breadcrumb.collapse.padding","1px 6px",""],
                ["breadcrumb.collapse.color","#8E8E9A","t3"],
                ["breadcrumb.gap","0","Items use flex with separators"],
                ["breadcrumb.line-height","1.4",""],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Breadcrumb</h2>
              <DoDont
                dos={["Always start with 'Dashboard' as the root — never start with the current page name.","Make the current (last) page non-interactive — it's where the user already is.","Reflect URL hierarchy, not click history — breadcrumbs are structural, not temporal.","Collapse middle segments when path depth exceeds 4 items.","Use chevron separator by default. Use slash only on developer/API-facing pages.","Place breadcrumb above the page title/H1 in the page header area."]}
                donts={["Don't show breadcrumbs on top-level pages (Dashboard, Transactions root) — no hierarchy to show.","Don't make the current page item a link — it's redundant and confusing.","Don't use breadcrumbs as a substitute for a Back button — serve different purposes.","Don't truncate breadcrumb item labels with ellipsis — use collapse (•••) instead.","Don't use breadcrumbs inside modals or drawers — those have their own header/title.","Don't change the separator mid-path — keep the same separator throughout one breadcrumb."]}
              />
            </div>
          )}
        </>)}

      </div>
    </div>
  );
}
