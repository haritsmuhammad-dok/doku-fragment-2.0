import { useState, useRef, useEffect, useCallback } from "react";

const TABS = ["Overview","Anatomy","Variants","States","Usage","Tokens","Figma Guide"];

// ─── TOKENS ──────────────────────────────────────────────────────────────────
const C = {
  black:"#09090D", near:"#1E1E26", dark2:"#363640",
  t1:"#09090D", t2:"#52525E", t3:"#8E8E9A", t4:"#ABABB5", tdis:"#C8C8CF",
  bg:"#FFFFFF", bgS:"#F7F7F8", bgM:"#F0F0F2",
  bdr:"#E2E2E6", bdrStrong:"#C8C8CF", bdrFocus:"#09090D",
  accent:"#E1251B",
  err:"#B91C1C", errBg:"#FFF0F0", errBdr:"#F76B68", errText:"#A0170F",
  suc:"#008856", sucBg:"#F0FBF6", sucBdr:"#4AB98A", sucText:"#005535",
  sh: {
    sm:"0 1px 3px rgba(9,9,13,0.08), 0 1px 2px rgba(9,9,13,0.06)",
    md:"0 4px 16px rgba(9,9,13,0.10), 0 2px 6px rgba(9,9,13,0.06)",
  }
};

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Ic = {
  chevD: <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevU: <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><path d="M4 10l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  check: <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  x:     <svg width={12} height={12} viewBox="0 0 16 16" fill="none"><path d="M3 3l10 10M13 3l-10 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  search:<svg width={14} height={14} viewBox="0 0 16 16" fill="none"><circle cx="6.5" cy="6.5" r="4" stroke="currentColor" strokeWidth="1.4"/><path d="M10 10l3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  xsm:   <svg width={10} height={10} viewBox="0 0 16 16" fill="none"><path d="M3 3l10 10M13 3l-10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>,
  warn:  <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><path d="M8 2L15 14H1L8 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/><path d="M8 6v4M8 11.5h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  ok:    <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4"/><path d="M5 8l2.5 2.5L11 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  flag:  <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M5 10v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  globe: <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4"/><path d="M2 8h12M8 2a8 8 0 010 12M8 2a8 8 0 000 12" stroke="currentColor" strokeWidth="1.2"/></svg>,
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function useClickOutside(ref, cb) {
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) cb(); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [ref, cb]);
}

function Section({ title, sub, children, mb=28 }) {
  return <div style={{ marginBottom: mb }}>
    <h3 style={{ fontSize:15, fontWeight:700, color:C.t1, marginBottom: sub?4:12, marginTop:0 }}>{title}</h3>
    {sub && <p style={{ fontSize:13, color:C.t2, marginTop:0, marginBottom:12, lineHeight:1.6 }}>{sub}</p>}
    {children}
  </div>;
}

function Card({ children, p=20 }) {
  return <div style={{ backgroundColor:"#fff", border:`1px solid ${C.bdr}`, borderRadius:8, padding:p }}>{children}</div>;
}

function TokenRow({ token, val, desc }) {
  return <div style={{ display:"flex", alignItems:"center", gap:12, padding:"7px 0", borderBottom:`1px solid ${C.bgS}` }}>
    <code style={{ fontSize:12, fontFamily:"JetBrains Mono,monospace", color:C.t1, minWidth:280, flexShrink:0 }}>{token}</code>
    <code style={{ fontSize:12, fontFamily:"JetBrains Mono,monospace", color:C.accent, minWidth:90 }}>{val}</code>
    <span style={{ fontSize:12, color:C.t2 }}>{desc}</span>
  </div>;
}

function Label({ text, required, optional }) {
  return <div style={{ fontSize:12, fontWeight:500, color:C.t2, marginBottom:5, display:"flex", gap:4, alignItems:"center" }}>
    {text}
    {required && <span style={{ color:C.accent, fontSize:12 }}>*</span>}
    {optional && <span style={{ fontSize:11, color:C.t4, fontWeight:400 }}>(optional)</span>}
  </div>;
}

function Helper({ text, state }) {
  const col = state==="error"?C.errText : state==="success"?C.sucText : C.t3;
  const ic = state==="error"?Ic.warn : state==="success"?Ic.ok : null;
  return <div style={{ display:"flex", alignItems:"flex-start", gap:4, marginTop:5, fontSize:11, color:col, lineHeight:"16px" }}>
    {ic && <span style={{ display:"flex", flexShrink:0, marginTop:1 }}>{ic}</span>}
    {text}
  </div>;
}

// ─── MENU PORTAL ─────────────────────────────────────────────────────────────
function Menu({ open, options, selected, onSelect, search, searchVal, onSearch, loading, maxH=240, multi }) {
  if (!open) return null;
  const filtered = search ? options.filter(o => o.label.toLowerCase().includes(searchVal.toLowerCase())) : options;
  return (
    <div style={{
      position:"absolute", top:"calc(100% + 4px)", left:0, right:0, zIndex:999,
      backgroundColor:"#fff", border:`1px solid ${C.bdrStrong}`, borderRadius:8,
      boxShadow:C.sh.md, overflow:"hidden"
    }}>
      {search && (
        <div style={{ padding:"8px 10px", borderBottom:`1px solid ${C.bdr}`, display:"flex", alignItems:"center", gap:6 }}>
          <span style={{ color:C.t3, display:"flex", flexShrink:0 }}>{Ic.search}</span>
          <input
            autoFocus value={searchVal} onChange={e=>onSearch(e.target.value)}
            placeholder="Search…"
            style={{ flex:1, border:"none", outline:"none", fontSize:13, color:C.t1, fontFamily:"Inter,sans-serif", backgroundColor:"transparent" }}
          />
          {searchVal && <span onClick={()=>onSearch("")} style={{ color:C.t4, cursor:"pointer", display:"flex" }}>{Ic.xsm}</span>}
        </div>
      )}
      <div style={{ maxHeight:maxH, overflowY:"auto" }}>
        {loading ? (
          <div style={{ padding:24, display:"flex", flexDirection:"column", gap:8 }}>
            {[80,60,70].map((w,i)=>(
              <div key={i} style={{ height:12, width:`${w}%`, borderRadius:4, backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#F0F0F2 50%,#E2E2E6 75%)", backgroundSize:"200% 100%", animation:"shimmer 1.4s infinite" }}/>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ padding:"20px 16px", textAlign:"center", fontSize:13, color:C.t4 }}>No results found</div>
        ) : (
          filtered.map(opt => {
            const isSel = multi ? (selected||[]).includes(opt.value) : selected===opt.value;
            const isDisabled = opt.disabled;
            return (
              <div
                key={opt.value}
                onClick={()=>!isDisabled && onSelect(opt.value)}
                style={{
                  display:"flex", alignItems:"center", gap:10,
                  padding:"9px 12px", cursor: isDisabled?"not-allowed":"pointer",
                  backgroundColor: isSel ? C.bgM : "transparent",
                  color: isDisabled ? C.tdis : isSel ? C.t1 : C.t1,
                  fontSize:13, fontFamily:"Inter,sans-serif",
                  transition:"background 80ms",
                }}
                onMouseEnter={e=>{ if(!isDisabled&&!isSel) e.currentTarget.style.backgroundColor=C.bgS; }}
                onMouseLeave={e=>{ e.currentTarget.style.backgroundColor=isSel?C.bgM:"transparent"; }}
              >
                {multi && (
                  <div style={{
                    width:14, height:14, borderRadius:3, flexShrink:0,
                    border:`1.5px solid ${isSel?C.black:C.bdrStrong}`,
                    backgroundColor:isSel?C.black:"transparent",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    color:"#fff", transition:"all 100ms",
                  }}>
                    {isSel && <svg width={10} height={10} viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-6" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </div>
                )}
                {opt.icon && <span style={{ display:"flex", color: isDisabled?C.tdis:C.t3, flexShrink:0 }}>{opt.icon}</span>}
                <span style={{ flex:1 }}>{opt.label}</span>
                {opt.badge && <span style={{ fontSize:10, fontWeight:600, padding:"1px 6px", borderRadius:9999, backgroundColor:C.bgM, color:C.t2 }}>{opt.badge}</span>}
                {!multi && isSel && <span style={{ color:C.t1, display:"flex" }}>{Ic.check}</span>}
              </div>
            );
          })
        )}
      </div>
      {filtered.length > 0 && multi && (
        <div style={{ padding:"8px 12px", borderTop:`1px solid ${C.bdr}`, display:"flex", justifyContent:"flex-end", gap:8 }}>
          <button onClick={()=>onSelect("__clear__")} style={{ fontSize:12, fontWeight:500, padding:"4px 10px", border:`1px solid ${C.bdr}`, borderRadius:5, backgroundColor:"#fff", color:C.t2, cursor:"pointer" }}>Clear</button>
          <button onClick={()=>onSelect("__done__")} style={{ fontSize:12, fontWeight:500, padding:"4px 10px", border:"none", borderRadius:5, backgroundColor:C.black, color:"#fff", cursor:"pointer" }}>Done</button>
        </div>
      )}
    </div>
  );
}

// ─── SELECT TRIGGER ──────────────────────────────────────────────────────────
function SelectTrigger({ value, placeholder="Select…", open, disabled, state="default", size="md", multi, onClear, onRemoveTag }) {
  const sz = size==="sm" ? {h:32,px:10,py:6,fs:12,r:5} : {h:38,px:12,py:9,fs:13,r:6};
  const bdrCol = state==="error"?C.errBdr : state==="success"?C.sucBdr : open?C.bdrFocus : C.bdr;
  const bdrW = open || state==="error" || state==="success" ? "1.5px" : "1px";
  const ringCol = open ? "rgba(9,9,13,0.10)" : state==="error"?"rgba(185,28,28,0.12)" : state==="success"?"rgba(0,136,86,0.12)" : "transparent";
  const hasVal = multi ? value && value.length>0 : !!value;

  return (
    <div style={{
      display:"flex", alignItems:"center", gap:6, flexWrap: multi?"wrap":"nowrap",
      padding:`${sz.py}px ${sz.px}px`, minHeight:sz.h,
      backgroundColor: disabled?C.bgS:"#fff",
      border:`${bdrW} solid ${bdrCol}`, borderRadius:sz.r,
      boxShadow: open||state!=="default" ? `0 0 0 3px ${ringCol}` : "none",
      cursor: disabled?"not-allowed":"pointer",
      transition:"border-color 120ms, box-shadow 120ms",
      position:"relative",
    }}>
      {/* Tags for multi */}
      {multi && value && value.length>0 && value.map(v=>(
        <span key={v} style={{ display:"inline-flex", alignItems:"center", gap:3, padding:"1px 6px 1px 8px", backgroundColor:C.bgM, border:`1px solid ${C.bdr}`, borderRadius:4, fontSize:11, fontWeight:500, color:C.t1, flexShrink:0 }}>
          {v}
          <span onClick={e=>{e.stopPropagation(); onRemoveTag(v);}} style={{ display:"flex", color:C.t3, cursor:"pointer", padding:"1px" }}>{Ic.xsm}</span>
        </span>
      ))}
      {/* Placeholder / single value */}
      {!multi && (
        <span style={{ flex:1, fontSize:sz.fs, color: value ? C.t1 : C.t4, fontFamily:"Inter,sans-serif", userSelect:"none", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
          {value || placeholder}
        </span>
      )}
      {multi && (!value||value.length===0) && (
        <span style={{ flex:1, fontSize:sz.fs, color:C.t4, fontFamily:"Inter,sans-serif" }}>{placeholder}</span>
      )}
      {/* Trailing icons */}
      <div style={{ display:"flex", alignItems:"center", gap:4, marginLeft:"auto", flexShrink:0 }}>
        {hasVal && !disabled && onClear && (
          <span onClick={e=>{e.stopPropagation(); onClear();}} style={{ display:"flex", color:C.t4, padding:2, borderRadius:3, cursor:"pointer" }}>{Ic.x}</span>
        )}
        {state==="error" && <span style={{ display:"flex", color:C.errText }}>{Ic.warn}</span>}
        {state==="success" && <span style={{ display:"flex", color:C.sucText }}>{Ic.ok}</span>}
        <span style={{ display:"flex", color: open?C.t1:C.t4, transition:"color 120ms" }}>{open?Ic.chevU:Ic.chevD}</span>
      </div>
    </div>
  );
}

// ─── SINGLE SELECT ────────────────────────────────────────────────────────────
function SingleSelect({ label, placeholder, options, state="default", size="md", helperText, required, disabled, searchable, groupId }) {
  const [open, setOpen] = useState(false);
  const [val, setVal] = useState(null);
  const [q, setQ] = useState("");
  const ref = useRef(null);
  useClickOutside(ref, ()=>setOpen(false));
  const disp = val ? options.find(o=>o.value===val)?.label : null;
  return (
    <div style={{ position:"relative" }} ref={ref}>
      {label && <Label text={label} required={required}/>}
      <div onClick={()=>!disabled&&setOpen(o=>!o)}>
        <SelectTrigger value={disp} placeholder={placeholder} open={open} disabled={disabled} state={state} size={size} onClear={()=>setVal(null)}/>
      </div>
      <Menu open={open} options={options} selected={val} onSelect={v=>{setVal(v);setOpen(false);setQ("");}} search={searchable} searchVal={q} onSearch={setQ}/>
      {helperText && <Helper text={helperText} state={state}/>}
    </div>
  );
}

// ─── MULTI SELECT ─────────────────────────────────────────────────────────────
function MultiSelect({ label, placeholder, options, state="default", size="md", helperText, required, disabled }) {
  const [open, setOpen] = useState(false);
  const [vals, setVals] = useState([]);
  const [q, setQ] = useState("");
  const ref = useRef(null);
  useClickOutside(ref, ()=>setOpen(false));

  const toggle = useCallback(v => {
    if (v==="__clear__") { setVals([]); return; }
    if (v==="__done__") { setOpen(false); return; }
    setVals(p => p.includes(v) ? p.filter(x=>x!==v) : [...p,v]);
  }, []);

  return (
    <div style={{ position:"relative" }} ref={ref}>
      {label && <Label text={label} required={required}/>}
      <div onClick={()=>!disabled&&setOpen(o=>!o)}>
        <SelectTrigger value={vals} placeholder={placeholder} open={open} disabled={disabled} state={state} size={size} multi
          onClear={()=>setVals([])} onRemoveTag={t=>setVals(p=>p.filter(x=>x!==t))}/>
      </div>
      <Menu open={open} options={options} selected={vals} onSelect={toggle} search={false} searchVal={q} onSearch={setQ} multi/>
      {helperText && <Helper text={helperText} state={state}/>}
    </div>
  );
}

// ─── SAMPLE DATA ─────────────────────────────────────────────────────────────
const BANKS = [
  {value:"bca",   label:"BCA",       badge:"Popular", icon:Ic.flag},
  {value:"bni",   label:"BNI",       icon:Ic.flag},
  {value:"bri",   label:"BRI",       icon:Ic.flag},
  {value:"mandiri",label:"Mandiri",  icon:Ic.flag},
  {value:"permata",label:"Permata",  icon:Ic.flag},
  {value:"cimb",  label:"CIMB Niaga",icon:Ic.flag},
  {value:"ocbc",  label:"OCBC",      icon:Ic.flag, disabled:true},
];

const METHODS = [
  {value:"qris",  label:"QRIS",      badge:"Recommended"},
  {value:"va",    label:"Virtual Account"},
  {value:"cc",    label:"Credit Card"},
  {value:"emoneyGopay", label:"GoPay"},
  {value:"emoneyOvo",   label:"OVO"},
  {value:"emoneyDana",  label:"DANA"},
];

const COUNTRIES = [
  {value:"id",label:"Indonesia",icon:Ic.globe},
  {value:"sg",label:"Singapore",icon:Ic.globe},
  {value:"my",label:"Malaysia",icon:Ic.globe},
  {value:"ph",label:"Philippines",icon:Ic.globe},
  {value:"th",label:"Thailand",icon:Ic.globe},
  {value:"vn",label:"Vietnam",icon:Ic.globe},
];

const STATUS_OPTS = [
  {value:"settled", label:"Settled"},
  {value:"pending", label:"Pending"},
  {value:"failed",  label:"Failed"},
  {value:"refunded",label:"Refunded"},
  {value:"voided",  label:"Voided"},
];

// ─── PROP TOGGLE ─────────────────────────────────────────────────────────────
function PT({ label, active, onClick }) {
  return <button onClick={onClick} style={{ padding:"4px 10px", fontSize:12, fontWeight:500, border:`1px solid ${active?C.black:C.bdr}`, borderRadius:5, cursor:"pointer", backgroundColor:active?C.black:"#fff", color:active?"#fff":C.t2, fontFamily:"Inter,sans-serif", transition:"all 100ms" }}>{label}</button>;
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("Overview");
  const [pgSize, setPgSize] = useState("md");
  const [pgState, setPgState] = useState("default");
  const [pgSearch, setPgSearch] = useState(false);
  const [pgDisabled, setPgDisabled] = useState(false);
  const [pgMulti, setPgMulti] = useState(false);
  const [pgKey, setPgKey] = useState(0);

  const stateHelper = {
    default:"", error:"Please select a valid settlement bank", success:"Bank verified successfully", warning:""
  };

  return (
    <div style={{ fontFamily:"Inter,-apple-system,sans-serif", backgroundColor:C.bgS, minHeight:"100vh", color:C.t1 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        * { box-sizing: border-box; }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
      `}</style>

      {/* HEADER */}
      <div style={{ backgroundColor:C.black, color:"#fff", padding:"20px 32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:34, height:34, backgroundColor:C.accent, borderRadius:7, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13, flexShrink:0 }}>DK</div>
          <div>
            <div style={{ fontWeight:700, fontSize:17, letterSpacing:"-.3px" }}>DOKU Design System</div>
            <div style={{ fontSize:11, color:"#8E8E9A", marginTop:2 }}>Select / Dropdown — Component Spec v0.1</div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:6 }}>
            {["P0","Component 6/~20"].map(l=>(
              <span key={l} style={{ fontSize:11, fontWeight:600, padding:"3px 8px", borderRadius:4, backgroundColor:l==="P0"?C.accent:"#1E1E26", color:"#fff" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={{ backgroundColor:"#fff", borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex", gap:2, overflowX:"auto" }}>
        {TABS.map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{ padding:"11px 14px", fontSize:13, fontWeight:500, border:"none", background:"none", cursor:"pointer", color:tab===t?C.t1:C.t3, borderBottom:tab===t?`2px solid ${C.accent}`:"2px solid transparent", marginBottom:-1, whiteSpace:"nowrap" }}>{t}</button>
        ))}
      </div>

      <div style={{ padding:"28px 32px", maxWidth:1100 }}>

        {/* ── OVERVIEW ── */}
        {tab==="Overview" && <div>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Select / Dropdown</h2>
          <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:680, marginTop:0, marginBottom:24 }}>
            Select enables users to choose one or multiple values from a predefined list. In DOKU Dashboard it powers everything from settlement bank selection and payment method filtering to country pickers and status filters. Three distinct variants cover all use cases: Single, Multi, and Searchable.
          </p>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12, marginBottom:28 }}>
            {[
              {e:"1️⃣", t:"Single Select", d:"One value. Replaces a native <select>. Simple list, icon support, clearable."},
              {e:"☑️", t:"Multi Select", d:"Multiple values. Tags in trigger. Checkbox list. Clear + Done actions in menu footer."},
              {e:"🔍", t:"Searchable", d:"Inline search input at top of menu. For long lists (banks, countries, merchants)."},
            ].map(p=>(
              <Card key={p.t}>
                <div style={{ fontSize:20, marginBottom:8 }}>{p.e}</div>
                <div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>{p.t}</div>
                <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{p.d}</div>
              </Card>
            ))}
          </div>

          <Section title="Quick Gallery — Live Demos">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:20 }}>
              <SingleSelect label="Settlement Bank" placeholder="Choose bank…" options={BANKS} required searchable/>
              <MultiSelect label="Payment Methods" placeholder="Select methods…" options={METHODS}/>
              <SingleSelect label="Transaction Status" placeholder="All statuses" options={STATUS_OPTS}/>
              <SingleSelect label="Country" placeholder="Select country…" options={COUNTRIES} searchable/>
              <SingleSelect label="Bank (error state)" placeholder="Choose bank…" options={BANKS} state="error" helperText="Please select a valid settlement bank"/>
              <SingleSelect label="Bank (success state)" placeholder="Choose bank…" options={BANKS} state="success" helperText="Bank account verified"/>
            </div>
          </Section>
        </div>}

        {/* ── ANATOMY ── */}
        {tab==="Anatomy" && <div>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Anatomy</h2>
          <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:680, marginTop:0, marginBottom:24 }}>
            The Select component has two distinct parts: the <strong>Trigger</strong> (always visible) and the <strong>Menu</strong> (portal-rendered, mounted on open). Each has its own slot structure.
          </p>

          {/* Trigger anatomy */}
          <Section title="Trigger anatomy" mb={16}>
            <Card>
              <div style={{ display:"flex", gap:32, alignItems:"flex-start", flexWrap:"wrap" }}>
                <div style={{ flex:1, minWidth:300 }}>
                  {/* annotated trigger */}
                  <div style={{ marginBottom:16 }}>
                    <div style={{ fontSize:11, fontWeight:600, color:C.t3, textTransform:"uppercase", letterSpacing:.5, marginBottom:8 }}>Trigger — closed</div>
                    <div style={{ border:`1px solid ${C.bdr}`, borderRadius:6, padding:"9px 12px", display:"flex", alignItems:"center", gap:8, backgroundColor:"#fff" }}>
                      <span style={{ flex:1, fontSize:13, color:C.t1 }}>BCA</span>
                      <span style={{ display:"flex", color:C.t4 }}>{Ic.x}</span>
                      <span style={{ display:"flex", color:C.t4 }}>{Ic.chevD}</span>
                    </div>
                  </div>
                  <div style={{ marginBottom:16 }}>
                    <div style={{ fontSize:11, fontWeight:600, color:C.t3, textTransform:"uppercase", letterSpacing:.5, marginBottom:8 }}>Trigger — multi with tags</div>
                    <div style={{ border:`1.5px solid ${C.black}`, borderRadius:6, padding:"7px 10px", display:"flex", alignItems:"center", gap:6, flexWrap:"wrap", backgroundColor:"#fff", boxShadow:`0 0 0 3px rgba(9,9,13,0.10)` }}>
                      {["QRIS","VA","GoPay"].map(t=>(
                        <span key={t} style={{ display:"inline-flex", alignItems:"center", gap:3, padding:"1px 6px 1px 8px", backgroundColor:C.bgM, border:`1px solid ${C.bdr}`, borderRadius:4, fontSize:11, fontWeight:500 }}>
                          {t} <span style={{ display:"flex", color:C.t3 }}>{Ic.xsm}</span>
                        </span>
                      ))}
                      <span style={{ display:"flex", color:C.t4, marginLeft:"auto" }}>{Ic.chevU}</span>
                    </div>
                  </div>
                </div>
                <div style={{ flex:1, minWidth:240 }}>
                  <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                    <thead>
                      <tr style={{ backgroundColor:C.bgS, borderBottom:`1px solid ${C.bdr}` }}>
                        {["#","Slot","Required"].map(h=>(
                          <th key={h} style={{ padding:"7px 10px", textAlign:"left", fontSize:11, fontWeight:600, color:C.t2, letterSpacing:.4, textTransform:"uppercase" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        [1,"Label","No","Above trigger, same as Input label"],
                        [2,"Value / Placeholder","Yes","Text or tag list"],
                        [3,"Clear (×)","No","Only when has value + clearable=true"],
                        [4,"Status icon","No","Error/Success trailing icon"],
                        [5,"Chevron","Yes","Rotates 180° when open"],
                        [6,"Helper / Error text","No","Below trigger"],
                      ].map(([n,s,r,d])=>(
                        <tr key={n} style={{ borderBottom:`1px solid ${C.bgS}` }}>
                          <td style={{ padding:"8px 10px", fontWeight:700, color:C.accent, width:20 }}>{n}</td>
                          <td style={{ padding:"8px 10px", fontWeight:600 }}>{s}</td>
                          <td style={{ padding:"8px 10px" }}><span style={{ fontSize:10, fontWeight:700, padding:"2px 5px", borderRadius:3, backgroundColor:r==="Yes"?C.black:C.bgM, color:r==="Yes"?"#fff":C.t2 }}>{r}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>
          </Section>

          {/* Menu anatomy */}
          <Section title="Menu anatomy" mb={16}>
            <Card>
              <div style={{ display:"grid", gridTemplateColumns:"220px 1fr", gap:24, alignItems:"flex-start" }}>
                {/* Visual menu */}
                <div style={{ border:`1px solid ${C.bdrStrong}`, borderRadius:8, overflow:"hidden", boxShadow:C.sh.md }}>
                  {/* Search */}
                  <div style={{ padding:"8px 10px", borderBottom:`1px solid ${C.bdr}`, display:"flex", alignItems:"center", gap:6, backgroundColor:"#fff" }}>
                    <span style={{ color:C.t3, display:"flex" }}>{Ic.search}</span>
                    <span style={{ fontSize:12, color:C.t4 }}>Search…</span>
                  </div>
                  {/* Group label */}
                  <div style={{ padding:"8px 12px 4px", fontSize:10, fontWeight:700, color:C.t4, textTransform:"uppercase", letterSpacing:.6 }}>Popular</div>
                  {/* Option — highlighted */}
                  <div style={{ padding:"9px 12px", backgroundColor:C.bgM, display:"flex", alignItems:"center", gap:8, fontSize:13 }}>
                    <span style={{ display:"flex", color:C.t3 }}>{Ic.flag}</span>
                    <span style={{ flex:1, fontWeight:500 }}>BCA</span>
                    <span style={{ fontSize:10, fontWeight:600, padding:"1px 5px", borderRadius:9999, backgroundColor:C.bgS, color:C.t2 }}>Popular</span>
                    <span style={{ display:"flex", color:C.t1 }}>{Ic.check}</span>
                  </div>
                  {/* Option */}
                  <div style={{ padding:"9px 12px", display:"flex", alignItems:"center", gap:8, fontSize:13 }}>
                    <span style={{ display:"flex", color:C.t3 }}>{Ic.flag}</span>
                    <span>BNI</span>
                  </div>
                  {/* Disabled option */}
                  <div style={{ padding:"9px 12px", display:"flex", alignItems:"center", gap:8, fontSize:13, color:C.tdis }}>
                    <span style={{ display:"flex" }}>{Ic.flag}</span>
                    <span>OCBC (disabled)</span>
                  </div>
                  {/* Footer */}
                  <div style={{ padding:"8px 12px", borderTop:`1px solid ${C.bdr}`, display:"flex", justifyContent:"flex-end", gap:6 }}>
                    <span style={{ fontSize:11, fontWeight:500, padding:"3px 8px", border:`1px solid ${C.bdr}`, borderRadius:4, color:C.t2 }}>Clear</span>
                    <span style={{ fontSize:11, fontWeight:500, padding:"3px 8px", backgroundColor:C.black, borderRadius:4, color:"#fff" }}>Done</span>
                  </div>
                </div>
                {/* Slots table */}
                <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
                  <thead>
                    <tr style={{ backgroundColor:C.bgS, borderBottom:`1px solid ${C.bdr}` }}>
                      {["Zone","Required","Notes"].map(h=>(
                        <th key={h} style={{ padding:"7px 10px", textAlign:"left", fontSize:11, fontWeight:600, color:C.t2, letterSpacing:.4, textTransform:"uppercase" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Search field","No","Only on searchable variant. Auto-focuses on open."],
                      ["Group label","No","Optional section header. Uppercase 10px, not selectable."],
                      ["Option row","Yes","Leading icon, label text, badge, trailing check (single) or checkbox (multi)."],
                      ["Disabled option","No","Visually muted. Not clickable. Never removed from list."],
                      ["Empty state","Conditional","Shown when search returns no results."],
                      ["Menu footer","No","Multi-select only. Clear + Done actions."],
                    ].map(([z,r,d])=>(
                      <tr key={z} style={{ borderBottom:`1px solid ${C.bgS}` }}>
                        <td style={{ padding:"9px 10px", fontWeight:600 }}>{z}</td>
                        <td style={{ padding:"9px 10px" }}><span style={{ fontSize:10, fontWeight:700, padding:"2px 5px", borderRadius:3, backgroundColor:r==="Yes"?C.black:C.bgM, color:r==="Yes"?"#fff":C.t2 }}>{r}</span></td>
                        <td style={{ padding:"9px 10px", color:C.t2, lineHeight:1.5 }}>{d}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </Section>
        </div>}

        {/* ── VARIANTS ── */}
        {tab==="Variants" && <div>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Variants</h2>
          <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:680, marginTop:0, marginBottom:24 }}>All three variants share the same trigger shell and menu system. The difference is in behaviour and menu chrome.</p>

          <Section title="1 — Single Select" sub="The default variant. Choosing an option closes the menu immediately. Supports icons, badges, and disabled options.">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
              <SingleSelect label="Settlement Bank" placeholder="Choose bank…" options={BANKS} required/>
              <SingleSelect label="Transaction Status" placeholder="All statuses" options={STATUS_OPTS}/>
              <SingleSelect label="Size SM" placeholder="Select…" options={STATUS_OPTS} size="sm"/>
            </div>
          </Section>

          <Section title="2 — Searchable Single Select" sub="Adds a persistent search field at the top of the menu. Best for lists of 8+ items. Auto-focuses search on open.">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              <SingleSelect label="Bank (searchable)" placeholder="Type to search banks…" options={BANKS} searchable/>
              <SingleSelect label="Country" placeholder="Select country…" options={COUNTRIES} searchable/>
            </div>
          </Section>

          <Section title="3 — Multi Select" sub="Checkbox-style option rows. Selected values render as dismissible tags in the trigger. Menu stays open after selection. Footer has Clear + Done.">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              <MultiSelect label="Payment Methods" placeholder="Select methods…" options={METHODS}/>
              <MultiSelect label="Transaction Status" placeholder="Filter by status…" options={STATUS_OPTS}/>
            </div>
          </Section>

          <Section title="4 — Filter variant (no label, compact)" sub="Used in table toolbars and filter bars. Inherits the SM size, no label, no helper text.">
            <div style={{ display:"flex", gap:8, alignItems:"center", padding:16, backgroundColor:C.bgS, borderRadius:8 }}>
              <span style={{ fontSize:12, fontWeight:500, color:C.t2, flexShrink:0 }}>Filter:</span>
              <div style={{ width:160 }}><SingleSelect placeholder="Status" options={STATUS_OPTS} size="sm"/></div>
              <div style={{ width:180 }}><SingleSelect placeholder="Payment method" options={METHODS} size="sm"/></div>
              <div style={{ width:160 }}><SingleSelect placeholder="Bank" options={BANKS} size="sm" searchable/></div>
            </div>
            <div style={{ fontSize:12, color:C.t3, marginTop:8 }}>← SM size · no label · no helper · used in table toolbars</div>
          </Section>

          <Section title="5 — Disabled options within list" sub="Individual options can be disabled (e.g. bank under maintenance). They appear muted and are not clickable but remain visible.">
            <div style={{ maxWidth:260 }}>
              <SingleSelect label="Settlement Bank" placeholder="Choose bank…" options={BANKS}/>
            </div>
            <div style={{ fontSize:12, color:C.t3, marginTop:8 }}>OCBC in the list is disabled — hover it in the open menu to see the not-allowed cursor</div>
          </Section>
        </div>}

        {/* ── STATES ── */}
        {tab==="States" && <div>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>States</h2>
          <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:680, marginTop:0, marginBottom:24 }}>
            Select shares the same state model as the Input component. The focus state is triggered on trigger click (menu open). All states are driven by the <code style={{ fontFamily:"JetBrains Mono,monospace", fontSize:12 }}>state</code> prop.
          </p>

          {/* Interactive playground */}
          <Section title="Interactive Playground">
            <Card>
              <div style={{ display:"flex", gap:16, flexWrap:"wrap", marginBottom:16 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:600, color:C.t3, textTransform:"uppercase", letterSpacing:.5, marginBottom:6 }}>Size</div>
                  <div style={{ display:"flex", gap:4 }}>{["sm","md"].map(s=><PT key={s} label={s.toUpperCase()} active={pgSize===s} onClick={()=>setPgSize(s)}/>)}</div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:600, color:C.t3, textTransform:"uppercase", letterSpacing:.5, marginBottom:6 }}>State</div>
                  <div style={{ display:"flex", gap:4 }}>{["default","error","success"].map(s=><PT key={s} label={s} active={pgState===s} onClick={()=>setPgState(s)}/>)}</div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:600, color:C.t3, textTransform:"uppercase", letterSpacing:.5, marginBottom:6 }}>Props</div>
                  <div style={{ display:"flex", gap:4 }}>
                    <PT label="Searchable" active={pgSearch} onClick={()=>setPgSearch(p=>!p)}/>
                    <PT label="Multi" active={pgMulti} onClick={()=>{setPgMulti(p=>!p); setPgKey(k=>k+1);}}/>
                    <PT label="Disabled" active={pgDisabled} onClick={()=>setPgDisabled(p=>!p)}/>
                  </div>
                </div>
              </div>
              <div style={{ padding:24, backgroundColor:C.bgS, borderRadius:8, display:"flex", justifyContent:"center" }}>
                <div style={{ width:280, position:"relative" }}>
                  {pgMulti
                    ? <MultiSelect key={pgKey} label="Select value" placeholder="Choose options…" options={METHODS} state={pgState} size={pgSize} disabled={pgDisabled} helperText={stateHelper[pgState]||undefined}/>
                    : <SingleSelect key={pgKey} label="Select value" placeholder="Choose option…" options={BANKS} state={pgState} size={pgSize} disabled={pgDisabled} searchable={pgSearch} helperText={stateHelper[pgState]||undefined}/>
                  }
                </div>
              </div>
              <div style={{ marginTop:12, padding:"10px 14px", backgroundColor:C.bgS, borderRadius:6 }}>
                <code style={{ fontSize:12, fontFamily:"JetBrains Mono,monospace", color:C.t2 }}>
                  {`<Select variant="${pgMulti?"multi":"single"}" size="${pgSize}" state="${pgState}"${pgSearch?' searchable':''}${pgDisabled?' disabled':''} />`}
                </code>
              </div>
            </Card>
          </Section>

          {/* State matrix */}
          <Section title="State matrix">
            <Card p={0}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                <thead>
                  <tr style={{ backgroundColor:C.bgS, borderBottom:`1px solid ${C.bdr}` }}>
                    {["State","Trigger border","Focus ring","Chevron","Helper text","When"].map(h=>(
                      <th key={h} style={{ padding:"9px 14px", textAlign:"left", fontSize:11, fontWeight:600, color:C.t2, letterSpacing:.4, textTransform:"uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Default",   "1px #E2E2E6",  "—",              "Gray",  "Optional hint text",      "Idle, no value"],
                    ["Open",      "1.5px #09090D","0 0 0 3px rgba(9,9,13,.1)","Dark+Up","—",             "Menu visible"],
                    ["Filled",    "1px #E2E2E6",  "—",              "Gray",  "—",                       "Value selected, closed"],
                    ["Error",     "1.5px #F76B68","0 0 0 3px rgba(185,28,28,.12)","Gray","Error message, danger icon","Validation fail"],
                    ["Success",   "1.5px #4AB98A","0 0 0 3px rgba(0,136,86,.12)","Gray","Success message, check icon","Validated OK"],
                    ["Disabled",  "1px #E2E2E6",  "—",              "Muted", "—",                       "Not interactive"],
                    ["Loading",   "1px #E2E2E6",  "—",              "—",     "—",                       "Options async loading"],
                  ].map(([s,...cols],i)=>(
                    <tr key={s} style={{ borderBottom:`1px solid ${C.bgS}`, backgroundColor:i%2?"#FAFAFA":"#fff" }}>
                      <td style={{ padding:"10px 14px", fontWeight:600 }}>{s}</td>
                      {cols.map((c,j)=>(
                        <td key={j} style={{ padding:"10px 14px", fontFamily:j<2?"JetBrains Mono,monospace":"Inter,sans-serif", fontSize:j<2?11:13, color:C.t2, lineHeight:1.5 }}>{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </Section>

          {/* All states preview */}
          <Section title="All states — visual preview">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:16 }}>
              {[
                {label:"Default",    state:"default",  helper:undefined,   dis:false},
                {label:"Error",      state:"error",    helper:"Please select a settlement bank", dis:false},
                {label:"Success",    state:"success",  helper:"Bank account verified", dis:false},
                {label:"Disabled",   state:"default",  helper:undefined,   dis:true},
              ].map(s=>(
                <SingleSelect key={s.label} label={s.label} placeholder="Choose bank…" options={BANKS} state={s.state} helperText={s.helper} disabled={s.dis}/>
              ))}
            </div>
          </Section>
        </div>}

        {/* ── USAGE ── */}
        {tab==="Usage" && <div>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Usage Guidelines</h2>
          <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:680, marginTop:0, marginBottom:24 }}>Rules for consistent, accessible use across DOKU Dashboard merchant and developer surfaces.</p>

          <Section title="Do / Don't">
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:24 }}>
              <div style={{ backgroundColor:C.sucBg, border:`1px solid ${C.sucBdr}`, borderRadius:8, padding:16 }}>
                <div style={{ fontSize:12, fontWeight:700, color:C.sucText, letterSpacing:.5, textTransform:"uppercase", marginBottom:12 }}>✓ Do</div>
                {[
                  ["Use searchable for 8+ options","Bank list, country picker, merchant list — all need search. 5 items or fewer: plain single."],
                  ["Always pair with a label","Never use a standalone placeholder as the label. Labels are persistent; placeholders disappear."],
                  ["Use multi for filter bars","Transaction status, payment methods — these are naturally multi-value filters."],
                  ["Show disabled options in list","If a bank is under maintenance, show it as disabled with a tooltip. Don't silently remove it."],
                  ["Use SM size in table toolbars","Filter selects in table headers/toolbars should always be size=sm to match row density."],
                ].map(([r,e])=>(
                  <div key={r} style={{ marginBottom:10 }}>
                    <div style={{ fontSize:12, fontWeight:500, color:C.sucText, marginBottom:3 }}>{r}</div>
                    <div style={{ fontSize:11, color:C.t2, lineHeight:1.5 }}>{e}</div>
                  </div>
                ))}
              </div>
              <div style={{ backgroundColor:C.errBg, border:`1px solid ${C.errBdr}`, borderRadius:8, padding:16 }}>
                <div style={{ fontSize:12, fontWeight:700, color:C.errText, letterSpacing:.5, textTransform:"uppercase", marginBottom:12 }}>✗ Don't</div>
                {[
                  ["Don't use Select for 2–3 options","Use Radio buttons or a Toggle instead. Select adds interaction cost for tiny lists."],
                  ["Don't use multi for exclusive choices","If options are mutually exclusive (e.g. currency), always use single select."],
                  ["Don't rely on color alone for state","Error/success must include text helper. Red border alone fails accessibility."],
                  ["Don't nest selects inside select menus","No cascading dropdowns. Use a two-step flow (modal or next field) instead."],
                  ["Don't skip the empty state","If async search returns nothing, always show 'No results found'. Never show a blank list."],
                ].map(([r,e])=>(
                  <div key={r} style={{ marginBottom:10 }}>
                    <div style={{ fontSize:12, fontWeight:500, color:C.errText, marginBottom:3 }}>{r}</div>
                    <div style={{ fontSize:11, color:C.t2, lineHeight:1.5 }}>{e}</div>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section title="When to use which variant">
            <Card>
              {[
                ["Single (plain)","2–7 options, exclusive choice","Settlement status, billing cycle, currency (IDR/USD)"],
                ["Single + searchable","8+ options, exclusive choice","Bank list (40+), country picker, merchant ID lookup"],
                ["Multi","Multiple allowed, filter context","Payment methods filter, status filter, tag assignment"],
                ["Radio buttons instead","2–3 options, visible at a glance","Payment direction (Inbound/Outbound), gender, yes/no"],
                ["Combobox instead","Free-text + suggestions","Merchant name with autocomplete (future component)"],
              ].map(([v,when,ex])=>(
                <div key={v} style={{ display:"flex", gap:12, padding:"10px 0", borderBottom:`1px solid ${C.bgS}` }}>
                  <span style={{ fontSize:12, fontWeight:600, color:C.t1, minWidth:160, flexShrink:0 }}>{v}</span>
                  <span style={{ fontSize:12, color:C.t2, minWidth:200 }}>{when}</span>
                  <span style={{ fontSize:12, color:C.t3, fontStyle:"italic" }}>{ex}</span>
                </div>
              ))}
            </Card>
          </Section>

          <Section title="Accessibility">
            <Card>
              {[
                ["Keyboard: Trigger","Tab to focus trigger. Enter/Space to open menu. Escape to close."],
                ["Keyboard: Menu nav","↑↓ Arrow keys to navigate options. Enter to select. Escape to close without selection."],
                ["Keyboard: Search","When searchable, focus jumps to search input on open. Type to filter. Tab exits."],
                ["ARIA roles","Trigger: role=combobox, aria-expanded, aria-haspopup=listbox. Menu: role=listbox. Options: role=option, aria-selected."],
                ["ARIA: Multi","Each checkbox option: role=option, aria-checked. Group: aria-multiselectable=true."],
                ["Disabled options","aria-disabled=true on disabled options. Still navigable but not activatable."],
                ["Focus ring","2px solid #09090D on trigger focus. Never suppress. Menu options: 2px inset ring on keyboard focus."],
                ["Error announcement","aria-describedby links trigger to helper text element. Screen reader announces error on blur."],
                ["Label required","Never use placeholder-only selects. Always provide a visible label or aria-label."],
              ].map(([t,d])=>(
                <div key={t} style={{ display:"flex", gap:12, padding:"9px 0", borderBottom:`1px solid ${C.bgS}` }}>
                  <span style={{ fontSize:12, fontWeight:600, color:C.t1, minWidth:180, flexShrink:0 }}>{t}</span>
                  <span style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{d}</span>
                </div>
              ))}
            </Card>
          </Section>
        </div>}

        {/* ── TOKENS ── */}
        {tab==="Tokens" && <div>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Design Tokens</h2>
          <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:680, marginTop:0, marginBottom:24 }}>Select reuses Input tokens for trigger states. Component-level tokens are specific to the menu overlay and option rows.</p>

          <Section title="Trigger tokens (shared with Input)" mb={16}>
            <Card p={16}>
              <TokenRow token="select.trigger.bg"              val="#FFFFFF"                  desc="Trigger background"/>
              <TokenRow token="select.trigger.bg.disabled"     val="#F7F7F8"                  desc="Disabled bg"/>
              <TokenRow token="select.trigger.border.default"  val="#E2E2E6"                  desc="Resting border"/>
              <TokenRow token="select.trigger.border.focus"    val="#09090D"                  desc="Open/focused border (1.5px)"/>
              <TokenRow token="select.trigger.border.error"    val="#F76B68"                  desc="Error state border"/>
              <TokenRow token="select.trigger.border.success"  val="#4AB98A"                  desc="Success state border"/>
              <TokenRow token="select.trigger.ring.focus"      val="rgba(9,9,13,0.10)"        desc="Focus ring color — 3px spread"/>
              <TokenRow token="select.trigger.ring.error"      val="rgba(185,28,28,0.12)"     desc="Error ring color"/>
              <TokenRow token="select.trigger.ring.success"    val="rgba(0,136,86,0.12)"      desc="Success ring color"/>
              <TokenRow token="select.trigger.text.value"      val="#09090D"                  desc="Selected value text"/>
              <TokenRow token="select.trigger.text.placeholder"val="#ABABB5"                  desc="Placeholder text"/>
              <TokenRow token="select.trigger.text.disabled"   val="#C8C8CF"                  desc="Disabled text"/>
              <TokenRow token="select.trigger.icon.default"    val="#ABABB5"                  desc="Chevron and clear icon default"/>
              <TokenRow token="select.trigger.icon.active"     val="#09090D"                  desc="Chevron when open"/>
            </Card>
          </Section>

          <Section title="Size tokens" mb={16}>
            <Card p={16}>
              <TokenRow token="select.size.sm.height"          val="32px"                     desc="SM trigger min-height"/>
              <TokenRow token="select.size.sm.paddingX"        val="10px"                     desc="SM horizontal padding"/>
              <TokenRow token="select.size.sm.paddingY"        val="6px"                      desc="SM vertical padding"/>
              <TokenRow token="select.size.sm.fontSize"        val="12px"                     desc="SM text size"/>
              <TokenRow token="select.size.sm.radius"          val="5px"                      desc="SM corner radius"/>
              <TokenRow token="select.size.md.height"          val="38px"                     desc="MD trigger min-height"/>
              <TokenRow token="select.size.md.paddingX"        val="12px"                     desc="MD horizontal padding"/>
              <TokenRow token="select.size.md.paddingY"        val="9px"                      desc="MD vertical padding"/>
              <TokenRow token="select.size.md.fontSize"        val="13px"                     desc="MD text size"/>
              <TokenRow token="select.size.md.radius"          val="6px"                      desc="MD corner radius"/>
            </Card>
          </Section>

          <Section title="Menu tokens" mb={16}>
            <Card p={16}>
              <TokenRow token="select.menu.bg"                 val="#FFFFFF"                  desc="Menu background"/>
              <TokenRow token="select.menu.border"             val="#C8C8CF"                  desc="Menu border (stronger than trigger)"/>
              <TokenRow token="select.menu.radius"             val="8px"                      desc="Menu corner radius"/>
              <TokenRow token="select.menu.shadow"             val="shadow-md (enhanced)"     desc="0 4px 16px rgba(9,9,13,.10)"/>
              <TokenRow token="select.menu.offset"             val="4px"                      desc="Gap between trigger bottom and menu top"/>
              <TokenRow token="select.menu.maxHeight"          val="240px"                    desc="Max scrollable menu height"/>
              <TokenRow token="select.option.paddingX"         val="12px"                     desc="Option horizontal padding"/>
              <TokenRow token="select.option.paddingY"         val="9px"                      desc="Option vertical padding"/>
              <TokenRow token="select.option.bg.hover"         val="#F7F7F8"                  desc="Option hover background"/>
              <TokenRow token="select.option.bg.selected"      val="#F0F0F2"                  desc="Option selected background"/>
              <TokenRow token="select.option.text.default"     val="#09090D"                  desc="Option label text"/>
              <TokenRow token="select.option.text.disabled"    val="#C8C8CF"                  desc="Disabled option text"/>
              <TokenRow token="select.search.paddingX"         val="10px"                     desc="Search zone padding"/>
              <TokenRow token="select.search.paddingY"         val="8px"                      desc="Search zone padding"/>
              <TokenRow token="select.tag.bg"                  val="#F0F0F2"                  desc="Multi-select tag background"/>
              <TokenRow token="select.tag.border"              val="#E2E2E6"                  desc="Multi-select tag border"/>
              <TokenRow token="select.tag.radius"              val="4px"                      desc="Multi-select tag corner radius"/>
            </Card>
          </Section>
        </div>}

        {/* ── FIGMA GUIDE ── */}
        {tab==="Figma Guide" && <div>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Figma Guide</h2>
          <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:680, marginTop:0, marginBottom:24 }}>Build Select as two separate components — Select/Trigger and Select/Menu — composed in usage documentation. This prevents the nightmare of a single 200-variant component.</p>

          {[
            {phase:"1 — Architecture", steps:[
              "Build Select/Trigger and Select/Menu as SEPARATE Figma components. Never a single component.",
              "Select/Trigger is the form control — it lives in your form. Select/Menu is a floating overlay — it's placed manually in mockups.",
              "This mirrors real implementation: trigger is inline DOM, menu is a portal rendered at body level.",
              "Create a Select/Group wrapper (Auto Layout Vertical, gap 4px) that contains: Label → Trigger → Helper text. This is the composable 'Select Field' for forms.",
            ]},
            {phase:"2 — Select/Trigger component", steps:[
              "Frame: Fill container, Auto Layout Horizontal, Center vertical, gap 6px.",
              "Properties: size (sm/md), state (default/open/filled/error/success/disabled), multi (Boolean), hasValue (Boolean).",
              "Value slot: Text layer 'placeholder' → swaps to 'value' text when hasValue=true. Linked to select.trigger.text tokens.",
              "Tags zone: Auto Layout Horizontal, wrap, gap 4px. Boolean visibility 'showTags' — only on multi=true.",
              "Tag sub-component: Select/Tag — Auto Layout Horizontal, text + × icon. Tokens: tag.bg, tag.border, tag.radius.",
              "Clear (×) icon: Boolean 'showClear', visibility tied to hasValue && !disabled.",
              "Status icon: Swap between warn/check icons based on state Variant.",
              "Chevron: Rotates 180° using Figma Smart Animate when state=open.",
              "Focus ring: Figma effect using Drop Shadow (inner=false, 3px spread, token color). Toggle visibility per state.",
            ]},
            {phase:"3 — Select/Menu component", steps:[
              "Frame: Fixed width (match trigger width in usage), Hug height with max-height constraint (add scroll group).",
              "Search zone: Boolean 'searchable'. Contains icon + input placeholder text + clear × icon.",
              "Option/Row sub-component: Boolean 'selected', 'disabled', 'hasIcon', 'hasBadge', 'hasCheckbox'.",
              "Checkbox in option row: Separate sub-component Select/Checkbox — matches Checkbox system tokens (not a native checkbox).",
              "Group label: Separate text layer 10px/700/uppercase/tertiary color. Not an option — not selectable.",
              "Empty state row: Separate frame, centered text 'No results found', only shown when filtered list is empty.",
              "Footer zone: Boolean 'showFooter' (multi-only). Contains Clear (secondary btn) + Done (primary btn) instances.",
              "Shadow: Drop Shadow effect linked to select.menu.shadow token. 8px radius on all corners.",
            ]},
            {phase:"4 — States in Figma", steps:[
              "Use Variant properties on Select/Trigger: state=default/open/filled/error/success/disabled.",
              "Each state swaps border Variable, ring visibility, and chevron direction.",
              "For open state: set state=open AND layer the Select/Menu below the trigger in your mockup frame (not inside the trigger component).",
              "Prototype: Connect trigger to overlay (Select/Menu). Use 'Open overlay' interaction on Click, positioned 'Below trigger'.",
              "For multi tags: Use 'With override' to swap placeholder text → tag components. Show/hide based on content.",
            ]},
            {phase:"5 — Searchable variant", steps:[
              "Add a Boolean property 'searchable' to Select/Menu.",
              "When true: show the Search zone frame at top of menu. When false: hide it.",
              "The search field inside is a simplified input — no label, no helper. Just icon + text placeholder.",
              "In prototypes: connect search input to filtered list overlay for realistic search demos.",
            ]},
            {phase:"6 — Dark mode", steps:[
              "Create Dark Variable collection for select tokens.",
              "Trigger bg: #13131A. Border: #2C2C36. Focus border: #F0F0F2. Placeholder text: #52525E.",
              "Menu bg: #1E1E26. Menu border: #363640. Option hover: #2C2C36. Option selected: #363640.",
              "Tag bg: #2C2C36. Tag border: #363640. Tag text: #F0F0F2.",
              "Apply Variable Mode swap — no manual overrides. Test searchable and multi variants in dark mode specifically.",
            ]},
          ].map(s=>(
            <Section key={s.phase} title={s.phase} mb={16}>
              <Card p={16}>
                {s.steps.map((step,i)=>(
                  <div key={i} style={{ display:"flex", gap:12, padding:"9px 0", borderBottom:`1px solid ${C.bgS}`, alignItems:"flex-start" }}>
                    <span style={{ fontSize:11, fontWeight:700, color:C.accent, minWidth:20, paddingTop:1, flexShrink:0 }}>{i+1}</span>
                    <span style={{ fontSize:13, color:C.t2, lineHeight:1.6 }}>{step}</span>
                  </div>
                ))}
              </Card>
            </Section>
          ))}
        </div>}

      </div>
    </div>
  );
}
