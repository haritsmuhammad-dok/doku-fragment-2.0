import { useState, useEffect } from "react";

// ─── TOKENS ────────────────────────────────────────────────────────────────
const C = {
  black:"#09090D", accent:"#E1251B", danger:"#B91C1C",
  t1:"#09090D", t2:"#52525E", t3:"#8E8E9A", t4:"#C8C8CF",
  bg:"#FFFFFF", bgS:"#F7F7F8", bgM:"#F0F0F2",
  bdr:"#E2E2E6", bdrS:"#C8C8CF",
  sucBg:"#F0FBF6", sucTx:"#005535", sucBdr:"#4AB98A",
  errBg:"#FFF0F0", errTx:"#7D110A", errBdr:"#F76B68",
  wrnBg:"#FFFBF0", wrnTx:"#734A00", wrnBdr:"#FFD24A",
  infBg:"#F0F6FF", infTx:"#07469E", infBdr:"#6AABFD",
  sh:"0 1px 3px rgba(9,9,13,0.08),0 1px 2px rgba(9,9,13,0.06)",
};

const COMP_TABS = ["Empty State","Skeleton"];
const SPEC_TABS = ["Overview","Playground","Anatomy","Variants","Tokens","Do / Don't"];

// ─── SHIMMER ────────────────────────────────────────────────────────────────
const shimmerStyle = {
  backgroundImage:"linear-gradient(90deg,#E2E2E6 25%,#EEEEEF 50%,#E2E2E6 75%)",
  backgroundSize:"200% 100%",
  animation:"shimmer 1.6s ease-in-out infinite",
  borderRadius:4,
};

function Bone({ w, h=12, r=4, style={} }) {
  return <div style={{ width:w, height:h, borderRadius:r, flexShrink:0, ...shimmerStyle, ...style }} />;
}

// ─── SHARED UI ───────────────────────────────────────────────────────────────
function Chip({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{
      padding:"5px 12px", fontSize:12, fontWeight:500,
      border:`1px solid ${active ? C.black : C.bdr}`, borderRadius:6, cursor:"pointer",
      backgroundColor: active ? C.black : C.bg, color: active ? "#fff" : C.t2,
      fontFamily:"Inter,sans-serif", transition:"all 100ms",
    }}>{label}</button>
  );
}

function Section({ title, children, mb=28 }) {
  return (
    <div style={{ marginBottom:mb }}>
      <h3 style={{ fontSize:14, fontWeight:700, color:C.t1, marginBottom:12, paddingBottom:8, borderBottom:`1px solid ${C.bdr}` }}>{title}</h3>
      {children}
    </div>
  );
}

function Card({ children, p=20, style={} }) {
  return <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:p, boxShadow:C.sh, ...style }}>{children}</div>;
}

function TokenTable({ rows }) {
  return (
    <div style={{ border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden" }}>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead>
          <tr style={{ backgroundColor:C.bgS }}>
            {["Token","Value","Role"].map(h => (
              <th key={h} style={{ padding:"8px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase" }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([tok,val,role], i) => (
            <tr key={i} style={{ borderTop:`1px solid ${C.bdr}`, backgroundColor: i%2===0 ? C.bg : C.bgS }}>
              <td style={{ padding:"8px 14px", fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:C.accent }}>{tok}</td>
              <td style={{ padding:"8px 14px", fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:C.t2 }}>{val}</td>
              <td style={{ padding:"8px 14px", fontSize:12, color:C.t3 }}>{role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DoDont({ dos, donts }) {
  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
      <div style={{ backgroundColor:C.sucBg, border:`1px solid ${C.sucBdr}`, borderRadius:8, padding:16 }}>
        <div style={{ fontSize:12, fontWeight:700, color:C.sucTx, letterSpacing:.6, textTransform:"uppercase", marginBottom:12 }}>✓ Do</div>
        {dos.map((d,i) => (
          <div key={i} style={{ display:"flex", gap:8, marginBottom:10 }}>
            <span style={{ color:"#1E9E6A", flexShrink:0, marginTop:1 }}>✓</span>
            <span style={{ fontSize:12, color:C.t1, lineHeight:1.6 }}>{d}</span>
          </div>
        ))}
      </div>
      <div style={{ backgroundColor:C.errBg, border:`1px solid ${C.errBdr}`, borderRadius:8, padding:16 }}>
        <div style={{ fontSize:12, fontWeight:700, color:C.errTx, letterSpacing:.6, textTransform:"uppercase", marginBottom:12 }}>✗ Don't</div>
        {donts.map((d,i) => (
          <div key={i} style={{ display:"flex", gap:8, marginBottom:10 }}>
            <span style={{ color:C.accent, flexShrink:0, marginTop:1 }}>✗</span>
            <span style={{ fontSize:12, color:C.t1, lineHeight:1.6 }}>{d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── EMPTY STATE COMPONENT ────────────────────────────────────────────────
function EmptyState({ variant="no-data", size="md", showCta=true, showSecondary=false }) {
  const cfg = {
    "no-data": {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <rect x="6" y="10" width="28" height="22" rx="3" stroke={C.t4} strokeWidth="2" fill="none"/>
          <path d="M6 16h28" stroke={C.t4} strokeWidth="2"/>
          <rect x="11" y="22" width="8" height="2" rx="1" fill={C.t4}/>
          <rect x="11" y="26" width="14" height="2" rx="1" fill={C.t4}/>
        </svg>
      ),
      title:"No transactions yet",
      desc:"Transactions will appear here once your integration is live and customers start paying.",
      cta:"View integration guide",
      secondary:"Contact support",
    },
    "no-results": {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle cx="18" cy="18" r="11" stroke={C.t4} strokeWidth="2" fill="none"/>
          <path d="M26 26l7 7" stroke={C.t4} strokeWidth="2" strokeLinecap="round"/>
          <path d="M14 18h8M18 14v8" stroke={C.t4} strokeWidth="2" strokeLinecap="round"/>
          <path d="M14 18h8" stroke={C.errBdr} strokeWidth="2" strokeLinecap="round"/>
          <line x1="15" y1="15" x2="21" y2="21" stroke={C.t4} strokeWidth="2" strokeLinecap="round"/>
          <line x1="21" y1="15" x2="15" y2="21" stroke={C.t4} strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title:"No results found",
      desc:'No transactions match your filters. Try adjusting the date range or clearing your search.',
      cta:"Clear all filters",
      secondary:null,
    },
    "error": {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="14" stroke="#F76B68" strokeWidth="2" fill="#FFF0F0"/>
          <path d="M20 13v9" stroke={C.accent} strokeWidth="2.5" strokeLinecap="round"/>
          <circle cx="20" cy="26" r="1.5" fill={C.accent}/>
        </svg>
      ),
      title:"Something went wrong",
      desc:"We couldn't load your transaction data. This is usually temporary — please try again.",
      cta:"Try again",
      secondary:"Contact support",
    },
    "no-access": {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <rect x="11" y="18" width="18" height="14" rx="3" stroke={C.t4} strokeWidth="2" fill="none"/>
          <path d="M15 18v-4a5 5 0 0110 0v4" stroke={C.t4} strokeWidth="2" strokeLinecap="round" fill="none"/>
          <circle cx="20" cy="25" r="2" fill={C.t4}/>
        </svg>
      ),
      title:"Access restricted",
      desc:"You don't have permission to view this section. Contact your account admin to request access.",
      cta:"Request access",
      secondary:null,
    },
    "empty-product": {
      icon: (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <rect x="8" y="8" width="24" height="24" rx="4" stroke={C.t4} strokeWidth="2" fill="none"/>
          <path d="M20 15v10M15 20h10" stroke={C.t4} strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      title:"No payment links yet",
      desc:"Create your first payment link to start accepting payments from customers.",
      cta:"Create payment link",
      secondary:"View documentation",
    },
  };

  const v = cfg[variant] || cfg["no-data"];
  const pad = size==="sm" ? 20 : size==="lg" ? 48 : 32;
  const iconSz = size==="sm" ? 32 : size==="lg" ? 56 : 40;
  const titleSz = size==="sm" ? 13 : size==="lg" ? 17 : 15;
  const descSz = size==="sm" ? 12 : size==="lg" ? 14 : 13;

  return (
    <div style={{
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      textAlign:"center", padding:pad, gap:0,
    }}>
      <div style={{ width:iconSz+16, height:iconSz+16, borderRadius:iconSz/2+8,
        backgroundColor:C.bgM, display:"flex", alignItems:"center", justifyContent:"center",
        marginBottom:16, flexShrink:0 }}>
        {v.icon}
      </div>
      <div style={{ fontSize:titleSz, fontWeight:700, color:C.t1, marginBottom:6, lineHeight:1.4 }}>{v.title}</div>
      <div style={{ fontSize:descSz, color:C.t2, lineHeight:1.7, maxWidth:320, marginBottom: showCta ? 20 : 0 }}>{v.desc}</div>
      {showCta && (
        <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
          <button style={{ padding:"8px 18px", fontSize:13, fontWeight:500,
            backgroundColor:C.black, color:"#fff", border:"none", borderRadius:6, cursor:"pointer" }}>
            {v.cta}
          </button>
          {showSecondary && v.secondary && (
            <button style={{ fontSize:12, fontWeight:500, color:C.t3, background:"none", border:"none", cursor:"pointer", textDecoration:"underline" }}>
              {v.secondary}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// ─── SKELETON COMPONENTS ──────────────────────────────────────────────────

// Stat Card Skeleton
function StatCardSkeleton() {
  return (
    <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:20, boxShadow:C.sh }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:16 }}>
        <Bone w={90} h={12}/>
        <Bone w={32} h={32} r={8}/>
      </div>
      <Bone w={120} h={24} r={5} style={{ marginBottom:10 }}/>
      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
        <Bone w={60} h={20} r={9999}/>
        <Bone w={80} h={10}/>
      </div>
    </div>
  );
}

// Summary Card Skeleton
function SummaryCardSkeleton() {
  return (
    <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden", boxShadow:C.sh }}>
      {/* header */}
      <div style={{ padding:"14px 20px", backgroundColor:C.bgS, borderBottom:`1px solid ${C.bdr}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <Bone w={120} h={13}/>
        <Bone w={60} h={20} r={9999}/>
      </div>
      {/* rows */}
      <div style={{ padding:20, display:"flex", flexDirection:"column", gap:12 }}>
        {[130, 180, 100, 150, 110].map((w,i) => (
          <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingBottom:10, borderBottom:`1px solid ${C.bgS}` }}>
            <Bone w={80} h={10}/>
            <Bone w={w} h={11}/>
          </div>
        ))}
      </div>
      {/* footer */}
      <div style={{ padding:"12px 20px", borderTop:`1px solid ${C.bdr}`, display:"flex", justifyContent:"flex-end", gap:8 }}>
        <Bone w={80} h={32} r={6}/>
        <Bone w={100} h={32} r={6}/>
      </div>
    </div>
  );
}

// Table Skeleton
function TableSkeleton({ rows=5 }) {
  const colWidths = [20, 120, 140, 100, 110, 80, 70];
  return (
    <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden", boxShadow:C.sh }}>
      {/* toolbar */}
      <div style={{ padding:"12px 16px", borderBottom:`1px solid ${C.bdr}`, display:"flex", gap:8, alignItems:"center" }}>
        <Bone w={180} h={32} r={6}/>
        <Bone w={100} h={32} r={6}/>
        <Bone w={100} h={32} r={6}/>
        <div style={{ marginLeft:"auto" }}/>
        <Bone w={80} h={32} r={6}/>
      </div>
      <table style={{ width:"100%", borderCollapse:"collapse" }}>
        <thead>
          <tr style={{ backgroundColor:C.bgS, borderBottom:`1px solid ${C.bdr}` }}>
            {colWidths.map((w,i) => (
              <th key={i} style={{ padding:"10px 14px", textAlign:"left" }}><Bone w={w} h={10}/></th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_,ri) => (
            <tr key={ri} style={{ borderBottom:`1px solid ${C.bdr}` }}>
              {[20,110+ri*3%40,130,90,100,80,60].map((w,ci) => (
                <td key={ci} style={{ padding:"13px 14px" }}><Bone w={w} h={11}/></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Nav/Sidebar Skeleton
function SidebarSkeleton() {
  return (
    <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:"16px 14px", width:200, boxShadow:C.sh }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:20, paddingBottom:14, borderBottom:`1px solid ${C.bdr}` }}>
        <Bone w={32} h={32} r={6}/>
        <div>
          <Bone w={90} h={11} style={{ marginBottom:5 }}/>
          <Bone w={60} h={9}/>
        </div>
      </div>
      {[80,70,90,65,75].map((w,i) => (
        <div key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:12 }}>
          <Bone w={14} h={14} r={3}/>
          <Bone w={w} h={11}/>
        </div>
      ))}
      <div style={{ marginTop:16, paddingTop:14, borderTop:`1px solid ${C.bdr}` }}>
        <Bone w={60} h={9} style={{ marginBottom:10 }}/>
        {[75,85].map((w,i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
            <Bone w={14} h={14} r={3}/>
            <Bone w={w} h={11}/>
          </div>
        ))}
      </div>
    </div>
  );
}

// Text / Article Skeleton
function TextSkeleton() {
  return (
    <div style={{ padding:20 }}>
      <Bone w={200} h={20} r={5} style={{ marginBottom:14 }}/>
      {[240, 280, 220, 260, 180].map((w,i) => (
        <Bone key={i} w={`${w}px`} h={12} style={{ marginBottom:8 }}/>
      ))}
      <Bone w={140} h={12} style={{ marginBottom:20 }}/>
      <Bone w={160} h={20} r={5} style={{ marginBottom:14 }}/>
      {[260, 200, 240].map((w,i) => (
        <Bone key={i} w={`${w}px`} h={12} style={{ marginBottom:8 }}/>
      ))}
    </div>
  );
}

// Profile Skeleton
function ProfileSkeleton() {
  return (
    <div style={{ display:"flex", gap:12, alignItems:"flex-start", padding:20 }}>
      <Bone w={44} h={44} r={22}/>
      <div style={{ flex:1 }}>
        <Bone w={120} h={13} style={{ marginBottom:7 }}/>
        <Bone w={180} h={11} style={{ marginBottom:5 }}/>
        <Bone w={90} h={10}/>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────
export default function App() {
  const [comp, setComp] = useState("Empty State");
  const [specTab, setSpecTab] = useState("Overview");

  // Empty state playground
  const [esVariant, setEsVariant] = useState("no-data");
  const [esSize, setEsSize] = useState("md");
  const [esCta, setEsCta] = useState(true);
  const [esSecondary, setEsSecondary] = useState(false);

  // Skeleton playground
  const [skType, setSkType] = useState("table");
  const [skRows, setSkRows] = useState(5);
  const [skAnimate, setSkAnimate] = useState(true);

  // Simulated loading for "reveal" demo
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const triggerLoad = () => {
    setLoaded(false); setLoading(true);
    setTimeout(() => { setLoading(false); setLoaded(true); }, 2200);
  };

  useEffect(() => { setSpecTab("Overview"); }, [comp]);

  return (
    <div style={{ fontFamily:"Inter,-apple-system,sans-serif", backgroundColor:C.bgS, minHeight:"100vh", color:C.t1, fontSize:14 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap');
        * { box-sizing:border-box; }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        ::-webkit-scrollbar { width:4px; height:4px; }
        ::-webkit-scrollbar-thumb { background:${C.bdr}; border-radius:4px; }
      `}</style>

      {/* ── HEADER ── */}
      <div style={{ backgroundColor:C.black, color:"#fff", padding:"20px 32px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ width:34, height:34, backgroundColor:C.accent, borderRadius:7,
            display:"flex", alignItems:"center", justifyContent:"center",
            fontWeight:700, fontSize:13, flexShrink:0 }}>DK</div>
          <div>
            <div style={{ fontWeight:700, fontSize:17, letterSpacing:"-.3px" }}>DOKU Design System</div>
            <div style={{ fontSize:11, color:"#8E8E9A", marginTop:2 }}>
              Empty State · Skeleton — Component Spec v0.1
            </div>
          </div>
          <div style={{ marginLeft:"auto", display:"flex", gap:6, flexWrap:"wrap", justifyContent:"flex-end" }}>
            {["P1","Components 13–14 / ~20"].map(l => (
              <span key={l} style={{ fontSize:11, fontWeight:600, padding:"3px 8px", borderRadius:4,
                backgroundColor: l==="P1" ? "#363640" : "#1E1E26", color:"#fff" }}>{l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* ── COMPONENT SELECTOR ── */}
      <div style={{ backgroundColor:C.bg, borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex", gap:0, overflowX:"auto" }}>
        {COMP_TABS.map(t => (
          <button key={t} onClick={() => setComp(t)} style={{
            padding:"11px 20px", fontSize:14, fontWeight:600, border:"none", background:"none",
            cursor:"pointer", whiteSpace:"nowrap", fontFamily:"Inter,sans-serif",
            color: t===comp ? C.t1 : C.t3,
            borderBottom: t===comp ? `2px solid ${C.accent}` : "2px solid transparent",
            marginBottom:-1,
          }}>{t}</button>
        ))}
      </div>

      {/* ── SPEC TABS ── */}
      <div style={{ backgroundColor:C.bgS, borderBottom:`1px solid ${C.bdr}`, padding:"0 32px", display:"flex", gap:0, overflowX:"auto" }}>
        {SPEC_TABS.map(t => (
          <button key={t} onClick={() => setSpecTab(t)} style={{
            padding:"9px 14px", fontSize:12, fontWeight:500, border:"none", background:"none",
            cursor:"pointer", whiteSpace:"nowrap", fontFamily:"Inter,sans-serif",
            color: t===specTab ? C.t1 : C.t3,
            borderBottom: t===specTab ? `2px solid ${C.t1}` : "2px solid transparent",
            marginBottom:-1,
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding:"28px 32px", maxWidth:1120 }}>

        {/* ══════════════════════════════════════
            EMPTY STATE
        ══════════════════════════════════════ */}
        {comp==="Empty State" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Empty State</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                Empty states are the UI displayed when a container has no data to show. In DOKU Dashboard they appear in transaction tables, product lists, search results, and error screens. A well-designed empty state reduces frustration and guides the merchant toward the correct next action.
              </p>

              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"🗂", title:"Not just 'No data'", desc:"Every empty state needs a cause and a cure. Tell the user WHY it's empty and WHAT to do next." },
                  { e:"🎯", title:"Context-specific", desc:"A filtered table empty state is very different from a brand-new account empty state. Use the right variant." },
                  { e:"⚡", title:"Action-first", desc:"The primary CTA should be the most logical next step — not a generic 'Get started' or 'Learn more'." },
                ].map(c => (
                  <Card key={c.title}>
                    <div style={{ fontSize:22, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </Card>
                ))}
              </div>

              <Section title="The 5 variants in DOKU">
                <div style={{ border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden" }}>
                  <table style={{ width:"100%", borderCollapse:"collapse" }}>
                    <thead>
                      <tr style={{ backgroundColor:C.bgS }}>
                        {["Variant","Trigger","Primary CTA","Where used"].map(h => (
                          <th key={h} style={{ padding:"8px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["No data (onboarding)","Account is new, never had data","Integration / create action","Transactions, Products, Settlements"],
                        ["No results","Search or filter returns 0 rows","Clear all filters","Table search/filter zero state"],
                        ["Error","API failure, network error","Try again","Any data-fetching surface"],
                        ["No access","Missing permission/role","Request access","Restricted pages, hidden features"],
                        ["Empty product","Product enabled but no items","Create first item","Payment Links, Invoices, Subscriptions"],
                      ].map(([v,t,c,w],i) => (
                        <tr key={v} style={{ borderTop:`1px solid ${C.bdr}`, backgroundColor: i%2===0 ? C.bg : C.bgS }}>
                          <td style={{ padding:"9px 14px", fontWeight:600, fontSize:13 }}>{v}</td>
                          <td style={{ padding:"9px 14px", fontSize:12, color:C.t2 }}>{t}</td>
                          <td style={{ padding:"9px 14px", fontSize:12, color:C.t2 }}>{c}</td>
                          <td style={{ padding:"9px 14px", fontSize:12, color:C.t3 }}>{w}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Section>

              <Section title="Sizing rules">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
                  {[
                    { s:"SM", p:"20px", icon:"32px", title:"13px", desc:"12px", use:"Inside compact cards, filter panels, small drawers" },
                    { s:"MD (default)", p:"32px", icon:"40px", title:"15px", desc:"13px", use:"Standard table empty state, card body" },
                    { s:"LG", p:"48px", icon:"56px", title:"17px", desc:"14px", use:"Full-page empty states, onboarding screens" },
                  ].map(r => (
                    <Card key={r.s}>
                      <div style={{ fontSize:12, fontWeight:700, color:C.accent, marginBottom:8 }}>{r.s}</div>
                      {[["Padding",r.p],["Icon container",r.icon],["Title",r.title],["Desc",r.desc]].map(([k,v]) => (
                        <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:4 }}>
                          <span style={{ color:C.t3 }}>{k}</span>
                          <span style={{ fontFamily:"'JetBrains Mono',monospace", color:C.t2 }}>{v}</span>
                        </div>
                      ))}
                      <div style={{ marginTop:8, fontSize:11, color:C.t3, lineHeight:1.5 }}>{r.use}</div>
                    </Card>
                  ))}
                </div>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", marginBottom:20 }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Variant</div>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                    {["no-data","no-results","error","no-access","empty-product"].map(v => (
                      <Chip key={v} label={v} active={esVariant===v} onClick={() => setEsVariant(v)}/>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Size</div>
                  <div style={{ display:"flex", gap:6 }}>
                    {["sm","md","lg"].map(s => <Chip key={s} label={s.toUpperCase()} active={esSize===s} onClick={() => setEsSize(s)}/>)}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Options</div>
                  <div style={{ display:"flex", gap:8 }}>
                    <Chip label="Show CTA" active={esCta} onClick={() => setEsCta(p=>!p)}/>
                    <Chip label="Secondary link" active={esSecondary} onClick={() => setEsSecondary(p=>!p)}/>
                  </div>
                </div>
              </div>

              {/* In-table context */}
              <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden", boxShadow:C.sh }}>
                <div style={{ padding:"12px 16px", borderBottom:`1px solid ${C.bdr}`, backgroundColor:C.bgS, display:"flex", gap:8, alignItems:"center" }}>
                  <div style={{ fontSize:13, fontWeight:600, color:C.t1 }}>Transactions</div>
                  <div style={{ marginLeft:"auto" }}>
                    <button style={{ padding:"6px 12px", fontSize:12, backgroundColor:C.bgM, border:`1px solid ${C.bdr}`, borderRadius:6, color:C.t2, cursor:"pointer" }}>Export</button>
                  </div>
                </div>
                <EmptyState variant={esVariant} size={esSize} showCta={esCta} showSecondary={esSecondary}/>
              </div>
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                {/* Annotated preview */}
                <div style={{ border:`2px dashed ${C.bdr}`, borderRadius:10, width:280, flexShrink:0, display:"flex", flexDirection:"column", alignItems:"center", padding:32, position:"relative", backgroundColor:C.bg }}>
                  <div style={{ width:56, height:56, borderRadius:28, backgroundColor:C.bgM, display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16, position:"relative" }}>
                    <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
                      <rect x="6" y="10" width="28" height="22" rx="3" stroke={C.t4} strokeWidth="2" fill="none"/>
                      <path d="M6 16h28" stroke={C.t4} strokeWidth="2"/>
                      <rect x="11" y="22" width="8" height="2" rx="1" fill={C.t4}/>
                      <rect x="11" y="26" width="14" height="2" rx="1" fill={C.t4}/>
                    </svg>
                    <div style={{ position:"absolute", top:-8, right:-8, width:20, height:20, borderRadius:10,
                      backgroundColor:C.accent, color:"#fff", fontSize:10, fontWeight:700,
                      display:"flex", alignItems:"center", justifyContent:"center" }}>①</div>
                  </div>
                  <div style={{ fontSize:15, fontWeight:700, marginBottom:6, position:"relative" }}>
                    No transactions yet
                    <div style={{ position:"absolute", top:-8, right:-24, width:20, height:20, borderRadius:10,
                      backgroundColor:C.accent, color:"#fff", fontSize:10, fontWeight:700,
                      display:"flex", alignItems:"center", justifyContent:"center" }}>②</div>
                  </div>
                  <div style={{ fontSize:12, color:C.t2, textAlign:"center", lineHeight:1.7, marginBottom:20, position:"relative" }}>
                    Transactions will appear once your integration is live.
                    <div style={{ position:"absolute", top:-8, right:-24, width:20, height:20, borderRadius:10,
                      backgroundColor:C.accent, color:"#fff", fontSize:10, fontWeight:700,
                      display:"flex", alignItems:"center", justifyContent:"center" }}>③</div>
                  </div>
                  <div style={{ position:"relative" }}>
                    <button style={{ padding:"8px 18px", fontSize:13, fontWeight:500, backgroundColor:C.black, color:"#fff", border:"none", borderRadius:6, cursor:"pointer" }}>
                      View integration guide
                    </button>
                    <div style={{ position:"absolute", top:-8, right:-24, width:20, height:20, borderRadius:10,
                      backgroundColor:C.accent, color:"#fff", fontSize:10, fontWeight:700,
                      display:"flex", alignItems:"center", justifyContent:"center" }}>④</div>
                  </div>
                </div>

                {/* Annotations */}
                <div style={{ flex:1, minWidth:280 }}>
                  {[
                    { n:"①", name:"Icon container", spec:"Circle bg = bgM (#F0F0F2). Diameter = icon size + 16px. Never use colored or branded icons — always neutral t4." },
                    { n:"②", name:"Title", spec:"15px / 700 / t1. Max 1 line. State-specific: 'No transactions yet', not 'Empty'. Never starts with 'No'."},
                    { n:"③", name:"Description", spec:"13px / 400 / t2 / lh 1.7. Max 2 lines. Explains WHY empty and hints at what to do. Max width 320px." },
                    { n:"④", name:"Primary CTA (optional)", spec:"Standard Primary button (#09090D). Action verb + noun: 'Create payment link', 'Clear filters', 'Try again'." },
                    { n:"⑤", name:"Secondary link (optional)", spec:"12px text link / t3. Underlined. Used for 'Contact support' or 'View docs'. Below primary CTA, centered." },
                    { n:"—", name:"Alignment", spec:"Always centered horizontally AND vertically within its container. The container defines the height context." },
                  ].map(a => (
                    <div key={a.n} style={{ display:"flex", gap:10, marginBottom:12 }}>
                      <span style={{ width:22, height:22, borderRadius:11, backgroundColor:a.n==="—"?C.bgM:C.accent, color:a.n==="—"?C.t3:"#fff",
                        fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{a.n}</span>
                      <div>
                        <div style={{ fontSize:13, fontWeight:600 }}>{a.name}</div>
                        <div style={{ fontSize:12, color:C.t3, lineHeight:1.6 }}>{a.spec}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>All Variants — Live Preview</h2>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                {["no-data","no-results","error","no-access","empty-product"].map(v => (
                  <Card key={v} p={0} style={{ overflow:"hidden" }}>
                    <div style={{ padding:"10px 16px", backgroundColor:C.bgS, borderBottom:`1px solid ${C.bdr}` }}>
                      <span style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.5, textTransform:"uppercase" }}>{v}</span>
                    </div>
                    <EmptyState variant={v} size="md" showCta={true} showSecondary={v==="error"||v==="no-data"}/>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Empty State</h2>
              <TokenTable rows={[
                ["empty.icon-container.bg","#F0F0F2","bgM — neutral muted"],
                ["empty.icon-container.size-sm","48px","SM icon container"],
                ["empty.icon-container.size-md","56px","MD icon container (default)"],
                ["empty.icon-container.size-lg","72px","LG icon container"],
                ["empty.icon-container.radius","9999px","Always full circle"],
                ["empty.icon.color","#C8C8CF","t4 — never branded"],
                ["empty.title.size-sm","13px","SM title"],
                ["empty.title.size-md","15px","MD title (default)"],
                ["empty.title.size-lg","17px","LG title"],
                ["empty.title.weight","700","Bold"],
                ["empty.title.color","#09090D","t1"],
                ["empty.desc.size-sm","12px","SM description"],
                ["empty.desc.size-md","13px","MD description (default)"],
                ["empty.desc.size-lg","14px","LG description"],
                ["empty.desc.color","#52525E","t2"],
                ["empty.desc.line-height","1.7","Comfortable reading"],
                ["empty.desc.max-width","320px","Prevents wide orphan lines"],
                ["empty.padding-sm","20px","SM container padding"],
                ["empty.padding-md","32px","MD container padding (default)"],
                ["empty.padding-lg","48px","LG container padding"],
                ["empty.gap.stack","16px","Gap between icon, title, desc"],
                ["empty.cta.margin-top","20px","Space above CTA group"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Empty State</h2>
              <DoDont
                dos={[
                  "Write context-specific titles: 'No transactions yet' not 'Nothing here'.",
                  "Always include a primary CTA pointing to the most logical next action.",
                  "Use the No Results variant (not No Data) when search/filter returns zero.",
                  "Vertically center the empty state in its container — never top-align.",
                  "Keep descriptions to 2 lines max. If more context is needed, link to docs.",
                  "Use neutral icon colors (t4). Never use brand red or status colors in icons.",
                ]}
                donts={[
                  "Don't show empty state while data is still loading — show Skeleton instead.",
                  "Don't use generic 'No data available' — be specific to the surface.",
                  "Don't add decorative illustrations or animations — DOKU is data-dense, not playful.",
                  "Don't show empty state inside a Skeleton — they're mutually exclusive states.",
                  "Don't use multiple CTAs — one primary action, one optional secondary link max.",
                  "Don't show the same empty state for 'new account' and 'filtered to zero' — different cause, different copy.",
                ]}
              />
            </div>
          )}
        </>)}


        {/* ══════════════════════════════════════
            SKELETON
        ══════════════════════════════════════ */}
        {comp==="Skeleton" && (<>

          {specTab==="Overview" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:6 }}>Skeleton / Loading</h2>
              <p style={{ color:C.t2, fontSize:14, lineHeight:1.7, maxWidth:700, marginBottom:24 }}>
                Skeletons are placeholder UI that mimic the shape of loading content, reducing perceived wait time. In DOKU Dashboard they replace Stat Cards, Transaction Tables, Summary Cards, and the Sidebar while data is being fetched. The shimmer animation signals "loading" without a spinner — maintaining layout stability and reducing cumulative layout shift (CLS).
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
                {[
                  { e:"📐", title:"Mirror real layout", desc:"Skeleton bones must match the exact size and position of the real content they replace." },
                  { e:"✨", title:"Shimmer, not spin", desc:"Left-to-right shimmer communicates loading without the anxiety of an indeterminate spinner." },
                  { e:"🔄", title:"Replace, don't overlay", desc:"Skeleton replaces the entire content area. Never overlay a spinner on top of stale data." },
                ].map(c => (
                  <Card key={c.title}>
                    <div style={{ fontSize:22, marginBottom:8 }}>{c.e}</div>
                    <div style={{ fontSize:13, fontWeight:600, marginBottom:4 }}>{c.title}</div>
                    <div style={{ fontSize:12, color:C.t2, lineHeight:1.6 }}>{c.desc}</div>
                  </Card>
                ))}
              </div>

              <Section title="Skeleton types in DOKU">
                <div style={{ border:`1px solid ${C.bdr}`, borderRadius:8, overflow:"hidden" }}>
                  <table style={{ width:"100%", borderCollapse:"collapse" }}>
                    <thead>
                      <tr style={{ backgroundColor:C.bgS }}>
                        {["Type","Replaces","Key bones","Min duration"].map(h => (
                          <th key={h} style={{ padding:"8px 14px", textAlign:"left", fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Stat card","KPI cards on dashboard","Label 12px, value 24px, delta pill, icon square","200ms"],
                        ["Summary card","Transaction / settlement detail card","Header, 5 rows, footer buttons","200ms"],
                        ["Table","Transaction, settlement, webhook tables","Toolbar, header row, N data rows","200ms"],
                        ["Sidebar","Nav sidebar on initial page load","Logo, nav items, section labels","200ms"],
                        ["Text / Article","Help content, description panels","Title line + N body lines","200ms"],
                        ["Profile","Merchant avatar + name block","Circle avatar, 2 text lines","200ms"],
                      ].map(([t,r,b,d],i) => (
                        <tr key={t} style={{ borderTop:`1px solid ${C.bdr}`, backgroundColor: i%2===0 ? C.bg : C.bgS }}>
                          <td style={{ padding:"9px 14px", fontWeight:600, fontSize:13 }}>{t}</td>
                          <td style={{ padding:"9px 14px", fontSize:12, color:C.t2 }}>{r}</td>
                          <td style={{ padding:"9px 14px", fontSize:12, color:C.t3 }}>{b}</td>
                          <td style={{ padding:"9px 14px", fontFamily:"'JetBrains Mono',monospace", fontSize:11, color:C.accent }}>{d}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Section>

              <Section title="Timing rules">
                <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                  {[
                    ["Show after","200ms — if data loads faster, never show skeleton (prevents flash)"],
                    ["Min display","400ms — if skeleton appears, show it for at least this long to avoid jarring flash"],
                    ["Shimmer speed","1.6s per cycle — fast enough to signal loading, slow enough to read as 'calm'"],
                    ["Shimmer direction","Left to right — mirrors natural reading direction"],
                    ["Transition out","Crossfade 150ms from skeleton to real content"],
                    ["Error fallback","If fetch errors after showing skeleton, replace skeleton with Error Empty State"],
                  ].map(([k,v]) => (
                    <div key={k} style={{ display:"flex", gap:12, padding:"10px 14px", backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:6 }}>
                      <span style={{ fontSize:12, fontWeight:600, color:C.t1, minWidth:140, flexShrink:0 }}>{k}</span>
                      <span style={{ fontSize:12, color:C.t2, lineHeight:1.5 }}>{v}</span>
                    </div>
                  ))}
                </div>
              </Section>
            </div>
          )}

          {specTab==="Playground" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Playground</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", marginBottom:20, alignItems:"flex-end" }}>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Skeleton type</div>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                    {["table","stat-cards","summary","sidebar","text","profile"].map(s => (
                      <Chip key={s} label={s} active={skType===s} onClick={() => setSkType(s)}/>
                    ))}
                  </div>
                </div>
                {skType==="table" && (
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:C.t3, letterSpacing:.6, textTransform:"uppercase", marginBottom:8 }}>Rows</div>
                    <div style={{ display:"flex", gap:6 }}>
                      {[3,5,8].map(n => <Chip key={n} label={String(n)} active={skRows===n} onClick={() => setSkRows(n)}/>)}
                    </div>
                  </div>
                )}
              </div>

              {/* Simulate load demo */}
              <div style={{ marginBottom:20, padding:"12px 16px", backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, display:"flex", alignItems:"center", gap:12 }}>
                <span style={{ fontSize:13, color:C.t2 }}>Simulate data load (skeleton → real content):</span>
                <button onClick={triggerLoad} disabled={loading}
                  style={{ padding:"6px 14px", fontSize:12, fontWeight:500, backgroundColor: loading ? C.bgM : C.black,
                    color: loading ? C.t3 : "#fff", border:"none", borderRadius:6, cursor: loading ? "not-allowed" : "pointer" }}>
                  {loading ? "Loading..." : loaded ? "Reload" : "Trigger load"}
                </button>
                {loaded && !loading && <span style={{ fontSize:12, color:"#1E9E6A", fontWeight:500 }}>✓ Content loaded</span>}
              </div>

              {/* Render skeleton or real content */}
              {loading ? (
                skType==="table" ? <TableSkeleton rows={skRows}/> :
                skType==="stat-cards" ? (
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
                    {[0,1,2,3].map(i => <StatCardSkeleton key={i}/>)}
                  </div>
                ) :
                skType==="summary" ? (
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                    <SummaryCardSkeleton/><SummaryCardSkeleton/>
                  </div>
                ) :
                skType==="sidebar" ? <SidebarSkeleton/> :
                skType==="text" ? <Card p={0}><TextSkeleton/></Card> :
                <Card p={0}><ProfileSkeleton/></Card>
              ) : loaded ? (
                <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:24, textAlign:"center" }}>
                  <div style={{ fontSize:16, fontWeight:700, marginBottom:8 }}>✓ Real content rendered</div>
                  <div style={{ fontSize:13, color:C.t2 }}>In production, this is where your live data component mounts after the fetch resolves.</div>
                </div>
              ) : (
                <div>
                  {skType==="table" ? <TableSkeleton rows={skRows}/> :
                  skType==="stat-cards" ? (
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
                      {[0,1,2,3].map(i => <StatCardSkeleton key={i}/>)}
                    </div>
                  ) :
                  skType==="summary" ? (
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                      <SummaryCardSkeleton/><SummaryCardSkeleton/>
                    </div>
                  ) :
                  skType==="sidebar" ? <SidebarSkeleton/> :
                  skType==="text" ? <Card p={0}><TextSkeleton/></Card> :
                  <Card p={0}><ProfileSkeleton/>
                  </Card>}
                </div>
              )}
            </div>
          )}

          {specTab==="Anatomy" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Anatomy — Skeleton Bone</h2>
              <div style={{ display:"flex", gap:24, flexWrap:"wrap", alignItems:"flex-start" }}>
                <div style={{ backgroundColor:C.bg, border:`1px solid ${C.bdr}`, borderRadius:8, padding:24, flexShrink:0, width:300 }}>
                  <div style={{ marginBottom:16 }}>
                    <div style={{ fontSize:11, fontWeight:700, color:C.t3, marginBottom:8, textTransform:"uppercase", letterSpacing:.5 }}>Stat card bone</div>
                    <StatCardSkeleton/>
                  </div>
                  <div>
                    <div style={{ fontSize:11, fontWeight:700, color:C.t3, marginBottom:8, textTransform:"uppercase", letterSpacing:.5 }}>Profile bone</div>
                    <ProfileSkeleton/>
                  </div>
                </div>
                <div style={{ flex:1, minWidth:280 }}>
                  {[
                    { n:"①", name:"Bone element", spec:"A single rectangular div. bg: E2E2E6 (base). Width and height match the real element it replaces. border-radius mirrors real element." },
                    { n:"②", name:"Shimmer gradient", spec:"background-image: linear-gradient(90deg, #E2E2E6 25%, #EEEEEF 50%, #E2E2E6 75%). background-size: 200% 100%. Animates left-to-right." },
                    { n:"③", name:"Animation", spec:"@keyframes shimmer: background-position 200%→ -200%. Duration 1.6s. Timing: ease-in-out. Infinite loop." },
                    { n:"④", name:"Radius matching", spec:"Circular avatars → border-radius 9999px. Pills → 9999px. Cards → 8px. Text lines → 4px. Always match the real component." },
                    { n:"⑤", name:"Layout skeleton", spec:"The skeleton container uses the same grid/flex layout as the real component. Bones slot in where real elements live — never approximate." },
                    { n:"⑥", name:"Reduced motion", spec:"@media (prefers-reduced-motion): stop shimmer animation. Show static bone color only. Accessibility requirement." },
                  ].map(a => (
                    <div key={a.n} style={{ display:"flex", gap:10, marginBottom:12 }}>
                      <span style={{ width:22, height:22, borderRadius:11, backgroundColor:C.accent, color:"#fff",
                        fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>{a.n}</span>
                      <div>
                        <div style={{ fontSize:13, fontWeight:600 }}>{a.name}</div>
                        <div style={{ fontSize:12, color:C.t3, lineHeight:1.5 }}>{a.spec}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {specTab==="Variants" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>All Skeleton Types — Live</h2>
              <Section title="Stat Cards (4-up grid)">
                <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
                  {[0,1,2,3].map(i => <StatCardSkeleton key={i}/>)}
                </div>
              </Section>
              <Section title="Summary / Detail Cards">
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                  <SummaryCardSkeleton/><SummaryCardSkeleton/>
                </div>
              </Section>
              <Section title="Table (5 rows)">
                <TableSkeleton rows={5}/>
              </Section>
              <Section title="Sidebar + Text + Profile">
                <div style={{ display:"flex", gap:16, alignItems:"flex-start", flexWrap:"wrap" }}>
                  <SidebarSkeleton/>
                  <div style={{ flex:1, minWidth:240 }}>
                    <Card p={0}><TextSkeleton/></Card>
                  </div>
                  <div style={{ minWidth:240 }}>
                    <Card p={0}><ProfileSkeleton/></Card>
                  </div>
                </div>
              </Section>
            </div>
          )}

          {specTab==="Tokens" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Tokens — Skeleton</h2>
              <TokenTable rows={[
                ["skeleton.bone.bg","#E2E2E6","Base bone color (neutral-20)"],
                ["skeleton.bone.highlight","#EEEEEF","Shimmer peak color"],
                ["skeleton.radius.text","4px","Text line bones"],
                ["skeleton.radius.card","8px","Card / container bones"],
                ["skeleton.radius.pill","9999px","Badge, delta, avatar bones"],
                ["skeleton.shimmer.duration","1.6s","Shimmer cycle time"],
                ["skeleton.shimmer.timing","ease-in-out","Smooth pulse feel"],
                ["skeleton.shimmer.direction","90deg","Left-to-right"],
                ["skeleton.delay.show","200ms","Don't flash if fast load"],
                ["skeleton.min.display","400ms","Prevent jarring flash"],
                ["skeleton.transition.out","150ms crossfade","To real content"],
                ["skeleton.gap.text-line","8px","Gap between text bones"],
                ["skeleton.text-line.height","12px","Standard text bone height"],
                ["skeleton.title-line.height","20px","Heading bone height"],
                ["skeleton.icon.size","32px","Icon placeholder size"],
                ["skeleton.avatar.size","44px","Profile avatar bone"],
              ]}/>
            </div>
          )}

          {specTab==="Do / Don't" && (
            <div>
              <h2 style={{ fontSize:22, fontWeight:700, marginBottom:16 }}>Do / Don't — Skeleton</h2>
              <DoDont
                dos={[
                  "Mirror the exact layout of the real component — bones must match real element dimensions.",
                  "Use skeletons for async data fetches. Show after 200ms delay to prevent flash.",
                  "Respect prefers-reduced-motion: disable shimmer, show static bone color.",
                  "Keep bones neutral gray — never use brand red, status colors, or tinted bones.",
                  "Show the full skeleton container (including card chrome, headers) for layout stability.",
                  "Transition from skeleton to real content with a 150ms crossfade for smoothness.",
                ]}
                donts={[
                  "Don't show skeleton and empty state at the same time — they're mutually exclusive.",
                  "Don't use spinners inside skeleton containers — the shimmer IS the loading signal.",
                  "Don't approximate bone widths — a 200px bone for a 120px label breaks trust.",
                  "Don't animate bones on page print or low-power mode.",
                  "Don't show skeleton if data loads in under 200ms — the flash is worse than waiting.",
                  "Don't use skeletons for user-triggered actions (button clicks) — use button loading state instead.",
                ]}
              />
            </div>
          )}
        </>)}

      </div>
    </div>
  );
}
