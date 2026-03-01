import { useState } from "react";

const TABS = ["Overview","Anatomy","Variants","States","Usage","Tokens","Figma Guide"];

// ─── TOKENS ──────────────────────────────────────────────────────────────────
const T = {
  bg: "#09090D", surface: "#FFFFFF", surfaceSubtle: "#F7F7F8",
  border: "#E2E2E6", borderStrong: "#C8C8CF",
  textPrimary: "#09090D", textSecondary: "#52525E", textTertiary: "#8E8E9A",
  textDisabled: "#C8C8CF", accent: "#E1251B",
  // status palettes
  success:  { bg:"#F0FBF6", text:"#005535", border:"#4AB98A", dot:"#008856" },
  warning:  { bg:"#FFFBF0", text:"#734A00", border:"#FFD24A", dot:"#F5A800" },
  danger:   { bg:"#FFF0F0", text:"#A0170F", border:"#F76B68", dot:"#B91C1C" },
  info:     { bg:"#F0F6FF", text:"#07469E", border:"#6AABFD", dot:"#1A78F0" },
  neutral:  { bg:"#F7F7F8", text:"#52525E", border:"#C8C8CF", dot:"#8E8E9A" },
  purple:   { bg:"#F5F0FF", text:"#4C1D95", border:"#A78BFA", dot:"#7C3AED" },
};

// ─── BADGE COMPONENT ─────────────────────────────────────────────────────────
function Badge({ variant="neutral", size="md", shape="pill", type="status",
                 label="Label", showDot=false, showIcon=false, showCount=false,
                 count=0, dismissible=false, outline=false, dark=false }) {

  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const pal = T[variant] || T.neutral;

  const sizes = {
    sm: { fontSize:11, fontWeight:600, px:6, py:2, gap:4, dot:6, iconSz:10, radius: shape==="pill"?"9999px":"4px" },
    md: { fontSize:12, fontWeight:600, px:8, py:3, gap:4, dot:7, iconSz:12, radius: shape==="pill"?"9999px":"4px" },
    lg: { fontSize:13, fontWeight:500, px:10, py:4, gap:5, dot:8, iconSz:14, radius: shape==="pill"?"9999px":"6px" },
  };
  const s = sizes[size] || sizes.md;

  const bg = outline ? "transparent" : dark ? `${pal.dot}22` : pal.bg;
  const col = dark ? pal.border : pal.text;
  const bdr = outline ? `1.5px solid ${pal.border}` : dark ? `1px solid ${pal.dot}44` : `1px solid ${pal.border}`;

  // Dot indicator
  const Dot = () => (
    <span style={{ width:s.dot, height:s.dot, borderRadius:"50%", backgroundColor: outline||dark ? pal.dot : pal.dot, flexShrink:0, display:"inline-block" }}/>
  );

  // Simple inline icons per variant
  const ICONS = {
    success: <svg width={s.iconSz} height={s.iconSz} viewBox="0 0 12 12" fill="none"><path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>,
    warning: <svg width={s.iconSz} height={s.iconSz} viewBox="0 0 12 12" fill="none"><path d="M6 2L11 10H1L6 2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M6 5v3M6 9.5h.01" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
    danger:  <svg width={s.iconSz} height={s.iconSz} viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.3"/><path d="M6 3.5v3M6 8.5h.01" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
    info:    <svg width={s.iconSz} height={s.iconSz} viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.3"/><path d="M6 5.5v3M6 3.5h.01" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
    neutral: <svg width={s.iconSz} height={s.iconSz} viewBox="0 0 12 12" fill="none"><circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.3"/><path d="M6 5.5v3M6 3.5h.01" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>,
    purple:  <svg width={s.iconSz} height={s.iconSz} viewBox="0 0 12 12" fill="none"><path d="M6 1l1.3 3.5H11L8 6.9l1 3.5L6 8.5l-3 1.9 1-3.5L1 4.5h3.7L6 1z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg>,
  };

  return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap:s.gap,
      padding:`${s.py}px ${s.px}px`,
      backgroundColor:bg, color:col,
      border:bdr, borderRadius:s.radius,
      fontSize:s.fontSize, fontWeight:s.fontWeight,
      fontFamily:"Inter,sans-serif", lineHeight:"16px",
      letterSpacing:.1, whiteSpace:"nowrap",
    }}>
      {showDot && <Dot/>}
      {showIcon && !showDot && <span style={{display:"flex",color:col}}>{ICONS[variant]||ICONS.neutral}</span>}
      {showCount ? (
        <span style={{minWidth:16,textAlign:"center"}}>{count>99?"99+":count}</span>
      ) : label}
      {dismissible && (
        <span onClick={()=>setDismissed(true)} style={{display:"flex",cursor:"pointer",opacity:.6,marginLeft:2}}>
          <svg width={s.iconSz} height={s.iconSz} viewBox="0 0 12 12" fill="none"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
        </span>
      )}
    </span>
  );
}

// ─── SWATCH ROW ──────────────────────────────────────────────────────────────
function SwatchRow({ token, value, desc }) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:12,padding:"8px 0",borderBottom:"1px solid #F0F0F2"}}>
      <div style={{width:24,height:24,borderRadius:4,backgroundColor:value,border:"1px solid #E2E2E6",flexShrink:0}}/>
      <code style={{fontSize:12,fontFamily:"JetBrains Mono,monospace",color:"#09090D",minWidth:280}}>{token}</code>
      <code style={{fontSize:12,fontFamily:"JetBrains Mono,monospace",color:"#8E8E9A",minWidth:90}}>{value}</code>
      <span style={{fontSize:12,color:"#52525E"}}>{desc}</span>
    </div>
  );
}

function Section({ title, children, mb=24 }) {
  return (
    <div style={{marginBottom:mb}}>
      <h3 style={{fontSize:15,fontWeight:700,color:"#09090D",marginBottom:12,marginTop:0}}>{title}</h3>
      {children}
    </div>
  );
}

function Card({ children, p=20 }) {
  return <div style={{backgroundColor:"#fff",border:"1px solid #E2E2E6",borderRadius:8,padding:p}}>{children}</div>;
}

function DemoRow({ label, children }) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:8,padding:"10px 0",borderBottom:"1px solid #F7F7F8",flexWrap:"wrap"}}>
      <span style={{fontSize:12,color:"#8E8E9A",minWidth:120,fontFamily:"Inter,sans-serif"}}>{label}</span>
      {children}
    </div>
  );
}

function PropToggle({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding:"4px 10px",fontSize:12,fontWeight:500,border:`1px solid ${active?"#09090D":"#E2E2E6"}`,
      borderRadius:6,cursor:"pointer",backgroundColor:active?"#09090D":"#fff",
      color:active?"#fff":"#52525E",fontFamily:"Inter,sans-serif",transition:"all 100ms",
    }}>{label}</button>
  );
}

// ─── MAIN ────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("Overview");

  // Playground state
  const [pgVariant, setPgVariant] = useState("success");
  const [pgSize, setPgSize] = useState("md");
  const [pgShape, setPgShape] = useState("pill");
  const [pgDot, setPgDot] = useState(false);
  const [pgIcon, setPgIcon] = useState(false);
  const [pgDismiss, setPgDismiss] = useState(false);
  const [pgOutline, setPgOutline] = useState(false);
  const [pgDark, setPgDark] = useState(false);
  const [pgKey, setPgKey] = useState(0); // to reset dismissed

  const variants = ["success","warning","danger","info","neutral","purple"];

  return (
    <div style={{fontFamily:"Inter,-apple-system,sans-serif",backgroundColor:"#F7F7F8",minHeight:"100vh",color:"#09090D"}}>

      {/* HEADER */}
      <div style={{backgroundColor:"#09090D",color:"#fff",padding:"20px 32px"}}>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:6}}>
          <div style={{width:34,height:34,backgroundColor:"#E1251B",borderRadius:7,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,fontSize:13,letterSpacing:-.5,flexShrink:0}}>DK</div>
          <div>
            <div style={{fontWeight:700,fontSize:17,letterSpacing:-.3}}>DOKU Design System</div>
            <div style={{fontSize:11,color:"#8E8E9A",marginTop:2}}>Badge / Status Tag — Component Spec v0.1</div>
          </div>
          <div style={{marginLeft:"auto",display:"flex",gap:6}}>
            {["P0","Component 4/~20"].map(l=>(
              <span key={l} style={{fontSize:11,fontWeight:600,padding:"3px 8px",borderRadius:4,backgroundColor: l==="P0"?"#E1251B":"#1E1E26",color:"#fff"}}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* TABS */}
      <div style={{backgroundColor:"#fff",borderBottom:"1px solid #E2E2E6",padding:"0 32px",display:"flex",gap:2,overflowX:"auto"}}>
        {TABS.map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{
            padding:"11px 14px",fontSize:13,fontWeight:500,border:"none",background:"none",
            cursor:"pointer",color:tab===t?"#09090D":"#8E8E9A",whiteSpace:"nowrap",
            borderBottom:tab===t?"2px solid #E1251B":"2px solid transparent",marginBottom:-1,
          }}>{t}</button>
        ))}
      </div>

      <div style={{padding:"28px 32px",maxWidth:1080}}>

        {/* ── OVERVIEW ── */}
        {tab==="Overview" && (
          <div>
            <div style={{marginBottom:24}}>
              <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Badge / Status Tag</h2>
              <p style={{color:"#52525E",fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0}}>
                Badges communicate short, categorical metadata — status, counts, labels, and states. In DOKU Dashboard, they appear in transaction tables, order lists, API logs, and nav counters. They must be scannable at a glance across dense data views.
              </p>
            </div>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:28}}>
              {[
                {icon:"🎯", title:"Single responsibility", desc:"One badge = one piece of information. Don't stack meaning."},
                {icon:"📐", title:"Compact by default", desc:"md (28px tall) is the standard. sm only for table cells and tight spaces."},
                {icon:"♿", title:"Never color-only", desc:"Always pair color with a text label. Dot or icon is additive, not a replacement."},
              ].map(c=>(
                <Card key={c.title}>
                  <div style={{fontSize:20,marginBottom:8}}>{c.icon}</div>
                  <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{c.title}</div>
                  <div style={{fontSize:12,color:"#6E6E7C",lineHeight:1.6}}>{c.desc}</div>
                </Card>
              ))}
            </div>

            {/* Quick gallery */}
            <Section title="Quick Gallery">
              <Card>
                <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:16}}>
                  <Badge variant="success" label="Success" showDot/>
                  <Badge variant="warning" label="Pending" showDot/>
                  <Badge variant="danger"  label="Failed" showDot/>
                  <Badge variant="info"    label="Processing" showDot/>
                  <Badge variant="neutral" label="Draft" showDot/>
                  <Badge variant="purple"  label="Beta" showDot/>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:16}}>
                  <Badge variant="success" label="Settled" showIcon/>
                  <Badge variant="warning" label="Review" showIcon/>
                  <Badge variant="danger"  label="Declined" showIcon/>
                  <Badge variant="info"    label="Queued" showIcon/>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:16}}>
                  <Badge variant="success" label="Success" outline/>
                  <Badge variant="warning" label="Pending" outline/>
                  <Badge variant="danger"  label="Failed" outline/>
                  <Badge variant="info"    label="Info" outline/>
                  <Badge variant="neutral" label="Neutral" outline/>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:8,alignItems:"center"}}>
                  <Badge variant="success" label="Success" size="sm"/>
                  <Badge variant="warning" label="Pending" size="md"/>
                  <Badge variant="danger"  label="Failed"  size="lg"/>
                  <Badge variant="neutral" label="Draft" dismissible/>
                  <Badge key={pgKey} variant="info" label="Dismissible — click ×" dismissible/>
                </div>
              </Card>
            </Section>

            {/* DOKU-specific use cases */}
            <Section title="DOKU-specific Semantics">
              <Card>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                  {[
                    {label:"Settlement",  badges:[["success","Settled"],["warning","Pending"],["info","In Progress"]]},
                    {label:"Transaction", badges:[["success","Captured"],["danger","Declined"],["warning","Pending"],["neutral","Voided"]]},
                    {label:"API / Log",   badges:[["success","200 OK"],["danger","500 Error"],["warning","429 Rate Limited"],["info","201 Created"]]},
                    {label:"KYC / Merchant",badges:[["success","Verified"],["warning","Under Review"],["danger","Rejected"],["neutral","Unverified"]]},
                  ].map(g=>(
                    <div key={g.label} style={{padding:12,backgroundColor:"#F7F7F8",borderRadius:6}}>
                      <div style={{fontSize:11,fontWeight:600,color:"#8E8E9A",letterSpacing:.5,textTransform:"uppercase",marginBottom:8}}>{g.label}</div>
                      <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                        {g.badges.map(([v,l])=><Badge key={l} variant={v} label={l} showDot size="sm"/>)}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </Section>
          </div>
        )}

        {/* ── ANATOMY ── */}
        {tab==="Anatomy" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Anatomy</h2>
            <p style={{color:"#52525E",fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>
              A badge is a single inline-flex container with optional leading indicator, a text label, and optional trailing dismiss control. All slots are optional except the label.
            </p>

            {/* Anatomy diagram */}
            <Card p={32}>
              <div style={{display:"flex",justifyContent:"center",marginBottom:32}}>
                <div style={{position:"relative",display:"inline-flex",alignItems:"center",gap:6,padding:"6px 12px",backgroundColor:"#F0FBF6",border:"1px solid #4AB98A",borderRadius:9999,fontSize:13,fontWeight:600,color:"#005535",fontFamily:"Inter,sans-serif"}}>
                  {/* dot */}
                  <span style={{width:8,height:8,borderRadius:"50%",backgroundColor:"#008856",display:"inline-block"}}/>
                  {/* label */}
                  <span>Settled</span>
                  {/* dismiss */}
                  <span style={{display:"flex",opacity:.6}}>
                    <svg width={12} height={12} viewBox="0 0 12 12" fill="none"><path d="M2 2l8 8M10 2l-8 8" stroke="#005535" strokeWidth="1.5" strokeLinecap="round"/></svg>
                  </span>

                  {/* callout lines */}
                  {[
                    {label:"1 — Container",   top:-52, left:"50%", note:"inline-flex · pill or square · border + bg"},
                    {label:"2 — Dot indicator",bottom:-44,left:4,   note:"6–8px circle · semantic color"},
                    {label:"3 — Text label",  bottom:-44,left:"40%",note:"Inter Medium 11–13px · required"},
                    {label:"4 — Dismiss",     bottom:-44,right:4,   note:"12px × icon · optional · removes badge"},
                  ].map((c,i)=>(null))}
                </div>
              </div>

              {/* Anatomy table */}
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <thead>
                  <tr style={{backgroundColor:"#F7F7F8",borderBottom:"1px solid #E2E2E6"}}>
                    {["#","Slot","Required","Notes"].map(h=>(
                      <th key={h} style={{padding:"8px 12px",textAlign:"left",fontSize:11,fontWeight:600,color:"#52525E",letterSpacing:.4,textTransform:"uppercase"}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    [1,"Container","Yes","inline-flex row, padding controlled by size token, border-radius by shape prop (pill=full, square=4–6px)"],
                    [2,"Leading Indicator","No","Choice of: status dot (●) OR icon (svg 10–14px). Never both simultaneously."],
                    [3,"Text Label","Yes","Short, ≤2 words preferred. Sentence case. Never all-caps for transaction status."],
                    [4,"Count / Number","No","Used in nav notification badges only (integer, not status). Replaces label."],
                    [5,"Dismiss (×)","No","Shown only when dismissible=true. Clicking removes badge from DOM."],
                  ].map(([n,s,r,d])=>(
                    <tr key={n} style={{borderBottom:"1px solid #F0F0F2"}}>
                      <td style={{padding:"10px 12px",fontWeight:700,color:"#E1251B",width:28}}>{n}</td>
                      <td style={{padding:"10px 12px",fontWeight:600}}>{s}</td>
                      <td style={{padding:"10px 12px"}}><span style={{fontSize:11,fontWeight:600,padding:"2px 6px",borderRadius:4,backgroundColor:r==="Yes"?"#09090D":"#F0F0F2",color:r==="Yes"?"#fff":"#52525E"}}>{r}</span></td>
                      <td style={{padding:"10px 12px",color:"#52525E",fontSize:12,lineHeight:1.5}}>{d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>

            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginTop:16}}>
              <Section title="Shape: Pill vs Square">
                <Card>
                  <div style={{display:"flex",gap:8,marginBottom:12}}>
                    <Badge variant="success" label="Pill shape" shape="pill" showDot/>
                    <Badge variant="info" label="Square shape" shape="square" showDot/>
                  </div>
                  <p style={{fontSize:12,color:"#52525E",margin:0,lineHeight:1.6}}>
                    <strong>Pill</strong> — default. Use for status, semantic labels.<br/>
                    <strong>Square</strong> — use for category tags, filter chips, and developer labels (HTTP methods).
                  </p>
                </Card>
              </Section>
              <Section title="Sizing reference">
                <Card>
                  <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:12}}>
                    <Badge variant="neutral" label="SM — 22px" size="sm"/>
                    <Badge variant="neutral" label="MD — 28px" size="md"/>
                    <Badge variant="neutral" label="LG — 32px" size="lg"/>
                  </div>
                  <p style={{fontSize:12,color:"#52525E",margin:0,lineHeight:1.6}}>
                    <strong>SM</strong> — table cells, compact lists.<br/>
                    <strong>MD</strong> — default everywhere else.<br/>
                    <strong>LG</strong> — detail pages, cards, featured status.
                  </p>
                </Card>
              </Section>
            </div>
          </div>
        )}

        {/* ── VARIANTS ── */}
        {tab==="Variants" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Variants</h2>
            <p style={{color:"#52525E",fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>
              Six semantic color variants × three visual styles (filled, outline, dark). Shape and size are orthogonal.
            </p>

            {/* Full variant matrix */}
            <Section title="Filled (default)">
              <Card>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                  <thead>
                    <tr style={{backgroundColor:"#F7F7F8",borderBottom:"1px solid #E2E2E6"}}>
                      {["Variant","No indicator","With dot","With icon","Dismissible","Use case"].map(h=>(
                        <th key={h} style={{padding:"8px 12px",textAlign:"left",fontSize:11,fontWeight:600,color:"#52525E",letterSpacing:.4,textTransform:"uppercase"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["success","Settled","Settled","Settled","Settled","Payment captured, KYC verified, API 2xx"],
                      ["warning","Pending","Pending","Pending","Pending","Awaiting action, under review, expiring soon"],
                      ["danger", "Failed", "Failed", "Failed", "Failed", "Declined, expired, 4xx/5xx, rejected"],
                      ["info",   "Processing","Processing","Processing","Processing","In transit, queued, webhook fired"],
                      ["neutral","Draft",  "Draft",  "Draft",  "Draft",  "Inactive, archived, N/A, unnamed"],
                      ["purple", "Beta",   "Beta",   "Beta",   "Beta",   "Feature flags, experimental, new products"],
                    ].map(([v,l1,l2,l3,l4,note])=>(
                      <tr key={v} style={{borderBottom:"1px solid #F0F0F2"}}>
                        <td style={{padding:"10px 12px",fontWeight:600,textTransform:"capitalize",fontSize:12}}>{v}</td>
                        <td style={{padding:"10px 12px"}}><Badge variant={v} label={l1}/></td>
                        <td style={{padding:"10px 12px"}}><Badge variant={v} label={l2} showDot/></td>
                        <td style={{padding:"10px 12px"}}><Badge variant={v} label={l3} showIcon/></td>
                        <td style={{padding:"10px 12px"}}><Badge variant={v} label={l4} dismissible key={v}/></td>
                        <td style={{padding:"10px 12px",fontSize:11,color:"#6E6E7C",lineHeight:1.5}}>{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </Section>

            <Section title="Outline style">
              <Card>
                <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                  {variants.map(v=><Badge key={v} variant={v} label={v.charAt(0).toUpperCase()+v.slice(1)} outline/>)}
                </div>
                <p style={{fontSize:12,color:"#52525E",marginTop:12,marginBottom:0,lineHeight:1.6}}>Outline style is transparent bg with colored border and text. Use when you need less visual weight — e.g. inside already-colored table rows or filter chips.</p>
              </Card>
            </Section>

            <Section title="Dark / Inverted (for dark backgrounds)">
              <Card>
                <div style={{backgroundColor:"#09090D",borderRadius:8,padding:16,display:"flex",flexWrap:"wrap",gap:8}}>
                  {variants.map(v=><Badge key={v} variant={v} label={v.charAt(0).toUpperCase()+v.slice(1)} dark showDot/>)}
                </div>
                <p style={{fontSize:12,color:"#52525E",marginTop:12,marginBottom:0,lineHeight:1.6}}>Dark style uses a translucent bg (color at ~13% opacity) with full-saturation dot and light text. Use on dark surfaces: dark sidebar, dark modals, dark charts.</p>
              </Card>
            </Section>

            <Section title="HTTP Method Tags (Developer Portal)">
              <Card>
                <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
                  {[["GET","info"],["POST","success"],["PUT","warning"],["PATCH","purple"],["DELETE","danger"]].map(([m,v])=>(
                    <Badge key={m} variant={v} label={m} shape="square" size="sm"/>
                  ))}
                </div>
                <p style={{fontSize:12,color:"#52525E",marginTop:12,marginBottom:0,lineHeight:1.6}}>Square shape. Used exclusively in API reference tables and developer documentation. Typography uses <code style={{fontSize:11,fontFamily:"JetBrains Mono,monospace"}}>JetBrains Mono</code> weight 600.</p>
              </Card>
            </Section>

            <Section title="Nav count badge">
              <Card>
                <div style={{display:"flex",gap:16,alignItems:"center"}}>
                  {[1,5,12,99,150].map(n=>(
                    <div key={n} style={{display:"flex",alignItems:"center",gap:8}}>
                      <span style={{fontSize:13,color:"#52525E"}}>Notifications</span>
                      <span style={{minWidth:18,height:18,borderRadius:9999,backgroundColor:"#E1251B",color:"#fff",fontSize:10,fontWeight:700,fontFamily:"Inter,sans-serif",display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"0 5px"}}>{n>99?"99+":n}</span>
                    </div>
                  ))}
                </div>
                <p style={{fontSize:12,color:"#52525E",marginTop:12,marginBottom:0,lineHeight:1.6}}>Navigation notification count uses brand red (#E1251B). Not a status badge — never use red filled badge for semantic status (use danger variant instead).</p>
              </Card>
            </Section>
          </div>
        )}

        {/* ── STATES ── */}
        {tab==="States" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>States</h2>
            <p style={{color:"#52525E",fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>
              Badges are largely static display elements. The only interactive state is dismissible. Loading/skeleton states are handled by the Skeleton component.
            </p>

            <Section title="Interactive Playground">
              <Card>
                <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:16}}>
                  <div>
                    <div style={{fontSize:11,fontWeight:600,color:"#8E8E9A",marginBottom:6,textTransform:"uppercase",letterSpacing:.5}}>Variant</div>
                    <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                      {variants.map(v=><PropToggle key={v} label={v} active={pgVariant===v} onClick={()=>setPgVariant(v)}/>)}
                    </div>
                  </div>
                </div>
                <div style={{display:"flex",gap:24,flexWrap:"wrap",marginBottom:16}}>
                  <div>
                    <div style={{fontSize:11,fontWeight:600,color:"#8E8E9A",marginBottom:6,textTransform:"uppercase",letterSpacing:.5}}>Size</div>
                    <div style={{display:"flex",gap:4}}>
                      {["sm","md","lg"].map(s=><PropToggle key={s} label={s.toUpperCase()} active={pgSize===s} onClick={()=>setPgSize(s)}/>)}
                    </div>
                  </div>
                  <div>
                    <div style={{fontSize:11,fontWeight:600,color:"#8E8E9A",marginBottom:6,textTransform:"uppercase",letterSpacing:.5}}>Shape</div>
                    <div style={{display:"flex",gap:4}}>
                      {["pill","square"].map(s=><PropToggle key={s} label={s} active={pgShape===s} onClick={()=>setPgShape(s)}/>)}
                    </div>
                  </div>
                </div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:20}}>
                  <PropToggle label="● Dot" active={pgDot} onClick={()=>{setPgDot(!pgDot);if(!pgDot)setPgIcon(false);}}/>
                  <PropToggle label="⚑ Icon" active={pgIcon} onClick={()=>{setPgIcon(!pgIcon);if(!pgIcon)setPgDot(false);}}/>
                  <PropToggle label="Outline" active={pgOutline} onClick={()=>setPgOutline(!pgOutline)}/>
                  <PropToggle label="Dark bg" active={pgDark} onClick={()=>setPgDark(!pgDark)}/>
                  <PropToggle label="Dismissible" active={pgDismiss} onClick={()=>{setPgDismiss(!pgDismiss);setPgKey(k=>k+1);}}/>
                </div>
                <div style={{padding:24,borderRadius:8,backgroundColor:pgDark?"#09090D":"#F7F7F8",display:"flex",alignItems:"center",justifyContent:"center",minHeight:72}}>
                  <Badge key={pgKey} variant={pgVariant} size={pgSize} shape={pgShape} showDot={pgDot} showIcon={pgIcon} outline={pgOutline} dark={pgDark} dismissible={pgDismiss} label={pgVariant.charAt(0).toUpperCase()+pgVariant.slice(1)}/>
                </div>
                <div style={{marginTop:12,padding:"10px 14px",backgroundColor:"#F7F7F8",borderRadius:6}}>
                  <code style={{fontSize:12,fontFamily:"JetBrains Mono,monospace",color:"#52525E"}}>
                    {`<Badge variant="${pgVariant}" size="${pgSize}" shape="${pgShape}"${pgDot?' showDot':''}${pgIcon?' showIcon':''}${pgOutline?' outline':''}${pgDark?' dark':''}${pgDismiss?' dismissible':''} />`}
                  </code>
                </div>
              </Card>
            </Section>

            <Section title="State Matrix">
              <Card p={0}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                  <thead>
                    <tr style={{backgroundColor:"#F7F7F8",borderBottom:"1px solid #E2E2E6"}}>
                      {["State","Preview","Description","When to use"].map(h=>(
                        <th key={h} style={{padding:"10px 16px",textAlign:"left",fontSize:11,fontWeight:600,color:"#52525E",letterSpacing:.4,textTransform:"uppercase"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Default","success","Settled","Standard display state. No interaction.","All read-only status displays"],
                      ["Dismissible","warning","Pending","Has × control. Hover lightens × to full opacity.","Filter tags, applied filters, temporary labels"],
                      ["Loading / Skeleton",null,null,"Replaced by skeleton shimmer block ~60px wide.","Data still loading — use Skeleton component"],
                    ].map(([state,v,l,desc,when],i)=>(
                      <tr key={state} style={{borderBottom:"1px solid #F0F0F2",backgroundColor:i%2?"#FAFAFA":"#fff"}}>
                        <td style={{padding:"12px 16px",fontWeight:600}}>{state}</td>
                        <td style={{padding:"12px 16px"}}>
                          {v ? <Badge variant={v} label={l} showDot dismissible={state==="Dismissible"} key={state}/> :
                            <div style={{width:64,height:20,borderRadius:9999,backgroundColor:"#E2E2E6",backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#F0F0F2 50%,#E2E2E6 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite"}}/>
                          }
                        </td>
                        <td style={{padding:"12px 16px",color:"#52525E",fontSize:12,lineHeight:1.5}}>{desc}</td>
                        <td style={{padding:"12px 16px",color:"#6E6E7C",fontSize:12,lineHeight:1.5}}>{when}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </Section>
          </div>
        )}

        {/* ── USAGE ── */}
        {tab==="Usage" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Usage Guidelines</h2>
            <p style={{color:"#52525E",fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>
              Rules that keep the DOKU Dashboard consistent and accessible across merchant and developer surfaces.
            </p>

            {/* Do / Don't */}
            <Section title="Do / Don't">
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                <div style={{backgroundColor:"#F0FBF6",border:"1px solid #4AB98A",borderRadius:8,padding:16}}>
                  <div style={{fontSize:12,fontWeight:700,color:"#005535",letterSpacing:.5,textTransform:"uppercase",marginBottom:12}}>✓ Do</div>
                  {[
                    ["Keep text short — 1–2 words max", <><Badge variant="success" label="Settled" showDot/> <Badge variant="danger" label="Declined" showDot/></>],
                    ["Use dot for ongoing/pulse states", <Badge variant="warning" label="Processing" showDot/>],
                    ["Use correct semantic mapping", <><Badge variant="success" label="200 OK" size="sm" shape="square"/> <Badge variant="danger" label="404" size="sm" shape="square"/></>],
                    ["Pair badge with full label in tooltips/ARIA", <><Badge variant="warning" label="Pending" showDot/><span style={{fontSize:11,color:"#52525E",marginLeft:4}}>aria-label="Payment pending review"</span></>],
                  ].map(([rule,demo])=>(
                    <div key={rule} style={{marginBottom:12}}>
                      <div style={{fontSize:12,color:"#005535",marginBottom:6,lineHeight:1.5}}>{rule}</div>
                      <div style={{display:"flex",alignItems:"center",gap:4,flexWrap:"wrap"}}>{demo}</div>
                    </div>
                  ))}
                </div>
                <div style={{backgroundColor:"#FFF0F0",border:"1px solid #F76B68",borderRadius:8,padding:16}}>
                  <div style={{fontSize:12,fontWeight:700,color:"#A0170F",letterSpacing:.5,textTransform:"uppercase",marginBottom:12}}>✗ Don't</div>
                  {[
                    ["Don't use brand red (#E1251B) for danger status — use the danger variant","Use danger variant (#B91C1C token) for errors"],
                    ["Don't write long labels","\"Awaiting Merchant Confirmation\" → \"Pending\""],
                    ["Don't use color alone — always include label","A red dot without text fails accessibility"],
                    ["Don't use badge for primary actions","Badges are labels, not buttons. Use Button component for actions"],
                  ].map(([rule,fix])=>(
                    <div key={rule} style={{marginBottom:12}}>
                      <div style={{fontSize:12,color:"#A0170F",marginBottom:4,lineHeight:1.5}}>{rule}</div>
                      <div style={{fontSize:11,color:"#734A00",backgroundColor:"#FFFBF0",padding:"4px 8px",borderRadius:4}}>{fix}</div>
                    </div>
                  ))}
                </div>
              </div>
            </Section>

            {/* Context rules */}
            <Section title="Context-specific rules">
              <Card>
                <DemoRow label="Transaction table">
                  <Badge variant="success" label="Settled" showDot size="sm"/>
                  <Badge variant="warning" label="Pending" showDot size="sm"/>
                  <Badge variant="danger"  label="Failed"  showDot size="sm"/>
                  <span style={{fontSize:12,color:"#8E8E9A",marginLeft:4}}>→ Always SM, pill, with dot. No dismiss.</span>
                </DemoRow>
                <DemoRow label="API response log">
                  <Badge variant="success" label="200" size="sm" shape="square"/>
                  <Badge variant="success" label="201" size="sm" shape="square"/>
                  <Badge variant="danger"  label="400" size="sm" shape="square"/>
                  <Badge variant="danger"  label="500" size="sm" shape="square"/>
                  <span style={{fontSize:12,color:"#8E8E9A",marginLeft:4}}>→ SM square. JetBrains Mono font.</span>
                </DemoRow>
                <DemoRow label="Card / page header">
                  <Badge variant="info" label="Processing" showDot size="md"/>
                  <Badge variant="purple" label="Beta" size="md"/>
                  <span style={{fontSize:12,color:"#8E8E9A",marginLeft:4}}>→ MD size, pill. Icon optional.</span>
                </DemoRow>
                <DemoRow label="Applied filter chips">
                  <Badge variant="neutral" label="Last 30 days" dismissible size="md" shape="square"/>
                  <Badge variant="neutral" label="IDR > 1,000,000" dismissible size="md" shape="square"/>
                  <span style={{fontSize:12,color:"#8E8E9A",marginLeft:4}}>→ Neutral, square, dismissible.</span>
                </DemoRow>
                <DemoRow label="Nav notification count">
                  <span style={{fontSize:13,color:"#52525E"}}>Alerts</span>
                  <span style={{minWidth:18,height:18,borderRadius:9999,backgroundColor:"#E1251B",color:"#fff",fontSize:10,fontWeight:700,fontFamily:"Inter,sans-serif",display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"0 5px"}}>12</span>
                  <span style={{fontSize:12,color:"#8E8E9A",marginLeft:4}}>→ Brand red. Count only. Not a status badge.</span>
                </DemoRow>
              </Card>
            </Section>

            {/* Accessibility */}
            <Section title="Accessibility">
              <Card>
                {[
                  ["Color contrast","All filled variants meet WCAG AA (4.5:1) for text on background. Verified against palette primitives."],
                  ["aria-label","When badge stands alone (no adjacent text), add aria-label with full context: aria-label=\"Transaction status: Settled\""],
                  ["role","Informational badges use role=\"status\" or role=\"img\". Interactive dismiss uses role=\"button\" with aria-label=\"Remove [label] filter\""],
                  ["Keyboard","Dismissible badges must be reachable by Tab and closeable via Enter/Space. Focus ring uses border-color: #09090D (focus token)."],
                  ["Motion","No animation on badge itself. If you animate badge appearance (fade-in), respect prefers-reduced-motion."],
                ].map(([title,desc])=>(
                  <div key={title} style={{padding:"10px 0",borderBottom:"1px solid #F0F0F2",display:"flex",gap:12}}>
                    <span style={{fontWeight:600,fontSize:13,minWidth:150,color:"#09090D"}}>{title}</span>
                    <span style={{fontSize:13,color:"#52525E",lineHeight:1.6}}>{desc}</span>
                  </div>
                ))}
              </Card>
            </Section>
          </div>
        )}

        {/* ── TOKENS ── */}
        {tab==="Tokens" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Design Tokens</h2>
            <p style={{color:"#52525E",fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>
              Component-level tokens reference semantic tokens, which in turn reference primitives. Never hardcode hex in components.
            </p>

            {variants.map(v=>{
              const pal = T[v];
              return (
                <Section key={v} title={v.charAt(0).toUpperCase()+v.slice(1)} mb={16}>
                  <Card p={16}>
                    <div style={{marginBottom:4}}>
                      <SwatchRow token={`badge.${v}.bg`}     value={pal.bg}     desc={`Filled background`}/>
                      <SwatchRow token={`badge.${v}.text`}   value={pal.text}   desc={`Label + icon color`}/>
                      <SwatchRow token={`badge.${v}.border`} value={pal.border} desc={`Border (filled) / border+text (outline)`}/>
                      <SwatchRow token={`badge.${v}.dot`}    value={pal.dot}    desc={`Status dot fill`}/>
                    </div>
                  </Card>
                </Section>
              );
            })}

            <Section title="Size tokens">
              <Card>
                {[
                  ["badge.size.sm.fontSize","11px","SM text"],
                  ["badge.size.sm.paddingX","6px","SM horizontal padding"],
                  ["badge.size.sm.paddingY","2px","SM vertical padding"],
                  ["badge.size.md.fontSize","12px","MD text (default)"],
                  ["badge.size.md.paddingX","8px","MD horizontal padding"],
                  ["badge.size.md.paddingY","3px","MD vertical padding"],
                  ["badge.size.lg.fontSize","13px","LG text"],
                  ["badge.size.lg.paddingX","10px","LG horizontal padding"],
                  ["badge.size.lg.paddingY","4px","LG vertical padding"],
                  ["badge.radius.pill","9999px","Pill shape"],
                  ["badge.radius.square","4px","Square SM/MD"],
                  ["badge.radius.squareLg","6px","Square LG"],
                  ["badge.fontWeight","600","All badge text weight"],
                  ["badge.fontFamily","Inter","Badge typography"],
                  ["badge.codeFamily","JetBrains Mono","HTTP method badges"],
                ].map(([token,val,desc])=>(
                  <div key={token} style={{display:"flex",gap:12,padding:"7px 0",borderBottom:"1px solid #F7F7F8",alignItems:"center"}}>
                    <code style={{fontSize:12,fontFamily:"JetBrains Mono,monospace",color:"#09090D",minWidth:280}}>{token}</code>
                    <code style={{fontSize:12,fontFamily:"JetBrains Mono,monospace",color:"#E1251B",minWidth:80}}>{val}</code>
                    <span style={{fontSize:12,color:"#52525E"}}>{desc}</span>
                  </div>
                ))}
              </Card>
            </Section>
          </div>
        )}

        {/* ── FIGMA GUIDE ── */}
        {tab==="Figma Guide" && (
          <div>
            <h2 style={{fontSize:22,fontWeight:700,marginBottom:6}}>Figma Guide</h2>
            <p style={{color:"#52525E",fontSize:14,lineHeight:1.7,maxWidth:680,marginTop:0,marginBottom:24}}>
              How to build the Badge component set in Figma with Tokens Studio and Variables.
            </p>

            {[
              {phase:"1 — Token setup", steps:[
                "Add badge.* tokens to Tokens Studio (6 variants × 4 tokens = 24 entries)",
                "Create Figma Variables: Light and Dark collections for each badge color",
                "Create Text Styles: Badge/SM, Badge/MD, Badge/LG using Inter 600; Badge/Code using JetBrains Mono 600",
              ]},
              {phase:"2 — Base frame", steps:[
                "Frame: Auto Layout Horizontal, Center alignment",
                "Padding: linked to badge.size.md.paddingX / paddingY variables",
                "Fill: badge.success.bg variable (swap per variant)",
                "Border: 1px, badge.success.border variable",
                "Radius: badge.radius.pill variable → 9999px",
                "Clip content: ON",
              ]},
              {phase:"3 — Slots", steps:[
                "Leading Indicator: Frame with Boolean property 'showIndicator'. Contains two instances: Dot (6px circle) and Icon (auto-layout with swap). Mutually exclusive via nested component property.",
                "Label: Text layer, linked to Badge/MD style, content via Text property 'label'",
                "Dismiss: Icon instance (× svg), visibility via Boolean property 'dismissible'. In Figma, connect to prototype interaction to hide on click.",
              ]},
              {phase:"4 — Component properties", steps:[
                "variant (Variant): success / warning / danger / info / neutral / purple — each swaps all 4 color variables at once via Variable Mode",
                "size (Variant): sm / md / lg — swaps spacing and text style",
                "shape (Variant): pill / square — swaps border-radius variable",
                "style (Variant): filled / outline / dark — swaps bg, border, text variables",
                "showDot (Boolean): toggle dot layer visibility",
                "showIcon (Boolean): toggle icon layer (auto-hides dot if both true — use conditional logic in description)",
                "dismissible (Boolean): toggle dismiss layer",
                "label (Text): editable text content",
              ]},
              {phase:"5 — Variant matrix (Figma frames)", steps:[
                "Create Variants grid: 6 variants × 3 styles = 18 base states",
                "Duplicate for 3 sizes = 54 frames total",
                "Use 'Component Set' to group all into one Badge component",
                "Name convention: Badge/variant=success/size=md/style=filled/dot=true",
              ]},
              {phase:"6 — Dark mode", steps:[
                "Create Dark Variable Mode: override bg with color at 13% opacity (dot color + 22 hex = 13%)",
                "Override text/border with badge.*.border value (lighter, readable on dark)",
                "Test on #09090D background — verify 4.5:1 contrast for all 6 variants",
              ]},
              {phase:"7 — HTTP method badges (special)", steps:[
                "Duplicate Badge component, override font family to JetBrains Mono",
                "Fix shape = square, size = sm only",
                "Create separate component: Badge/HTTP with variant = GET/POST/PUT/PATCH/DELETE",
                "Map to same color variables as info/success/warning/purple/danger",
              ]},
            ].map(s=>(
              <Section key={s.phase} title={s.phase} mb={16}>
                <Card>
                  {s.steps.map((step,i)=>(
                    <div key={i} style={{display:"flex",gap:12,padding:"8px 0",borderBottom:"1px solid #F7F7F8",alignItems:"flex-start"}}>
                      <span style={{fontSize:11,fontWeight:700,color:"#E1251B",minWidth:20,paddingTop:2}}>{i+1}</span>
                      <span style={{fontSize:13,color:"#52525E",lineHeight:1.6}}>{step}</span>
                    </div>
                  ))}
                </Card>
              </Section>
            ))}
          </div>
        )}
      </div>

      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');`}</style>
    </div>
  );
}
