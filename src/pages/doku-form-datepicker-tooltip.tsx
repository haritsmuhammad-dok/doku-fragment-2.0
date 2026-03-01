import { useState, useRef, useEffect } from "react";

// ─── TOKENS ──────────────────────────────────────────────────────────────────
const C = {
  black:"#09090D", near:"#1E1E26",
  t1:"#09090D", t2:"#52525E", t3:"#8E8E9A", t4:"#C8C8CF",
  bg:"#FFFFFF", bgS:"#F7F7F8", bgM:"#F0F0F2",
  bdr:"#E2E2E6", bdrS:"#C8C8CF",
  accent:"#E1251B", danger:"#B91C1C",
  focusRing:"rgba(9,9,13,.12)",
  sucBg:"#F0FBF6", sucTx:"#005535", sucBdr:"#4AB98A",
  errBg:"#FFF0F0", errTx:"#7D110A", errBdr:"#F76B68",
  wrnBg:"#FFFBF0", wrnTx:"#734A00", wrnBdr:"#FFD24A",
  infBg:"#F0F6FF", infTx:"#07469E", infBdr:"#6AABFD",
  sh:"0 1px 3px rgba(9,9,13,.08)",
  shMd:"0 4px 12px rgba(9,9,13,.10)",
  shLg:"0 8px 28px rgba(9,9,13,.13)",
};

const COMP_TABS = ["Form Layout","Date Picker","Tooltip"];
const SPEC_TABS = ["Overview","Playground","Anatomy","Variants","Tokens","Do / Don't"];

// ─── SHARED UI ────────────────────────────────────────────────────────────────
function Chip({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding:"5px 12px", fontSize:12, fontWeight:active?600:400, borderRadius:6, cursor:"pointer",
      border:`1px solid ${active?C.black:C.bdr}`,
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
  return <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16, boxShadow:C.sh, ...style }}>{children}</div>;
}
function TokenTable({ rows }) {
  return (
    <div style={{ border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden" }}>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead><tr style={{ backgroundColor:C.bgS }}>
          {["Token","Value","Notes"].map(h=><th key={h} style={{ padding:"8px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase" }}>{h}</th>)}
        </tr></thead>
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

// ─── FORM COMPONENTS ─────────────────────────────────────────────────────────
function FieldLabel({ label, required, optional, tooltip }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:5, marginBottom:5 }}>
      <span style={{ fontSize:13, fontWeight:600, color:C.t1 }}>{label}</span>
      {required && <span style={{ fontSize:11, color:C.danger, fontWeight:700 }}>*</span>}
      {optional && <span style={{ fontSize:11, color:C.t4 }}>(optional)</span>}
      {tooltip && (
        <span title={tooltip} style={{ width:14, height:14, borderRadius:7, backgroundColor:C.bgM, border:`1px solid ${C.bdr}`, display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:700, color:C.t3, cursor:"help" }}>?</span>
      )}
    </div>
  );
}
function HelperText({ msg, state }) {
  if(!msg) return null;
  return <div style={{ fontSize:11, marginTop:4, color:state==="error"?C.danger:C.t3, lineHeight:1.5 }}>{msg}</div>;
}
function FormInput({ label, placeholder="", state="default", helper, required, optional, tooltip, prefix, suffix, type="text" }) {
  const borderColor = state==="error"?C.danger:state==="focus"?C.black:C.bdr;
  const ring = state==="focus"?`0 0 0 3px ${C.focusRing}`:"none";
  return (
    <div>
      {label && <FieldLabel label={label} required={required} optional={optional} tooltip={tooltip}/>}
      <div style={{ display:"flex", alignItems:"center", border:`1px solid ${borderColor}`, borderRadius:6, boxShadow:ring, backgroundColor:state==="disabled"?C.bgM:C.bg, overflow:"hidden" }}>
        {prefix && <span style={{ padding:"9px 10px", fontSize:13, color:C.t3, borderRight:`1px solid ${C.bdr}`, backgroundColor:C.bgS, whiteSpace:"nowrap" }}>{prefix}</span>}
        <input type={type} placeholder={placeholder} disabled={state==="disabled"} readOnly={state==="readonly"}
          style={{ flex:1, padding:"9px 12px", fontSize:13, color:C.t1, border:"none", outline:"none", backgroundColor:"transparent", fontFamily:"Inter,sans-serif" }}/>
        {suffix && <span style={{ padding:"9px 10px", fontSize:13, color:C.t3, borderLeft:`1px solid ${C.bdr}`, backgroundColor:C.bgS, whiteSpace:"nowrap" }}>{suffix}</span>}
      </div>
      <HelperText msg={helper} state={state}/>
    </div>
  );
}
function FormSelect({ label, required, options=[], placeholder="Select…" }) {
  return (
    <div>
      {label && <FieldLabel label={label} required={required}/>}
      <div style={{ position:"relative" }}>
        <select style={{ width:"100%", padding:"9px 32px 9px 12px", fontSize:13, color:C.t2, border:`1px solid ${C.bdr}`, borderRadius:6, backgroundColor:C.bg, outline:"none", fontFamily:"Inter,sans-serif", appearance:"none", cursor:"pointer" }}>
          <option value="" disabled selected>{placeholder}</option>
          {options.map(o=><option key={o}>{o}</option>)}
        </select>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", pointerEvents:"none" }}>
          <path d="M2 4l4 4 4-4" stroke={C.t3} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}
function FormDivider({ label }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:12, margin:"4px 0" }}>
      {label && <span style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", whiteSpace:"nowrap" }}>{label}</span>}
      <div style={{ flex:1, height:1, backgroundColor:C.bdr }}/>
    </div>
  );
}
function FormFooter({ primary="Save", secondary="Cancel" }) {
  return (
    <div style={{ display:"flex", justifyContent:"flex-end", gap:8, paddingTop:16, borderTop:`1px solid ${C.bdr}`, marginTop:4 }}>
      <button style={{ padding:"8px 16px", fontSize:13, border:`1px solid ${C.bdr}`, borderRadius:6, background:C.bg, cursor:"pointer", color:C.t1, fontFamily:"Inter,sans-serif" }}>{secondary}</button>
      <button style={{ padding:"8px 16px", fontSize:13, backgroundColor:C.black, color:"#fff", border:"none", borderRadius:6, cursor:"pointer", fontFamily:"Inter,sans-serif" }}>{primary}</button>
    </div>
  );
}

// ─── DATE PICKER ─────────────────────────────────────────────────────────────
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"];
function getDIM(y,m){ return new Date(y,m+1,0).getDate(); }
function getFirst(y,m){ return new Date(y,m,1).getDay(); }
function sod(d){ if(!d)return null; const c=new Date(d); c.setHours(0,0,0,0); return c; }
function fmtDate(d){ if(!d)return""; const dd=sod(d); return `${dd.getDate()} ${MONTHS[dd.getMonth()].slice(0,3)} ${dd.getFullYear()}`; }
function fmtPreset(p){ return {today:"Today","7d":"Last 7 days","30d":"Last 30 days",month:"This month","3m":"Last 3 months"}[p]||p; }
function addMo(y,m,d){ let nm=m+d,ny=y; while(nm>11){nm-=12;ny++;} while(nm<0){nm+=12;ny--;} return{year:ny,month:nm}; }

function CalMonth({ year, month, rangeStart, rangeEnd, selected, hoverDate, onSelect, onHover, isRange, onPrev, onNext, hidePrev, hideNext }) {
  const days=getDIM(year,month), first=getFirst(year,month);
  const cells=[];
  for(let i=0;i<first;i++) cells.push(null);
  for(let d=1;d<=days;d++) cells.push(new Date(year,month,d));
  return (
    <div style={{ minWidth:220 }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:10 }}>
        <button onClick={onPrev} style={{ width:26,height:26,border:`1px solid ${C.bdr}`,borderRadius:5,background:C.bg,cursor:hidePrev?"default":"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:hidePrev?"transparent":C.t2,fontSize:16,pointerEvents:hidePrev?"none":"auto",fontFamily:"sans-serif" }}>‹</button>
        <span style={{ fontSize:13,fontWeight:700,color:C.t1 }}>{MONTHS[month]} {year}</span>
        <button onClick={onNext} style={{ width:26,height:26,border:`1px solid ${C.bdr}`,borderRadius:5,background:C.bg,cursor:hideNext?"default":"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:hideNext?"transparent":C.t2,fontSize:16,pointerEvents:hideNext?"none":"auto",fontFamily:"sans-serif" }}>›</button>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(7,1fr)",marginBottom:3 }}>
        {DAYS.map(d=><div key={d} style={{ textAlign:"center",fontSize:10,fontWeight:700,color:C.t4,padding:"3px 0" }}>{d}</div>)}
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:"1px 0" }}>
        {cells.map((date,i)=>{
          if(!date) return <div key={i}/>;
          const ts=sod(date).getTime();
          const sTs=rangeStart?sod(rangeStart).getTime():null;
          const eTs=rangeEnd?sod(rangeEnd).getTime():null;
          const hTs=hoverDate?sod(hoverDate).getTime():null;
          const selTs=selected?sod(selected).getTime():null;
          const isStart=ts===sTs, isEnd=ts===eTs, isSel=ts===selTs;
          const isTod=new Date().toDateString()===date.toDateString();
          const effEnd=eTs??(isRange&&sTs&&hTs&&hTs>sTs?hTs:null);
          const inRange=isRange&&sTs&&effEnd&&ts>sTs&&ts<effEnd;
          const isHovEnd=isRange&&sTs&&!eTs&&ts===hTs&&hTs>sTs;
          const isActive=isStart||isEnd||isSel||isHovEnd;
          return (
            <div key={i} onClick={()=>onSelect(date)} onMouseEnter={()=>onHover?.(date)} onMouseLeave={()=>onHover?.(null)}
              style={{ textAlign:"center",padding:"5px 2px",borderRadius:5,cursor:"pointer",fontSize:12,fontWeight:isActive?700:400,userSelect:"none",
                backgroundColor:isActive?C.black:inRange?C.bgM:"transparent",
                color:isActive?"#fff":C.t1,
                outline:isTod&&!isActive?`1.5px solid ${C.bdrS}`:"none",
                outlineOffset:"-1px",transition:"background 60ms" }}>
              {date.getDate()}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function DatePicker({ mode="single", variant="trigger", dualMonth=false, label="Date" }) {
  const now=new Date();
  const [open,setOpen]=useState(false);
  const [preset,setPreset]=useState(null);
  const [single,setSingle]=useState(null);
  const [rangeStart,setRangeStart]=useState(null);
  const [rangeEnd,setRangeEnd]=useState(null);
  const [picking,setPicking]=useState("start");
  const [hover,setHover]=useState(null);

  const initLM=now.getMonth()===0?11:now.getMonth()-1;
  const initLY=now.getMonth()===0?now.getFullYear()-1:now.getFullYear();
  const [leftMonth,setLeftMonth]=useState(initLM);
  const [leftYear,setLeftYear]=useState(initLY);
  const right=addMo(leftYear,leftMonth,1);

  const [svYear,setSvYear]=useState(now.getFullYear());
  const [svMonth,setSvMonth]=useState(now.getMonth());

  const ref=useRef(null);
  useEffect(()=>{
    const h=e=>{if(ref.current&&!ref.current.contains(e.target)){setOpen(false);setHover(null);}};
    document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[]);

  const PRESETS=[{id:"today",label:"Today"},{id:"7d",label:"Last 7 days"},{id:"30d",label:"Last 30 days"},{id:"month",label:"This month"},{id:"3m",label:"Last 3 months"}];

  const applyPreset=(id)=>{
    setPreset(id);
    const n=new Date();
    const sd=sod; // normalize
    const map={
      today:[sd(n),sd(n)],
      "7d":[sd(new Date(n-6*86400000)),sd(n)],
      "30d":[sd(new Date(n-29*86400000)),sd(n)],
      month:[sd(new Date(n.getFullYear(),n.getMonth(),1)),sd(n)],
      "3m":[sd(new Date(n-89*86400000)),sd(n)],
    };
    if(map[id]){setRangeStart(map[id][0]);setRangeEnd(map[id][1]);}
    // Keep picker open — user must click Apply
  };

  const handleDay=(date)=>{
    setPreset("custom");
    if(mode==="single"){setSingle(date);setOpen(false);return;}
    if(picking==="start"||(rangeStart&&rangeEnd)){setRangeStart(sod(date));setRangeEnd(null);setPicking("end");}
    else{if(date<rangeStart){setRangeStart(sod(date));setRangeEnd(sod(rangeStart));}else setRangeEnd(sod(date));setPicking("start");}
  };
  const clearAll=()=>{setRangeStart(null);setRangeEnd(null);setSingle(null);setPreset(null);setHover(null);setPicking("start");};
  const applyRange=()=>{if(rangeStart&&rangeEnd)setOpen(false);};

  const dispVal=()=>{
    if(preset&&preset!=="custom")return fmtPreset(preset);
    if(mode==="single"&&single)return fmtDate(single);
    if(rangeStart&&rangeEnd)return`${fmtDate(rangeStart)} – ${fmtDate(rangeEnd)}`;
    if(rangeStart)return`${fmtDate(rangeStart)} – …`;
    return null;
  };
  const hasVal=!!dispVal();
  const isTB=variant==="toolbar";
  const showDual=dualMonth&&mode==="range";
  const hint=mode==="range"&&open&&rangeStart&&!rangeEnd?`Select end date · Start: ${fmtDate(rangeStart)}`:null;

  const prevL=()=>{const p=addMo(leftYear,leftMonth,-1);setLeftYear(p.year);setLeftMonth(p.month);};
  const nextL=()=>{const p=addMo(leftYear,leftMonth,1);setLeftYear(p.year);setLeftMonth(p.month);};
  const prevS=()=>{const p=addMo(svYear,svMonth,-1);setSvYear(p.year);setSvMonth(p.month);};
  const nextS=()=>{const p=addMo(svYear,svMonth,1);setSvYear(p.year);setSvMonth(p.month);};

  return (
    <div ref={ref} style={{ position:"relative",display:"inline-block" }}>
      {!isTB&&label&&<FieldLabel label={label} optional/>}
      <button onClick={()=>setOpen(o=>!o)} style={{
        display:"flex",alignItems:"center",gap:6,cursor:"pointer",fontFamily:"Inter,sans-serif",
        ...(isTB?{padding:"5px 10px",fontSize:12,fontWeight:hasVal?600:400,border:`1px solid ${hasVal?C.black:C.bdr}`,borderRadius:6,backgroundColor:hasVal?C.black:C.bg,color:hasVal?"#fff":C.t2}:
          {padding:"9px 12px",fontSize:13,border:`1px solid ${open?C.black:C.bdr}`,borderRadius:6,backgroundColor:C.bg,color:hasVal?C.t1:C.t3,boxShadow:open?`0 0 0 3px ${C.focusRing}`:"none",minWidth:220,justifyContent:"flex-start"}),
        transition:"all 120ms",
      }}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" fill="none"/><path d="M5 1v3M11 1v3M2 7h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
        <span style={{ flex:1,textAlign:"left" }}>{dispVal()||(isTB?"Date":"Select date…")}</span>
        {hasVal&&isTB?<span onClick={e=>{e.stopPropagation();clearAll();}} style={{ fontSize:12,opacity:.7 }}>✕</span>
          :!isTB&&<svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </button>

      {open&&(
        <div style={{ position:"absolute",top:"calc(100% + 6px)",left:0,zIndex:300,backgroundColor:C.bg,border:`1px solid ${C.bdrS}`,borderRadius:10,boxShadow:C.shLg,overflow:"hidden",minWidth:showDual?540:300 }}>
          {mode==="range"&&(
            <div style={{ padding:"10px 14px 9px",borderBottom:`1px solid ${C.bdr}`,display:"flex",gap:5,flexWrap:"wrap" }}>
              {PRESETS.map(p=>(
                <button key={p.id} onClick={()=>applyPreset(p.id)} style={{ padding:"4px 10px",fontSize:11,fontWeight:preset===p.id?600:400,borderRadius:9999,cursor:"pointer",border:`1px solid ${preset===p.id?C.black:C.bdr}`,backgroundColor:preset===p.id?C.black:C.bg,color:preset===p.id?"#fff":C.t2,fontFamily:"Inter,sans-serif",transition:"all 100ms" }}>{p.label}</button>
              ))}
              <button onClick={()=>{setPreset("custom");setPicking("start");setRangeStart(null);setRangeEnd(null);}} style={{ padding:"4px 10px",fontSize:11,fontWeight:preset==="custom"?600:400,borderRadius:9999,cursor:"pointer",border:`1px solid ${preset==="custom"?C.black:C.bdr}`,backgroundColor:preset==="custom"?C.black:C.bg,color:preset==="custom"?"#fff":C.t2,fontFamily:"Inter,sans-serif",transition:"all 100ms" }}>Custom range</button>
            </div>
          )}
          {hint&&<div style={{ padding:"6px 14px",fontSize:11,color:C.t3,backgroundColor:C.bgS,borderBottom:`1px solid ${C.bdr}` }}>{hint}</div>}
          <div style={{ padding:"14px 16px" }}>
            {showDual?(
              <div style={{ display:"flex",gap:0 }}>
                <CalMonth year={leftYear} month={leftMonth} rangeStart={rangeStart} rangeEnd={rangeEnd} hoverDate={hover} onSelect={handleDay} onHover={setHover} isRange onPrev={prevL} onNext={nextL} hideNext/>
                <div style={{ width:1,backgroundColor:C.bdr,flexShrink:0,margin:"0 16px" }}/>
                <CalMonth year={right.year} month={right.month} rangeStart={rangeStart} rangeEnd={rangeEnd} hoverDate={hover} onSelect={handleDay} onHover={setHover} isRange onPrev={prevL} onNext={nextL} hidePrev/>
              </div>
            ):(
              <CalMonth year={svYear} month={svMonth} selected={single} rangeStart={rangeStart} rangeEnd={rangeEnd} hoverDate={hover} onSelect={handleDay} onHover={mode==="range"?setHover:null} isRange={mode==="range"} onPrev={prevS} onNext={nextS}/>
            )}
          </div>
          {mode==="range"&&(
            <div style={{ padding:"8px 14px 12px",borderTop:`1px solid ${C.bdr}`,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
              <button onClick={clearAll} style={{ fontSize:12,color:C.t3,background:"none",border:"none",cursor:"pointer",fontFamily:"Inter,sans-serif" }}>Clear</button>
              <button onClick={applyRange} disabled={!rangeStart||!rangeEnd} style={{ padding:"6px 14px",fontSize:12,fontWeight:600,backgroundColor:rangeStart&&rangeEnd?C.black:C.bgM,color:rangeStart&&rangeEnd?"#fff":C.t4,border:"none",borderRadius:6,cursor:rangeStart&&rangeEnd?"pointer":"default",fontFamily:"Inter,sans-serif",transition:"all 100ms" }}>Apply</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── TOOLTIP ─────────────────────────────────────────────────────────────────
function Tooltip({ children, content, placement="top", variant="default", delay=300 }) {
  const [vis,setVis]=useState(false);
  const timer=useRef(null);
  const show=()=>{timer.current=setTimeout(()=>setVis(true),delay);};
  const hide=()=>{clearTimeout(timer.current);setVis(false);};
  const isRich=typeof content==="object"&&content!==null;
  const isDark=variant==="default";
  const bgColor=isDark?C.black:"#fff";
  const txColor=isDark?"#fff":C.t1;

  const gap=8;
  const posMap={
    top:{bottom:`calc(100% + ${gap}px)`,left:"50%",transform:"translateX(-50%)"},
    bottom:{top:`calc(100% + ${gap}px)`,left:"50%",transform:"translateX(-50%)"},
    left:{right:`calc(100% + ${gap}px)`,top:"50%",transform:"translateY(-50%)"},
    right:{left:`calc(100% + ${gap}px)`,top:"50%",transform:"translateY(-50%)"},
  };
  const arrowMap={
    top:{bottom:-7,left:"50%",transform:"translateX(-50%)",borderLeft:"6px solid transparent",borderRight:"6px solid transparent",borderTop:`6px solid ${bgColor}`},
    bottom:{top:-7,left:"50%",transform:"translateX(-50%)",borderLeft:"6px solid transparent",borderRight:"6px solid transparent",borderBottom:`6px solid ${bgColor}`},
    left:{right:-7,top:"50%",transform:"translateY(-50%)",borderTop:"6px solid transparent",borderBottom:"6px solid transparent",borderLeft:`6px solid ${bgColor}`},
    right:{left:-7,top:"50%",transform:"translateY(-50%)",borderTop:"6px solid transparent",borderBottom:"6px solid transparent",borderRight:`6px solid ${bgColor}`},
  };

  return (
    <span onMouseEnter={show} onMouseLeave={hide} style={{ position:"relative",display:"inline-flex",alignItems:"center" }}>
      {children}
      {vis&&(
        <div style={{ position:"absolute",zIndex:500,...posMap[placement],whiteSpace:isRich?"normal":"nowrap",maxWidth:isRich?260:220 }}>
          <div style={{ backgroundColor:bgColor,color:txColor,borderRadius:6,padding:isRich?"10px 12px":"5px 9px",fontSize:12,lineHeight:1.5,
            border:isDark?"none":`1px solid ${C.bdrS}`,boxShadow:isDark?"0 4px 14px rgba(9,9,13,.22)":C.shMd }}>
            {isRich?(
              <>
                {content.title&&<div style={{ fontWeight:700,marginBottom:4,color:txColor,fontSize:12 }}>{content.title}</div>}
                <div style={{ color:isDark?"rgba(255,255,255,.85)":C.t2,fontSize:12,lineHeight:1.6 }}>{content.body}</div>
                {content.link&&<div style={{ marginTop:6,fontSize:11,color:isDark?"#6AABFD":C.infTx,cursor:"pointer",fontWeight:600 }}>→ {content.link}</div>}
              </>
            ):(
              <span style={{ fontSize:12 }}>{content}</span>
            )}
          </div>
          <div style={{ position:"absolute",width:0,height:0,...arrowMap[placement] }}/>
        </div>
      )}
    </span>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [comp,setComp]=useState("Form Layout");
  const [specTab,setSpecTab]=useState("Overview");

  // Form playground
  const [fmVariant,setFmVariant]=useState("bank");
  // Datepicker playground
  const [dpMode,setDpMode]=useState("range");
  const [dpVariant,setDpVariant]=useState("trigger");
  const [dpDual,setDpDual]=useState(false);
  // Tooltip playground
  const [ttPlacement,setTtPlacement]=useState("top");
  const [ttVariant,setTtVariant]=useState("default");
  const [ttDelay,setTtDelay]=useState(300);

  useEffect(()=>{setSpecTab("Overview");},[comp]);

  return (
    <div style={{ fontFamily:"Inter,-apple-system,sans-serif",backgroundColor:C.bgS,minHeight:"100vh",color:C.t1,fontSize:14 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:${C.bdr};border-radius:4px}
        @keyframes tooltipIn{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:scale(1)}}
      `}</style>

      {/* HEADER */}
      <div style={{ backgroundColor:C.black,color:"#fff",padding:"20px 32px" }}>
        <div style={{ display:"flex",alignItems:"center",gap:14 }}>
          <div style={{ width:34,height:34,backgroundColor:C.accent,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,flexShrink:0 }}>DK</div>
          <div>
            <div style={{ fontWeight:700,fontSize:17,letterSpacing:"-.3px" }}>DOKU Design System</div>
            <div style={{ fontSize:11,color:"#8E8E9A",marginTop:2 }}>Form Layout · Date Picker · Tooltip — Component Spec v0.5</div>
          </div>
          <div style={{ marginLeft:"auto",display:"flex",gap:6 }}>
            {["P1","Components 6–8 / ~20"].map(l=>(
              <span key={l} style={{ fontSize:11,fontWeight:600,padding:"3px 8px",borderRadius:4,backgroundColor:l==="P1"?"#363640":"#1E1E26",color:"#fff" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* COMPONENT TABS */}
      <div style={{ backgroundColor:C.bg,borderBottom:`1px solid ${C.bdr}`,padding:"0 32px",display:"flex" }}>
        {COMP_TABS.map(t=>(
          <button key={t} onClick={()=>setComp(t)} style={{ padding:"11px 20px",fontSize:14,fontWeight:600,border:"none",background:"none",cursor:"pointer",fontFamily:"Inter,sans-serif",color:t===comp?C.t1:C.t3,borderBottom:t===comp?`2px solid ${C.accent}`:"2px solid transparent",marginBottom:-1 }}>{t}</button>
        ))}
      </div>

      {/* SPEC TABS */}
      <div style={{ backgroundColor:C.bgS,borderBottom:`1px solid ${C.bdr}`,padding:"0 32px",display:"flex",overflowX:"auto" }}>
        {SPEC_TABS.map(t=>(
          <button key={t} onClick={()=>setSpecTab(t)} style={{ padding:"8px 16px",fontSize:12,fontWeight:500,border:"none",background:"none",cursor:"pointer",fontFamily:"Inter,sans-serif",whiteSpace:"nowrap",color:t===specTab?C.t1:C.t3,borderBottom:t===specTab?`2px solid ${C.t1}`:"2px solid transparent",marginBottom:-1 }}>{t}</button>
        ))}
      </div>

      <div style={{ padding:"28px 32px",maxWidth:1000 }}>

        {/* ══════════════ FORM LAYOUT ══════════════ */}
        {comp==="Form Layout"&&(<>

          {specTab==="Overview"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:6 }}>Form Layout</h2>
              <p style={{ color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginBottom:24 }}>
                Form Layout is the compositional system that assembles Input, Select, Checkbox, Radio, and Date Picker into coherent, scannable forms. It defines spacing, grouping, label conventions, validation patterns, and section dividers — ensuring every form in DOKU Dashboard feels consistent regardless of which team built it.
              </p>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:28 }}>
                {[{e:"📐",title:"Vertical-first",desc:"Single-column by default. Two-column only for short paired fields like First / Last name."},{e:"🏷",title:"Label above field",desc:"Labels always sit above the control — never inline or placeholder-only. Ensures accessibility and scanability."},{e:"⚡",title:"Blur validation",desc:"Errors appear on blur, not keystroke. Border turns danger (#B91C1C), helper text shows the specific error."}].map(c=>(
                  <Card key={c.title}>
                    <div style={{ fontSize:22,marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontSize:13,fontWeight:600,marginBottom:4 }}>{c.title}</div>
                    <div style={{ fontSize:12,color:C.t2,lineHeight:1.6 }}>{c.desc}</div>
                  </Card>
                ))}
              </div>
              <Section title="Live form example — Add Bank Account">
                <Card style={{ maxWidth:420 }}>
                  <div style={{ fontSize:15,fontWeight:700,marginBottom:2 }}>Add Bank Account</div>
                  <div style={{ fontSize:12,color:C.t3,marginBottom:20 }}>Funds will be disbursed to this account after settlement.</div>
                  <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
                    <FormInput label="Account Holder Name" placeholder="As printed on passbook" required/>
                    <FormDivider label="Bank Details"/>
                    <FormSelect label="Bank" required options={["Bank Central Asia","Bank Mandiri","Bank BNI","Bank BRI"]}/>
                    <FormInput label="Account Number" placeholder="10–16 digits" required type="tel" helper="Double-check — transfers to wrong accounts can't be reversed."/>
                    <FormInput label="Re-enter Account Number" placeholder="Confirm account number" required type="tel"/>
                    <FormFooter primary="Save Account"/>
                  </div>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Playground"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Playground — Form templates</h2>
              <div style={{ display:"flex",gap:6,marginBottom:20,flexWrap:"wrap" }}>
                {[["bank","Add Bank Account"],["api","Create API Key"],["profile","Business Profile"],["validation","Validation States"]].map(([id,label])=>(
                  <Chip key={id} label={label} active={fmVariant===id} onClick={()=>setFmVariant(id)}/>
                ))}
              </div>

              {fmVariant==="bank"&&(
                <Card style={{ maxWidth:420 }}>
                  <div style={{ fontSize:15,fontWeight:700,marginBottom:2 }}>Add Bank Account</div>
                  <div style={{ fontSize:12,color:C.t3,marginBottom:20 }}>Funds will be disbursed to this account after settlement.</div>
                  <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
                    <FormInput label="Account Holder Name" placeholder="As printed on passbook" required/>
                    <FormDivider label="Bank Details"/>
                    <FormSelect label="Bank" required options={["Bank Central Asia","Bank Mandiri","Bank BNI","Bank BRI"]}/>
                    <FormInput label="Account Number" placeholder="10–16 digits" required type="tel" helper="Double-check — transfers to wrong accounts can't be reversed."/>
                    <FormInput label="Re-enter Account Number" placeholder="Confirm account number" required type="tel"/>
                    <FormFooter primary="Save Account"/>
                  </div>
                </Card>
              )}

              {fmVariant==="api"&&(
                <Card style={{ maxWidth:420 }}>
                  <div style={{ fontSize:15,fontWeight:700,marginBottom:2 }}>Create API Key</div>
                  <div style={{ fontSize:12,color:C.t3,marginBottom:20 }}>API keys authenticate your integration requests.</div>
                  <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
                    <FormInput label="Key Name" placeholder="e.g. Production Web" required helper="Use a descriptive name — you can't rename keys after creation."/>
                    <FormSelect label="Environment" required options={["Production","Sandbox"]}/>
                    <FormSelect label="Permissions" required options={["Full Access","Read Only","Payments Only"]}/>
                    <FormInput label="IP Whitelist" placeholder="e.g. 203.0.113.0/24" optional tooltip="Restrict this key to specific IP addresses. Leave blank to allow all."/>
                    <FormFooter primary="Create Key"/>
                  </div>
                </Card>
              )}

              {fmVariant==="profile"&&(
                <Card style={{ maxWidth:420 }}>
                  <div style={{ fontSize:15,fontWeight:700,marginBottom:2 }}>Business Profile</div>
                  <div style={{ fontSize:12,color:C.t3,marginBottom:20 }}>This information appears on payment receipts.</div>
                  <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
                    <FormInput label="Business Name" placeholder="Legal business name" required/>
                    <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
                      <FormInput label="City" placeholder="Jakarta" required/>
                      <FormSelect label="Province" required options={["DKI Jakarta","Jawa Barat","Jawa Tengah","Jawa Timur"]}/>
                    </div>
                    <FormDivider label="Tax Information"/>
                    <FormInput label="NPWP" placeholder="00.000.000.0-000.000" required tooltip="Nomor Pokok Wajib Pajak — Indonesian tax ID number."/>
                    <FormInput label="Business Email" placeholder="billing@yourcompany.com" required type="email"/>
                    <FormFooter primary="Save Profile"/>
                  </div>
                </Card>
              )}

              {fmVariant==="validation"&&(
                <Card style={{ maxWidth:420 }}>
                  <div style={{ fontSize:15,fontWeight:700,marginBottom:16 }}>Validation States</div>
                  <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
                    <FormInput label="Default" placeholder="No interaction yet" state="default"/>
                    <FormInput label="Focus" placeholder="User is typing…" state="focus"/>
                    <FormInput label="Error" placeholder="" state="error" helper="Account number must be at least 10 digits."/>
                    <FormInput label="Disabled" placeholder="Not editable" state="disabled"/>
                    <FormInput label="With prefix" placeholder="0" prefix="IDR" suffix=".00"/>
                    <FormInput label="With tooltip" placeholder="e.g. 7000001234" tooltip="Your virtual account number from DOKU's merchant portal." required/>
                  </div>
                </Card>
              )}
            </div>
          )}

          {specTab==="Anatomy"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:6 }}>Anatomy</h2>
              <p style={{ color:C.t2,fontSize:13,lineHeight:1.6,maxWidth:680,marginBottom:24 }}>Forms are composed of nested zones. Each zone has defined spacing and purpose.</p>
              <div style={{ border:`1px solid ${C.bdr}`,borderRadius:8,overflow:"hidden",marginBottom:28 }}>
                <table style={{ width:"100%",borderCollapse:"collapse" }}>
                  <thead><tr style={{ backgroundColor:C.bgS }}>{["Zone","Required","Spacing","Purpose"].map(h=><th key={h} style={{ padding:"8px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:C.t3,letterSpacing:.6,textTransform:"uppercase" }}>{h}</th>)}</tr></thead>
                  <tbody>
                    {[
                      ["Form header","No","0 0 20px","Title + optional description. Gives the form a clear purpose."],
                      ["Section divider","No","20px 0 16px","Groups related fields. Label optional. Separates major data areas."],
                      ["Field group","Yes","gap: 16px","Stack of individual field rows."],
                      ["Field row (2-col)","No","gap: 12px","Two fields side-by-side. Only for short paired fields."],
                      ["Field","Yes","—","Label + control + helper text. The atomic unit."],
                      ["Form footer","No","16px 0 0","Primary CTA + secondary action. Right-aligned."],
                    ].map(([z,r,s,p],i)=>(
                      <tr key={z} style={{ borderTop:`1px solid ${C.bdr}`,backgroundColor:i%2===0?C.bg:C.bgS }}>
                        <td style={{ padding:"9px 14px",fontWeight:600,fontSize:13 }}>{z}</td>
                        <td style={{ padding:"9px 14px" }}><span style={{ fontSize:11,fontWeight:700,padding:"2px 6px",borderRadius:4,backgroundColor:r==="Yes"?C.black:C.bgM,color:r==="Yes"?"#fff":C.t3 }}>{r}</span></td>
                        <td style={{ padding:"9px 14px",fontFamily:"monospace",fontSize:11,color:C.accent }}>{s}</td>
                        <td style={{ padding:"9px 14px",fontSize:12,color:C.t2 }}>{p}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Section title="Field anatomy — zones">
                <div style={{ display:"flex",gap:24,flexWrap:"wrap" }}>
                  <div style={{ width:280,flexShrink:0 }}>
                    <FormInput label="Account Number" placeholder="10–16 digits" required helper="Double-check before saving." tooltip="Your bank account number." state="focus"/>
                  </div>
                  <div style={{ flex:1,minWidth:260 }}>
                    <AnatomyRow items={[
                      {n:"①",name:"Label",spec:"13px / 600. Always above control. Required mark (*) in danger red. Optional tag in t4."},
                      {n:"②",name:"Tooltip trigger",spec:"14×14px circle. ? icon. 9px / 700 / t3. cursor: help. Shows Tooltip on hover."},
                      {n:"③",name:"Container",spec:"40px height (MD). 1px border. radius 6px. Focus: border black + 3px focus ring."},
                      {n:"④",name:"Prefix / Suffix",spec:"bgS background, 1px bdr separator. Used for currency (IDR), units, domains."},
                      {n:"⑤",name:"Placeholder / Value",spec:"13px Inter. Placeholder: t3. Filled value: t1."},
                      {n:"⑥",name:"Helper / Error text",spec:"11px. Default: t3. Error: danger #B91C1C. Appears on blur, not on load."},
                    ]}/>
                  </div>
                </div>
              </Section>
            </div>
          )}

          {specTab==="Variants"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Variants</h2>
              <Section title="Single column (default)">
                <Card style={{ maxWidth:360 }}>
                  <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
                    <FormInput label="Full Name" placeholder="Your legal name" required/>
                    <FormInput label="Email" placeholder="you@company.com" required type="email"/>
                    <FormFooter primary="Continue"/>
                  </div>
                </Card>
              </Section>
              <Section title="Two column — short paired fields only">
                <Card style={{ maxWidth:420 }}>
                  <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
                    <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
                      <FormInput label="First Name" placeholder="Budi" required/>
                      <FormInput label="Last Name" placeholder="Santoso" required/>
                    </div>
                    <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12 }}>
                      <FormInput label="City" placeholder="Jakarta"/>
                      <FormSelect label="Province" options={["DKI Jakarta","Jawa Barat"]}/>
                    </div>
                    <FormFooter primary="Save"/>
                  </div>
                </Card>
              </Section>
              <Section title="With section dividers">
                <Card style={{ maxWidth:420 }}>
                  <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
                    <FormInput label="Business Name" placeholder="PT. Example Indonesia" required/>
                    <FormDivider label="Tax Information"/>
                    <FormInput label="NPWP" placeholder="00.000.000.0-000.000" required tooltip="Indonesian tax identification number."/>
                    <FormInput label="PKP Status" placeholder="Pengusaha Kena Pajak" optional/>
                    <FormDivider label="Contact"/>
                    <FormInput label="Finance Email" placeholder="finance@example.com" required type="email"/>
                    <FormFooter primary="Save Changes"/>
                  </div>
                </Card>
              </Section>
              <Section title="With prefix / suffix">
                <Card style={{ maxWidth:360 }}>
                  <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
                    <FormInput label="Transaction Amount" placeholder="0" prefix="IDR" suffix=".00"/>
                    <FormInput label="Callback URL" placeholder="your-domain.com/webhook" prefix="https://"/>
                    <FormInput label="MDR Rate" placeholder="2.0" suffix="%"/>
                  </div>
                </Card>
              </Section>
            </div>
          )}

          {specTab==="Tokens"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Tokens — Form Layout</h2>
              <TokenTable rows={[
                ["form.field.height.md","40px","Standard input height"],
                ["form.field.height.sm","32px","Compact / inline inputs"],
                ["form.field.radius","6px","radius-md"],
                ["form.field.padding","9px 12px","Vertical + horizontal"],
                ["form.field.border","1px solid #E2E2E6","Default border"],
                ["form.field.border.focus","1px solid #09090D","Focus border"],
                ["form.field.border.error","1px solid #B91C1C","Error border"],
                ["form.field.gap","16px","Between fields in a group"],
                ["form.section.gap","28px","Between section groups"],
                ["form.twocol.gap","12px","Between columns in 2-col row"],
                ["form.label.font-size","13px","Label text size"],
                ["form.label.font-weight","600","Semibold"],
                ["form.label.gap","5px","Gap below label to control"],
                ["form.helper.font-size","11px","Helper/error text"],
                ["form.helper.gap","4px","Gap above helper text"],
                ["form.error.color","#B91C1C","Dark crimson — not brand red"],
                ["form.focus.ring","0 0 0 3px rgba(9,9,13,.12)","Focus shadow"],
                ["form.divider.color","#E2E2E6","Section separator color"],
                ["form.divider.label.size","11px / 700","Section label typography"],
                ["form.footer.pt","16px","Footer padding top"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Do / Don't — Form Layout</h2>
              <DoDont
                dos={["Use single-column layout by default. Two columns only for short paired fields (First/Last, City/Province).","Validate on blur — after the user leaves a field, not while they type.","Show specific error messages: 'Enter a valid email' not 'Invalid input'.","Group related fields with section dividers and descriptive labels.","Right-align footer actions. Cancel on left, primary CTA on right.","Use tooltip triggers (?) on fields that need extra context — NPWP, MDR, API keys.","Use prefix/suffix for units: IDR for amounts, % for rates, https:// for URLs."]}
                donts={["Don't use placeholder text as a substitute for labels — it disappears on input.","Don't validate on every keystroke — it creates anxiety and interrupts the user.","Don't use more than 2 columns anywhere in a DOKU form.","Don't use 'Submit' as the CTA — use the specific action: 'Save Account', 'Create Key'.","Don't stack more than 8 fields without a section divider.","Don't show errors on page load — only after user interaction.","Don't use brand red #E1251B for error borders — use dark crimson #B91C1C."]}
              />
            </div>
          )}
        </>)}

        {/* ══════════════ DATE PICKER ══════════════ */}
        {comp==="Date Picker"&&(<>

          {specTab==="Overview"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:6 }}>Date Picker</h2>
              <p style={{ color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginBottom:24 }}>
                The Date Picker appears in two contexts: as a <strong>toolbar filter</strong> in transaction and settlement tables, and as a <strong>form field</strong> in payment link expiry, disbursement schedule, and report generation. The <strong>dual-month</strong> variant is used when users need to select ranges spanning multiple months.
              </p>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12,marginBottom:28 }}>
                {[{e:"🗂",title:"Toolbar / Filter",desc:"Compact chip-style trigger. 5 presets cover 90% of use cases. Stays open after preset — user clicks Apply to confirm."},{e:"📋",title:"Form field",desc:"Full input-style trigger. Single date or range. Preset strip + calendar. Clear (✕) inside trigger."},{e:"🗓️",title:"Dual-month (range)",desc:"Two side-by-side months. For settlement reports, reconciliation, or any range typically spanning 2+ weeks across months."},{e:"🌏",title:"D MMM YYYY format",desc:"Indonesian date convention: 1 Jan 2025. Never MM/DD/YYYY. Time shown separately if needed."}].map(c=>(
                  <Card key={c.title}>
                    <div style={{ fontSize:22,marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontSize:13,fontWeight:600,marginBottom:4 }}>{c.title}</div>
                    <div style={{ fontSize:12,color:C.t2,lineHeight:1.6 }}>{c.desc}</div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {specTab==="Playground"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex",gap:20,flexWrap:"wrap",marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:11,fontWeight:700,color:C.t3,letterSpacing:.6,textTransform:"uppercase",marginBottom:8 }}>Mode</div>
                  <div style={{ display:"flex",gap:6 }}>
                    <Chip label="Range" active={dpMode==="range"} onClick={()=>setDpMode("range")}/>
                    <Chip label="Single" active={dpMode==="single"} onClick={()=>{setDpMode("single");setDpDual(false);}}/>
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11,fontWeight:700,color:C.t3,letterSpacing:.6,textTransform:"uppercase",marginBottom:8 }}>Variant</div>
                  <div style={{ display:"flex",gap:6 }}>
                    <Chip label="Toolbar" active={dpVariant==="toolbar"} onClick={()=>{setDpVariant("toolbar");setDpDual(false);}}/>
                    <Chip label="Form field" active={dpVariant==="trigger"} onClick={()=>setDpVariant("trigger")}/>
                  </div>
                </div>
                {dpMode==="range"&&dpVariant==="trigger"&&(
                  <div>
                    <div style={{ fontSize:11,fontWeight:700,color:C.t3,letterSpacing:.6,textTransform:"uppercase",marginBottom:8 }}>Calendar panels</div>
                    <div style={{ display:"flex",gap:6 }}>
                      <Chip label="Single month" active={!dpDual} onClick={()=>setDpDual(false)}/>
                      <Chip label="Dual month ✦" active={dpDual} onClick={()=>setDpDual(true)}/>
                    </div>
                  </div>
                )}
              </div>
              {dpVariant==="toolbar"?(
                <div style={{ backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:"12px 16px",display:"flex",gap:8,alignItems:"center" }}>
                  <span style={{ fontSize:13,fontWeight:600,color:C.t1 }}>Transactions</span>
                  <div style={{ width:1,height:16,backgroundColor:C.bdr }}/>
                  <DatePicker mode={dpMode} variant="toolbar"/>
                  <div style={{ marginLeft:"auto" }}><button style={{ padding:"6px 12px",fontSize:12,border:`1px solid ${C.bdr}`,borderRadius:6,backgroundColor:C.bg,color:C.t2,cursor:"pointer" }}>Export</button></div>
                </div>
              ):(
                <Card style={{ maxWidth:dpDual?600:400 }}>
                  <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
                    <DatePicker mode={dpMode} variant="trigger" dualMonth={dpDual} label={dpMode==="range"?(dpDual?"Settlement Date Range":"Date Range"):"Expiry Date"}/>
                    <FormInput label="Amount" placeholder="0" prefix="IDR"/>
                    <FormFooter primary="Generate Report"/>
                  </div>
                </Card>
              )}
              <div style={{ marginTop:10,fontSize:12,color:C.t3 }}>
                {dpDual?"↑ Dual-month: click trigger → pick start on any panel → pick end date → click Apply.":"↑ Click trigger to open. Presets stay open until you click Apply. In range mode: click start date, then end date."}
              </div>
            </div>
          )}

          {specTab==="Anatomy"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:4 }}>Anatomy</h2>
              <p style={{ fontSize:13,color:C.t3,marginBottom:20 }}>Zones ①–⑦ apply to all variants. ⑧ is dual-month only.</p>
              <div style={{ display:"flex",gap:24,flexWrap:"wrap",alignItems:"flex-start" }}>
                <div style={{ width:300,flexShrink:0 }}>
                  <DatePicker mode="range" variant="trigger" label="Date Range"/>
                </div>
                <div style={{ flex:1,minWidth:280 }}>
                  <AnatomyRow items={[
                    {n:"①",name:"Trigger",spec:"40px height — matches Input MD. Calendar icon left. Value or placeholder. Chevron or clear (✕) right."},
                    {n:"②",name:"Preset strip",spec:"Horizontal pill row. Active preset = black fill + white text. Selecting preset populates dates but keeps picker open."},
                    {n:"③",name:"Hint bar",spec:"'Select end date · Start: D MMM YYYY'. Appears after start date is clicked. bgS background."},
                    {n:"④",name:"Month header",spec:"‹ MONTH YEAR ›. 26×26px nav buttons, radius 5px. Changes view only — doesn't select a date."},
                    {n:"⑤",name:"Day headers",spec:"Su–Sa. 10px / 700 / t4. Not interactive."},
                    {n:"⑥",name:"Day cell",spec:"12px. Start/end day: black bg, white text. In-range days: bgM fill. Today: 1.5px bdrS outline ring."},
                    {n:"⑦",name:"Footer (range)",spec:"Clear (t3 link) left, Apply (black button) right. Apply disabled until both dates selected."},
                    {n:"⑧",name:"Dual-panel divider",spec:"1px solid bdr vertical line between left and right panels. 16px margin each side. Dual-month only."},
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Variants — Live</h2>
              <Section title="Toolbar filter (range)" desc="Compact chip in table filter bars. Single-month only.">
                <div style={{ backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:"12px 16px",display:"flex",gap:8 }}>
                  <DatePicker mode="range" variant="toolbar"/>
                </div>
              </Section>
              <Section title="Form field — range (single month)">
                <div style={{ maxWidth:320 }}><DatePicker mode="range" variant="trigger" label="Report Date Range"/></div>
              </Section>
              <Section title="Form field — range (dual month) ✦" desc="Side-by-side two-month view. Use for settlement reports, reconciliation exports.">
                <DatePicker mode="range" variant="trigger" dualMonth label="Settlement Date Range"/>
                <div style={{ marginTop:8,fontSize:12,color:C.t3 }}>↑ Click trigger, pick start date, pick end date, then Apply.</div>
              </Section>
              <Section title="Form field — single date">
                <div style={{ maxWidth:320 }}><DatePicker mode="single" variant="trigger" label="Payment Link Expiry"/></div>
              </Section>
              <div style={{ border:`1px solid ${C.bdr}`,borderRadius:8,overflow:"hidden" }}>
                <div style={{ backgroundColor:C.bgS,padding:"8px 14px",fontSize:11,fontWeight:700,color:C.t3,letterSpacing:.6,textTransform:"uppercase" }}>When to use each variant</div>
                <table style={{ width:"100%",borderCollapse:"collapse" }}>
                  <thead><tr style={{ backgroundColor:C.bgS,borderTop:`1px solid ${C.bdr}` }}>{["Variant","Use case","dualMonth"].map(h=><th key={h} style={{ padding:"8px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:C.t3,textTransform:"uppercase",letterSpacing:.5 }}>{h}</th>)}</tr></thead>
                  <tbody>
                    {[["Toolbar filter","Transaction list, settlement list, audit log filters","false (N/A)"],["Form range — single","Report generation, short date spans","false"],["Form range — dual","Settlement export, reconciliation, cross-month ranges","true"],["Form single date","Expiry date, schedule date, effective date","mode='single'"]].map(([v,u,p],i)=>(
                      <tr key={v} style={{ borderTop:`1px solid ${C.bdr}`,backgroundColor:i%2===0?C.bg:C.bgS }}>
                        <td style={{ padding:"9px 14px",fontWeight:600,fontSize:13 }}>{v}</td>
                        <td style={{ padding:"9px 14px",fontSize:12,color:C.t2 }}>{u}</td>
                        <td style={{ padding:"9px 14px",fontFamily:"monospace",fontSize:11,color:C.accent }}>{p}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {specTab==="Tokens"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Tokens — Date Picker</h2>
              <TokenTable rows={[
                ["datepicker.trigger.height","40px","Matches Input MD"],
                ["datepicker.trigger.padding","9px 12px",""],
                ["datepicker.trigger.radius","6px","radius-md"],
                ["datepicker.dropdown.radius","10px","radius-xl"],
                ["datepicker.dropdown.shadow","shLg","Elevated overlay"],
                ["datepicker.dropdown.border","1px solid #C8C8CF","bdrS"],
                ["datepicker.dropdown.zIndex","300","Above most UI"],
                ["datepicker.dropdown.min-width.single","300px",""],
                ["datepicker.dropdown.min-width.dual","540px",""],
                ["datepicker.preset.radius","9999px","Full pill"],
                ["datepicker.preset.active.bg","#09090D","Black fill"],
                ["datepicker.preset.active.color","#FFFFFF",""],
                ["datepicker.nav.btn.size","26px",""],
                ["datepicker.nav.btn.radius","5px","radius-sm"],
                ["datepicker.day.radius","5px",""],
                ["datepicker.day.font-size","12px",""],
                ["datepicker.day.selected.bg","#09090D","Start / end day"],
                ["datepicker.day.range.bg","#F0F0F2","In-range days"],
                ["datepicker.day.today.ring","1.5px solid #C8C8CF","Today indicator"],
                ["datepicker.dual.divider","1px solid #E2E2E6","Panel separator"],
                ["datepicker.dual.divider.margin","0 16px",""],
                ["datepicker.hint.bg","#F7F7F8","Hint bar background"],
                ["datepicker.format","D MMM YYYY","Display format"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Do / Don't — Date Picker</h2>
              <DoDont
                dos={["Always show preset chips at the top — 90% of merchants use Today, 7d, or 30d.","Keep picker open after selecting a preset so the user can review the highlighted dates before clicking Apply.","Use toolbar variant inside table filter bars. Use form variant inside forms.","Display dates in D MMM YYYY format: '1 Jan 2025' (Indonesian convention).","Show the hint bar 'Select end date' after the start date is picked.","Use dual-month when users typically select ranges spanning multiple weeks across month boundaries."]}
                donts={["Don't close the picker immediately when a preset is clicked — user must confirm with Apply.","Don't use dual-month in the toolbar variant — space is too limited.","Don't allow future dates in transaction filters — transactions can't be in the future.","Don't put the calendar inline in a form — always use a dropdown trigger.","Don't auto-apply range while user is still selecting the end date."]}
              />
            </div>
          )}
        </>)}

        {/* ══════════════ TOOLTIP ══════════════ */}
        {comp==="Tooltip"&&(<>

          {specTab==="Overview"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:6 }}>Tooltip</h2>
              <p style={{ color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginBottom:24 }}>
                Tooltips reveal supplementary information on hover. In DOKU Dashboard they serve two primary roles: explaining unfamiliar financial terms (MDR, settlement cycle, NPWP) on form labels, and surfacing action labels on icon-only buttons. Use with restraint — if information is critical, put it in helper text or inline copy, not a tooltip.
              </p>
              <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:28 }}>
                {[{e:"🖱",title:"Hover-only",desc:"Tooltips never appear on click or focus — hover only. On mobile, use a ? info button that opens a popover instead."},{e:"🌑",title:"Dark by default",desc:"Default: black bg, white text. Use Light variant when the trigger sits on a dark background (sidebar, dark cards)."},{e:"📖",title:"Rich for context",desc:"Rich variant adds a title, body text, and optional doc link. Use for financial term explanations — MDR, settlement windows, API keys."}].map(c=>(
                  <Card key={c.title}>
                    <div style={{ fontSize:22,marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontSize:13,fontWeight:600,marginBottom:4 }}>{c.title}</div>
                    <div style={{ fontSize:12,color:C.t2,lineHeight:1.6 }}>{c.desc}</div>
                  </Card>
                ))}
              </div>
              <Section title="Live examples — hover each">
                <div style={{ display:"flex",gap:32,flexWrap:"wrap",alignItems:"center",padding:"16px 0" }}>
                  <Tooltip content="Merchant Discount Rate — fee charged per transaction." placement="top">
                    <span style={{ fontSize:13,borderBottom:`1px dashed ${C.bdrS}`,cursor:"help",color:C.t1 }}>MDR</span>
                  </Tooltip>
                  <Tooltip content={{title:"Settlement Cycle",body:"Transactions settled before 14:00 WIB arrive in your account by the next business day.",link:"View settlement schedule"}} placement="right" variant="rich">
                    <span style={{ fontSize:13,borderBottom:`1px dashed ${C.bdrS}`,cursor:"help",color:C.t1 }}>Settlement</span>
                  </Tooltip>
                  <Tooltip content="Nomor Pokok Wajib Pajak — Indonesian tax identification number." placement="bottom">
                    <span style={{ fontSize:13,borderBottom:`1px dashed ${C.bdrS}`,cursor:"help",color:C.t1 }}>NPWP</span>
                  </Tooltip>
                  <Tooltip content="Edit transaction" placement="top" delay={0}>
                    <button style={{ width:30,height:30,borderRadius:6,border:`1px solid ${C.bdr}`,backgroundColor:C.bgS,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:C.t2,fontSize:14 }}>✎</button>
                  </Tooltip>
                  <Tooltip content="Download receipt" placement="top" delay={0}>
                    <button style={{ width:30,height:30,borderRadius:6,border:`1px solid ${C.bdr}`,backgroundColor:C.bgS,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:C.t2,fontSize:14 }}>↓</button>
                  </Tooltip>
                </div>
              </Section>
            </div>
          )}

          {specTab==="Playground"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex",gap:20,flexWrap:"wrap",marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:11,fontWeight:700,color:C.t3,letterSpacing:.6,textTransform:"uppercase",marginBottom:8 }}>Placement</div>
                  <div style={{ display:"flex",gap:6 }}>
                    {["top","bottom","left","right"].map(p=><Chip key={p} label={p} active={ttPlacement===p} onClick={()=>setTtPlacement(p)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11,fontWeight:700,color:C.t3,letterSpacing:.6,textTransform:"uppercase",marginBottom:8 }}>Variant</div>
                  <div style={{ display:"flex",gap:6 }}>
                    {["default","light","rich"].map(v=><Chip key={v} label={v} active={ttVariant===v} onClick={()=>setTtVariant(v)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11,fontWeight:700,color:C.t3,letterSpacing:.6,textTransform:"uppercase",marginBottom:8 }}>Delay</div>
                  <div style={{ display:"flex",gap:6 }}>
                    {[0,300,600].map(d=><Chip key={d} label={`${d}ms`} active={ttDelay===d} onClick={()=>setTtDelay(d)}/>)}
                  </div>
                </div>
              </div>
              <div style={{ backgroundColor:ttVariant==="light"?C.black:C.bgM,borderRadius:10,padding:48,display:"flex",justifyContent:"center",alignItems:"center",minHeight:160 }}>
                <Tooltip placement={ttPlacement} variant={ttVariant} delay={ttDelay}
                  content={ttVariant==="rich"?{title:"MDR (Merchant Discount Rate)",body:"A fee charged per transaction, typically 0.5%–3% depending on payment method and merchant category.",link:"View fee schedule"}:"Merchant Discount Rate (MDR)"}>
                  <div style={{ padding:"10px 18px",backgroundColor:ttVariant==="light"?"#1E1E26":C.bg,border:`1px solid ${ttVariant==="light"?"#363640":C.bdr}`,borderRadius:8,fontSize:13,fontWeight:500,color:ttVariant==="light"?"#fff":C.t1,cursor:"default",userSelect:"none",fontFamily:"Inter,sans-serif" }}>
                    Hover me
                  </div>
                </Tooltip>
              </div>
              <div style={{ marginTop:10,fontSize:12,color:C.t3,textAlign:"center" }}>↑ Hover to trigger. Change placement, variant, and delay above.</div>

              <div style={{ marginTop:28 }}>
                <Section title="Real-world usage in DOKU forms">
                  <Card>
                    <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
                      <div style={{ display:"flex",alignItems:"center",gap:6 }}>
                        <span style={{ fontSize:12,fontWeight:600,color:C.t2 }}>MDR Rate</span>
                        <Tooltip placement="right" variant="rich" delay={200} content={{title:"MDR (Merchant Discount Rate)",body:"Fee deducted per transaction. QRIS: 0.7%, Credit Card: 2.0%, VA: 0.5%.",link:"View full fee schedule"}}>
                          <span style={{ width:14,height:14,borderRadius:"50%",backgroundColor:C.bgM,border:`1px solid ${C.bdrS}`,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:C.t3,cursor:"help" }}>?</span>
                        </Tooltip>
                      </div>
                      <div style={{ display:"flex",alignItems:"center",gap:6 }}>
                        <span style={{ fontSize:12,fontWeight:600,color:C.t2 }}>Settlement Cycle</span>
                        <Tooltip placement="right" delay={200} content="Funds from today's transactions arrive in your account by the next business day at 14:00 WIB.">
                          <span style={{ width:14,height:14,borderRadius:"50%",backgroundColor:C.bgM,border:`1px solid ${C.bdrS}`,display:"inline-flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,color:C.t3,cursor:"help" }}>?</span>
                        </Tooltip>
                      </div>
                      <div style={{ display:"flex",gap:8 }}>
                        {[["✎","Edit transaction"],["↓","Download receipt"],["⧉","Duplicate"]].map(([icon,label])=>(
                          <Tooltip key={label} placement="top" delay={0} content={label}>
                            <button style={{ width:30,height:30,borderRadius:6,border:`1px solid ${C.bdr}`,backgroundColor:C.bgS,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:C.t2,fontSize:14 }}>{icon}</button>
                          </Tooltip>
                        ))}
                      </div>
                    </div>
                  </Card>
                </Section>
              </div>
            </div>
          )}

          {specTab==="Anatomy"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Anatomy</h2>
              <div style={{ display:"flex",gap:24,flexWrap:"wrap",alignItems:"flex-start" }}>
                <div style={{ backgroundColor:C.bgM,borderRadius:10,padding:32,display:"flex",justifyContent:"center",alignItems:"center",width:280,flexShrink:0 }}>
                  <Tooltip placement="top" variant="rich" delay={0} content={{title:"MDR Rate",body:"Fee deducted per transaction. Varies by payment method.",link:"View schedule"}}>
                    <div style={{ padding:"8px 14px",backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:6,fontSize:12,color:C.t1,cursor:"default" }}>Hover for rich tooltip</div>
                  </Tooltip>
                </div>
                <div style={{ flex:1,minWidth:280 }}>
                  <AnatomyRow items={[
                    {n:"①",name:"Trigger",spec:"Any element — text, icon button, ? badge. Tooltip activates on mouseenter, hides on mouseleave."},
                    {n:"②",name:"Container",spec:"max-width 220px (default) / 260px (rich). radius 6px. Padding: 5px 9px (default) / 10px 12px (rich)."},
                    {n:"③",name:"Arrow",spec:"CSS border-triangle, 6px. Color matches container bg. Points at trigger. Positioned at center of tooltip edge."},
                    {n:"④",name:"Title (rich only)",spec:"12px / 700. Provides context label. 4px gap below before body."},
                    {n:"⑤",name:"Body text",spec:"12px / 400 / lh 1.6. Dark: rgba(255,255,255,.85). Light: t2. Max ~3 lines."},
                    {n:"⑥",name:"Doc link (rich only)",spec:"11px / 600. '→ Link text'. Dark: #6AABFD. Light: infTx #07469E. Opens docs."},
                    {n:"⑦",name:"Enter animation",spec:"scale(0.95)→scale(1) + opacity 0→1. 120ms ease. No exit animation — hides instantly."},
                    {n:"⑧",name:"Delay",spec:"300ms default (prevents accidental triggers). 0ms for icon-only buttons (immediate feedback)."},
                  ]}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Variants — Live</h2>
              <Section title="Default (dark) — all placements">
                <div style={{ backgroundColor:C.bgM,borderRadius:8,padding:"48px 32px",display:"flex",gap:32,justifyContent:"center",alignItems:"center",flexWrap:"wrap" }}>
                  {["top","right","bottom","left"].map(p=>(
                    <Tooltip key={p} placement={p} delay={0} content={`Placement: ${p}`}>
                      <div style={{ padding:"7px 14px",backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:6,fontSize:12,color:C.t1,cursor:"default",textTransform:"capitalize" }}>{p}</div>
                    </Tooltip>
                  ))}
                </div>
              </Section>
              <Section title="Light variant — use on dark backgrounds">
                <div style={{ backgroundColor:C.black,borderRadius:8,padding:"48px 32px",display:"flex",gap:24,justifyContent:"center",alignItems:"center" }}>
                  <Tooltip placement="top" variant="light" delay={0} content="Light tooltip on dark background">
                    <div style={{ padding:"7px 14px",backgroundColor:"#1E1E26",border:"1px solid #363640",borderRadius:6,fontSize:12,color:"#fff",cursor:"default" }}>Hover me</div>
                  </Tooltip>
                </div>
              </Section>
              <Section title="Rich variant — with title + doc link">
                <div style={{ backgroundColor:C.bgM,borderRadius:8,padding:"48px 32px",display:"flex",justifyContent:"center" }}>
                  <Tooltip placement="top" variant="rich" delay={0} content={{title:"Settlement Cycle",body:"Transactions settled before 14:00 WIB arrive in your bank account the next business day.",link:"View settlement schedule"}}>
                    <div style={{ padding:"7px 14px",backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:6,fontSize:12,color:C.t1,cursor:"default" }}>Rich tooltip</div>
                  </Tooltip>
                </div>
              </Section>
            </div>
          )}

          {specTab==="Tokens"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Tokens — Tooltip</h2>
              <TokenTable rows={[
                ["tooltip.bg.default","#09090D","Dark variant bg"],
                ["tooltip.bg.light","#FFFFFF","Light variant bg"],
                ["tooltip.color.default","#FFFFFF","Dark variant text"],
                ["tooltip.color.light","#09090D","Light variant text"],
                ["tooltip.body.opacity","0.85","Body text on dark bg"],
                ["tooltip.border.light","1px solid #E2E2E6","Light variant border"],
                ["tooltip.radius","6px","radius-md"],
                ["tooltip.padding.default","5px 9px","Simple tooltip"],
                ["tooltip.padding.rich","10px 12px","Rich tooltip"],
                ["tooltip.max-width.default","220px",""],
                ["tooltip.max-width.rich","260px",""],
                ["tooltip.font-size","12px","Body text"],
                ["tooltip.title.font-weight","700","Rich title"],
                ["tooltip.link.color.dark","#6AABFD","Link on dark bg"],
                ["tooltip.link.color.light","#07469E","Link on light bg"],
                ["tooltip.shadow.dark","0 4px 14px rgba(9,9,13,.22)",""],
                ["tooltip.shadow.light","shMd",""],
                ["tooltip.arrow.size","6px","Arrow height"],
                ["tooltip.offset","8px","Gap to trigger"],
                ["tooltip.delay.default","300ms","Prevent accidental hover"],
                ["tooltip.delay.icon","0ms","Instant for icon buttons"],
                ["tooltip.zIndex","500","Above overlays"],
                ["tooltip.animate.in","120ms ease","Enter animation"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't"&&(
            <div>
              <h2 style={{ fontSize:22,fontWeight:700,marginBottom:16 }}>Do / Don't — Tooltip</h2>
              <DoDont
                dos={["Use tooltips to define financial jargon on form labels: MDR, NPWP, settlement cycle, VA.","Use tooltips on icon-only buttons to identify the action (Edit, Download, Delete).","Use the Rich variant for multi-line explanations with a title and optional doc link.","Use the Light variant when the trigger element sits on a dark background (sidebar, dark header).","Set 300ms hover delay to prevent accidental triggers on cursor pass-through.","Set 0ms delay on icon-only buttons — users expect immediate label feedback."]}
                donts={["Don't put critical information in a tooltip — it's invisible on mobile and keyboard-only users.","Don't put interactive elements (buttons, inputs) inside a tooltip — use a popover instead.","Don't show tooltips on disabled elements — users can't interact and are confused by the tooltip.","Don't use a tooltip as a substitute for helper text on form inputs.","Don't exceed 3 lines of body text — use a popover or inline disclosure for longer content.","Don't use brand red #E1251B as the link color on dark tooltips — use #6AABFD."]}
              />
            </div>
          )}
        </>)}

      </div>
    </div>
  );
}
