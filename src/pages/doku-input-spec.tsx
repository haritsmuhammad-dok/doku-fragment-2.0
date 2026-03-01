import { useState } from "react";

const lightT = {
  bgBase:"#FFFFFF", bgSubtle:"#F7F7F8", bgMuted:"#F0F0F2",
  textPrimary:"#09090D", textSecondary:"#52525E", textTertiary:"#8E8E9A",
  textDisabled:"#C8C8CF", textPlaceholder:"#ABABB5",
  borderDefault:"#E2E2E6", borderStrong:"#C8C8CF", borderFocus:"#09090D",
  successBorder:"#4AB98A", successText:"#005535", successBg:"#F0FBF6",
  warningBorder:"#FFD24A", warningText:"#734A00", warningBg:"#FFFBF0",
  dangerBorder:"#B91C1C",  dangerText:"#7F1D1D",  dangerBg:"#FEF2F2",
  dokulRed:"#E1251B",
};
const darkT = {
  bgBase:"#09090D", bgSubtle:"#13131A", bgMuted:"#1E1E26",
  textPrimary:"#F0F0F2", textSecondary:"#8E8E9A", textTertiary:"#6E6E7C",
  textDisabled:"#363640", textPlaceholder:"#52525E",
  borderDefault:"#2C2C36", borderStrong:"#363640", borderFocus:"#F0F0F2",
  successBorder:"#008856", successText:"#8DD5B5", successBg:"#001510",
  warningBorder:"#FFD24A", warningText:"#FFE48A", warningBg:"#281800",
  dangerBorder:"#991B1B",  dangerText:"#FCA5A5",  dangerBg:"#2D0A0A",
  dokulRed:"#F76B68",
};

const webSizes = {
  sm:{ h:32, px:10, py:6,  fs:13, lfs:12, hfs:11, isz:14, r:6 },
  md:{ h:40, px:12, py:10, fs:14, lfs:13, hfs:12, isz:16, r:6 },
  lg:{ h:48, px:14, py:12, fs:16, lfs:14, hfs:13, isz:18, r:8 },
};
const mobSizes = {
  sm:{ h:40, px:12, fs:14, r:8  },
  md:{ h:48, px:14, fs:16, r:8  },
  lg:{ h:56, px:16, fs:16, r:10 },
};

const TABS = ["Overview","Anatomy","Variants","States","Validation","Dark Mode","Mobile","Tokens","Figma Guide"];

function Input({ label, placeholder="Enter value", helper, size="md", state="default",
  leadIcon, trailIcon, trailText, optional, required, dark, prefix, suffix }) {
  const T = dark ? darkT : lightT;
  const s = webSizes[size];
  const disabled = state==="disabled", error=state==="error",
        success=state==="success", warning=state==="warning",
        focus=state==="focus", filled=state==="filled";

  const border = error ? T.dangerBorder : success ? T.successBorder
    : warning ? T.warningBorder : focus ? T.borderFocus : T.borderDefault;
  const bg     = disabled ? T.bgMuted : T.bgBase;
  const shadow = focus ? "0 0 0 3px rgba(9,9,13,0.10)" : "none";
  const hColor = error ? T.dangerText : success ? T.successText
    : warning ? T.warningText : T.textTertiary;

  const StatusIco = () => {
    if (error)   return <svg width={s.isz} height={s.isz} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke={T.dangerBorder} strokeWidth="1.5"/><path d="M8 5v3.5M8 11h.01" stroke={T.dangerBorder} strokeWidth="1.5" strokeLinecap="round"/></svg>;
    if (success) return <svg width={s.isz} height={s.isz} viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke={T.successBorder} strokeWidth="1.5"/><path d="M5 8l2.5 2.5L11 5.5" stroke={T.successBorder} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
    if (warning) return <svg width={s.isz} height={s.isz} viewBox="0 0 16 16" fill="none"><path d="M8 2L14.5 13.5H1.5L8 2z" stroke={T.warningBorder} strokeWidth="1.5" strokeLinejoin="round"/><path d="M8 6v3M8 11h.01" stroke={T.warningBorder} strokeWidth="1.5" strokeLinecap="round"/></svg>;
    return null;
  };
  const LeadIco = () => <svg width={s.isz} height={s.isz} viewBox="0 0 16 16" fill="none"><circle cx="6.5" cy="6.5" r="4" stroke={T.textTertiary} strokeWidth="1.5"/><path d="M11 11l2.5 2.5" stroke={T.textTertiary} strokeWidth="1.5" strokeLinecap="round"/></svg>;
  const TrailIco = () => <svg width={s.isz} height={s.isz} viewBox="0 0 16 16" fill="none"><path d="M4 6l4 4 4-4" stroke={T.textTertiary} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;

  const prefixW = prefix ? prefix.length * 8 + s.px * 2 : 0;
  const suffixW = suffix ? suffix.length * 8 + s.px * 2 : 0;

  return (
    <div style={{display:"flex",flexDirection:"column",gap:4,width:"100%",fontFamily:"'Inter',sans-serif"}}>
      {label && (
        <div style={{display:"flex",alignItems:"center",gap:4}}>
          <span style={{fontSize:s.lfs,fontWeight:500,color:disabled?T.textDisabled:T.textSecondary}}>{label}</span>
          {required && <span style={{fontSize:s.lfs-1,color:T.dokulRed,fontWeight:700}}>*</span>}
          {optional && <span style={{fontSize:s.lfs-1,color:T.textTertiary}}>(optional)</span>}
        </div>
      )}
      <div style={{position:"relative",display:"flex",alignItems:"stretch"}}>
        {prefix && (
          <div style={{display:"flex",alignItems:"center",backgroundColor:T.bgMuted,border:"1px solid "+border,borderRight:"none",borderRadius:s.r+"px 0 0 "+s.r+"px",padding:"0 "+s.px+"px",fontSize:s.fs,color:T.textSecondary,whiteSpace:"nowrap",flexShrink:0}}>
            {prefix}
          </div>
        )}
        <div style={{
          flex:1, display:"flex", alignItems:"center", gap:8,
          minHeight:s.h, padding:s.py+"px "+s.px+"px",
          paddingLeft: leadIcon ? s.px+s.isz+8+"px" : s.px+"px",
          paddingRight: (error||success||warning||trailIcon||trailText) ? s.px+s.isz+8+"px" : s.px+"px",
          backgroundColor:bg, border:"1px solid "+border,
          borderLeft: prefix ? "none" : "1px solid "+border,
          borderRight: suffix ? "none" : "1px solid "+border,
          borderRadius: prefix && suffix ? 0 : prefix ? "0 "+s.r+"px "+s.r+"px 0" : suffix ? s.r+"px 0 0 "+s.r+"px" : s.r+"px",
          boxShadow:shadow, boxSizing:"border-box",
          transition:"border-color 150ms,box-shadow 150ms", position:"relative",
        }}>
          {leadIcon && <div style={{position:"absolute",left:s.px}}><LeadIco/></div>}
          <span style={{fontSize:s.fs,color:(filled||focus)?T.textPrimary:T.textPlaceholder,flex:1,lineHeight:"1.4"}}>
            {(filled||focus)?"merchant@doku.id":placeholder}
          </span>
          {trailText && <div style={{position:"absolute",right:s.px,fontSize:s.fs-2,color:T.textTertiary}}>{trailText}</div>}
          {(error||success||warning) && <div style={{position:"absolute",right:s.px}}><StatusIco/></div>}
          {trailIcon && !error && !success && !warning && <div style={{position:"absolute",right:s.px}}><TrailIco/></div>}
        </div>
        {suffix && (
          <div style={{display:"flex",alignItems:"center",backgroundColor:T.bgMuted,border:"1px solid "+border,borderLeft:"none",borderRadius:"0 "+s.r+"px "+s.r+"px 0",padding:"0 "+s.px+"px",fontSize:s.fs,color:T.textSecondary,whiteSpace:"nowrap",flexShrink:0}}>
            {suffix}
          </div>
        )}
      </div>
      {helper && <span style={{fontSize:s.hfs,color:hColor,lineHeight:1.5}}>{helper}</span>}
    </div>
  );
}

function Section({title,children,dark}) {
  return (
    <div style={{backgroundColor:dark?"#09090D":"#fff",border:"1px solid "+(dark?"#2C2C36":"#E2E2E6"),borderRadius:8,padding:24,marginBottom:16}}>
      <div style={{fontSize:12,fontWeight:600,color:dark?"#52525E":"#8E8E9A",letterSpacing:.6,textTransform:"uppercase",marginBottom:20}}>{title}</div>
      {children}
    </div>
  );
}

function Row({label,children,gap=16}) {
  return (
    <div style={{marginBottom:24}}>
      {label&&<div style={{fontSize:12,fontWeight:600,color:"#52525E",marginBottom:10}}>{label}</div>}
      <div style={{display:"flex",gap,alignItems:"flex-start",flexWrap:"wrap"}}>{children}</div>
    </div>
  );
}

function Chip({label,active,onClick}) {
  return <button onClick={onClick} style={{padding:"4px 10px",fontSize:12,fontWeight:500,border:"1px solid "+(active?"#09090D":"#E2E2E6"),borderRadius:4,backgroundColor:active?"#09090D":"#fff",color:active?"#fff":"#52525E",cursor:"pointer",fontFamily:"'Inter',sans-serif"}}>{label}</button>;
}

function TH({h}) { return <th style={{padding:"10px 14px",textAlign:"left",fontWeight:600,color:"#8E8E9A",fontSize:12}}>{h}</th>; }
function TD({v,mono,bold,dim}) { return <td style={{padding:"10px 14px",fontFamily:mono?"monospace":"'Inter',sans-serif",color:bold?"#09090D":dim?"#8E8E9A":"#52525E",fontWeight:bold?700:400,fontSize:mono?12:13}}>{v}</td>; }

function Table({headers,rows,mono=[]}) {
  return (
    <div style={{border:"1px solid #E2E2E6",borderRadius:8,overflow:"hidden"}}>
      <table style={{width:"100%",borderCollapse:"collapse"}}>
        <thead><tr style={{backgroundColor:"#F7F7F8",borderBottom:"1px solid #E2E2E6"}}>{headers.map(h=><TH key={h} h={h}/>)}</tr></thead>
        <tbody>{rows.map((r,i)=>(
          <tr key={i} style={{borderBottom:"1px solid #F0F0F2",backgroundColor:i%2===0?"#fff":"#FAFAFA"}}>
            {r.map((v,j)=><TD key={j} v={v} bold={j===0} mono={mono.includes(j)} dim={j===r.length-1&&r.length>3&&!mono.includes(j)}/>)}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

function Code({text}) {
  return (
    <div style={{backgroundColor:"#09090D",borderRadius:8,padding:"20px 24px",fontFamily:"monospace",fontSize:12,color:"#E2E2E6",lineHeight:1.9,overflowX:"auto",whiteSpace:"pre"}}>
      {text}
    </div>
  );
}

const tokenJSON = `{
  "input": {
    "bg":               { "value": "{color.background.base}" },
    "bg-disabled":      { "value": "{color.background.muted}" },
    "border-default":   { "value": "{color.border.default}" },
    "border-focus":     { "value": "{color.border.focus}" },
    "border-error":     { "value": "#B91C1C" },
    "border-success":   { "value": "{color.status.success.border}" },
    "border-warning":   { "value": "{color.status.warning.border}" },
    "text-value":       { "value": "{color.text.primary}" },
    "text-placeholder": { "value": "{color.text.placeholder}" },
    "text-label":       { "value": "{color.text.secondary}" },
    "text-helper":      { "value": "{color.text.tertiary}" },
    "text-error":       { "value": "#7F1D1D" },
    "text-success":     { "value": "{color.status.success.text}" },
    "text-warning":     { "value": "{color.status.warning.text}" },
    "text-disabled":    { "value": "{color.text.disabled}" },
    "focus-ring":       { "value": "0 0 0 3px rgba(9,9,13,0.10)" },
    "focus-ring-error": { "value": "0 0 0 3px rgba(185,28,28,0.18)" },
    "size": {
      "sm": { "height":"32px","px":"10px","fs":"13px","icon":"14px","r":"6px" },
      "md": { "height":"40px","px":"12px","fs":"14px","icon":"16px","r":"6px" },
      "lg": { "height":"48px","px":"14px","fs":"16px","icon":"18px","r":"8px" }
    },
    "size-mobile": {
      "sm": { "height":"40px","px":"12px","fs":"14px","r":"8px" },
      "md": { "height":"48px","px":"14px","fs":"16px","r":"8px" },
      "lg": { "height":"56px","px":"16px","fs":"16px","r":"10px" }
    }
  },
  "input-dark": {
    "bg":               { "value": "#09090D" },
    "bg-disabled":      { "value": "#1E1E26" },
    "border-default":   { "value": "#2C2C36" },
    "border-focus":     { "value": "#F0F0F2" },
    "border-error":     { "value": "#991B1B" },
    "text-value":       { "value": "#F0F0F2" },
    "text-placeholder": { "value": "#52525E" },
    "text-label":       { "value": "#8E8E9A" },
    "text-helper":      { "value": "#6E6E7C" },
    "text-error":       { "value": "#FCA5A5" },
    "text-success":     { "value": "#8DD5B5" },
    "text-warning":     { "value": "#FFE48A" },
    "focus-ring":       { "value": "0 0 0 3px rgba(240,240,242,0.12)" }
  }
}`;

const cssVars = `:root {
  --input-bg:             #FFFFFF;
  --input-bg-disabled:    #F0F0F2;
  --input-border:         #E2E2E6;
  --input-border-focus:   #09090D;
  --input-border-error:   #B91C1C;
  --input-border-success: #4AB98A;
  --input-border-warning: #FFD24A;
  --input-text:           #09090D;
  --input-placeholder:    #ABABB5;
  --input-label:          #52525E;
  --input-helper:         #8E8E9A;
  --input-error-text:     #7F1D1D;
  --input-focus-ring:     0 0 0 3px rgba(9,9,13,0.10);

  --input-h-sm: 32px; --input-px-sm: 10px; --input-fs-sm: 13px;
  --input-h-md: 40px; --input-px-md: 12px; --input-fs-md: 14px;
  --input-h-lg: 48px; --input-px-lg: 14px; --input-fs-lg: 16px;

  --input-h-sm-mob: 40px; --input-fs-sm-mob: 14px;
  --input-h-md-mob: 48px; --input-fs-md-mob: 16px;
  --input-h-lg-mob: 56px; --input-fs-lg-mob: 16px;
}
[data-theme="dark"] {
  --input-bg:             #09090D;
  --input-bg-disabled:    #1E1E26;
  --input-border:         #2C2C36;
  --input-border-focus:   #F0F0F2;
  --input-border-error:   #991B1B;
  --input-text:           #F0F0F2;
  --input-placeholder:    #52525E;
  --input-label:          #8E8E9A;
  --input-error-text:     #FCA5A5;
  --input-focus-ring:     0 0 0 3px rgba(240,240,242,0.12);
}`;

const W = {width:220};

export default function App() {
  const [tab, setTab] = useState("Overview");
  const [ps,  setPs]  = useState("md");
  const [pst, setPst] = useState("default");

  return (
    <div style={{fontFamily:"'Inter',-apple-system,sans-serif",backgroundColor:"#F7F7F8",minHeight:"100vh",color:"#09090D",fontSize:14}}>
      <style>{"@keyframes spin{to{transform:rotate(360deg)}}*{box-sizing:border-box}"}</style>

      {/* HEADER */}
      <div style={{backgroundColor:"#09090D",padding:"20px 32px"}}>
        <div style={{display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:32,height:32,backgroundColor:"#E1251B",borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:11,color:"#fff",flexShrink:0}}>DK</div>
          <div>
            <div style={{fontWeight:700,fontSize:16,color:"#fff"}}>Input / Text Field</div>
            <div style={{fontSize:12,color:"#6E6E7C",marginTop:2}}>DOKU Design System — v0.1 · Internal Only</div>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={{backgroundColor:"#fff",borderBottom:"1px solid #E2E2E6",padding:"0 32px",display:"flex",gap:2,overflowX:"auto"}}>
        {TABS.map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{padding:"11px 14px",fontSize:12,fontWeight:500,border:"none",background:"none",cursor:"pointer",whiteSpace:"nowrap",color:tab===t?"#09090D":"#8E8E9A",borderBottom:tab===t?"2px solid #E1251B":"2px solid transparent",marginBottom:-1,fontFamily:"'Inter',sans-serif"}}>
            {t}
          </button>
        ))}
      </div>

      <div style={{padding:"32px",maxWidth:1100}}>

        {/* OVERVIEW */}
        {tab==="Overview" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Input / Text Field</h2>
            <p style={{color:"#52525E",lineHeight:1.7,maxWidth:660,marginBottom:28}}>
              Text inputs allow users to enter and edit text. They are the most common form control in DOKU's merchant dashboard and developer tools. A well-specified input system directly impacts form completion rates and perceived product quality.
            </p>
            <Section title="At a Glance">
              <Row label="Default">
                <div style={W}><Input label="Email address" placeholder="merchant@doku.id" size="md" required/></div>
                <div style={W}><Input label="API Key" placeholder="sk_live_•••••••" size="md" trailIcon/></div>
                <div style={W}><Input label="Amount" placeholder="0.00" size="md" prefix="IDR" optional/></div>
              </Row>
              <Row label="With Validation">
                <div style={W}><Input label="Email" size="md" state="error" helper="Please enter a valid email." required/></div>
                <div style={W}><Input label="Business Name" size="md" state="success" helper="Name is available." filled/></div>
                <div style={W}><Input label="Phone" size="md" state="warning" helper="Include country code (+62)." filled/></div>
              </Row>
            </Section>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
              {[
                {icon:"📐",title:"3 Sizes",desc:"SM 32px, MD 40px, LG 48px for web. Mobile sizes are larger: SM 40px, MD 48px, LG 56px for touch targets."},
                {icon:"🔴",title:"Validation States",desc:"Error, Warning, Success use distinct colors and icons. Error uses dark crimson — not DOKU Red."},
                {icon:"🌙",title:"Dark Mode Ready",desc:"Full dark mode token set. All surface, border, text, and status colors mapped for dark contexts."},
              ].map(c=>(
                <div key={c.title} style={{backgroundColor:"#fff",border:"1px solid #E2E2E6",borderRadius:8,padding:18}}>
                  <div style={{fontSize:22,marginBottom:8}}>{c.icon}</div>
                  <div style={{fontWeight:700,fontSize:13,marginBottom:4}}>{c.title}</div>
                  <div style={{fontSize:12,color:"#6E6E7C",lineHeight:1.6}}>{c.desc}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ANATOMY */}
        {tab==="Anatomy" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Anatomy</h2>
            <p style={{color:"#52525E",fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>An input is composed of up to 7 layers. The container and value/placeholder are always present; all other slots are optional.</p>
            <Section title="Diagram">
              <div style={{backgroundColor:"#F7F7F8",borderRadius:8,padding:"52px 40px",display:"flex",justifyContent:"center",marginBottom:24}}>
                <div style={{display:"flex",flexDirection:"column",gap:4,width:340,position:"relative"}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                    <div style={{display:"flex",gap:4,alignItems:"center"}}>
                      <span style={{fontSize:13,fontWeight:500,color:"#52525E"}}>Label</span>
                      <span style={{fontSize:11,color:"#E1251B",fontWeight:700}}>*</span>
                    </div>
                    <span style={{fontSize:11,color:"#8E8E9A"}}>(optional)</span>
                  </div>
                  <div style={{display:"flex",alignItems:"center",height:40,border:"1px solid #09090D",borderRadius:6,padding:"0 12px",gap:8,backgroundColor:"#fff",boxShadow:"0 0 0 3px rgba(9,9,13,0.10)",position:"relative"}}>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="6.5" cy="6.5" r="4" stroke="#8E8E9A" strokeWidth="1.5"/><path d="M11 11l2.5 2.5" stroke="#8E8E9A" strokeWidth="1.5" strokeLinecap="round"/></svg>
                    <span style={{fontSize:14,color:"#09090D",flex:1}}>merchant@doku.id</span>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="7" stroke="#4AB98A" strokeWidth="1.5"/><path d="M5 8l2.5 2.5L11 5.5" stroke="#4AB98A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    <div style={{position:"absolute",top:-24,left:0,fontSize:10,fontWeight:700,color:"#E1251B"}}>③ Container</div>
                    <div style={{position:"absolute",bottom:-22,left:12,fontSize:10,fontWeight:700,color:"#1A78F0"}}>④ Lead Icon</div>
                    <div style={{position:"absolute",bottom:-22,left:"42%",fontSize:10,fontWeight:700,color:"#52525E"}}>⑤ Value</div>
                    <div style={{position:"absolute",bottom:-22,right:4,fontSize:10,fontWeight:700,color:"#008856"}}>⑥ Status</div>
                  </div>
                  <span style={{fontSize:12,color:"#8E8E9A",marginTop:4}}>Helper or error message</span>
                  <div style={{position:"absolute",top:0,left:-90,fontSize:10,fontWeight:700,color:"#8E8E9A"}}>① Label</div>
                  <div style={{position:"absolute",top:0,right:-70,fontSize:10,fontWeight:700,color:"#8E8E9A"}}>② Required</div>
                  <div style={{position:"absolute",bottom:0,left:-90,fontSize:10,fontWeight:700,color:"#8E8E9A"}}>⑦ Helper</div>
                </div>
              </div>
              {[
                {n:"①",c:"#8E8E9A",name:"Label",              desc:"Inter Medium. Sits above the container. Always present for accessibility — never replace with placeholder only."},
                {n:"②",c:"#E1251B",name:"Required Mark",       desc:"Red asterisk (*) for required fields. Use '(optional)' tag for optional fields. Never show both on same form."},
                {n:"③",c:"#E1251B",name:"Container",           desc:"Defines height, padding, border, border-radius, and background. Uses relative positioning to anchor icon slots."},
                {n:"④",c:"#1A78F0",name:"Leading Icon",        desc:"Optional. Contextual — search, lock, user. 14–18px based on size. Color: text.tertiary."},
                {n:"⑤",c:"#52525E",name:"Value / Placeholder", desc:"Placeholder uses text.placeholder token. Filled value uses text.primary. Inter Regular."},
                {n:"⑥",c:"#008856",name:"Trailing / Status",   desc:"Optional trailing icon (calendar, chevron). Overridden by status icons during error/success/warning states."},
                {n:"⑦",c:"#8E8E9A",name:"Helper / Error Text", desc:"12–13px Inter Regular. Default: text.tertiary. Error: danger.text. Success: success.text. Warning: warning.text."},
              ].map(a=>(
                <div key={a.n} style={{display:"flex",gap:14,padding:"10px 0",borderBottom:"1px solid #F0F0F2",alignItems:"flex-start"}}>
                  <span style={{fontWeight:800,color:a.c,minWidth:22,fontSize:14,flexShrink:0}}>{a.n}</span>
                  <span style={{fontWeight:600,minWidth:160,fontSize:13,flexShrink:0}}>{a.name}</span>
                  <span style={{color:"#6E6E7C",fontSize:13,lineHeight:1.6}}>{a.desc}</span>
                </div>
              ))}
            </Section>
            <Section title="Spacing Reference (MD — 40px)">
              <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
                {[["Height","40px"],["Padding X","12px"],["Padding Y","10px"],["Icon","16×16px"],["Icon gap","8px"],["Label gap","4px"],["Helper gap","4px"],["Border","1px"],["Radius","6px"],["Focus ring","0 0 0 3px"]].map(([k,v])=>(
                  <div key={k} style={{backgroundColor:"#F7F7F8",borderRadius:6,padding:"10px 14px"}}>
                    <div style={{fontSize:11,color:"#8E8E9A",marginBottom:2}}>{k}</div>
                    <div style={{fontFamily:"monospace",fontWeight:700,fontSize:13}}>{v}</div>
                  </div>
                ))}
              </div>
            </Section>
          </div>
        )}

        {/* VARIANTS */}
        {tab==="Variants" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Variants</h2>
            <p style={{color:"#52525E",fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>Input variants cover different data entry contexts. Base container style is consistent — variants differ by affordance slots and label treatment.</p>
            <Section title="Base Variants">
              <Row label="Default — label + placeholder">
                {["sm","md","lg"].map(s=>(
                  <div key={s} style={{width:200}}>
                    <Input label={"Size "+s.toUpperCase()} placeholder="Placeholder" size={s}/>
                    <div style={{fontSize:11,color:"#8E8E9A",marginTop:6,textAlign:"center"}}>{webSizes[s].h}px</div>
                  </div>
                ))}
              </Row>
              <Row label="With Leading Icon">
                <div style={W}><Input label="Search" placeholder="Search transactions…" size="md" leadIcon/></div>
                <div style={W}><Input label="Password" placeholder="Enter password" size="md" leadIcon/></div>
              </Row>
              <Row label="With Trailing Text">
                <div style={W}><Input label="Business Name" placeholder="PT Merchant" size="md" trailText="0/50"/></div>
                <div style={W}><Input label="Settlement Days" placeholder="3" size="md" trailText="days"/></div>
              </Row>
              <Row label="Prefix / Suffix">
                <div style={{width:240}}><Input label="Amount" placeholder="0.00" size="md" prefix="IDR"/></div>
                <div style={{width:240}}><Input label="Webhook URL" placeholder="your-domain.com" size="md" prefix="https://"/></div>
                <div style={{width:240}}><Input label="Email Slug" placeholder="merchant" size="md" suffix="@doku.id"/></div>
              </Row>
              <Row label="Required vs Optional">
                <div style={W}><Input label="Email" placeholder="Required field" size="md" required/></div>
                <div style={W}><Input label="Website" placeholder="Optional field" size="md" optional/></div>
              </Row>
            </Section>
            <Section title="Do / Don't">
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                <div style={{backgroundColor:"#F0FBF6",borderRadius:6,padding:16}}>
                  <div style={{fontSize:11,fontWeight:700,color:"#005535",marginBottom:10}}>✓ DO</div>
                  {["Always include a visible label — never rely on placeholder alone","Use helper text to proactively explain format or constraints","Show required (*) or optional tag — never both","Use prefix/suffix for units to reduce input ambiguity","Group related fields with consistent sizing"].map(d=><div key={d} style={{fontSize:12,color:"#005535",marginBottom:6,lineHeight:1.5}}>· {d}</div>)}
                </div>
                <div style={{backgroundColor:"#FEF2F2",borderRadius:6,padding:16}}>
                  <div style={{fontSize:11,fontWeight:700,color:"#7F1D1D",marginBottom:10}}>✗ DON'T</div>
                  {["Never use placeholder as a label replacement","Don't mix input sizes within the same form group","Don't show error before user has interacted","Don't place two trailing elements simultaneously","Don't truncate labels — wrap or shorten them"].map(d=><div key={d} style={{fontSize:12,color:"#7F1D1D",marginBottom:6,lineHeight:1.5}}>· {d}</div>)}
                </div>
              </div>
            </Section>
          </div>
        )}

        {/* STATES */}
        {tab==="States" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>States</h2>
            <p style={{color:"#52525E",fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>Inputs have 7 interactive states. Use the playground to inspect any combination.</p>
            <Section title="Playground">
              <div style={{display:"flex",gap:24,marginBottom:20,flexWrap:"wrap"}}>
                <div>
                  <div style={{fontSize:12,fontWeight:600,marginBottom:8}}>Size</div>
                  <div style={{display:"flex",gap:6}}>
                    {["sm","md","lg"].map(s=><Chip key={s} label={s.toUpperCase()} active={ps===s} onClick={()=>setPs(s)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{fontSize:12,fontWeight:600,marginBottom:8}}>State</div>
                  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                    {["default","focus","filled","error","success","warning","disabled"].map(s=><Chip key={s} label={s} active={pst===s} onClick={()=>setPst(s)}/>)}
                  </div>
                </div>
              </div>
              <div style={{backgroundColor:"#F7F7F8",borderRadius:8,padding:28,display:"flex",gap:24,flexWrap:"wrap",alignItems:"flex-start"}}>
                <div style={{width:260}}>
                  <Input label="Email address" placeholder="merchant@doku.id" size={ps} state={pst} required
                    helper={pst==="error"?"Please enter a valid email.":pst==="success"?"Email is verified.":pst==="warning"?"Not yet confirmed.":pst==="disabled"?undefined:"We'll send your receipt here."}
                    filled={pst==="filled"} leadIcon={pst!=="disabled"}
                  />
                </div>
                <div style={{flex:1,minWidth:200}}>
                  <div style={{fontSize:12,fontWeight:600,color:"#52525E",marginBottom:12}}>State: <strong style={{color:"#09090D"}}>{pst}</strong></div>
                  {[
                    {s:"default", border:"#E2E2E6",bg:"#FFFFFF",note:"Neutral border, placeholder text"},
                    {s:"focus",   border:"#09090D", bg:"#FFFFFF",note:"Dark border + 3px focus ring"},
                    {s:"filled",  border:"#E2E2E6",bg:"#FFFFFF",note:"Same as default, value in text.primary"},
                    {s:"error",   border:"#B91C1C", bg:"#FFFFFF",note:"Crimson border + error icon + red helper"},
                    {s:"success", border:"#4AB98A", bg:"#FFFFFF",note:"Green border + check icon + green helper"},
                    {s:"warning", border:"#FFD24A", bg:"#FFFFFF",note:"Amber border + warn icon + amber helper"},
                    {s:"disabled",border:"#E2E2E6",bg:"#F0F0F2",note:"Muted bg, no interaction"},
                  ].filter(x=>x.s===pst).map(x=>(
                    <div key={x.s}>
                      <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:6}}>
                        <span style={{fontSize:12,color:"#8E8E9A",minWidth:44}}>Border:</span>
                        <div style={{width:14,height:14,borderRadius:3,backgroundColor:x.border,border:"1px solid rgba(0,0,0,.1)"}}/>
                        <code style={{fontSize:12}}>{x.border}</code>
                      </div>
                      <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:10}}>
                        <span style={{fontSize:12,color:"#8E8E9A",minWidth:44}}>BG:</span>
                        <div style={{width:14,height:14,borderRadius:3,backgroundColor:x.bg,border:"1px solid rgba(0,0,0,.1)"}}/>
                        <code style={{fontSize:12}}>{x.bg}</code>
                      </div>
                      <div style={{fontSize:12,color:"#6E6E7C",lineHeight:1.6}}>{x.note}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Section>
            <Section title="State Reference">
              <Table
                headers={["State","Trigger","Border","Background","Helper Color"]}
                mono={[2,3]}
                rows={[
                  ["default", "Idle",             "#E2E2E6","#FFFFFF","text.tertiary"],
                  ["focus",   "Click / Tab",       "#09090D","#FFFFFF","text.tertiary"],
                  ["filled",  "Has value, no focus","#E2E2E6","#FFFFFF","text.tertiary"],
                  ["error",   "Failed validation", "#B91C1C","#FFFFFF","danger.text"],
                  ["success", "Passed validation", "#4AB98A","#FFFFFF","success.text"],
                  ["warning", "Soft validation",   "#FFD24A","#FFFFFF","warning.text"],
                  ["disabled","Not interactive",   "#E2E2E6","#F0F0F2","—"],
                ]}
              />
            </Section>
          </div>
        )}

        {/* VALIDATION */}
        {tab==="Validation" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Validation & Error States</h2>
            <p style={{color:"#52525E",fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>DOKU's forms use inline validation. Errors appear after the user leaves the field (on blur), not while typing. Three severity levels: Error, Warning, Success.</p>
            <Section title="Severity Levels">
              <Row label="Error — field value is invalid or missing">
                <div style={W}><Input label="Email" size="md" state="error" helper="Please enter a valid email address." required/></div>
                <div style={W}><Input label="Amount" size="md" state="error" helper="Minimum amount is IDR 10,000." prefix="IDR" required/></div>
              </Row>
              <Row label="Warning — value accepted but needs attention">
                <div style={W}><Input label="Phone" size="md" state="warning" helper="Include country code (+62)." filled/></div>
                <div style={W}><Input label="Callback URL" size="md" state="warning" helper="HTTP is less secure. Use HTTPS." filled/></div>
              </Row>
              <Row label="Success — value is valid and confirmed">
                <div style={W}><Input label="Business Name" size="md" state="success" helper="Name is available." filled/></div>
                <div style={W}><Input label="Email" size="md" state="success" helper="Email verified." filled/></div>
              </Row>
            </Section>
            <Section title="Why Error Uses Dark Crimson, Not DOKU Red">
              <div style={{backgroundColor:"#FEF2F2",border:"1px solid #FCA5A5",borderRadius:6,padding:16,marginBottom:16}}>
                <div style={{fontSize:13,fontWeight:700,color:"#7F1D1D",marginBottom:6}}>Semantic clarity rule</div>
                <p style={{fontSize:13,color:"#7F1D1D",lineHeight:1.7,margin:0}}>Error uses dark crimson <strong>#B91C1C</strong> — same as the Danger button. DOKU Red (#E1251B) is reserved for brand/accent use only. Using DOKU Red for errors would make "brand" and "error" indistinguishable to users.</p>
              </div>
              <div style={{display:"flex",gap:20,flexWrap:"wrap"}}>
                {[
                  {label:"Error border",    hex:"#B91C1C",name:"Dark Crimson"},
                  {label:"Warning border",  hex:"#FFD24A",name:"Amber Yellow"},
                  {label:"Success border",  hex:"#4AB98A",name:"Teal Green"},
                  {label:"Brand (never error)",hex:"#E1251B",name:"DOKU Red"},
                ].map(c=>(
                  <div key={c.label} style={{textAlign:"center"}}>
                    <div style={{width:48,height:48,borderRadius:8,backgroundColor:c.hex,border:"1px solid rgba(0,0,0,.08)",margin:"0 auto 6px"}}/>
                    <div style={{fontSize:11,fontWeight:600}}>{c.label}</div>
                    <div style={{fontSize:10,color:"#8E8E9A",fontFamily:"monospace"}}>{c.hex}</div>
                    <div style={{fontSize:10,color:"#8E8E9A"}}>{c.name}</div>
                  </div>
                ))}
              </div>
            </Section>
            <Section title="Validation Timing Rules">
              <Table
                headers={["When","Behavior","Rationale"]}
                rows={[
                  ["On blur (first touch)", "Show error if invalid",        "Avoids interrupting user mid-type"],
                  ["Re-focus after error",  "Keep error visible",           "Reminds user field needs fixing"],
                  ["While typing (post-error)","Clear error on valid input","Immediate positive feedback"],
                  ["On form submit",        "Validate all fields",          "Catches fields user skipped"],
                  ["On page load",          "No pre-validation",            "Don't punish before interaction"],
                ]}
              />
            </Section>
            <Section title="Error Message Guidelines">
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                <div style={{backgroundColor:"#F0FBF6",borderRadius:6,padding:14}}>
                  <div style={{fontSize:11,fontWeight:700,color:"#005535",marginBottom:10}}>✓ GOOD</div>
                  {[["Email address is required.","Clear and direct"],["Amount must be at least IDR 10,000.","Specific value given"],["Phone must be 10–13 digits.","Tells user what's needed"],["Password needs one uppercase letter.","One rule at a time"]].map(([m,w])=>(
                    <div key={m} style={{marginBottom:8}}>
                      <div style={{fontSize:12,color:"#005535",fontWeight:500}}>"{m}"</div>
                      <div style={{fontSize:11,color:"#4AB98A"}}>{w}</div>
                    </div>
                  ))}
                </div>
                <div style={{backgroundColor:"#FEF2F2",borderRadius:6,padding:14}}>
                  <div style={{fontSize:11,fontWeight:700,color:"#7F1D1D",marginBottom:10}}>✗ POOR</div>
                  {[["Invalid input.","Too vague"],["Error.","Meaningless"],["Field required.","Missing field name"],["Please fix errors above.","Where? Which ones?"]].map(([m,w])=>(
                    <div key={m} style={{marginBottom:8}}>
                      <div style={{fontSize:12,color:"#7F1D1D",fontWeight:500}}>"{m}"</div>
                      <div style={{fontSize:11,color:"#B91C1C"}}>{w}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Section>
          </div>
        )}

        {/* DARK MODE */}
        {tab==="Dark Mode" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Dark Mode</h2>
            <p style={{color:"#52525E",fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>Dark mode uses a separate token set. Surface colors invert, borders lighten, and status colors shift to preserve WCAG AA contrast on dark backgrounds.</p>
            <Section title="All States — Dark Mode" dark>
              <div style={{display:"flex",gap:20,flexWrap:"wrap",alignItems:"flex-start"}}>
                {["default","focus","filled","error","success","warning","disabled"].map(st=>(
                  <div key={st} style={{width:200}}>
                    <Input label={st.charAt(0).toUpperCase()+st.slice(1)} placeholder="Placeholder" size="md" state={st}
                      filled={st==="filled"} dark
                      helper={st==="error"?"Invalid input.":st==="success"?"Looks good.":st==="warning"?"Check this value.":undefined}
                    />
                    <div style={{fontSize:10,color:"#52525E",marginTop:6,textAlign:"center"}}>{st}</div>
                  </div>
                ))}
              </div>
            </Section>
            <Section title="Dark Mode Token Map">
              <Table
                headers={["Token","Light","Dark","Notes"]}
                mono={[1,2]}
                rows={[
                  ["input.bg",             "#FFFFFF","#09090D",   "Full invert"],
                  ["input.bg-disabled",    "#F0F0F2","#1E1E26",   "Subtle dark surface"],
                  ["input.border-default", "#E2E2E6","#2C2C36",   "Lighter on dark bg"],
                  ["input.border-focus",   "#09090D","#F0F0F2",   "Inverted for dark"],
                  ["input.border-error",   "#B91C1C","#991B1B",   "Deeper crimson"],
                  ["input.border-success", "#4AB98A","#008856",   "Deeper green"],
                  ["input.border-warning", "#FFD24A","#FFD24A",   "Same — high contrast"],
                  ["input.text-primary",   "#09090D","#F0F0F2",   "Near white on dark"],
                  ["input.text-placeholder","#ABABB5","#52525E",  "Dimmed on dark"],
                  ["input.text-error",     "#7F1D1D","#FCA5A5",   "Light red for dark bg"],
                  ["input.text-success",   "#005535","#8DD5B5",   "Light green for dark bg"],
                  ["input.text-warning",   "#734A00","#FFE48A",   "Light amber for dark bg"],
                ]}
              />
            </Section>
            <Section title="Focus Ring on Dark">
              <div style={{display:"flex",gap:24,alignItems:"center",flexWrap:"wrap"}}>
                <div style={{backgroundColor:"#09090D",borderRadius:8,padding:24}}>
                  <Input label="Focus (dark)" placeholder="Click to focus" size="md" state="focus" dark/>
                </div>
                <div style={{fontSize:13,color:"#52525E",lineHeight:2}}>
                  <div><strong>Light:</strong> <code style={{backgroundColor:"#F0F0F2",padding:"1px 5px",borderRadius:3,fontSize:12}}>0 0 0 3px rgba(9,9,13,0.10)</code></div>
                  <div><strong>Dark:</strong> <code style={{backgroundColor:"#F0F0F2",padding:"1px 5px",borderRadius:3,fontSize:12}}>0 0 0 3px rgba(240,240,242,0.12)</code></div>
                  <div style={{fontSize:12,color:"#8E8E9A",marginTop:6}}>Opacity adjusted for dark backgrounds — visible without being harsh.</div>
                </div>
              </div>
            </Section>
          </div>
        )}

        {/* MOBILE */}
        {tab==="Mobile" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Mobile Specs</h2>
            <p style={{color:"#52525E",fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>Mobile inputs are larger than web to meet touch target minimums (44px+). Font sizes increase for legibility. These specs apply to DOKU's merchant mobile app.</p>
            <Section title="Mobile Size Scale">
              <div style={{display:"flex",gap:20,alignItems:"flex-end",marginBottom:24,flexWrap:"wrap"}}>
                {Object.entries(mobSizes).map(([s,spec])=>(
                  <div key={s} style={{textAlign:"center"}}>
                    <div style={{display:"inline-flex",alignItems:"center",height:spec.h,backgroundColor:"#fff",border:"1px solid #E2E2E6",borderRadius:spec.r,padding:"0 "+spec.px+"px",minWidth:160}}>
                      <span style={{fontSize:spec.fs,color:"#ABABB5",fontFamily:"'Inter',sans-serif"}}>Placeholder</span>
                    </div>
                    <div style={{fontSize:11,fontWeight:700,marginTop:8}}>{s.toUpperCase()}</div>
                    <div style={{fontSize:10,color:"#8E8E9A"}}>{spec.h}px · {spec.fs}px</div>
                  </div>
                ))}
              </div>
              <Table
                headers={["Size","Web Height","Mobile Height","Web Font","Mobile Font","Radius","Touch Target"]}
                mono={[1,2,3,4,5]}
                rows={[
                  ["SM","32px","40px","13px","14px","8px","✓ 40px"],
                  ["MD","40px","48px","14px","16px","8px","✓ 48px"],
                  ["LG","48px","56px","16px","16px","10px","✓ 56px"],
                ]}
              />
            </Section>
            <Section title="Mobile Rules">
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
                <div style={{backgroundColor:"#F0FBF6",borderRadius:6,padding:14}}>
                  <div style={{fontSize:11,fontWeight:700,color:"#005535",marginBottom:8}}>✓ DO</div>
                  {["Min touch target: 44px — use 48px to be safe","Set inputmode for the right keyboard (email, numeric, tel)","Show inline validation — avoid modals for errors","Increase label font to 14px on mobile","Add padding to last field to prevent keyboard cover"].map(d=><div key={d} style={{fontSize:12,color:"#005535",marginBottom:5,lineHeight:1.5}}>· {d}</div>)}
                </div>
                <div style={{backgroundColor:"#FEF2F2",borderRadius:6,padding:14}}>
                  <div style={{fontSize:11,fontWeight:700,color:"#7F1D1D",marginBottom:8}}>✗ DON'T</div>
                  {["Don't use font below 16px — triggers iOS auto-zoom","Don't use SM (40px) as primary input on mobile","Don't rely on hover states — use visible icons","Don't let keyboard cover error messages","Don't disable autocomplete without a good reason"].map(d=><div key={d} style={{fontSize:12,color:"#7F1D1D",marginBottom:5,lineHeight:1.5}}>· {d}</div>)}
                </div>
              </div>
              <Table
                headers={["Attribute","Value","Effect"]}
                rows={[
                  ["inputmode='email'",   "email",   "Shows @ and .com on mobile keyboard"],
                  ["inputmode='numeric'", "numeric", "Number pad, no letters"],
                  ["inputmode='tel'",     "tel",     "Phone-optimized keyboard"],
                  ["inputmode='url'",     "url",     "Shows / and .com"],
                  ["autocomplete='email'","email",   "Enables browser autofill"],
                  ["autocorrect='off'",   "off",     "Prevents corrections on API keys/passwords"],
                ]}
              />
            </Section>
          </div>
        )}

        {/* TOKENS */}
        {tab==="Tokens" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Design Tokens</h2>
            <p style={{color:"#52525E",fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>Component tokens reference semantic tokens. Includes light and dark mode sets. Paste into Tokens Studio for Figma.</p>
            <Code text={tokenJSON}/>
            <div style={{marginTop:16}}>
              <Section title="CSS Variables Output">
                <Code text={cssVars}/>
              </Section>
            </div>
          </div>
        )}

        {/* FIGMA GUIDE */}
        {tab==="Figma Guide" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Figma Guide</h2>
            <p style={{color:"#52525E",fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>Step-by-step instructions for building the Input component set in Figma with full dark mode and mobile support.</p>
            {[
              {phase:"1 — Tokens & Variables", items:["Import input token JSON into Tokens Studio","Create Figma Variable collections: Light Mode + Dark Mode","Map all input tokens to Variables — zero hardcoded hex","Create Text Styles: Input/Label-SM/MD/LG, Input/Helper, Input/Value, Input/Placeholder"]},
              {phase:"2 — Base Input Frame",   items:["Create Frame: Auto Layout Horizontal, Center/Middle","Min Height: 40px for MD — do NOT use fixed height","Padding: 12px horizontal, 10px vertical (MD)","Border: 1px solid, linked to Variable input.border-default","Background: linked to Variable input.bg","Corner Radius: 6px via borderRadius.md Variable","Clip Content: ON"]},
              {phase:"3 — Slots",              items:["Leading Icon: Icon instance 16×16, fixed size, visibility toggle","Value/Placeholder text: Inter Regular 14px, linked to Text Style","Trailing Icon: Icon instance, same size as lead","Status Icon: separate slot — controlled by state property","Prefix/Suffix: sibling frames outside main input in Auto Layout"]},
              {phase:"4 — Label & Helper",     items:["Label: Text layer above container, Inter Medium, linked to Input/Label-MD","Required mark: '*' separate span, color = brand.red Variable","Optional tag: '(optional)' separate span, color = text.tertiary","Helper/Error: Text layer below container, color swaps via Variable per state","Group all layers in a vertical Auto Layout Frame — this is the full component"]},
              {phase:"5 — Component Properties",items:["size (Variant): sm / md / lg","state (Variant): default / focus / filled / error / success / warning / disabled","platform (Variant): web / mobile","darkMode (Boolean): swaps Variable collection","leadingIcon (Boolean): shows/hides icon slot","trailingIcon (Boolean): shows/hides icon slot","required (Boolean): shows/hides asterisk","optional (Boolean): shows/hides tag","label (Text): label string","placeholder (Text): placeholder string","helper (Text): helper/error message"]},
              {phase:"6 — Dark Mode",          items:["Create Dark Mode Variable collection mirroring all input.* tokens","Use Figma Variable Modes to toggle Light vs Dark on parent Frame","Test all 7 states in dark mode","Verify status colors meet AA contrast on dark backgrounds"]},
              {phase:"7 — Mobile Variant",     items:["Duplicate web component, rename to Input/Mobile","Update sizes: SM=40px, MD=48px, LG=56px","Update font sizes: SM=14px, MD=16px, LG=16px","Update border radius: SM/MD=8px, LG=10px","Add annotation: inputmode, autocomplete, returnKeyType"]},
              {phase:"8 — QA Checklist",       items:["All fills and borders use Variables — no hardcoded hex","Label/Helper text linked to Text Styles","Focus state renders 3px ring (Drop Shadow in Figma)","Error border is #B91C1C — NOT DOKU Red #E1251B","Status icons swap correctly per state","Dark mode: Variable mode switch — all tokens respond","Mobile sizes all meet 44px minimum touch target","Component description + link to spec added"]},
            ].map(({phase,items},pi)=>(
              <div key={phase} style={{backgroundColor:"#fff",border:"1px solid #E2E2E6",borderRadius:8,padding:20,marginBottom:12}}>
                <div style={{fontSize:13,fontWeight:700,marginBottom:12,display:"flex",alignItems:"center",gap:8}}>
                  <div style={{width:6,height:6,borderRadius:"50%",backgroundColor:"#E1251B",flexShrink:0}}/>
                  {phase}
                </div>
                {items.map(item=>(
                  <div key={item} style={{display:"flex",gap:10,padding:"6px 0",borderBottom:"1px solid #F7F7F8",alignItems:"flex-start"}}>
                    <div style={{width:15,height:15,borderRadius:3,border:"1.5px solid #C8C8CF",flexShrink:0,marginTop:2}}/>
                    <span style={{color:"#52525E",fontSize:13,lineHeight:1.5}}>{item}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
