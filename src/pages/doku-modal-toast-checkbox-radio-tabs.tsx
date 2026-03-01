import { useState, useEffect, useRef } from "react";

// ─── TOKENS ────────────────────────────────────────────────────────────────
const C = {
  black:"#09090D", accent:"#E1251B", danger:"#B91C1C",
  t1:"#09090D", t2:"#52525E", t3:"#8E8E9A", t4:"#C8C8CF", tInv:"#FFFFFF",
  bg:"#FFFFFF", bgS:"#F7F7F8", bgM:"#F0F0F2",
  bdr:"#E2E2E6", bdrS:"#C8C8CF",
  sucBg:"#F0FBF6", sucTx:"#005535", sucBdr:"#4AB98A", sucIco:"#1E9E6A",
  wrnBg:"#FFFBF0", wrnTx:"#734A00", wrnBdr:"#FFD24A", wrnIco:"#F5A800",
  errBg:"#FFF0F0", errTx:"#7D110A", errBdr:"#F76B68", errIco:"#E1251B",
  infBg:"#F0F6FF", infTx:"#07469E", infBdr:"#6AABFD", infIco:"#1A78F0",
};

const COMP_TABS = ["Modal / Dialog","Toast / Notification","Checkbox","Radio","Tabs (UI Pattern)"];
const SPEC_TABS = ["Overview","Playground","Anatomy","States","Tokens","Do / Don't"];

// ─── SHARED UI ──────────────────────────────────────────────────────────────
const Pill = ({label, color=C.accent}) => (
  <span style={{fontSize:11,fontWeight:600,padding:"2px 8px",borderRadius:4,
    backgroundColor:color==="dark"?C.black:color+"22",
    color:color==="dark"?"#fff":color,border:`1px solid ${color==="dark"?C.black:color+"55"}`}}>{label}</span>
);

const Chip = ({label, active, onClick}) => (
  <button onClick={onClick} style={{padding:"5px 12px",fontSize:12,fontWeight:500,
    border:`1px solid ${active?C.black:C.bdr}`,borderRadius:6,cursor:"pointer",
    backgroundColor:active?C.black:C.bg,color:active?"#fff":C.t2,
    fontFamily:"Inter,sans-serif",transition:"all 100ms"}}>
    {label}
  </button>
);

const Toggle = ({label, checked, onChange}) => (
  <label style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer",fontSize:12,color:C.t2,userSelect:"none"}}>
    <div onClick={onChange} style={{width:32,height:18,borderRadius:9,backgroundColor:checked?C.black:C.bdrS,
      position:"relative",cursor:"pointer",transition:"background 150ms",flexShrink:0}}>
      <div style={{position:"absolute",top:2,left:checked?14:2,width:14,height:14,borderRadius:"50%",
        backgroundColor:"#fff",transition:"left 150ms",boxShadow:"0 1px 3px rgba(0,0,0,.2)"}}/>
    </div>
    {label}
  </label>
);

function Section({title,children}) {
  return (
    <div style={{marginBottom:32}}>
      <h3 style={{fontSize:14,fontWeight:700,color:C.t1,marginBottom:12,
        paddingBottom:8,borderBottom:`1px solid ${C.bdr}`}}>{title}</h3>
      {children}
    </div>
  );
}

function InfoCard({icon,title,desc}) {
  return (
    <div style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:16}}>
      <div style={{fontSize:20,marginBottom:6}}>{icon}</div>
      <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{title}</div>
      <div style={{fontSize:12,color:C.t2,lineHeight:1.6}}>{desc}</div>
    </div>
  );
}

function TokenTable({rows}) {
  return (
    <div style={{border:`1px solid ${C.bdr}`,borderRadius:8,overflow:"hidden"}}>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead>
          <tr style={{backgroundColor:C.bgS}}>
            {["Token","Value","Role"].map(h=>(
              <th key={h} style={{padding:"8px 14px",textAlign:"left",fontSize:11,fontWeight:700,
                color:C.t3,letterSpacing:.6,textTransform:"uppercase"}}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([tok,val,role],i)=>(
            <tr key={i} style={{borderTop:`1px solid ${C.bdr}`,backgroundColor:i%2===0?C.bg:C.bgS}}>
              <td style={{padding:"8px 14px",fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:C.accent}}>{tok}</td>
              <td style={{padding:"8px 14px",fontFamily:"'JetBrains Mono',monospace",fontSize:11,color:C.t2}}>{val}</td>
              <td style={{padding:"8px 14px",fontSize:12,color:C.t3}}>{role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DoDont({dos,donts}) {
  return (
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
      <div style={{backgroundColor:C.sucBg,border:`1px solid ${C.sucBdr}`,borderRadius:8,padding:16}}>
        <div style={{fontSize:12,fontWeight:700,color:C.sucTx,letterSpacing:.6,textTransform:"uppercase",marginBottom:12}}>✓ Do</div>
        {dos.map((d,i)=>(
          <div key={i} style={{display:"flex",gap:8,marginBottom:10}}>
            <span style={{color:C.sucIco,flexShrink:0,marginTop:1}}>✓</span>
            <span style={{fontSize:12,color:C.t1,lineHeight:1.5}}>{d}</span>
          </div>
        ))}
      </div>
      <div style={{backgroundColor:C.errBg,border:`1px solid ${C.errBdr}`,borderRadius:8,padding:16}}>
        <div style={{fontSize:12,fontWeight:700,color:C.errTx,letterSpacing:.6,textTransform:"uppercase",marginBottom:12}}>✗ Don't</div>
        {donts.map((d,i)=>(
          <div key={i} style={{display:"flex",gap:8,marginBottom:10}}>
            <span style={{color:C.errIco,flexShrink:0,marginTop:1}}>✗</span>
            <span style={{fontSize:12,color:C.t1,lineHeight:1.5}}>{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── MODAL COMPONENT ────────────────────────────────────────────────────────
function ModalDemo({variant="confirm",size="md"}) {
  const [open,setOpen]=useState(false);
  const sizes={sm:400,md:520,lg:680};
  const w=sizes[size]||520;

  const variants={
    confirm:{icon:"⚠️",title:"Confirm Void Transaction",body:"You are about to void transaction TRX-2024-08812 for Rp 1.500.000. This action cannot be undone and will trigger a refund to the customer.",ctaDanger:true,ctaLabel:"Void Transaction"},
    info:{icon:"ℹ️",title:"Settlement Schedule",body:"Settlements are processed every business day at 14:00 WIB. Funds will arrive in your registered bank account within 1–2 business days after processing.",ctaDanger:false,ctaLabel:"Got it"},
    form:{icon:null,title:"Add Bank Account",body:null,isForm:true,ctaLabel:"Save Account"},
    alert:{icon:"🚫",title:"Insufficient Balance",body:"Your current balance (Rp 0) is below the minimum required to process this withdrawal. Please ensure your account has sufficient funds before retrying.",ctaDanger:false,ctaLabel:"View Balance"},
  };
  const v=variants[variant]||variants.confirm;

  return (
    <>
      <button onClick={()=>setOpen(true)} style={{padding:"8px 16px",fontSize:13,fontWeight:500,
        backgroundColor:C.black,color:"#fff",border:"none",borderRadius:6,cursor:"pointer"}}>
        Open {variant.charAt(0).toUpperCase()+variant.slice(1)} Modal
      </button>

      {open && (
        <div style={{position:"fixed",inset:0,backgroundColor:"rgba(9,9,13,0.6)",
          display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,
          backdropFilter:"blur(2px)"}} onClick={e=>e.target===e.currentTarget&&setOpen(false)}>
          <div style={{backgroundColor:C.bg,borderRadius:12,width:w,maxWidth:"90vw",
            boxShadow:"0 20px 60px rgba(9,9,13,0.25)",overflow:"hidden",
            animation:"fadeUp 180ms ease"}}>
            {/* Header */}
            <div style={{padding:"20px 24px 0",display:"flex",alignItems:"flex-start",gap:12}}>
              {v.icon && <span style={{fontSize:22,flexShrink:0,marginTop:1}}>{v.icon}</span>}
              <div style={{flex:1}}>
                <div style={{fontSize:16,fontWeight:700,color:C.t1,lineHeight:1.3}}>{v.title}</div>
              </div>
              <button onClick={()=>setOpen(false)} style={{width:28,height:28,borderRadius:6,border:`1px solid ${C.bdr}`,
                background:"none",cursor:"pointer",color:C.t3,fontSize:16,display:"flex",
                alignItems:"center",justifyContent:"center",flexShrink:0}}>✕</button>
            </div>

            {/* Body */}
            <div style={{padding:"12px 24px 20px"}}>
              {v.body && <p style={{fontSize:14,color:C.t2,lineHeight:1.7,margin:0}}>{v.body}</p>}
              {v.isForm && (
                <div style={{display:"flex",flexDirection:"column",gap:14}}>
                  <div>
                    <label style={{display:"block",fontSize:12,fontWeight:500,color:C.t2,marginBottom:6}}>Bank Name</label>
                    <select style={{width:"100%",padding:"9px 12px",border:`1px solid ${C.bdr}`,borderRadius:6,fontSize:13,color:C.t1,backgroundColor:C.bg}}>
                      <option>BCA — Bank Central Asia</option>
                      <option>Mandiri</option>
                      <option>BNI</option>
                    </select>
                  </div>
                  <div>
                    <label style={{display:"block",fontSize:12,fontWeight:500,color:C.t2,marginBottom:6}}>Account Number</label>
                    <input placeholder="e.g. 1234567890" style={{width:"100%",padding:"9px 12px",border:`1px solid ${C.bdr}`,borderRadius:6,fontSize:13,color:C.t1,boxSizing:"border-box"}}/>
                  </div>
                  <div>
                    <label style={{display:"block",fontSize:12,fontWeight:500,color:C.t2,marginBottom:6}}>Account Holder Name</label>
                    <input placeholder="As per bank records" style={{width:"100%",padding:"9px 12px",border:`1px solid ${C.bdr}`,borderRadius:6,fontSize:13,color:C.t1,boxSizing:"border-box"}}/>
                  </div>
                </div>
              )}
            </div>

            {/* Divider */}
            <div style={{borderTop:`1px solid ${C.bdr}`}}/>

            {/* Footer */}
            <div style={{padding:"16px 24px",display:"flex",justifyContent:"flex-end",gap:8}}>
              <button onClick={()=>setOpen(false)} style={{padding:"8px 16px",fontSize:13,fontWeight:500,
                border:`1px solid ${C.bdr}`,borderRadius:6,background:"none",cursor:"pointer",color:C.t1}}>
                Cancel
              </button>
              <button onClick={()=>setOpen(false)} style={{padding:"8px 16px",fontSize:13,fontWeight:500,
                backgroundColor:v.ctaDanger?C.danger:C.black,color:"#fff",
                border:"none",borderRadius:6,cursor:"pointer"}}>
                {v.ctaLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ─── TOAST COMPONENT ────────────────────────────────────────────────────────
function ToastDemo() {
  const [toasts,setToasts]=useState([]);
  const idRef=useRef(0);

  const add=(variant)=>{
    const id=++idRef.current;
    const msgs={
      success:{title:"Payment processed",desc:"Rp 2.500.000 settled to BCA ••4821"},
      error:{title:"Transaction failed",desc:"Insufficient funds. Please check balance."},
      warning:{title:"Account action required",desc:"KYC verification expires in 3 days."},
      info:{title:"Scheduled maintenance",desc:"System downtime on Dec 30, 01:00–03:00 WIB."},
    };
    setToasts(t=>[...t,{id,variant,...msgs[variant]}]);
    setTimeout(()=>remove(id),4500);
  };
  const remove=(id)=>setToasts(t=>t.filter(x=>x.id!==id));

  const cfg={
    success:{bg:C.sucBg,bdr:C.sucBdr,ico:"✓",icoBg:C.sucIco,tx:C.sucTx},
    error:  {bg:C.errBg,bdr:C.errBdr,ico:"✕",icoBg:C.accent,tx:C.errTx},
    warning:{bg:C.wrnBg,bdr:C.wrnBdr,ico:"!",icoBg:C.wrnIco,tx:C.wrnTx},
    info:   {bg:C.infBg,bdr:C.infBdr,ico:"i",icoBg:C.infIco,tx:C.infTx},
  };

  return (
    <div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
        {["success","error","warning","info"].map(v=>(
          <button key={v} onClick={()=>add(v)} style={{padding:"7px 14px",fontSize:12,fontWeight:500,
            border:`1px solid ${C.bdr}`,borderRadius:6,cursor:"pointer",backgroundColor:C.bg,
            color:C.t1,fontFamily:"Inter,sans-serif",textTransform:"capitalize"}}>
            + {v}
          </button>
        ))}
      </div>
      <div style={{position:"relative",minHeight:80}}>
        <div style={{position:"fixed",bottom:24,right:24,display:"flex",flexDirection:"column",gap:8,zIndex:999,maxWidth:360,width:"100%"}}>
          {toasts.map(t=>{
            const s=cfg[t.variant];
            return (
              <div key={t.id} style={{backgroundColor:s.bg,border:`1px solid ${s.bdr}`,
                borderRadius:8,padding:"12px 14px",display:"flex",gap:10,alignItems:"flex-start",
                boxShadow:"0 4px 16px rgba(9,9,13,0.10)",animation:"toastIn 200ms ease"}}>
                <div style={{width:22,height:22,borderRadius:"50%",backgroundColor:s.icoBg,
                  display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:11,fontWeight:700,color:"#fff",flexShrink:0}}>{s.ico}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:13,fontWeight:600,color:C.t1,marginBottom:2}}>{t.title}</div>
                  <div style={{fontSize:12,color:C.t2,lineHeight:1.5}}>{t.desc}</div>
                </div>
                <button onClick={()=>remove(t.id)} style={{background:"none",border:"none",cursor:"pointer",
                  color:C.t3,fontSize:14,padding:0,flexShrink:0,lineHeight:1}}>✕</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── CHECKBOX COMPONENT ─────────────────────────────────────────────────────
function CheckboxItem({label,desc,checked,indeterminate,disabled,size="md",onChange}) {
  const sz=size==="sm"?14:size==="lg"?20:16;
  const isChecked=indeterminate||checked;
  return (
    <label style={{display:"flex",alignItems:desc?"flex-start":"center",gap:10,
      cursor:disabled?"not-allowed":"pointer",userSelect:"none",opacity:disabled?0.45:1}}>
      <div onClick={!disabled?onChange:undefined}
        style={{width:sz,height:sz,borderRadius:size==="lg"?5:4,flexShrink:0,marginTop:desc?2:0,
          border:`2px solid ${isChecked?C.black:C.bdrS}`,
          backgroundColor:isChecked?C.black:"transparent",
          display:"flex",alignItems:"center",justifyContent:"center",
          cursor:disabled?"not-allowed":"pointer",transition:"all 120ms",
          boxShadow:isChecked?`0 0 0 0px ${C.black}`:"none"}}>
        {checked && !indeterminate && <span style={{color:"#fff",fontSize:sz-6,lineHeight:1,fontWeight:700}}>✓</span>}
        {indeterminate && <span style={{color:"#fff",fontSize:sz-4,lineHeight:1,fontWeight:700}}>−</span>}
      </div>
      <div>
        <div style={{fontSize:size==="sm"?12:14,fontWeight:500,color:C.t1,lineHeight:1.4}}>{label}</div>
        {desc && <div style={{fontSize:12,color:C.t3,lineHeight:1.5,marginTop:2}}>{desc}</div>}
      </div>
    </label>
  );
}

// ─── RADIO COMPONENT ────────────────────────────────────────────────────────
function RadioItem({label,desc,checked,disabled,size="md",onChange,value}) {
  const sz=size==="sm"?14:size==="lg"?20:16;
  return (
    <label style={{display:"flex",alignItems:desc?"flex-start":"center",gap:10,
      cursor:disabled?"not-allowed":"pointer",userSelect:"none",opacity:disabled?0.45:1}}>
      <div onClick={!disabled?onChange:undefined}
        style={{width:sz,height:sz,borderRadius:"50%",flexShrink:0,marginTop:desc?2:0,
          border:`2px solid ${checked?C.black:C.bdrS}`,
          backgroundColor:C.bg,display:"flex",alignItems:"center",justifyContent:"center",
          cursor:disabled?"not-allowed":"pointer",transition:"all 120ms"}}>
        {checked && <div style={{width:sz-6,height:sz-6,borderRadius:"50%",backgroundColor:C.black}}/>}
      </div>
      <div>
        <div style={{fontSize:size==="sm"?12:14,fontWeight:500,color:C.t1,lineHeight:1.4}}>{label}</div>
        {desc && <div style={{fontSize:12,color:C.t3,lineHeight:1.5,marginTop:2}}>{desc}</div>}
      </div>
    </label>
  );
}

// ─── TABS UI COMPONENT ──────────────────────────────────────────────────────
function TabsDemo({variant="line"}) {
  const [active,setActive]=useState("overview");
  const items=[
    {id:"overview",label:"Overview"},
    {id:"transactions",label:"Transactions",badge:"12"},
    {id:"settlements",label:"Settlements"},
    {id:"reports",label:"Reports",disabled:true},
  ];

  const tabContent={
    overview:<div style={{fontSize:13,color:C.t2,lineHeight:1.7,padding:"4px 0"}}>Overview shows your account summary — balance, recent transactions, and settlement status at a glance.</div>,
    transactions:<div style={{fontSize:13,color:C.t2,lineHeight:1.7,padding:"4px 0"}}>12 pending transactions are awaiting confirmation. Click any row to view full details.</div>,
    settlements:<div style={{fontSize:13,color:C.t2,lineHeight:1.7,padding:"4px 0"}}>Next settlement: <strong>Dec 28, 14:00 WIB</strong> — Rp 4.200.000 to BCA ••4821.</div>,
    reports:<div/>,
  };

  if(variant==="pill") return (
    <div>
      <div style={{display:"flex",gap:4,padding:4,backgroundColor:C.bgM,borderRadius:8,width:"fit-content",marginBottom:16}}>
        {items.filter(i=>!i.disabled).map(i=>(
          <button key={i.id} onClick={()=>setActive(i.id)} style={{
            padding:"6px 14px",fontSize:13,fontWeight:500,borderRadius:6,border:"none",
            cursor:"pointer",transition:"all 120ms",fontFamily:"Inter,sans-serif",
            backgroundColor:active===i.id?C.bg:C.bgM,
            color:active===i.id?C.t1:C.t3,
            boxShadow:active===i.id?"0 1px 3px rgba(9,9,13,0.10)":"none"}}>
            {i.label}{i.badge&&<span style={{marginLeft:6,fontSize:11,fontWeight:700,
              backgroundColor:active===i.id?C.black:C.bdrS,color:active===i.id?"#fff":C.t3,
              padding:"1px 6px",borderRadius:9999}}>{i.badge}</span>}
          </button>
        ))}
      </div>
      <div style={{fontSize:13,color:C.t2,lineHeight:1.7}}>{tabContent[active]}</div>
    </div>
  );

  return (
    <div>
      <div style={{borderBottom:`1px solid ${C.bdr}`,display:"flex",gap:0,marginBottom:16}}>
        {items.map(i=>(
          <button key={i.id} onClick={()=>!i.disabled&&setActive(i.id)} style={{
            padding:"10px 16px",fontSize:13,fontWeight:500,border:"none",background:"none",
            cursor:i.disabled?"not-allowed":"pointer",fontFamily:"Inter,sans-serif",
            color:i.disabled?C.t4:active===i.id?C.t1:C.t3,
            borderBottom:active===i.id?`2px solid ${C.accent}`:"2px solid transparent",
            marginBottom:-1,transition:"color 100ms",display:"flex",alignItems:"center",gap:6}}>
            {i.label}
            {i.badge&&<span style={{fontSize:11,fontWeight:700,
              backgroundColor:active===i.id?C.black:C.bgM,
              color:active===i.id?"#fff":C.t3,padding:"1px 6px",borderRadius:9999}}>{i.badge}</span>}
          </button>
        ))}
      </div>
      <div style={{fontSize:13,color:C.t2,lineHeight:1.7}}>{tabContent[active]}</div>
    </div>
  );
}

// ─── MAIN APP ───────────────────────────────────────────────────────────────
export default function App() {
  const [comp, setComp] = useState("Modal / Dialog");
  const [specTab, setSpecTab] = useState("Overview");

  // Playground states
  const [modalVariant,setModalVariant]=useState("confirm");
  const [modalSize,setModalSize]=useState("md");
  const [cbState,setCbState]=useState({a:true,b:false,c:false});
  const [cbIndeterminate,setCbIndeterminate]=useState(false);
  const [cbSize,setCbSize]=useState("md");
  const [rbVal,setRbVal]=useState("instant");
  const [rbSize,setRbSize]=useState("md");
  const [tabVariant,setTabVariant]=useState("line");

  // Derived checkbox indeterminate
  const allChecked=Object.values(cbState).every(Boolean);
  const someChecked=Object.values(cbState).some(Boolean)&&!allChecked;

  const toggleAll=()=>{
    const next=!allChecked;
    setCbState({a:next,b:next,c:next});
  };

  useEffect(()=>{ setSpecTab("Overview"); },[comp]);

  return (
    <div style={{fontFamily:"Inter,-apple-system,sans-serif",backgroundColor:C.bgS,minHeight:"100vh",color:C.t1,fontSize:14}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        *{box-sizing:border-box}
        @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes toastIn{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:translateX(0)}}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-thumb{background:${C.bdr};border-radius:4px}
      `}</style>

      {/* ── HEADER ── */}
      <div style={{backgroundColor:C.black,color:"#fff",padding:"20px 32px"}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:34,height:34,backgroundColor:C.accent,borderRadius:7,display:"flex",
            alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,flexShrink:0}}>DK</div>
          <div>
            <div style={{fontWeight:700,fontSize:17,letterSpacing:"-.3px"}}>DOKU Design System</div>
            <div style={{fontSize:11,color:"#8E8E9A",marginTop:2}}>
              Modal · Toast · Checkbox · Radio · Tabs — Component Spec v0.1
            </div>
          </div>
          <div style={{marginLeft:"auto",display:"flex",gap:6,flexWrap:"wrap",justifyContent:"flex-end"}}>
            {["P0","Components 8–12 / ~20"].map(l=>(
              <span key={l} style={{fontSize:11,fontWeight:600,padding:"3px 8px",borderRadius:4,
                backgroundColor:l==="P0"?C.accent:"#1E1E26",color:"#fff"}}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── COMPONENT SELECTOR ── */}
      <div style={{backgroundColor:"#fff",borderBottom:`1px solid ${C.bdr}`,padding:"0 32px",
        display:"flex",gap:0,overflowX:"auto"}}>
        {COMP_TABS.map(t=>(
          <button key={t} onClick={()=>setComp(t)} style={{
            padding:"11px 16px",fontSize:13,fontWeight:500,border:"none",background:"none",
            cursor:"pointer",whiteSpace:"nowrap",fontFamily:"Inter,sans-serif",
            color:t===comp?C.t1:C.t3,
            borderBottom:t===comp?`2px solid ${C.accent}`:"2px solid transparent",
            marginBottom:-1}}>
            {t}
          </button>
        ))}
      </div>

      {/* ── SPEC TABS ── */}
      <div style={{backgroundColor:C.bgS,borderBottom:`1px solid ${C.bdr}`,padding:"0 32px",
        display:"flex",gap:0,overflowX:"auto"}}>
        {SPEC_TABS.map(t=>(
          <button key={t} onClick={()=>setSpecTab(t)} style={{
            padding:"9px 14px",fontSize:12,fontWeight:500,border:"none",background:"none",
            cursor:"pointer",whiteSpace:"nowrap",fontFamily:"Inter,sans-serif",
            color:t===specTab?C.t1:C.t3,
            borderBottom:t===specTab?`2px solid ${C.t1}`:"2px solid transparent",
            marginBottom:-1}}>
            {t}
          </button>
        ))}
      </div>

      <div style={{padding:"28px 32px",maxWidth:1120}}>

        {/* ══════════════════════════════════════════
            MODAL / DIALOG
        ══════════════════════════════════════════ */}
        {comp==="Modal / Dialog" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Modal / Dialog</h2>
              <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginBottom:24}}>
                Modals interrupt the user's workflow to request a decision or deliver critical information. In DOKU Dashboard, they appear for destructive actions (void, refund), data entry (add bank), and informational confirmations. Use sparingly — modals block the page and demand attention.
              </p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:28}}>
                <InfoCard icon="🔒" title="Confirm (Destructive)" desc="Void, refund, delete, revoke API key. Uses danger CTA (dark crimson). Requires explicit confirmation."/>
                <InfoCard icon="📋" title="Form Dialog" desc="Add bank account, invite user, edit settings. Contains input fields. OK/Cancel footer pattern."/>
                <InfoCard icon="ℹ️" title="Info / Alert" desc="System notices, scheduled maintenance, settlement info. Single primary action only. No cancel needed."/>
              </div>
              <Section title="Variants">
                <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12}}>
                  {[
                    {name:"Confirm",badge:"Destructive",desc:"2 actions — primary destructive + cancel. Used before irreversible actions."},
                    {name:"Form",badge:"Data entry",desc:"Scrollable body for input forms. Footer always visible. Validation inline."},
                    {name:"Info / Alert",badge:"Informational",desc:"Single action. No cancel. Used for alerts, onboarding, and notices."},
                    {name:"Fullscreen",badge:"Complex",desc:"Edge-to-edge on mobile. Used for multi-step flows like onboarding or KYC."},
                  ].map(v=>(
                    <div key={v.name} style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:14}}>
                      <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                        <span style={{fontSize:13,fontWeight:600}}>{v.name}</span>
                        <Pill label={v.badge}/>
                      </div>
                      <div style={{fontSize:12,color:C.t2,lineHeight:1.6}}>{v.desc}</div>
                    </div>
                  ))}
                </div>
              </Section>
              <Section title="Sizes">
                <div style={{border:`1px solid ${C.bdr}`,borderRadius:8,overflow:"hidden"}}>
                  <table style={{width:"100%",borderCollapse:"collapse"}}>
                    <thead><tr style={{backgroundColor:C.bgS}}>
                      {["Size","Width","Use case"].map(h=><th key={h} style={{padding:"8px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:C.t3,letterSpacing:.6,textTransform:"uppercase"}}>{h}</th>)}
                    </tr></thead>
                    <tbody>
                      {[["SM","400px","Simple confirmations, alert dialogs"],["MD","520px","Standard confirm + form modals (default)"],["LG","680px","Complex forms, data-heavy dialogs"],["Fullscreen","100%","Multi-step flows on mobile, KYC"]].map(([s,w,u],i)=>(
                        <tr key={s} style={{borderTop:`1px solid ${C.bdr}`,backgroundColor:i%2===0?C.bg:C.bgS}}>
                          <td style={{padding:"9px 14px",fontWeight:600,fontSize:13}}>{s}</td>
                          <td style={{padding:"9px 14px",fontFamily:"'JetBrains Mono',monospace",fontSize:12,color:C.accent}}>{w}</td>
                          <td style={{padding:"9px 14px",fontSize:12,color:C.t2}}>{u}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Playground</h2>
              <div style={{display:"flex",gap:32,flexWrap:"wrap",marginBottom:24}}>
                <div>
                  <div style={{fontSize:12,fontWeight:600,color:C.t2,marginBottom:8,textTransform:"uppercase",letterSpacing:.5}}>Variant</div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                    {["confirm","info","form","alert"].map(v=>(
                      <Chip key={v} label={v} active={modalVariant===v} onClick={()=>setModalVariant(v)}/>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{fontSize:12,fontWeight:600,color:C.t2,marginBottom:8,textTransform:"uppercase",letterSpacing:.5}}>Size</div>
                  <div style={{display:"flex",gap:6}}>
                    {["sm","md","lg"].map(s=>(
                      <Chip key={s} label={s.toUpperCase()} active={modalSize===s} onClick={()=>setModalSize(s)}/>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:28,
                display:"flex",alignItems:"center",justifyContent:"center",minHeight:120}}>
                <ModalDemo variant={modalVariant} size={modalSize}/>
              </div>
              <div style={{marginTop:12,padding:12,backgroundColor:"#F7F7F8",borderRadius:6,fontSize:12,color:C.t3}}>
                ↑ Click the button to launch the modal. Click outside or ✕ to dismiss.
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Anatomy</h2>
              <div style={{display:"flex",gap:24,flexWrap:"wrap",alignItems:"flex-start"}}>
                {/* Annotated diagram */}
                <div style={{border:`1px solid ${C.bdr}`,borderRadius:10,overflow:"hidden",width:320,flexShrink:0,backgroundColor:C.bg,boxShadow:"0 4px 16px rgba(9,9,13,0.08)"}}>
                  <div style={{padding:"16px 18px 0",display:"flex",alignItems:"center",gap:8}}>
                    <span style={{fontSize:18}}>⚠️</span>
                    <span style={{fontSize:14,fontWeight:700,color:C.t1}}>Confirm Void</span>
                    <button style={{marginLeft:"auto",width:24,height:24,borderRadius:5,border:`1px solid ${C.bdr}`,
                      background:"none",cursor:"pointer",color:C.t3,fontSize:13}}>✕</button>
                  </div>
                  <div style={{padding:"10px 18px 16px"}}>
                    <p style={{fontSize:12,color:C.t2,lineHeight:1.6,margin:0}}>This action cannot be undone and will trigger a refund to the customer.</p>
                  </div>
                  <div style={{borderTop:`1px solid ${C.bdr}`,padding:"12px 18px",display:"flex",justifyContent:"flex-end",gap:8}}>
                    <button style={{padding:"7px 14px",fontSize:12,border:`1px solid ${C.bdr}`,borderRadius:6,background:"none",cursor:"pointer"}}>Cancel</button>
                    <button style={{padding:"7px 14px",fontSize:12,backgroundColor:C.danger,color:"#fff",border:"none",borderRadius:6,cursor:"pointer"}}>Void</button>
                  </div>
                </div>
                {/* Annotations */}
                <div style={{flex:1,minWidth:280}}>
                  {[
                    {n:"①",name:"Overlay / Scrim",spec:"rgba(9,9,13,0.6) + blur(2px). Click to dismiss (unless modal.preventClose)."},
                    {n:"②",name:"Icon (optional)",spec:"Context icon. Emoji or Lucide icon. Danger = warning icon. Info = ℹ️."},
                    {n:"③",name:"Title",spec:"Heading M — 16px / 600. Max 1 line. Action-oriented: 'Confirm Void', not 'Are you sure?'"},
                    {n:"④",name:"Close Button",spec:"28×28px, top-right. border: bdr. Always present. Keyboard: Escape key."},
                    {n:"⑤",name:"Body",spec:"Body M — 14px / 400 / lh 1.7. Max 3 lines recommended. Scrollable if form."},
                    {n:"⑥",name:"Divider",spec:"1px solid bdr. Separates body from footer always."},
                    {n:"⑦",name:"Cancel",spec:"Secondary button. Always on the left. Label: 'Cancel' (not 'No' or 'Close')."},
                    {n:"⑧",name:"Primary CTA",spec:"Rightmost button. Destructive = B91C1C. Default = #09090D."},
                  ].map(a=>(
                    <div key={a.n} style={{display:"flex",gap:10,marginBottom:10,alignItems:"flex-start"}}>
                      <span style={{width:22,height:22,borderRadius:11,backgroundColor:C.accent,color:"#fff",
                        fontSize:11,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{a.n}</span>
                      <div>
                        <div style={{fontSize:13,fontWeight:600,color:C.t1}}>{a.name}</div>
                        <div style={{fontSize:12,color:C.t3,lineHeight:1.5}}>{a.spec}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {specTab==="States" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>States</h2>
              <Section title="Modal States">
                <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
                  {[
                    {name:"Opening",desc:"fadeUp animation: opacity 0→1 + translateY 8→0px. Duration: 180ms ease."},
                    {name:"Open",desc:"Overlay blocks page scroll. Focus trapped inside modal (accessibility). Escape key closes."},
                    {name:"Loading CTA",desc:"Primary button shows spinner, disabled state. Used for async operations like API calls."},
                    {name:"Error (inline)",desc:"Form fields show inline error state. Modal stays open. User corrects input."},
                    {name:"Closing",desc:"Same animation reversed: 150ms ease-in. Overlay fades out simultaneously."},
                    {name:"preventClose",desc:"Overlay click does NOT close. Used for critical forms (KYC, payment confirmation)."},
                  ].map(s=>(
                    <div key={s.name} style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:14}}>
                      <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{s.name}</div>
                      <div style={{fontSize:12,color:C.t2,lineHeight:1.5}}>{s.desc}</div>
                    </div>
                  ))}
                </div>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Tokens — Modal</h2>
              <TokenTable rows={[
                ["modal-overlay-bg","rgba(9,9,13,0.60)","Scrim behind modal"],
                ["modal-overlay-blur","blur(2px)","Backdrop filter"],
                ["modal-bg","#FFFFFF","Modal surface"],
                ["modal-radius","12px","radius-xl"],
                ["modal-shadow","0 20px 60px rgba(9,9,13,0.25)","Elevation"],
                ["modal-padding-x","24px","Horizontal padding"],
                ["modal-padding-y","20px","Vertical padding (header/footer)"],
                ["modal-border-divider","#E2E2E6","Header/footer divider"],
                ["modal-title-size","16px","Heading M"],
                ["modal-title-weight","700","DIN Next Pro"],
                ["modal-close-size","28px","Close button hit area"],
                ["modal-animate-in","180ms ease","fadeUp"],
                ["modal-animate-out","150ms ease-in","fadeUp reversed"],
                ["modal-width-sm","400px","Small modal"],
                ["modal-width-md","520px","Default modal"],
                ["modal-width-lg","680px","Large modal"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Do / Don't — Modal</h2>
              <DoDont
                dos={[
                  "Use action-oriented titles: 'Void Transaction', 'Add Bank Account' — not 'Are you sure?'",
                  "Place Cancel on the left, primary CTA on the right — follows natural reading order.",
                  "Use dark crimson #B91C1C for destructive CTAs, not DOKU brand red #E1251B.",
                  "Trap keyboard focus inside the modal. Support Escape key to dismiss.",
                  "Keep modal body to 3 lines max. Long content belongs in a drawer or page.",
                  "Add a scrim with blur to maintain context while blocking the background.",
                ]}
                donts={[
                  "Don't nest modals. One modal at a time. Use drawers for secondary content.",
                  "Don't use 'Yes/No' as button labels. Use specific verbs: 'Void', 'Delete', 'Confirm'.",
                  "Don't use DOKU red (#E1251B) for destructive CTAs — it reads as brand, not danger.",
                  "Don't stack multiple CTAs. Maximum 2 actions in a modal footer.",
                  "Don't use modals for success states — use Toast instead after a modal action.",
                  "Don't auto-dismiss critical modals (payment confirm, KYC). User must explicitly act.",
                ]}
              />
            </div>
          )}
        </>)}


        {/* ══════════════════════════════════════════
            TOAST / NOTIFICATION
        ══════════════════════════════════════════ */}
        {comp==="Toast / Notification" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Toast / Notification</h2>
              <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginBottom:24}}>
                Toasts are ephemeral feedback messages that appear after a user action or system event. They float above the UI and auto-dismiss. In DOKU Dashboard, toasts confirm payment processing, alert settlement failures, and surface account warnings without interrupting the merchant's workflow.
              </p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:28}}>
                {[
                  {v:"Success",ico:"✓",bg:C.sucBg,bdr:C.sucBdr,tx:C.sucTx,ex:"Payment processed"},
                  {v:"Error",ico:"✕",bg:C.errBg,bdr:C.errBdr,tx:C.errTx,ex:"Transaction failed"},
                  {v:"Warning",ico:"!",bg:C.wrnBg,bdr:C.wrnBdr,tx:C.wrnTx,ex:"KYC expires soon"},
                  {v:"Info",ico:"i",bg:C.infBg,bdr:C.infBdr,tx:C.infTx,ex:"Scheduled downtime"},
                ].map(t=>(
                  <div key={t.v} style={{backgroundColor:t.bg,border:`1px solid ${t.bdr}`,borderRadius:8,padding:12}}>
                    <div style={{fontSize:12,fontWeight:700,color:t.tx,marginBottom:4}}>{t.v}</div>
                    <div style={{fontSize:11,color:C.t2}}>{t.ex}</div>
                  </div>
                ))}
              </div>
              <Section title="Behaviour Rules">
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {[
                    ["Position","Bottom-right, 24px from edge. Stack vertically with 8px gap."],
                    ["Auto-dismiss","4.5s for success/info. 7s for warning. Error requires manual dismiss."],
                    ["Max visible","3 toasts at once. FIFO — oldest exits first when 4th arrives."],
                    ["Animation","Slide in from right (200ms ease). Fade + slide out (150ms)."],
                    ["Manual dismiss","✕ button always present. Pauses auto-dismiss on hover."],
                    ["Width","Fixed 360px. Truncate body text after 2 lines with ellipsis."],
                  ].map(([k,v])=>(
                    <div key={k} style={{display:"flex",gap:12,padding:"10px 14px",backgroundColor:C.bg,
                      border:`1px solid ${C.bdr}`,borderRadius:6}}>
                      <span style={{fontSize:12,fontWeight:600,color:C.t1,minWidth:130,flexShrink:0}}>{k}</span>
                      <span style={{fontSize:12,color:C.t2,lineHeight:1.5}}>{v}</span>
                    </div>
                  ))}
                </div>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Playground</h2>
              <p style={{fontSize:13,color:C.t2,marginBottom:20}}>Trigger toasts and watch them appear in the bottom-right corner. Hover to pause. Click ✕ to dismiss.</p>
              <ToastDemo/>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Anatomy</h2>
              <div style={{display:"flex",gap:24,flexWrap:"wrap",alignItems:"flex-start"}}>
                {/* Static visual */}
                <div style={{backgroundColor:C.sucBg,border:`1px solid ${C.sucBdr}`,borderRadius:8,padding:"12px 14px",
                  display:"flex",gap:10,alignItems:"flex-start",width:320,flexShrink:0,
                  boxShadow:"0 4px 16px rgba(9,9,13,0.10)"}}>
                  <div style={{width:22,height:22,borderRadius:"50%",backgroundColor:C.sucIco,
                    display:"flex",alignItems:"center",justifyContent:"center",
                    fontSize:11,fontWeight:700,color:"#fff",flexShrink:0}}>✓</div>
                  <div style={{flex:1}}>
                    <div style={{fontSize:13,fontWeight:600,color:C.t1,marginBottom:2}}>Payment processed</div>
                    <div style={{fontSize:12,color:C.t2,lineHeight:1.5}}>Rp 2.500.000 settled to BCA ••4821</div>
                  </div>
                  <button style={{background:"none",border:"none",cursor:"pointer",color:C.t3,fontSize:14,padding:0}}>✕</button>
                </div>
                {/* Annotations */}
                <div style={{flex:1,minWidth:280}}>
                  {[
                    {n:"①",name:"Icon badge",spec:"22px circle. Color matches variant semantic. White icon/symbol inside."},
                    {n:"②",name:"Title",spec:"Label L — 13px / 600. Max 1 line. Action result phrasing."},
                    {n:"③",name:"Description",spec:"Body S — 12px / 400. Max 2 lines. Truncate with ellipsis."},
                    {n:"④",name:"Dismiss (✕)",spec:"14px icon. Always present. Clicking stops auto-dismiss timer."},
                    {n:"⑤",name:"Progress bar (opt.)",spec:"Bottom edge, accent color. Animates down over dismiss duration."},
                    {n:"⑥",name:"Container",spec:"Fixed 360px wide. radius-lg (8px). Semantic bg + border. Shadow-md."},
                  ].map(a=>(
                    <div key={a.n} style={{display:"flex",gap:10,marginBottom:10}}>
                      <span style={{width:22,height:22,borderRadius:11,backgroundColor:C.accent,color:"#fff",
                        fontSize:11,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{a.n}</span>
                      <div>
                        <div style={{fontSize:13,fontWeight:600}}>{a.name}</div>
                        <div style={{fontSize:12,color:C.t3,lineHeight:1.5}}>{a.spec}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {specTab==="States" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>States</h2>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
                {[
                  {name:"Enter",desc:"toastIn: slideX(16px)→0 + opacity 0→1. Duration 200ms ease."},
                  {name:"Visible",desc:"Static. Auto-dismiss timer running. Progress bar animating if enabled."},
                  {name:"Hover pause",desc:"Mouse enter suspends the auto-dismiss countdown. Resumes on mouse leave."},
                  {name:"Exit (auto)",desc:"Fade + slideX after timeout. 150ms ease-in."},
                  {name:"Exit (manual)",desc:"Same animation triggered by ✕ click."},
                  {name:"Stacked (3 max)",desc:"New toast pushes older ones up. 4th arrival removes bottom-most."},
                ].map(s=>(
                  <div key={s.name} style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:14}}>
                    <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{s.name}</div>
                    <div style={{fontSize:12,color:C.t2,lineHeight:1.5}}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Tokens — Toast</h2>
              <TokenTable rows={[
                ["toast-width","360px","Fixed width"],
                ["toast-radius","8px","radius-lg"],
                ["toast-shadow","0 4px 16px rgba(9,9,13,0.10)","Elevation"],
                ["toast-padding","12px 14px","Inner padding"],
                ["toast-gap","8px","Stack gap between toasts"],
                ["toast-icon-size","22px","Status icon circle"],
                ["toast-title-size","13px","Label L"],
                ["toast-title-weight","600","Semi-bold"],
                ["toast-desc-size","12px","Body S"],
                ["toast-position-bottom","24px","From viewport bottom"],
                ["toast-position-right","24px","From viewport right"],
                ["toast-duration-success","4500ms","Auto-dismiss"],
                ["toast-duration-warning","7000ms","Auto-dismiss"],
                ["toast-duration-error","∞","Manual dismiss only"],
                ["toast-animate-in","200ms ease","Enter"],
                ["toast-animate-out","150ms ease-in","Exit"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Do / Don't — Toast</h2>
              <DoDont
                dos={[
                  "Use success toast after modal actions complete (e.g. 'Void successful').",
                  "Require manual dismiss for error toasts — merchants must not miss payment failures.",
                  "Keep titles under 5 words. Descriptions under 2 lines.",
                  "Pause auto-dismiss on hover — merchant may be reading a long description.",
                  "Use specific amounts and IDs in descriptions: 'Rp 2.500.000 to BCA ••4821'.",
                  "Stack max 3. Discard oldest automatically when a 4th arrives.",
                ]}
                donts={[
                  "Don't use toast for errors that require user action — use inline errors or modals.",
                  "Don't auto-dismiss error toasts. Errors need acknowledgement.",
                  "Don't put actionable buttons in toasts (e.g. 'Undo'). DOKU toasts are informational only.",
                  "Don't use toast for loading states — use button spinner or skeleton.",
                  "Don't position toasts bottom-center on desktop — it conflicts with the navigation.",
                  "Don't stack more than 3 — it creates visual noise on small screens.",
                ]}
              />
            </div>
          )}
        </>)}


        {/* ══════════════════════════════════════════
            CHECKBOX
        ══════════════════════════════════════════ */}
        {comp==="Checkbox" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Checkbox</h2>
              <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginBottom:24}}>
                Checkboxes allow users to select one or more options from a set. In DOKU Dashboard they appear in bulk-action table rows, filter panels, permission settings, and multi-option forms. The indeterminate state is critical for "select all" patterns in data tables.
              </p>
              <Section title="Variants">
                <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12}}>
                  {[
                    {name:"Default",desc:"Standalone checkbox. Used in forms and filter panels."},
                    {name:"With description",desc:"Label + helper text. Used for permission toggles with context."},
                    {name:"Indeterminate",desc:"Dash (−) state. Used for 'Select all' when partial rows are checked."},
                    {name:"Group / List",desc:"Vertical stack of checkboxes with a group label. Used in filter drawers."},
                  ].map(v=>(
                    <div key={v.name} style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:14}}>
                      <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{v.name}</div>
                      <div style={{fontSize:12,color:C.t2,lineHeight:1.6}}>{v.desc}</div>
                    </div>
                  ))}
                </div>
              </Section>
              <Section title="Sizes">
                <div style={{display:"flex",gap:28,alignItems:"center",padding:"16px 20px",
                  backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8}}>
                  <CheckboxItem label="Small (14px)" checked size="sm"/>
                  <CheckboxItem label="Medium / Default (16px)" checked size="md"/>
                  <CheckboxItem label="Large (20px)" checked size="lg"/>
                </div>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Playground</h2>
              <div style={{display:"flex",gap:24,flexWrap:"wrap",marginBottom:24}}>
                <div>
                  <div style={{fontSize:12,fontWeight:600,color:C.t2,marginBottom:8,textTransform:"uppercase",letterSpacing:.5}}>Size</div>
                  <div style={{display:"flex",gap:6}}>
                    {["sm","md","lg"].map(s=>(
                      <Chip key={s} label={s.toUpperCase()} active={cbSize===s} onClick={()=>setCbSize(s)}/>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:24}}>
                <div style={{fontSize:12,fontWeight:600,color:C.t3,marginBottom:16,textTransform:"uppercase",letterSpacing:.5}}>
                  Select all pattern (with indeterminate)
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:12}}>
                  <CheckboxItem
                    label="Select all transactions"
                    checked={allChecked}
                    indeterminate={someChecked}
                    size={cbSize}
                    onChange={toggleAll}
                  />
                  <div style={{borderLeft:`2px solid ${C.bdr}`,marginLeft:cbSize==="sm"?7:cbSize==="lg"?10:8,paddingLeft:16,display:"flex",flexDirection:"column",gap:10}}>
                    <CheckboxItem label="TRX-2024-001 — Rp 1.200.000" checked={cbState.a} size={cbSize} onChange={()=>setCbState(s=>({...s,a:!s.a}))}/>
                    <CheckboxItem label="TRX-2024-002 — Rp 450.000" checked={cbState.b} size={cbSize} onChange={()=>setCbState(s=>({...s,b:!s.b}))}/>
                    <CheckboxItem label="TRX-2024-003 — Rp 3.100.000" checked={cbState.c} size={cbSize} onChange={()=>setCbState(s=>({...s,c:!s.c}))}/>
                  </div>
                </div>
                <div style={{marginTop:20,borderTop:`1px solid ${C.bdr}`,paddingTop:16,display:"flex",flexDirection:"column",gap:12}}>
                  <div style={{fontSize:12,fontWeight:600,color:C.t3,textTransform:"uppercase",letterSpacing:.5,marginBottom:4}}>States</div>
                  <CheckboxItem label="Unchecked" checked={false} size={cbSize} onChange={()=>{}}/>
                  <CheckboxItem label="Checked" checked={true} size={cbSize} onChange={()=>{}}/>
                  <CheckboxItem label="Indeterminate" checked={false} indeterminate={true} size={cbSize} onChange={()=>{}}/>
                  <CheckboxItem label="Disabled (unchecked)" checked={false} disabled size={cbSize} onChange={()=>{}}/>
                  <CheckboxItem label="Disabled (checked)" checked={true} disabled size={cbSize} onChange={()=>{}}/>
                  <CheckboxItem label="With description text" desc="This gives the user access to refund transactions on this account." checked={cbState.a} size={cbSize} onChange={()=>setCbState(s=>({...s,a:!s.a}))}/>
                </div>
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Anatomy</h2>
              <div style={{display:"flex",gap:24,flexWrap:"wrap",alignItems:"flex-start"}}>
                <div style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:20,width:240,flexShrink:0}}>
                  <CheckboxItem label="Allow refunds" desc="Enables issuing full or partial refunds" checked={true}/>
                </div>
                <div style={{flex:1,minWidth:280}}>
                  {[
                    {n:"①",name:"Control (box)",spec:"16×16px (md). border-radius: 4px. Border: 2px solid. Checked → bg #09090D, border #09090D."},
                    {n:"②",name:"Check mark",spec:"White ✓ icon. Font-size = box - 6px. Bold weight. Centered."},
                    {n:"③",name:"Indeterminate dash",spec:"White − icon. Same sizing. Used for partial-selection 'select all' state."},
                    {n:"④",name:"Label",spec:"14px / 500. Clickable — clicking label toggles checkbox. gap: 10px from control."},
                    {n:"⑤",name:"Description",spec:"12px / 400, color: t3. Renders below label. Not part of the click target for label-only alignment."},
                    {n:"⑥",name:"Focus ring",spec:"2px offset ring, #09090D. Keyboard navigation. Not shown on mouse click."},
                  ].map(a=>(
                    <div key={a.n} style={{display:"flex",gap:10,marginBottom:10}}>
                      <span style={{width:22,height:22,borderRadius:11,backgroundColor:C.accent,color:"#fff",
                        fontSize:11,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{a.n}</span>
                      <div>
                        <div style={{fontSize:13,fontWeight:600}}>{a.name}</div>
                        <div style={{fontSize:12,color:C.t3,lineHeight:1.5}}>{a.spec}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {specTab==="States" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>States</h2>
              <div style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:20,display:"flex",flexWrap:"wrap",gap:24}}>
                {[
                  {label:"Unchecked",checked:false,indeterminate:false,disabled:false},
                  {label:"Checked",checked:true,indeterminate:false,disabled:false},
                  {label:"Indeterminate",checked:false,indeterminate:true,disabled:false},
                  {label:"Disabled unchecked",checked:false,indeterminate:false,disabled:true},
                  {label:"Disabled checked",checked:true,indeterminate:false,disabled:true},
                ].map(s=>(
                  <div key={s.label} style={{display:"flex",flexDirection:"column",gap:6,alignItems:"flex-start"}}>
                    <CheckboxItem label={s.label} {...s} onChange={()=>{}}/>
                    <span style={{fontSize:10,color:C.t4,marginLeft:26}}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Tokens — Checkbox</h2>
              <TokenTable rows={[
                ["checkbox-size-sm","14px","Small"],
                ["checkbox-size-md","16px","Default"],
                ["checkbox-size-lg","20px","Large"],
                ["checkbox-radius","4px","radius-sm"],
                ["checkbox-border","2px solid #C8C8CF","Unchecked border"],
                ["checkbox-border-checked","2px solid #09090D","Checked border"],
                ["checkbox-bg-unchecked","transparent","Unchecked fill"],
                ["checkbox-bg-checked","#09090D","Checked fill"],
                ["checkbox-icon-color","#FFFFFF","Checkmark/dash color"],
                ["checkbox-label-size","14px","Label M"],
                ["checkbox-label-weight","500","Medium"],
                ["checkbox-desc-size","12px","Description size"],
                ["checkbox-desc-color","#8E8E9A","t3"],
                ["checkbox-gap","10px","Control ↔ label gap"],
                ["checkbox-opacity-disabled","0.45","Disabled state"],
                ["checkbox-transition","120ms","Bg/border transition"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Do / Don't — Checkbox</h2>
              <DoDont
                dos={[
                  "Use checkboxes for multi-select. Use radio for single-select from a group.",
                  "Always implement the indeterminate state for 'select all' in data tables.",
                  "Make the entire label (and description) area clickable, not just the box.",
                  "Align checkboxes to the top of the label when description text wraps.",
                  "Use consistent vertical spacing (12–16px) between checkbox items in a group.",
                  "Show descriptive helper text for permission checkboxes — consequences matter.",
                ]}
                donts={[
                  "Don't use checkboxes for a single yes/no toggle — use a Switch/Toggle instead.",
                  "Don't use checkboxes for mutually exclusive options — use Radio.",
                  "Don't change checkbox color to DOKU red — checked state uses #09090D always.",
                  "Don't place checkboxes in a horizontal row when there are more than 3 options.",
                  "Don't skip the indeterminate state in table implementations — it's critical for UX.",
                  "Don't use checkbox groups without a group label above them.",
                ]}
              />
            </div>
          )}
        </>)}


        {/* ══════════════════════════════════════════
            RADIO
        ══════════════════════════════════════════ */}
        {comp==="Radio" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Radio Button</h2>
              <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginBottom:24}}>
                Radio buttons allow users to select exactly one option from a set. In DOKU Dashboard they appear in payment method selection, settlement schedule config, notification preferences, and any mutually exclusive choice. Always group 2+ options — a single radio is meaningless.
              </p>
              <Section title="Variants">
                <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12}}>
                  {[
                    {name:"Default group",desc:"Vertical stack of 2–5 options. Most common usage in DOKU forms."},
                    {name:"With description",desc:"Each option has a label and supporting text. Payment method selection."},
                    {name:"Card radio",desc:"Full card becomes selectable. Used for settlement schedule or plan selection."},
                    {name:"Inline / Horizontal",desc:"2–3 options side by side. Use only when options are very short labels."},
                  ].map(v=>(
                    <div key={v.name} style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:14}}>
                      <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{v.name}</div>
                      <div style={{fontSize:12,color:C.t2,lineHeight:1.6}}>{v.desc}</div>
                    </div>
                  ))}
                </div>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Playground</h2>
              <div style={{display:"flex",gap:24,flexWrap:"wrap",marginBottom:24}}>
                <div>
                  <div style={{fontSize:12,fontWeight:600,color:C.t2,marginBottom:8,textTransform:"uppercase",letterSpacing:.5}}>Size</div>
                  <div style={{display:"flex",gap:6}}>
                    {["sm","md","lg"].map(s=>(
                      <Chip key={s} label={s.toUpperCase()} active={rbSize===s} onClick={()=>setRbSize(s)}/>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:24,display:"flex",flexDirection:"column",gap:24}}>
                {/* Basic group */}
                <div>
                  <div style={{fontSize:12,fontWeight:600,color:C.t3,textTransform:"uppercase",letterSpacing:.5,marginBottom:12}}>Settlement Schedule</div>
                  <div style={{display:"flex",flexDirection:"column",gap:10}}>
                    {[
                      {val:"instant",label:"Instant Settlement",desc:"Funds arrive within 1 hour. Additional 0.3% fee applies."},
                      {val:"daily",label:"Daily Settlement",desc:"Funds arrive next business day at 14:00 WIB. No additional fee."},
                      {val:"weekly",label:"Weekly Settlement",desc:"Funds arrive every Monday. Recommended for low-volume merchants."},
                    ].map(o=>(
                      <RadioItem key={o.val} value={o.val} label={o.label} desc={o.desc}
                        checked={rbVal===o.val} size={rbSize} onChange={()=>setRbVal(o.val)}/>
                    ))}
                  </div>
                </div>
                {/* States */}
                <div style={{borderTop:`1px solid ${C.bdr}`,paddingTop:20}}>
                  <div style={{fontSize:12,fontWeight:600,color:C.t3,textTransform:"uppercase",letterSpacing:.5,marginBottom:12}}>States</div>
                  <div style={{display:"flex",gap:24,flexWrap:"wrap"}}>
                    <RadioItem label="Unchecked" checked={false} size={rbSize} onChange={()=>{}}/>
                    <RadioItem label="Checked" checked={true} size={rbSize} onChange={()=>{}}/>
                    <RadioItem label="Disabled" checked={false} disabled size={rbSize} onChange={()=>{}}/>
                    <RadioItem label="Disabled checked" checked={true} disabled size={rbSize} onChange={()=>{}}/>
                  </div>
                </div>
                {/* Card radio */}
                <div style={{borderTop:`1px solid ${C.bdr}`,paddingTop:20}}>
                  <div style={{fontSize:12,fontWeight:600,color:C.t3,textTransform:"uppercase",letterSpacing:.5,marginBottom:12}}>Card Radio variant</div>
                  <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                    {[
                      {val:"bca",label:"BCA Transfer",sub:"Bank Central Asia"},
                      {val:"qris",label:"QRIS",sub:"All e-wallets"},
                      {val:"va",label:"Virtual Account",sub:"14 banks supported"},
                    ].map(o=>(
                      <div key={o.val} onClick={()=>setRbVal(o.val)}
                        style={{border:`2px solid ${rbVal===o.val?C.black:C.bdr}`,
                          borderRadius:8,padding:"12px 16px",cursor:"pointer",
                          backgroundColor:rbVal===o.val?"#F7F7F8":C.bg,
                          transition:"all 120ms",minWidth:140}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                          <div style={{width:14,height:14,borderRadius:"50%",
                            border:`2px solid ${rbVal===o.val?C.black:C.bdrS}`,
                            display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                            {rbVal===o.val&&<div style={{width:6,height:6,borderRadius:"50%",backgroundColor:C.black}}/>}
                          </div>
                          <span style={{fontSize:13,fontWeight:600,color:C.t1}}>{o.label}</span>
                        </div>
                        <div style={{fontSize:11,color:C.t3,marginLeft:22}}>{o.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Anatomy</h2>
              <div style={{display:"flex",gap:24,flexWrap:"wrap",alignItems:"flex-start"}}>
                <div style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:20,width:240,flexShrink:0}}>
                  <RadioItem label="Daily Settlement" desc="Next business day, 14:00 WIB" checked={true}/>
                </div>
                <div style={{flex:1,minWidth:280}}>
                  {[
                    {n:"①",name:"Control (circle)",spec:"16px diameter (md). border-radius: 50%. 2px border. Circle not rounded-square."},
                    {n:"②",name:"Inner dot",spec:"8px circle (md), bg #09090D. Visible only when checked. Centered via flex."},
                    {n:"③",name:"Label",spec:"14px / 500. Full row is click target. gap: 10px from control."},
                    {n:"④",name:"Description",spec:"12px / 400, color t3. Renders below label."},
                    {n:"⑤",name:"Focus ring",spec:"2px offset ring #09090D on keyboard nav. Not shown on mouse click."},
                    {n:"⑥",name:"Group label",spec:"12px / 700 / uppercase / t3. Shown above the radio group. Not part of radio itself."},
                  ].map(a=>(
                    <div key={a.n} style={{display:"flex",gap:10,marginBottom:10}}>
                      <span style={{width:22,height:22,borderRadius:11,backgroundColor:C.accent,color:"#fff",
                        fontSize:11,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{a.n}</span>
                      <div>
                        <div style={{fontSize:13,fontWeight:600}}>{a.name}</div>
                        <div style={{fontSize:12,color:C.t3,lineHeight:1.5}}>{a.spec}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {specTab==="States" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>States</h2>
              <div style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:20,display:"flex",gap:24,flexWrap:"wrap"}}>
                {[
                  {label:"Unchecked",checked:false,disabled:false},
                  {label:"Checked",checked:true,disabled:false},
                  {label:"Disabled",checked:false,disabled:true},
                  {label:"Disabled checked",checked:true,disabled:true},
                ].map(s=>(
                  <div key={s.label} style={{display:"flex",flexDirection:"column",gap:6}}>
                    <RadioItem {...s} onChange={()=>{}}/>
                    <span style={{fontSize:10,color:C.t4,marginLeft:26}}>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Tokens — Radio</h2>
              <TokenTable rows={[
                ["radio-size-sm","14px","Small"],
                ["radio-size-md","16px","Default"],
                ["radio-size-lg","20px","Large"],
                ["radio-border","2px solid #C8C8CF","Unchecked"],
                ["radio-border-checked","2px solid #09090D","Checked"],
                ["radio-dot-size-md","8px","Inner dot (md)"],
                ["radio-dot-color","#09090D","Checked dot"],
                ["radio-label-size","14px","14px / 500"],
                ["radio-label-weight","500","Medium"],
                ["radio-desc-size","12px","Body S"],
                ["radio-desc-color","#8E8E9A","t3"],
                ["radio-gap","10px","Control ↔ label"],
                ["radio-opacity-disabled","0.45","Disabled"],
                ["radio-card-border-active","2px solid #09090D","Card variant selected"],
                ["radio-card-bg-active","#F7F7F8","Card variant selected bg"],
                ["radio-transition","120ms","Transition"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Do / Don't — Radio</h2>
              <DoDont
                dos={[
                  "Always group 2 or more radio buttons — a solo radio is meaningless.",
                  "Pre-select the most common/recommended option as the default.",
                  "Use the Card Radio variant when options need visual weight (payment methods).",
                  "Make the full label (and description) row a click target, not just the circle.",
                  "Always use a group label above radio groups to explain what's being selected.",
                  "Use radio for mutually exclusive choices — only one can ever be selected.",
                ]}
                donts={[
                  "Don't use radio when users might want to select multiple options — use Checkbox.",
                  "Don't use more than 5 radio options — use a Select dropdown instead.",
                  "Don't change the inner dot color to DOKU red — it suggests danger/error.",
                  "Don't allow deselecting a radio by clicking it again — use Checkbox for optional.",
                  "Don't use horizontal radio layout for more than 3 options.",
                  "Don't use radio without a visible group label — users need context.",
                ]}
              />
            </div>
          )}
        </>)}


        {/* ══════════════════════════════════════════
            TABS (UI PATTERN)
        ══════════════════════════════════════════ */}
        {comp==="Tabs (UI Pattern)" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Tabs</h2>
              <p style={{color:C.t2,fontSize:14,lineHeight:1.7,maxWidth:700,marginBottom:24}}>
                Tabs organize related content into navigable sections without a full page reload. In DOKU Dashboard they appear as top-level page navigation (transaction overview / detail) and section switchers within cards (Overview / Transactions / Settlements). Two visual variants serve different contexts.
              </p>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:28}}>
                <div style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:16}}>
                  <div style={{fontSize:12,fontWeight:700,color:C.t3,letterSpacing:.5,textTransform:"uppercase",marginBottom:10}}>Line variant</div>
                  <TabsDemo variant="line"/>
                  <div style={{marginTop:12,fontSize:12,color:C.t3}}>Red underline indicator. Used for page-level and card-section navigation. Matches the design system header tabs.</div>
                </div>
                <div style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:16}}>
                  <div style={{fontSize:12,fontWeight:700,color:C.t3,letterSpacing:.5,textTransform:"uppercase",marginBottom:10}}>Pill variant</div>
                  <TabsDemo variant="pill"/>
                  <div style={{marginTop:12,fontSize:12,color:C.t3}}>Segmented pill on a muted background. Used inside cards and compact UI sections. Floating white pill = active.</div>
                </div>
              </div>
              <Section title="When to use which">
                <div style={{border:`1px solid ${C.bdr}`,borderRadius:8,overflow:"hidden"}}>
                  <table style={{width:"100%",borderCollapse:"collapse"}}>
                    <thead><tr style={{backgroundColor:C.bgS}}>
                      {["Variant","When to use","Example in DOKU"].map(h=><th key={h} style={{padding:"8px 14px",textAlign:"left",fontSize:11,fontWeight:700,color:C.t3,letterSpacing:.6,textTransform:"uppercase"}}>{h}</th>)}
                    </tr></thead>
                    <tbody>
                      {[
                        ["Line","Page-level or section-level navigation with many tabs (4+)","Transaction detail tabs: Overview / Timeline / Settlement / Logs"],
                        ["Pill","Compact in-card toggle between 2–4 views","Payment method filter: All / Card / QRIS / VA"],
                      ].map(([v,w,e],i)=>(
                        <tr key={v} style={{borderTop:`1px solid ${C.bdr}`,backgroundColor:i%2===0?C.bg:C.bgS}}>
                          <td style={{padding:"9px 14px",fontWeight:600,fontSize:13}}>{v}</td>
                          <td style={{padding:"9px 14px",fontSize:12,color:C.t2}}>{w}</td>
                          <td style={{padding:"9px 14px",fontSize:12,color:C.t3}}>{e}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Playground</h2>
              <div style={{marginBottom:20}}>
                <div style={{fontSize:12,fontWeight:600,color:C.t2,marginBottom:8,textTransform:"uppercase",letterSpacing:.5}}>Variant</div>
                <div style={{display:"flex",gap:6}}>
                  <Chip label="Line" active={tabVariant==="line"} onClick={()=>setTabVariant("line")}/>
                  <Chip label="Pill" active={tabVariant==="pill"} onClick={()=>setTabVariant("pill")}/>
                </div>
              </div>
              <div style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:24}}>
                <TabsDemo variant={tabVariant}/>
              </div>
              <div style={{marginTop:8,fontSize:12,color:C.t3}}>
                Note: "Reports" tab is disabled — hover shows not-allowed cursor.
                Badge count on "Transactions" updates the active tab's badge style.
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Anatomy — Line variant</h2>
              <div style={{display:"flex",gap:24,flexWrap:"wrap",alignItems:"flex-start"}}>
                <div style={{border:`1px solid ${C.bdr}`,borderRadius:8,padding:16,width:380,flexShrink:0,backgroundColor:C.bg}}>
                  <TabsDemo variant="line"/>
                </div>
                <div style={{flex:1,minWidth:280}}>
                  {[
                    {n:"①",name:"Tab list container",spec:"Border-bottom: 1px solid bdr. Hosts all tab items. Overflows horizontally on mobile."},
                    {n:"②",name:"Tab item",spec:"padding: 10px 16px. fontSize: 13px / 500. cursor: pointer. Transition: color 100ms."},
                    {n:"③",name:"Active indicator",spec:"2px solid #E1251B bottom border. marginBottom: -1px to overlap container border."},
                    {n:"④",name:"Active label",spec:"color: #09090D (t1). Default: #8E8E9A (t3)."},
                    {n:"⑤",name:"Badge / count",spec:"11px pill. Active tab: bg #09090D, text white. Inactive: bg bgM, text t3."},
                    {n:"⑥",name:"Disabled tab",spec:"color: t4 (#C8C8CF). cursor: not-allowed. Non-interactive."},
                    {n:"⑦",name:"Tab panel",spec:"Content area below tab list. No fixed height. Padding: 16px 0 top only."},
                  ].map(a=>(
                    <div key={a.n} style={{display:"flex",gap:10,marginBottom:10}}>
                      <span style={{width:22,height:22,borderRadius:11,backgroundColor:C.accent,color:"#fff",
                        fontSize:11,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{a.n}</span>
                      <div>
                        <div style={{fontSize:13,fontWeight:600}}>{a.name}</div>
                        <div style={{fontSize:12,color:C.t3,lineHeight:1.5}}>{a.spec}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {specTab==="States" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>States</h2>
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
                {[
                  {name:"Default",desc:"Inactive tabs: color t3. No underline. Cursor pointer."},
                  {name:"Active",desc:"Label: t1. Red underline indicator (2px). marginBottom -1px to bleed over border."},
                  {name:"Hover",desc:"Inactive tabs: color t2. No indicator. Transition 100ms."},
                  {name:"Disabled",desc:"color t4 (#C8C8CF). cursor not-allowed. onClick has no effect."},
                  {name:"With badge",desc:"Count pill updates color based on active/inactive state."},
                  {name:"Overflow (mobile)",desc:"Horizontal scroll. No gradient fade — tabs are sticky enough to show partial."},
                ].map(s=>(
                  <div key={s.name} style={{backgroundColor:C.bg,border:`1px solid ${C.bdr}`,borderRadius:8,padding:14}}>
                    <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{s.name}</div>
                    <div style={{fontSize:12,color:C.t2,lineHeight:1.5}}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Tokens — Tabs</h2>
              <TokenTable rows={[
                ["tab-padding","10px 16px","Tab item padding"],
                ["tab-font-size","13px","Label font size"],
                ["tab-font-weight","500","Medium"],
                ["tab-color-default","#8E8E9A","Inactive label color"],
                ["tab-color-active","#09090D","Active label color"],
                ["tab-color-disabled","#C8C8CF","Disabled label color"],
                ["tab-color-hover","#52525E","Hover label color"],
                ["tab-indicator-color","#E1251B","Active underline — brand accent"],
                ["tab-indicator-height","2px","Bottom border thickness"],
                ["tab-indicator-offset","-1px","Bleeds over container border"],
                ["tab-container-border","1px solid #E2E2E6","Bottom border"],
                ["tab-badge-bg-active","#09090D","Badge on active tab"],
                ["tab-badge-bg-default","#F0F0F2","Badge on inactive tab"],
                ["tab-badge-font-size","11px","Badge text"],
                ["tab-pill-bg","#F0F0F2","Pill variant track"],
                ["tab-pill-active-bg","#FFFFFF","Pill active item"],
                ["tab-pill-active-shadow","0 1px 3px rgba(9,9,13,0.10)","Pill active elevation"],
                ["tab-pill-radius","6px","Pill item border radius"],
                ["tab-pill-padding","6px 14px","Pill item padding"],
                ["tab-transition","100ms","Color transition"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:16}}>Do / Don't — Tabs</h2>
              <DoDont
                dos={[
                  "Use Line tabs for page-level navigation with 3–6 sections.",
                  "Use Pill tabs inside cards and compact sections (2–4 options).",
                  "Show a badge count on tabs with dynamic data (e.g. pending items).",
                  "Keep tab labels short: 1–2 words. 'Transactions' not 'All Transactions'.",
                  "Preserve the active tab state when navigating away and returning.",
                  "Allow horizontal scroll on mobile — don't hide tabs behind a dropdown.",
                ]}
                donts={[
                  "Don't use more than 6 tabs in a line group. Use a Select or sidebar instead.",
                  "Don't mix Line and Pill tabs on the same page level.",
                  "Don't use tabs for steps in a flow — use a Stepper component instead.",
                  "Don't change the active indicator color — #E1251B is the brand anchor on tabs.",
                  "Don't use tabs to toggle settings on/off — use a Toggle/Switch instead.",
                  "Don't nest tabs inside tabs — it creates severe cognitive overload.",
                ]}
              />
            </div>
          )}
        </>)}

      </div>
    </div>
  );
}
