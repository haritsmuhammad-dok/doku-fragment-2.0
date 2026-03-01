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
};

const COMP_TABS = ["Stat / KPI Card","File Upload"];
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
      {[{title:"✅ Do",items:dos,bg:C.sucBg,bdr:C.sucBdr,tx:C.sucTx},{title:"❌ Don't",items:donts,bg:C.errBg,bdr:C.errBdr,tx:C.errTx}].map(col=>(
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
// SPARKLINE SVG
// ══════════════════════════════════════════════════════════════════════════════
function Sparkline({ data, color="#09090D", width=80, height=28, fill=true }) {
  if (!data || data.length < 2) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => [
    (i / (data.length - 1)) * width,
    height - ((v - min) / range) * (height - 4) - 2,
  ]);
  const line = pts.map((p,i) => `${i===0?"M":"L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;
  return (
    <svg width={width} height={height} style={{ overflow:"visible", flexShrink:0 }}>
      {fill && <path d={area} fill={color} fillOpacity={.08}/>}
      <path d={line} fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// STAT / KPI CARD
// ══════════════════════════════════════════════════════════════════════════════
function StatCard({ label, value, delta, deltaDir="up", period="vs prev 30d", icon, loading=false, sparkData, accent=false, size="md" }) {
  const isPos = deltaDir === "up";
  const isNeu = delta === undefined;
  const deltaColor = isNeu ? C.t3 : isPos ? C.suc : C.err;
  const deltaBg    = isNeu ? C.bgM : isPos ? C.sucBg : C.errBg;
  const deltaIcon  = isPos ? "↑" : "↓";

  const Bone = ({ w, h=10, r=4 }) => (
    <div style={{ width:w, height:h, borderRadius:r, backgroundColor:C.bgM, animation:"shimmer 1.6s ease-in-out infinite",
      backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#EEEEEF 50%,#E2E2E6 75%)", backgroundSize:"200% 100%" }}/>
  );

  const pad = size==="sm" ? 16 : 20;
  return (
    <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:pad, boxShadow:C.sh }}>
      {loading ? (
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          <div style={{ display:"flex", justifyContent:"space-between" }}><Bone w={80}/><Bone w={32} h={32} r={8}/></div>
          <Bone w="60%" h={24} r={4}/>
          <Bone w="40%" h={16} r={10}/>
        </div>
      ) : (
        <>
          {/* Label row */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
            <span style={{ fontSize:12, fontWeight:500, color:C.t3, letterSpacing:.1 }}>{label}</span>
            {icon && (
              <div style={{ width:32, height:32, borderRadius:8, flexShrink:0,
                backgroundColor: accent ? "#FFF0F0" : C.bgS,
                display:"flex", alignItems:"center", justifyContent:"center",
                fontSize:16, color: accent ? C.accent : C.t3 }}>{icon}</div>
            )}
          </div>
          {/* Value + sparkline */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:10 }}>
            <div style={{ fontSize:size==="sm"?20:24, fontWeight:700, color:C.t1, letterSpacing:"-.5px", lineHeight:1 }}>{value}</div>
            {sparkData && <Sparkline data={sparkData} color={isPos||isNeu?C.black:C.err}/>}
          </div>
          {/* Delta */}
          {delta !== undefined && (
            <div style={{ display:"flex", alignItems:"center", gap:6 }}>
              <span style={{ display:"inline-flex", alignItems:"center", gap:3, padding:"2px 7px",
                borderRadius:9999, backgroundColor:deltaBg, fontSize:11, fontWeight:600, color:deltaColor }}>
                {deltaIcon} {delta}
              </span>
              <span style={{ fontSize:11, color:C.t4 }}>{period}</span>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// Spark data sets
const sparks = {
  gmv:     [42,58,45,67,71,60,80,75,90,82,95,88],
  txn:     [30,40,35,50,45,60,55,70,65,80,72,85],
  rate:    [94,95,96,94,97,96,98,97,98,99,97,98],
  ticket:  [38,35,40,38,36,40,42,38,37,39,36,38],
  failed:  [8,10,7,12,9,11,8,10,12,9,10,8],
  settle:  [60,65,70,68,72,75,74,78,76,80,82,85],
};

// ══════════════════════════════════════════════════════════════════════════════
// FILE UPLOAD COMPONENT
// ══════════════════════════════════════════════════════════════════════════════
const FILE_ICONS = { pdf:"📄", csv:"📊", xlsx:"📊", png:"🖼", jpg:"🖼", jpeg:"🖼", zip:"📦", default:"📎" };
const getExt = name => (name.split(".").pop()||"").toLowerCase();
const fileIcon = name => FILE_ICONS[getExt(name)] || FILE_ICONS.default;
const fmtSize = bytes => bytes < 1024*1024 ? `${(bytes/1024).toFixed(0)} KB` : `${(bytes/(1024*1024)).toFixed(1)} MB`;

function FileUpload({
  variant="dropzone", // dropzone | button | avatar
  accept, maxSize=10*1024*1024, multiple=false,
  label, helperText, onFiles,
  value=[], onChange,
}) {
  const [drag, setDrag] = useState(false);
  const [files, setFiles] = useState(value);
  const [errors, setErrors] = useState([]);
  const inputRef = useRef(null);

  // Simulate upload progress
  const [progress, setProgress] = useState({});

  const handleFiles = (incoming) => {
    const list = Array.from(incoming);
    const errs = [];
    const valid = list.filter(f => {
      if (f.size > maxSize) { errs.push(`${f.name} exceeds ${fmtSize(maxSize)}`); return false; }
      return true;
    });
    setErrors(errs);
    const newFiles = multiple ? [...files, ...valid] : valid;
    setFiles(newFiles);
    onChange?.(newFiles);
    // Simulate progress per file
    valid.forEach(f => {
      setProgress(p => ({ ...p, [f.name]:0 }));
      let v = 0;
      const iv = setInterval(() => {
        v += Math.random()*20 + 10;
        if (v >= 100) { v = 100; clearInterval(iv); }
        setProgress(p => ({ ...p, [f.name]: Math.round(v) }));
      }, 120);
    });
  };

  const removeFile = (name) => {
    const next = files.filter(f => f.name !== name);
    setFiles(next);
    setProgress(p => { const n={...p}; delete n[name]; return n; });
  };

  const onDrop = e => {
    e.preventDefault(); setDrag(false);
    handleFiles(e.dataTransfer.files);
  };

  if (variant === "dropzone") return (
    <div>
      {label && <div style={{ fontSize:12, fontWeight:600, color:C.t2, marginBottom:6 }}>{label}</div>}
      {/* Drop zone */}
      <div
        onDragOver={e=>{ e.preventDefault(); setDrag(true); }}
        onDragLeave={()=>setDrag(false)}
        onDrop={onDrop}
        onClick={()=>inputRef.current?.click()}
        style={{
          border:`2px dashed ${drag?C.black:C.bdrS}`, borderRadius:8,
          backgroundColor: drag?C.bgM:C.bgS,
          padding:"28px 24px", textAlign:"center", cursor:"pointer",
          transition:"all 140ms",
        }}
      >
        <div style={{ fontSize:28, marginBottom:8 }}>☁️</div>
        <div style={{ fontSize:13, fontWeight:600, color:C.t1, marginBottom:4 }}>
          {drag ? "Drop files here" : "Drag & drop files here"}
        </div>
        <div style={{ fontSize:12, color:C.t3, marginBottom:12 }}>or</div>
        <button onClick={e=>{e.stopPropagation(); inputRef.current?.click();}} style={{
          padding:"7px 16px", fontSize:12, fontWeight:600, borderRadius:6,
          border:`1px solid ${C.bdr}`, backgroundColor:C.bg, cursor:"pointer",
          color:C.t1, fontFamily:"Inter,sans-serif",
        }}>Browse files</button>
        {helperText && <div style={{ fontSize:11, color:C.t3, marginTop:10 }}>{helperText}</div>}
      </div>
      <input ref={inputRef} type="file" accept={accept} multiple={multiple} style={{ display:"none" }}
        onChange={e => handleFiles(e.target.files)}/>
      {/* Error messages */}
      {errors.map((err,i)=>(
        <div key={i} style={{ fontSize:12, color:C.err, marginTop:6, display:"flex", gap:6, alignItems:"center" }}>
          <span>⚠</span>{err}
        </div>
      ))}
      {/* File list */}
      {files.length > 0 && (
        <div style={{ marginTop:12, display:"flex", flexDirection:"column", gap:8 }}>
          {files.map(f => (
            <FileRow key={f.name} file={f} progress={progress[f.name]} onRemove={()=>removeFile(f.name)}/>
          ))}
        </div>
      )}
    </div>
  );

  if (variant === "button") return (
    <div>
      {label && <div style={{ fontSize:12, fontWeight:600, color:C.t2, marginBottom:6 }}>{label}</div>}
      <button onClick={()=>inputRef.current?.click()} style={{
        display:"inline-flex", alignItems:"center", gap:8, padding:"8px 14px",
        fontSize:13, fontWeight:500, borderRadius:6, cursor:"pointer",
        border:`1px solid ${C.bdr}`, backgroundColor:C.bg, color:C.t1,
        fontFamily:"Inter,sans-serif", transition:"all 100ms",
      }}>
        <span style={{ fontSize:14 }}>📎</span>
        {files.length > 0 ? `${files.length} file${files.length>1?"s":""} selected` : "Attach file"}
        {files.length > 0 && (
          <span style={{ fontSize:11, padding:"1px 6px", borderRadius:10, backgroundColor:C.black, color:"#fff", fontWeight:600 }}>{files.length}</span>
        )}
      </button>
      {helperText && <div style={{ fontSize:11, color:C.t3, marginTop:6 }}>{helperText}</div>}
      <input ref={inputRef} type="file" accept={accept} multiple={multiple} style={{ display:"none" }}
        onChange={e => handleFiles(e.target.files)}/>
      {errors.map((err,i)=>(
        <div key={i} style={{ fontSize:12, color:C.err, marginTop:4 }}>⚠ {err}</div>
      ))}
      {files.length > 0 && (
        <div style={{ marginTop:10, display:"flex", flexDirection:"column", gap:6 }}>
          {files.map(f => (
            <FileRow key={f.name} file={f} progress={progress[f.name]} onRemove={()=>removeFile(f.name)} compact/>
          ))}
        </div>
      )}
    </div>
  );

  if (variant === "avatar") return (
    <div style={{ display:"flex", alignItems:"center", gap:16 }}>
      {/* Avatar preview */}
      <div style={{ position:"relative", width:72, height:72, borderRadius:"50%",
        backgroundColor:C.bgM, overflow:"hidden", flexShrink:0,
        border:`2px solid ${C.bdr}` }}>
        {files[0] ? (
          <img src={URL.createObjectURL(files[0])} alt="avatar"
            style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
        ) : (
          <div style={{ width:"100%", height:"100%", display:"flex", alignItems:"center",
            justifyContent:"center", fontSize:24, color:C.t3 }}>👤</div>
        )}
        <div onClick={()=>inputRef.current?.click()} style={{
          position:"absolute", inset:0, backgroundColor:"rgba(9,9,13,.45)",
          display:"flex", alignItems:"center", justifyContent:"center",
          cursor:"pointer", opacity:0, transition:"opacity 140ms",
        }}
          onMouseEnter={e=>e.currentTarget.style.opacity=1}
          onMouseLeave={e=>e.currentTarget.style.opacity=0}>
          <span style={{ fontSize:18 }}>📷</span>
        </div>
      </div>
      <div>
        <button onClick={()=>inputRef.current?.click()} style={{
          display:"block", padding:"7px 14px", fontSize:12, fontWeight:600,
          borderRadius:6, border:`1px solid ${C.bdr}`, backgroundColor:C.bg,
          cursor:"pointer", color:C.t1, fontFamily:"Inter,sans-serif", marginBottom:6,
        }}>Upload photo</button>
        {files[0] && (
          <button onClick={()=>setFiles([])} style={{
            display:"block", fontSize:12, color:C.err, background:"none",
            border:"none", cursor:"pointer", padding:0, fontFamily:"Inter,sans-serif",
          }}>Remove</button>
        )}
        {helperText && <div style={{ fontSize:11, color:C.t3, marginTop:4 }}>{helperText}</div>}
      </div>
      <input ref={inputRef} type="file" accept="image/*" style={{ display:"none" }}
        onChange={e => handleFiles(e.target.files)}/>
    </div>
  );

  return null;
}

function FileRow({ file, progress=100, onRemove, compact=false }) {
  const ext = getExt(file.name);
  const done = progress >= 100;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, padding:compact?"8px 10px":"10px 12px",
      backgroundColor:C.bgS, border:`1px solid ${C.bdr}`, borderRadius:6 }}>
      <span style={{ fontSize:compact?14:18, flexShrink:0 }}>{fileIcon(file.name)}</span>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:done?0:4 }}>
          <span style={{ fontSize:12, fontWeight:500, color:C.t1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{file.name}</span>
          <span style={{ fontSize:11, color:C.t3, flexShrink:0, marginLeft:8 }}>{fmtSize(file.size)}</span>
        </div>
        {!done && (
          <div style={{ height:3, backgroundColor:C.bgM, borderRadius:99, overflow:"hidden" }}>
            <div style={{ height:"100%", width:`${progress}%`, backgroundColor:C.black, borderRadius:99, transition:"width 100ms" }}/>
          </div>
        )}
        {done && !compact && <div style={{ fontSize:11, color:C.suc }}>✓ Uploaded</div>}
      </div>
      <button onClick={onRemove} style={{
        background:"none", border:"none", cursor:"pointer", color:C.t3,
        fontSize:16, lineHeight:1, padding:2, flexShrink:0,
      }}>×</button>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// MAIN APP
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  const [comp, setComp] = useState("Stat / KPI Card");
  const [specTab, setSpecTab] = useState("Overview");

  // Stat playground
  const [showSpark, setShowSpark] = useState(true);
  const [showIcon, setShowIcon] = useState(true);
  const [showDelta, setShowDelta] = useState(true);
  const [statLoading, setStatLoading] = useState(false);
  const [statSize, setStatSize] = useState("md");
  const [statCols, setStatCols] = useState("4");

  // File playground
  const [fuVariant, setFuVariant] = useState("dropzone");
  const [fuMultiple, setFuMultiple] = useState(true);

  useEffect(()=>{ setSpecTab("Overview"); },[comp]);

  const kpis = [
    { label:"GMV (30d)",     value:"IDR 4.82M", delta:"+12.4%", deltaDir:"up",   icon:"💰", spark:sparks.gmv,    accent:false },
    { label:"Transactions",  value:"1,204",     delta:"+5.2%",  deltaDir:"up",   icon:"⚡",  spark:sparks.txn,    accent:false },
    { label:"Success Rate",  value:"97.8%",     delta:"+0.3%",  deltaDir:"up",   icon:"✓",   spark:sparks.rate,   accent:false },
    { label:"Avg Ticket",    value:"IDR 3,990", delta:"-1.8%",  deltaDir:"down", icon:"🎫",  spark:sparks.ticket, accent:false },
    { label:"Failed Txn",    value:"24",        delta:"+3",     deltaDir:"down", icon:"⚠",   spark:sparks.failed, accent:true  },
    { label:"Settled (IDR)", value:"3.21M",     delta:"+8.1%",  deltaDir:"up",   icon:"🏦",  spark:sparks.settle, accent:false },
  ];

  return (
    <div style={{ fontFamily:"Inter,-apple-system,sans-serif", backgroundColor:C.bgS, minHeight:"100vh", color:C.t1, fontSize:14 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:${C.bdr};border-radius:4px}
        @keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
        input[type=file]{display:none}
      `}</style>

      {/* HEADER */}
      <div style={{ backgroundColor:C.black, color:"#fff", padding:"20px 32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:34, height:34, backgroundColor:C.accent, borderRadius:7,
            display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13 }}>DK</div>
          <div>
            <div style={{ fontWeight:700, fontSize:17, letterSpacing:"-.3px" }}>DOKU Design System</div>
            <div style={{ fontSize:11, color:"#8E8E9A", marginTop:2 }}>Stat/KPI Card · File Upload — Component Spec v0.1</div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
            {["P1","Components 27–28 / 31"].map(l=>(
              <span key={l} style={{ fontSize:11, fontWeight:600, padding:"3px 8px", borderRadius:4,
                backgroundColor:l==="P1"?"#363640":"#1E1E26", color:"#fff" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* COMPONENT SELECTOR */}
      <div style={{ backgroundColor:C.bg, borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex" }}>
        {COMP_TABS.map(t=>(
          <button key={t} onClick={()=>setComp(t)} style={{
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
        {SPEC_TABS.map(t=>(
          <button key={t} onClick={()=>setSpecTab(t)} style={{
            padding:"9px 14px", fontSize:12, fontWeight:500, border:"none", background:"none",
            cursor:"pointer", fontFamily:"Inter,sans-serif",
            color:t===specTab?C.t1:C.t3,
            borderBottom:t===specTab?`2px solid ${C.black}`:"2px solid transparent",
            marginBottom:-1,
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding:"32px", maxWidth:1100 }}>

        {/* ══════════ STAT / KPI CARD ══════════ */}
        {comp==="Stat / KPI Card" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Stat / KPI Card</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                The Stat Card is the most-viewed component in DOKU Dashboard. It appears at the top of every major page — Transactions, Settlements, Reports, Balances — as a 2–4 column grid communicating the most important metrics at a glance. Every stat has a label, value, and trend delta. Sparklines are optional but strongly recommended for time-series data.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"📊", title:"Always show trend delta", desc:"A metric without a delta is meaningless. Show the change vs. prior period — even if it's 0% — so merchants can assess trajectory." },
                  { e:"✨", title:"Sparkline for time-series", desc:"An 80×28px mini chart behind the value gives instant visual context. Use it for GMV, transactions, success rate. Not needed for point-in-time metrics." },
                  { e:"⚠️", title:"Negative delta = danger color", desc:"Down arrows and negative deltas use err (#B91C1C) pill. Up uses success green. Neutral/zero uses t3. Never use brand red for delta." },
                ].map(c=>(
                  <div key={c.title} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16 }}>
                    <div style={{ fontSize:20, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontWeight:600, fontSize:13, marginBottom:6 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
              <Section title="Dashboard KPI grid — 4 column">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:16 }}>
                  {kpis.slice(0,4).map(k=>(
                    <StatCard key={k.label} {...k} sparkData={sparks[k.label.toLowerCase().replace(/[^a-z]/g,"")]||k.spark}/>
                  ))}
                </div>
              </Section>
              <Section title="6-metric grid — with failed transactions alert card">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
                  {kpis.map(k=>(
                    <StatCard key={k.label} {...k} sparkData={k.spark}/>
                  ))}
                </div>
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
                    {[["sm","SM"],["md","MD"]].map(([v,l])=><Chip key={v} label={l} active={statSize===v} onClick={()=>setStatSize(v)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Grid cols</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["2","3","4"].map(v=><Chip key={v} label={`${v} col`} active={statCols===v} onClick={()=>setStatCols(v)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Elements</div>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                    <Chip label="Sparkline" active={showSpark} onClick={()=>setShowSpark(v=>!v)}/>
                    <Chip label="Icon" active={showIcon} onClick={()=>setShowIcon(v=>!v)}/>
                    <Chip label="Delta" active={showDelta} onClick={()=>setShowDelta(v=>!v)}/>
                    <Chip label="Loading" active={statLoading} onClick={()=>setStatLoading(v=>!v)}/>
                  </div>
                </div>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:`repeat(${statCols},1fr)`, gap:12 }}>
                {kpis.slice(0, parseInt(statCols)).map(k=>(
                  <StatCard key={k.label}
                    label={k.label} value={k.value}
                    delta={showDelta?k.delta:undefined}
                    deltaDir={k.deltaDir}
                    icon={showIcon?k.icon:undefined}
                    sparkData={showSpark?k.spark:undefined}
                    loading={statLoading}
                    size={statSize}
                  />
                ))}
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                <div style={{ width:220, flexShrink:0 }}>
                  <StatCard label="GMV (30d)" value="IDR 4.82M" delta="+12.4%" deltaDir="up" icon="💰" sparkData={sparks.gmv}/>
                </div>
                <div style={{ flex:1, minWidth:280 }}>
                  <AnatomyRow items={[
                    { n:"①", name:"Label", spec:"fontSize 12px, fontWeight 500, color t3, letterSpacing .1. Always uppercase-first. Max 20 chars. No abbreviations unless universally known (GMV, MDR)." },
                    { n:"②", name:"Icon (optional)", spec:"32×32px, borderRadius 8px. Accent card: bg #FFF0F0, icon color accent. Default: bg bgS, icon color t3. Never use brand red icons for non-accent cards." },
                    { n:"③", name:"Value", spec:"fontSize 24px (MD) or 20px (SM), fontWeight 700, color t1, letterSpacing -.5px. For currency: prefix 'IDR' in t3, amount in t1." },
                    { n:"④", name:"Sparkline (optional)", spec:"80×28px SVG. Line: 1.5px stroke, color black (positive) or err (negative trend). Fill: color + 8% opacity. No axes, no labels." },
                    { n:"⑤", name:"Delta pill", spec:"Inline-flex pill. borderRadius 9999. fontSize 11px, fontWeight 600. Up: sucBg + suc text. Down: errBg + err text. Arrow icon + percentage." },
                    { n:"⑥", name:"Period label", spec:"fontSize 11px, color t4. 'vs prev 30d', 'vs prev week', etc. Shorthand preferred." },
                    { n:"⑦", name:"Loading skeleton", spec:"3 bones: label row (80px), value row (60% width, 24px height), delta pill (40% width, 16px height). Shimmer animation." },
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants — Live</h2>
              <Section title="Default — value + delta + sparkline">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12 }}>
                  <StatCard label="Total GMV" value="IDR 4,820,500" delta="+12.4%" deltaDir="up" icon="💰" sparkData={sparks.gmv}/>
                  <StatCard label="Success Rate" value="97.8%" delta="+0.3%" deltaDir="up" icon="✓" sparkData={sparks.rate}/>
                </div>
              </Section>
              <Section title="Negative delta — danger state">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12 }}>
                  <StatCard label="Failed Transactions" value="24" delta="-3 this week" deltaDir="down" icon="⚠" sparkData={sparks.failed} accent/>
                  <StatCard label="Avg Ticket Size" value="IDR 3,990" delta="-1.8%" deltaDir="down" sparkData={sparks.ticket}/>
                </div>
              </Section>
              <Section title="No sparkline — point-in-time metrics">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
                  <StatCard label="Active Payment Links" value="18" delta="+3" deltaDir="up" icon="🔗"/>
                  <StatCard label="Pending Settlements" value="IDR 210K" icon="⏳"/>
                  <StatCard label="API Calls (24h)" value="4,201" delta="+18.2%" deltaDir="up" icon="⚡"/>
                </div>
              </Section>
              <Section title="Loading skeleton">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
                  {[0,1,2,3].map(i=><StatCard key={i} label="" value="" loading/>)}
                </div>
              </Section>
              <Section title="SM size — compact panels">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10 }}>
                  {kpis.slice(0,4).map(k=><StatCard key={k.label} {...k} sparkData={k.spark} size="sm"/>)}
                </div>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Stat/KPI Card</h2>
              <TokenTable rows={[
                ["stat.bg",                  "#FFFFFF",                   "Always white"],
                ["stat.border",              "1px solid #E2E2E6",         "bdr"],
                ["stat.radius",              "8px",                       "radius-lg"],
                ["stat.shadow",              "0 1px 3px rgba(9,9,13,.08)","sh"],
                ["stat.padding.md",          "20px",                      "Default"],
                ["stat.padding.sm",          "16px",                      "Compact variant"],
                ["stat.label.font-size",     "12px",                      ""],
                ["stat.label.font-weight",   "500",                       ""],
                ["stat.label.color",         "#8E8E9A",                   "t3"],
                ["stat.label.letter-spacing","0.1px",                     ""],
                ["stat.value.font-size.md",  "24px",                      ""],
                ["stat.value.font-size.sm",  "20px",                      ""],
                ["stat.value.font-weight",   "700",                       ""],
                ["stat.value.letter-spacing","-.5px",                     ""],
                ["stat.icon.size",           "32px",                      "Width and height"],
                ["stat.icon.radius",         "8px",                       ""],
                ["stat.icon.bg.default",     "#F7F7F8",                   "bgS"],
                ["stat.icon.bg.accent",      "#FFF0F0",                   "Danger/alert card"],
                ["stat.icon.color.default",  "#8E8E9A",                   "t3"],
                ["stat.icon.color.accent",   "#E1251B",                   "accent"],
                ["stat.delta.radius",        "9999px",                    "Pill"],
                ["stat.delta.padding",       "2px 7px",                   ""],
                ["stat.delta.font-size",     "11px",                      ""],
                ["stat.delta.font-weight",   "600",                       ""],
                ["stat.delta.up.bg",         "#F0FBF6",                   "sucBg"],
                ["stat.delta.up.color",      "#008856",                   "suc"],
                ["stat.delta.down.bg",       "#FFF0F0",                   "errBg"],
                ["stat.delta.down.color",    "#B91C1C",                   "err"],
                ["stat.period.font-size",    "11px",                      ""],
                ["stat.period.color",        "#C8C8CF",                   "t4"],
                ["stat.spark.width",         "80px",                      ""],
                ["stat.spark.height",        "28px",                      ""],
                ["stat.spark.stroke-width",  "1.5px",                     ""],
                ["stat.spark.fill-opacity",  "0.08",                      "Area fill"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Stat/KPI Card</h2>
              <DoDont
                dos={[
                  "Always show a delta — even 0% tells the merchant something is stable.",
                  "Use sparklines for time-series metrics (GMV, transactions, success rate). Skip for point-in-time stats (active links, pending settlements).",
                  "Show negative deltas in err red (#B91C1C). Never use brand DOKU red (#E1251B) for delta pills.",
                  "Keep label text short — max 20 chars. 'GMV (30d)' not 'Total Gross Merchandise Value (Last 30 Days)'.",
                  "Use accent=true for alert/warning KPIs (failed txn, error rate) — red icon on white bg.",
                  "Show loading skeletons immediately while data fetches. Never show 0 or — as placeholder values.",
                ]}
                donts={[
                  "Don't put more than 6 KPI cards in a single row. Split into 2 rows of 3 or 4.",
                  "Don't mix MD and SM sizes in the same grid — choose one size per grid.",
                  "Don't use colored card backgrounds — the card bg is always white. Color belongs in the delta pill and icon only.",
                  "Don't use a Stat Card for non-numeric content — use a Default Card or Summary Card instead.",
                  "Don't show sparklines without meaningful data (e.g. only 1–2 data points). Only use sparkline when ≥7 data points are available.",
                  "Don't abbreviate amounts ambiguously. 'IDR 4.82M' is clear. '4.82M' without a currency prefix is not.",
                ]}
              />
            </div>
          )}
        </>)}


        {/* ══════════ FILE UPLOAD ══════════ */}
        {comp==="File Upload" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>File Upload</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                File Upload appears in three contexts in DOKU Dashboard: <strong>Dropzone</strong> for KYC document submission (business license, NPWP, bank statement), <strong>Button</strong> for attaching files to forms (disbursement CSV, webhook payload sample), and <strong>Avatar</strong> for merchant profile photo upload.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"☁️", title:"Dropzone", desc:"Drag & drop target with a Browse button fallback. Best for KYC flows where users need to upload 1–5 documents in one step." },
                  { e:"📎", title:"Button", desc:"Compact attach-file button. Best for forms where file upload is one of many fields. Shows a file count badge when files are attached." },
                  { e:"📷", title:"Avatar crop", desc:"Circular preview + upload button for merchant profile photos. Hover reveals a camera overlay on the preview." },
                ].map(c=>(
                  <div key={c.title} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16 }}>
                    <div style={{ fontSize:20, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontWeight:600, fontSize:13, marginBottom:6 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </div>
                ))}
              </div>
              <Section title="All three variants at a glance">
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
                  <Card>
                    <div style={{ fontSize:12, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:14 }}>Dropzone</div>
                    <FileUpload variant="dropzone" label="Business License" multiple helperText="PDF, JPG, PNG — max 10 MB each"/>
                  </Card>
                  <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                    <Card>
                      <div style={{ fontSize:12, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:14 }}>Button</div>
                      <FileUpload variant="button" label="Disbursement file" multiple helperText="CSV or XLSX — max 5 MB"/>
                    </Card>
                    <Card>
                      <div style={{ fontSize:12, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:14 }}>Avatar</div>
                      <FileUpload variant="avatar" helperText="JPG or PNG · min 200×200px · max 2 MB"/>
                    </Card>
                  </div>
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
                    {["dropzone","button","avatar"].map(v=>(
                      <Chip key={v} label={v} active={fuVariant===v} onClick={()=>setFuVariant(v)}/>
                    ))}
                  </div>
                </div>
                {fuVariant!=="avatar" && (
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Multiple files</div>
                    <div style={{ display:"flex", gap:6 }}>
                      <Chip label="Single" active={!fuMultiple} onClick={()=>setFuMultiple(false)}/>
                      <Chip label="Multiple" active={fuMultiple} onClick={()=>setFuMultiple(true)}/>
                    </div>
                  </div>
                )}
              </div>
              <Card style={{ maxWidth:520 }}>
                <FileUpload
                  variant={fuVariant}
                  multiple={fuVariant!=="avatar" && fuMultiple}
                  label={fuVariant==="dropzone"?"Upload Documents":fuVariant==="button"?"Attach CSV file":undefined}
                  helperText={
                    fuVariant==="dropzone"?"PDF, JPG, PNG · max 10 MB each":
                    fuVariant==="button"?"CSV or XLSX · max 5 MB":
                    "JPG or PNG · min 200×200px · max 2 MB"
                  }
                  maxSize={fuVariant==="button"?5*1024*1024:10*1024*1024}
                />
              </Card>
              <div style={{ marginTop:12, fontSize:12, color:C.t3 }}>
                Variant: <strong>{fuVariant}</strong> · {fuVariant!=="avatar"?(fuMultiple?"Multiple files":"Single file"):"Single image"}
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy — Dropzone</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                <div style={{ width:320, flexShrink:0 }}>
                  <div style={{ border:`2px dashed ${C.bdrS}`, borderRadius:8, backgroundColor:C.bgS, padding:"28px 24px", textAlign:"center" }}>
                    <div style={{ fontSize:28, marginBottom:8 }}>☁️</div>
                    <div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>Drag & drop files here</div>
                    <div style={{ fontSize:12, color:C.t3, marginBottom:12 }}>or</div>
                    <div style={{ display:"inline-block", padding:"7px 16px", fontSize:12, fontWeight:600,
                      border:`1px solid ${C.bdr}`, borderRadius:6, backgroundColor:C.bg }}>Browse files</div>
                    <div style={{ fontSize:11, color:C.t3, marginTop:10 }}>PDF, JPG, PNG · max 10 MB each</div>
                  </div>
                  <div style={{ marginTop:8, display:"flex", flexDirection:"column", gap:6 }}>
                    {[
                      { name:"NPWP_scan.pdf", size:1240000, done:true },
                      { name:"siup_license.jpg", size:870000, done:false, prog:62 },
                    ].map(f=>(
                      <div key={f.name} style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 12px",
                        backgroundColor:C.bgS, border:`1px solid ${C.bdr}`, borderRadius:6 }}>
                        <span style={{ fontSize:16 }}>📄</span>
                        <div style={{ flex:1 }}>
                          <div style={{ display:"flex", justifyContent:"space-between" }}>
                            <span style={{ fontSize:12, fontWeight:500 }}>{f.name}</span>
                            <span style={{ fontSize:11, color:C.t3 }}>{fmtSize(f.size)}</span>
                          </div>
                          {!f.done && <div style={{ height:3, backgroundColor:C.bgM, borderRadius:99, marginTop:4 }}>
                            <div style={{ height:"100%", width:`${f.prog}%`, backgroundColor:C.black, borderRadius:99 }}/>
                          </div>}
                          {f.done && <div style={{ fontSize:11, color:C.suc, marginTop:2 }}>✓ Uploaded</div>}
                        </div>
                        <span style={{ color:C.t3, fontSize:16, cursor:"pointer" }}>×</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ flex:1, minWidth:260 }}>
                  <AnatomyRow items={[
                    { n:"①", name:"Drop zone area", spec:"border: 2px dashed bdrS, borderRadius 8px, bg bgS. Drag-over state: border 2px dashed black, bg bgM. cursor: pointer — entire area is clickable." },
                    { n:"②", name:"Upload icon", spec:"Emoji or icon. 28px. Centered. Not interactive." },
                    { n:"③", name:"Instruction text", spec:"fontSize 13px, fontWeight 600. 'Drag & drop files here'. Changes to 'Drop files here' in drag-over state." },
                    { n:"④", name:"Browse button", spec:"Secondary button style. 12px/600. Clicking it triggers the hidden <input type=file>. Also triggered by clicking anywhere in the drop zone." },
                    { n:"⑤", name:"Helper text", spec:"fontSize 11px, color t3. Shows accepted formats and max size. Always present below the browse button." },
                    { n:"⑥", name:"File row", spec:"bg bgS, border 1px bdr, borderRadius 6px. Icon + filename + file size + remove ×. While uploading: progress bar below filename." },
                    { n:"⑦", name:"Progress bar", spec:"3px height, borderRadius 99. bg: black fill on bgM track. Animates 0→100%. Disappears when done — replaced by ✓ Uploaded text." },
                    { n:"⑧", name:"Error message", spec:"fontSize 12px, color err. ⚠ icon + message. 'filename.pdf exceeds 10 MB'. Shown below the drop zone, above the file list." },
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Variants — Live</h2>
              <Section title="Dropzone — KYC document upload (multiple)" desc="Used in onboarding flows. Accepts PDF, JPG, PNG. Simulates upload progress on drop/select.">
                <Card style={{ maxWidth:480 }}>
                  <FileUpload variant="dropzone" label="Upload Business Documents" multiple
                    helperText="SIUP, NPWP, Bank Statement — PDF or JPG, max 10 MB each" maxSize={10*1024*1024}/>
                </Card>
              </Section>
              <Section title="Button — CSV disbursement import" desc="Compact. Lives inside a form. Shows badge count on attachment.">
                <Card style={{ maxWidth:400 }}>
                  <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                    <div>
                      <label style={{ display:"block", fontSize:12, fontWeight:600, color:C.t2, marginBottom:6 }}>Transfer description</label>
                      <input defaultValue="Batch disbursement Jan 2025" style={{ width:"100%", height:38, padding:"0 12px", fontSize:13, fontFamily:"Inter,sans-serif", border:`1px solid ${C.bdr}`, borderRadius:6, outline:"none" }}/>
                    </div>
                    <FileUpload variant="button" label="Recipient file" multiple
                      helperText="Download template · CSV or XLSX · max 5 MB" maxSize={5*1024*1024}/>
                  </div>
                </Card>
              </Section>
              <Section title="Avatar — merchant profile photo" desc="72px circular preview. Hover shows camera overlay. Remove link appears below upload button.">
                <Card style={{ maxWidth:360 }}>
                  <div style={{ fontSize:13, fontWeight:600, marginBottom:14 }}>Profile Photo</div>
                  <FileUpload variant="avatar" helperText="JPG or PNG · min 200×200px · max 2 MB"/>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — File Upload</h2>
              <TokenTable rows={[
                ["upload.dropzone.bg",           "#F7F7F8",                  "bgS — idle"],
                ["upload.dropzone.bg.dragover",  "#F0F0F2",                  "bgM — drag active"],
                ["upload.dropzone.border",       "2px dashed #C8C8CF",       "bdrS dashed"],
                ["upload.dropzone.border.dragover","2px dashed #09090D",     "Black on drag"],
                ["upload.dropzone.radius",       "8px",                      "radius-lg"],
                ["upload.dropzone.padding",      "28px 24px",                ""],
                ["upload.dropzone.transition",   "all 140ms",                "bg + border color"],
                ["upload.icon.font-size",        "28px",                     "Emoji/icon"],
                ["upload.instruction.font-size", "13px",                     "fontWeight 600"],
                ["upload.helper.font-size",      "11px",                     "color t3"],
                ["upload.filerow.bg",            "#F7F7F8",                  "bgS"],
                ["upload.filerow.border",        "1px solid #E2E2E6",        "bdr"],
                ["upload.filerow.radius",        "6px",                      "radius-md"],
                ["upload.filerow.padding",       "10px 12px",                ""],
                ["upload.filerow.icon.size",     "16px",                     "File type emoji"],
                ["upload.filename.font-size",    "12px",                     "fontWeight 500"],
                ["upload.filesize.font-size",    "11px",                     "color t3"],
                ["upload.progress.height",       "3px",                      "Bar track height"],
                ["upload.progress.bg",           "#F0F0F2",                  "bgM track"],
                ["upload.progress.fill",         "#09090D",                  "black fill"],
                ["upload.progress.radius",       "99px",                     ""],
                ["upload.done.color",            "#008856",                  "suc — ✓ Uploaded"],
                ["upload.error.color",           "#B91C1C",                  "err"],
                ["upload.error.font-size",       "12px",                     ""],
                ["upload.avatar.size",           "72px",                     "Circle preview"],
                ["upload.avatar.border",         "2px solid #E2E2E6",        "bdr"],
                ["upload.avatar.overlay.bg",     "rgba(9,9,13,.45)",         "Hover overlay"],
                ["upload.avatar.overlay.transition","opacity 140ms",         ""],
                ["upload.button.count.bg",       "#09090D",                  "Black badge"],
                ["upload.button.count.color",    "#FFFFFF",                  ""],
                ["upload.button.count.font-size","11px",                     "fontWeight 600"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — File Upload</h2>
              <DoDont
                dos={[
                  "Show upload progress in real time — a 3px progress bar under the filename prevents users from re-submitting.",
                  "List accepted file formats and max size in helper text — always. Especially critical for KYC flows.",
                  "Show a ✓ Uploaded success state per file once the upload is complete.",
                  "Make the entire drop zone clickable, not just the Browse button — reduces friction.",
                  "For multi-file uploads, allow individual file removal (×) without clearing the entire list.",
                  "Validate file size client-side immediately — don't wait for a server error to tell the user the file is too large.",
                ]}
                donts={[
                  "Don't use Dropzone for single-field file inputs inside a dense form — use Button variant instead.",
                  "Don't allow uploads to silently fail — always show an error state with a retry affordance.",
                  "Don't show a generic 'Upload failed' — specify the reason: 'File exceeds 10 MB' or 'Only PDF files are accepted'.",
                  "Don't require the user to click Save before files are sent — upload immediately on selection.",
                  "Don't use avatar upload for document uploads — the circular crop is only for profile photos.",
                  "Don't block the form submission if a file upload is still in progress — disable the submit button until all uploads complete.",
                ]}
              />
            </div>
          )}
        </>)}

      </div>
    </div>
  );
}
