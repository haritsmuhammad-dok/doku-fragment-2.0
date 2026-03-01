import { useState } from "react";

const tabs = ["Overview","Color Tokens","Typography","Spacing & Radius","Components","Token JSON"];

const C = {
  black:"#09090D", accent:"#E1251B",
  t1:"#09090D", t2:"#52525E", t3:"#8E8E9A", t4:"#C8C8CF",
  bg:"#FFFFFF", bgS:"#F7F7F8", bgM:"#F0F0F2",
  bdr:"#E2E2E6",
};

const components = [
  // ── P0 ──
  { name:"Button",            pri:"P0", status:"✅ Done", variants:"Primary, Secondary, Ghost, Danger, Link",           sizes:"SM, MD, LG",      states:"Default, Hover, Active, Disabled, Loading" },
  { name:"Input",             pri:"P0", status:"✅ Done", variants:"Default, With Label, With Icon, Error, Success",    sizes:"SM, MD, LG",      states:"Default, Focus, Filled, Error, Disabled" },
  { name:"Select / Dropdown", pri:"P0", status:"✅ Done", variants:"Single, Multi, Searchable",                         sizes:"SM, MD",          states:"Default, Open, Selected, Error, Disabled" },
  { name:"Badge / Tag",       pri:"P0", status:"✅ Done", variants:"Success, Warning, Danger, Info, Neutral, Outline",  sizes:"SM, MD",          states:"Default, Dismissible" },
  { name:"Table",             pri:"P0", status:"✅ Done", variants:"Default, Striped, With Actions",                    sizes:"Compact, Default", states:"Loading, Empty, Sortable" },
  { name:"Card",              pri:"P0", status:"✅ Done", variants:"Default, Stat, Action, Bordered",                   sizes:"SM, MD, LG",      states:"Default, Hover, Selected" },
  { name:"Navigation Sidebar",pri:"P0", status:"✅ Done", variants:"Expanded, Collapsed",                               sizes:"—",               states:"Default, Active, Hover, Disabled" },
  { name:"Modal / Dialog",    pri:"P0", status:"✅ Done", variants:"Alert, Confirm, Form, Fullscreen",                  sizes:"SM, MD, LG",      states:"Open, Closing" },
  { name:"Toast / Notification",pri:"P0",status:"✅ Done",variants:"Success, Error, Warning, Info",                    sizes:"—",               states:"Enter, Visible, Exit" },
  { name:"Checkbox",          pri:"P0", status:"✅ Done", variants:"Default, Indeterminate",                            sizes:"SM, MD",          states:"Unchecked, Checked, Disabled" },
  { name:"Radio",             pri:"P0", status:"✅ Done", variants:"Default, Card-style",                               sizes:"SM, MD",          states:"Unselected, Selected, Disabled" },
  { name:"Tabs",              pri:"P0", status:"✅ Done", variants:"Underline, Pill, Vertical",                         sizes:"SM, MD",          states:"Default, Active, Disabled" },
  // ── P1 Done ──
  { name:"Empty State",       pri:"P1", status:"✅ Done", variants:"Default, With Action, Error",                       sizes:"—",               states:"Default" },
  { name:"Skeleton",          pri:"P1", status:"✅ Done", variants:"Text, Card, Table Row",                             sizes:"Flexible",        states:"Loading" },
  { name:"Avatar",            pri:"P1", status:"✅ Done", variants:"Image, Initials, Icon",                             sizes:"XS, SM, MD, LG, XL", states:"Default, Online, Offline" },
  { name:"Pagination",        pri:"P1", status:"✅ Done", variants:"Numbered, Simple",                                  sizes:"SM, MD",          states:"Default, Active, Disabled" },
  { name:"Progress Bar",      pri:"P1", status:"✅ Done", variants:"Linear, Step",                                      sizes:"SM, MD, LG",      states:"0–100%" },
  { name:"Breadcrumb",        pri:"P1", status:"✅ Done", variants:"Default, With Icon, Collapsed",                     sizes:"SM, MD",          states:"Default, Current" },
  { name:"Form Layout",       pri:"P1", status:"✅ Done", variants:"Single col, Two col, Section grouped",              sizes:"—",               states:"Default, Error, Success" },
  { name:"Date Picker",       pri:"P1", status:"✅ Done", variants:"Single, Range, Dual-month",                         sizes:"MD",              states:"Default, Open, Selected" },
  { name:"Tooltip",           pri:"P1", status:"✅ Done", variants:"Default, Rich, Light",                              sizes:"SM, MD",          states:"Hover" },
  // ── P1 Remaining ──
  { name:"Switch / Toggle",   pri:"P1", status:"🔲 Todo", variants:"Default, With Label",                               sizes:"SM, MD",          states:"Off, On, Disabled, Loading" },
  { name:"Popover",           pri:"P1", status:"🔲 Todo", variants:"Default, Rich, Menu",                               sizes:"SM, MD, LG",      states:"Closed, Open" },
  { name:"Drawer / Side Sheet",pri:"P1",status:"🔲 Todo", variants:"Right, Left, Bottom",                               sizes:"SM, MD, LG",      states:"Closed, Open, Loading" },
  { name:"Alert / Banner",    pri:"P1", status:"🔲 Todo", variants:"Success, Warning, Danger, Info",                    sizes:"—",               states:"Default, Dismissible" },
  { name:"Stat / KPI Card",   pri:"P1", status:"🔲 Todo", variants:"Default, With Trend, With Chart Spark",             sizes:"SM, MD",          states:"Default, Loading" },
  { name:"Search Bar",        pri:"P1", status:"🔲 Todo", variants:"Default, With Suggestions, Global",                 sizes:"SM, MD",          states:"Default, Active, Filled, Loading" },
  { name:"File Upload",       pri:"P1", status:"🔲 Todo", variants:"Dropzone, Button, Avatar Crop",                     sizes:"SM, MD",          states:"Default, Drag-over, Uploading, Error" },
  { name:"Stepper / Wizard",  pri:"P2", status:"🔲 Todo", variants:"Horizontal, Vertical",                              sizes:"—",               states:"Todo, Active, Done, Error" },
  { name:"Command Palette",   pri:"P2", status:"🔲 Todo", variants:"Default, With Categories",                          sizes:"—",               states:"Closed, Open, Loading" },
  { name:"Data Filter Bar",   pri:"P2", status:"🔲 Todo", variants:"Inline chips, Collapsible panel",                   sizes:"—",               states:"Default, Active filters, Collapsed" },
];

const weekPlan = [
  { day:"Day 1", label:"Tokens",              tasks:"Finalize primitive + semantic tokens, Tokens Studio, Figma Variables (light + dark mode)" },
  { day:"Day 2", label:"Foundations",         tasks:"Typography, color styles, spacing, radius, shadows, icons (Phosphor / Lucide), grid system" },
  { day:"Day 3", label:"Core P0 Components",  tasks:"Button, Input, Select, Badge, Checkbox, Radio, Tabs — all variants + states ✅" },
  { day:"Day 4", label:"Complex P0",          tasks:"Table, Card, Modal, Toast, Sidebar Navigation, Form layouts ✅" },
  { day:"Day 5", label:"P1 Batch 1",          tasks:"Avatar, Pagination, Progress, Date Picker, Empty State, Skeleton, Breadcrumb, Tooltip ✅" },
  { day:"Day 6", label:"P1 Batch 2 (Now)",   tasks:"Switch, Popover, Drawer, Alert/Banner, Stat Card, Search Bar, File Upload 🔲" },
  { day:"Day 7", label:"P2 + Patterns",       tasks:"Stepper, Command Palette, Data Filter Bar, Page templates 🔲" },
  { day:"Day 8", label:"Documentation",       tasks:"Usage guidelines, do/don't, accessibility notes, Figma annotations" },
  { day:"Day 9", label:"QA + Handoff",        tasks:"Design review, dev token export (CSS vars / Style Dictionary), Figma handoff checklist" },
];

const colorPrimitives = [
  { name:"Red 50",     hex:"#E1251B", role:"Brand / Accent" },
  { name:"Red 40",     hex:"#EF4340", role:"Accent hover" },
  { name:"Red 10",     hex:"#FFD6D5", role:"Accent subtle bg" },
  { name:"Red 5",      hex:"#FFF0F0", role:"Danger bg" },
  { name:"Neutral 100",hex:"#09090D", role:"Primary text / Button bg" },
  { name:"Neutral 90", hex:"#1E1E26", role:"Sidebar bg" },
  { name:"Neutral 80", hex:"#363640", role:"Dark surface" },
  { name:"Neutral 70", hex:"#52525E", role:"Secondary text" },
  { name:"Neutral 60", hex:"#6E6E7C", role:"Tertiary text" },
  { name:"Neutral 50", hex:"#8E8E9A", role:"Placeholder / hint" },
  { name:"Neutral 40", hex:"#ABABB5", role:"Disabled text" },
  { name:"Neutral 30", hex:"#C8C8CF", role:"Border strong" },
  { name:"Neutral 20", hex:"#E2E2E6", role:"Border default" },
  { name:"Neutral 10", hex:"#F0F0F2", role:"Background medium" },
  { name:"Neutral 5",  hex:"#F7F7F8", role:"Background subtle" },
  { name:"Neutral 0",  hex:"#FFFFFF", role:"White / Surface" },
  { name:"Green 50",   hex:"#008856", role:"Success strong" },
  { name:"Green 30",   hex:"#4AB98A", role:"Success border" },
  { name:"Green 5",    hex:"#F0FBF6", role:"Success bg" },
  { name:"Amber 50",   hex:"#B45309", role:"Warning strong" },
  { name:"Amber 30",   hex:"#FFD24A", role:"Warning border" },
  { name:"Amber 5",    hex:"#FFFBF0", role:"Warning bg" },
  { name:"Blue 50",    hex:"#1D4ED8", role:"Info strong" },
  { name:"Blue 30",    hex:"#6AABFD", role:"Info border" },
  { name:"Blue 5",     hex:"#F0F6FF", role:"Info bg" },
];

const typography = [
  { name:"Display XL", font:"DIN Next Pro", weight:"700", size:"48px", lh:"56px", use:"Hero sections" },
  { name:"Display L",  font:"DIN Next Pro", weight:"700", size:"40px", lh:"48px", use:"Page titles" },
  { name:"Display M",  font:"DIN Next Pro", weight:"700", size:"32px", lh:"40px", use:"Section headers" },
  { name:"Heading XL", font:"DIN Next Pro", weight:"600", size:"24px", lh:"32px", use:"Card titles, modal headers" },
  { name:"Heading L",  font:"DIN Next Pro", weight:"600", size:"20px", lh:"28px", use:"Sidebar section titles" },
  { name:"Heading M",  font:"DIN Next Pro", weight:"600", size:"16px", lh:"24px", use:"Table headers, group labels" },
  { name:"Body L",     font:"Inter",        weight:"400", size:"16px", lh:"24px", use:"Primary body text" },
  { name:"Body M",     font:"Inter",        weight:"400", size:"14px", lh:"20px", use:"Secondary body, descriptions" },
  { name:"Body S",     font:"Inter",        weight:"400", size:"12px", lh:"16px", use:"Captions, helper text" },
  { name:"Label L",    font:"Inter",        weight:"500", size:"14px", lh:"20px", use:"Button labels, nav items" },
  { name:"Label M",    font:"Inter",        weight:"500", size:"12px", lh:"16px", use:"Tags, badges" },
  { name:"Label S",    font:"Inter",        weight:"500", size:"11px", lh:"16px", use:"Micro labels, timestamps" },
  { name:"Code",       font:"JetBrains Mono",weight:"400",size:"13px", lh:"20px", use:"API keys, code snippets" },
];

const spacing = [
  { token:"space-1", value:"4px",  use:"Icon gap, tight padding" },
  { token:"space-2", value:"8px",  use:"Inline padding, chip gap" },
  { token:"space-3", value:"12px", use:"Form field padding" },
  { token:"space-4", value:"16px", use:"Card padding (compact)" },
  { token:"space-5", value:"20px", use:"Section gap" },
  { token:"space-6", value:"24px", use:"Card padding (default)" },
  { token:"space-8", value:"32px", use:"Section padding" },
  { token:"space-10",value:"40px", use:"Page section gap" },
  { token:"space-12",value:"48px", use:"Large section padding" },
  { token:"space-16",value:"64px", use:"Page top padding" },
];

const radii = [
  { token:"radius-none", value:"0px",    use:"—" },
  { token:"radius-xs",   value:"2px",    use:"Tags, badges" },
  { token:"radius-sm",   value:"4px",    use:"Inputs, selects" },
  { token:"radius-md",   value:"6px",    use:"Buttons, cards" },
  { token:"radius-lg",   value:"8px",    use:"Modals, panels" },
  { token:"radius-xl",   value:"12px",   use:"Drawers, sheets" },
  { token:"radius-2xl",  value:"16px",   use:"Bottom sheets (mobile)" },
  { token:"radius-full", value:"9999px", use:"Pills, avatars" },
];

const tokenJSON = `{
  "color": {
    "primitive": {
      "red":     { "50":"#E1251B","40":"#EF4340","10":"#FFD6D5","5":"#FFF0F0" },
      "neutral": { "100":"#09090D","90":"#1E1E26","80":"#363640","70":"#52525E",
                   "60":"#6E6E7C","50":"#8E8E9A","40":"#ABABB5","30":"#C8C8CF",
                   "20":"#E2E2E6","10":"#F0F0F2","5":"#F7F7F8","0":"#FFFFFF" },
      "green":   { "50":"#008856","30":"#4AB98A","5":"#F0FBF6" },
      "amber":   { "50":"#B45309","30":"#FFD24A","5":"#FFFBF0" },
      "blue":    { "50":"#1D4ED8","30":"#6AABFD","5":"#F0F6FF" }
    },
    "semantic": {
      "action":   { "primary-bg":"#09090D","primary-fg":"#FFFFFF",
                    "secondary-bg":"#FFFFFF","secondary-fg":"#09090D","secondary-border":"#E2E2E6",
                    "danger-bg":"#B91C1C","danger-fg":"#FFFFFF",
                    "ghost-fg":"#09090D","ghost-hover-bg":"#F0F0F2" },
      "feedback": { "success-bg":"#F0FBF6","success-text":"#005535","success-border":"#4AB98A",
                    "warning-bg":"#FFFBF0","warning-text":"#734A00","warning-border":"#FFD24A",
                    "danger-bg":"#FFF0F0","danger-text":"#A0170F","danger-border":"#F76B68",
                    "info-bg":"#F0F6FF","info-text":"#07469E","info-border":"#6AABFD" }
    }
  },
  "spacing":      { "1":"4px","2":"8px","3":"12px","4":"16px","5":"20px","6":"24px","8":"32px","10":"40px","12":"48px","16":"64px" },
  "borderRadius": { "none":"0px","xs":"2px","sm":"4px","md":"6px","lg":"8px","xl":"12px","2xl":"16px","full":"9999px" },
  "shadow":       { "xs":"0 1px 2px rgba(9,9,13,0.05)",
                    "sm":"0 1px 3px rgba(9,9,13,0.08)",
                    "md":"0 4px 6px rgba(9,9,13,0.07)",
                    "lg":"0 10px 15px rgba(9,9,13,0.08)",
                    "xl":"0 20px 25px rgba(9,9,13,0.10)" }
}`;

// ── PROGRESS SUMMARY ──────────────────────────────────────────────────────────
const done  = components.filter(c => c.status.startsWith("✅")).length;
const total = components.length;
const pct   = Math.round((done / total) * 100);

export default function App() {
  const [tab, setTab] = useState("Overview");
  const [filterPri, setFilterPri] = useState("All");

  const filtered = filterPri === "All" ? components : components.filter(c => c.pri === filterPri);

  return (
    <div style={{ fontFamily:"Inter,-apple-system,sans-serif", backgroundColor:C.bgS, minHeight:"100vh", color:C.t1, fontSize:14 }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');*{box-sizing:border-box}::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-thumb{background:#E2E2E6;border-radius:4px}`}</style>

      {/* HEADER */}
      <div style={{ backgroundColor:C.black, color:"#fff", padding:"24px 32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16 }}>
          <div style={{ width:36, height:36, backgroundColor:C.accent, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:14 }}>DK</div>
          <div>
            <div style={{ fontWeight:700, fontSize:18, letterSpacing:"-.3px" }}>DOKU Design System</div>
            <div style={{ fontSize:12, color:"#8E8E9A", marginTop:2 }}>Foundation Spec v0.2 — Updated with full component inventory</div>
          </div>
        </div>
        {/* Progress bar */}
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ flex:1, height:6, backgroundColor:"#363640", borderRadius:999, overflow:"hidden" }}>
            <div style={{ height:"100%", width:`${pct}%`, backgroundColor:C.accent, borderRadius:999, transition:"width .4s" }}/>
          </div>
          <span style={{ fontSize:12, color:"#8E8E9A", whiteSpace:"nowrap" }}>{done} / {total} components done ({pct}%)</span>
        </div>
      </div>

      {/* NAV TABS */}
      <div style={{ backgroundColor:C.bg, borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex", gap:4, overflowX:"auto" }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding:"12px 16px", fontSize:13, fontWeight:500, border:"none", background:"none", cursor:"pointer",
            whiteSpace:"nowrap", fontFamily:"Inter,sans-serif",
            color: tab===t ? C.t1 : C.t3,
            borderBottom: tab===t ? `2px solid ${C.accent}` : "2px solid transparent",
            marginBottom:-1,
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding:"32px", maxWidth:1200 }}>

        {/* ── OVERVIEW ── */}
        {tab==="Overview" && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:8 }}>Design Philosophy</h2>
            <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:680, marginBottom:28 }}>
              DOKU's design system is built for merchant trust and developer confidence. The visual language is minimal, precise, and data-dense — inspired by Stripe, Adyen, and Square. Red is a brand asset, not a UI workhorse.
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:32 }}>
              {[
                { title:"⬛ Black as Primary (dominant)", desc:"#09090D leads all interactive elements — buttons, active states, selected rows, focus rings. This reads as confident and premium, never alarming." },
                { title:"🔴 Red as Accent (≤10%)",       desc:"DOKU Red (#E1251B) appears in the logo, active nav indicators, links, and key data highlights. Max ~10% of any screen." },
                { title:"⬜ Neutral Foundation (90%)",   desc:"90% of the UI lives in whites, off-whites, and greys. Clean surfaces let financial data breathe and stay readable." },
              ].map(c => (
                <div key={c.title} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:20 }}>
                  <div style={{ fontWeight:600, fontSize:14, marginBottom:8 }}>{c.title}</div>
                  <div style={{ fontSize:13, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize:16, fontWeight:600, marginBottom:16 }}>Updated Sprint Plan</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {weekPlan.map(d => (
                <div key={d.day} style={{ display:"flex", gap:16, alignItems:"flex-start", backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:"12px 16px" }}>
                  <div style={{ minWidth:60, fontSize:12, fontWeight:600, color:C.accent }}>{d.day}</div>
                  <div style={{ minWidth:140, fontSize:13, fontWeight:600 }}>{d.label}</div>
                  <div style={{ fontSize:13, color:C.t2 }}>{d.tasks}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── COLOR TOKENS ── */}
        {tab==="Color Tokens" && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:4 }}>Color Tokens</h2>
            <p style={{ color:C.t2, fontSize:13, marginBottom:24 }}>Three-tier system: Primitive → Semantic → Component.</p>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:8 }}>
              {colorPrimitives.map(c => (
                <div key={c.name} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden" }}>
                  <div style={{ height:40, backgroundColor:c.hex }}/>
                  <div style={{ padding:"10px 12px" }}>
                    <div style={{ fontWeight:600, fontSize:12 }}>{c.name}</div>
                    <div style={{ fontFamily:"monospace", fontSize:11, color:C.t3 }}>{c.hex}</div>
                    <div style={{ fontSize:11, color:C.t3, marginTop:2 }}>{c.role}</div>
                  </div>
                </div>
              ))}
            </div>
            <h3 style={{ fontSize:15, fontWeight:600, margin:"28px 0 12px" }}>Semantic Feedback Colors</h3>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10 }}>
              {[
                { label:"Success", bg:"#F0FBF6", border:"#4AB98A", text:"#005535", ex:"Payment succeeded" },
                { label:"Warning", bg:"#FFFBF0", border:"#FFD24A", text:"#734A00", ex:"Settlement pending" },
                { label:"Danger",  bg:"#FFF0F0", border:"#F76B68", text:"#A0170F", ex:"Transaction failed" },
                { label:"Info",    bg:"#F0F6FF", border:"#6AABFD", text:"#07469E", ex:"New API version" },
              ].map(s => (
                <div key={s.label} style={{ backgroundColor:s.bg, border:`1px solid ${s.border}`, borderRadius:8, padding:14 }}>
                  <div style={{ fontWeight:600, fontSize:13, color:s.text, marginBottom:4 }}>{s.label}</div>
                  <div style={{ fontSize:12, color:s.text, opacity:.8 }}>{s.ex}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TYPOGRAPHY ── */}
        {tab==="Typography" && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:4 }}>Typography Scale</h2>
            <p style={{ color:C.t2, fontSize:13, marginBottom:20 }}>DIN Next Pro for headings/display. Inter for all body, label, UI text. JetBrains Mono for code.</p>
            <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                <thead>
                  <tr style={{ backgroundColor:C.bgS, borderBottom:`1px solid ${C.bdr}` }}>
                    {["Style","Font","Weight","Size","Line-H","Use"].map(h => (
                      <th key={h} style={{ padding:"10px 16px", textAlign:"left", fontWeight:600, color:C.t2, fontSize:11, letterSpacing:.4, textTransform:"uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {typography.map((t,i) => (
                    <tr key={t.name} style={{ borderBottom:`1px solid ${C.bgM}`, backgroundColor: i%2===0 ? C.bg : C.bgS }}>
                      <td style={{ padding:"10px 16px", fontWeight:600 }}>{t.name}</td>
                      <td style={{ padding:"10px 16px", color:C.t2, fontFamily:"monospace", fontSize:12 }}>{t.font}</td>
                      <td style={{ padding:"10px 16px", color:C.t2 }}>{t.weight}</td>
                      <td style={{ padding:"10px 16px", color:C.t2, fontFamily:"monospace" }}>{t.size}</td>
                      <td style={{ padding:"10px 16px", color:C.t2, fontFamily:"monospace" }}>{t.lh}</td>
                      <td style={{ padding:"10px 16px", color:C.t3, fontSize:12 }}>{t.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── SPACING ── */}
        {tab==="Spacing & Radius" && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:24 }}>Spacing & Border Radius</h2>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:32 }}>
              <div>
                <h3 style={{ fontSize:15, fontWeight:600, marginBottom:16 }}>Spacing Scale (4px base)</h3>
                {spacing.map(s => (
                  <div key={s.token} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
                    <div style={{ width:parseInt(s.value), height:24, backgroundColor:C.black, borderRadius:2, minWidth:4, flexShrink:0 }}/>
                    <div style={{ flex:1 }}>
                      <span style={{ fontFamily:"monospace", fontSize:12, fontWeight:600 }}>{s.token}</span>
                      <span style={{ fontSize:12, color:C.t3, marginLeft:8 }}>{s.value}</span>
                      <div style={{ fontSize:11, color:C.t4 }}>{s.use}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <h3 style={{ fontSize:15, fontWeight:600, marginBottom:16 }}>Border Radius Scale</h3>
                {radii.map(r => (
                  <div key={r.token} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:10 }}>
                    <div style={{ width:40, height:32, backgroundColor:C.bgM, borderRadius:r.value==="9999px"?"9999px":r.value, flexShrink:0, border:`2px solid ${C.black}` }}/>
                    <div>
                      <span style={{ fontFamily:"monospace", fontSize:12, fontWeight:600 }}>{r.token}</span>
                      <span style={{ fontSize:12, color:C.t3, marginLeft:8 }}>{r.value}</span>
                      {r.use && <div style={{ fontSize:11, color:C.t4 }}>{r.use}</div>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── COMPONENTS ── */}
        {tab==="Components" && (
          <div>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20, flexWrap:"wrap", gap:12 }}>
              <div>
                <h2 style={{ fontSize:22, fontWeight:700, marginBottom:4 }}>Component Inventory</h2>
                <p style={{ color:C.t2, fontSize:13, margin:0 }}>{total} components total · {done} done · {total-done} remaining</p>
              </div>
              {/* Progress ring summary */}
              <div style={{ display:"flex", gap:8 }}>
                {[
                  { label:"All",   count:components.length },
                  { label:"P0",    count:components.filter(c=>c.pri==="P0").length },
                  { label:"P1",    count:components.filter(c=>c.pri==="P1").length },
                  { label:"P2",    count:components.filter(c=>c.pri==="P2").length },
                ].map(f => (
                  <button key={f.label} onClick={() => setFilterPri(f.label)} style={{
                    padding:"6px 14px", fontSize:12, fontWeight:600, borderRadius:6, cursor:"pointer",
                    border:`1px solid ${filterPri===f.label ? C.black : C.bdr}`,
                    backgroundColor: filterPri===f.label ? C.black : C.bg,
                    color: filterPri===f.label ? "#fff" : C.t2,
                    fontFamily:"Inter,sans-serif",
                  }}>{f.label} ({f.count})</button>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div style={{ display:"flex", gap:16, marginBottom:16 }}>
              {[
                { dot:C.black,   label:"P0 — Must ship" },
                { dot:"#C8C8CF", label:"P1 — High priority" },
                { dot:"#E2E2E6", label:"P2 — Nice to have" },
                { dot:"#4AB98A", label:"✅ Done" },
                { dot:"#FFD24A", label:"🔲 Todo" },
              ].map(l => (
                <div key={l.label} style={{ display:"flex", alignItems:"center", gap:6, fontSize:12, color:C.t2 }}>
                  <div style={{ width:10, height:10, borderRadius:2, backgroundColor:l.dot, border:`1px solid ${C.bdr}` }}/>
                  {l.label}
                </div>
              ))}
            </div>

            <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                <thead>
                  <tr style={{ backgroundColor:C.bgS, borderBottom:`1px solid ${C.bdr}` }}>
                    {["#","Component","Pri","Status","Variants","Sizes","States"].map(h => (
                      <th key={h} style={{ padding:"10px 16px", textAlign:"left", fontWeight:600, color:C.t2, fontSize:11, letterSpacing:.4, textTransform:"uppercase" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c,i) => (
                    <tr key={c.name} style={{ borderBottom:`1px solid ${C.bgM}`, backgroundColor: i%2===0 ? C.bg : C.bgS }}>
                      <td style={{ padding:"10px 16px", color:C.t4, fontSize:12 }}>{components.indexOf(c)+1}</td>
                      <td style={{ padding:"10px 16px", fontWeight:600 }}>{c.name}</td>
                      <td style={{ padding:"10px 16px" }}>
                        <span style={{ fontSize:11, fontWeight:700, padding:"2px 7px", borderRadius:4,
                          backgroundColor: c.pri==="P0" ? C.black : c.pri==="P1" ? "#C8C8CF" : "#E2E2E6",
                          color: c.pri==="P0" ? "#fff" : C.t1 }}>{c.pri}</span>
                      </td>
                      <td style={{ padding:"10px 16px" }}>
                        <span style={{ fontSize:12, fontWeight:500,
                          color: c.status.startsWith("✅") ? "#005535" : "#734A00" }}>{c.status}</span>
                      </td>
                      <td style={{ padding:"10px 16px", color:C.t2, fontSize:12 }}>{c.variants}</td>
                      <td style={{ padding:"10px 16px", color:C.t2, fontSize:12, whiteSpace:"nowrap" }}>{c.sizes}</td>
                      <td style={{ padding:"10px 16px", color:C.t2, fontSize:12 }}>{c.states}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary cards */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginTop:20 }}>
              {[
                { label:"Total Components", value:total, color:C.black },
                { label:"Completed",        value:done,  color:"#008856" },
                { label:"Remaining",        value:total-done, color:"#B45309" },
                { label:"% Complete",       value:pct+"%", color:C.accent },
              ].map(s => (
                <div key={s.label} style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:16 }}>
                  <div style={{ fontSize:26, fontWeight:700, color:s.color, marginBottom:4 }}>{s.value}</div>
                  <div style={{ fontSize:12, color:C.t2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── TOKEN JSON ── */}
        {tab==="Token JSON" && (
          <div>
            <h2 style={{ fontSize:22, fontWeight:700, marginBottom:4 }}>Token Export (JSON)</h2>
            <p style={{ color:C.t2, fontSize:13, marginBottom:16 }}>Use with Tokens Studio or Style Dictionary to generate CSS custom properties.</p>
            <pre style={{ backgroundColor:C.black, color:"#E2E2E6", padding:24, borderRadius:10, fontSize:12, lineHeight:1.7, overflowX:"auto", fontFamily:"JetBrains Mono,monospace" }}>
              {tokenJSON}
            </pre>
          </div>
        )}

      </div>
    </div>
  );
}
