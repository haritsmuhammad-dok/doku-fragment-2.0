import { useState } from "react";

// ─── TOKENS ───────────────────────────────────────────────────────────────────
const T = {
  black:       "#09090D",
  black80:     "#1E1E26",
  black60:     "#363640",
  neutral10:   "#F0F0F2",
  neutral20:   "#E2E2E6",
  neutral30:   "#C8C8CF",
  neutral50:   "#8E8E9A",
  neutral70:   "#52525E",
  white:       "#FFFFFF",
  dokulRed:    "#E1251B",
  dokulRedHov: "#C41E15",
  dangerBg:    "#B91C1C",
  dangerHov:   "#991B1B",
  dangerAct:   "#7F1D1D",
  dangerFocus: "rgba(185,28,28,0.25)",
  dangerLight: "#FEF2F2",
  dangerText:  "#7F1D1D",
  dangerBorder:"#FCA5A5",
};

const sizes = {
  xs: { h:28, px:10, fs:12, icon:14, gap:4,  r:4 },
  sm: { h:32, px:12, fs:13, icon:14, gap:6,  r:6 },
  md: { h:36, px:14, fs:14, icon:16, gap:6,  r:6 },
  lg: { h:40, px:16, fs:14, icon:16, gap:8,  r:6 },
  xl: { h:48, px:20, fs:16, icon:18, gap:8,  r:8 },
};

const variantMap = {
  primary:   { bg:T.black,    hov:T.black80,   act:T.black60,   fg:T.white,    border:"none",                    focusRing:"rgba(9,9,13,0.22)" },
  secondary: { bg:T.neutral10,hov:T.neutral20, act:T.neutral30, fg:T.black,    border:"none",                    focusRing:"rgba(9,9,13,0.22)" },
  ghost:     { bg:"transparent",hov:T.neutral10,act:T.neutral20,fg:T.black,    border:`1px solid ${T.neutral20}`, focusRing:"rgba(9,9,13,0.22)" },
  danger:    { bg:T.dangerBg, hov:T.dangerHov, act:T.dangerAct, fg:T.white,    border:"none",                    focusRing:T.dangerFocus },
  accent:    { bg:T.dokulRed, hov:T.dokulRedHov,act:T.dokulRedHov,fg:T.white,  border:"none",                    focusRing:"rgba(225,37,27,0.22)" },
  link:      { bg:"transparent",hov:"transparent",act:"transparent",fg:T.dokulRed,border:"none",                 focusRing:"rgba(225,37,27,0.22)" },
};

// ─── ICONS ────────────────────────────────────────────────────────────────────
const PlusIco  = ({sz=16}) => <svg width={sz} height={sz} viewBox="0 0 16 16" fill="none"><path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>;
const ArrowIco = ({sz=16,l}) => <svg width={sz} height={sz} viewBox="0 0 16 16" fill="none"><path d={l?"M13 8H3M7 4L3 8l4 4":"M3 8h10M9 4l4 4-4 4"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const SpinIco  = ({sz=16}) => <svg width={sz} height={sz} viewBox="0 0 16 16" fill="none" style={{animation:"spin .75s linear infinite"}}><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeOpacity=".25"/><path d="M14 8a6 6 0 01-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>;

// ─── BUTTON ───────────────────────────────────────────────────────────────────
function Btn({ variant="primary", size="md", state="default", label="Button", leadingIcon, trailingIcon, iconOnly, fullWidth, loading }) {
  const s = sizes[size];
  const v = variantMap[variant];
  const disabled = state === "disabled";
  const bg    = disabled ? T.neutral10 : state==="active" ? v.act : state==="hover" ? v.hov : v.bg;
  const fg    = disabled ? T.neutral30 : v.fg;
  const ring  = state==="focus" ? `0 0 0 3px ${v.focusRing}` : "none";
  return (
    <button style={{display:"inline-flex",alignItems:"center",justifyContent:"center",gap:s.gap,height:s.h,padding:iconOnly?0:`0 ${s.px}px`,width:iconOnly?s.h:fullWidth?"100%":"auto",minWidth:iconOnly?s.h:undefined,backgroundColor:bg,color:fg,border:disabled?`1px solid ${T.neutral20}`:(v.border||"none"),borderRadius:s.r,fontSize:s.fs,fontWeight:500,fontFamily:"'Inter',sans-serif",cursor:disabled?"not-allowed":"pointer",boxShadow:ring,textDecoration:variant==="link"&&state==="hover"?"underline":"none",outline:"none",transition:"background 120ms, box-shadow 120ms",whiteSpace:"nowrap"}}>
      {loading?<SpinIco sz={s.icon}/>:leadingIcon==="plus"?<PlusIco sz={s.icon}/>:leadingIcon?<ArrowIco sz={s.icon} l/>:null}
      {!iconOnly&&<span>{loading?"Loading…":label}</span>}
      {!loading&&trailingIcon&&<ArrowIco sz={s.icon}/>}
    </button>
  );
}

// ─── SWATCH ───────────────────────────────────────────────────────────────────
function Swatch({color,label,sub,size=40}) {
  return (
    <div style={{textAlign:"center"}}>
      <div style={{width:size,height:size,borderRadius:6,backgroundColor:color,border:"1px solid rgba(0,0,0,.08)",margin:"0 auto 5px"}}/>
      <div style={{fontSize:11,fontWeight:600}}>{label}</div>
      <div style={{fontSize:10,color:T.neutral50,fontFamily:"monospace"}}>{color}</div>
      {sub&&<div style={{fontSize:10,color:T.neutral50}}>{sub}</div>}
    </div>
  );
}

// ─── TABS ─────────────────────────────────────────────────────────────────────
const TABS = ["Overview","Color","Sizes","Variants","States","Anatomy","Accessibility","Tokens","Figma Guide"];

export default function App() {
  const [tab, setTab] = useState("Overview");
  const [pv, setPv]   = useState("primary");
  const [ps, setPs]   = useState("md");

  return (
    <div style={{fontFamily:"'Inter',-apple-system,sans-serif",backgroundColor:"#F7F7F8",minHeight:"100vh",color:T.black,fontSize:14}}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}*{box-sizing:border-box}`}</style>

      {/* ── HEADER ── */}
      <div style={{backgroundColor:T.black,color:"#fff",padding:"20px 32px"}}>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:6}}>
          <div style={{width:32,height:32,backgroundColor:T.dokulRed,borderRadius:6,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:11,color:"#fff",flexShrink:0}}>DK</div>
          <div>
            <div style={{fontWeight:700,fontSize:16}}>Button Component</div>
            <div style={{fontSize:12,color:T.neutral50,marginTop:2}}>DOKU Design System — v0.1 · Internal Only</div>
          </div>
        </div>
      </div>

      {/* ── TABS ── */}
      <div style={{backgroundColor:"#fff",borderBottom:`1px solid ${T.neutral20}`,padding:"0 32px",display:"flex",gap:2,overflowX:"auto"}}>
        {TABS.map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{padding:"11px 14px",fontSize:12,fontWeight:500,border:"none",background:"none",cursor:"pointer",whiteSpace:"nowrap",color:tab===t?T.black:T.neutral50,borderBottom:tab===t?`2px solid ${T.dokulRed}`:"2px solid transparent",marginBottom:-1}}>
            {t}
          </button>
        ))}
      </div>

      {/* ── CONTENT ── */}
      <div style={{padding:"32px",maxWidth:1100}}>

        {/* ══ OVERVIEW ══ */}
        {tab==="Overview"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Button</h2>
          <p style={{color:T.neutral70,lineHeight:1.7,maxWidth:640,marginBottom:28}}>
            Buttons trigger actions. The visual hierarchy — Primary → Secondary → Ghost → Link — maps directly to action importance. Red is reserved for the <strong>Accent</strong> variant only; <strong>Danger</strong> uses a distinct dark crimson to avoid confusion with DOKU brand color.
          </p>
          <div style={{backgroundColor:T.neutral10,borderRadius:10,padding:"28px 24px",display:"flex",gap:12,flexWrap:"wrap",alignItems:"center",marginBottom:32}}>
            {["primary","secondary","ghost","danger","accent","link"].map(v=>(
              <Btn key={v} variant={v} size="md" label={v.charAt(0).toUpperCase()+v.slice(1)}/>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:14}}>
            {[
              {icon:"⚫",title:"Dark Primary",desc:"Main CTA uses near-black. Confident and premium — never alarming."},
              {icon:"🔴",title:"Danger ≠ Brand Red",desc:"Danger uses dark crimson (#B91C1C). Same red family, clearly deeper and more serious than DOKU Red."},
              {icon:"🎯",title:"Accent = Brand",desc:"DOKU Red (#E1251B) appears only on the Accent variant. Max 1 per screen."},
            ].map(c=>(
              <div key={c.title} style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:18}}>
                <div style={{fontSize:22,marginBottom:8}}>{c.icon}</div>
                <div style={{fontWeight:700,fontSize:13,marginBottom:4}}>{c.title}</div>
                <div style={{fontSize:12,color:T.neutral70,lineHeight:1.6}}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>}

        {/* ══ COLOR ══ */}
        {tab==="Color"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Color</h2>
          <p style={{color:T.neutral70,fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>
            Buttons use three distinct color families. Danger and Accent both live in the red spectrum but are intentionally differentiated by lightness and tone to carry clear semantic meaning.
          </p>

          {/* Primary */}
          <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:24,marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:16}}>Primary — Near Black</div>
            <div style={{display:"flex",gap:20,marginBottom:16,flexWrap:"wrap"}}>
              <Swatch color={T.black}   label="Default"    sub="#09090D"/>
              <Swatch color={T.black80} label="Hover"      sub="#1E1E26"/>
              <Swatch color={T.black60} label="Active"     sub="#363640"/>
              <Swatch color={T.neutral10} label="Disabled BG" sub="#F0F0F2"/>
              <Swatch color={T.white}   label="Foreground" sub="#FFFFFF" />
            </div>
            <div style={{backgroundColor:T.neutral10,borderRadius:6,padding:12,fontSize:12,color:T.neutral70}}>
              Dark background reads as confident and professional — never alarming. Neutral scale keeps it clearly non-destructive.
            </div>
          </div>

          {/* Danger */}
          <div style={{backgroundColor:"#fff",border:`1px solid ${T.dangerBorder}`,borderRadius:8,padding:24,marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:16}}>Danger — Dark Crimson (≠ DOKU Red)</div>
            <div style={{display:"flex",gap:20,marginBottom:16,flexWrap:"wrap"}}>
              <Swatch color={T.dangerBg}  label="Default"    sub="#B91C1C"/>
              <Swatch color={T.dangerHov} label="Hover"      sub="#991B1B"/>
              <Swatch color={T.dangerAct} label="Active"     sub="#7F1D1D"/>
              <Swatch color={T.white}      label="Foreground" sub="#FFFFFF"/>
            </div>
            <div style={{display:"flex",gap:12,alignItems:"flex-start",flexWrap:"wrap"}}>
              <div style={{flex:1,backgroundColor:T.dangerLight,border:`1px solid ${T.dangerBorder}`,borderRadius:6,padding:12,fontSize:12,color:T.dangerText,lineHeight:1.6,minWidth:240}}>
                <strong>Why a different red?</strong> DOKU Red (#E1251B) is bright and warm — a brand signal. Danger uses a darker, cooler crimson (#B91C1C): same red family, but noticeably deeper and more serious in tone. Users distinguish "brand action" from "destructive action" while both remain within the red spectrum.
              </div>
              <div style={{display:"flex",gap:12,alignItems:"center"}}>
                <div style={{textAlign:"center"}}>
                  <Btn variant="accent" size="md" label="Accent"/>
                  <div style={{fontSize:10,color:T.neutral50,marginTop:4}}>#E1251B — Brand</div>
                </div>
                <div style={{fontSize:18,color:T.neutral30}}>vs</div>
                <div style={{textAlign:"center"}}>
                  <Btn variant="danger" size="md" label="Danger"/>
                  <div style={{fontSize:10,color:T.neutral50,marginTop:4}}>#B91C1C — Destructive</div>
                </div>
              </div>
            </div>
          </div>

          {/* Accent */}
          <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:24}}>
            <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:16}}>Accent — DOKU Red (Brand Only)</div>
            <div style={{display:"flex",gap:20,marginBottom:16,flexWrap:"wrap"}}>
              <Swatch color={T.dokulRed}    label="Default"    sub="#E1251B"/>
              <Swatch color={T.dokulRedHov} label="Hover"      sub="#C41E15"/>
              <Swatch color={T.white}        label="Foreground" sub="#FFFFFF"/>
            </div>
            <div style={{backgroundColor:"#FFF0F0",border:"1px solid #FFD6D5",borderRadius:6,padding:12,fontSize:12,color:"#7D110A",lineHeight:1.6}}>
              🔴 Reserved for onboarding CTAs, promotional banners, or a single key branded moment. Max <strong>1 accent button per screen</strong>. Never use for destructive actions.
            </div>
          </div>
        </div>}

        {/* ══ SIZES ══ */}
        {tab==="Sizes"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Sizes</h2>
          <p style={{color:T.neutral70,fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>Five sizes cover every context from dense table actions to hero CTAs. All sizes follow the 4px base grid.</p>

          <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:24,marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:20}}>Size Scale</div>
            <div style={{display:"flex",gap:16,alignItems:"flex-end",marginBottom:28,flexWrap:"wrap"}}>
              {Object.entries(sizes).map(([s,spec])=>(
                <div key={s} style={{textAlign:"center"}}>
                  <Btn variant="primary" size={s} label="Button"/>
                  <div style={{fontSize:11,fontWeight:700,marginTop:8}}>{s.toUpperCase()}</div>
                  <div style={{fontSize:10,color:T.neutral50}}>{spec.h}px</div>
                </div>
              ))}
            </div>
            <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,overflow:"hidden"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
                <thead>
                  <tr style={{backgroundColor:T.neutral10,borderBottom:`1px solid ${T.neutral20}`}}>
                    {["Size","Height","Pad X","Font","Icon","Gap","Radius","Usage"].map(h=>(
                      <th key={h} style={{padding:"10px 14px",textAlign:"left",fontWeight:600,color:T.neutral50,fontSize:12}}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["xs","28px","10px","12px","14px","4px","4px","Table row actions, dense toolbars"],
                    ["sm","32px","12px","13px","14px","6px","6px","Compact UI, secondary actions in cards"],
                    ["md","36px","14px","14px","16px","6px","6px","Default — forms, modals, most UI"],
                    ["lg","40px","16px","14px","16px","8px","6px","Primary CTAs, page headers, forms"],
                    ["xl","48px","20px","16px","18px","8px","8px","Hero sections, onboarding, empty states"],
                  ].map((r,i)=>(
                    <tr key={r[0]} style={{borderBottom:`1px solid #F0F0F2`,backgroundColor:i%2===0?"#fff":"#FAFAFA"}}>
                      {r.map((v,j)=>(
                        <td key={j} style={{padding:"10px 14px",fontFamily:j>0&&j<7?"monospace":"inherit",color:j===0?T.black:j===7?T.neutral50:T.neutral70,fontWeight:j===0?700:400,fontSize:j===7?12:13}}>{v}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:24}}>
            <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:16}}>Width Modes</div>
            <div style={{display:"flex",flexDirection:"column",gap:16}}>
              <div>
                <div style={{fontSize:13,fontWeight:600,marginBottom:8}}>Hug (default) — width wraps content</div>
                <Btn variant="primary" size="md" label="Hug contents"/>
              </div>
              <div>
                <div style={{fontSize:13,fontWeight:600,marginBottom:8}}>Full width — stretches to parent container</div>
                <Btn variant="primary" size="md" label="Fill container" fullWidth/>
              </div>
              <div>
                <div style={{fontSize:13,fontWeight:600,marginBottom:8}}>Icon only — width = height (square)</div>
                <div style={{display:"flex",gap:10,alignItems:"flex-end"}}>
                  {Object.keys(sizes).map(s=>(
                    <div key={s} style={{textAlign:"center"}}>
                      <Btn variant="primary" size={s} iconOnly leadingIcon="plus"/>
                      <div style={{fontSize:10,color:T.neutral50,marginTop:4}}>{s.toUpperCase()}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>}

        {/* ══ VARIANTS ══ */}
        {tab==="Variants"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Variants</h2>
          <p style={{color:T.neutral70,fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>6 variants cover every action type. Choose based on importance and context, not aesthetics.</p>
          {[
            {v:"primary",  title:"Primary",  desc:"The one dominant action per section. Submit, Save, Create, Confirm.",        dos:["One per section/card","Pair with Secondary for 2-action groups","Use in forms, modals, empty states"],donts:["Never more than one per section","Never for navigation","Never for destructive actions"]},
            {v:"secondary",title:"Secondary",desc:"Supporting action. Always paired with Primary. Cancel, Back, Export.",        dos:["Always paired with Primary","Cancel / Back in forms","Export, Download"],donts:["Not as standalone CTA","Not for destructive actions","Not in place of Ghost for inline"]},
            {v:"ghost",    title:"Ghost",    desc:"Low emphasis. Tertiary actions, table rows, icon-only toolbar buttons.",      dos:["Table row actions (Edit, View)","Filter/sort toolbars","Icon-only actions"],donts:["Not as primary CTA","Not on dark backgrounds","Not mixed with link style"]},
            {v:"danger",   title:"Danger",   desc:"Destructive only — Delete, Revoke, Disable. Always requires confirmation.", dos:["Delete, Revoke, Disable","Inside confirmation modal only","Pair with Ghost Cancel"],donts:["Never without confirmation dialog","Never as default action","Never for warnings — use Alert"]},
            {v:"accent",   title:"Accent",   desc:"DOKU brand moment. Onboarding CTAs, promos. Max 1 per screen.",             dos:["Onboarding CTAs","Promo/marketing banners","One key branded action per view"],donts:["Never more than 1 per screen","Never for destructive actions","Never in tables/repeated UI"]},
            {v:"link",     title:"Link",     desc:"Inline text action. No visual weight. 'View all', 'Learn more'.",           dos:["Inline within text or tables","'View all' at list ends","Navigation-style labels"],donts:["Not for form submit","Not styled like nav links","Not when action is primary CTA"]},
          ].map((item,i)=>(
            <div key={item.v} style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:20,marginBottom:i<5?12:0}}>
              <div style={{display:"flex",gap:24,alignItems:"flex-start",flexWrap:"wrap"}}>
                <div style={{minWidth:200}}>
                  <div style={{fontWeight:700,fontSize:14,marginBottom:4}}>{item.title}</div>
                  <div style={{fontSize:12,color:T.neutral70,lineHeight:1.6,marginBottom:12}}>{item.desc}</div>
                  <Btn variant={item.v} size="md" label={item.title}/>
                </div>
                <div style={{flex:1,display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,minWidth:280}}>
                  <div style={{backgroundColor:"#F0FBF6",borderRadius:6,padding:12}}>
                    <div style={{fontSize:11,fontWeight:700,color:"#005535",marginBottom:6}}>✓ DO</div>
                    {item.dos.map(d=><div key={d} style={{fontSize:12,color:"#005535",marginBottom:4}}>· {d}</div>)}
                  </div>
                  <div style={{backgroundColor:T.dangerLight,borderRadius:6,padding:12}}>
                    <div style={{fontSize:11,fontWeight:700,color:T.dangerText,marginBottom:6}}>✗ DON'T</div>
                    {item.donts.map(d=><div key={d} style={{fontSize:12,color:T.dangerText,marginBottom:4}}>· {d}</div>)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>}

        {/* ══ STATES ══ */}
        {tab==="States"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>States</h2>
          <p style={{color:T.neutral70,fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>Every variant implements all 6 states. Use the playground to inspect each combination.</p>

          <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:24,marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:16}}>Playground</div>
            <div style={{display:"flex",gap:24,marginBottom:20,flexWrap:"wrap"}}>
              <div>
                <div style={{fontSize:12,fontWeight:600,marginBottom:8}}>Variant</div>
                <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                  {["primary","secondary","ghost","danger","accent","link"].map(v=>(
                    <button key={v} onClick={()=>setPv(v)} style={{padding:"4px 10px",fontSize:12,fontWeight:500,border:`1px solid ${pv===v?T.black:T.neutral20}`,borderRadius:4,backgroundColor:pv===v?T.black:"#fff",color:pv===v?"#fff":T.neutral70,cursor:"pointer"}}>{v}</button>
                  ))}
                </div>
              </div>
              <div>
                <div style={{fontSize:12,fontWeight:600,marginBottom:8}}>Size</div>
                <div style={{display:"flex",gap:6}}>
                  {["xs","sm","md","lg","xl"].map(s=>(
                    <button key={s} onClick={()=>setPs(s)} style={{padding:"4px 10px",fontSize:12,fontWeight:500,border:`1px solid ${ps===s?T.black:T.neutral20}`,borderRadius:4,backgroundColor:ps===s?T.black:"#fff",color:ps===s?"#fff":T.neutral70,cursor:"pointer"}}>{s}</button>
                  ))}
                </div>
              </div>
            </div>
            <div style={{backgroundColor:T.neutral10,borderRadius:8,padding:28,display:"flex",gap:20,alignItems:"flex-end",flexWrap:"wrap"}}>
              {["default","hover","active","focus","disabled","loading"].map(st=>(
                <div key={st} style={{textAlign:"center"}}>
                  <Btn variant={pv} size={ps} label="Button" state={st==="loading"?"default":st} loading={st==="loading"}/>
                  <div style={{fontSize:10,color:T.neutral50,marginTop:6}}>{st}</div>
                </div>
              ))}
              <div style={{textAlign:"center"}}>
                <Btn variant={pv} size={ps} label="Icon" leadingIcon="plus"/>
                <div style={{fontSize:10,color:T.neutral50,marginTop:6}}>w/ icon</div>
              </div>
              <div style={{textAlign:"center"}}>
                <Btn variant={pv} size={ps} iconOnly leadingIcon="plus"/>
                <div style={{fontSize:10,color:T.neutral50,marginTop:6}}>icon only</div>
              </div>
            </div>
          </div>

          <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,overflow:"hidden"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
              <thead>
                <tr style={{backgroundColor:T.neutral10,borderBottom:`1px solid ${T.neutral20}`}}>
                  {["State","Trigger","Visual Change","Token","CSS Selector"].map(h=>(
                    <th key={h} style={{padding:"10px 14px",textAlign:"left",fontWeight:600,color:T.neutral50,fontSize:12}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["default",  "—",               "Base appearance",          "action.{v}.bg",            ":not(:hover):not(:active)"],
                  ["hover",    "Mouse over",       "Lighter background",       "action.{v}.hover",         ":hover"],
                  ["active",   "Mouse/tap down",   "Slightly darker bg",       "action.{v}.active",        ":active"],
                  ["focus",    "Keyboard Tab",     "3px focus ring outside",   "box-shadow: focusRing",    ":focus-visible"],
                  ["disabled", "disabled attr",    "Muted bg + text, no cursor","neutral.10 / neutral.30", "[aria-disabled=true]"],
                  ["loading",  "Async in progress","Spinner + 'Loading…' text","Same bg as default",       "[aria-busy=true]"],
                ].map((r,i)=>(
                  <tr key={r[0]} style={{borderBottom:`1px solid #F0F0F2`,backgroundColor:i%2===0?"#fff":"#FAFAFA"}}>
                    {r.map((v,j)=>(
                      <td key={j} style={{padding:"10px 14px",fontFamily:j>=3?"monospace":"inherit",color:j===0?T.black:T.neutral70,fontWeight:j===0?700:400,fontSize:j>=3?12:13}}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>}

        {/* ══ ANATOMY ══ */}
        {tab==="Anatomy"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Anatomy</h2>
          <p style={{color:T.neutral70,fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>A button is a single Auto Layout frame with up to 4 slots. All slots are optional except Label (unless icon-only mode).</p>

          <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:24,marginBottom:16}}>
            <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:20}}>Diagram</div>
            <div style={{backgroundColor:T.neutral10,borderRadius:8,padding:"52px 48px",display:"flex",justifyContent:"center",marginBottom:24}}>
              <div style={{position:"relative",display:"inline-flex"}}>
                <div style={{backgroundColor:T.black,borderRadius:6,height:40,padding:"0 16px",display:"inline-flex",alignItems:"center",gap:8}}>
                  <PlusIco sz={16}/>
                  <span style={{color:"#fff",fontSize:14,fontWeight:500,whiteSpace:"nowrap"}}>Create Payment</span>
                  <ArrowIco sz={16}/>
                </div>
                <div style={{position:"absolute",top:-26,left:"50%",transform:"translateX(-50%)",backgroundColor:T.black,color:"#fff",fontSize:10,fontWeight:600,padding:"2px 8px",borderRadius:4,whiteSpace:"nowrap"}}>① Container</div>
                <div style={{position:"absolute",bottom:-22,left:10,color:T.dokulRed,fontSize:10,fontWeight:700,whiteSpace:"nowrap"}}>② Leading Icon</div>
                <div style={{position:"absolute",bottom:-22,left:"50%",transform:"translateX(-50%)",color:"#1A78F0",fontSize:10,fontWeight:700,whiteSpace:"nowrap"}}>③ Label</div>
                <div style={{position:"absolute",bottom:-22,right:4,color:"#008856",fontSize:10,fontWeight:700,whiteSpace:"nowrap"}}>④ Trailing Icon</div>
              </div>
            </div>
            {[
              {n:"①",c:T.black,   name:"Container",        desc:"Defines height (min-height), horizontal padding, gap, corner radius, and background. Uses Auto Layout: Horizontal, Center/Middle."},
              {n:"②",c:T.dokulRed,name:"Leading Icon",     desc:"Optional. Instance of Icon component. Size follows iconSize token per button size. Hidden in loading state. Controlled by leadingIcon boolean prop."},
              {n:"③",c:"#1A78F0", name:"Label",            desc:"Inter Medium. Font size follows fontSize token. Single line with ellipsis truncation. Replaced by 'Loading…' in loading state. Hidden in icon-only mode."},
              {n:"④",c:"#008856", name:"Trailing Icon",    desc:"Optional. Usually chevron-right or external-link. Same size rules as leading icon. Hidden in loading state."},
              {n:"⑤",c:T.neutral50,name:"Spinner",         desc:"Replaces leading icon slot during loading state. 360° rotation animation, same size as icon. Shown alongside 'Loading…' label."},
            ].map(a=>(
              <div key={a.n} style={{display:"flex",gap:14,padding:"10px 0",borderBottom:`1px solid #F0F0F2`,alignItems:"flex-start"}}>
                <span style={{fontWeight:800,color:a.c,minWidth:22,fontSize:14,flexShrink:0}}>{a.n}</span>
                <span style={{fontWeight:600,minWidth:140,fontSize:13,flexShrink:0}}>{a.name}</span>
                <span style={{color:T.neutral70,fontSize:13,lineHeight:1.6}}>{a.desc}</span>
              </div>
            ))}
          </div>

          <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:24}}>
            <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:16}}>Spacing Reference (MD)</div>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              {[["Height","36px (min)"],["Padding X","14px"],["Icon ↔ Label","6px"],["Icon size","16×16px"],["Font size","14px / 500"],["Radius","6px"],["Focus ring","0 0 0 3px, offset 0"]].map(([k,v])=>(
                <div key={k} style={{backgroundColor:T.neutral10,borderRadius:6,padding:"10px 14px"}}>
                  <div style={{fontSize:11,color:T.neutral50,marginBottom:2}}>{k}</div>
                  <div style={{fontFamily:"monospace",fontWeight:700,fontSize:13}}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>}

        {/* ══ ACCESSIBILITY ══ */}
        {tab==="Accessibility"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Accessibility</h2>
          <p style={{color:T.neutral70,fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>All buttons must meet WCAG 2.1 AA at minimum. Focus indicators, ARIA attributes, and keyboard support are non-negotiable.</p>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
            <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:24}}>
              <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:14}}>Contrast Ratios</div>
              {[
                ["Primary — white on #09090D",    "19.1:1","AAA",false],
                ["Secondary — #09090D on #F0F0F2","15.4:1","AAA",false],
                ["Ghost — #09090D on white",      "19.1:1","AAA",false],
                ["Danger — white on #B91C1C",     "5.9:1", "AA", false],
                ["Accent — white on #E1251B",     "4.6:1", "AA", false],
                ["Link — #E1251B on white",       "4.6:1", "AA", false],
                ["Disabled (intentional)",        "<3:1",  "—",  true],
              ].map(([lbl,ratio,lvl,warn])=>(
                <div key={lbl} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:`1px solid #F7F7F8`,fontSize:12}}>
                  <span style={{color:T.neutral70}}>{lbl}</span>
                  <div style={{display:"flex",gap:6,alignItems:"center"}}>
                    <span style={{fontFamily:"monospace",fontWeight:600}}>{ratio}</span>
                    <span style={{fontSize:10,fontWeight:700,backgroundColor:warn?T.neutral10:lvl==="AAA"?"#F0FBF6":"#FFF0F0",color:warn?T.neutral50:lvl==="AAA"?"#005535":"#9A3700",padding:"2px 6px",borderRadius:3}}>{lvl}</span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:24}}>
              <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:14}}>ARIA Requirements</div>
              <div style={{backgroundColor:T.black,borderRadius:6,padding:16,fontFamily:"monospace",fontSize:11,color:"#E2E2E6",lineHeight:2,marginBottom:14}}>
                {`<button\n  type="button"\n  aria-label="…"        {/* icon-only */}\n  aria-disabled="true"  {/* not HTML disabled */}\n  aria-busy="true"      {/* loading state */}\n  aria-pressed="true"   {/* toggle */}\n  aria-expanded="true"  {/* dropdown */}\n>`}
              </div>
              {[
                ["type='button'",    "Always set. Prevents accidental form submit."],
                ["aria-label",       "Required on icon-only buttons."],
                ["aria-disabled",    "Prefer over HTML disabled — keeps button focusable for screen readers."],
                ["aria-busy='true'", "Set during loading state. Announces in-progress to screen readers."],
              ].map(([attr,desc])=>(
                <div key={attr} style={{marginBottom:8,fontSize:12}}>
                  <code style={{backgroundColor:T.neutral10,padding:"1px 5px",borderRadius:3,fontWeight:600,fontFamily:"monospace"}}>{attr}</code>
                  <span style={{color:T.neutral70,marginLeft:6}}>{desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:24}}>
            <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:14}}>Keyboard Navigation</div>
            <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
              {[["Tab","Focus next"],["Shift+Tab","Focus prev"],["Enter","Activate"],["Space","Activate"],["Esc","Close triggered dialog"]].map(([k,v])=>(
                <div key={k} style={{display:"flex",alignItems:"center",gap:8,backgroundColor:T.neutral10,borderRadius:6,padding:"8px 12px"}}>
                  <kbd style={{backgroundColor:T.black,color:"#fff",padding:"2px 8px",borderRadius:4,fontFamily:"monospace",fontSize:11,fontWeight:700}}>{k}</kbd>
                  <span style={{fontSize:12,color:T.neutral70}}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>}

        {/* ══ TOKENS ══ */}
        {tab==="Tokens"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Design Tokens</h2>
          <p style={{color:T.neutral70,fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>Component tokens reference semantic tokens. Change one value, update all buttons globally. Paste into Tokens Studio for Figma.</p>

          <div style={{backgroundColor:T.black,borderRadius:8,padding:24,marginBottom:16,overflowX:"auto"}}>
            <pre style={{margin:0,fontSize:12,color:"#E2E2E6",fontFamily:"'JetBrains Mono','Fira Code',monospace",lineHeight:1.8,whiteSpace:"pre-wrap"}}>{`{
  "button": {
    "primary": {
      "bg":         { "value": "{color.action.primary.background}" },
      "bg-hover":   { "value": "{color.action.primary.hover}" },
      "bg-active":  { "value": "{color.primitive.neutral.80}" },
      "fg":         { "value": "{color.primitive.neutral.0}" },
      "focus-ring": { "value": "0 0 0 3px rgba(9,9,13,0.22)" }
    },
    "secondary": {
      "bg":         { "value": "{color.action.secondary.background}" },
      "bg-hover":   { "value": "{color.action.secondary.hover}" },
      "fg":         { "value": "{color.text.primary}" }
    },
    "ghost": {
      "bg":         { "value": "transparent" },
      "bg-hover":   { "value": "{color.background.muted}" },
      "fg":         { "value": "{color.text.primary}" },
      "border":     { "value": "{color.border.default}" }
    },
    "danger": {
      "bg":         { "value": "#B91C1C" },
      "bg-hover":   { "value": "#991B1B" },
      "bg-active":  { "value": "#7F1D1D" },
      "fg":         { "value": "{color.primitive.neutral.0}" },
      "focus-ring": { "value": "0 0 0 3px rgba(185,28,28,0.25)" }
    },
    "accent": {
      "bg":         { "value": "{color.brand.red.50}" },
      "bg-hover":   { "value": "{color.brand.red.60}" },
      "fg":         { "value": "{color.primitive.neutral.0}" }
    },
    "link": {
      "fg":         { "value": "{color.brand.red.50}" },
      "fg-hover":   { "value": "{color.brand.red.60}" }
    },
    "disabled": {
      "bg":         { "value": "{color.background.muted}" },
      "fg":         { "value": "{color.text.disabled}" }
    },
    "size": {
      "xs": { "height":"28px", "padding-x":"10px", "font-size":"12px", "icon":"14px", "gap":"4px", "radius":"{borderRadius.sm}" },
      "sm": { "height":"32px", "padding-x":"12px", "font-size":"13px", "icon":"14px", "gap":"6px", "radius":"{borderRadius.md}" },
      "md": { "height":"36px", "padding-x":"14px", "font-size":"14px", "icon":"16px", "gap":"6px", "radius":"{borderRadius.md}" },
      "lg": { "height":"40px", "padding-x":"16px", "font-size":"14px", "icon":"16px", "gap":"8px", "radius":"{borderRadius.md}" },
      "xl": { "height":"48px", "padding-x":"20px", "font-size":"16px", "icon":"18px", "gap":"8px", "radius":"{borderRadius.lg}" }
    }
  }
}`}</pre>
          </div>

          <div style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:24}}>
            <div style={{fontSize:12,fontWeight:600,color:T.neutral50,letterSpacing:.5,textTransform:"uppercase",marginBottom:14}}>CSS Variables Output</div>
            <div style={{backgroundColor:T.black,borderRadius:6,padding:20,overflowX:"auto"}}>
              <pre style={{margin:0,fontSize:12,color:"#E2E2E6",fontFamily:"'JetBrains Mono','Fira Code',monospace",lineHeight:1.8,whiteSpace:"pre-wrap"}}>{`:root {
  --btn-primary-bg:        #09090D;
  --btn-primary-bg-hover:  #1E1E26;
  --btn-primary-fg:        #FFFFFF;

  --btn-danger-bg:         #B91C1C;  /* dark crimson, not DOKU Red */
  --btn-danger-bg-hover:   #991B1B;
  --btn-danger-fg:         #FFFFFF;

  --btn-accent-bg:         #E1251B;  /* DOKU brand red */
  --btn-accent-bg-hover:   #C41E15;
  --btn-accent-fg:         #FFFFFF;

  --btn-height-xs: 28px;   --btn-px-xs: 10px;
  --btn-height-sm: 32px;   --btn-px-sm: 12px;
  --btn-height-md: 36px;   --btn-px-md: 14px;
  --btn-height-lg: 40px;   --btn-px-lg: 16px;
  --btn-height-xl: 48px;   --btn-px-xl: 20px;
}`}</pre>
            </div>
          </div>
        </div>}

        {/* ══ FIGMA GUIDE ══ */}
        {tab==="Figma Guide"&&<div>
          <h2 style={{fontSize:22,fontWeight:700,marginBottom:8}}>Figma Guide</h2>
          <p style={{color:T.neutral70,fontSize:13,lineHeight:1.7,maxWidth:640,marginBottom:28}}>Step-by-step instructions for building the Button component set in Figma from scratch.</p>
          {[
            {phase:"1 — Tokens & Styles",items:["Import token JSON into Tokens Studio plugin","Create Figma Variables: button/primary/bg, button/danger/bg (#B91C1C), button/accent/bg (#E1251B)","Create Text Styles: Button/Label-XS through Button/Label-XL (Inter Medium)","Install icon library: Phosphor Icons or Lucide — choose one and lock it"]},
            {phase:"2 — Base Frame",items:["Create a Frame, rename to '.Button/primary/md/default'","Set Auto Layout: Horizontal, Align Center/Middle","Padding: 0 14px top/bottom, Gap: 6px (MD size)","Min Height: 36px — not fixed height","Corner Radius: 6px via borderRadius.md variable","Fill: button/primary/bg variable","Clip Content: ON"]},
            {phase:"3 — Slots",items:["Add Leading Icon: instance of Icon component, 16×16, fixed size","Add Label text: 'Button', Inter Medium 14px, linked to Text Style","Add Trailing Icon: same as leading icon","Add Spinner: your spinner component, same size as icon","Align all layers center vertically in Auto Layout"]},
            {phase:"4 — Component Properties",items:["variant (Variant): primary / secondary / ghost / danger / accent / link","size (Variant): xs / sm / md / lg / xl","state (Variant): default / hover / active / focus / disabled / loading","leadingIcon (Boolean): show/hide leading icon slot","trailingIcon (Boolean): show/hide trailing icon slot","iconOnly (Boolean): hide label, set width = height","fullWidth (Boolean): switch width to Fill Container","label (Text): button label string"]},
            {phase:"5 — States per Variant",items:["Hover: swap bg fill to button/{v}/bg-hover variable","Active: swap bg fill to button/{v}/bg-active variable","Focus: keep default bg + Drop Shadow: 0 0 0 3px rgba(9,9,13,0.22)","Danger focus ring: 0 0 0 3px rgba(185,28,28,0.25)","Disabled: bg → neutral.10, fg → neutral.30, border → neutral.20","Loading: show Spinner + 'Loading…', hide icon slots"]},
            {phase:"6 — QA Checklist",items:["All fills use Variables — zero hardcoded hex values","All text uses Text Styles","Danger variant uses #B91C1C — NOT DOKU Red #E1251B","Accent variant uses #E1251B — max 1 per screen (add annotation)","Icon-only buttons have aria-label annotation added","Focus ring visible on all interactive variants","Component description filled in Figma component metadata","Link to this spec doc added in component notes","Dark mode: Primary inverts to white bg + black text"]},
          ].map(({phase,items},pi)=>(
            <div key={phase} style={{backgroundColor:"#fff",border:`1px solid ${T.neutral20}`,borderRadius:8,padding:20,marginBottom:pi<5?12:0}}>
              <div style={{fontSize:13,fontWeight:700,marginBottom:12,display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:6,height:6,borderRadius:"50%",backgroundColor:T.dokulRed,flexShrink:0}}/>
                {phase}
              </div>
              {items.map(item=>(
                <div key={item} style={{display:"flex",gap:10,padding:"6px 0",borderBottom:`1px solid #F7F7F8`,alignItems:"flex-start"}}>
                  <div style={{width:15,height:15,borderRadius:3,border:`1.5px solid ${T.neutral30}`,flexShrink:0,marginTop:2}}/>
                  <span style={{color:T.neutral70,fontSize:13,lineHeight:1.5}}>{item}</span>
                </div>
              ))}
            </div>
          ))}
        </div>}

      </div>
    </div>
  );
}
