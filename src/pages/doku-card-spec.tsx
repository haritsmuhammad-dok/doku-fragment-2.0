import { useState } from "react";

const TABS = ["Overview","Anatomy","Variants","States","Usage","Tokens","Figma Guide"];

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const C = {
  black:"#09090D", near:"#1E1E26", dark:"#363640",
  t1:"#09090D", t2:"#52525E", t3:"#8E8E9A", t4:"#ABABB5", tdis:"#C8C8CF",
  bg:"#FFFFFF", bgSubtle:"#F7F7F8", bgMuted:"#F0F0F2",
  border:"#E2E2E6", borderStrong:"#C8C8CF",
  accent:"#E1251B", accentBg:"#FFF0F0", accentBorder:"#F76B68",
  success:"#005535", successBg:"#F0FBF6", successBorder:"#4AB98A", successDot:"#008856",
  warning:"#734A00", warningBg:"#FFFBF0", warningBorder:"#FFD24A", warningDot:"#F5A800",
  danger:"#A0170F", dangerBg:"#FFF0F0", dangerBorder:"#F76B68", dangerDot:"#B91C1C",
  info:"#07469E", infoBg:"#F0F6FF", infoBorder:"#6AABFD", infoDot:"#1A78F0",
  sh: {
    xs:"0 1px 2px rgba(9,9,13,0.05)",
    sm:"0 1px 3px rgba(9,9,13,0.08), 0 1px 2px rgba(9,9,13,0.06)",
    md:"0 4px 6px rgba(9,9,13,0.07), 0 2px 4px rgba(9,9,13,0.06)",
    lg:"0 10px 15px rgba(9,9,13,0.08), 0 4px 6px rgba(9,9,13,0.05)",
  }
};

// ─── MINI ICONS ───────────────────────────────────────────────────────────────
const icons = {
  trend:   <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><path d="M2 12l4-4 3 3 5-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 5h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  trendDn: <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><path d="M2 4l4 4 3-3 5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 11h4v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  txn:     <svg width={16} height={16} viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M2 7h12M5 10h2M9 10h2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
  alert:   <svg width={16} height={16} viewBox="0 0 16 16" fill="none"><path d="M8 2L15 14H1L8 2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/><path d="M8 6v4M8 11.5h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  check:   <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><path d="M3 8l4 4 6-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  chevR:   <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  more:    <svg width={16} height={16} viewBox="0 0 16 16" fill="none"><circle cx="4" cy="8" r="1.2" fill="currentColor"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/><circle cx="12" cy="8" r="1.2" fill="currentColor"/></svg>,
  copy:    <svg width={14} height={14} viewBox="0 0 16 16" fill="none"><rect x="5" y="5" width="8" height="9" rx="1.2" stroke="currentColor" strokeWidth="1.4"/><path d="M11 5V4a1 1 0 00-1-1H4a1 1 0 00-1 1v8a1 1 0 001 1h1" stroke="currentColor" strokeWidth="1.4"/></svg>,
  ext:     <svg width={13} height={13} viewBox="0 0 16 16" fill="none"><path d="M7 3H3a1 1 0 00-1 1v9a1 1 0 001 1h9a1 1 0 001-1V9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><path d="M10 2h4v4M14 2l-7 7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  wallet:  <svg width={16} height={16} viewBox="0 0 16 16" fill="none"><rect x="1" y="4" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M1 7h14" stroke="currentColor" strokeWidth="1.3"/><circle cx="11.5" cy="11" r="1" fill="currentColor"/><path d="M4 2l8 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  api:     <svg width={16} height={16} viewBox="0 0 16 16" fill="none"><polyline points="5,4 2,8 5,12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><polyline points="11,4 14,8 11,12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 3l-2 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  users:   <svg width={16} height={16} viewBox="0 0 16 16" fill="none"><circle cx="6" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.4"/><path d="M1 14c0-2.8 2.2-5 5-5s5 2.2 5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><path d="M11 7a2 2 0 100-4M15 14c0-2-1.3-3.7-3-4.4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
};

// ─── PRIMITIVES ───────────────────────────────────────────────────────────────
function Badge({ v="neutral", label, dot }) {
  const p = v==="success"?{bg:C.successBg,t:C.success,b:C.successBorder,d:C.successDot}
           :v==="warning"?{bg:C.warningBg,t:C.warning,b:C.warningBorder,d:C.warningDot}
           :v==="danger" ?{bg:C.dangerBg, t:C.danger, b:C.dangerBorder, d:C.dangerDot}
           :v==="info"   ?{bg:C.infoBg,   t:C.info,   b:C.infoBorder,   d:C.infoDot}
           :{bg:C.bgSubtle,t:C.t2,b:C.border,d:C.t3};
  return <span style={{display:"inline-flex",alignItems:"center",gap:4,padding:"2px 7px",borderRadius:9999,backgroundColor:p.bg,border:`1px solid ${p.b}`,fontSize:11,fontWeight:600,color:p.t,fontFamily:"Inter,sans-serif",lineHeight:"16px",whiteSpace:"nowrap"}}>
    {dot&&<span style={{width:6,height:6,borderRadius:"50%",backgroundColor:p.d,flexShrink:0}}/>}
    {label}
  </span>;
}

function Btn({ label, variant="primary", size="sm", icon }) {
  const [hov, setHov] = useState(false);
  const s = size==="sm"?{px:12,py:6,fs:12,r:6}:{px:16,py:8,fs:13,r:6};
  const bg = variant==="primary"?(hov?C.near:C.black):variant==="ghost"?(hov?C.bgMuted:"transparent"):hov?C.bgMuted:C.bgSubtle;
  const col = variant==="primary"?"#fff":C.t1;
  const bdr = variant==="ghost"?"none":`1px solid ${C.border}`;
  return <button onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{display:"inline-flex",alignItems:"center",gap:5,padding:`${s.py}px ${s.px}px`,backgroundColor:bg,color:col,border:bdr,borderRadius:s.r,fontSize:s.fs,fontWeight:500,cursor:"pointer",fontFamily:"Inter,sans-serif",transition:"background 100ms"}}>
    {icon&&<span style={{display:"flex"}}>{icon}</span>}
    {label}
  </button>;
}

function Divider() { return <div style={{height:1,backgroundColor:C.border,margin:"0 -24px"}}/>; }

function Section({ title, sub, children, mb=24 }) {
  return <div style={{marginBottom:mb}}>
    <h3 style={{fontSize:15,fontWeight:700,color:C.t1,marginBottom:sub?4:12,marginTop:0}}>{title}</h3>
    {sub&&<p style={{fontSize:13,color:C.t2,marginTop:0,marginBottom:12,lineHeight:1.6}}>{sub}</p>}
    {children}
  </div>;
}

function TokenRow({ token, val, desc }) {
  return <div style={{display:"flex",alignItems:"center",gap:12,padding:"7px 0",borderBottom:`1px solid ${C.bgSubtle}`}}>
    <code style={{fontSize:12,fontFamily:"JetBrains Mono,monospace",color:C.t1,minWidth:280,flexShrink:0}}>{token}</code>
    <code style={{fontSize:12,fontFamily:"JetBrains Mono,monospace",color:C.accent,minWidth:80}}>{val}</code>
    <span style={{fontSize:12,color:C.t2}}>{desc}</span>
  </div>;
}

// ─── CARD COMPONENTS ─────────────────────────────────────────────────────────

// Base card shell
function CardShell({ children, variant="default", state="default", selected, onClick, style={} }) {
  const [hov, setHov] = useState(false);
  const isInteractive = variant==="action" || onClick;
  const isSelected = state==="selected" || selected;
  const bg = variant==="sunken"?C.bgSubtle:variant==="inverse"?C.black:"#fff";
  const bdr = isSelected?`2px solid ${C.black}`:variant==="borderless"?"none":`1px solid ${isInteractive&&hov?C.borderStrong:C.border}`;
  const sh = variant==="flat"?"none":isInteractive&&hov?C.sh.md:C.sh.sm;
  const tr = isInteractive?"translateY(-1px)":"none";
  return <div
    onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} onClick={onClick}
    style={{backgroundColor:bg,border:bdr,borderRadius:8,boxShadow:sh,transition:"all 140ms",transform:hov&&isInteractive?tr:"none",cursor:isInteractive?"pointer":"default",position:"relative",overflow:"hidden",...style}}>
    {isSelected&&<div style={{position:"absolute",top:0,left:0,right:0,height:2,backgroundColor:C.black}}/>}
    {children}
  </div>;
}

// ─ Default Card
function DefaultCard({ title="Card Title", subtitle="Supporting metadata or description text goes here", badge, action }) {
  return <CardShell>
    <div style={{padding:24}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
        <div>
          {badge&&<div style={{marginBottom:8}}><Badge v={badge.v} label={badge.l} dot/></div>}
          <div style={{fontSize:15,fontWeight:600,color:C.t1,lineHeight:"22px"}}>{title}</div>
          {subtitle&&<div style={{fontSize:13,color:C.t2,marginTop:4,lineHeight:1.6}}>{subtitle}</div>}
        </div>
        {action&&<button style={{color:C.t3,background:"none",border:"none",cursor:"pointer",padding:2,display:"flex"}}>{icons.more}</button>}
      </div>
    </div>
  </CardShell>;
}

// ─ Stat / KPI Card
function StatCard({ label="Total Volume", value="Rp 4,820,500", delta="+12.4%", deltaDir="up", period="vs last 30 days", icon, accent=false }) {
  const isPos = deltaDir==="up";
  const deltaCol = isPos ? C.success : C.danger;
  const deltaBg  = isPos ? C.successBg : C.dangerBg;
  return <CardShell>
    <div style={{padding:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
        <span style={{fontSize:12,fontWeight:500,color:C.t3,letterSpacing:.1}}>{label}</span>
        {icon&&<span style={{width:32,height:32,borderRadius:8,backgroundColor:accent?C.accentBg:C.bgSubtle,display:"flex",alignItems:"center",justifyContent:"center",color:accent?C.accent:C.t3,flexShrink:0}}>{icon}</span>}
      </div>
      <div style={{fontSize:24,fontWeight:700,color:C.t1,letterSpacing:"-0.5px",marginBottom:10,fontFamily:"Inter,sans-serif"}}>{value}</div>
      <div style={{display:"flex",alignItems:"center",gap:6}}>
        <span style={{display:"inline-flex",alignItems:"center",gap:3,padding:"2px 7px",borderRadius:9999,backgroundColor:deltaBg,fontSize:11,fontWeight:600,color:deltaCol}}>
          <span style={{display:"flex",color:deltaCol}}>{isPos?icons.trend:icons.trendDn}</span>
          {delta}
        </span>
        <span style={{fontSize:11,color:C.t4}}>{period}</span>
      </div>
    </div>
  </CardShell>;
}

// ─ Action Card
function ActionCard({ icon, title, description, cta="Get Started" }) {
  return <CardShell variant="action">
    <div style={{padding:20}}>
      <div style={{width:36,height:36,borderRadius:8,backgroundColor:C.bgSubtle,display:"flex",alignItems:"center",justifyContent:"center",color:C.t2,marginBottom:14}}>{icon}</div>
      <div style={{fontSize:14,fontWeight:600,color:C.t1,marginBottom:6}}>{title}</div>
      <div style={{fontSize:12,color:C.t2,lineHeight:1.6,marginBottom:16}}>{description}</div>
      <div style={{display:"flex",alignItems:"center",gap:4,fontSize:13,fontWeight:500,color:C.t1}}>
        {cta} <span style={{display:"flex",color:C.t3}}>{icons.chevR}</span>
      </div>
    </div>
  </CardShell>;
}

// ─ Summary / Detail Card with header + body + footer
function SummaryCard() {
  return <CardShell>
    {/* Header */}
    <div style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div style={{display:"flex",alignItems:"center",gap:8}}>
        <span style={{fontSize:13,fontWeight:600,color:C.t1}}>TXN-20241201-0042</span>
        <Badge v="success" label="Settled" dot/>
      </div>
      <div style={{display:"flex",gap:6}}>
        <button style={{color:C.t3,background:"none",border:"none",cursor:"pointer",padding:2,display:"flex"}}>{icons.copy}</button>
        <button style={{color:C.t3,background:"none",border:"none",cursor:"pointer",padding:2,display:"flex"}}>{icons.ext}</button>
      </div>
    </div>
    {/* Body */}
    <div style={{padding:"16px 20px"}}>
      {[
        ["Amount","Rp 2,500,000"],
        ["Merchant","PT Maju Bersama"],
        ["Method","QRIS"],
        ["Settled","2 Dec 2024, 14:32 WIB"],
      ].map(([k,v])=>(
        <div key={k} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:`1px solid ${C.bgSubtle}`}}>
          <span style={{fontSize:12,color:C.t3}}>{k}</span>
          <span style={{fontSize:13,fontWeight:500,color:C.t1}}>{v}</span>
        </div>
      ))}
    </div>
    {/* Footer */}
    <div style={{padding:"12px 20px",borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"flex-end",gap:8}}>
      <Btn label="Refund" variant="secondary"/>
      <Btn label="View Details" variant="primary"/>
    </div>
  </CardShell>;
}

// ─ Alert / Notice Card
function AlertCard({ type="warning", title, body }) {
  const p = type==="warning"?{bg:C.warningBg,border:C.warningBorder,icon:C.warningDot,t:C.warning}
           :type==="danger" ?{bg:C.dangerBg, border:C.dangerBorder, icon:C.dangerDot,  t:C.danger}
           :type==="success"?{bg:C.successBg,border:C.successBorder,icon:C.successDot, t:C.success}
           :{bg:C.infoBg,   border:C.infoBorder,  icon:C.infoDot,   t:C.info};
  return <div style={{backgroundColor:p.bg,border:`1px solid ${p.border}`,borderRadius:8,padding:"14px 16px",display:"flex",gap:12}}>
    <span style={{color:p.icon,display:"flex",flexShrink:0,marginTop:1}}>{icons.alert}</span>
    <div>
      {title&&<div style={{fontSize:13,fontWeight:600,color:p.t,marginBottom:4}}>{title}</div>}
      <div style={{fontSize:12,color:C.t2,lineHeight:1.6}}>{body}</div>
    </div>
  </div>;
}

// ─ Selectable Card (radio-card style)
function SelectableCard({ icon, title, desc, price, selected, onClick }) {
  return <CardShell state={selected?"selected":"default"} onClick={onClick} style={{cursor:"pointer"}}>
    <div style={{padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
        <div style={{width:32,height:32,borderRadius:7,backgroundColor:selected?C.black:C.bgSubtle,display:"flex",alignItems:"center",justifyContent:"center",color:selected?"#fff":C.t2,transition:"all 140ms"}}>{icon}</div>
        <div style={{width:16,height:16,borderRadius:"50%",border:`2px solid ${selected?C.black:C.border}`,backgroundColor:selected?C.black:"transparent",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 140ms"}}>
          {selected&&<div style={{width:6,height:6,borderRadius:"50%",backgroundColor:"#fff"}}/>}
        </div>
      </div>
      <div style={{fontSize:13,fontWeight:600,color:C.t1,marginBottom:3}}>{title}</div>
      <div style={{fontSize:11,color:C.t3,lineHeight:1.5,marginBottom:10}}>{desc}</div>
      {price&&<div style={{fontSize:12,fontWeight:600,color:selected?C.black:C.t2}}>{price}</div>}
    </div>
  </CardShell>;
}

// ─ Empty state card
function EmptyCard({ icon, title, body, cta }) {
  return <CardShell variant="sunken">
    <div style={{padding:40,display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center"}}>
      <div style={{width:48,height:48,borderRadius:12,backgroundColor:C.bgMuted,display:"flex",alignItems:"center",justifyContent:"center",color:C.t4,marginBottom:14,fontSize:24}}>{icon}</div>
      <div style={{fontSize:14,fontWeight:600,color:C.t1,marginBottom:6}}>{title}</div>
      <div style={{fontSize:12,color:C.t3,lineHeight:1.7,maxWidth:260,marginBottom:cta?16:0}}>{body}</div>
      {cta&&<Btn label={cta} variant="primary"/>}
    </div>
  </CardShell>;
}

// ─── PROP TOGGLE ─────────────────────────────────────────────────────────────
function PToggle({ label, active, onClick }) {
  return <button onClick={onClick} style={{padding:"4px 10px",fontSize:12,fontWeight:500,border:`1px solid ${active?C.black:C.border}`,borderRadius:6,cursor:"pointer",backgroundColor:active?C.black:"#fff",color:active?"#fff":C.t2,fontFamily:"Inter,sans-serif",transition:"all 100ms"}}>{label}</button>;
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("Overview");
  const [sel, setSel] = useState("qris");

  return (
    <div style={{fontFamily:"Inter,-apple-system,sans-serif",backgroundColor:C.bgSubtle,minHeight:"100vh",color:C.t1}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');*{box-sizing:border-box}`}</style>

      {/* HEADER */}
      <div style={{backgroundColor:C.black,color:"#fff",padding:"20px 32px"}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:34,height:34,backgroundColor:C.accent,borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,flexShrink:0}}>DK</div>
          <div>
            <div style={{fontWeight:700,fontSize:17,letterSpacing:"-.3px"}}>DOKU Design System</div>
            <div style={{fontSize:11,color:"#8E8E9A",marginTop:2}}>Card Component — Spec v0.1</div>
          </div>
          <div style={{marginLeft:"auto",display:"flex",gap:6}}>
            {["P0","Component 5/~20"].map(l=>(
              <span key={l} style={{fontSize:11,fontWeight:600,padding:"3px 8px",borderRadius:4,backgroundColor:l==="P0"?C.accent:"#1E1E26",color:"#fff"}}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={{backgroundColor:"#fff",borderBottom:`1px solid ${C.border}`,padding:"0 32px",display:"flex",gap:2,overflowX:"auto"}}>
        {TABS.map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{padding:"11px 14px",fontSize:13,fontWeight:500,border:"none",background:"none",cursor:"pointer",color:tab===t?C.t1:C.t3,borderBottom:tab===t?`2px solid ${C.accent}`:"2px solid transparent",marginBottom:-1,whiteSpace:"nowrap"}}>
            {t}
          </button>
        ))}
      </div>

      <div style={{padding:"28px 32px",maxWidth:1100}}>

        {/* ── OVERVIEW ── */}
        {tab==="Overview"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Card</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>
            Cards are the primary surface for grouping related content in DOKU Dashboard. They contain anything from KPI metrics and transaction summaries to product promotions and empty states. A card is a container — it should hold one coherent unit of information, never a grab-bag of unrelated content.
          </p>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:28}}>
            {[
              {e:"📦",t:"One topic per card",d:"Each card communicates a single idea: a stat, a transaction detail, a product. Never combine unrelated data."},
              {e:"🏗",t:"Structure over decoration",d:"Cards use elevation (shadow-sm) and border to separate from the page. No heavy gradients, no colored fills on the card body."},
              {e:"📐",t:"Content-driven height",d:"Card height is always driven by its content. Never set a fixed height — let padding and content determine it."},
            ].map(p=>(
              <div key={p.t} style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,padding:20}}>
                <div style={{fontSize:20,marginBottom:8}}>{p.e}</div>
                <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{p.t}</div>
                <div style={{fontSize:12,color:C.t2,lineHeight:1.6}}>{p.d}</div>
              </div>
            ))}
          </div>

          {/* Quick Gallery */}
          <Section title="Quick Gallery">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
              <StatCard label="Total Volume" value="Rp 4,820,500" delta="+12.4%" deltaDir="up" period="vs last 30 days" icon={icons.wallet}/>
              <StatCard label="Failed Transactions" value="24" delta="-3.1%" deltaDir="down" period="vs last 30 days" icon={icons.alert}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
              <SummaryCard/>
              <div style={{display:"flex",flexDirection:"column",gap:12}}>
                <DefaultCard title="Payment Methods" subtitle="QRIS, VA, Credit Card enabled" badge={{v:"success",l:"Active"}} action/>
                <AlertCard type="warning" title="Settlement pending" body="3 transactions from 28 Nov are awaiting settlement. Expected by EOD today."/>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
              <ActionCard icon={icons.api} title="API Explorer" description="Test your integration with live and sandbox requests." cta="Open Explorer"/>
              <ActionCard icon={icons.users} title="Manage Team" description="Add members, assign roles, and control dashboard access." cta="Manage"/>
              <EmptyCard icon="💳" title="No payment methods" body="Add at least one payment method to start accepting transactions." cta="Add method"/>
            </div>
          </Section>
        </div>}

        {/* ── ANATOMY ── */}
        {tab==="Anatomy"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Anatomy</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>Cards follow a consistent three-zone layout. Not every zone is required — the simplest card can just be a container with a body.</p>

          {/* Annotated card */}
          <div style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,padding:28,marginBottom:24}}>
            <div style={{maxWidth:440,margin:"0 auto"}}>
              <div style={{border:`2px dashed ${C.border}`,borderRadius:8,overflow:"hidden",position:"relative"}}>
                {/* Zone labels */}
                {/* Header */}
                <div style={{padding:"12px 16px",borderBottom:`1px solid ${C.border}`,backgroundColor:C.bgSubtle,display:"flex",justifyContent:"space-between",alignItems:"center",position:"relative"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:13,fontWeight:600}}>Card Header</span>
                    <Badge v="info" label="Optional" />
                  </div>
                  <button style={{color:C.t3,background:"none",border:"none",cursor:"pointer",display:"flex"}}>{icons.more}</button>
                  <div style={{position:"absolute",left:-82,top:"50%",transform:"translateY(-50%)",fontSize:10,fontWeight:700,color:C.accent,whiteSpace:"nowrap",letterSpacing:.4}}>① HEADER</div>
                </div>
                {/* Body */}
                <div style={{padding:"16px",position:"relative"}}>
                  <div style={{fontSize:13,color:C.t2,lineHeight:1.7,marginBottom:12}}>The <strong>body</strong> holds the primary content — stats, descriptions, form fields, lists, charts. This is the only required zone.</div>
                  <div style={{display:"flex",gap:8}}>
                    <Badge v="success" label="Settled" dot/>
                    <Badge v="neutral" label="QRIS"/>
                  </div>
                  <div style={{position:"absolute",left:-66,top:"50%",transform:"translateY(-50%)",fontSize:10,fontWeight:700,color:C.accent,whiteSpace:"nowrap",letterSpacing:.4}}>② BODY</div>
                </div>
                {/* Footer */}
                <div style={{padding:"10px 16px",borderTop:`1px solid ${C.border}`,backgroundColor:C.bgSubtle,display:"flex",justifyContent:"flex-end",gap:8,position:"relative"}}>
                  <Btn label="Secondary" variant="secondary"/>
                  <Btn label="Primary" variant="primary"/>
                  <div style={{position:"absolute",left:-76,top:"50%",transform:"translateY(-50%)",fontSize:10,fontWeight:700,color:C.accent,whiteSpace:"nowrap",letterSpacing:.4}}>③ FOOTER</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
            {/* Zones table */}
            <div style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,overflow:"hidden"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <thead>
                  <tr style={{backgroundColor:C.bgSubtle,borderBottom:`1px solid ${C.border}`}}>
                    {["Zone","Required","Padding","Notes"].map(h=>(
                      <th key={h} style={{padding:"8px 12px",textAlign:"left",fontSize:11,fontWeight:600,color:C.t2,letterSpacing:.4,textTransform:"uppercase"}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["① Header","No","14px 20px","Title, badge, overflow menu, close action. 1px border-bottom."],
                    ["② Body","Yes","20–24px","Primary content. Always present. Padding scales with card size."],
                    ["③ Footer","No","12px 20px","Actions (buttons), metadata, pagination. 1px border-top."],
                  ].map(([z,r,p,d],i)=>(
                    <tr key={z} style={{borderBottom:`1px solid ${C.bgSubtle}`,backgroundColor:i%2?"#FAFAFA":"#fff"}}>
                      <td style={{padding:"10px 12px",fontWeight:700,color:C.accent}}>{z}</td>
                      <td style={{padding:"10px 12px"}}><span style={{fontSize:11,fontWeight:600,padding:"2px 6px",borderRadius:4,backgroundColor:r==="Yes"?C.black:C.bgMuted,color:r==="Yes"?"#fff":C.t2}}>{r}</span></td>
                      <td style={{padding:"10px 12px",fontFamily:"JetBrains Mono,monospace",fontSize:11,color:C.t2}}>{p}</td>
                      <td style={{padding:"10px 12px",color:C.t2,fontSize:12,lineHeight:1.5}}>{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Surface rules */}
            <div style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,padding:20}}>
              <div style={{fontSize:13,fontWeight:700,marginBottom:12}}>Surface rules</div>
              {[
                {t:"Background",v:"#FFFFFF — always white, never tinted"},
                {t:"Border",    v:"1px solid #E2E2E6 (border.default)"},
                {t:"Radius",    v:"8px (radius-lg)"},
                {t:"Shadow",    v:"shadow-sm — default elevated feel"},
                {t:"Header/Footer bg",v:"#F7F7F8 (bg.subtle) for visual separation"},
                {t:"Hover shadow",v:"shadow-md on interactive cards"},
                {t:"Selected border",v:"2px solid #09090D + top-bar accent"},
              ].map(({t,v})=>(
                <div key={t} style={{display:"flex",gap:10,padding:"7px 0",borderBottom:`1px solid ${C.bgSubtle}`}}>
                  <span style={{fontSize:12,fontWeight:500,color:C.t1,minWidth:130}}>{t}</span>
                  <span style={{fontSize:12,color:C.t2}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>}

        {/* ── VARIANTS ── */}
        {tab==="Variants"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Variants</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>Seven named variants cover all DOKU Dashboard use cases. Variants differ in structure, not just style.</p>

          {/* 1. Stat */}
          <Section title="1 — Stat / KPI Card" sub="The most common card in DOKU Dashboard. Shows a single metric with trend delta. Always appears in a grid of 2–4 at the top of a page.">
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:8}}>
              <StatCard label="GMV (30d)" value="Rp 4.8M" delta="+12.4%" deltaDir="up" period="vs prev period" icon={icons.wallet} accent/>
              <StatCard label="Transactions" value="1,204" delta="+5.2%" deltaDir="up" period="vs prev period" icon={icons.txn}/>
              <StatCard label="Success Rate" value="97.8%" delta="+0.3%" deltaDir="up" period="vs prev period" icon={icons.check}/>
              <StatCard label="Avg Ticket" value="Rp 3,990" delta="-1.8%" deltaDir="down" period="vs prev period" icon={icons.api}/>
            </div>
            <div style={{fontSize:12,color:C.t3,padding:"8px 0"}}>← Padding 20px · 4-col grid · icon optional · delta always shown</div>
          </Section>

          {/* 2. Summary/Detail */}
          <Section title="2 — Summary / Detail Card" sub="Structured display of a record — transaction, settlement, webhook, merchant profile. Three-zone layout (header + body rows + footer actions).">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:8}}>
              <SummaryCard/>
              <CardShell>
                <div style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:13,fontWeight:600}}>Webhook Event</span>
                  <Badge v="success" label="Delivered" dot/>
                </div>
                <div style={{padding:"16px 20px"}}>
                  {[["Event","payment.settled"],["Endpoint","https://api.example.com/wh"],["Attempts","1 / 3"],["Latency","142ms"]].map(([k,v])=>(
                    <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:`1px solid ${C.bgSubtle}`}}>
                      <span style={{fontSize:12,color:C.t3}}>{k}</span>
                      <span style={{fontSize:12,fontWeight:500,color:C.t1,fontFamily:k==="Endpoint"||k==="Latency"?"JetBrains Mono,monospace":"Inter,sans-serif"}}>{v}</span>
                    </div>
                  ))}
                </div>
                <div style={{padding:"12px 20px",borderTop:`1px solid ${C.border}`,display:"flex",justifyContent:"flex-end",gap:8}}>
                  <Btn label="Redeliver" variant="secondary"/>
                </div>
              </CardShell>
            </div>
          </Section>

          {/* 3. Action / Promo */}
          <Section title="3 — Action Card" sub="Drives a single CTA. Used in product discovery, onboarding flows, and empty dashboards. Has hover lift effect.">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:8}}>
              <ActionCard icon={icons.api} title="API Explorer" description="Test live API calls directly from the dashboard with real sandbox data." cta="Open Explorer"/>
              <ActionCard icon={icons.wallet} title="Payment Links" description="Create a no-code payment page and share with your customers instantly." cta="Create Link"/>
              <ActionCard icon={icons.users} title="Invite Team" description="Add up to 20 members with fine-grained role-based access controls." cta="Invite Members"/>
            </div>
          </Section>

          {/* 4. Selectable */}
          <Section title="4 — Selectable Card" sub="Radio-card pattern. Used for choosing a payment method, plan, or configuration. Black border + top-bar on selected.">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:8}}>
              {[
                {k:"qris",   icon:icons.txn,    t:"QRIS",         d:"Instant QR payments. 0.7% MDR. No minimum.",  p:"0.7% MDR"},
                {k:"va",     icon:icons.wallet,  t:"Virtual Account",d:"Bank transfer via unique VA number. T+1.",   p:"Rp 4,000 / txn"},
                {k:"cc",     icon:icons.api,     t:"Credit Card",  d:"Visa, Mastercard, JCB. 3D Secure enabled.",   p:"1.5% + Rp 2,000"},
              ].map(o=>(
                <SelectableCard key={o.k} {...o} selected={sel===o.k} onClick={()=>setSel(o.k)}/>
              ))}
            </div>
            <div style={{fontSize:12,color:C.t3}}>Click cards to select — black 2px border + top accent bar + inverted icon on selected state</div>
          </Section>

          {/* 5. Alert */}
          <Section title="5 — Alert / Notice Card" sub="System messages, inline warnings, and dismissible notices. Not a Toast — stays on page as persistent info.">
            <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:8}}>
              <AlertCard type="success" title="Settlement complete" body="All 148 transactions from 1 Dec 2024 have been settled. Funds transferred to your registered bank account."/>
              <AlertCard type="warning" title="Bank maintenance window" body="Permata Bank VA will be unavailable 2–4 Dec 02:00–04:00 WIB. Plan accordingly."/>
              <AlertCard type="danger" title="Webhook delivery failures" body="14 webhook events failed in the last hour. Check your endpoint availability and retry configuration."/>
              <AlertCard type="info" title="New feature: Batch Payout" body="You can now schedule bulk payouts to multiple recipients in a single API call. See documentation."/>
            </div>
          </Section>

          {/* 6. Empty state */}
          <Section title="6 — Empty State Card" sub="Shown when a section has no data. Sunken background (bg.subtle) signals 'nothing here yet'. Always includes context + optional CTA.">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:8}}>
              <EmptyCard icon="📋" title="No transactions yet" body="Transactions will appear here once your first payment is processed." cta="View sandbox"/>
              <EmptyCard icon="🔗" title="No webhooks configured" body="Set up a webhook endpoint to receive real-time payment events." cta="Add endpoint"/>
            </div>
          </Section>

          {/* 7. Bordered/Flat */}
          <Section title="7 — Flat / Borderless Card" sub="No shadow. Border only. Used inside already-elevated containers (modals, panels, sidebars) to avoid shadow stacking.">
            <div style={{backgroundColor:C.bgSubtle,padding:16,borderRadius:8}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                <CardShell variant="flat">
                  <div style={{padding:16}}>
                    <div style={{fontSize:12,color:C.t3,marginBottom:4}}>Settlement account</div>
                    <div style={{fontSize:14,fontWeight:600,marginBottom:2}}>BCA — 1234567890</div>
                    <div style={{fontSize:12,color:C.t3}}>PT Maju Bersama</div>
                  </div>
                </CardShell>
                <CardShell variant="flat">
                  <div style={{padding:16}}>
                    <div style={{fontSize:12,color:C.t3,marginBottom:4}}>Active plan</div>
                    <div style={{fontSize:14,fontWeight:600,marginBottom:2}}>DOKU Business</div>
                    <Badge v="success" label="Active" dot/>
                  </div>
                </CardShell>
              </div>
            </div>
          </Section>
        </div>}

        {/* ── STATES ── */}
        {tab==="States"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>States</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>Cards have three interactive states. Most cards are static (default only). Only Action and Selectable cards have hover/selected states.</p>

          <Section title="State comparison">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16,marginBottom:8}}>
              {/* Default */}
              <div>
                <div style={{fontSize:12,fontWeight:600,color:C.t3,textTransform:"uppercase",letterSpacing:.5,marginBottom:8}}>Default</div>
                <CardShell>
                  <div style={{padding:20}}>
                    <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>QRIS Volume</div>
                    <div style={{fontSize:22,fontWeight:700,letterSpacing:"-.5px"}}>Rp 1,204,000</div>
                    <div style={{fontSize:11,color:C.t3,marginTop:4}}>shadow-sm · border default</div>
                  </div>
                </CardShell>
              </div>
              {/* Hover (simulated) */}
              <div>
                <div style={{fontSize:12,fontWeight:600,color:C.t3,textTransform:"uppercase",letterSpacing:.5,marginBottom:8}}>Hover (action cards)</div>
                <div style={{backgroundColor:"#fff",border:`1px solid ${C.borderStrong}`,borderRadius:8,boxShadow:C.sh.md,transform:"translateY(-2px)",padding:20}}>
                  <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>API Explorer</div>
                  <div style={{fontSize:12,color:C.t2,lineHeight:1.6,marginBottom:12}}>Test your integration with live and sandbox requests.</div>
                  <div style={{display:"flex",alignItems:"center",gap:4,fontSize:13,fontWeight:500}}>Open Explorer <span style={{display:"flex",color:C.t3}}>{icons.chevR}</span></div>
                  <div style={{fontSize:11,color:C.t3,marginTop:8}}>shadow-md · border strong · translateY(-2px)</div>
                </div>
              </div>
              {/* Selected */}
              <div>
                <div style={{fontSize:12,fontWeight:600,color:C.t3,textTransform:"uppercase",letterSpacing:.5,marginBottom:8}}>Selected</div>
                <div style={{backgroundColor:"#fff",border:`2px solid ${C.black}`,borderRadius:8,boxShadow:C.sh.sm,position:"relative",padding:20}}>
                  <div style={{position:"absolute",top:0,left:0,right:0,height:2,backgroundColor:C.black,borderRadius:"6px 6px 0 0"}}/>
                  <div style={{width:32,height:32,borderRadius:7,backgroundColor:C.black,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",marginBottom:10}}>{icons.txn}</div>
                  <div style={{fontSize:13,fontWeight:600,marginBottom:2}}>QRIS</div>
                  <div style={{fontSize:11,color:C.t3,lineHeight:1.5}}>0.7% MDR · No minimum</div>
                  <div style={{fontSize:11,color:C.t3,marginTop:8}}>2px border · top-bar · inverted icon</div>
                </div>
              </div>
            </div>
          </Section>

          <Section title="State token matrix">
            <div style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,overflow:"hidden"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <thead>
                  <tr style={{backgroundColor:C.bgSubtle,borderBottom:`1px solid ${C.border}`}}>
                    {["State","Border","Shadow","Transform","Who uses it"].map(h=>(
                      <th key={h} style={{padding:"8px 14px",textAlign:"left",fontSize:11,fontWeight:600,color:C.t2,letterSpacing:.4,textTransform:"uppercase"}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Default",   "1px border.default","shadow-sm",   "—",              "All cards"],
                    ["Hover",     "1px border.strong", "shadow-md",   "translateY(-2px)","Action, Selectable"],
                    ["Selected",  "2px #09090D",       "shadow-sm",   "—",              "Selectable cards"],
                    ["Disabled",  "1px border.default","none",        "—",              "Form cards (rare)"],
                    ["Loading",   "1px border.default","shadow-sm",   "—",              "Skeleton overlay"],
                  ].map(([s,b,sh,tr,w],i)=>(
                    <tr key={s} style={{borderBottom:`1px solid ${C.bgSubtle}`,backgroundColor:i%2?"#FAFAFA":"#fff"}}>
                      <td style={{padding:"10px 14px",fontWeight:600}}>{s}</td>
                      <td style={{padding:"10px 14px",fontFamily:"JetBrains Mono,monospace",fontSize:11,color:C.t2}}>{b}</td>
                      <td style={{padding:"10px 14px",fontFamily:"JetBrains Mono,monospace",fontSize:11,color:C.t2}}>{sh}</td>
                      <td style={{padding:"10px 14px",fontFamily:"JetBrains Mono,monospace",fontSize:11,color:C.t2}}>{tr}</td>
                      <td style={{padding:"10px 14px",fontSize:12,color:C.t2}}>{w}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Section>

          {/* Loading skeleton */}
          <Section title="Loading skeleton">
            <style>{`@keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}`}</style>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
              {/* Stat skeleton */}
              <CardShell>
                <div style={{padding:20}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
                    <div style={{height:12,width:100,borderRadius:6,backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#F0F0F2 50%,#E2E2E6 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite"}}/>
                    <div style={{width:32,height:32,borderRadius:8,backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#F0F0F2 50%,#E2E2E6 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite"}}/>
                  </div>
                  <div style={{height:28,width:160,borderRadius:6,marginBottom:12,backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#F0F0F2 50%,#E2E2E6 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite"}}/>
                  <div style={{height:18,width:120,borderRadius:9999,backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#F0F0F2 50%,#E2E2E6 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite"}}/>
                </div>
              </CardShell>
              {/* Summary skeleton */}
              <CardShell>
                <div style={{padding:"14px 20px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div style={{height:14,width:140,borderRadius:4,backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#F0F0F2 50%,#E2E2E6 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite"}}/>
                  <div style={{height:18,width:60,borderRadius:9999,backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#F0F0F2 50%,#E2E2E6 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite"}}/>
                </div>
                <div style={{padding:"16px 20px"}}>
                  {[100,120,90,110].map((w,i)=>(
                    <div key={i} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:`1px solid ${C.bgSubtle}`}}>
                      <div style={{height:12,width:60,borderRadius:4,backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#F0F0F2 50%,#E2E2E6 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite"}}/>
                      <div style={{height:12,width:w,borderRadius:4,backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#F0F0F2 50%,#E2E2E6 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite"}}/>
                    </div>
                  ))}
                </div>
              </CardShell>
            </div>
          </Section>
        </div>}

        {/* ── USAGE ── */}
        {tab==="Usage"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Usage Guidelines</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>Rules to keep the dashboard consistent across merchant and developer surfaces.</p>

          <Section title="Do / Don't">
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:24}}>
              <div style={{backgroundColor:C.successBg,border:`1px solid ${C.successBorder}`,borderRadius:8,padding:16}}>
                <div style={{fontSize:12,fontWeight:700,color:C.success,letterSpacing:.5,textTransform:"uppercase",marginBottom:12}}>✓ Do</div>
                {[
                  ["Use one card per topic","Group all settlement data in one card. All API key data in another."],
                  ["Let height be content-driven","Padding + content determine height. Never hardcode a min-height unless building a skeleton."],
                  ["Use shadow-sm on white backgrounds","Cards need the subtle lift to separate from page background (#F7F7F8)."],
                  ["Use flat variant inside panels","Inside modals, drawers, or already-elevated containers — switch to flat (border only, no shadow)."],
                ].map(([r,e])=>(
                  <div key={r} style={{marginBottom:10}}>
                    <div style={{fontSize:12,fontWeight:500,color:C.success,marginBottom:3}}>{r}</div>
                    <div style={{fontSize:11,color:C.t2,lineHeight:1.5}}>{e}</div>
                  </div>
                ))}
              </div>
              <div style={{backgroundColor:C.dangerBg,border:`1px solid ${C.dangerBorder}`,borderRadius:8,padding:16}}>
                <div style={{fontSize:12,fontWeight:700,color:C.danger,letterSpacing:.5,textTransform:"uppercase",marginBottom:12}}>✗ Don't</div>
                {[
                  ["Don't nest cards","A card inside a card is always a sign of structural confusion. Use rows or panels instead."],
                  ["Don't use colored card backgrounds","Card bg is always #FFFFFF. Color-tinted cards (green success card, red error card) are not in the system — use Alert Cards."],
                  ["Don't stack more than 2 shadows","If a card lives inside a modal (already elevated), remove the card shadow. Max 1 elevation level per surface."],
                  ["Don't mix card variants in one grid","Stat cards in a grid should all be Stat. Don't put an Action card in a KPI row."],
                ].map(([r,e])=>(
                  <div key={r} style={{marginBottom:10}}>
                    <div style={{fontSize:12,fontWeight:500,color:C.danger,marginBottom:3}}>{r}</div>
                    <div style={{fontSize:11,color:C.t2,lineHeight:1.5}}>{e}</div>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          <Section title="Grid & spacing rules">
            <div style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,padding:20}}>
              {[
                ["Stat card grid","4 cols on desktop (1200px+), 2 cols on tablet, 1 col on mobile. gap-3 (12px) between cards."],
                ["Detail card grid","2 cols on desktop, 1 col on mobile. gap-4 (16px) preferred."],
                ["Action card grid","3 cols on desktop, 2 on tablet, 1 on mobile. gap-3 (12px)."],
                ["Card body padding","24px default · 16px compact (tables inside cards) · 32px large (onboarding/hero cards)."],
                ["Card max-width","No enforced max-width on cards — they fill their grid column. The grid system controls layout."],
                ["Card spacing from page edge","Page padding 32px (desktop) / 16px (mobile). Cards should never bleed to screen edge."],
              ].map(([r,d])=>(
                <div key={r} style={{display:"flex",gap:16,padding:"9px 0",borderBottom:`1px solid ${C.bgSubtle}`}}>
                  <span style={{fontSize:12,fontWeight:600,color:C.t1,minWidth:160,flexShrink:0}}>{r}</span>
                  <span style={{fontSize:12,color:C.t2,lineHeight:1.6}}>{d}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Accessibility">
            <div style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,padding:20}}>
              {[
                ["role","Non-interactive cards: role=\"region\" with aria-label. Selectable cards: role=\"radio\" within role=\"radiogroup\". Action cards: role=\"button\" or wrap in <a>."],
                ["Keyboard nav","Selectable cards must be Tab-navigable and toggled via Space/Enter. Focus ring: 2px solid #09090D, 2px offset."],
                ["Focus ring","Never suppress the focus ring. The system focus token is border.focus = #09090D."],
                ["Color contrast","Card content must meet WCAG AA. Text on #FFFFFF card bg: all semantic text tokens meet 4.5:1."],
                ["Loading state","While loading, apply aria-busy=\"true\" to the card region. Skeleton shimmer is decorative — aria-hidden=\"true\"."],
              ].map(([t,d])=>(
                <div key={t} style={{display:"flex",gap:12,padding:"9px 0",borderBottom:`1px solid ${C.bgSubtle}`}}>
                  <span style={{fontSize:12,fontWeight:600,color:C.t1,minWidth:120,flexShrink:0}}>{t}</span>
                  <span style={{fontSize:12,color:C.t2,lineHeight:1.6}}>{d}</span>
                </div>
              ))}
            </div>
          </Section>
        </div>}

        {/* ── TOKENS ── */}
        {tab==="Tokens"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Design Tokens</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>Card tokens reference global semantic tokens. Override at component level only when the semantic token is insufficient.</p>

          <Section title="Surface tokens" mb={16}>
            <div style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,padding:"4px 16px"}}>
              <TokenRow token="card.bg"                 val="#FFFFFF"           desc="Card body background — always white"/>
              <TokenRow token="card.bg.header"          val="#F7F7F8"           desc="Header and footer zone background"/>
              <TokenRow token="card.bg.sunken"          val="#F7F7F8"           desc="Empty state / sunken card variant"/>
              <TokenRow token="card.border.default"     val="#E2E2E6"           desc="Default border (1px)"/>
              <TokenRow token="card.border.strong"      val="#C8C8CF"           desc="Hover state border"/>
              <TokenRow token="card.border.selected"    val="#09090D"           desc="Selected state border (2px)"/>
              <TokenRow token="card.shadow.default"     val="shadow-sm"         desc="Resting elevation"/>
              <TokenRow token="card.shadow.hover"       val="shadow-md"         desc="Interactive hover elevation"/>
              <TokenRow token="card.radius"             val="8px"               desc="radius-lg — all corners"/>
              <TokenRow token="card.transition"         val="all 140ms ease"    desc="Border, shadow, transform transitions"/>
            </div>
          </Section>

          <Section title="Spacing tokens" mb={16}>
            <div style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,padding:"4px 16px"}}>
              <TokenRow token="card.padding.body.default"  val="24px"  desc="Standard card body padding"/>
              <TokenRow token="card.padding.body.compact"  val="16px"  desc="Tables and dense content inside cards"/>
              <TokenRow token="card.padding.body.large"    val="32px"  desc="Onboarding, hero, empty state cards"/>
              <TokenRow token="card.padding.header"        val="14px 20px" desc="Header zone padding (v h)"/>
              <TokenRow token="card.padding.footer"        val="12px 20px" desc="Footer zone padding (v h)"/>
              <TokenRow token="card.gap.grid.default"      val="12px"  desc="Gap between cards in a grid (gap-3)"/>
              <TokenRow token="card.gap.grid.loose"        val="16px"  desc="Gap for detail / summary card grids"/>
            </div>
          </Section>

          <Section title="Stat card specific" mb={16}>
            <div style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,padding:"4px 16px"}}>
              <TokenRow token="card.stat.label.size"    val="12px"     desc="Metric label — Inter 500"/>
              <TokenRow token="card.stat.value.size"    val="24px"     desc="Metric value — Inter 700"/>
              <TokenRow token="card.stat.value.tracking" val="-0.5px" desc="Tighter tracking on large numbers"/>
              <TokenRow token="card.stat.delta.radius"  val="9999px"   desc="Delta pill border-radius"/>
              <TokenRow token="card.stat.icon.size"     val="32px"     desc="Icon container width/height"/>
              <TokenRow token="card.stat.icon.radius"   val="8px"      desc="Icon container corner radius"/>
            </div>
          </Section>

          <Section title="Interactive card states" mb={16}>
            <div style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,padding:"4px 16px"}}>
              <TokenRow token="card.selected.border.width"  val="2px"              desc="Selected state border thickness"/>
              <TokenRow token="card.selected.topbar.height" val="2px"              desc="Top accent bar height on selected"/>
              <TokenRow token="card.selected.topbar.color"  val="#09090D"          desc="Top accent bar fill"/>
              <TokenRow token="card.hover.transform"        val="translateY(-2px)" desc="Lift on interactive card hover"/>
              <TokenRow token="card.focus.ring"             val="2px solid #09090D, 2px offset" desc="Keyboard focus outline"/>
            </div>
          </Section>
        </div>}

        {/* ── FIGMA GUIDE ── */}
        {tab==="Figma Guide"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Figma Guide</h2>
          <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>Build the Card component family in Figma as a set of interconnected base components, not a single monolithic component.</p>

          {[
            {phase:"1 — Architecture strategy", steps:[
              "Build 4 base components: Card/Shell, Card/Header, Card/Body, Card/Footer — not one mega-component.",
              "Compose cards from these primitives using Figma's detach-and-override workflow. This keeps each card lean.",
              "Create a Card/Stat, Card/Summary, Card/Action, Card/Selectable, Card/Alert, Card/Empty as separate component sets — each with their own Props.",
              "Store all card tokens in Tokens Studio under a 'card' namespace. Map to Figma Variables: Light + Dark collections.",
            ]},
            {phase:"2 — Card/Shell (base)", steps:[
              "Frame: Fill container width, Hug height (never fixed height). Auto Layout Vertical, 0px gap.",
              "Background: card.bg Variable (#FFFFFF).",
              "Border: 1px, card.border.default Variable. Inside stroke.",
              "Radius: card.radius Variable = 8px on all corners.",
              "Shadow: Use Figma's Drop Shadow effect — map to shadow-sm values: X=0 Y=1 Blur=3 Color=rgba(9,9,13,0.08).",
              "Properties: variant (default/flat/sunken/inverse), interactive (Boolean — enables hover prototype behavior).",
            ]},
            {phase:"3 — Card/Header", steps:[
              "Frame: Fill container width, Hug height. Auto Layout Horizontal, Space Between, Center alignment.",
              "Padding: 14px top/bottom, 20px left/right.",
              "Border bottom: 1px card.border.default (only on bottom — use Figma's independent stroke).",
              "Background: card.bg.header Variable.",
              "Slots: Left (title text + optional badge), Right (Icon/Menu or Icon/Close instance). Both via Boolean visibility.",
              "Title text: Inter 600, 13px, card text token.",
            ]},
            {phase:"4 — Card/Body", steps:[
              "Frame: Fill container width, Hug height. Auto Layout Vertical, 16px gap between content blocks.",
              "Padding: linked to card.padding.body.default (24px) — expose as a Variable-linked property.",
              "This is a 'slot frame' — designers place content inside. Use Placeholder text to indicate the zone.",
              "Do NOT put content directly in Body in the base component — content goes in instances.",
            ]},
            {phase:"5 — Card/Footer", steps:[
              "Frame: Fill container width, Hug height. Auto Layout Horizontal, flex-end alignment.",
              "Padding: 12px top/bottom, 20px left/right.",
              "Border top: 1px card.border.default (top only).",
              "Background: card.bg.header Variable (same as header).",
              "Slots: Primary Button, Secondary Button instances. Each with Boolean visibility.",
              "Gap between buttons: 8px.",
            ]},
            {phase:"6 — Card/Stat component set", steps:[
              "Properties: label (Text), value (Text), delta (Text), deltaDir (Variant: up/down), icon (Boolean), accent (Boolean).",
              "Delta pill: separate component — uses success/danger status color tokens. Not a Badge component — stat-specific.",
              "Icon container: 32px × 32px, radius 8px, bg switches between bg.subtle (default) and accent.bg (accent=true).",
              "Value text: Inter 700, 24px, letter-spacing -0.5px — crucial for financial number legibility.",
            ]},
            {phase:"7 — Card/Selectable", steps:[
              "Properties: selected (Boolean), title (Text), description (Text), price (Text), icon (Instance swap).",
              "When selected=true: border switches to card.border.selected (2px #09090D), topbar layer appears (2px tall, black fill, absolute top), icon bg inverts to black.",
              "Use Figma's 'Change Variable Mode' on the selected state — not manual overrides.",
              "Group into a radiogroup using Figma prototyping: clicking one card deselects siblings. Annotate this in the component description.",
            ]},
            {phase:"8 — Dark mode", steps:[
              "Create Dark Variable collection. Card-specific overrides: card.bg → #13131A, card.bg.header → #09090D, card.border.default → #2C2C36.",
              "Shadow on dark: reduce opacity — rgba(0,0,0,0.4) for shadow-sm equivalent.",
              "Stat card delta: success text lightens to #4AB98A on dark (readable on dark bg). Use Variable Mode swap.",
              "Test every card variant on dark bg before shipping.",
            ]},
          ].map(s=>(
            <Section key={s.phase} title={s.phase} mb={16}>
              <div style={{backgroundColor:"#fff",border:`1px solid ${C.border}`,borderRadius:8,padding:"4px 16px"}}>
                {s.steps.map((step,i)=>(
                  <div key={i} style={{display:"flex",gap:12,padding:"9px 0",borderBottom:`1px solid ${C.bgSubtle}`,alignItems:"flex-start"}}>
                    <span style={{fontSize:11,fontWeight:700,color:C.accent,minWidth:20,paddingTop:1,flexShrink:0}}>{i+1}</span>
                    <span style={{fontSize:13,color:C.t2,lineHeight:1.6}}>{step}</span>
                  </div>
                ))}
              </div>
            </Section>
          ))}
        </div>}

      </div>
    </div>
  );
}
