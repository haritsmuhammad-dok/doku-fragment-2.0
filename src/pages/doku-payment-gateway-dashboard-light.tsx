import { useEffect, useState, useRef } from "react";

/* ─── DESIGN TOKENS ─────────────────────────────────────────────────────────── */
const D = {
  bg:         "#EEF0F6",
  surf:       "#FFFFFF",
  surf2:      "#F8F9FC",
  surf3:      "#EFF1F7",
  bdr:        "#E2E4EE",
  bdr2:       "#CDD0DD",
  accent:     "#E1251B",
  accentDim:  "#FFF0EF",
  accentMid:  "#FFDCDA",
  success:    "#007A4D",
  successDim: "#F0FAF5",
  successMid: "#BDECD7",
  warn:       "#B45309",
  warnDim:    "#FFFBF0",
  text:       "#09090D",
  textSub:    "#52525E",
  textMut:    "#8E8E9A",
  textFaint:  "#C4C6D0",
  mono:       "'IBM Plex Mono', monospace",
  display:    "'Bebas Neue', sans-serif",
};

/* ─── GLOBAL STYLES ──────────────────────────────────────────────────────────── */
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500;700&display=swap');

  @keyframes pgdl-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.3; transform: scale(0.8); }
  }
  @keyframes pgdl-bar-grow {
    from { transform: scaleY(0); }
    to   { transform: scaleY(1); }
  }
  @keyframes pgdl-fade-up {
    from { opacity: 0; transform: translateY(10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes pgdl-row-in {
    from { opacity: 0; transform: translateX(-5px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes pgdl-ticker {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes pgdl-ring {
    from { stroke-dashoffset: 251; }
  }

  .pgdl-bar  { transform-origin: bottom; animation: pgdl-bar-grow 0.55s cubic-bezier(0.34,1.5,0.64,1) both; }
  .pgdl-kpi  { animation: pgdl-fade-up 0.45s ease both; }
  .pgdl-row  { animation: pgdl-row-in 0.35s ease both; }
  .pgdl-ring { animation: pgdl-ring 1.2s cubic-bezier(0.25,1,0.5,1) both; }

  .pgdl-tx-list { overflow-y: auto; scrollbar-width: thin; scrollbar-color: ${D.bdr2} transparent; }
  .pgdl-tx-list::-webkit-scrollbar { width: 4px; }
  .pgdl-tx-list::-webkit-scrollbar-track { background: transparent; }
  .pgdl-tx-list::-webkit-scrollbar-thumb { background: ${D.bdr2}; border-radius: 4px; }

  .pgdl-ticker-track { display: flex; gap: 48px; white-space: nowrap; animation: pgdl-ticker 28s linear infinite; }

  .pgdl-method-bar { transition: width 1s cubic-bezier(0.34,1.2,0.64,1); }

  .pgdl-kpi-card:hover { box-shadow: 0 4px 16px rgba(9,9,13,0.10); transform: translateY(-1px); transition: box-shadow 0.2s, transform 0.2s; }
  .pgdl-kpi-card { transition: box-shadow 0.2s, transform 0.2s; }
`;

/* ─── DATA ───────────────────────────────────────────────────────────────────── */
const TRANSACTIONS = [
  { id:"TXN-9241", merchant:"Tokopedia",  amount:2500000,  method:"VISA",       status:"success", time:"14:32:01" },
  { id:"TXN-9240", merchant:"Shopee",     amount:850000,   method:"GoPay",      status:"success", time:"14:31:47" },
  { id:"TXN-9239", merchant:"Bukalapak",  amount:125000,   method:"OVO",        status:"failed",  time:"14:31:22" },
  { id:"TXN-9238", merchant:"Lazada",     amount:3200000,  method:"BCA VA",     status:"success", time:"14:30:58" },
  { id:"TXN-9237", merchant:"Zalora",     amount:450000,   method:"Mastercard", status:"pending", time:"14:30:41" },
  { id:"TXN-9236", merchant:"JD.id",      amount:1800000,  method:"Mandiri VA", status:"success", time:"14:30:15" },
  { id:"TXN-9235", merchant:"Blibli",     amount:670000,   method:"DANA",       status:"success", time:"14:29:52" },
  { id:"TXN-9234", merchant:"iBox",       amount:15000000, method:"AMEX",       status:"failed",  time:"14:29:31" },
  { id:"TXN-9233", merchant:"Grab",       amount:325000,   method:"OVO",        status:"success", time:"14:28:59" },
  { id:"TXN-9232", merchant:"GoFood",     amount:210000,   method:"GoPay",      status:"success", time:"14:28:43" },
];

const HOURLY      = [42,58,71,63,55,79,88,95,82,77,91,100,87,74,83,90];
const HOURLY_LBLS = ["00","01","02","03","04","05","06","07","08","09","10","11","12","13","14","15"];

const METHODS = [
  { name:"Virtual Account", pct:38, color:D.accent },
  { name:"E-Wallet",        pct:27, color:"#F97316" },
  { name:"Credit Card",     pct:22, color:"#EAB308" },
  { name:"Others",          pct:13, color:D.bdr2 },
];

const TICKER_ITEMS = [
  "VISA • IDR 2.5M ✓","GoPay • IDR 850K ✓","BCA VA • IDR 3.2M ✓",
  "DANA • IDR 670K ✓","OVO • IDR 325K ✓","Mandiri VA • IDR 1.8M ✓",
  "GoPay • IDR 210K ✓","Mastercard • IDR 450K ⟳","AMEX • IDR 15M ✗",
];

/* ─── HOOKS ──────────────────────────────────────────────────────────────────── */
function useCountUp(target: number, duration = 1400, decimals = 0) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setVal(parseFloat((ease * target).toFixed(decimals)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target, duration, decimals]);
  return val;
}

function useClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* ─── HELPERS ────────────────────────────────────────────────────────────────── */
const fmtTx = (n: number) =>
  n >= 1_000_000 ? `Rp ${(n/1_000_000).toFixed(1)}M` : `Rp ${(n/1_000).toFixed(0)}K`;
const pad  = (n: number) => String(n).padStart(2,"0");

/* ─── STATUS CHIP ────────────────────────────────────────────────────────────── */
function StatusChip({ status }: { status: string }) {
  const map: Record<string, { bg:string; color:string; bdr:string; label:string }> = {
    success: { bg:D.successDim, color:D.success, bdr:D.successMid, label:"SUCCESS" },
    failed:  { bg:D.accentDim,  color:D.accent,  bdr:D.accentMid,  label:"FAILED"  },
    pending: { bg:D.warnDim,    color:D.warn,     bdr:"#FDE68A",   label:"PENDING" },
  };
  const s = map[status] ?? map.pending;
  return (
    <span style={{
      fontFamily:D.mono, fontSize:9, fontWeight:700, letterSpacing:0.8,
      padding:"2px 7px", borderRadius:3,
      backgroundColor:s.bg, color:s.color, border:`1px solid ${s.bdr}`,
    }}>{s.label}</span>
  );
}

/* ─── KPI CARD ───────────────────────────────────────────────────────────────── */
function KpiCard({ label, value, suffix="", sub, accent=false, delay=0 }: {
  label:string; value:string; suffix?:string; sub:string; accent?:boolean; delay?:number;
}) {
  return (
    <div
      className="pgdl-kpi pgdl-kpi-card"
      style={{
        animationDelay:`${delay}ms`,
        backgroundColor:D.surf,
        border:`1px solid ${accent ? D.accentMid : D.bdr}`,
        borderTop:`3px solid ${accent ? D.accent : D.bdr2}`,
        borderRadius:8, padding:"18px 20px", flex:1,
        boxShadow:"0 1px 4px rgba(9,9,13,0.06)",
      }}
    >
      <div style={{
        fontFamily:D.mono, fontSize:10, fontWeight:500,
        color:D.textMut, letterSpacing:1.1, textTransform:"uppercase", marginBottom:10,
      }}>{label}</div>
      <div style={{
        fontFamily:D.display, fontSize:36, letterSpacing:1,
        color: accent ? D.accent : D.text, lineHeight:1,
      }}>
        {value}
        {suffix && <span style={{ fontSize:18, color:D.textMut, marginLeft:3 }}>{suffix}</span>}
      </div>
      <div style={{ fontFamily:D.mono, fontSize:10, color:D.textMut, marginTop:8 }}>{sub}</div>
    </div>
  );
}

/* ─── BAR CHART ──────────────────────────────────────────────────────────────── */
function BarChart() {
  const maxVal = Math.max(...HOURLY);
  return (
    <div style={{ display:"flex", alignItems:"flex-end", gap:5, height:130, paddingTop:8 }}>
      {HOURLY.map((v, i) => {
        const pct       = v / maxVal;
        const isCurrent = i === HOURLY.length - 1;
        const isHigh    = pct > 0.85;
        return (
          <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:5 }}>
            <div style={{ width:"100%", height:110, display:"flex", alignItems:"flex-end" }}>
              <div
                className="pgdl-bar"
                style={{
                  width:"100%",
                  height:`${pct*100}%`,
                  borderRadius:"3px 3px 0 0",
                  animationDelay:`${i*28}ms`,
                  backgroundColor: isCurrent ? D.accent : isHigh ? "#CBD0E8" : D.surf3,
                  boxShadow: isCurrent ? `0 0 8px ${D.accent}50` : "none",
                }}
              />
            </div>
            <div style={{ fontFamily:D.mono, fontSize:8, color:i%2===0 ? D.textFaint : "transparent" }}>
              {HOURLY_LBLS[i]}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ─── SUCCESS RING ───────────────────────────────────────────────────────────── */
function SuccessRing({ rate }: { rate: number }) {
  const r     = 40;
  const circ  = 2 * Math.PI * r;
  const offset = circ * (1 - rate / 100);
  return (
    <div style={{ position:"relative", width:100, height:100, flexShrink:0 }}>
      <svg width={100} height={100} style={{ transform:"rotate(-90deg)" }}>
        <circle cx={50} cy={50} r={r} fill="none" stroke={D.surf3} strokeWidth={8} />
        <circle
          className="pgdl-ring"
          cx={50} cy={50} r={r}
          fill="none"
          stroke={D.success}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
        />
      </svg>
      <div style={{
        position:"absolute", inset:0, display:"flex", flexDirection:"column",
        alignItems:"center", justifyContent:"center",
      }}>
        <div style={{ fontFamily:D.display, fontSize:24, color:D.success, lineHeight:1 }}>{rate}%</div>
        <div style={{ fontFamily:D.mono, fontSize:8, color:D.textMut, marginTop:2 }}>SUCCESS</div>
      </div>
    </div>
  );
}

/* ─── MAIN COMPONENT ─────────────────────────────────────────────────────────── */
export default function PaymentGatewayDashboardLight() {
  const clock           = useClock();
  const [methodsVisible, setMethodsVisible] = useState(false);
  const methodsRef      = useRef<HTMLDivElement>(null);

  const totalVol    = useCountUp(84_700_000_000, 1600);
  const totalTx     = useCountUp(24381, 1400);
  const failedTx    = useCountUp(312, 1200);
  const avgTxn      = useCountUp(3472, 1300);
  const successRate = useCountUp(98.7, 1500, 1);

  useEffect(() => {
    const el = methodsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setMethodsVisible(true), { threshold:0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const timeStr = `${pad(clock.getHours())}:${pad(clock.getMinutes())}:${pad(clock.getSeconds())}`;
  const dateStr = clock.toLocaleDateString("id-ID", { weekday:"long", year:"numeric", month:"long", day:"numeric" });

  return (
    <>
      <style>{GLOBAL_STYLES}</style>

      <div style={{ minHeight:"100vh", backgroundColor:D.bg, color:D.text, padding:"24px 28px", fontFamily:D.mono }}>

        {/* ── TICKER TAPE ─────────────────────────────────────── */}
        <div style={{
          overflow:"hidden",
          backgroundColor:D.surf,
          border:`1px solid ${D.bdr}`,
          borderLeft:`4px solid ${D.accent}`,
          padding:"6px 12px",
          marginBottom:22,
          borderRadius:6,
          boxShadow:"0 1px 3px rgba(9,9,13,0.06)",
        }}>
          <div className="pgdl-ticker-track">
            {[...TICKER_ITEMS,...TICKER_ITEMS].map((t,i) => (
              <span key={i} style={{ fontSize:10, color:D.textSub, letterSpacing:0.4 }}>
                <span style={{ color:D.textFaint, marginRight:8 }}>◆</span>{t}
              </span>
            ))}
          </div>
        </div>

        {/* ── HEADER ──────────────────────────────────────────── */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
          <div style={{ display:"flex", alignItems:"center", gap:14 }}>
            {/* DOKU logo mark */}
            <div style={{
              width:36, height:36, borderRadius:8, backgroundColor:D.accent,
              display:"flex", alignItems:"center", justifyContent:"center",
              fontFamily:D.display, fontSize:15, color:"#fff", letterSpacing:1,
            }}>DK</div>
            <div>
              <div style={{ fontFamily:D.display, fontSize:26, letterSpacing:2, color:D.text, lineHeight:1 }}>
                PAYMENT GATEWAY
              </div>
              <div style={{ fontFamily:D.mono, fontSize:9, color:D.textMut, letterSpacing:0.8, marginTop:2 }}>
                MONITOR · REAL-TIME
              </div>
            </div>
            <div style={{
              display:"flex", alignItems:"center", gap:6,
              backgroundColor:D.successDim,
              border:`1px solid ${D.successMid}`,
              borderRadius:4, padding:"3px 10px", marginLeft:4,
            }}>
              <div style={{
                width:6, height:6, borderRadius:"50%", backgroundColor:D.success,
                animation:"pgdl-pulse 1.4s ease infinite",
              }} />
              <span style={{ fontSize:10, color:D.success, fontWeight:700, letterSpacing:1.1 }}>LIVE</span>
            </div>
          </div>

          <div style={{
            textAlign:"right",
            backgroundColor:D.surf,
            border:`1px solid ${D.bdr}`,
            borderRadius:8,
            padding:"10px 16px",
            boxShadow:"0 1px 3px rgba(9,9,13,0.05)",
          }}>
            <div style={{ fontFamily:D.display, fontSize:20, letterSpacing:2, color:D.text }}>{timeStr}</div>
            <div style={{ fontSize:9, color:D.textMut, marginTop:2 }}>{dateStr}</div>
          </div>
        </div>

        {/* ── KPI ROW ─────────────────────────────────────────── */}
        <div style={{ display:"flex", gap:12, marginBottom:18 }}>
          <KpiCard
            label="Total Volume Today"
            value={`Rp ${(totalVol/1_000_000_000).toFixed(1)}B`}
            sub="↑ 12.4% vs yesterday"
            delay={0}
          />
          <KpiCard
            label="Success Rate"
            value={String(successRate.toFixed(1))}
            suffix="%"
            sub="↑ 0.3pp this hour"
            delay={80}
          />
          <KpiCard
            label="Total Transactions"
            value={totalTx.toLocaleString()}
            sub="Avg Rp 3.4M per txn"
            delay={160}
          />
          <KpiCard
            label="Failed Transactions"
            value={String(failedTx)}
            sub="1.3% failure rate"
            accent={true}
            delay={240}
          />
        </div>

        {/* ── MAIN GRID ───────────────────────────────────────── */}
        <div style={{ display:"grid", gridTemplateColumns:"1.4fr 1fr", gap:14, marginBottom:14 }}>

          {/* Hourly volume chart */}
          <div style={{
            backgroundColor:D.surf, border:`1px solid ${D.bdr}`,
            borderRadius:8, padding:"20px 22px",
            boxShadow:"0 1px 4px rgba(9,9,13,0.05)",
          }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
              <div>
                <div style={{ fontSize:10, color:D.textMut, letterSpacing:1.1, textTransform:"uppercase", marginBottom:4 }}>
                  Hourly Volume
                </div>
                <div style={{ fontFamily:D.display, fontSize:22, letterSpacing:1, color:D.text }}>
                  Rp {(totalVol/1_000_000_000).toFixed(1)}B
                  <span style={{ fontSize:13, color:D.textSub, marginLeft:6 }}>today</span>
                </div>
              </div>
              <div style={{
                fontSize:10, color:D.success,
                backgroundColor:D.successDim,
                border:`1px solid ${D.successMid}`,
                padding:"3px 8px", borderRadius:3, fontWeight:700,
              }}>↑ +12.4%</div>
            </div>
            <BarChart />
            <div style={{ marginTop:10, display:"flex", gap:20, paddingTop:10, borderTop:`1px solid ${D.bdr}` }}>
              {[
                { label:"Peak Hour",  val:"11:00 — 12:00" },
                { label:"Avg / hr",   val:"Rp 5.3M" },
                { label:"Low Hour",   val:"04:00 — 05:00" },
              ].map(({ label, val }) => (
                <div key={label}>
                  <div style={{ fontSize:9, color:D.textMut, letterSpacing:0.8, textTransform:"uppercase" }}>{label}</div>
                  <div style={{ fontSize:11, color:D.textSub, marginTop:2 }}>{val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Transaction feed */}
          <div style={{
            backgroundColor:D.surf, border:`1px solid ${D.bdr}`,
            borderRadius:8, padding:"20px 22px", display:"flex", flexDirection:"column",
            boxShadow:"0 1px 4px rgba(9,9,13,0.05)",
          }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
              <div style={{ fontSize:10, color:D.textMut, letterSpacing:1.1, textTransform:"uppercase" }}>
                Recent Transactions
              </div>
              <div style={{
                fontSize:9, color:D.textMut,
                backgroundColor:D.surf3, borderRadius:3,
                padding:"2px 7px", border:`1px solid ${D.bdr}`,
              }}>LIVE · 5s</div>
            </div>

            {/* Column headers */}
            <div style={{
              display:"grid", gridTemplateColumns:"1fr 80px 72px 60px",
              padding:"4px 0",
              borderBottom:`2px solid ${D.bdr}`,
              fontSize:9, color:D.textMut, letterSpacing:0.8, textTransform:"uppercase",
              marginBottom:2,
            }}>
              <span>Merchant</span>
              <span>Method</span>
              <span style={{ textAlign:"right" }}>Amount</span>
              <span style={{ textAlign:"right" }}>Status</span>
            </div>

            <div className="pgdl-tx-list" style={{ flex:1, overflowY:"auto", maxHeight:240 }}>
              {TRANSACTIONS.map((tx, i) => (
                <div
                  key={tx.id}
                  className="pgdl-row"
                  style={{
                    display:"grid", gridTemplateColumns:"1fr 80px 72px 60px",
                    padding:"7px 0",
                    borderBottom:`1px solid ${D.bdr}`,
                    animationDelay:`${i*45+180}ms`,
                  }}
                >
                  <div>
                    <div style={{ color:D.text, fontWeight:500, fontSize:11 }}>{tx.merchant}</div>
                    <div style={{ color:D.textMut, fontSize:9, marginTop:1 }}>{tx.id} · {tx.time}</div>
                  </div>
                  <div style={{ color:D.textSub, fontSize:10, alignSelf:"center" }}>{tx.method}</div>
                  <div style={{ color:D.text, fontSize:11, alignSelf:"center", textAlign:"right" }}>{fmtTx(tx.amount)}</div>
                  <div style={{ alignSelf:"center", textAlign:"right" }}>
                    <StatusChip status={tx.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── BOTTOM ROW ──────────────────────────────────────── */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>

          {/* Payment methods */}
          <div
            ref={methodsRef}
            style={{
              backgroundColor:D.surf, border:`1px solid ${D.bdr}`,
              borderRadius:8, padding:"20px 22px",
              boxShadow:"0 1px 4px rgba(9,9,13,0.05)",
            }}
          >
            <div style={{ fontSize:10, color:D.textMut, letterSpacing:1.1, textTransform:"uppercase", marginBottom:16 }}>
              Payment Methods
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              {METHODS.map((m) => (
                <div key={m.name}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
                    <span style={{ fontSize:11, color:D.textSub }}>{m.name}</span>
                    <span style={{ fontSize:11, color:D.text, fontWeight:600 }}>{m.pct}%</span>
                  </div>
                  <div style={{ height:5, backgroundColor:D.surf3, borderRadius:99, overflow:"hidden", border:`1px solid ${D.bdr}` }}>
                    <div
                      className="pgdl-method-bar"
                      style={{
                        height:"100%", borderRadius:99,
                        backgroundColor:m.color,
                        width: methodsVisible ? `${m.pct}%` : "0%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Success rate ring */}
          <div style={{
            backgroundColor:D.surf, border:`1px solid ${D.bdr}`,
            borderRadius:8, padding:"20px 22px", display:"flex", flexDirection:"column",
            boxShadow:"0 1px 4px rgba(9,9,13,0.05)",
          }}>
            <div style={{ fontSize:10, color:D.textMut, letterSpacing:1.1, textTransform:"uppercase", marginBottom:14 }}>
              Transaction Health
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:22, flex:1 }}>
              <SuccessRing rate={99} />
              <div style={{ flex:1 }}>
                {[
                  { label:"Successful", val:"24,069", color:D.success },
                  { label:"Failed",     val:"312",    color:D.accent  },
                  { label:"Pending",    val:"141",    color:D.warn    },
                ].map(({ label, val, color }) => (
                  <div key={label} style={{ display:"flex", justifyContent:"space-between", marginBottom:9 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:7 }}>
                      <div style={{ width:7, height:7, borderRadius:"50%", backgroundColor:color }} />
                      <span style={{ fontSize:10, color:D.textSub }}>{label}</span>
                    </div>
                    <span style={{ fontSize:11, color, fontWeight:700 }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Avg value + alerts */}
          <div style={{
            backgroundColor:D.surf, border:`1px solid ${D.bdr}`,
            borderRadius:8, padding:"20px 22px",
            boxShadow:"0 1px 4px rgba(9,9,13,0.05)",
          }}>
            <div style={{ fontSize:10, color:D.textMut, letterSpacing:1.1, textTransform:"uppercase", marginBottom:12 }}>
              Avg Transaction Value
            </div>
            <div style={{ fontFamily:D.display, fontSize:38, letterSpacing:1, color:D.text, lineHeight:1 }}>
              Rp {avgTxn.toLocaleString()}
            </div>
            <div style={{ fontSize:10, color:D.textMut, marginTop:4, marginBottom:18 }}>
              per transaction · last 1h
            </div>

            <div style={{ borderTop:`1px solid ${D.bdr}`, paddingTop:14 }}>
              <div style={{ fontSize:10, color:D.textMut, letterSpacing:1.1, textTransform:"uppercase", marginBottom:10 }}>
                System Alerts
              </div>
              {[
                { msg:"High failure rate: AMEX channel", level:"warn" },
                { msg:"All systems operational",          level:"ok"   },
              ].map(({ msg, level }) => (
                <div key={msg} style={{
                  display:"flex", alignItems:"flex-start", gap:7, marginBottom:7,
                  padding:"6px 9px", borderRadius:5,
                  backgroundColor: level==="warn" ? D.warnDim : D.successDim,
                  border:`1px solid ${level==="warn" ? "#FDE68A" : D.successMid}`,
                  fontSize:10, color: level==="warn" ? D.warn : D.success,
                }}>
                  <span style={{ marginTop:1 }}>{level==="warn" ? "⚠" : "✓"}</span>
                  <span>{msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── FOOTER ──────────────────────────────────────────── */}
        <div style={{
          marginTop:14, paddingTop:12, borderTop:`1px solid ${D.bdr}`,
          display:"flex", justifyContent:"space-between",
          fontSize:9, color:D.textFaint, letterSpacing:0.5,
        }}>
          <span>DOKU Payment Gateway · Monitor v2.0</span>
          <span>Data refreshes every 5 seconds · UTC+7</span>
        </div>

      </div>
    </>
  );
}
