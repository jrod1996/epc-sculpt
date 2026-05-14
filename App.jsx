import { useState } from "react";

// ── THEME ──────────────────────────────────────────────────────────────────
const T = {
  bg:       "#f7f3f0",
  bg2:      "#ede7e1",
  bg3:      "#e5ddd6",
  sand:     "#5c1f2e",
  sandLight:"#7a2b3d",
  clay:     "#7a2b3d",
  clayDark: "#5c1f2e",
  sage:     "#9e4a5a",
  cream:    "#faf7f5",
  muted:    "#9e7a82",
  border:   "#d8ccc8",
  white:    "#3d1220",
};

// ── DATA ───────────────────────────────────────────────────────────────────
const CLASSES = [
  { id: "core-sculpt", name: "Core Sculpt", desc: "Deep core activation meets full-body toning. Slow burn, real results. This one hits different.", intensity: "Moderate–High", icon: "◈" },
];

const DAYS    = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const WD_DAYS = ["Sat","Sun"];

const AM_WD   = ["6:00 AM","7:00 AM","8:30 AM"];
const PM_WD   = ["12:00 PM","5:30 PM","7:00 PM"];
const AM_WE   = ["8:00 AM","9:00 AM","10:00 AM"];

function buildSchedule() {
  const s = {};
  DAYS.forEach(day => {
    const we = WD_DAYS.includes(day);
    s[day] = {
      AM: (we ? AM_WE : AM_WD).map((time, i) => ({
        time, classId: "core-sculpt", spots: 15,
        booked: Math.floor(Math.random() * 9),
      })),
      PM: we ? [] : PM_WD.map((time, i) => ({
        time, classId: "core-sculpt", spots: 15,
        booked: Math.floor(Math.random() * 9),
      })),
    };
  });
  return s;
}

const PRICING = [
  { id: "drop-in",   label: "Drop-In",           price: 22,  period: "",    per: "",             desc: "One class, any time. Book, pay, show up.",                             tag: null,       stripeUrl: "https://buy.stripe.com/eVqbJ193l9YwgDBdcEaZi00" },
  { id: "5pack",     label: "5-Class Pack",       price: 95,  period: "",    per: "$19 / class",  desc: "Try it out. No commitment.",                                           tag: null,       stripeUrl: "https://buy.stripe.com/5kQ3cv0wPc6E9b90pSaZi01" },
  { id: "10pack",    label: "10-Class Pack",       price: 170, period: "",    per: "$17 / class",  desc: "Most popular. Never expires.",                                         tag: "POPULAR",  stripeUrl: "https://buy.stripe.com/3cI7sLenF2w4875goQaZi02" },
  { id: "unlimited", label: "Monthly Unlimited",  price: 199, period: "/mo", per: "Unlimited classes", desc: "Every class, every week. All month long.", tag: null,            stripeUrl: "https://buy.stripe.com/14AdR9bbtfiQ4UTa0saZi03" },
  { id: "founding",  label: "Founding Member",    price: 115, period: "/mo", per: "Rate locked ∞ · Spots filling fast 🤝🏻", desc: "Limited founding member prices available. Get in at $115/month and it never goes up — ever.", tag: "FOUNDING", stripeUrl: "https://buy.stripe.com/5kQ7sLdjB3A8cnlegIaZi04" },
];

const SCHEDULE = buildSchedule();

// ── HELPERS ────────────────────────────────────────────────────────────────
const classById = id => CLASSES.find(c => c.id === id);
const left      = slot => slot.spots - slot.booked;

// ── NAV ────────────────────────────────────────────────────────────────────
function Nav({ active, setActive }) {
  const links = ["about","schedule","pricing","book","contact"];
  const [open, setOpen] = useState(false);
  return (
    <nav style={{
      position:"fixed", top:0, left:0, right:0, zIndex:100,
      background:"rgba(247,243,240,0.97)", backdropFilter:"blur(12px)",
      borderBottom:`1px solid ${T.border}`,
    }}>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:60 }}>
        <div style={{ cursor:"pointer" }} onClick={() => setActive("hero")}>
          <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
            <span style={{
              fontSize:24, fontWeight:900, color:"#7a2b3d", letterSpacing:-1,
              fontFamily:"Georgia, serif", textTransform:"uppercase",
              textShadow:"none",
            }}>EPC</span>
            <span style={{
              fontSize:20, color:T.white, fontFamily:"Georgia, serif",
              fontStyle:"italic", fontWeight:400, letterSpacing:1,
            }}>Sculpt</span>
          </div>
          <div style={{ fontSize:8, letterSpacing:4, color:T.muted, fontFamily:"sans-serif", fontWeight:700, marginTop:1 }}>ELITE PERFORMANCE CLUB</div>
        </div>
        {/* Desktop links */}
        <div style={{ display:"flex", gap:4 }} className="desktop-nav">
          {links.map(l => (
            <button key={l} onClick={() => setActive(l)} style={{
              background:"none", border:"none", cursor:"pointer",
              padding:"8px 14px", fontSize:11, fontFamily:"sans-serif",
              fontWeight:700, letterSpacing:2,
              color: active===l ? T.clay : T.muted,
              textTransform:"uppercase",
              borderBottom: active===l ? `2px solid ${T.clay}` : "2px solid transparent",
              transition:"color 0.2s",
            }}>{l}</button>
          ))}
        </div>
        {/* Mobile hamburger */}
        <button onClick={() => setOpen(!open)} style={{
          background:"none", border:"none", cursor:"pointer",
          color:T.sand, fontSize:22, display:"none",
        }} className="mobile-menu-btn">☰</button>
      </div>
      {open && (
        <div style={{ background:T.bg2, borderTop:`1px solid ${T.border}`, padding:"12px 0" }}>
          {links.map(l => (
            <button key={l} onClick={() => { setActive(l); setOpen(false); }} style={{
              display:"block", width:"100%", background:"none", border:"none",
              padding:"12px 28px", textAlign:"left", cursor:"pointer",
              fontSize:12, fontFamily:"sans-serif", fontWeight:700,
              letterSpacing:2, color: active===l ? T.clay : T.muted,
              textTransform:"uppercase",
            }}>{l}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ── HERO ───────────────────────────────────────────────────────────────────
function Hero({ setActive }) {
  return (
    <section style={{
      minHeight:"100vh", display:"flex", flexDirection:"column",
      justifyContent:"center", alignItems:"center", textAlign:"center",
      padding:"100px 20px 60px",
      background:`radial-gradient(ellipse at 50% 40%, #edddd8 0%, #f7f3f0 70%)`,
      position:"relative", overflow:"hidden",
    }}>
      {/* decorative rings */}
      {[260,400,560].map((s,i) => (
        <div key={i} style={{
          position:"absolute", top:"50%", left:"50%",
          width:s, height:s, borderRadius:"50%",
          border:`1px solid rgba(122,43,61,0.1)`,
          transform:"translate(-50%,-50%)",
          opacity: 0.4 - i*0.1,
        }} />
      ))}

      <div style={{ position:"relative", zIndex:1, maxWidth:720, textAlign:"center" }}>
        {/* Big EPC Logo Mark */}
        <div style={{ marginBottom:8, lineHeight:1 }}>
          <span style={{
            fontSize:"clamp(80px,18vw,160px)",
            fontWeight:900,
            fontFamily:"Georgia, serif",
            color:"#7a2b3d",
            letterSpacing:-4,
            textTransform:"uppercase",
            textShadow:"0 0 40px rgba(122,43,61,0.2), 0 0 80px rgba(122,43,61,0.08)",
            display:"block",
            lineHeight:0.9,
          }}>EPC</span>
          <span style={{
            fontSize:"clamp(28px,6vw,56px)",
            fontFamily:"Georgia, serif",
            fontStyle:"italic",
            fontWeight:400,
            color:T.clay,
            letterSpacing:4,
            display:"block",
            marginTop:4,
          }}>Sculpt</span>
        </div>

        <div style={{ fontSize:9, letterSpacing:6, color:T.muted, fontFamily:"sans-serif", fontWeight:700, margin:"20px 0 24px" }}>
          STUDIO LOCATED INSIDE EPC · SOUTH GATE
        </div>

        <p style={{
          margin:"0 auto", maxWidth:460, fontSize:15,
          color:T.muted, lineHeight:1.9, fontFamily:"sans-serif",
        }}>
          Mat Pilates for every body. 6 Core Sculpt classes daily, 7 days a week.
          Real results. Real community. Right downstairs.
        </p>

        <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap", marginTop:40 }}>
          <button onClick={() => setActive("book")} style={{
            background:T.clay, color:T.white, border:"none",
            padding:"16px 36px", fontSize:12, fontFamily:"sans-serif",
            fontWeight:700, letterSpacing:2, cursor:"pointer", borderRadius:4,
            transition:"background 0.2s",
          }}
          onMouseEnter={e=>e.currentTarget.style.background=T.clayDark}
          onMouseLeave={e=>e.currentTarget.style.background=T.clay}
          >
            BOOK A CLASS
          </button>
          <button onClick={() => setActive("pricing")} style={{
            background:"none", color:T.sand,
            border:`1px solid ${T.clay}`,
            padding:"16px 32px", fontSize:12, fontFamily:"sans-serif",
            fontWeight:700, letterSpacing:2, cursor:"pointer", borderRadius:4,
          }}>
            VIEW PRICING
          </button>
        </div>

        {/* stats row */}
        <div style={{
          display:"flex", gap:32, justifyContent:"center",
          flexWrap:"wrap", marginTop:64,
          paddingTop:40, borderTop:`1px solid ${T.border}`,
        }}>
          {[["6","Classes Daily"],["15","Spots Per Class"],["45","Minutes"],["7","Days a Week"]].map(([n,l]) => (
            <div key={l} style={{ textAlign:"center" }}>
              <div style={{ fontSize:36, color:T.white, fontFamily:"Georgia,serif" }}>{n}</div>
              <div style={{ fontSize:10, color:T.muted, fontFamily:"sans-serif", letterSpacing:2, marginTop:4 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── ABOUT ─────────────────────────────────────────────────────────────────
function About() {
  return (
    <section style={{ padding:"60px 20px", background:T.bg2 }}>
      <div style={{ maxWidth:600, margin:"0 auto" }}>

        {/* Label */}
        <div style={{ fontSize:10, letterSpacing:5, color:T.clay, fontFamily:"sans-serif", fontWeight:700, marginBottom:28, textAlign:"center" }}>
          ABOUT EPC SCULPT
        </div>

        {/* Headline */}
        <h2 style={{ margin:"0 0 28px", fontSize:"clamp(28px,6vw,40px)", fontWeight:400, color:T.white, lineHeight:1.2, textAlign:"center" }}>
          Built from the <em style={{ color:T.clay }}>ground up.</em>
        </h2>

        {/* Story blocks - single column, full width, flows naturally */}
        <div style={{ display:"flex", flexDirection:"column", gap:0 }}>

          {/* Story paragraphs */}
          <p style={{ fontSize:15, color:T.muted, lineHeight:1.9, fontFamily:"sans-serif", margin:"0 0 16px" }}>
            Just a kid from South Gate who found his purpose in fitness — and decided to bring it back to the community that raised him.
          </p>
          <p style={{ fontSize:15, color:T.muted, lineHeight:1.9, fontFamily:"sans-serif", margin:"0 0 16px" }}>
            Five years ago, I lost my mom to breast cancer. That loss changed everything. It fueled a drive to build a place where people feel seen, supported, and pushed to become the best version of themselves. That place is EPC.
          </p>
          <p style={{ fontSize:15, color:T.muted, lineHeight:1.9, fontFamily:"sans-serif", margin:"0 0 28px" }}>
            After 5 years of personal training and pouring everything into this gym, EPC Sculpt is the next chapter — mat Pilates built for real people who want real results. No fluff. Just work, community, and transformation.
          </p>

          {/* Pull quote */}
          <div style={{ padding:"18px 20px", borderLeft:"3px solid "+T.clay, background:T.bg3, borderRadius:"0 8px 8px 0", marginBottom:28 }}>
            <p style={{ margin:0, fontSize:15, color:T.white, fontFamily:"Georgia,serif", fontStyle:"italic", lineHeight:1.8 }}>
              "This is more than a gym. It is a place where people come to heal, grow, and become who they are meant to be."
            </p>
          </div>

          {/* Divider */}
          <div style={{ height:1, background:T.border, marginBottom:28 }} />

          {/* Class card */}
          <div style={{ background:T.bg3, border:"1px solid "+T.clay, borderRadius:10, padding:"22px 20px", marginBottom:16 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
              <span style={{ fontSize:22, color:T.clay }}>◈</span>
              <div>
                <div style={{ fontSize:16, fontWeight:700, color:T.white }}>Core Sculpt</div>
                <div style={{ fontSize:10, fontFamily:"sans-serif", letterSpacing:1.5, color:T.clay, fontWeight:700, marginTop:2 }}>MAT PILATES · 45 MIN</div>
              </div>
            </div>
            <p style={{ margin:"0 0 16px", fontSize:13, color:T.muted, fontFamily:"sans-serif", lineHeight:1.8 }}>
              Deep core activation meets full-body toning. Slow burn, real results. All levels welcome — beginners to advanced.
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
              {[["Capacity","15 people"],["Duration","45 minutes"],["Level","All levels"],["Days","Mon – Sun"]].map(([k,v])=>(
                <div key={k} style={{ background:T.bg2, borderRadius:6, padding:"10px 12px" }}>
                  <div style={{ fontSize:9, letterSpacing:2, color:T.clay, fontFamily:"sans-serif", fontWeight:700 }}>{k}</div>
                  <div style={{ fontSize:13, color:T.white, marginTop:4 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Community card */}
          <div style={{ background:T.bg3, border:"1px solid "+T.border, borderRadius:10, padding:"20px" }}>
            <div style={{ fontSize:10, letterSpacing:3, color:T.clay, fontFamily:"sans-serif", fontWeight:700, marginBottom:10 }}>THE EPC COMMUNITY</div>
            <p style={{ margin:0, fontSize:13, color:T.muted, fontFamily:"sans-serif", lineHeight:1.9 }}>
              300+ members strong and growing. South Gate's home for fitness, accountability, and real transformation. EPC Sculpt brings that same energy to the mat.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

// ── SCHEDULE ──────────────────────────────────────────────────────────────
function Schedule({ onBook }) {
  const [activeDay, setActiveDay] = useState("Mon");

  return (
    <section style={{ padding:"60px 20px", background:T.bg }}>
      <div style={{ maxWidth:960, margin:"0 auto" }}>
        <div style={{ fontSize:10, letterSpacing:5, color:T.clay, fontFamily:"sans-serif", fontWeight:700, marginBottom:8 }}>
          WEEKLY SCHEDULE
        </div>
        <h2 style={{ margin:"0 0 8px", fontSize:34, fontWeight:400, color:T.white }}>
          Find your <em style={{ color:T.sand }}>class.</em>
        </h2>
        <p style={{ margin:"0 0 36px", fontSize:13, color:T.muted, fontFamily:"sans-serif" }}>
          Mon–Fri: 3 AM + 3 PM sessions · Sat–Sun: 8, 9 & 10 AM only · Limited to 15 spots · Core Sculpt daily
        </p>

        {/* Day selector */}
        <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:32 }}>
          {DAYS.map(d => (
            <button key={d} onClick={() => setActiveDay(d)} style={{
              padding:"8px 16px", borderRadius:4,
              background: activeDay===d ? T.clay : "none",
              border:`1px solid ${activeDay===d ? T.clay : T.border}`,
              color: activeDay===d ? T.white : T.muted,
              fontSize:12, fontFamily:"sans-serif", fontWeight:700,
              letterSpacing:1, cursor:"pointer", transition:"all 0.15s",
            }}>{d}</button>
          ))}
        </div>

        {/* Slots */}
        {["AM","PM"].filter(p => SCHEDULE[activeDay][p].length > 0).map(period => (
          <div key={period} style={{ marginBottom:28 }}>
            <div style={{
              fontSize:9, letterSpacing:3, color:T.muted,
              fontFamily:"sans-serif", fontWeight:700, marginBottom:12,
            }}>
              {period === "AM" && WD_DAYS.includes(activeDay) ? "MORNING — WEEKEND" : period}
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:10 }}>
              {SCHEDULE[activeDay][period].map((slot, idx) => {
                const cls  = classById(slot.classId);
                const rem  = left(slot);
                const full = rem === 0;
                return (
                  <div key={idx} style={{
                    background: full ? T.bg2 : T.bg3,
                    border:`1px solid ${full ? T.border : "#3d3529"}`,
                    borderRadius:8, padding:"14px 16px",
                    cursor: full ? "not-allowed" : "pointer",
                    opacity: full ? 0.5 : 1,
                    transition:"border-color 0.15s, transform 0.15s",
                  }}
                  onClick={() => !full && onBook({ slot, cls, day:activeDay, period, idx })}
                  onMouseEnter={e => { if(!full){ e.currentTarget.style.borderColor=T.sand; e.currentTarget.style.transform="translateY(-2px)"; }}}
                  onMouseLeave={e => { e.currentTarget.style.borderColor=full?T.border:"#3d3529"; e.currentTarget.style.transform="none"; }}
                  >
                    <div style={{ fontSize:16, fontWeight:600, color:T.white, marginBottom:4 }}>{slot.time}</div>
                    <div style={{ fontSize:12, color:T.clay, fontFamily:"sans-serif" }}>{cls?.name}</div>
                    <div style={{
                      fontSize:10, fontFamily:"sans-serif", marginTop:8,
                      color: full ? T.muted : rem <= 3 ? "#b85050" : "#7a9a6a",
                      fontWeight:700, letterSpacing:1,
                    }}>
                      {full ? "CLASS FULL" : rem <= 3 ? `⚡ ${rem} SPOTS LEFT` : `${rem} spots available`}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── PRICING ───────────────────────────────────────────────────────────────
function Pricing({ onSelect }) {
  return (
    <section style={{ padding:"60px 20px", background:T.bg2 }}>
      <div style={{ maxWidth:720, margin:"0 auto" }}>
        <div style={{ fontSize:10, letterSpacing:5, color:T.clay, fontFamily:"sans-serif", fontWeight:700, marginBottom:8 }}>
          PRICING
        </div>
        <h2 style={{ margin:"0 0 8px", fontSize:34, fontWeight:400, color:T.white }}>
          Options for <em style={{ color:T.sand }}>every member.</em>
        </h2>
        <p style={{ margin:"0 0 40px", fontSize:13, color:T.muted, fontFamily:"sans-serif" }}>
          Start with a drop-in or lock in the Founding Member rate before it's gone.
        </p>

        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {PRICING.map(p => (
            <div key={p.id} onClick={() => window.open(p.stripeUrl, "_blank")} style={{
              background: p.tag==="FOUNDING" ? "#e8d8d8" : T.bg3,
              border:`1px solid ${p.tag==="FOUNDING" ? T.sand : p.tag==="POPULAR" ? T.clay : T.border}`,
              borderRadius:10, padding:"20px 24px",
              cursor:"pointer",
              display:"flex", justifyContent:"space-between", alignItems:"center",
              transition:"transform 0.15s, border-color 0.15s",
            }}
            onMouseEnter={e=>{ e.currentTarget.style.transform="translateY(-2px)"; e.currentTarget.style.borderColor=T.sand; }}
            onMouseLeave={e=>{ e.currentTarget.style.transform="none"; e.currentTarget.style.borderColor=p.tag==="FOUNDING"?T.sand:p.tag==="POPULAR"?T.clay:T.border; }}
            >
              <div>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:6 }}>
                  <span style={{ fontSize:16, color:T.white }}>{p.label}</span>
                  {p.tag && (
                    <span style={{
                      fontSize:9, fontFamily:"sans-serif", fontWeight:700, letterSpacing:1.5,
                      background: p.tag==="FOUNDING" ? T.clay : T.clay,
                      color: T.cream,
                      padding:"3px 8px", borderRadius:2,
                    }}>{p.tag==="FOUNDING" ? "🔒 RATE LOCKED" : p.tag}</span>
                  )}
                </div>
                <div style={{ fontSize:12, color:T.muted, fontFamily:"sans-serif", marginBottom:4 }}>{p.desc}</div>
                {p.per && <div style={{ fontSize:11, color:T.sage, fontFamily:"sans-serif", fontWeight:600 }}>{p.per}</div>}
              </div>
              <div style={{ textAlign:"right", flexShrink:0, marginLeft:20 }}>
                <div style={{ fontSize:28, color:T.white, fontFamily:"Georgia,serif" }}>${p.price}</div>
                {p.period && <div style={{ fontSize:11, color:T.muted, fontFamily:"sans-serif" }}>{p.period}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── BOOK ──────────────────────────────────────────────────────────────────
function Book({ preSlot, prePlan, setActive }) {
  const [step,    setStep]    = useState(preSlot ? "info" : "pick");
  const [slot,    setSlot]    = useState(preSlot  || null);
  const [plan,    setPlan]    = useState(prePlan  || null);
  const [form,    setForm]    = useState({ name:"", email:"", phone:"" });
  const [day,     setDay]     = useState("Mon");
  const [err,     setErr]     = useState("");

  const proceed = () => {
    if (!form.name || !form.email) { setErr("Please fill in your name and email."); return; }
    setErr(""); setStep("pay");
  };

  const pay = () => setStep("done");

  if (step === "pick") return (
    <section style={{ padding:"60px 20px", background:T.bg, minHeight:"60vh" }}>
      <div style={{ maxWidth:720, margin:"0 auto" }}>
        <div style={{ fontSize:10, letterSpacing:5, color:T.clay, fontFamily:"sans-serif", fontWeight:700, marginBottom:8 }}>BOOK A CLASS</div>
        <h2 style={{ margin:"0 0 28px", fontSize:34, fontWeight:400, color:T.white }}>Pick your <em style={{ color:T.sand }}>session.</em></h2>

        <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:24 }}>
          {DAYS.map(d => (
            <button key={d} onClick={() => setDay(d)} style={{
              padding:"7px 14px", borderRadius:4,
              background:day===d?T.clay:"none",
              border:`1px solid ${day===d?T.clay:T.border}`,
              color:day===d?T.white:T.muted,
              fontSize:11, fontFamily:"sans-serif", fontWeight:700, letterSpacing:1, cursor:"pointer",
            }}>{d}</button>
          ))}
        </div>

        {["AM","PM"].filter(p=>SCHEDULE[day][p].length>0).map(period=>(
          <div key={period} style={{ marginBottom:20 }}>
            <div style={{ fontSize:9, letterSpacing:3, color:T.muted, fontFamily:"sans-serif", fontWeight:700, marginBottom:10 }}>{period}</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(190px,1fr))", gap:8 }}>
              {SCHEDULE[day][period].map((s,i) => {
                const cls=classById(s.classId); const rem=left(s); const full=rem===0;
                return (
                  <div key={i} onClick={()=>!full&&(setSlot({slot:s,cls,day,period,idx:i}),setStep("info"))} style={{
                    background:full?T.bg2:T.bg3, border:`1px solid ${full?T.border:"#3d3529"}`,
                    borderRadius:8, padding:"12px 14px", cursor:full?"not-allowed":"pointer", opacity:full?0.45:1,
                    transition:"border-color 0.15s",
                  }}
                  onMouseEnter={e=>{if(!full)e.currentTarget.style.borderColor=T.sand}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor=full?T.border:"#3d3529"}}
                  >
                    <div style={{ fontSize:15, fontWeight:600, color:T.white }}>{s.time}</div>
                    <div style={{ fontSize:11, color:T.clay, fontFamily:"sans-serif", marginTop:2 }}>{cls?.name}</div>
                    <div style={{ fontSize:10, fontFamily:"sans-serif", marginTop:6, color:full?T.muted:rem<=3?"#b85050":"#7a9a6a", fontWeight:700 }}>
                      {full?"FULL":rem<=3?`⚡ ${rem} left`:`${rem} spots`}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  if (step === "info") return (
    <section style={{ padding:"60px 20px", background:T.bg, minHeight:"60vh" }}>
      <div style={{ maxWidth:540, margin:"0 auto" }}>
        <button onClick={()=>setStep("pick")} style={{ background:"none", border:"none", color:T.muted, cursor:"pointer", fontFamily:"sans-serif", fontSize:12, marginBottom:28, padding:0 }}>← Back to schedule</button>

        <div style={{ background:T.bg3, border:`1px solid rgba(122,43,61,0.1)`, borderRadius:10, padding:"20px 22px", marginBottom:28 }}>
          <div style={{ fontSize:12, color:T.muted, fontFamily:"sans-serif", marginBottom:4 }}>YOU'RE BOOKING</div>
          <div style={{ fontSize:20, color:T.white }}>{slot?.cls?.name}</div>
          <div style={{ fontSize:13, color:T.clay, fontFamily:"sans-serif", marginTop:4 }}>{slot?.day} · {slot?.slot?.time} · {slot?.period}</div>
          <div style={{ fontSize:11, color:"#aaa", fontFamily:"sans-serif", marginTop:6 }}>{left(slot?.slot)} spots remaining</div>
        </div>

        {/* Plan selector */}
        <div style={{ marginBottom:24 }}>
          <div style={{ fontSize:10, letterSpacing:2, color:T.muted, fontFamily:"sans-serif", marginBottom:12 }}>SELECT PAYMENT OPTION</div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {PRICING.map(p => (
              <div key={p.id} onClick={()=>setPlan(p)} style={{
                background: plan?.id===p.id ? "#e4dccb" : T.bg2,
                border:`1px solid ${plan?.id===p.id?T.sand:T.border}`,
                borderRadius:8, padding:"12px 16px", cursor:"pointer",
                display:"flex", justifyContent:"space-between", alignItems:"center",
              }}>
                <div>
                  <div style={{ fontSize:13, color:T.white }}>{p.label}</div>
                  <div style={{ fontSize:11, color:T.muted, fontFamily:"sans-serif" }}>{p.desc}</div>
                </div>
                <div style={{ fontSize:18, color:T.white, fontFamily:"Georgia,serif", marginLeft:12 }}>${p.price}{p.period}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:10, letterSpacing:2, color:T.muted, fontFamily:"sans-serif", marginBottom:12 }}>YOUR INFO</div>
          {[{k:"name",l:"Full Name",t:"text",ph:"Your name"},{k:"email",l:"Email",t:"email",ph:"you@email.com"},{k:"phone",l:"Phone (optional)",t:"tel",ph:"555-000-0000"}].map(f=>(
            <div key={f.k} style={{ marginBottom:10 }}>
              <div style={{ fontSize:11, fontFamily:"sans-serif", color:T.muted, marginBottom:4 }}>{f.l}</div>
              <input type={f.t} placeholder={f.ph} value={form[f.k]} onChange={e=>setForm({...form,[f.k]:e.target.value})} style={{
                width:"100%", boxSizing:"border-box",
                background:T.bg2, border:`1px solid rgba(122,43,61,0.1)`, borderRadius:4,
                padding:"11px 14px", color:T.white, fontSize:14, fontFamily:"sans-serif", outline:"none",
              }} />
            </div>
          ))}
        </div>

        {err && <div style={{ fontSize:12, color:"#c97a4a", fontFamily:"sans-serif", marginBottom:12 }}>{err}</div>}

        <button onClick={proceed} style={{
          width:"100%", background:T.clay, color:T.white, border:"none",
          padding:"15px", fontSize:12, fontFamily:"sans-serif", fontWeight:700,
          letterSpacing:2, cursor:"pointer", borderRadius:4,
        }}>CONTINUE TO PAYMENT →</button>
      </div>
    </section>
  );

  if (step === "pay") return (
    <section style={{ padding:"60px 20px", background:T.bg, minHeight:"60vh" }}>
      <div style={{ maxWidth:540, margin:"0 auto" }}>
        <button onClick={()=>setStep("info")} style={{ background:"none", border:"none", color:T.muted, cursor:"pointer", fontFamily:"sans-serif", fontSize:12, marginBottom:28, padding:0 }}>← Back</button>

        <div style={{ background:T.bg3, border:`1px solid rgba(122,43,61,0.1)`, borderRadius:10, padding:"18px 22px", marginBottom:24 }}>
          {[["Class", slot?.cls?.name],["Time", `${slot?.day} · ${slot?.slot?.time}`],["Plan", plan?.label||"Drop-In"]].map(([k,v])=>(
            <div key={k} style={{ display:"flex", justifyContent:"space-between", marginBottom:8, fontFamily:"sans-serif", fontSize:13 }}>
              <span style={{ color:T.muted }}>{k}</span><span style={{ color:T.white }}>{v}</span>
            </div>
          ))}
          <div style={{ borderTop:`1px solid ${T.border}`, paddingTop:12, marginTop:4, display:"flex", justifyContent:"space-between" }}>
            <span style={{ fontSize:14, color:T.white, fontFamily:"sans-serif", fontWeight:700 }}>Total</span>
            <span style={{ fontSize:24, color:T.white, fontFamily:"Georgia,serif" }}>${plan?.price||22}{plan?.period||""}</span>
          </div>
        </div>

        <div style={{ marginBottom:20 }}>
          <div style={{ fontSize:10, letterSpacing:2, color:T.muted, fontFamily:"sans-serif", marginBottom:12 }}>CARD DETAILS</div>
          {[{l:"Card Number",ph:"4242 4242 4242 4242"},{l:"Expiry",ph:"MM / YY"},{l:"CVC",ph:"•••"}].map(f=>(
            <div key={f.l} style={{ marginBottom:10 }}>
              <div style={{ fontSize:11, fontFamily:"sans-serif", color:T.muted, marginBottom:4 }}>{f.l}</div>
              <input placeholder={f.ph} style={{
                width:"100%", boxSizing:"border-box",
                background:T.bg2, border:`1px solid rgba(122,43,61,0.1)`, borderRadius:4,
                padding:"11px 14px", color:T.white, fontSize:14, fontFamily:"sans-serif", outline:"none",
              }} />
            </div>
          ))}
        </div>

        <div style={{ fontSize:11, color:T.muted, fontFamily:"sans-serif", marginBottom:16 }}>🔒 Secure payment · Confirmation sent to {form.email}</div>

        <button onClick={pay} style={{
          width:"100%", background:T.clay, color:T.white, border:"none",
          padding:"16px", fontSize:13, fontFamily:"sans-serif", fontWeight:700,
          letterSpacing:2, cursor:"pointer", borderRadius:4,
        }}>CONFIRM & PAY ${plan?.price||22}</button>
      </div>
    </section>
  );

  if (step === "done") return (
    <section style={{ padding:"120px 24px", background:T.bg, textAlign:"center" }}>
      <div style={{ maxWidth:480, margin:"0 auto" }}>
        <div style={{ width:64, height:64, borderRadius:"50%", background:T.sage, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px", fontSize:28 }}>✓</div>
        <h2 style={{ fontSize:30, fontWeight:400, color:T.white, margin:"0 0 10px" }}>You're in.</h2>
        <p style={{ fontSize:14, color:T.muted, fontFamily:"sans-serif", lineHeight:1.8, margin:"0 0 6px" }}>
          {slot?.cls?.name} · {slot?.day} at {slot?.slot?.time}
        </p>
        <p style={{ fontSize:12, color:T.sand, fontFamily:"sans-serif", marginBottom:36 }}>Confirmation sent to {form.email}</p>
        <button onClick={()=>{setStep("pick");setSlot(null);setPlan(null);setForm({name:"",email:"",phone:""});}} style={{
          background:"none", color:T.sand, border:`1px solid ${T.sand}`,
          padding:"12px 28px", fontSize:11, fontFamily:"sans-serif", fontWeight:700,
          letterSpacing:2, cursor:"pointer", borderRadius:4,
        }}>BOOK ANOTHER CLASS</button>
      </div>
    </section>
  );
}

// ── CONTACT ───────────────────────────────────────────────────────────────
function Contact() {
  return (
    <section style={{ padding:"60px 20px", background:T.bg2 }}>
      <div style={{ maxWidth:720, margin:"0 auto" }}>
        <div style={{ fontSize:10, letterSpacing:5, color:T.clay, fontFamily:"sans-serif", fontWeight:700, marginBottom:8 }}>CONTACT & LOCATION</div>
        <h2 style={{ margin:"0 0 40px", fontSize:34, fontWeight:400, color:T.white }}>Come <em style={{ color:T.sand }}>find us.</em></h2>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(240px, 1fr))", gap:12 }}>
          {[
            { label:"Studio", value:"EPC Sculpt · Inside EPC\nElite Performance Club" },
            { label:"Hours", value:"Mon–Fri: 6 AM – 8 PM\nSat–Sun: 8 AM – 11 AM" },
            { label:"Instagram", value:"@eliteperformanceclub" },
            { label:"Email", value:"info@eliteperformanceclub.com" },
          ].map(item => (
            <div key={item.label} style={{
              background:T.bg3, border:`1px solid rgba(122,43,61,0.1)`,
              borderRadius:8, padding:"18px 20px",
            }}>
              <div style={{ fontSize:9, letterSpacing:3, color:T.clay, fontFamily:"sans-serif", fontWeight:700, marginBottom:8 }}>{item.label}</div>
              <div style={{ fontSize:13, color:T.white, fontFamily:"sans-serif", lineHeight:1.8, whiteSpace:"pre-line" }}>{item.value}</div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div style={{
          marginTop:28, background:"#e8d8d8",
          border:"1px solid "+T.clay, borderRadius:10,
          padding:"24px 20px", display:"flex",
          flexDirection:"column", gap:16,
        }}>
          <div>
            <div style={{ fontSize:16, color:T.white, marginBottom:4 }}>⚠️ Limited Founding Member spots available 🤝🏻</div>
            <div style={{ fontSize:12, color:T.muted, fontFamily:"sans-serif" }}>$99/month · Rate locked for life · Once they're gone, they're gone.</div>
          </div>
          <button style={{
            background:T.clay, color:T.white, border:"none",
            padding:"14px 28px", fontSize:11, fontFamily:"sans-serif",
            fontWeight:700, letterSpacing:2, cursor:"pointer", borderRadius:4,
            whiteSpace:"nowrap",
          }} onClick={() => window.open('https://buy.stripe.com/5kQ7sLdjB3A8cnlegIaZi04', '_blank')}>JOIN NOW →</button>
        </div>
      </div>
    </section>
  );
}

// ── FOOTER ────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{
      padding:"28px 24px", background:T.bg,
      borderTop:`1px solid ${T.border}`,
      textAlign:"center",
    }}>
      <div style={{ fontSize:9, letterSpacing:4, color:T.muted, fontFamily:"sans-serif" }}>
        © {new Date().getFullYear()} ELITE PERFORMANCE CLUB · EPC SCULPT · ALL RIGHTS RESERVED
      </div>
    </footer>
  );
}

// ── ROOT ──────────────────────────────────────────────────────────────────
export default function EPCSculptSite() {
  const [active,   setActive]   = useState("hero");
  const [preSlot,  setPreSlot]  = useState(null);
  const [prePlan,  setPrePlan]  = useState(null);

  const goBook = (slot=null) => { setPreSlot(slot); setActive("book"); };
  const goPrice = plan => { setPrePlan(plan); setActive("book"); };

  return (
    <div style={{ background:T.bg, minHeight:"100vh" }}>
      <style>{`
        * { box-sizing: border-box; }
        @media(max-width:640px){
          .desktop-nav{ display:none !important; }
          .mobile-menu-btn{ display:block !important; }
        }
      `}</style>

      <Nav active={active} setActive={setActive} />

      <div style={{ paddingTop:60 }}>
        {active === "hero"     && <Hero     setActive={setActive} />}
        {active === "about"    && <About />}
        {active === "schedule" && <Schedule onBook={goBook} />}
        {active === "pricing"  && <Pricing  onSelect={goPrice} />}
        {active === "book"     && <Book     preSlot={preSlot} prePlan={prePlan} setActive={setActive} />}
        {active === "contact"  && <Contact />}
      </div>

      <Footer />
    </div>
  );
}
