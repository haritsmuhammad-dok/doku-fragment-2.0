import { useState, useRef, useEffect, useCallback } from "react";

// ─── TOKENS ──────────────────────────────────────────────────────────────────
const C = {
  black:"#09090D", accent:"#E1251B",
  t1:"#09090D", t2:"#52525E", t3:"#8E8E9A", t4:"#ABABB5", tdis:"#C8C8CF",
  bdr:"#E2E2E6", bdrS:"#C8C8CF", bdrF:"#09090D",
  bgS:"#F7F7F8", bgM:"#F0F0F2", bgW:"#FFFFFF",
  suc:"#15803D",  sucBg:"#F0FDF4",  sucBdr:"#86EFAC",  sucDot:"#22C55E",
  err:"#B91C1C",  errBg:"#FEF2F2",  errBdr:"#FECACA",  errDot:"#EF4444",
  warn:"#B45309", warnBg:"#FFFBEB", warnBdr:"#FCD34D", warnDot:"#F59E0B",
  info:"#1D4ED8", infoBg:"#EFF6FF", infoBdr:"#BFDBFE", infoDot:"#3B82F6",
};
const TABS = ["Overview","Variants","Anatomy","States","Usage","Tokens","Figma Guide"];

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Ic = {
  search:<svg width={13} height={13} viewBox="0 0 16 16" fill="none"><circle cx="7" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.6"/><path d="M10.5 10.5l3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  x:<svg width={11} height={11} viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>,
  chevD:<svg width={12} height={12} viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevR:<svg width={12} height={12} viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevL:<svg width={14} height={14} viewBox="0 0 16 16" fill="none"><path d="M10 4l-4 4 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevRt:<svg width={14} height={14} viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  filter:<svg width={12} height={12} viewBox="0 0 16 16" fill="none"><path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>,
  cal:<svg width={12} height={12} viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5"/><path d="M5 2v2M11 2v2M2 7h12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  dl:<svg width={12} height={12} viewBox="0 0 16 16" fill="none"><path d="M8 3v7M5 7l3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  refund:<svg width={12} height={12} viewBox="0 0 16 16" fill="none"><path d="M3 8a5 5 0 1 0 1.5-3.5L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><path d="M2 3v3h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  trash:<svg width={12} height={12} viewBox="0 0 16 16" fill="none"><path d="M3 5h10M6 5V3h4v2M6 8v4M10 8v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><rect x="4" y="5" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="1.5"/></svg>,
  copy:<svg width={11} height={11} viewBox="0 0 16 16" fill="none"><rect x="5" y="5" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M11 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  more:<svg width={14} height={14} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="3.5" r="1.2" fill="currentColor"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/><circle cx="8" cy="12.5" r="1.2" fill="currentColor"/></svg>,
  sortNone:<svg width={10} height={10} viewBox="0 0 12 12" fill="none"><path d="M6 2L9 5H3L6 2Z" fill="currentColor" opacity=".3"/><path d="M6 10L3 7H9L6 10Z" fill="currentColor" opacity=".3"/></svg>,
  sortAsc:<svg width={10} height={10} viewBox="0 0 12 12" fill="none"><path d="M6 2L9 5H3L6 2Z" fill="currentColor"/><path d="M6 10L3 7H9L6 10Z" fill="currentColor" opacity=".25"/></svg>,
  sortDesc:<svg width={10} height={10} viewBox="0 0 12 12" fill="none"><path d="M6 2L9 5H3L6 2Z" fill="currentColor" opacity=".25"/><path d="M6 10L3 7H9L6 10Z" fill="currentColor"/></svg>,
  check:<svg width={12} height={12} viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>,
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function useClickOutside(ref, cb) {
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) cb(); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, [cb]);
}

// ─── CALENDAR HELPERS ────────────────────────────────────────────────────────
const MONTHS_FULL = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAY_LABELS  = ["Su","Mo","Tu","We","Th","Fr","Sa"];
function getDays(y,m){ return new Date(y,m+1,0).getDate(); }
function getFirstDay(y,m){ return new Date(y,m,1).getDay(); }
function sameDay(a,b){ return a&&b&&a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate(); }
function inRange(d,s,e){
  if(!s||!e) return false;
  const t=d.getTime(), mn=Math.min(s.getTime(),e.getTime()), mx=Math.max(s.getTime(),e.getTime());
  return t>mn&&t<mx;
}
function fmtInput(d){ if(!d) return ""; return `${String(d.getMonth()+1).padStart(2,"0")} / ${String(d.getDate()).padStart(2,"0")} / ${d.getFullYear()}`; }
function fmtShort(d){ if(!d) return ""; const ms=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]; return `${ms[d.getMonth()]} ${d.getDate()}`; }

// ─── MONTH GRID ──────────────────────────────────────────────────────────────
function MonthGrid({ year, month, startDate, endDate, hovered, onDayClick, onDayHover, selectingEnd }) {
  const days=getDays(year,month), first=getFirstDay(year,month);
  const cells=[];
  for(let i=0;i<first;i++) cells.push(null);
  for(let d=1;d<=days;d++) cells.push(new Date(year,month,d));
  const today=new Date(); today.setHours(0,0,0,0);
  return (
    <div style={{minWidth:240}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",marginBottom:2}}>
        {DAY_LABELS.map(d=><div key={d} style={{textAlign:"center",fontSize:11,fontWeight:600,color:C.t3,padding:"4px 0"}}>{d}</div>)}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)"}}>
        {cells.map((d,i)=>{
          if(!d) return <div key={"e"+i}/>;
          const isStart=sameDay(d,startDate), isEnd=sameDay(d,endDate);
          const isHovEnd=selectingEnd&&hovered&&sameDay(d,hovered);
          const rangeEnd=selectingEnd?hovered:endDate;
          const inRng=inRange(d,startDate,rangeEnd);
          const isTdy=sameDay(d,today), sel=isStart||isEnd||isHovEnd;
          const rStart=isStart, rEnd=(isEnd&&!selectingEnd)||(selectingEnd&&hovered&&sameDay(d,hovered));
          let bgCell="transparent", br="0";
          if(inRng){ bgCell=C.bgM; br=rStart?"6px 0 0 6px":rEnd?"0 6px 6px 0":"0"; }
          return (
            <div key={d.toISOString()} style={{position:"relative",backgroundColor:bgCell,borderRadius:br}}
              onClick={()=>onDayClick(d)} onMouseEnter={()=>onDayHover(d)}>
              <div style={{margin:"1px auto",width:32,height:32,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",
                backgroundColor:sel?C.black:"transparent",
                outline:isTdy&&!sel?`2px solid ${C.bdrS}`:"none",outlineOffset:-1,transition:"background 60ms"}}>
                <span style={{fontSize:13,fontWeight:sel?600:(isTdy?600:400),color:sel?"#fff":C.t1}}>{d.getDate()}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── DATE RANGE PICKER POPUP ─────────────────────────────────────────────────
function DateRangePickerPopup({ value, onApply, onClose }) {
  const today=new Date(); today.setHours(0,0,0,0);
  const initLeft=value?.start?new Date(value.start.getFullYear(),value.start.getMonth()-1,1):new Date(today.getFullYear(),today.getMonth()-1,1);
  const [leftY,setLeftY]=useState(initLeft.getFullYear());
  const [leftM,setLeftM]=useState(initLeft.getMonth());
  const [start,setStart]=useState(value?.start||null);
  const [end,setEnd]=useState(value?.end||null);
  const [hov,setHov]=useState(null);
  const [selEnd,setSelEnd]=useState(false);
  const [preset,setPreset]=useState(value?.preset||null);
  const [activeField,setActiveField]=useState("start");
  const [startRaw,setStartRaw]=useState(value?.start?fmtInput(value.start):"");
  const [endRaw,setEndRaw]=useState(value?.end?fmtInput(value.end):"");

  // Parse "MM / DD / YYYY" or "MM/DD/YYYY" into a Date
  const parseInput=raw=>{
    const clean=raw.replace(/\s/g,"");
    const parts=clean.split("/");
    if(parts.length!==3) return null;
    const [m,d,y]=[parseInt(parts[0]),parseInt(parts[1]),parseInt(parts[2])];
    if(!m||!d||!y||y<1900||y>2100||m<1||m>12||d<1||d>31) return null;
    const dt=new Date(y,m-1,d);
    if(dt.getMonth()!==m-1) return null; // invalid day for month
    return dt;
  };

  const handleStartRaw=v=>{
    setStartRaw(v);
    setPreset(null);
    const parsed=parseInput(v);
    if(parsed){ setStart(parsed); setSelEnd(true); setActiveField("end");
      // navigate calendar to show this month
      setLeftM(parsed.getMonth()===0?11:parsed.getMonth()-1);
      setLeftY(parsed.getMonth()===0?parsed.getFullYear()-1:parsed.getFullYear());
    }
  };

  const handleEndRaw=v=>{
    setEndRaw(v);
    setPreset(null);
    const parsed=parseInput(v);
    if(parsed&&start&&parsed>=start){ setEnd(parsed); setSelEnd(false); }
  };

  // Sync raw strings when calendar clicks update start/end
  useEffect(()=>{ if(start) setStartRaw(fmtInput(start)); },[start]);
  useEffect(()=>{ if(end)   setEndRaw(fmtInput(end));     },[end]);
  const rightM=(leftM+1)%12, rightY=leftM===11?leftY+1:leftY;
  const navLeft=()=>{ if(leftM===0){setLeftM(11);setLeftY(y=>y-1);}else setLeftM(m=>m-1); };
  const navRight=()=>{ if(leftM===11){setLeftM(0);setLeftY(y=>y+1);}else setLeftM(m=>m+1); };
  const handleDayClick=d=>{
    if(!start||(!selEnd&&end)){ setStart(d);setEnd(null);setSelEnd(true);setActiveField("end");setPreset(null); }
    else if(selEnd){ if(d<start){setStart(d);setEnd(start);}else setEnd(d); setSelEnd(false);setActiveField("start"); }
  };
  const applyPreset=p=>{
    const t=new Date();t.setHours(0,0,0,0);
    let s=new Date(t),e=new Date(t);
    if(p==="7d"){s=new Date(t);s.setDate(t.getDate()-6);}
    else if(p==="4w"){s=new Date(t);s.setDate(t.getDate()-27);}
    else if(p==="mtd"){s=new Date(t.getFullYear(),t.getMonth(),1);}
    else if(p==="qtd"){const qm=Math.floor(t.getMonth()/3)*3;s=new Date(t.getFullYear(),qm,1);}
    else if(p==="ytd"){s=new Date(t.getFullYear(),0,1);}
    else if(p==="all"){s=new Date(2020,0,1);}
    setStart(s);setEnd(e);setPreset(p);setSelEnd(false);
    setStartRaw(fmtInput(s));setEndRaw(fmtInput(e));
  };
  const PRESETS=[{val:"today",label:"Today"},{val:"7d",label:"Last 7 days"},{val:"4w",label:"Last 4 weeks"},{val:"mtd",label:"Month to date"},{val:"qtd",label:"Quarter to date"},{val:"ytd",label:"Year to date"},{val:"all",label:"All time"}];
  return (
    <div style={{backgroundColor:"#fff",border:`1px solid ${C.bdr}`,borderRadius:10,boxShadow:"0 8px 32px rgba(9,9,13,.12),0 2px 8px rgba(9,9,13,.07)",overflow:"hidden",display:"flex",fontFamily:"Inter,sans-serif"}}>
      <div style={{width:160,borderRight:`1px solid ${C.bdr}`,padding:"8px 0"}}>
        {PRESETS.map(p=>(
          <div key={p.val} onClick={()=>applyPreset(p.val)}
            style={{padding:"8px 16px",fontSize:13,cursor:"pointer",fontWeight:preset===p.val?600:400,color:preset===p.val?C.accent:C.t1,backgroundColor:preset===p.val?"#FFF0EF":"transparent",transition:"background 60ms"}}
            onMouseEnter={e=>{if(preset!==p.val)e.currentTarget.style.backgroundColor=C.bgS;}}
            onMouseLeave={e=>{e.currentTarget.style.backgroundColor=preset===p.val?"#FFF0EF":"transparent";}}>
            {p.label}
          </div>
        ))}
      </div>
      <div style={{padding:"16px 20px"}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:16}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:13,color:C.t2,fontWeight:500}}>Start</span>
            <div               style={{padding:"4px 12px",border:`1.5px solid ${activeField==="start"?C.black:C.bdr}`,borderRadius:6,fontSize:13,cursor:"text",minWidth:130,boxShadow:activeField==="start"?"0 0 0 3px rgba(9,9,13,.08)":"none",transition:"all 100ms",display:"flex",alignItems:"center"}}>
              <input
                value={startRaw}
                onChange={e=>handleStartRaw(e.target.value)}
                onFocus={()=>setActiveField("start")}
                placeholder="MM / DD / YYYY"
                maxLength={14}
                style={{border:"none",outline:"none",fontSize:13,color:parseInput(startRaw)?C.t1:startRaw.length>0?C.err:C.t3,fontFamily:"Inter,sans-serif",width:"100%",backgroundColor:"transparent"}}
              />
            </div>
          </div>
          <span style={{color:C.t3}}>/</span>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:13,color:C.t2,fontWeight:500}}>End</span>
            <div               style={{padding:"4px 12px",border:`1.5px solid ${activeField==="end"?C.black:C.bdr}`,borderRadius:6,fontSize:13,cursor:"text",minWidth:130,boxShadow:activeField==="end"?"0 0 0 3px rgba(9,9,13,.08)":"none",transition:"all 100ms",display:"flex",alignItems:"center"}}>
              <input
                value={endRaw}
                onChange={e=>handleEndRaw(e.target.value)}
                onFocus={()=>setActiveField("end")}
                placeholder="MM / DD / YYYY"
                maxLength={14}
                style={{border:"none",outline:"none",fontSize:13,color:parseInput(endRaw)?C.t1:endRaw.length>0?C.err:C.t3,fontFamily:"Inter,sans-serif",width:"100%",backgroundColor:"transparent"}}
              />
            </div>
          </div>
        </div>
        <div style={{display:"flex",gap:24,marginBottom:16}}>
          <div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10,gap:8}}>
              <button onClick={navLeft} style={{background:"none",border:"none",cursor:"pointer",color:C.t2,padding:4,display:"flex",borderRadius:4}} onMouseEnter={e=>e.currentTarget.style.backgroundColor=C.bgM} onMouseLeave={e=>e.currentTarget.style.backgroundColor="transparent"}>{Ic.chevL}</button>
              <span style={{fontSize:13,fontWeight:600,color:C.t1,flex:1,textAlign:"center"}}>{MONTHS_FULL[leftM]} {leftY}</span>
              <div style={{width:22}}/>
            </div>
            <MonthGrid year={leftY} month={leftM} startDate={start} endDate={end} hovered={hov} onDayClick={handleDayClick} onDayHover={setHov} selectingEnd={selEnd}/>
          </div>
          <div style={{width:1,backgroundColor:C.bdr,alignSelf:"stretch"}}/>
          <div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10,gap:8}}>
              <div style={{width:22}}/>
              <span style={{fontSize:13,fontWeight:600,color:C.t1,flex:1,textAlign:"center"}}>{MONTHS_FULL[rightM]} {rightY}</span>
              <button onClick={navRight} style={{background:"none",border:"none",cursor:"pointer",color:C.t2,padding:4,display:"flex",borderRadius:4}} onMouseEnter={e=>e.currentTarget.style.backgroundColor=C.bgM} onMouseLeave={e=>e.currentTarget.style.backgroundColor="transparent"}>{Ic.chevRt}</button>
            </div>
            <MonthGrid year={rightY} month={rightM} startDate={start} endDate={end} hovered={hov} onDayClick={handleDayClick} onDayHover={setHov} selectingEnd={selEnd}/>
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"flex-end",gap:8,borderTop:`1px solid ${C.bdr}`,paddingTop:12}}>
          <button onClick={onClose} style={{padding:"6px 16px",fontSize:13,fontWeight:500,border:`1px solid ${C.bdr}`,borderRadius:6,backgroundColor:"#fff",color:C.t2,cursor:"pointer",fontFamily:"Inter,sans-serif"}} onMouseEnter={e=>e.currentTarget.style.backgroundColor=C.bgS} onMouseLeave={e=>e.currentTarget.style.backgroundColor="#fff"}>Clear</button>
          <button onClick={()=>{if(start)onApply({start,end:end||start,preset});}} style={{padding:"6px 20px",fontSize:13,fontWeight:600,border:"none",borderRadius:6,backgroundColor:C.black,color:"#fff",cursor:"pointer",fontFamily:"Inter,sans-serif"}} onMouseEnter={e=>e.currentTarget.style.backgroundColor="#1E1E26"} onMouseLeave={e=>e.currentTarget.style.backgroundColor=C.black}>Apply</button>
        </div>
      </div>
    </div>
  );
}

// ─── DATE RANGE TRIGGER ──────────────────────────────────────────────────────
function DateRangeFilter({ value, onChange }) {
  const [open,setOpen]=useState(false);
  const ref=useRef(null);
  useClickOutside(ref,()=>setOpen(false));
  const active=!!value?.start;
  const pmap={today:"Today","7d":"Last 7 days","4w":"Last 4 weeks",mtd:"Month to date",qtd:"Quarter to date",ytd:"Year to date",all:"All time"};
  let label=active?(value.preset?pmap[value.preset]:`${fmtShort(value.start)} – ${fmtShort(value.end)}`):"Date range";
  return (
    <div ref={ref} style={{position:"relative"}}>
      <button onClick={()=>setOpen(o=>!o)} style={{display:"flex",alignItems:"center",gap:5,padding:"5px 10px",fontSize:12,fontWeight:active?600:400,border:`1px solid ${active?C.black:C.bdr}`,borderRadius:6,cursor:"pointer",backgroundColor:active?C.black:"#fff",color:active?"#fff":C.t2,fontFamily:"Inter,sans-serif",transition:"all 100ms",whiteSpace:"nowrap"}}>
        <span style={{display:"flex",color:active?"#fff":C.t3}}>{Ic.cal}</span>
        {label}
        {active&&<span onClick={e=>{e.stopPropagation();onChange(null);}} style={{display:"flex",marginLeft:2,color:"rgba(255,255,255,.7)"}}>{Ic.x}</span>}
        {!active&&<span style={{display:"flex",color:C.t4}}>{Ic.chevD}</span>}
      </button>
      {open&&<div style={{position:"absolute",top:"calc(100% + 6px)",left:0,zIndex:300}}><DateRangePickerPopup value={value} onApply={v=>{onChange(v);setOpen(false);}} onClose={()=>{onChange(null);setOpen(false);}}/></div>}
    </div>
  );
}

// ─── MULTI-SELECT FILTER DROPDOWN ────────────────────────────────────────────
function FilterDropdown({ label, options, value, onChange, icon }) {
  const [open,setOpen]=useState(false);
  const ref=useRef(null);
  useClickOutside(ref,()=>setOpen(false));
  const active=value.length>0;
  return (
    <div ref={ref} style={{position:"relative"}}>
      <button onClick={()=>setOpen(o=>!o)} style={{display:"flex",alignItems:"center",gap:5,padding:"5px 10px",fontSize:12,fontWeight:active?600:400,border:`1px solid ${active?C.black:C.bdr}`,borderRadius:6,cursor:"pointer",backgroundColor:active?C.black:"#fff",color:active?"#fff":C.t2,fontFamily:"Inter,sans-serif",transition:"all 100ms",whiteSpace:"nowrap"}}>
        {icon&&<span style={{display:"flex",color:active?"#fff":C.t3}}>{icon}</span>}
        {label}
        {active&&<span style={{display:"flex",alignItems:"center",justifyContent:"center",minWidth:16,height:16,borderRadius:8,backgroundColor:"rgba(255,255,255,.25)",fontSize:10,fontWeight:700,padding:"0 4px"}}>{value.length}</span>}
        <span style={{display:"flex",color:active?"rgba(255,255,255,.7)":C.t4}}>{Ic.chevD}</span>
      </button>
      {open&&(
        <div style={{position:"absolute",top:"calc(100% + 4px)",left:0,zIndex:200,backgroundColor:"#fff",border:`1px solid ${C.bdrS}`,borderRadius:8,boxShadow:"0 4px 16px rgba(9,9,13,.10)",minWidth:160,overflow:"hidden"}}>
          {options.map(opt=>{
            const sel=value.includes(opt.value);
            return (
              <div key={opt.value} onClick={()=>onChange(sel?value.filter(v=>v!==opt.value):[...value,opt.value])}
                style={{display:"flex",alignItems:"center",gap:8,padding:"8px 12px",cursor:"pointer",backgroundColor:sel?C.bgM:"transparent",fontSize:13,color:C.t1,transition:"background 80ms"}}
                onMouseEnter={e=>{if(!sel)e.currentTarget.style.backgroundColor=C.bgS;}}
                onMouseLeave={e=>{e.currentTarget.style.backgroundColor=sel?C.bgM:"transparent";}}>
                <div style={{width:13,height:13,borderRadius:3,border:`1.5px solid ${sel?C.black:C.bdrS}`,backgroundColor:sel?C.black:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  {sel&&<svg width={9} height={9} viewBox="0 0 10 10" fill="none"><path d="M1.5 5l3 3 4-4.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                </div>
                {opt.dot&&<span style={{width:6,height:6,borderRadius:"50%",backgroundColor:opt.dot,flexShrink:0}}/>}
                <span style={{flex:1}}>{opt.label}</span>
              </div>
            );
          })}
          {value.length>0&&<div style={{padding:"8px 12px",borderTop:`1px solid ${C.bdr}`}}><button onClick={()=>onChange([])} style={{fontSize:11,fontWeight:500,color:C.t3,background:"none",border:"none",cursor:"pointer",padding:0,fontFamily:"Inter,sans-serif"}}>Clear selection</button></div>}
        </div>
      )}
    </div>
  );
}

// ─── COLUMN-PICKER SEARCH ────────────────────────────────────────────────────
const SEARCH_COLS = [
  { key:"id",       label:"TXN ID",   placeholder:"Filter by TXN ID…"       },
  { key:"merchant", label:"Merchant", placeholder:"Filter by merchant name…" },
  { key:"method",   label:"Method",   placeholder:"Filter by payment method…"},
];

function SearchDropdown({ value, onChange, colKey, onColKey }) {
  const [colOpen,setColOpen]=useState(false);
  const ref=useRef(null);
  const inputRef=useRef(null);
  useClickOutside(ref,()=>setColOpen(false));
  const col=SEARCH_COLS.find(c=>c.key===colKey)||SEARCH_COLS[0];
  const focused=value.length>0;

  const pickCol=k=>{
    setColOpen(false);
    onColKey(k);
    onChange("");
    setTimeout(()=>inputRef.current?.focus(),0);
  };

  return (
    <div ref={ref} style={{position:"relative",flexShrink:0}}>
      <div style={{display:"flex",alignItems:"center",border:`1px solid ${focused?C.bdrF:C.bdr}`,borderRadius:6,backgroundColor:"#fff",overflow:"hidden",boxShadow:focused?"0 0 0 3px rgba(9,9,13,.06)":"none",transition:"box-shadow 100ms, border-color 100ms",height:30}}>
        {/* Column picker button */}
        <button onClick={()=>setColOpen(o=>!o)}
          style={{display:"flex",alignItems:"center",gap:4,padding:"0 10px 0 12px",height:"100%",fontSize:12,fontWeight:600,color:C.t1,backgroundColor:C.bgS,border:"none",borderRight:`1px solid ${C.bdr}`,cursor:"pointer",flexShrink:0,whiteSpace:"nowrap",fontFamily:"Inter,sans-serif"}}>
          {col.label}
          <span style={{display:"flex",color:C.t3,marginTop:1}}>{Ic.chevD}</span>
        </button>
        {/* Search input */}
        <div style={{display:"flex",alignItems:"center",gap:5,padding:"0 10px",flex:1,minWidth:0}}>
          <span style={{display:"flex",color:C.t4,flexShrink:0}}>{Ic.search}</span>
          <input ref={inputRef} value={value} onChange={e=>onChange(e.target.value)} placeholder={col.placeholder}
            style={{border:"none",outline:"none",fontSize:12,color:C.t1,fontFamily:"Inter,sans-serif",flex:1,backgroundColor:"transparent",minWidth:0,width:180}}/>
          {value&&<span onClick={()=>onChange("")} style={{display:"flex",color:C.t4,cursor:"pointer",flexShrink:0}}>{Ic.x}</span>}
        </div>
      </div>
      {/* Column picker dropdown */}
      {colOpen&&(
        <div style={{position:"absolute",top:"calc(100% + 4px)",left:0,zIndex:300,backgroundColor:"#fff",border:`1px solid ${C.bdrS}`,borderRadius:8,boxShadow:"0 4px 16px rgba(9,9,13,.10)",minWidth:140,overflow:"hidden"}}>
          {SEARCH_COLS.map(c=>(
            <div key={c.key} onClick={()=>pickCol(c.key)}
              style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"8px 12px",cursor:"pointer",fontSize:13,color:c.key===colKey?C.t1:C.t2,fontWeight:c.key===colKey?600:400,backgroundColor:c.key===colKey?C.bgM:"transparent",transition:"background 60ms"}}
              onMouseEnter={e=>{if(c.key!==colKey)e.currentTarget.style.backgroundColor=C.bgS;}}
              onMouseLeave={e=>{e.currentTarget.style.backgroundColor=c.key===colKey?C.bgM:"transparent";}}>
              {c.label}
              {c.key===colKey&&Ic.check}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── ACTIVE FILTER CHIPS ─────────────────────────────────────────────────────
function ActiveChips({ filters, searchCol, onRemove }) {
  const pmap={today:"Today","7d":"Last 7 days","4w":"Last 4 weeks",mtd:"Month to date",qtd:"Quarter to date",ytd:"Year to date",all:"All time"};
  const chips=[];
  if(filters.date?.start){
    const lbl=filters.date.preset?pmap[filters.date.preset]:`${fmtShort(filters.date.start)} – ${fmtShort(filters.date.end)}`;
    chips.push({key:"date",label:`Date: ${lbl}`});
  }
  filters.status.forEach(s=>chips.push({key:`status:${s}`,label:s}));
  filters.method.forEach(m=>chips.push({key:`method:${m}`,label:m}));
  if(chips.length===0) return null;
  return (
    <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",padding:"8px 16px",borderBottom:`1px solid ${C.bdr}`,backgroundColor:C.bgS}}>
      <span style={{fontSize:11,fontWeight:500,color:C.t4,flexShrink:0}}>Active filters:</span>
      {chips.map(c=>(
        <span key={c.key} style={{display:"inline-flex",alignItems:"center",gap:4,padding:"2px 8px 2px 10px",backgroundColor:"#fff",border:`1px solid ${C.bdr}`,borderRadius:4,fontSize:12,fontWeight:500,color:C.t1}}>
          {c.label}
          <span onClick={()=>onRemove(c.key)} style={{display:"flex",color:C.t4,cursor:"pointer",padding:"1px"}}>{Ic.x}</span>
        </span>
      ))}
      <button onClick={()=>onRemove("all")} style={{fontSize:11,fontWeight:500,color:C.accent,background:"none",border:"none",cursor:"pointer",padding:"2px 4px",fontFamily:"Inter,sans-serif"}}>Clear all</button>
    </div>
  );
}

// ─── BADGE ───────────────────────────────────────────────────────────────────
function Badge({ v, label, dot }) {
  const map={success:{bg:C.sucBg,color:C.suc,dot:C.sucDot},warning:{bg:C.warnBg,color:C.warn,dot:C.warnDot},danger:{bg:C.errBg,color:C.err,dot:C.errDot},info:{bg:C.infoBg,color:C.info,dot:C.infoDot},neutral:{bg:C.bgM,color:C.t2,dot:C.t3}};
  const s=map[v]||map.neutral;
  return <span style={{display:"inline-flex",alignItems:"center",gap:5,padding:"2px 8px",backgroundColor:s.bg,color:s.color,borderRadius:4,fontSize:11,fontWeight:600,whiteSpace:"nowrap"}}>{dot&&<span style={{width:5,height:5,borderRadius:"50%",backgroundColor:s.dot,flexShrink:0}}/>}{label}</span>;
}

// ─── TOOLBAR ─────────────────────────────────────────────────────────────────
function Toolbar({ filters, onFilters, search, onSearch, searchCol, onSearchCol, selectedCount, onBulkRefund, onBulkExport, onBulkCancel }) {
  const isBulk=selectedCount>0;
  const statusOptions=[
    {value:"Settled",label:"Settled",dot:C.sucDot},{value:"Pending",label:"Pending",dot:C.warnDot},
    {value:"Failed",label:"Failed",dot:C.errDot},{value:"Processing",label:"Processing",dot:C.infoDot},{value:"Voided",label:"Voided",dot:C.t4},
  ];
  const methodOptions=[
    {value:"QRIS",label:"QRIS"},{value:"Virtual Account",label:"Virtual Account"},
    {value:"Credit Card",label:"Credit Card"},{value:"GoPay",label:"GoPay"},{value:"OVO",label:"OVO"},
  ];
  return (
    <div>
      <div style={{padding:"10px 16px",borderBottom:`1px solid ${C.bdr}`,display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",minHeight:52}}>
        {isBulk ? (
          <>
            <span style={{fontSize:12,fontWeight:600,color:C.accent,flexShrink:0}}>{selectedCount} selected</span>
            <div style={{width:1,height:16,backgroundColor:C.bdr,flexShrink:0}}/>
            <button onClick={onBulkRefund} style={{display:"flex",alignItems:"center",gap:5,padding:"5px 10px",fontSize:12,fontWeight:500,border:`1px solid ${C.bdr}`,borderRadius:6,backgroundColor:"#fff",color:C.t2,cursor:"pointer",fontFamily:"Inter,sans-serif"}}>{Ic.refund} Refund</button>
            <button onClick={onBulkExport} style={{display:"flex",alignItems:"center",gap:5,padding:"5px 10px",fontSize:12,fontWeight:500,border:`1px solid ${C.bdr}`,borderRadius:6,backgroundColor:"#fff",color:C.t2,cursor:"pointer",fontFamily:"Inter,sans-serif"}}>{Ic.dl} Export</button>
            <button onClick={onBulkCancel} style={{display:"flex",alignItems:"center",gap:5,padding:"5px 10px",fontSize:12,fontWeight:500,border:`1px solid ${C.bdr}`,borderRadius:6,backgroundColor:"#fff",color:C.t2,cursor:"pointer",fontFamily:"Inter,sans-serif"}}>{Ic.trash} Cancel</button>
          </>
        ) : (
          <>
            <SearchDropdown value={search} onChange={onSearch} colKey={searchCol} onColKey={onSearchCol}/>
            <DateRangeFilter value={filters.date} onChange={v=>onFilters({...filters,date:v})}/>
            <FilterDropdown label="Status" options={statusOptions} icon={Ic.filter} value={filters.status} onChange={v=>onFilters({...filters,status:v})}/>
            <FilterDropdown label="Method" options={methodOptions} value={filters.method} onChange={v=>onFilters({...filters,method:v})}/>
          </>
        )}
        <div style={{marginLeft:"auto",flexShrink:0}}>
          <button style={{display:"flex",alignItems:"center",gap:5,padding:"5px 10px",border:`1px solid ${C.bdr}`,borderRadius:6,backgroundColor:"#fff",color:C.t2,fontSize:12,fontWeight:500,cursor:"pointer",fontFamily:"Inter,sans-serif"}}>{Ic.dl} Export</button>
        </div>
      </div>
      <ActiveChips filters={filters} searchCol={searchCol} onRemove={key=>{
        if(key==="all"){onFilters({status:[],method:[],date:null});return;}
        if(key==="date"){onFilters({...filters,date:null});return;}
        if(key.startsWith("status:")){onFilters({...filters,status:filters.status.filter(s=>s!==key.slice(7))});return;}
        if(key.startsWith("method:")){onFilters({...filters,method:filters.method.filter(m=>m!==key.slice(7))});return;}
      }}/>
    </div>
  );
}

// ─── SORT TH ─────────────────────────────────────────────────────────────────
function SortTh({ label, col, sortCol, sortDir, onSort, width, align="left" }) {
  const active=sortCol===col;
  return (
    <th onClick={()=>onSort(col)} style={{padding:"10px 14px",textAlign:align,fontSize:11,fontWeight:600,color:active?C.t1:C.t2,letterSpacing:.4,textTransform:"uppercase",cursor:"pointer",userSelect:"none",borderBottom:`1px solid ${C.bdr}`,backgroundColor:C.bgS,width,whiteSpace:"nowrap"}}>
      <div style={{display:"flex",alignItems:"center",gap:4,justifyContent:align==="right"?"flex-end":"flex-start"}}>
        {label}<span style={{display:"flex",opacity:active?1:.5,color:active?C.t1:C.t4}}>{active?(sortDir==="asc"?Ic.sortAsc:Ic.sortDesc):Ic.sortNone}</span>
      </div>
    </th>
  );
}

// ─── DATA ────────────────────────────────────────────────────────────────────
const RAW_ROWS = [
  {id:"TXN-20241202-001",merchant:"PT Maju Bersama",    method:"QRIS",           amount:"Rp 2,500,000",amountRaw:2500000,status:"success",statusL:"Settled",    date:"2 Dec 2024, 14:32"},
  {id:"TXN-20241202-002",merchant:"CV Berkah Jaya",     method:"Virtual Account",amount:"Rp 850,000",  amountRaw:850000, status:"warning",statusL:"Pending",    date:"2 Dec 2024, 13:18"},
  {id:"TXN-20241202-003",merchant:"PT Sinar Abadi",     method:"Credit Card",    amount:"Rp 4,200,000",amountRaw:4200000,status:"danger", statusL:"Failed",     date:"2 Dec 2024, 12:45"},
  {id:"TXN-20241202-004",merchant:"UD Mitra Usaha",     method:"GoPay",          amount:"Rp 125,000",  amountRaw:125000, status:"success",statusL:"Settled",    date:"2 Dec 2024, 11:09"},
  {id:"TXN-20241202-005",merchant:"PT Karya Mandiri",   method:"QRIS",           amount:"Rp 3,750,000",amountRaw:3750000,status:"info",   statusL:"Processing", date:"2 Dec 2024, 10:52"},
  {id:"TXN-20241202-006",merchant:"CV Delta Nusantara", method:"OVO",            amount:"Rp 280,000",  amountRaw:280000, status:"success",statusL:"Settled",    date:"2 Dec 2024, 09:31"},
  {id:"TXN-20241202-007",merchant:"PT Artha Global",    method:"Credit Card",    amount:"Rp 7,900,000",amountRaw:7900000,status:"neutral",statusL:"Voided",     date:"2 Dec 2024, 08:14"},
  {id:"TXN-20241201-008",merchant:"PT Nusa Indah",      method:"QRIS",           amount:"Rp 1,100,000",amountRaw:1100000,status:"success",statusL:"Settled",    date:"1 Dec 2024, 17:45"},
  {id:"TXN-20241201-009",merchant:"CV Sentosa",         method:"Virtual Account",amount:"Rp 3,300,000",amountRaw:3300000,status:"warning",statusL:"Pending",    date:"1 Dec 2024, 16:02"},
  {id:"TXN-20241201-010",merchant:"PT Global Tech",     method:"GoPay",          amount:"Rp 660,000",  amountRaw:660000, status:"danger", statusL:"Failed",     date:"1 Dec 2024, 15:10"},
];
const shimmer={backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#F0F0F2 50%,#E2E2E6 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.4s infinite"};

// ─── PAGINATION ──────────────────────────────────────────────────────────────
function Pagination({ total, perPage=5 }) {
  const [page,setPage]=useState(1);
  const pages=Math.max(1,Math.ceil(total/perPage));
  const from=total===0?0:Math.min((page-1)*perPage+1,total), to=Math.min(page*perPage,total);
  useEffect(()=>{ if(page>pages) setPage(1); },[pages]);
  return (
    <div style={{padding:"10px 16px",borderTop:`1px solid ${C.bdr}`,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
      <span style={{fontSize:12,color:C.t3}}>Showing {from}–{to} of <strong style={{color:C.t2}}>{total}</strong> results</span>
      <div style={{display:"flex",gap:3,alignItems:"center"}}>
        <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} style={{padding:"4px 8px",fontSize:12,border:`1px solid ${C.bdr}`,borderRadius:5,backgroundColor:"#fff",color:page===1?C.tdis:C.t2,cursor:page===1?"not-allowed":"pointer",fontFamily:"Inter,sans-serif"}}>Prev</button>
        {Array.from({length:Math.min(pages,5)},(_,i)=>i+1).map(p=>(
          <button key={p} onClick={()=>setPage(p)} style={{width:28,height:28,borderRadius:5,border:`1px solid ${p===page?C.black:C.bdr}`,backgroundColor:p===page?C.black:"#fff",color:p===page?"#fff":C.t2,fontSize:12,fontWeight:p===page?600:400,cursor:"pointer",fontFamily:"Inter,sans-serif"}}>{p}</button>
        ))}
        <button onClick={()=>setPage(p=>Math.min(pages,p+1))} disabled={page===pages} style={{padding:"4px 8px",fontSize:12,border:`1px solid ${C.bdr}`,borderRadius:5,backgroundColor:"#fff",color:page===pages?C.tdis:C.t2,cursor:page===pages?"not-allowed":"pointer",fontFamily:"Inter,sans-serif"}}>Next</button>
      </div>
    </div>
  );
}

// ─── MAIN TABLE ──────────────────────────────────────────────────────────────
function TxnTable({ variant="default", loading=false }) {
  const [sortCol,setSortCol]=useState("date");
  const [sortDir,setSortDir]=useState("desc");
  const [selected,setSelected]=useState([]);
  const [search,setSearch]=useState("");
  const [searchCol,setSearchCol]=useState("merchant");
  const [filters,setFilters]=useState({status:[],method:[],date:null});
  const [hov,setHov]=useState(null);
  const [expanded,setExpanded]=useState(null);

  const handleSort=useCallback(col=>{
    if(sortCol===col) setSortDir(d=>d==="asc"?"desc":"asc");
    else{ setSortCol(col);setSortDir("asc"); }
  },[sortCol]);

  // Reset search text when column changes
  const handleSearchCol=col=>{ setSearchCol(col); setSearch(""); };

  const filtered=RAW_ROWS.filter(r=>{
    const q=search.toLowerCase();
    if(q){ const val=(r[searchCol]||"").toString().toLowerCase(); if(!val.includes(q)) return false; }
    if(filters.status.length&&!filters.status.includes(r.statusL)) return false;
    if(filters.method.length&&!filters.method.includes(r.method)) return false;
    return true;
  });

  const sorted=[...filtered].sort((a,b)=>{
    let av=a[sortCol]||"",bv=b[sortCol]||"";
    if(sortCol==="amountRaw"){av=a.amountRaw;bv=b.amountRaw;}
    if(av<bv) return sortDir==="asc"?-1:1;
    if(av>bv) return sortDir==="asc"?1:-1;
    return 0;
  });

  const allSel=sorted.length>0&&sorted.every(r=>selected.includes(r.id));
  const someSel=sorted.some(r=>selected.includes(r.id))&&!allSel;
  const toggleRow=id=>setSelected(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id]);
  const toggleAll=()=>setSelected(allSel?[]:sorted.map(r=>r.id));

  if(loading) return (
    <div style={{backgroundColor:"#fff",border:`1px solid ${C.bdr}`,borderRadius:8,overflow:"hidden"}}>
      <div style={{padding:"10px 16px",borderBottom:`1px solid ${C.bdr}`,display:"flex",gap:10,alignItems:"center"}}>
        <div style={{height:30,width:280,borderRadius:6,...shimmer}}/><div style={{height:28,width:80,borderRadius:6,...shimmer,marginLeft:"auto"}}/>
      </div>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr style={{backgroundColor:C.bgS,borderBottom:`1px solid ${C.bdr}`}}>{[40,150,160,110,130,100,150,50].map((w,i)=><th key={i} style={{padding:"10px 14px"}}><div style={{height:10,width:w,borderRadius:4,...shimmer}}/></th>)}</tr></thead>
        <tbody>{[0,1,2,3,4].map(i=><tr key={i} style={{borderBottom:`1px solid ${C.bdr}`}}>{[20,130,150,100,120,80,140,30].map((w,j)=><td key={j} style={{padding:"13px 14px"}}><div style={{height:12,width:w,borderRadius:4,...shimmer}}/></td>)}</tr>)}</tbody>
      </table>
      <div style={{padding:"10px 16px",borderTop:`1px solid ${C.bdr}`,display:"flex",justifyContent:"space-between"}}><div style={{height:14,width:160,borderRadius:4,...shimmer}}/><div style={{height:28,width:180,borderRadius:5,...shimmer}}/></div>
    </div>
  );

  return (
    <div style={{backgroundColor:"#fff",border:`1px solid ${C.bdr}`,borderRadius:8,overflow:"hidden"}}>
      <Toolbar
        filters={filters}
        onFilters={setFilters}
        search={search}
        onSearch={setSearch}
        searchCol={searchCol}
        onSearchCol={handleSearchCol}
        selectedCount={selected.length}
        onBulkRefund={()=>alert(`Refunding ${selected.length} transaction(s)`)}
        onBulkExport={()=>alert(`Exporting ${selected.length} transaction(s)`)}
        onBulkCancel={()=>setSelected([])}
      />

      {sorted.length===0 ? (
        <div style={{padding:"48px 24px",textAlign:"center"}}>
          <div style={{fontSize:32,marginBottom:12}}>🔍</div>
          <div style={{fontSize:14,fontWeight:600,color:C.t1,marginBottom:6}}>No results found</div>
          <div style={{fontSize:13,color:C.t3,marginBottom:16}}>Try adjusting your search or filters</div>
          <button onClick={()=>{setSearch("");setFilters({status:[],method:[],date:null});}} style={{padding:"6px 16px",fontSize:12,fontWeight:500,border:`1px solid ${C.bdr}`,borderRadius:6,backgroundColor:"#fff",color:C.t2,cursor:"pointer",fontFamily:"Inter,sans-serif"}}>Clear all filters</button>
        </div>
      ) : (
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
            <thead>
              <tr>
                <th style={{padding:"10px 14px",borderBottom:`1px solid ${C.bdr}`,backgroundColor:C.bgS,width:40}}>
                  <div onClick={toggleAll} style={{width:14,height:14,borderRadius:3,border:`1.5px solid ${allSel||someSel?C.black:C.bdrS}`,backgroundColor:allSel?C.black:someSel?"#fff":"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
                    {allSel&&<svg width={9} height={9} viewBox="0 0 10 10" fill="none"><path d="M1.5 5l3 3 4-4.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    {someSel&&<div style={{width:7,height:1.5,backgroundColor:C.black,borderRadius:1}}/>}
                  </div>
                </th>
                <SortTh label="Transaction ID" col="id"        sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                <SortTh label="Merchant"       col="merchant"  sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                <SortTh label="Method"         col="method"    sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                <SortTh label="Amount"         col="amountRaw" sortCol={sortCol} sortDir={sortDir} onSort={handleSort} align="right"/>
                <SortTh label="Status"         col="statusL"   sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                <SortTh label="Date"           col="date"      sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                <th style={{padding:"10px 14px",borderBottom:`1px solid ${C.bdr}`,backgroundColor:C.bgS,width:40}}/>
              </tr>
            </thead>
            <tbody>
              {sorted.map((row,i)=>{
                const isSel=selected.includes(row.id), isHov=hov===row.id, isExp=expanded===row.id;
                const rowBg=isSel?C.bgM:variant==="striped"&&i%2===1?C.bgS:"#fff";
                return [
                  <tr key={row.id} onMouseEnter={()=>setHov(row.id)} onMouseLeave={()=>setHov(null)}
                    style={{borderBottom:`1px solid ${C.bdr}`,backgroundColor:isHov&&!isSel?C.bgS:rowBg,transition:"background 60ms",height:48}}>
                    <td style={{padding:"0 14px",width:40}}>
                      <div onClick={()=>toggleRow(row.id)} style={{width:14,height:14,borderRadius:3,border:`1.5px solid ${isSel?C.black:C.bdrS}`,backgroundColor:isSel?C.black:"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0}}>
                        {isSel&&<svg width={9} height={9} viewBox="0 0 10 10" fill="none"><path d="M1.5 5l3 3 4-4.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                      </div>
                    </td>
                    <td style={{padding:"0 14px"}}>
                      <div style={{display:"flex",alignItems:"center",gap:6}}>
                        <span onClick={()=>setExpanded(isExp?null:row.id)} style={{display:"flex",color:C.t4,cursor:"pointer",transition:"transform 150ms",transform:isExp?"rotate(90deg)":"none"}}>{Ic.chevR}</span>
                        <code style={{fontSize:11,fontFamily:"JetBrains Mono,monospace",color:C.t1}}>{row.id}</code>
                        <span style={{color:C.t4,display:"flex",opacity:isHov?1:0,transition:"opacity 100ms",cursor:"pointer"}}>{Ic.copy}</span>
                      </div>
                    </td>
                    <td style={{padding:"0 14px",color:C.t1,fontWeight:500,maxWidth:180,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{row.merchant}</td>
                    <td style={{padding:"0 14px",color:C.t2}}>{row.method}</td>
                    <td style={{padding:"0 14px",textAlign:"right",fontWeight:600,color:C.t1,letterSpacing:"-.2px"}}>{row.amount}</td>
                    <td style={{padding:"0 14px"}}><Badge v={row.status} label={row.statusL} dot/></td>
                    <td style={{padding:"0 14px",color:C.t3,fontSize:12}}>{row.date}</td>
                    <td style={{padding:"0 10px"}}>
                      <button style={{color:C.t3,background:"none",border:"none",cursor:"pointer",padding:4,display:"flex",borderRadius:4,opacity:isHov?1:0,transition:"opacity 100ms"}}>{Ic.more}</button>
                    </td>
                  </tr>,
                  isExp&&(
                    <tr key={row.id+"-exp"} style={{borderBottom:`1px solid ${C.bdr}`,backgroundColor:"#FAFAFA"}}>
                      <td colSpan={8} style={{padding:"12px 14px 12px 52px"}}>
                        <div style={{display:"flex",gap:28,fontSize:12,flexWrap:"wrap",alignItems:"center"}}>
                          {[["Fee",`Rp ${(row.amountRaw*0.007).toLocaleString("id-ID")}`],["Net",`Rp ${(row.amountRaw*0.993).toLocaleString("id-ID")}`],["MDR","0.7%"],["Reference",`REF-BCA-${row.id.slice(-6)}`],["Settlement","T+1 business day"]].map(([k,v])=>(
                            <div key={k}><div style={{color:C.t4,marginBottom:2,fontSize:11}}>{k}</div><div style={{fontWeight:600,color:C.t1,fontFamily:k==="Reference"?"JetBrains Mono,monospace":"Inter,sans-serif",fontSize:k==="Reference"?11:13}}>{v}</div></div>
                          ))}
                          <button style={{marginLeft:"auto",padding:"5px 12px",fontSize:12,fontWeight:500,border:`1px solid ${C.bdr}`,borderRadius:6,backgroundColor:"#fff",color:C.t2,cursor:"pointer",fontFamily:"Inter,sans-serif"}}>View full detail →</button>
                        </div>
                      </td>
                    </tr>
                  )
                ];
              })}
            </tbody>
          </table>
        </div>
      )}
      <Pagination total={sorted.length} perPage={5}/>
    </div>
  );
}

// ─── STATES TAB ──────────────────────────────────────────────────────────────
const STATE_CONFIGS = [
  {
    key:"idle",
    label:"Idle",
    badge:"Default",
    badgeColor:C.t2,
    trigger:"No interaction yet",
    desc:"Column search + all filter buttons in ghost style. No chips row. Export always visible.",
    chips:"No",
    preset:{ search:"", searchCol:"merchant", filters:{status:[],method:[],date:null}, selectedRows:[] },
  },
  {
    key:"search",
    label:"Search active",
    badge:"Typing",
    badgeColor:C.info,
    trigger:"Text typed in search field",
    desc:"Input border turns #09090D with focus ring. Clear (×) appears. Results filter live by selected column.",
    chips:"No",
    preset:{ search:"PT", searchCol:"merchant", filters:{status:[],method:[],date:null}, selectedRows:[] },
  },
  {
    key:"filter",
    label:"Filter active",
    badge:"Filter on",
    badgeColor:C.warn,
    trigger:"Status or Method dropdown used",
    desc:"Filter button fills black with count badge. Chips row appears below toolbar with dismissible chips.",
    chips:"Yes",
    preset:{ search:"", searchCol:"merchant", filters:{status:["Settled","Pending"],method:[],date:null}, selectedRows:[] },
  },
  {
    key:"date",
    label:"Date active",
    badge:"Date on",
    badgeColor:C.accent,
    trigger:"Date range picker applied",
    desc:"Date button fills black. Chip shows preset label or custom range. Calendar selection uses brand red.",
    chips:"Yes",
    preset:{ search:"", searchCol:"merchant", filters:{status:[],method:[],date:{start:new Date(2024,11,1),end:new Date(2024,11,7),preset:"7d"}}, selectedRows:[] },
  },
  {
    key:"bulk",
    label:"Bulk active",
    badge:"Rows selected",
    badgeColor:C.suc,
    trigger:"1 or more row checkboxes checked",
    desc:"Filter bar is replaced by selection count + Refund / Export / Void action buttons. Chips hidden.",
    chips:"No — hidden",
    preset:{ search:"", searchCol:"merchant", filters:{status:[],method:[],date:null}, selectedRows:["TXN-20241202-001","TXN-20241202-002","TXN-20241202-004"] },
  },
  {
    key:"empty",
    label:"Empty results",
    badge:"0 results",
    badgeColor:C.err,
    trigger:"Active filters match 0 rows",
    desc:"Table body replaced by empty state illustration with Clear all filters CTA. Chips remain visible.",
    chips:"Yes",
    preset:{ search:"ZZZNOTFOUND", searchCol:"merchant", filters:{status:[],method:[],date:null}, selectedRows:[] },
  },
  {
    key:"loading",
    label:"Loading",
    badge:"Skeleton",
    badgeColor:C.t3,
    trigger:"Data fetch in progress",
    desc:"Shimmer skeleton fills toolbar, header, rows, and footer. Layout chrome preserved for stability.",
    chips:"—",
    preset:null,
  },
];

function StateDemo({ stateKey, initSearch, initSearchCol, initFilters, initSelected }) {
  const [sortCol,setSortCol]   = useState("date");
  const [sortDir,setSortDir]   = useState("desc");
  const [selected,setSelected] = useState(initSelected||[]);
  const [search,setSearch]     = useState(initSearch||"");
  const [searchCol,setSearchCol] = useState(initSearchCol||"merchant");
  const [filters,setFilters]   = useState(initFilters||{status:[],method:[],date:null});
  const [hov,setHov]           = useState(null);
  const [expanded,setExpanded] = useState(null);

  const handleSort=useCallback(col=>{
    if(sortCol===col) setSortDir(d=>d==="asc"?"desc":"asc");
    else{ setSortCol(col);setSortDir("asc"); }
  },[sortCol]);

  const handleSearchCol=col=>{ setSearchCol(col); setSearch(""); };

  const filtered=RAW_ROWS.filter(r=>{
    const q=search.toLowerCase();
    if(q){ const val=(r[searchCol]||"").toString().toLowerCase(); if(!val.includes(q)) return false; }
    if(filters.status.length&&!filters.status.includes(r.statusL)) return false;
    if(filters.method.length&&!filters.method.includes(r.method)) return false;
    return true;
  });

  const sorted=[...filtered].sort((a,b)=>{
    let av=a[sortCol]||"",bv=b[sortCol]||"";
    if(sortCol==="amountRaw"){av=a.amountRaw;bv=b.amountRaw;}
    if(av<bv) return sortDir==="asc"?-1:1;
    if(av>bv) return sortDir==="asc"?1:-1;
    return 0;
  });

  const allSel=sorted.length>0&&sorted.every(r=>selected.includes(r.id));
  const someSel=sorted.some(r=>selected.includes(r.id))&&!allSel;
  const toggleRow=id=>setSelected(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id]);
  const toggleAll=()=>setSelected(allSel?[]:sorted.map(r=>r.id));

  return (
    <div style={{backgroundColor:"#fff",border:`1px solid ${C.bdr}`,borderRadius:8,overflow:"hidden"}}>
      <Toolbar
        filters={filters} onFilters={setFilters}
        search={search} onSearch={setSearch}
        searchCol={searchCol} onSearchCol={handleSearchCol}
        selectedCount={selected.length}
        onBulkRefund={()=>{}} onBulkExport={()=>{}}
        onBulkCancel={()=>setSelected([])}
      />
      {sorted.length===0 ? (
        <div style={{padding:"40px 24px",textAlign:"center"}}>
          <div style={{fontSize:28,marginBottom:10}}>🔍</div>
          <div style={{fontSize:14,fontWeight:600,color:C.t1,marginBottom:4}}>No results found</div>
          <div style={{fontSize:12,color:C.t3,marginBottom:14}}>Try adjusting your search or filters</div>
          <button onClick={()=>{setSearch("");setFilters({status:[],method:[],date:null});}} style={{padding:"5px 14px",fontSize:12,fontWeight:500,border:`1px solid ${C.bdr}`,borderRadius:6,backgroundColor:"#fff",color:C.t2,cursor:"pointer",fontFamily:"Inter,sans-serif"}}>Clear all filters</button>
        </div>
      ) : (
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
            <thead>
              <tr>
                <th style={{padding:"9px 14px",borderBottom:`1px solid ${C.bdr}`,backgroundColor:C.bgS,width:40}}>
                  <div onClick={toggleAll} style={{width:14,height:14,borderRadius:3,border:`1.5px solid ${allSel||someSel?C.black:C.bdrS}`,backgroundColor:allSel?C.black:someSel?"#fff":"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                    {allSel&&<svg width={9} height={9} viewBox="0 0 10 10" fill="none"><path d="M1.5 5l3 3 4-4.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                    {someSel&&<div style={{width:7,height:1.5,backgroundColor:C.black,borderRadius:1}}/>}
                  </div>
                </th>
                <SortTh label="Transaction ID" col="id"        sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                <SortTh label="Merchant"       col="merchant"  sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                <SortTh label="Method"         col="method"    sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                <SortTh label="Amount"         col="amountRaw" sortCol={sortCol} sortDir={sortDir} onSort={handleSort} align="right"/>
                <SortTh label="Status"         col="statusL"   sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                <SortTh label="Date"           col="date"      sortCol={sortCol} sortDir={sortDir} onSort={handleSort}/>
                <th style={{padding:"9px 14px",borderBottom:`1px solid ${C.bdr}`,backgroundColor:C.bgS,width:40}}/>
              </tr>
            </thead>
            <tbody>
              {sorted.map((row,i)=>{
                const isSel=selected.includes(row.id),isHov=hov===row.id,isExp=expanded===row.id;
                const rowBg=isSel?C.bgM:"#fff";
                return [
                  <tr key={row.id} onMouseEnter={()=>setHov(row.id)} onMouseLeave={()=>setHov(null)}
                    style={{borderBottom:`1px solid ${C.bdr}`,backgroundColor:isHov&&!isSel?C.bgS:rowBg,transition:"background 60ms",height:44}}>
                    <td style={{padding:"0 14px"}}>
                      <div onClick={()=>toggleRow(row.id)} style={{width:14,height:14,borderRadius:3,border:`1.5px solid ${isSel?C.black:C.bdrS}`,backgroundColor:isSel?C.black:"transparent",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"}}>
                        {isSel&&<svg width={9} height={9} viewBox="0 0 10 10" fill="none"><path d="M1.5 5l3 3 4-4.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                      </div>
                    </td>
                    <td style={{padding:"0 14px"}}>
                      <div style={{display:"flex",alignItems:"center",gap:6}}>
                        <span onClick={()=>setExpanded(isExp?null:row.id)} style={{display:"flex",color:C.t4,cursor:"pointer",transition:"transform 150ms",transform:isExp?"rotate(90deg)":"none"}}>{Ic.chevR}</span>
                        <code style={{fontSize:11,fontFamily:"JetBrains Mono,monospace",color:C.t1}}>{row.id}</code>
                      </div>
                    </td>
                    <td style={{padding:"0 14px",color:C.t1,fontWeight:500,maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{row.merchant}</td>
                    <td style={{padding:"0 14px",color:C.t2}}>{row.method}</td>
                    <td style={{padding:"0 14px",textAlign:"right",fontWeight:600,color:C.t1}}>{row.amount}</td>
                    <td style={{padding:"0 14px"}}><Badge v={row.status} label={row.statusL} dot/></td>
                    <td style={{padding:"0 14px",color:C.t3,fontSize:12}}>{row.date}</td>
                    <td style={{padding:"0 10px"}}>
                      <button style={{color:C.t3,background:"none",border:"none",cursor:"pointer",padding:4,display:"flex",borderRadius:4,opacity:isHov?1:0}}>{Ic.more}</button>
                    </td>
                  </tr>,
                  isExp&&(
                    <tr key={row.id+"-exp"} style={{borderBottom:`1px solid ${C.bdr}`,backgroundColor:"#FAFAFA"}}>
                      <td colSpan={8} style={{padding:"10px 14px 10px 48px"}}>
                        <div style={{display:"flex",gap:24,fontSize:12,flexWrap:"wrap"}}>
                          {[["Fee",`Rp ${(row.amountRaw*0.007).toLocaleString("id-ID")}`],["Net",`Rp ${(row.amountRaw*0.993).toLocaleString("id-ID")}`],["MDR","0.7%"],["Settlement","T+1"]].map(([k,v])=>(
                            <div key={k}><div style={{color:C.t4,marginBottom:2,fontSize:11}}>{k}</div><div style={{fontWeight:600,color:C.t1}}>{v}</div></div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )
                ];
              })}
            </tbody>
          </table>
        </div>
      )}
      {/* result count footer */}
      <div style={{padding:"8px 16px",borderTop:`1px solid ${C.bdr}`,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
        <span style={{fontSize:12,color:C.t3}}>Showing <strong style={{color:C.t2}}>{sorted.length}</strong> results</span>
      </div>
    </div>
  );
}

function StatesTab() {
  const [active, setActive] = useState("idle");
  const cfg = STATE_CONFIGS.find(s=>s.key===active);

  return (
    <div>
      <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>States</h2>
      <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginTop:0,marginBottom:20}}>
        Select a state to see a live interactive demo. All demos are fully functional — you can interact with the table to explore transitions between states.
      </p>

      {/* State selector pills */}
      <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:20}}>
        {STATE_CONFIGS.map(s=>(
          <button key={s.key} onClick={()=>setActive(s.key)}
            style={{display:"flex",alignItems:"center",gap:6,padding:"6px 12px",fontSize:12,fontWeight:active===s.key?600:400,border:`1.5px solid ${active===s.key?C.black:C.bdr}`,borderRadius:6,backgroundColor:active===s.key?C.black:"#fff",color:active===s.key?"#fff":C.t2,cursor:"pointer",fontFamily:"Inter,sans-serif",transition:"all 100ms"}}>
            <span style={{width:7,height:7,borderRadius:"50%",backgroundColor:active===s.key?"#fff":s.badgeColor,flexShrink:0}}/>
            {s.label}
          </button>
        ))}
      </div>

      {/* State info card */}
      <div style={{backgroundColor:"#fff",border:`1.5px solid ${C.bdr}`,borderRadius:8,padding:"14px 16px",marginBottom:16,display:"flex",gap:16,alignItems:"flex-start",flexWrap:"wrap"}}>
        <div style={{flex:"0 0 auto"}}>
          <span style={{fontSize:11,fontWeight:700,letterSpacing:.5,textTransform:"uppercase",color:C.t4}}>State</span>
          <div style={{fontSize:15,fontWeight:700,color:C.t1,marginTop:3}}>{cfg.label}</div>
        </div>
        <div style={{width:1,backgroundColor:C.bdr,alignSelf:"stretch",flexShrink:0}}/>
        <div style={{flex:1,minWidth:200}}>
          <span style={{fontSize:11,fontWeight:700,letterSpacing:.5,textTransform:"uppercase",color:C.t4}}>Trigger</span>
          <div style={{fontSize:13,color:C.t2,marginTop:3}}>{cfg.trigger}</div>
        </div>
        <div style={{width:1,backgroundColor:C.bdr,alignSelf:"stretch",flexShrink:0}}/>
        <div style={{flex:2,minWidth:240}}>
          <span style={{fontSize:11,fontWeight:700,letterSpacing:.5,textTransform:"uppercase",color:C.t4}}>Visual change</span>
          <div style={{fontSize:13,color:C.t2,marginTop:3,lineHeight:1.5}}>{cfg.desc}</div>
        </div>
        <div style={{width:1,backgroundColor:C.bdr,alignSelf:"stretch",flexShrink:0}}/>
        <div style={{flex:"0 0 auto"}}>
          <span style={{fontSize:11,fontWeight:700,letterSpacing:.5,textTransform:"uppercase",color:C.t4}}>Chips row</span>
          <div style={{marginTop:6}}>
            <span style={{fontSize:11,fontWeight:600,padding:"2px 8px",borderRadius:4,
              backgroundColor:cfg.chips==="Yes"?C.sucBg:cfg.chips==="—"?C.bgM:C.bgM,
              color:cfg.chips==="Yes"?C.suc:cfg.chips==="—"?C.t3:C.t2}}>
              {cfg.chips}
            </span>
          </div>
        </div>
      </div>

      {/* Live demo */}
      <div style={{marginBottom:8}}>
        <div style={{fontSize:11,fontWeight:600,color:C.t4,letterSpacing:.5,textTransform:"uppercase",marginBottom:8}}>Live demo — interact with the table below</div>
        {active==="loading" ? (
          // Loading skeleton
          <div style={{backgroundColor:"#fff",border:`1px solid ${C.bdr}`,borderRadius:8,overflow:"hidden"}}>
            <div style={{padding:"10px 16px",borderBottom:`1px solid ${C.bdr}`,display:"flex",gap:8,alignItems:"center"}}>
              <div style={{height:30,width:280,borderRadius:6,...shimmer}}/><div style={{height:28,width:80,borderRadius:6,...shimmer,marginLeft:"auto"}}/>
            </div>
            <table style={{width:"100%",borderCollapse:"collapse"}}>
              <thead><tr style={{backgroundColor:C.bgS,borderBottom:`1px solid ${C.bdr}`}}>
                {[40,150,160,110,130,100,150,40].map((w,i)=><th key={i} style={{padding:"10px 14px"}}><div style={{height:10,width:w,borderRadius:4,...shimmer}}/></th>)}
              </tr></thead>
              <tbody>{[0,1,2,3,4].map(i=>(
                <tr key={i} style={{borderBottom:`1px solid ${C.bdr}`}}>
                  {[20,130,150,100,120,80,140,30].map((w,j)=><td key={j} style={{padding:"13px 14px"}}><div style={{height:12,width:w,borderRadius:4,...shimmer}}/></td>)}
                </tr>
              ))}</tbody>
            </table>
            <div style={{padding:"10px 16px",borderTop:`1px solid ${C.bdr}`,display:"flex",justifyContent:"space-between"}}>
              <div style={{height:14,width:120,borderRadius:4,...shimmer}}/>
            </div>
          </div>
        ) : (
          <StateDemo
            key={active}
            stateKey={active}
            initSearch={cfg.preset.search}
            initSearchCol={cfg.preset.searchCol}
            initFilters={cfg.preset.filters}
            initSelected={cfg.preset.selectedRows}
          />
        )}
      </div>
      <p style={{fontSize:11,color:C.t4,marginTop:6,lineHeight:1.6}}>
        💡 This demo is pre-loaded into the selected state but remains fully interactive — search, filter, select rows, expand, and sort to explore all transitions.
      </p>
    </div>
  );
}
function Section({ title, sub, children, mb=24 }) {
  return (
    <div style={{marginBottom:mb}}>
      {title&&<h3 style={{fontSize:15,fontWeight:600,color:C.t1,marginBottom:sub?4:12,marginTop:0}}>{title}</h3>}
      {sub&&<p style={{fontSize:12,color:C.t3,marginTop:0,marginBottom:12,lineHeight:1.6}}>{sub}</p>}
      {children}
    </div>
  );
}
function Card({ children, p=20 }) {
  return <div style={{backgroundColor:"#fff",border:`1px solid ${C.bdr}`,borderRadius:8,padding:p,overflow:"hidden"}}>{children}</div>;
}
function TokenRow({ token, val, desc }) {
  return (
    <div style={{display:"flex",alignItems:"baseline",padding:"7px 0",borderBottom:`1px solid ${C.bgM}`}}>
      <code style={{fontSize:11,fontFamily:"JetBrains Mono,monospace",color:C.info,minWidth:280,flexShrink:0}}>{token}</code>
      <span style={{fontSize:12,fontWeight:600,color:C.t1,minWidth:160,flexShrink:0}}>{val}</span>
      <span style={{fontSize:12,color:C.t3}}>{desc}</span>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab,setTab]=useState("Overview");
  return (
    <div style={{fontFamily:"Inter,-apple-system,sans-serif",backgroundColor:C.bgS,minHeight:"100vh",color:C.t1}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        * { box-sizing: border-box; }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
      `}</style>

      {/* HEADER */}
      <div style={{backgroundColor:C.black,color:"#fff",padding:"20px 32px"}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:34,height:34,backgroundColor:C.accent,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,flexShrink:0}}>DK</div>
          <div>
            <div style={{fontWeight:700,fontSize:17,letterSpacing:"-.3px"}}>DOKU Design System</div>
            <div style={{fontSize:11,color:"#8E8E9A",marginTop:2}}>Table — Component Spec v0.3 · Column Search · Date Range · Bulk Actions</div>
          </div>
          <div style={{marginLeft:"auto",display:"flex",gap:6}}>
            {["P0","Component 7/~20"].map(l=>(
              <span key={l} style={{fontSize:11,fontWeight:600,padding:"3px 8px",borderRadius:4,backgroundColor:l==="P0"?C.accent:"#1E1E26",color:"#fff"}}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={{backgroundColor:"#fff",borderBottom:`1px solid ${C.bdr}`,padding:"0 32px",display:"flex",gap:2,overflowX:"auto"}}>
        {TABS.map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{padding:"11px 14px",fontSize:13,fontWeight:500,border:"none",background:"none",cursor:"pointer",color:tab===t?C.t1:C.t3,borderBottom:tab===t?`2px solid ${C.accent}`:"2px solid transparent",marginBottom:-1,whiteSpace:"nowrap"}}>{t}</button>
        ))}
      </div>

      <div style={{padding:"28px 32px",maxWidth:1160}}>

        {tab==="Overview"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Table</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginTop:0,marginBottom:24}}>
            Tables are the backbone of DOKU Dashboard — handling dense financial data with a fully-featured toolbar: column-scoped search, multi-select filters, full date range calendar picker, active filter chips, row expansion, and bulk actions.
          </p>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:12,marginBottom:28}}>
            {[
              {e:"🔍",t:"Column search",d:"Pick which column to search (TXN ID, Merchant, Method) then type to filter instantly."},
              {e:"📅",t:"Date range picker",d:"Dual-calendar with presets: Today, 7d, 4w, MTD, QTD, YTD, All time."},
              {e:"🏷",t:"Filter chips",d:"Every active filter shows as a chip below the toolbar. One-click removal."},
              {e:"⚡",t:"Bulk actions",d:"Selecting rows replaces the filter bar with Refund / Export / Void actions."},
            ].map(p=>(
              <div key={p.t} style={{backgroundColor:"#fff",border:`1px solid ${C.bdr}`,borderRadius:8,padding:16}}>
                <div style={{fontSize:20,marginBottom:8}}>{p.e}</div>
                <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{p.t}</div>
                <div style={{fontSize:12,color:C.t2,lineHeight:1.6}}>{p.d}</div>
              </div>
            ))}
          </div>
          <Section title="Full live demo">
            <p style={{fontSize:12,color:C.t3,marginTop:0,marginBottom:12,lineHeight:1.7}}>
              Try: <strong>Column search</strong> — click "Merchant ↓" to switch column, type "PT" · <strong>Date range</strong> → pick a preset or drag on dual calendar, then Apply · <strong>Status / Method</strong> filters · <strong>Select rows</strong> for bulk actions · <strong>Chevron</strong> to expand row · <strong>Column headers</strong> to sort
            </p>
            <TxnTable/>
          </Section>
        </div>}

        {tab==="Variants"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Variants</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginTop:0,marginBottom:24}}>All variants share the same toolbar. Only row styling differs.</p>
          <Section title="1 — Default" sub="Standard transaction table with full toolbar."><TxnTable/></Section>
          <Section title="2 — Striped" sub="Alternating row backgrounds for wide report tables."><TxnTable variant="striped"/></Section>
          <Section title="3 — Loading" sub="Skeleton shimmer. Toolbar and footer chrome preserved for stable layout."><TxnTable loading/></Section>
        </div>}

        {tab==="Anatomy"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Anatomy</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginTop:0,marginBottom:24}}>Five structural zones. Toolbar switches between Filter mode and Bulk Action mode.</p>
          <Section title="Toolbar zones" mb={20}>
            <div style={{backgroundColor:"#fff",border:`1px solid ${C.bdr}`,borderRadius:8,overflow:"hidden"}}>
              {[
                {color:"#FFFBF0",labelColor:C.warn,label:"Filter mode",items:["① Column search (picker + input)","② Date range picker","③ Status filter","④ Method filter","⑤ Export"]},
                {color:"#EFF6FF",labelColor:C.info,label:"Active chips row",items:["Date chip","Status chips","Method chips","Clear all →"]},
                {color:"#F0FDF4",labelColor:C.suc,label:"Table header",items:["☐ Select all","TXN ID ↕","Merchant ↕","Method ↕","Amount ↕","Status ↕","Date ↕","⋮"]},
                {color:"#FAFAFA",labelColor:C.t2,label:"Table rows",items:["☐ Select","ID + expand + copy","Merchant","Method","Amount","Badge","Date","⋮ hover"]},
                {color:"#FFF0EF",labelColor:C.accent,label:"Footer",items:["Showing X–Y of N results","← Prev","1 2 3…","Next →"]},
              ].map(z=>(
                <div key={z.label} style={{padding:"10px 16px",borderBottom:`1px solid ${C.bdr}`,backgroundColor:z.color,display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
                  <span style={{fontSize:11,fontWeight:700,color:z.labelColor,minWidth:120,flexShrink:0}}>{z.label}</span>
                  {z.items.map(s=><span key={s} style={{fontSize:11,padding:"2px 8px",border:`1px dashed ${z.labelColor}`,borderRadius:4,color:z.labelColor,opacity:.8}}>{s}</span>)}
                </div>
              ))}
            </div>
          </Section>
          <Section title="Column Search anatomy">
            <Card p={16}>
              {[
                ["Left side — column picker","Gray pill button (bgS) with column label + chevron. Click opens a small dropdown to switch search column."],
                ["Right side — text input","Search icon + input field + clear (×) button. Placeholder updates to match selected column."],
                ["Active border","Whole component border turns #09090D + focus ring when query is non-empty."],
                ["Column switch","Switching column clears the current query and refocuses the input automatically."],
                ["Filtering scope","Only searches the selected column field — not a global multi-field search."],
              ].map(([k,v])=>(
                <div key={k} style={{display:"flex",gap:12,padding:"8px 0",borderBottom:`1px solid ${C.bgM}`}}>
                  <span style={{fontSize:12,fontWeight:600,color:C.t1,minWidth:200,flexShrink:0}}>{k}</span>
                  <span style={{fontSize:12,color:C.t2,lineHeight:1.5}}>{v}</span>
                </div>
              ))}
            </Card>
          </Section>
        </div>}

        {tab==="States"&&<StatesTab/>}

        {tab==="Usage"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Usage Guidelines</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginTop:0,marginBottom:24}}>Rules for the toolbar, column search, date picker, and filter chips.</p>
          <Section title="Do / Don't">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
              <div style={{backgroundColor:C.sucBg,border:`1px solid ${C.sucBdr}`,borderRadius:8,padding:16}}>
                <div style={{fontSize:12,fontWeight:700,color:C.suc,letterSpacing:.5,textTransform:"uppercase",marginBottom:12}}>✓ Do</div>
                {[
                  ["Label the search column clearly","Users must know which column they're searching. The column picker label ('Merchant', 'TXN ID') makes it unambiguous."],
                  ["Reset query on column switch","Switching to a new column clears the old query — avoids confusing 'no results' from a mismatched query."],
                  ["Use the full calendar for custom ranges","When users need exact dates beyond presets, the dual-calendar avoids format errors."],
                  ["Count at the bottom, not the top","Result count in the pagination footer gives closure after filtering — 'Showing 3–5 of 7 results'."],
                  ["Hide chips in bulk mode","The chips row competes visually with bulk action buttons. Always hide it when bulk is active."],
                ].map(([r,e])=>(
                  <div key={r} style={{marginBottom:10}}>
                    <div style={{fontSize:12,fontWeight:500,color:C.suc,marginBottom:2}}>{r}</div>
                    <div style={{fontSize:11,color:C.t2,lineHeight:1.5}}>{e}</div>
                  </div>
                ))}
              </div>
              <div style={{backgroundColor:C.errBg,border:`1px solid ${C.errBdr}`,borderRadius:8,padding:16}}>
                <div style={{fontSize:12,fontWeight:700,color:C.err,letterSpacing:.5,textTransform:"uppercase",marginBottom:12}}>✗ Don't</div>
                {[
                  ["Don't search all columns at once","A global search that matches any column is harder to reason about. Column-scoped search is faster and more predictable."],
                  ["Don't use free-text date input","Manual date entry creates format errors. Always use the picker or presets."],
                  ["Don't require Apply for status/method filters","These filters are instant. Only the date range needs Apply because it's a multi-step interaction."],
                  ["Don't add more than 4 filter dropdowns","Beyond 4, move extras to a Filter Slide-Over Panel triggered by 'More filters'."],
                  ["Don't show title in the toolbar","Title belongs on the page, not the toolbar. The search + filters already tell the user what table they're in."],
                ].map(([r,e])=>(
                  <div key={r} style={{marginBottom:10}}>
                    <div style={{fontSize:12,fontWeight:500,color:C.err,marginBottom:2}}>{r}</div>
                    <div style={{fontSize:11,color:C.t2,lineHeight:1.5}}>{e}</div>
                  </div>
                ))}
              </div>
            </div>
          </Section>
        </div>}

        {tab==="Tokens"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Design Tokens</h2>
          <Section title="Toolbar tokens" mb={20}>
            <Card p={16}>
              <TokenRow token="table.toolbar.height"            val="52px"      desc="Toolbar min-height"/>
              <TokenRow token="table.toolbar.paddingX"          val="16px"      desc="Horizontal padding"/>
              <TokenRow token="table.toolbar.gap"               val="8px"       desc="Gap between elements"/>
              <TokenRow token="table.filter.btn.bg.active"      val="#09090D"   desc="Filter button — has active filters"/>
              <TokenRow token="table.filter.btn.bg.inactive"    val="#FFFFFF"   desc="Filter button — no active filters"/>
              <TokenRow token="table.filter.badge.bg"           val="rgba(255,255,255,0.25)" desc="Count badge on filled button"/>
              <TokenRow token="table.chips.row.bg"              val="#F7F7F8"   desc="Chips row background"/>
              <TokenRow token="table.chips.chip.radius"         val="4px"       desc="Chip corner radius"/>
              <TokenRow token="table.chips.clearAll.color"      val="#E1251B"   desc="Clear all accent color"/>
            </Card>
          </Section>
          <Section title="Column search tokens" mb={20}>
            <Card p={16}>
              <TokenRow token="search.wrapper.radius"           val="6px"       desc="Same as other form controls"/>
              <TokenRow token="search.wrapper.height"           val="30px"      desc="Control height (SM size)"/>
              <TokenRow token="search.picker.bg"                val="#F7F7F8"   desc="Column picker left side background"/>
              <TokenRow token="search.picker.border"            val="#E2E2E6"   desc="Divider between picker and input"/>
              <TokenRow token="search.wrapper.border.focus"     val="#09090D"   desc="Border when query is non-empty"/>
              <TokenRow token="search.wrapper.shadow.focus"     val="0 0 0 3px rgba(9,9,13,.06)" desc="Focus ring"/>
            </Card>
          </Section>
          <Section title="Date range picker tokens" mb={20}>
            <Card p={16}>
              <TokenRow token="datepicker.popup.radius"         val="10px"      desc="Popup corner radius"/>
              <TokenRow token="datepicker.popup.shadow"         val="0 8px 32px rgba(9,9,13,.12)" desc="Popup shadow"/>
              <TokenRow token="datepicker.preset.active.color"  val="#E1251B"   desc="Active preset text (brand red)"/>
              <TokenRow token="datepicker.preset.active.bg"     val="#FFF0EF"   desc="Active preset background"/>
              <TokenRow token="datepicker.day.selected.bg"      val="#09090D"   desc="Start/end day background"/>
              <TokenRow token="datepicker.day.inrange.bg"       val="#F0F0F2"   desc="In-range day background"/>
              <TokenRow token="datepicker.input.focus.border"   val="#1D4ED8"   desc="Active field border (info blue)"/>
            </Card>
          </Section>
        </div>}

        {tab==="Figma Guide"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Figma Guide</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginTop:0,marginBottom:24}}>How to build the Column Search and Date Picker in Figma.</p>
          {[
            {phase:"1 — Table/ColumnSearch component",steps:[
              "Create as a single component with variant property: state = idle / focused.",
              "Structure: HStack with overflow:hidden, border, radius 6px (same as inputs).",
              "Left child: Table/ColumnPicker — bgS background, bold label text, chevron icon. Fixed width ~90px.",
              "Divider: 1px vertical line, color #E2E2E6, height 100%.",
              "Right child: HStack — search icon (muted) + Text input (flex) + × icon (hidden when empty).",
              "focused variant: border #09090D, box-shadow 0 0 0 3px rgba(9,9,13,.06).",
              "Column picker dropdown: separate overlay component. Vertical list, 3 items, checkmark on active.",
            ]},
            {phase:"2 — Table/DateRangePicker component",steps:[
              "Build as overlay component: HStack — PresetSidebar (160px fixed) + CalendarArea.",
              "PresetSidebar: 7 preset rows. Each has 'selected' Boolean variant (text #E1251B, bg #FFF0EF).",
              "CalendarArea: Start/End inputs at top + dual MonthGrid + footer (Clear + Apply).",
              "MonthGrid: 7-col grid. Day cell variants: default, today, inRange, rangeStart, rangeEnd, hover.",
              "Apply button: primary style (#09090D bg). Clear button: secondary style.",
              "Trigger button in toolbar: same ghost→filled pattern as Status/Method filters.",
            ]},
            {phase:"3 — Toolbar updates vs v0.2",steps:[
              "Replace old plain search input with Table/ColumnSearch component.",
              "Remove title text from toolbar — it no longer lives there.",
              "Result count now lives only in Pagination footer: 'Showing X–Y of N results'.",
              "Active chips: date chip label now reflects preset name or custom range 'Jan 21 – Feb 27'.",
            ]},
          ].map(({phase,steps})=>(
            <Section key={phase} title={phase}>
              <Card p={16}>
                {steps.map((s,i)=>(
                  <div key={i} style={{display:"flex",gap:10,padding:"7px 0",borderBottom:`1px solid ${C.bgM}`}}>
                    <span style={{fontSize:11,fontWeight:700,color:C.t4,minWidth:20,flexShrink:0}}>{i+1}.</span>
                    <span style={{fontSize:12,color:C.t2,lineHeight:1.6}}>{s}</span>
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
