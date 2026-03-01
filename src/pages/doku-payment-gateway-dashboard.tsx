import { useEffect, useState, useRef } from "react";

/* ─── DESIGN TOKENS ─────────────────────────────────────────────────────────── */
const D = {
  bg:       "#04060E",
  surf:     "#090C18",
  surf2:    "#0F1222",
  surf3:    "#161929",
  bdr:      "#1C2038",
  bdr2:     "#252840",
  accent:   "#E1251B",
  accentDim:"#3D0A08",
  success:  "#00D68F",
  successDim:"#003D28",
  warn:     "#F59E0B",
  warnDim:  "#3D2800",
  text:     "#E4E7F0",
  textSub:  "#8B91B0",
  textMut:  "#454B6B",
  mono:     "'IBM Plex Mono', monospace",
  display:  "'Bebas Neue', sans-serif",
};

/* ─── KEYFRAME STYLES ────────────────────────────────────────────────────────── */
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500;700&display=swap');

  @keyframes pgd-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50%       { opacity: 0.4; transform: scale(0.85); }
  }
  @keyframes pgd-bar-grow {
    from { transform: scaleY(0); }
    to   { transform: scaleY(1); }
  }
  @keyframes pgd-fade-slide {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes pgd-row-in {
    from { opacity: 0; transform: translateX(-6px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes pgd-scan {
    0%   { background-position: 0% 0%; }
    100% { background-position: 0% 100%; }
  }
  @keyframes pgd-ticker {
    0%   { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  @keyframes pgd-ring {
    from { stroke-dashoffset: 251; }
  }

  .pgd-bar { transform-origin: bottom; animation: pgd-bar-grow 0.6s cubic-bezier(0.34,1.56,0.64,1) both; }
  .pgd-kpi { animation: pgd-fade-slide 0.5s ease both; }
  .pgd-row { animation: pgd-row-in 0.4s ease both; }
  .pgd-ring-path { animation: pgd-ring 1.2s cubic-bezier(0.25,1,0.5,1) both; }

  .pgd-tx-list { overflow-y: auto; scrollbar-width: thin; scrollbar-color: ${D.bdr2} transparent; }
  .pgd-tx-list::-webkit-scrollbar { width: 4px; }
  .pgd-tx-list::-webkit-scrollbar-track { background: transparent; }
  .pgd-tx-list::-webkit-scrollbar-thumb { background: ${D.bdr2}; border-radius: 4px; }

  .pgd-ticker-track { display: flex; gap: 48px; white-space: nowrap; animation: pgd-ticker 28s linear infinite; }

  .pgd-method-bar { transition: width 1s cubic-bezier(0.34,1.2,0.64,1); }
`;

/* ─── DATA ───────────────────────────────────────────────────────────────────── */
const TRANSACTIONS = [
  { id:"TXN-9241", merchant:"Tokopedia",  amount:2500000, method:"VISA",       status:"success", time:"14:32:01", flag:"🇮🇩" },
  { id:"TXN-9240", merchant:"Shopee",     amount:850000,  method:"GoPay",      status:"success", time:"14:31:47", flag:"🇮🇩" },
  { id:"TXN-9239", merchant:"Bukalapak",  amount:125000,  method:"OVO",        status:"failed",  time:"14:31:22", flag:"🇮🇩" },
  { id:"TXN-9238", merchant:"Lazada",     amount:3200000, method:"BCA VA",     status:"success", time:"14:30:58", flag:"🇮🇩" },
  { id:"TXN-9237", merchant:"Zalora",     amount:450000,  method:"Mastercard", status:"pending", time:"14:30:41", flag:"🇮🇩" },
  { id:"TXN-9236", merchant:"JD.id",      amount:1800000, method:"Mandiri VA", status:"success", time:"14:30:15", flag:"🇮🇩" },
  { id:"TXN-9235", merchant:"Blibli",     amount:670000,  method:"DANA",       status:"success", time:"14:29:52", flag:"🇮🇩" },
  { id:"TXN-9234", merchant:"iBox",       amount:15000000,method:"AMEX",       status:"failed",  time:"14:29:31", flag:"🇮🇩" },
  { id:"TXN-9233", merchant:"Grab",       amount:325000,  method:"OVO",        status:"success", time:"14:28:59", flag:"🇮🇩" },
  { id:"TXN-9232", merchant:"GoFood",     amount:210000,  method:"GoPay",      status:"success", time:"14:28:43", flag:"🇮🇩" },
];

const HOURLY = [42,58,71,63,55,79,88,95,82,77,91,100,87,74,83,90];
const HOURLY_LABELS = ["00","01","02","03","04","05","06","07","08","09","10","11","12","13","14","15"];

const METHODS = [
  { name:"Virtual Account", pct:38, color:D.accent },
  { name:"E-Wallet",        pct:27, color:"#FF6B35" },
  { name:"Credit Card",     pct:22, color:"#FFB800" },
  { name:"Others",          pct:13, color:D.textMut },
];

const TICKER_ITEMS = [
  "VISA • IDR 2.5M ✓", "GoPay • IDR 850K ✓", "BCA VA • IDR 3.2M ✓",
  "DANA • IDR 670K ✓", "OVO • IDR 325K ✓", "Mandiri VA • IDR 1.8M ✓",
  "GoPay • IDR 210K ✓", "Mastercard • IDR 450K ⟳", "AMEX • IDR 15M ✗",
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
const fmt = (n: number) => `Rp ${(n / 1_000_000).toFixed(1)}M`;
const fmtTx = (n: number) =>
  n >= 1_000_000
    ? `Rp ${(n / 1_000_000).toFixed(1)}M`
    : `Rp ${(n / 1_000).toFixed(0)}K`;
const pad = (n: number) => String(n).padStart(2, "0");

function StatusChip({ status }: { status: string }) {
  const map: Record<string, { bg: string; color: string; label: string }> = {
    success: { bg: D.successDim, color: D.success, label: "SUCCESS" },
    failed:  { bg: D.accentDim,  color: D.accent,  label: "FAILED"  },
    pending: { bg: D.warnDim,    color: D.warn,     label: "PENDING" },
  };
  const s = map[status] ?? map.pending;
  return (
    <span style={{
      fontFamily: D.mono, fontSize: 9, fontWeight: 700, letterSpacing: 0.8,
      padding: "2px 7px", borderRadius: 3,
      backgroundColor: s.bg, color: s.color,
    }}>{s.label}</span>
  );
}

/* ─── SUB-COMPONENTS ─────────────────────────────────────────────────────────── */
function KpiCard({ label, value, suffix = "", sub, color = D.text, delay = 0 }: {
  label: string; value: string; suffix?: string; sub: string; color?: string; delay?: number;
}) {
  return (
    <div className="pgd-kpi" style={{
      animationDelay: `${delay}ms`,
      backgroundColor: D.surf, border: `1px solid ${D.bdr}`,
      borderRadius: 8, padding: "20px 22px", flex: 1,
    }}>
      <div style={{ fontFamily: D.mono, fontSize: 10, fontWeight: 500, color: D.textMut, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 12 }}>
        {label}
      </div>
      <div style={{ fontFamily: D.display, fontSize: 38, letterSpacing: 1, color, lineHeight: 1 }}>
        {value}
        {suffix && <span style={{ fontSize: 20, color: D.textSub, marginLeft: 4 }}>{suffix}</span>}
      </div>
      <div style={{ fontFamily: D.mono, fontSize: 10, color: D.textMut, marginTop: 8 }}>{sub}</div>
    </div>
  );
}

function BarChart() {
  const maxVal = Math.max(...HOURLY);
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 140, paddingTop: 8 }}>
      {HOURLY.map((v, i) => {
        const pct = v / maxVal;
        const isCurrent = i === HOURLY.length - 1;
        return (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
            <div style={{ width: "100%", height: 120, display: "flex", alignItems: "flex-end" }}>
              <div
                className="pgd-bar"
                style={{
                  width: "100%",
                  height: `${pct * 100}%`,
                  borderRadius: "3px 3px 0 0",
                  animationDelay: `${i * 30}ms`,
                  backgroundColor: isCurrent ? D.accent : pct > 0.85 ? "#2A3080" : D.surf3,
                  boxShadow: isCurrent ? `0 0 10px ${D.accent}60` : "none",
                  transition: "background-color 0.2s",
                }}
              />
            </div>
            <div style={{ fontFamily: D.mono, fontSize: 8, color: i % 2 === 0 ? D.textMut : "transparent" }}>
              {HOURLY_LABELS[i]}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SuccessRing({ rate }: { rate: number }) {
  const r = 40;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - rate / 100);
  return (
    <div style={{ position: "relative", width: 100, height: 100, flexShrink: 0 }}>
      <svg width={100} height={100} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={50} cy={50} r={r} fill="none" stroke={D.surf3} strokeWidth={8} />
        <circle
          className="pgd-ring-path"
          cx={50} cy={50} r={r}
          fill="none"
          stroke={D.success}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ filter: `drop-shadow(0 0 6px ${D.success}90)` }}
        />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
      }}>
        <div style={{ fontFamily: D.display, fontSize: 24, color: D.success, lineHeight: 1 }}>
          {rate}%
        </div>
        <div style={{ fontFamily: D.mono, fontSize: 8, color: D.textMut, marginTop: 2 }}>SUCCESS</div>
      </div>
    </div>
  );
}

/* ─── MAIN COMPONENT ─────────────────────────────────────────────────────────── */
export default function PaymentGatewayDashboard() {
  const clock = useClock();
  const [methodsVisible, setMethodsVisible] = useState(false);
  const methodsRef = useRef<HTMLDivElement>(null);

  const totalVol  = useCountUp(84_700_000_000, 1600);
  const totalTx   = useCountUp(24381, 1400);
  const failedTx  = useCountUp(312, 1200);
  const avgTxn    = useCountUp(3472, 1300);
  const successRate = useCountUp(98.7, 1500, 1);

  useEffect(() => {
    const el = methodsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setMethodsVisible(true), { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const timeStr = `${pad(clock.getHours())}:${pad(clock.getMinutes())}:${pad(clock.getSeconds())}`;
  const dateStr = clock.toLocaleDateString("id-ID", { weekday:"long", year:"numeric", month:"long", day:"numeric" });

  return (
    <>
      <style>{GLOBAL_STYLES}</style>

      <div style={{
        minHeight: "100vh",
        backgroundColor: D.bg,
        color: D.text,
        padding: "24px 28px",
        fontFamily: D.mono,
      }}>

        {/* ── TICKER TAPE ───────────────────────────────────────── */}
        <div style={{
          overflow: "hidden", backgroundColor: D.surf, borderBottom: `1px solid ${D.bdr}`,
          padding: "7px 0", marginBottom: 24, borderRadius: 6,
          borderTop: `2px solid ${D.accent}`,
        }}>
          <div className="pgd-ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
              <span key={i} style={{ fontSize: 10, color: D.textSub, letterSpacing: 0.5 }}>
                <span style={{ color: D.textMut, marginRight: 8 }}>◆</span>{t}
              </span>
            ))}
          </div>
        </div>

        {/* ── HEADER ────────────────────────────────────────────── */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          marginBottom: 24,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ fontFamily: D.display, fontSize: 28, letterSpacing: 2, color: D.text }}>
              PAYMENT GATEWAY
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6,
              backgroundColor: D.successDim, border: `1px solid ${D.success}40`,
              borderRadius: 4, padding: "3px 10px",
            }}>
              <div style={{
                width: 6, height: 6, borderRadius: "50%", backgroundColor: D.success,
                animation: "pgd-pulse 1.4s ease infinite",
              }} />
              <span style={{ fontSize: 10, color: D.success, fontWeight: 700, letterSpacing: 1.2 }}>LIVE</span>
            </div>
          </div>

          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: D.display, fontSize: 22, letterSpacing: 2, color: D.text }}>{timeStr}</div>
            <div style={{ fontSize: 10, color: D.textMut, marginTop: 2 }}>{dateStr}</div>
          </div>
        </div>

        {/* ── KPI ROW ───────────────────────────────────────────── */}
        <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
          <KpiCard
            label="Total Volume Today"
            value={`Rp ${(totalVol / 1_000_000_000).toFixed(1)}B`}
            sub="↑ 12.4% vs yesterday"
            color={D.text}
            delay={0}
          />
          <KpiCard
            label="Success Rate"
            value={String(successRate.toFixed(1))}
            suffix="%"
            sub="↑ 0.3pp this hour"
            color={D.success}
            delay={80}
          />
          <KpiCard
            label="Total Transactions"
            value={totalTx.toLocaleString()}
            sub="Avg Rp 3.4M per txn"
            color={D.text}
            delay={160}
          />
          <KpiCard
            label="Failed Transactions"
            value={String(failedTx)}
            sub="1.3% failure rate"
            color={D.accent}
            delay={240}
          />
        </div>

        {/* ── MAIN GRID ─────────────────────────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 16, marginBottom: 16 }}>

          {/* Hourly volume chart */}
          <div style={{
            backgroundColor: D.surf, border: `1px solid ${D.bdr}`,
            borderRadius: 8, padding: "20px 22px",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 10, color: D.textMut, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 4 }}>
                  Hourly Volume
                </div>
                <div style={{ fontFamily: D.display, fontSize: 22, letterSpacing: 1, color: D.text }}>
                  {fmt(totalVol)} <span style={{ fontSize: 13, color: D.textSub }}>today</span>
                </div>
              </div>
              <div style={{
                fontSize: 10, color: D.success, backgroundColor: D.successDim,
                padding: "3px 8px", borderRadius: 3, fontWeight: 700, letterSpacing: 0.5,
              }}>
                ↑ +12.4%
              </div>
            </div>
            <BarChart />
            <div style={{ marginTop: 10, display: "flex", gap: 16 }}>
              {[{ label:"Peak Hour", val:"11:00 — 12:00" }, { label:"Avg/hr", val:"Rp 5.3M" }, { label:"Low Hour", val:"04:00 — 05:00" }].map(({ label, val }) => (
                <div key={label}>
                  <div style={{ fontSize: 9, color: D.textMut, letterSpacing: 0.8, textTransform: "uppercase" }}>{label}</div>
                  <div style={{ fontSize: 11, color: D.textSub, marginTop: 2 }}>{val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Transaction feed */}
          <div style={{
            backgroundColor: D.surf, border: `1px solid ${D.bdr}`,
            borderRadius: 8, padding: "20px 22px", display: "flex", flexDirection: "column",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div style={{ fontSize: 10, color: D.textMut, letterSpacing: 1.2, textTransform: "uppercase" }}>
                Recent Transactions
              </div>
              <div style={{ fontSize: 9, color: D.textMut }}>LIVE ·  auto-refresh 5s</div>
            </div>

            {/* Column headers */}
            <div style={{
              display: "grid", gridTemplateColumns: "1fr 80px 72px 60px",
              padding: "4px 0", borderBottom: `1px solid ${D.bdr}`,
              fontSize: 9, color: D.textMut, letterSpacing: 0.8, textTransform: "uppercase",
              marginBottom: 4,
            }}>
              <span>Merchant</span><span>Method</span><span style={{ textAlign:"right" }}>Amount</span><span style={{ textAlign:"right" }}>Status</span>
            </div>

            <div className="pgd-tx-list" style={{ flex: 1, overflowY: "auto", maxHeight: 230 }}>
              {TRANSACTIONS.map((tx, i) => (
                <div
                  key={tx.id}
                  className="pgd-row"
                  style={{
                    display: "grid", gridTemplateColumns: "1fr 80px 72px 60px",
                    padding: "7px 0",
                    borderBottom: `1px solid ${D.bdr}`,
                    animationDelay: `${i * 50 + 200}ms`,
                    fontSize: 11,
                  }}
                >
                  <div>
                    <div style={{ color: D.text, fontWeight: 500, fontSize: 11 }}>{tx.merchant}</div>
                    <div style={{ color: D.textMut, fontSize: 9, marginTop: 1 }}>{tx.id} · {tx.time}</div>
                  </div>
                  <div style={{ color: D.textSub, fontSize: 10, alignSelf: "center" }}>{tx.method}</div>
                  <div style={{ color: D.text, fontSize: 11, alignSelf: "center", textAlign: "right" }}>{fmtTx(tx.amount)}</div>
                  <div style={{ alignSelf: "center", textAlign: "right" }}>
                    <StatusChip status={tx.status} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── BOTTOM ROW ────────────────────────────────────────── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>

          {/* Payment Methods */}
          <div
            ref={methodsRef}
            style={{
              backgroundColor: D.surf, border: `1px solid ${D.bdr}`,
              borderRadius: 8, padding: "20px 22px",
            }}
          >
            <div style={{ fontSize: 10, color: D.textMut, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 16 }}>
              Payment Methods
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {METHODS.map((m) => (
                <div key={m.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                    <span style={{ fontSize: 11, color: D.textSub }}>{m.name}</span>
                    <span style={{ fontSize: 11, color: D.text, fontWeight: 600 }}>{m.pct}%</span>
                  </div>
                  <div style={{
                    height: 4, backgroundColor: D.surf3, borderRadius: 99, overflow: "hidden",
                  }}>
                    <div
                      className="pgd-method-bar"
                      style={{
                        height: "100%", borderRadius: 99,
                        backgroundColor: m.color,
                        width: methodsVisible ? `${m.pct}%` : "0%",
                        boxShadow: `0 0 8px ${m.color}80`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Success Rate Ring */}
          <div style={{
            backgroundColor: D.surf, border: `1px solid ${D.bdr}`,
            borderRadius: 8, padding: "20px 22px",
            display: "flex", flexDirection: "column",
          }}>
            <div style={{ fontSize: 10, color: D.textMut, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 16 }}>
              Transaction Health
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 24, flex: 1 }}>
              <SuccessRing rate={99} />
              <div style={{ flex: 1 }}>
                {[
                  { label:"Successful", val:"24,069", color:D.success },
                  { label:"Failed",     val:"312",    color:D.accent  },
                  { label:"Pending",    val:"141",    color:D.warn    },
                ].map(({ label, val, color }) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: color }} />
                      <span style={{ fontSize: 10, color: D.textSub }}>{label}</span>
                    </div>
                    <span style={{ fontSize: 11, color, fontWeight: 600 }}>{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Avg + Alerts */}
          <div style={{
            backgroundColor: D.surf, border: `1px solid ${D.bdr}`,
            borderRadius: 8, padding: "20px 22px",
          }}>
            <div style={{ fontSize: 10, color: D.textMut, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 16 }}>
              Avg Transaction Value
            </div>
            <div style={{ fontFamily: D.display, fontSize: 40, letterSpacing: 1, color: D.text, marginBottom: 4 }}>
              Rp {avgTxn.toLocaleString()}
            </div>
            <div style={{ fontSize: 10, color: D.textMut, marginBottom: 20 }}>per transaction · last 1h</div>

            <div style={{ borderTop: `1px solid ${D.bdr}`, paddingTop: 16 }}>
              <div style={{ fontSize: 10, color: D.textMut, letterSpacing: 1.2, textTransform: "uppercase", marginBottom: 10 }}>
                System Alerts
              </div>
              {[
                { msg:"High failure rate: AMEX channel", level:"warn" },
                { msg:"All systems operational", level:"ok" },
              ].map(({ msg, level }) => (
                <div key={msg} style={{
                  display: "flex", alignItems: "center", gap: 8, marginBottom: 7,
                  fontSize: 10, color: level === "warn" ? D.warn : D.success,
                }}>
                  <span>{level === "warn" ? "⚠" : "✓"}</span>
                  <span>{msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── FOOTER ────────────────────────────────────────────── */}
        <div style={{
          marginTop: 16, display: "flex", justifyContent: "space-between",
          fontSize: 9, color: D.textMut, letterSpacing: 0.5,
        }}>
          <span>DOKU Payment Gateway · Monitor v2.0</span>
          <span>Data refreshes every 5 seconds · UTC+7</span>
        </div>

      </div>
    </>
  );
}
