import { useState, useRef, useEffect } from "react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────
const C = {
  bg:          "#0d1117",
  surface:     "#161b22",
  surfaceUp:   "#21262d",
  border:      "rgba(255,255,255,0.08)",
  borderUp:    "rgba(255,255,255,0.14)",
  primary:     "#3fb950",
  primaryGlow: "rgba(63,185,80,0.15)",
  gold:        "#e3b341",
  blue:        "#58a6ff",
  red:         "#f85149",
  orange:      "#d29922",
  text:        "#f0f6fc",
  textSub:     "#8b949e",
  textDim:     "#484f58",
  onPrimary:   "#0d1117",
};

// ─── TINY HELPERS ────────────────────────────────────────────────────────────
const px = (n) => `${n}px`;
const row = (extra={}) => ({ display:"flex", alignItems:"center", ...extra });
const col = (extra={}) => ({ display:"flex", flexDirection:"column", ...extra });
const center = (extra={}) => ({ display:"flex", alignItems:"center", justifyContent:"center", ...extra });

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────
function Mi({ name, size=22, color, fill=false, style={} }) {
  return (
    <span className="material-symbols-outlined" style={{
      fontSize:px(size), color:color||C.textSub, lineHeight:1,
      fontVariationSettings: fill
        ? `'FILL' 1,'wght' 500,'GRAD' 0,'opsz' 24`
        : `'FILL' 0,'wght' 400,'GRAD' 0,'opsz' 24`,
      flexShrink:0, display:"inline-flex", alignItems:"center", ...style
    }}>{name}</span>
  );
}

function Label({ children, color=C.textSub, mb=8 }) {
  return (
    <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10,
      fontWeight:700, letterSpacing:"0.1em", color, marginBottom:mb }}>
      {children}
    </div>
  );
}

function Chip({ children, color=C.primary }) {
  return (
    <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9,
      fontWeight:700, letterSpacing:"0.08em", padding:"3px 10px",
      borderRadius:99, color, background:`${color}18`,
      border:`1px solid ${color}30`, display:"inline-flex", alignItems:"center",
    }}>{children}</span>
  );
}

function Divider({ label }) {
  return (
    <div style={row({ gap:12, margin:"20px 0" })}>
      <div style={{ flex:1, height:1, background:C.border }} />
      {label && <span style={{ fontSize:12, color:C.textDim }}>{label}</span>}
      <div style={{ flex:1, height:1, background:C.border }} />
    </div>
  );
}

function Btn({ children, onClick, variant="primary", disabled=false, small=false, style={} }) {
  const vs = {
    primary:  { background:disabled?"rgba(255,255,255,0.06)":C.primary, color:disabled?C.textDim:C.onPrimary, border:"none" },
    ghost:    { background:"transparent", color:C.primary, border:`1px solid ${C.primary}40` },
    outline:  { background:"transparent", color:C.text, border:`1px solid ${C.borderUp}` },
    danger:   { background:"transparent", color:C.red, border:`1px solid ${C.red}30` },
  };
  return (
    <button disabled={disabled} onClick={onClick} style={{
      ...vs[variant], fontFamily:"Montserrat,sans-serif", fontWeight:700,
      fontSize:small?13:15, padding:small?"10px 18px":"14px 24px",
      borderRadius:10, cursor:disabled?"not-allowed":"pointer", width:"100%",
      transition:"all 0.18s", opacity:disabled?0.5:1, ...style
    }}>{children}</button>
  );
}

function Field({ label, type="text", placeholder, value, onChange, icon, hint }) {
  const [focus, setFocus] = useState(false);
  return (
    <div style={{ marginBottom:16 }}>
      {label && <Label mb={6}>{label}</Label>}
      <div style={{ position:"relative" }}>
        {icon && <Mi name={icon} size={16} color={focus?C.primary:C.textDim}
          style={{ position:"absolute", left:13, top:"50%", transform:"translateY(-50%)" }} />}
        <input type={type} placeholder={placeholder} value={value}
          onChange={e=>onChange(e.target.value)}
          onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)}
          style={{
            width:"100%", background:C.surfaceUp,
            border:`1px solid ${focus?C.primary+"60":C.border}`,
            borderRadius:10, padding:icon?"13px 14px 13px 40px":"13px 16px",
            color:C.text, fontSize:15, fontFamily:"Inter,sans-serif",
            outline:"none", boxSizing:"border-box", transition:"border-color 0.2s",
          }} />
      </div>
      {hint && <div style={{ fontSize:12, color:C.textDim, marginTop:5 }}>{hint}</div>}
    </div>
  );
}

function Card({ children, onClick, style={}, accent, glow=false }) {
  return (
    <div onClick={onClick} style={{
      background:C.surface, borderRadius:14, padding:18,
      border:`1px solid ${accent?accent+"40":C.border}`,
      boxShadow:glow?`0 0 24px ${accent||C.primary}15`:"none",
      cursor:onClick?"pointer":"default", transition:"all 0.18s",
      borderLeft:accent?`3px solid ${accent}`:undefined, ...style
    }}>{children}</div>
  );
}

function Toggle({ on, onChange }) {
  return (
    <div onClick={()=>onChange(!on)} style={{
      width:44, height:24, borderRadius:99, flexShrink:0,
      background:on?C.primary:"rgba(255,255,255,0.1)",
      position:"relative", cursor:"pointer", transition:"background 0.2s",
    }}>
      <div style={{
        width:18, height:18, borderRadius:"50%", background:"#fff",
        position:"absolute", top:3, left:on?23:3, transition:"left 0.2s",
      }} />
    </div>
  );
}

function TopBar({ title="ProEdge", onBack, right }) {
  return (
    <div style={{
      ...row({ justifyContent:"space-between", padding:"14px 20px" }),
      background:C.bg, borderBottom:`1px solid ${C.border}`,
      position:"sticky", top:0, zIndex:40,
    }}>
      <div style={row({ gap:10 })}>
        {onBack && (
          <button onClick={onBack} style={{ background:"none", border:"none",
            cursor:"pointer", display:"flex", alignItems:"center", padding:0 }}>
            <Mi name="arrow_back" color={C.textSub} />
          </button>
        )}
        <span style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700,
          fontSize:18, color:C.primary }}>{title}</span>
      </div>
      {right || <div style={{ width:22 }} />}
    </div>
  );
}

function ProgressDots({ step, total }) {
  return (
    <div style={{ display:"flex", gap:6, marginBottom:24 }}>
      {Array.from({length:total}).map((_,i) => (
        <div key={i} style={{
          flex:1, height:3, borderRadius:99,
          background:i<step?C.primary:C.border, transition:"background 0.3s"
        }} />
      ))}
    </div>
  );
}

function OptionRow({ icon, label, desc, selected, onClick, color=C.primary }) {
  return (
    <div onClick={onClick} style={{
      ...row({ gap:14, padding:16, borderRadius:12, cursor:"pointer",
        marginBottom:10, transition:"all 0.18s",
        background:selected?`${color}08`:C.surface,
        border:`1px solid ${selected?color+"50":C.border}`,
      })
    }}>
      <div style={center({ width:44, height:44, borderRadius:10, flexShrink:0,
        background:selected?`${color}18`:C.surfaceUp })}>
        <Mi name={icon} size={22} color={selected?color:C.textSub} fill={selected} />
      </div>
      <div style={{ flex:1 }}>
        <div style={{ fontWeight:700, fontSize:15, color:C.text, marginBottom:desc?3:0 }}>{label}</div>
        {desc && <div style={{ fontSize:13, color:C.textSub }}>{desc}</div>}
      </div>
      <Mi name={selected?"radio_button_checked":"radio_button_unchecked"}
        size={20} color={selected?color:C.textDim} fill={selected} />
    </div>
  );
}

function Nav({ cur, go }) {
  const items = [
    { icon:"home",        label:"HOME",     screens:[7],       dest:7  },
    { icon:"upload_file", label:"UPLOAD",   screens:[8,9],     dest:8  },
    { icon:"analytics",   label:"ANALYSIS", screens:[10,11],   dest:10 },
    { icon:"movie_filter",label:"GAMEIQ",   screens:[12],      dest:12 },
    { icon:"person",      label:"PROFILE",  screens:[13,14],   dest:13 },
  ];
  return (
    <nav style={{
      position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)",
      width:"100%", maxWidth:480, height:60,
      background:C.bg, borderTop:`1px solid ${C.border}`,
      display:"flex", zIndex:50,
    }}>
      {items.map(({icon,label,screens,dest}) => {
        const active = screens.includes(cur);
        return (
          <button key={label} onClick={()=>go(dest)} style={{
            flex:1, ...col({ alignItems:"center", justifyContent:"center",
            gap:3, background:"none", border:"none", cursor:"pointer", padding:"4px 0" }),
          }}>
            <Mi name={icon} size={22} color={active?C.primary:C.textSub} fill={active} />
            <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:8,
              fontWeight:700, letterSpacing:"0.08em", color:active?C.primary:C.textSub }}>
              {label}
            </span>
            {active && <div style={{ width:4, height:4, borderRadius:"50%", background:C.primary }} />}
          </button>
        );
      })}
    </nav>
  );
}

// ─── ANALYSIS GENERATOR ──────────────────────────────────────────────────────
function genAnalysis(role, plan, fileName) {
  const isBatter = role !== "bowler";
  const allFindings = isBatter ? [
    { type:"error", icon:"warning",
      title:"Head falling away at contact",
      detail:"Detected in 8 of 12 off-drive attempts. Your head is drifting toward point as you make contact — this reduces timing consistency and cuts power transfer by ~20%. Keep your nose pointing at the ball through impact." },
    { type:"ok", icon:"check_circle",
      title:"Strong pull-shot mechanics",
      detail:"Excellent hip rotation and weight transfer on pull shots. Sweet-spot contact achieved in 9 of 10 attempts. This is a clear strength — your trigger movement is especially clean." },
    { type:"error", icon:"warning",
      title:"Back-foot placement against spin",
      detail:"Foot plants before you've read the delivery length in 6 of 8 spin deliveries. This removes the back-foot option entirely and forces front-foot improvisation on shorter balls." },
    { type:"ok", icon:"check_circle",
      title:"Complete follow-through on drives",
      detail:"Follow-through is high and full in 10 of 12 drives, showing good bat-speed maintenance through the hitting zone. Elbow position is solid." },
    { type:"error", icon:"warning",
      title:"Wrist roll timing on off-side",
      detail:"Wrists are rolling 15–20ms too early on 5 off-side shots, causing the ball to go straighter than intended. This is closing down the cover boundary region." },
  ] : [
    { type:"error", icon:"warning",
      title:"Release point inconsistency",
      detail:"Your release point varies by ~18cm across deliveries. This is the primary cause of line variation. Taller release points are correlating with full-tosses (3 detected)." },
    { type:"ok", icon:"check_circle",
      title:"Excellent seam position",
      detail:"Seam is upright in 84% of deliveries — well above the 70% threshold for consistent seam movement. Keep this as a non-negotiable in your pre-bowl routine." },
    { type:"error", icon:"warning",
      title:"Front-foot overstepping crease",
      detail:"Landing 9–12cm outside crease on 6 deliveries. This opens your body angle and neutralises natural in-swing. Also a no-ball risk at a higher level." },
    { type:"ok", icon:"check_circle",
      title:"Load and coil mechanics",
      detail:"Hip-shoulder separation at delivery stride is excellent. This mechanical advantage is generating above-average pace for your run-up length." },
    { type:"error", icon:"warning",
      title:"Follow-through cut off early",
      detail:"You are stopping your arm at around 70% of a full follow-through. This is increasing shoulder strain risk and reducing control on slower variations." },
  ];

  const allRecs = isBatter ? [
    { icon:"self_improvement", text:"Head discipline: Tape a sticker at eye level on a net post. Practice shadow batting keeping your eyes level with that marker through every shot." },
    { icon:"directions_run",  text:"Spin footwork: Mark the crease with tape. Practice reading spin off the pitch before committing your foot — hold the decision an extra half-beat." },
    { icon:"videocam",        text:"Film yourself from side-on at knee height to see head movement and wrist roll in slow-motion. Review after every net session." },
  ] : [
    { icon:"gps_fixed",  text:"Release point: Use a tennis ball tied to a string at your natural release height. Bowl through it 20 times per session — it trains muscle memory for height." },
    { icon:"videocam",   text:"Film your run-up from directly behind the stumps. Mark crease position with chalk and review front-foot landing after every spell." },
    { icon:"fitness_center", text:"Follow-through extension: Bowl at 70% pace focusing only on completing the full arm circle. Speed is secondary until this is automatic." },
  ];

  const errorCount = allFindings.filter(f=>f.type==="error").length;
  const score = Math.max(52, 92 - errorCount * 9 + Math.floor(Math.random()*7));
  const findings = plan==="striker" ? allFindings : allFindings.slice(0,2);
  const recs = plan==="striker" ? allRecs : allRecs.slice(0,1);

  return { id:Date.now(), fileName:fileName||"video.mp4", score, findings, recs, role, plan,
    date: new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}) };
}

// ─── SCREEN 0: WELCOME ───────────────────────────────────────────────────────
function S_Welcome({ go }) {
  return (
    <div style={{ minHeight:"100vh", background:C.bg, ...col({ padding:"0" }) }}>
      <div style={{ flex:1, ...col({ justifyContent:"center", padding:"48px 28px 32px" }) }}>
        <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:13, fontWeight:700,
          color:C.primary, letterSpacing:"0.15em", marginBottom:20 }}>
          PROEDGE CRICKET AI
        </div>
        <h1 style={{ fontFamily:"Montserrat,sans-serif", fontSize:42, fontWeight:800,
          color:C.text, lineHeight:1.05, marginBottom:20 }}>
          Know exactly<br/>what to fix<br/><span style={{ color:C.primary }}>in your game.</span>
        </h1>
        <p style={{ color:C.textSub, fontSize:16, lineHeight:1.65, maxWidth:300, marginBottom:36 }}>
          Upload a batting or bowling video. Get AI coaching feedback in seconds.
        </p>
        <div style={{ ...col({ gap:12, marginBottom:40 }) }}>
          {[
            ["upload_file",    "Upload any cricket video"],
            ["analytics",      "AI analyses your technique"],
            ["tips_and_updates","Personalised recommendations"],
          ].map(([icon,text]) => (
            <div key={text} style={row({ gap:12 })}>
              <div style={center({ width:36, height:36, borderRadius:10,
                background:C.primaryGlow, flexShrink:0 })}>
                <Mi name={icon} size={18} color={C.primary} fill />
              </div>
              <span style={{ fontSize:15, color:C.text }}>{text}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding:"0 28px 48px", ...col({ gap:12 }) }}>
        <Btn onClick={()=>go(2)}>Create Free Account</Btn>
        <Btn onClick={()=>go(1)} variant="outline">I already have an account</Btn>
        <p style={{ textAlign:"center", color:C.textDim, fontSize:12, margin:0 }}>
          No credit card needed · Free to start
        </p>
      </div>
    </div>
  );
}

// ─── SCREEN 1: SIGN IN ───────────────────────────────────────────────────────
function S_SignIn({ go, setUser }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  function submit() {
    if (!email||!pw) { setErr("Please fill in both fields."); return; }
    const parts = email.split("@")[0].split(".");
    const firstName = parts[0]?parts[0][0].toUpperCase()+parts[0].slice(1):"Player";
    const lastName  = parts[1]?parts[1][0].toUpperCase()+parts[1].slice(1):"";
    setUser(u=>({ ...u, firstName, lastName, email, plan:"standard" }));
    go(7);
  }

  return (
    <div style={{ minHeight:"100vh", background:C.bg }}>
      <TopBar title="ProEdge" onBack={()=>go(0)} />
      <div style={{ padding:"32px 24px" }}>
        <h1 style={{ fontFamily:"Montserrat,sans-serif", fontSize:26, fontWeight:800, marginBottom:6 }}>Welcome back.</h1>
        <p style={{ color:C.textSub, fontSize:14, marginBottom:28 }}>Sign in to your ProEdge account.</p>
        <Field label="EMAIL" type="email" placeholder="your@email.com" value={email} onChange={setEmail} icon="mail" />
        <Field label="PASSWORD" type="password" placeholder="••••••••" value={pw} onChange={setPw} icon="lock" />
        {err && <div style={{ background:`${C.red}12`, border:`1px solid ${C.red}30`,
          borderRadius:8, padding:"10px 14px", fontSize:13, color:C.red, marginBottom:12 }}>{err}</div>}
        <div style={{ textAlign:"right", marginBottom:20 }}>
          <button style={{ background:"none", border:"none", cursor:"pointer",
            color:C.primary, fontSize:13, fontWeight:600 }}>Forgot password?</button>
        </div>
        <Btn onClick={submit}>Sign In →</Btn>
        <Divider label="or" />
        <p style={{ textAlign:"center", color:C.textSub, fontSize:14 }}>
          New to ProEdge?{" "}
          <button onClick={()=>go(2)} style={{ background:"none", border:"none",
            cursor:"pointer", color:C.primary, fontWeight:700, fontSize:14 }}>Create account</button>
        </p>
      </div>
    </div>
  );
}

// ─── SCREEN 2: CREATE ACCOUNT ────────────────────────────────────────────────
function S_CreateAccount({ go, setUser }) {
  const [firstName, setFirstName] = useState("");
  const [lastName,  setLastName]  = useState("");
  const [email,     setEmail]     = useState("");
  const [pw,        setPw]        = useState("");
  const [err,       setErr]       = useState("");

  const strength = pw.length===0?0:pw.length<6?1:pw.length<10?2:3;
  const strColor = ["",C.red,C.gold,C.primary][strength];
  const strLabel = ["","Too short","Fair","Strong"][strength];

  function submit() {
    if (!firstName.trim())  { setErr("First name is required."); return; }
    if (!email.trim())      { setErr("Email address is required."); return; }
    if (pw.length<6)        { setErr("Password must be at least 6 characters."); return; }
    setUser(u=>({ ...u,
      firstName:firstName.trim(),
      lastName:lastName.trim(),
      email:email.trim(),
    }));
    go(3);
  }

  return (
    <div style={{ minHeight:"100vh", background:C.bg }}>
      <TopBar title="ProEdge" onBack={()=>go(0)} />
      <div style={{ padding:"24px 24px" }}>
        <ProgressDots step={1} total={4} />
        <Label color={C.primary} mb={4}>STEP 1 OF 4 · YOUR DETAILS</Label>
        <h1 style={{ fontFamily:"Montserrat,sans-serif", fontSize:24, fontWeight:800, marginBottom:4 }}>
          Create your account.
        </h1>
        <p style={{ color:C.textSub, fontSize:14, marginBottom:24 }}>Free to start — no card needed.</p>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
          <Field label="FIRST NAME *" placeholder="Daksh" value={firstName} onChange={setFirstName} />
          <Field label="LAST NAME"    placeholder="Sujith" value={lastName} onChange={setLastName} />
        </div>
        <Field label="EMAIL *" type="email" placeholder="your@email.com" value={email} onChange={setEmail} icon="mail" />
        <div style={{ marginBottom:8 }}>
          <Field label="PASSWORD *" type="password" placeholder="Min 6 characters" value={pw} onChange={setPw} icon="lock" />
          {pw.length>0 && (
            <div style={{ marginTop:-10, marginBottom:12 }}>
              <div style={{ display:"flex", gap:4, marginBottom:4 }}>
                {[1,2,3].map(i=>(
                  <div key={i} style={{ flex:1, height:3, borderRadius:99,
                    background:strength>=i?strColor:C.border, transition:"background 0.3s" }} />
                ))}
              </div>
              <span style={{ fontSize:12, color:strColor }}>{strLabel}</span>
            </div>
          )}
        </div>
        {err && <div style={{ background:`${C.red}12`, border:`1px solid ${C.red}30`,
          borderRadius:8, padding:"10px 14px", fontSize:13, color:C.red, marginBottom:14 }}>{err}</div>}
        <Btn onClick={submit}>Continue →</Btn>
        <p style={{ textAlign:"center", color:C.textSub, fontSize:13, marginTop:16 }}>
          Already have an account?{" "}
          <button onClick={()=>go(1)} style={{ background:"none", border:"none",
            cursor:"pointer", color:C.primary, fontWeight:600 }}>Sign in</button>
        </p>
      </div>
    </div>
  );
}

// ─── SCREEN 3: ONBOARDING — ROLE ─────────────────────────────────────────────
function S_Role({ go, user, setUser }) {
  const [role, setRole] = useState(user.role||"batter");
  const roles = [
    { v:"batter",     icon:"sports_cricket",  label:"Batter",        desc:"I mainly bat and want to improve technique" },
    { v:"bowler",     icon:"sports_baseball",  label:"Bowler",        desc:"I mainly bowl and want to sharpen my skills" },
    { v:"allrounder", icon:"stars",            label:"All-Rounder",   desc:"I bat and bowl — want to improve both" },
    { v:"keeper",     icon:"sports_mma",       label:"Wicket-Keeper", desc:"I keep and want to improve my glove work" },
  ];
  function next() { setUser(u=>({...u,role})); go(4); }

  return (
    <div style={{ minHeight:"100vh", background:C.bg }}>
      <TopBar title="ProEdge" />
      <div style={{ padding:"24px 20px" }}>
        <ProgressDots step={2} total={4} />
        <Label color={C.primary} mb={4}>STEP 2 OF 4 · YOUR ROLE</Label>
        <h1 style={{ fontFamily:"Montserrat,sans-serif", fontSize:24, fontWeight:800, marginBottom:4 }}>
          Hi {user.firstName}! What's your role?
        </h1>
        <p style={{ color:C.textSub, fontSize:14, marginBottom:24 }}>
          We tailor every analysis to what matters most for you.
        </p>
        {roles.map(r=>(
          <OptionRow key={r.v} icon={r.icon} label={r.label} desc={r.desc}
            selected={role===r.v} onClick={()=>setRole(r.v)} />
        ))}
        <Btn onClick={next} style={{ marginTop:8 }}>Continue →</Btn>
      </div>
    </div>
  );
}

// ─── SCREEN 4: ONBOARDING — PLAN (STANDARD vs STRIKER) ───────────────────────
function S_Plan({ go, user, setUser }) {
  const [plan, setPlan] = useState(user.plan||"standard");

  const plans = [
    {
      id:"standard", name:"Standard", badge:"FREE", badgeColor:C.blue,
      price:"Free forever", icon:"sports_cricket",
      desc:"Essential analysis to get you started.",
      have:["5 video analyses / month","Top 2 findings per video","1 recommendation per session","Basic technique score"],
      locked:["Full biomechanical breakdown (5+ findings)","All recommendations","GameIQ match analysis","Score trend tracking"],
    },
    {
      id:"striker", name:"Striker", badge:"PRO", badgeColor:C.primary,
      price:"₹499 / month", icon:"electric_bolt",
      desc:"Full AI coaching. No limits.",
      have:["Unlimited video analyses","Full breakdown — all findings","All recommendations","GameIQ match analysis","Score trend tracking","Priority AI processing"],
      locked:[],
    },
  ];

  function next() { setUser(u=>({...u,plan})); go(5); }

  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingBottom:20 }}>
      <TopBar title="ProEdge" onBack={()=>go(3)} />
      <div style={{ padding:"24px 20px" }}>
        <ProgressDots step={3} total={4} />
        <Label color={C.primary} mb={4}>STEP 3 OF 4 · YOUR PLAN</Label>
        <h1 style={{ fontFamily:"Montserrat,sans-serif", fontSize:24, fontWeight:800, marginBottom:4 }}>
          Choose your plan.
        </h1>
        <p style={{ color:C.textSub, fontSize:14, marginBottom:24 }}>
          You can change this any time from your profile.
        </p>

        {plans.map(p=>(
          <div key={p.id} onClick={()=>setPlan(p.id)} style={{
            background:plan===p.id?`${p.badgeColor}08`:C.surface,
            border:`2px solid ${plan===p.id?p.badgeColor+"60":C.border}`,
            borderRadius:16, padding:20, cursor:"pointer",
            transition:"all 0.2s", marginBottom:14, position:"relative",
          }}>
            {p.id==="striker" && (
              <div style={{ position:"absolute", top:-11, right:18,
                background:C.primary, color:C.onPrimary,
                fontFamily:"'JetBrains Mono',monospace", fontSize:9,
                fontWeight:700, padding:"3px 12px", borderRadius:99,
                letterSpacing:"0.08em" }}>RECOMMENDED</div>
            )}
            {/* Plan header */}
            <div style={row({ justifyContent:"space-between", marginBottom:12 })}>
              <div style={row({ gap:12 })}>
                <div style={center({ width:44, height:44, borderRadius:10,
                  background:`${p.badgeColor}15` })}>
                  <Mi name={p.icon} size={22} color={p.badgeColor} fill />
                </div>
                <div>
                  <div style={row({ gap:8, marginBottom:4 })}>
                    <span style={{ fontFamily:"Montserrat,sans-serif", fontWeight:800,
                      fontSize:18, color:C.text }}>{p.name}</span>
                    <Chip color={p.badgeColor}>{p.badge}</Chip>
                  </div>
                  <div style={{ fontSize:13, color:C.textSub }}>{p.desc}</div>
                </div>
              </div>
              <Mi name={plan===p.id?"radio_button_checked":"radio_button_unchecked"}
                size={22} color={plan===p.id?p.badgeColor:C.textDim}
                fill={plan===p.id} />
            </div>

            {/* Price */}
            <div style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700,
              fontSize:15, color:p.badgeColor, marginBottom:14 }}>{p.price}</div>

            {/* Features */}
            <div style={col({ gap:8 })}>
              {p.have.map(f=>(
                <div key={f} style={row({ gap:8 })}>
                  <Mi name="check_circle" size={15} color={p.badgeColor} fill />
                  <span style={{ fontSize:13, color:C.text }}>{f}</span>
                </div>
              ))}
              {p.locked.map(f=>(
                <div key={f} style={row({ gap:8 })}>
                  <Mi name="cancel" size={15} color={C.textDim} />
                  <span style={{ fontSize:13, color:C.textDim }}>{f}</span>
                </div>
              ))}
            </div>
          </div>
        ))}

        <Btn onClick={next}>
          {plan==="striker"?"Continue with Striker →":"Continue with Standard →"}
        </Btn>
        {plan==="standard" && (
          <p style={{ textAlign:"center", fontSize:12, color:C.textDim, marginTop:10 }}>
            You can upgrade to Striker any time
          </p>
        )}
      </div>
    </div>
  );
}

// ─── SCREEN 5: ONBOARDING — LEVEL ────────────────────────────────────────────
function S_Level({ go, user, setUser }) {
  const [level, setLevel] = useState(user.level||"club");
  const levels = [
    { v:"casual",      icon:"grass",          label:"Casual",            desc:"Gully / park cricket for fun" },
    { v:"club",        icon:"groups",          label:"Club / School",     desc:"Regular training, league matches" },
    { v:"competitive", icon:"emoji_events",    label:"District / State",  desc:"Organised tournaments, performance setup" },
    { v:"pro",         icon:"military_tech",   label:"Professional",      desc:"High-performance or professional cricket" },
  ];
  function next() { setUser(u=>({...u,level})); go(6); }

  return (
    <div style={{ minHeight:"100vh", background:C.bg }}>
      <TopBar title="ProEdge" onBack={()=>go(4)} />
      <div style={{ padding:"24px 20px" }}>
        <ProgressDots step={4} total={4} />
        <Label color={C.primary} mb={4}>STEP 4 OF 4 · YOUR LEVEL</Label>
        <h1 style={{ fontFamily:"Montserrat,sans-serif", fontSize:24, fontWeight:800, marginBottom:4 }}>
          What level do you play at?
        </h1>
        <p style={{ color:C.textSub, fontSize:14, marginBottom:24 }}>
          This helps us benchmark your analysis accurately.
        </p>
        {levels.map(l=>(
          <OptionRow key={l.v} icon={l.icon} label={l.label} desc={l.desc}
            selected={level===l.v} onClick={()=>setLevel(l.v)} />
        ))}
        <Btn onClick={next} style={{ marginTop:8 }}>Complete Setup →</Btn>
      </div>
    </div>
  );
}

// ─── SCREEN 6: WELCOME COMPLETE ──────────────────────────────────────────────
function S_WelcomeComplete({ go, user }) {
  const isStriker = user.plan==="striker";
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(" ");

  return (
    <div style={{ minHeight:"100vh", background:C.bg, ...center(col({
      padding:"48px 28px", textAlign:"center" })) }}>
      {/* Check circle */}
      <div style={center({ width:100, height:100, borderRadius:"50%",
        background:C.primaryGlow, border:`2px solid ${C.primary}40`, marginBottom:28 })}>
        <Mi name="check_circle" size={52} color={C.primary} fill />
      </div>

      <Chip color={isStriker?C.primary:C.blue} style={{ marginBottom:16 }}>
        {isStriker?"⚡ STRIKER PLAN ACTIVATED":"STANDARD PLAN"}
      </Chip>

      <h1 style={{ fontFamily:"Montserrat,sans-serif", fontSize:30, fontWeight:800,
        color:C.text, lineHeight:1.15, marginBottom:10 }}>
        Welcome,<br />{fullName}!
      </h1>
      <p style={{ color:C.textSub, fontSize:15, lineHeight:1.65,
        marginBottom:32, maxWidth:300, margin:"0 auto 32px" }}>
        {isStriker
          ? "Your Striker account is ready. Upload a video and get a full AI breakdown of your technique."
          : "Your Standard account is ready. Upload a video to get your first AI coaching feedback."}
      </p>

      {/* What's unlocked */}
      <div style={{ width:"100%", maxWidth:320, background:C.surface,
        borderRadius:14, padding:20, marginBottom:32, textAlign:"left",
        border:`1px solid ${isStriker?C.primary+"30":C.blue+"30"}` }}>
        <Label color={isStriker?C.primary:C.blue} mb={12}>WHAT'S UNLOCKED</Label>
        {(isStriker?[
          ["videocam",        "Unlimited video analyses"],
          ["analytics",       "Full biomechanical breakdown"],
          ["tips_and_updates","All personalised recommendations"],
          ["movie_filter",    "GameIQ match analysis"],
        ]:[
          ["videocam",        "5 video analyses per month"],
          ["analytics",       "Top 2 findings per video"],
          ["tips_and_updates","1 recommendation per session"],
        ]).map(([icon,text])=>(
          <div key={text} style={row({ gap:10, marginBottom:10 })}>
            <Mi name={icon} size={17} color={isStriker?C.primary:C.blue} fill />
            <span style={{ fontSize:14, color:C.text }}>{text}</span>
          </div>
        ))}
        {!isStriker && (
          <div onClick={()=>go(4)} style={{
            marginTop:14, padding:"10px 14px",
            background:`${C.gold}08`, border:`1px solid ${C.gold}25`,
            borderRadius:10, cursor:"pointer", ...row({ gap:8 })
          }}>
            <Mi name="electric_bolt" size={16} color={C.gold} fill />
            <span style={{ fontSize:13, color:C.gold }}>Upgrade to Striker for full analysis</span>
            <Mi name="chevron_right" size={16} color={C.gold} style={{ marginLeft:"auto" }} />
          </div>
        )}
      </div>

      <Btn onClick={()=>go(7)} style={{ maxWidth:320, width:"100%" }}>
        Go to My Dashboard →
      </Btn>
    </div>
  );
}

// ─── SCREEN 7: HOME DASHBOARD ────────────────────────────────────────────────
function S_Home({ go, user, analyses }) {
  const isStriker = user.plan==="striker";
  const latest = analyses[analyses.length-1];
  const name = user.firstName||"Player";

  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingBottom:72 }}>
      {/* Header */}
      <div style={{ padding:"20px 20px 16px",
        borderBottom:`1px solid ${C.border}`, ...row({ justifyContent:"space-between" }) }}>
        <div>
          <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:10,
            fontWeight:700, letterSpacing:"0.1em",
            color:isStriker?C.primary:C.blue, marginBottom:4 }}>
            {isStriker?"⚡ STRIKER PLAN":"STANDARD PLAN"}
          </div>
          <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:22,
            fontWeight:800, color:C.text }}>
            Welcome, {name}!
          </div>
        </div>
        <button onClick={()=>go(13)} style={{ width:44, height:44, borderRadius:"50%",
          background:C.primaryGlow, border:"none",
          cursor:"pointer", ...center() }}>
          <Mi name="person" size={22} color={C.primary} fill />
        </button>
      </div>

      <div style={{ padding:"20px" }}>

        {/* Upload CTA — always first */}
        <Card onClick={()=>go(8)} accent={C.primary} glow={analyses.length===0}
          style={{ marginBottom:16, cursor:"pointer",
            background:analyses.length===0?`${C.primary}06`:C.surface }}>
          <div style={row({ gap:16 })}>
            <div style={center({ width:52, height:52, borderRadius:12,
              background:C.primaryGlow, flexShrink:0 })}>
              <Mi name="upload_file" size={26} color={C.primary} fill />
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700,
                fontSize:16, color:C.text, marginBottom:3 }}>
                {analyses.length===0?"Upload your first video":"Analyse another video"}
              </div>
              <div style={{ fontSize:13, color:C.textSub }}>
                {analyses.length===0
                  ?"Get AI coaching feedback in seconds"
                  :isStriker
                    ?"Unlimited analyses remaining"
                    :`${Math.max(0,5-analyses.length)} of 5 analyses remaining`}
              </div>
            </div>
            <Mi name="chevron_right" size={20} color={C.primary} />
          </div>
        </Card>

        {/* Striker only: form score + insight */}
        {isStriker && latest && (
          <>
            <Card style={{ marginBottom:16 }} accent={C.primary}>
              <Label color={C.primary} mb={10}>YOUR FORM SCORE</Label>
              <div style={row({ gap:16, alignItems:"flex-start" })}>
                {/* Score ring */}
                <div style={{ position:"relative", width:80, height:80, flexShrink:0 }}>
                  <svg viewBox="0 0 80 80" style={{ position:"absolute", inset:0 }}>
                    <circle cx="40" cy="40" r="32" fill="none" stroke={C.border} strokeWidth="7"/>
                    <circle cx="40" cy="40" r="32" fill="none"
                      stroke={latest.score>=75?C.primary:latest.score>=60?C.gold:C.red}
                      strokeWidth="7" strokeLinecap="round"
                      strokeDasharray={`${2*Math.PI*32}`}
                      strokeDashoffset={`${2*Math.PI*32*(1-latest.score/100)}`}
                      transform="rotate(-90 40 40)" />
                  </svg>
                  <div style={{ position:"absolute", inset:0, ...center(col()) }}>
                    <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:20,
                      fontWeight:800, color:C.text, lineHeight:1 }}>{latest.score}</div>
                    <div style={{ fontSize:9, color:C.textSub }}>/ 100</div>
                  </div>
                </div>
                <div>
                  <div style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700,
                    fontSize:16, color:C.text, marginBottom:4 }}>
                    {latest.score>=80?"Excellent":latest.score>=70?"Good":latest.score>=60?"Developing":"Needs Work"}
                  </div>
                  <div style={{ fontSize:13, color:C.textSub, marginBottom:6 }}>
                    {latest.findings.filter(f=>f.type==="error").length} issues · {latest.findings.filter(f=>f.type==="ok").length} strengths
                  </div>
                  <button onClick={()=>go(10)} style={{ background:"none", border:"none",
                    cursor:"pointer", color:C.primary,
                    fontFamily:"'JetBrains Mono',monospace",
                    fontSize:9, fontWeight:700, letterSpacing:"0.08em", padding:0 }}>
                    VIEW FULL ANALYSIS →
                  </button>
                </div>
              </div>
            </Card>

            {/* Latest finding */}
            <Card style={{ marginBottom:16 }} accent={C.orange}>
              <Label color={C.orange} mb={8}>LATEST AI INSIGHT</Label>
              <p style={{ fontSize:14, color:C.text, lineHeight:1.6, marginBottom:10 }}>
                {latest.findings[0].detail.slice(0,140)}…
              </p>
            </Card>

            {/* Recommendations */}
            <Card style={{ marginBottom:16 }}>
              <Label mb={10}>WHAT TO WORK ON</Label>
              {latest.recs.map((r,i)=>(
                <div key={i} style={row({ gap:10, marginBottom:i<latest.recs.length-1?12:0,
                  alignItems:"flex-start" })}>
                  <div style={center({ width:26, height:26, borderRadius:"50%",
                    background:C.primaryGlow, flexShrink:0, marginTop:1 })}>
                    <span style={{ fontFamily:"Montserrat,sans-serif", fontSize:11,
                      fontWeight:800, color:C.primary }}>{i+1}</span>
                  </div>
                  <span style={{ fontSize:14, color:C.text, lineHeight:1.55 }}>{r.text}</span>
                </div>
              ))}
            </Card>
          </>
        )}

        {/* Standard upgrade prompt (when they have analyses) */}
        {!isStriker && latest && (
          <Card onClick={()=>go(4)} style={{ marginBottom:16, cursor:"pointer",
            background:`${C.gold}06`, border:`1px solid ${C.gold}25` }}>
            <div style={row({ gap:12 })}>
              <Mi name="electric_bolt" size={24} color={C.gold} fill />
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:14, color:C.text, marginBottom:2 }}>Upgrade to Striker</div>
                <div style={{ fontSize:13, color:C.textSub }}>Get all findings + unlimited analyses</div>
              </div>
              <Mi name="chevron_right" size={18} color={C.gold} />
            </div>
          </Card>
        )}

        {/* Recent analyses */}
        {analyses.length>0 && (
          <>
            <div style={row({ justifyContent:"space-between", marginBottom:12 })}>
              <Label mb={0}>RECENT ANALYSES</Label>
              {analyses.length>1 && (
                <button onClick={()=>go(11)} style={{ background:"none", border:"none",
                  cursor:"pointer", color:C.primary,
                  fontFamily:"'JetBrains Mono',monospace",
                  fontSize:9, fontWeight:700, letterSpacing:"0.08em" }}>
                  VIEW ALL →
                </button>
              )}
            </div>
            {[...analyses].reverse().slice(0,2).map(a=>{
              const col2 = a.score>=75?C.primary:a.score>=60?C.gold:C.red;
              return (
                <Card key={a.id} onClick={()=>go(10)}
                  style={{ marginBottom:10, cursor:"pointer", ...row({ gap:12 }) }}>
                  <div style={center({ width:46, height:46, borderRadius:12,
                    background:`${col2}12`, flexShrink:0 })}>
                    <Mi name="analytics" size={22} color={col2} fill />
                  </div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontWeight:600, fontSize:14, color:C.text,
                      overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                      {a.fileName}
                    </div>
                    <div style={{ fontSize:12, color:C.textSub }}>{a.date}</div>
                  </div>
                  <div style={{ textAlign:"right", flexShrink:0 }}>
                    <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:22,
                      fontWeight:800, color:col2 }}>{a.score}</div>
                    <div style={{ fontSize:9, color:C.textSub }}>SCORE</div>
                  </div>
                </Card>
              );
            })}
          </>
        )}

        {/* Empty state */}
        {analyses.length===0 && (
          <div style={{ textAlign:"center", padding:"32px 20px" }}>
            <Mi name="videocam_off" size={44} color={C.textDim}
              style={{ display:"block", margin:"0 auto 12px" }} />
            <div style={{ fontSize:15, fontWeight:600, color:C.textSub, marginBottom:6 }}>
              No analyses yet
            </div>
            <div style={{ fontSize:13, color:C.textDim }}>
              Upload a video above to get your first coaching feedback.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── SCREEN 8: UPLOAD VIDEO ──────────────────────────────────────────────────
function S_Upload({ go, user, setCurrentAnalysis, setAnalyses }) {
  const [file, setFile]       = useState(null);
  const [dragging, setDrag]   = useState(false);
  const [errMsg, setErrMsg]   = useState("");
  const fileRef = useRef(null);

  function handleFile(f) {
    if (!f) return;
    const ok = f.type.startsWith("video/") ||
               /\.(mp4|mov|avi|mkv|webm|m4v)$/i.test(f.name);
    if (!ok) { setErrMsg("Please upload a video file (MP4, MOV, AVI, MKV, WebM)"); return; }
    if (f.size > 600*1024*1024) { setErrMsg("File must be under 600 MB"); return; }
    setErrMsg("");
    setFile(f);
  }

  function startAnalysis() {
    if (!file) return;
    const a = genAnalysis(user.role, user.plan, file.name);
    setCurrentAnalysis(a);
    setAnalyses(prev=>[...prev,a]);
    go(9);
  }

  const roleLabel = {batter:"BATTING",bowler:"BOWLING",allrounder:"BATTING & BOWLING",keeper:"WICKET KEEPING"}[user.role]||"BATTING";

  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingBottom:72 }}>
      <TopBar title="Upload Video" onBack={()=>go(7)} />
      <div style={{ padding:"24px 20px" }}>
        <Label color={C.primary} mb={4}>AI ANALYSIS</Label>
        <h1 style={{ fontFamily:"Montserrat,sans-serif", fontSize:24, fontWeight:800,
          color:C.text, marginBottom:6 }}>Upload your video</h1>
        <p style={{ color:C.textSub, fontSize:14, marginBottom:24, lineHeight:1.65 }}>
          Upload any {user.role==="bowler"?"bowling":"batting"} video.
          Our AI analyses your technique and tells you exactly what to improve.
        </p>

        {/* Drop zone */}
        <div
          onDragOver={e=>{e.preventDefault();setDrag(true);}}
          onDragLeave={()=>setDrag(false)}
          onDrop={e=>{e.preventDefault();setDrag(false);handleFile(e.dataTransfer.files[0]);}}
          onClick={()=>fileRef.current?.click()}
          style={{
            background:dragging?`${C.primary}10`:file?`${C.primary}06`:C.surface,
            border:`2px dashed ${file?C.primary+60:dragging?C.primary:C.borderUp}`,
            borderRadius:16, padding:"40px 24px", textAlign:"center",
            cursor:"pointer", transition:"all 0.2s", marginBottom:16,
          }}>
          <input ref={fileRef} type="file" accept="video/*,.mp4,.mov,.avi,.mkv,.webm"
            style={{ display:"none" }} onChange={e=>handleFile(e.target.files?.[0])} />

          {file ? (
            <>
              <Mi name="check_circle" size={52} color={C.primary} fill
                style={{ display:"block", margin:"0 auto 14px" }} />
              <div style={{ fontWeight:700, fontSize:16, color:C.text, marginBottom:4 }}>
                {file.name}
              </div>
              <div style={{ fontSize:13, color:C.textSub, marginBottom:14 }}>
                {(file.size/1024/1024).toFixed(1)} MB · Ready to analyse
              </div>
              <button onClick={e=>{e.stopPropagation();setFile(null);}}
                style={{ background:"none", border:"none", cursor:"pointer",
                  color:C.textSub, fontSize:13, textDecoration:"underline" }}>
                Choose a different file
              </button>
            </>
          ) : (
            <>
              <Mi name="cloud_upload" size={56} color={dragging?C.primary:C.textDim} fill
                style={{ display:"block", margin:"0 auto 14px" }} />
              <div style={{ fontWeight:700, fontSize:16, color:C.text, marginBottom:6 }}>
                {dragging?"Drop your video here":"Tap to select a video"}
              </div>
              <div style={{ fontSize:13, color:C.textSub, marginBottom:4 }}>
                or drag and drop
              </div>
              <div style={{ fontSize:12, color:C.textDim }}>MP4, MOV, AVI · Up to 600MB</div>
            </>
          )}
        </div>

        {errMsg && (
          <div style={{ background:`${C.red}12`, border:`1px solid ${C.red}30`,
            borderRadius:8, padding:"10px 14px", fontSize:13, color:C.red, marginBottom:14 }}>
            {errMsg}
          </div>
        )}

        {/* What we analyse */}
        <Card style={{ marginBottom:24 }}>
          <Label mb={12}>WHAT WE LOOK FOR · {roleLabel}</Label>
          {(user.role==="bowler"?[
            ["gps_fixed",       "Release point consistency"],
            ["accessibility_new","Body alignment & front foot"],
            ["air",             "Seam position & swing"],
            ["fitness_center",  "Load, coil & follow-through"],
          ]:[
            ["self_improvement","Head position & stability"],
            ["directions_run",  "Footwork & positioning"],
            ["sports_cricket",  "Bat swing path & follow-through"],
            ["scale",           "Weight transfer & balance"],
          ]).map(([icon,text])=>(
            <div key={text} style={row({ gap:10, marginBottom:10 })}>
              <Mi name={icon} size={17} color={C.primary} fill />
              <span style={{ fontSize:14, color:C.text }}>{text}</span>
            </div>
          ))}
          {user.plan==="standard" && (
            <div style={{ marginTop:10, padding:"8px 12px",
              background:`${C.blue}08`, borderRadius:8, ...row({ gap:6 }) }}>
              <Mi name="lock" size={14} color={C.blue} />
              <span style={{ fontSize:12, color:C.blue }}>
                Striker gives you the full breakdown for all areas
              </span>
            </div>
          )}
        </Card>

        <Btn onClick={startAnalysis} disabled={!file}>
          {file
            ? `Analyse "${file.name.length>28?file.name.slice(0,28)+"…":file.name}" →`
            : "Select a video to continue"}
        </Btn>
      </div>
    </div>
  );
}

// ─── SCREEN 9: ANALYSING ─────────────────────────────────────────────────────
function S_Analysing({ go }) {
  const [progress, setProgress] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const stages = ["Uploading video…","Detecting player…","Analysing technique…","Generating report…"];

  useEffect(()=>{
    const iv = setInterval(()=>{
      setProgress(p=>{
        const next = p + Math.random()*10 + 3;
        if (next>=100) { clearInterval(iv); setTimeout(()=>go(10),500); return 100; }
        setStageIdx(Math.min(Math.floor((next/100)*stages.length), stages.length-1));
        return next;
      });
    }, 160);
    return ()=>clearInterval(iv);
  }, []);

  const p = Math.min(Math.round(progress), 100);
  const circ = 2*Math.PI*44;

  return (
    <div style={{ minHeight:"100vh", background:C.bg,
      ...center(col({ padding:"40px 28px", textAlign:"center" })) }}>
      {/* Ring */}
      <div style={{ position:"relative", width:120, height:120, marginBottom:32 }}>
        <svg viewBox="0 0 120 120" style={{ position:"absolute", inset:0 }}>
          <circle cx="60" cy="60" r="44" fill="none" stroke={C.border} strokeWidth="8" />
          <circle cx="60" cy="60" r="44" fill="none" stroke={C.primary}
            strokeWidth="8" strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ*(1-p/100)}
            style={{ transition:"stroke-dashoffset 0.2s", transformOrigin:"center",
              transform:"rotate(-90deg) scaleX(-1)" }} />
        </svg>
        <div style={{ position:"absolute", inset:0, ...center(col()) }}>
          <Mi name="analytics" size={36} color={C.primary} fill />
        </div>
      </div>

      <h2 style={{ fontFamily:"Montserrat,sans-serif", fontSize:22, fontWeight:800,
        color:C.text, marginBottom:8 }}>Analysing your technique</h2>
      <p style={{ color:C.textSub, fontSize:15, marginBottom:28 }}>
        {stages[stageIdx]}
      </p>

      <div style={{ width:"100%", maxWidth:280, height:4,
        background:C.border, borderRadius:99, overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${p}%`, background:C.primary,
          borderRadius:99, transition:"width 0.2s" }} />
      </div>
      <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:12,
        color:C.primary, marginTop:10, fontWeight:700 }}>{p}%</div>
    </div>
  );
}

// ─── SCREEN 10: ANALYSIS RESULTS ─────────────────────────────────────────────
function S_Analysis({ go, user, currentAnalysis }) {
  const a = currentAnalysis;

  if (!a) return (
    <div style={{ minHeight:"100vh", background:C.bg, ...center() }}>
      <div style={{ textAlign:"center" }}>
        <Mi name="analytics" size={48} color={C.textDim}
          style={{ display:"block", margin:"0 auto 14px" }} />
        <p style={{ color:C.textSub, marginBottom:20 }}>No analysis loaded yet.</p>
        <Btn onClick={()=>go(8)} style={{ maxWidth:200 }}>Upload a Video</Btn>
      </div>
    </div>
  );

  const isStriker = user.plan==="striker";
  const scoreColor = a.score>=80?C.primary:a.score>=65?C.gold:C.red;
  const circ = 2*Math.PI*40;

  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingBottom:72 }}>
      <TopBar title="Analysis Results" onBack={()=>go(7)}
        right={
          <button onClick={()=>go(11)} style={{ background:"none", border:"none",
            cursor:"pointer", color:C.primary,
            fontFamily:"'JetBrains Mono',monospace",
            fontSize:9, fontWeight:700, letterSpacing:"0.08em" }}>
            HISTORY
          </button>
        } />
      <div style={{ padding:"20px" }}>

        {/* File row */}
        <div style={{ ...row({ gap:10, padding:"12px 14px",
          background:C.surface, borderRadius:10,
          border:`1px solid ${C.border}`, marginBottom:18 }) }}>
          <Mi name="videocam" size={18} color={C.primary} fill />
          <div style={{ flex:1, minWidth:0 }}>
            <div style={{ fontWeight:600, fontSize:14, color:C.text,
              overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
              {a.fileName}
            </div>
            <div style={{ fontSize:12, color:C.textSub }}>Analysed {a.date}</div>
          </div>
          <Chip color={isStriker?C.primary:C.blue}>
            {isStriker?"STRIKER":"STANDARD"}
          </Chip>
        </div>

        {/* Score */}
        <Card style={{ marginBottom:18, textAlign:"center",
          background:`${scoreColor}06`, border:`1px solid ${scoreColor}25` }}>
          <Label color={scoreColor} mb={14}>TECHNIQUE SCORE</Label>
          <div style={row({ justifyContent:"center", gap:24 })}>
            {/* Ring */}
            <div style={{ position:"relative", width:100, height:100 }}>
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke={C.border} strokeWidth="8" />
                <circle cx="50" cy="50" r="40" fill="none" stroke={scoreColor}
                  strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={circ}
                  strokeDashoffset={circ*(1-a.score/100)}
                  style={{ transformOrigin:"center", transform:"rotate(-90deg) scaleX(-1)" }} />
              </svg>
              <div style={{ position:"absolute", inset:0, ...center(col()) }}>
                <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:26,
                  fontWeight:800, color:scoreColor, lineHeight:1 }}>{a.score}</div>
                <div style={{ fontSize:10, color:C.textSub }}>/100</div>
              </div>
            </div>
            <div style={{ textAlign:"left" }}>
              <div style={{ fontFamily:"Montserrat,sans-serif", fontWeight:700,
                fontSize:18, color:C.text, marginBottom:6 }}>
                {a.score>=80?"Excellent":a.score>=70?"Good":a.score>=60?"Developing":"Needs Work"}
              </div>
              <div style={row({ gap:6, marginBottom:6 })}>
                <Mi name="warning" size={14} color={C.red} fill />
                <span style={{ fontSize:13, color:C.textSub }}>
                  {a.findings.filter(f=>f.type==="error").length} issues found
                </span>
              </div>
              <div style={row({ gap:6 })}>
                <Mi name="check_circle" size={14} color={C.primary} fill />
                <span style={{ fontSize:13, color:C.textSub }}>
                  {a.findings.filter(f=>f.type==="ok").length} strengths identified
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Findings */}
        <div style={row({ justifyContent:"space-between", marginBottom:12 })}>
          <Label mb={0}>WHAT WE FOUND</Label>
          {!isStriker && <Chip color={C.blue}>STANDARD · 2 FINDINGS</Chip>}
        </div>

        {a.findings.map((f,i)=>(
          <Card key={i} style={{ marginBottom:10 }} accent={f.type==="error"?C.red:C.primary}>
            <div style={row({ gap:12, alignItems:"flex-start" })}>
              <Mi name={f.icon} size={20} color={f.type==="error"?C.red:C.primary}
                fill style={{ marginTop:1 }} />
              <div>
                <div style={{ fontWeight:700, fontSize:14, color:C.text, marginBottom:5 }}>
                  {f.title}
                </div>
                <div style={{ fontSize:13, color:C.textSub, lineHeight:1.65 }}>
                  {f.detail}
                </div>
              </div>
            </div>
          </Card>
        ))}

        {/* Upgrade unlock for Standard */}
        {!isStriker && (
          <Card onClick={()=>go(4)} style={{ marginBottom:18, cursor:"pointer",
            background:`${C.gold}06`, border:`1px solid ${C.gold}25` }}>
            <div style={row({ gap:12 })}>
              <Mi name="lock_open" size={22} color={C.gold} fill />
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:14, color:C.text, marginBottom:2 }}>
                  Unlock the full breakdown — Striker
                </div>
                <div style={{ fontSize:13, color:C.textSub }}>
                  See all {5} findings + {3} recommendations in detail
                </div>
              </div>
              <Mi name="chevron_right" size={18} color={C.gold} />
            </div>
          </Card>
        )}

        {/* Recommendations */}
        <Label style={{ marginTop:4 }} mb={10}>WHAT TO WORK ON</Label>
        <Card style={{ marginBottom:18 }}>
          {a.recs.map((r,i)=>(
            <div key={i} style={row({ gap:12, alignItems:"flex-start",
              marginBottom:i<a.recs.length-1?16:0 })}>
              <div style={center({ width:28, height:28, borderRadius:"50%",
                background:C.primaryGlow, flexShrink:0 })}>
                <span style={{ fontFamily:"Montserrat,sans-serif", fontSize:12,
                  fontWeight:800, color:C.primary }}>{i+1}</span>
              </div>
              <span style={{ fontSize:14, color:C.text, lineHeight:1.6 }}>{r.text}</span>
            </div>
          ))}
          {!isStriker && (
            <div style={{ marginTop:14, padding:"10px 12px",
              background:`${C.blue}08`, borderRadius:8, fontSize:12,
              color:C.blue, ...row({ gap:6 }) }}>
              <Mi name="lock" size={14} color={C.blue} />
              2 more recommendations available on Striker
            </div>
          )}
        </Card>

        <div style={{ display:"flex", gap:10 }}>
          {isStriker && (
            <Btn onClick={()=>go(12)} variant="outline" style={{ flex:1 }}>
              GameIQ →
            </Btn>
          )}
          <Btn onClick={()=>go(8)} style={{ flex:1 }}>Analyse Another</Btn>
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN 11: ANALYSIS HISTORY ─────────────────────────────────────────────
function S_History({ go, analyses }) {
  const avg = analyses.length>0
    ? Math.round(analyses.reduce((s,a)=>s+a.score,0)/analyses.length) : 0;

  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingBottom:72 }}>
      <TopBar title="Analysis History" onBack={()=>go(7)} />
      <div style={{ padding:"20px" }}>

        {analyses.length===0 ? (
          <div style={{ textAlign:"center", padding:"56px 20px" }}>
            <Mi name="analytics" size={52} color={C.textDim}
              style={{ display:"block", margin:"0 auto 14px" }} />
            <div style={{ fontSize:16, fontWeight:600, color:C.textSub, marginBottom:6 }}>
              No analyses yet
            </div>
            <div style={{ fontSize:14, color:C.textDim, marginBottom:28 }}>
              Upload your first video to get started.
            </div>
            <Btn onClick={()=>go(8)} style={{ maxWidth:200, margin:"0 auto" }}>
              Upload Now →
            </Btn>
          </div>
        ) : (
          <>
            {/* Summary stats */}
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr",
              gap:10, marginBottom:20 }}>
              {[
                ["TOTAL",   analyses.length,                                      C.primary],
                ["AVG",     avg,                                                   C.gold],
                ["BEST",    Math.max(...analyses.map(a=>a.score)),                C.primary],
              ].map(([l,v,c])=>(
                <Card key={l} style={{ padding:"14px 10px", textAlign:"center" }}>
                  <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:26,
                    fontWeight:800, color:c }}>{v}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9,
                    color:C.textSub, marginTop:3, letterSpacing:"0.08em" }}>{l}</div>
                </Card>
              ))}
            </div>

            {/* Score trend bar chart */}
            {analyses.length>1 && (
              <Card style={{ marginBottom:20 }}>
                <Label mb={10}>SCORE TREND</Label>
                <div style={{ display:"flex", alignItems:"flex-end",
                  gap:6, height:60 }}>
                  {analyses.map((a,i)=>{
                    const col2 = a.score>=75?C.primary:a.score>=60?C.gold:C.red;
                    return (
                      <div key={i} style={{ flex:1, ...col({ alignItems:"center", gap:4 }) }}>
                        <div style={{ width:"100%", height:`${(a.score/100)*56}px`,
                          background:`${col2}40`, borderRadius:"4px 4px 0 0",
                          border:`1px solid ${col2}60`, position:"relative" }}>
                          <div style={{ position:"absolute", bottom:0, left:0, right:0,
                            height:`${(a.score/100)*56}px`,
                            background:`linear-gradient(to top, ${col2}60, ${col2}20)`,
                            borderRadius:"4px 4px 0 0" }} />
                        </div>
                        <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:9,
                          fontWeight:700, color:col2 }}>{a.score}</div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            )}

            <Label mb={12}>ALL ANALYSES</Label>
            {[...analyses].reverse().map(a=>{
              const col2 = a.score>=75?C.primary:a.score>=60?C.gold:C.red;
              return (
                <Card key={a.id} onClick={()=>go(10)}
                  style={{ marginBottom:10, cursor:"pointer" }}>
                  <div style={row({ gap:14 })}>
                    <div style={center({ width:52, height:52, borderRadius:12,
                      background:`${col2}12`, flexShrink:0, ...col() })}>
                      <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:20,
                        fontWeight:800, color:col2, lineHeight:1 }}>{a.score}</div>
                      <div style={{ fontSize:9, color:C.textSub }}>SCORE</div>
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontWeight:600, fontSize:14, color:C.text,
                        overflow:"hidden", textOverflow:"ellipsis",
                        whiteSpace:"nowrap" }}>{a.fileName}</div>
                      <div style={{ fontSize:12, color:C.textSub, margin:"3px 0 7px" }}>
                        {a.date}
                      </div>
                      <div style={{ display:"flex", gap:6, flexWrap:"wrap" }}>
                        <Chip color={C.red}>
                          {a.findings.filter(f=>f.type==="error").length} issues
                        </Chip>
                        <Chip color={C.primary}>
                          {a.findings.filter(f=>f.type==="ok").length} strengths
                        </Chip>
                      </div>
                    </div>
                    <Mi name="chevron_right" size={18} color={C.textSub} />
                  </div>
                </Card>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}

// ─── SCREEN 12: GAMEIQ ───────────────────────────────────────────────────────
function S_GameIQ({ go, user, currentAnalysis }) {
  const isStriker = user.plan==="striker";
  const [playing, setPlaying] = useState(false);
  const [tab, setTab] = useState("overview");

  if (!isStriker) {
    return (
      <div style={{ minHeight:"100vh", background:C.bg, paddingBottom:72 }}>
        <TopBar title="GameIQ" />
        <div style={{ padding:"48px 28px", textAlign:"center" }}>
          <div style={center({ width:90, height:90, borderRadius:"50%",
            background:`${C.textDim}10`, margin:"0 auto 24px" })}>
            <Mi name="lock" size={40} color={C.textDim} />
          </div>
          <h2 style={{ fontFamily:"Montserrat,sans-serif", fontSize:22,
            fontWeight:800, color:C.text, marginBottom:10 }}>
            GameIQ is a Striker feature
          </h2>
          <p style={{ color:C.textSub, fontSize:14, lineHeight:1.65, marginBottom:28 }}>
            Upgrade to Striker to unlock in-depth match replay analysis, ball-by-ball breakdown, and AI coaching overlay on your video.
          </p>
          <Card style={{ marginBottom:28, textAlign:"left" }}>
            <Label mb={12}>WHAT YOU'LL UNLOCK</Label>
            {["In-video AI coaching overlay","Ball-by-ball shot breakdown","Scoring zone heatmap","Head & bat position tracking","Comparison to previous sessions"].map(f=>(
              <div key={f} style={row({ gap:10, marginBottom:10 })}>
                <Mi name="check_circle" size={15} color={C.primary} fill />
                <span style={{ fontSize:14, color:C.text }}>{f}</span>
              </div>
            ))}
          </Card>
          <Btn onClick={()=>go(4)}>Upgrade to Striker →</Btn>
        </div>
      </div>
    );
  }

  const a = currentAnalysis;

  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingBottom:72 }}>
      <TopBar title="GameIQ" />
      <div style={{ padding:"20px" }}>
        <Label color={C.primary} mb={4}>AI MATCH ANALYSIS</Label>
        <h1 style={{ fontFamily:"Montserrat,sans-serif", fontSize:22,
          fontWeight:800, color:C.text, marginBottom:16 }}>GameIQ Replay</h1>

        {!a ? (
          <Card style={{ padding:28, textAlign:"center" }}>
            <Mi name="videocam_off" size={44} color={C.textDim}
              style={{ display:"block", margin:"0 auto 12px" }} />
            <div style={{ fontSize:15, color:C.textSub, marginBottom:18 }}>
              Upload and analyse a video first to use GameIQ.
            </div>
            <Btn onClick={()=>go(8)} style={{ maxWidth:200, margin:"0 auto" }}>Upload Video →</Btn>
          </Card>
        ) : (
          <>
            {/* Video frame */}
            <div onClick={()=>setPlaying(p=>!p)} style={{
              background:"#000", borderRadius:14, aspectRatio:"16/9",
              position:"relative", marginBottom:16, overflow:"hidden",
              cursor:"pointer", ...center()
            }}>
              <div style={{ position:"absolute", inset:0, ...center(),
                background:"linear-gradient(135deg,#0a1a0a,#0a0a1a)" }}>
                <Mi name="sports_cricket" size={60} color={`${C.primary}12`} />
              </div>
              {/* Overlay annotation box */}
              <div style={{ position:"absolute", top:"20%", left:"25%",
                border:`2px solid ${C.primary}`, borderRadius:8,
                padding:"2px 6px", background:`${C.primary}15` }}>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9,
                  color:C.primary, fontWeight:700 }}>HEAD POSITION</div>
              </div>
              <div style={{ position:"absolute", top:"45%", right:"20%",
                border:`2px solid ${C.red}`, borderRadius:8,
                padding:"2px 6px", background:`${C.red}15` }}>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9,
                  color:C.red, fontWeight:700 }}>DRIFT DETECTED</div>
              </div>
              {/* Play button */}
              <div style={{ position:"relative", width:60, height:60, borderRadius:"50%",
                background:`${C.primary}90`, ...center() }}>
                <Mi name={playing?"pause":"play_arrow"} size={30} color={C.onPrimary} fill />
              </div>
              {/* Score badge */}
              <div style={{ position:"absolute", top:10, right:10,
                background:"rgba(13,17,23,0.9)", borderRadius:10,
                padding:"6px 12px", textAlign:"center" }}>
                <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:20,
                  fontWeight:800, color:C.primary, lineHeight:1 }}>{a.score}</div>
                <div style={{ fontFamily:"'JetBrains Mono',monospace",
                  fontSize:8, color:C.textSub }}>SCORE</div>
              </div>
              {/* Timeline bar */}
              <div style={{ position:"absolute", bottom:0, left:0, right:0,
                background:"linear-gradient(transparent,rgba(0,0,0,0.85))",
                padding:"10px 14px 8px" }}>
                <div style={{ height:3, background:"rgba(255,255,255,0.2)",
                  borderRadius:99 }}>
                  <div style={{ width:"38%", height:"100%",
                    background:C.primary, borderRadius:99 }} />
                </div>
              </div>
            </div>

            {/* Sub-tabs */}
            <div style={{ display:"flex", borderBottom:`1px solid ${C.border}`,
              marginBottom:16 }}>
              {["overview","shots","heatmap"].map(t=>(
                <button key={t} onClick={()=>setTab(t)} style={{
                  flex:1, padding:"10px", border:"none", cursor:"pointer",
                  background:"transparent",
                  fontFamily:"'JetBrains Mono',monospace", fontSize:9,
                  fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase",
                  color:tab===t?C.primary:C.textSub,
                  borderBottom:`2px solid ${tab===t?C.primary:"transparent"}`,
                }}>{t}</button>
              ))}
            </div>

            {tab==="overview" && (
              <>
                <Card style={{ marginBottom:14 }} accent={C.primary}>
                  <div style={row({ gap:8, marginBottom:8 })}>
                    <Mi name="psychology" size={18} color={C.primary} fill />
                    <Label color={C.primary} mb={0}>AI COACHING INSIGHT</Label>
                  </div>
                  <p style={{ fontSize:14, color:C.text, lineHeight:1.65 }}>
                    {a.findings[0]?.detail}
                  </p>
                </Card>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr",
                  gap:10, marginBottom:14 }}>
                  {[
                    ["ISSUES",    a.findings.filter(f=>f.type==="error").length, C.red    ],
                    ["STRENGTHS", a.findings.filter(f=>f.type==="ok").length,    C.primary],
                    ["SCORE",     a.score,                                        C.gold   ],
                  ].map(([l,v,c])=>(
                    <Card key={l} style={{ padding:"14px 10px", textAlign:"center" }}>
                      <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:24,
                        fontWeight:800, color:c }}>{v}</div>
                      <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9,
                        color:C.textSub, marginTop:3 }}>{l}</div>
                    </Card>
                  ))}
                </div>
              </>
            )}

            {tab==="shots" && (
              <Card style={{ padding:20 }}>
                <Label mb={14}>SHOT BREAKDOWN</Label>
                {[["Off side","74%",C.primary],["On side","18%",C.blue],["Straight","8%",C.textSub]].map(([l,v,c])=>(
                  <div key={l} style={{ marginBottom:12 }}>
                    <div style={row({ justifyContent:"space-between", marginBottom:5 })}>
                      <span style={{ fontSize:14, color:C.text }}>{l}</span>
                      <span style={{ fontFamily:"Montserrat,sans-serif",
                        fontWeight:700, color:c }}>{v}</span>
                    </div>
                    <div style={{ height:6, background:C.border, borderRadius:99 }}>
                      <div style={{ height:"100%", width:v, background:c, borderRadius:99 }} />
                    </div>
                  </div>
                ))}
              </Card>
            )}

            {tab==="heatmap" && (
              <Card style={{ padding:20, textAlign:"center" }}>
                <Label mb={14}>SCORING HEATMAP</Label>
                {/* Simple pitch SVG heatmap */}
                <svg viewBox="0 0 200 300" style={{ width:"100%", maxWidth:200,
                  margin:"0 auto", display:"block" }}>
                  <rect width="200" height="300" rx="10" fill={C.surfaceUp} stroke={C.border} />
                  {/* Pitch strip */}
                  <rect x="80" y="20" width="40" height="260" rx="4"
                    fill="rgba(255,255,255,0.04)" stroke={C.border} />
                  {/* Crease lines */}
                  <line x1="80" y1="220" x2="120" y2="220" stroke={C.borderUp} strokeWidth="1" />
                  <line x1="80" y1="80"  x2="120" y2="80"  stroke={C.borderUp} strokeWidth="1" />
                  {/* Hot zones */}
                  <circle cx="160" cy="180" r="30" fill={`${C.primary}40`} />
                  <circle cx="160" cy="180" r="18" fill={`${C.primary}60`} />
                  <circle cx="40"  cy="200" r="20" fill={`${C.blue}30`} />
                  <circle cx="100" cy="250" r="12" fill={`${C.textDim}30`} />
                  {/* Labels */}
                  <text x="160" y="185" textAnchor="middle" fill={C.primary}
                    fontSize="10" fontFamily="monospace" fontWeight="700">74%</text>
                  <text x="40"  y="205" textAnchor="middle" fill={C.blue}
                    fontSize="9"  fontFamily="monospace" fontWeight="700">18%</text>
                  <text x="100" y="255" textAnchor="middle" fill={C.textSub}
                    fontSize="9"  fontFamily="monospace">8%</text>
                </svg>
                <div style={{ fontSize:12, color:C.textSub, marginTop:10 }}>
                  Strong off-side preference · On-side gap opportunity
                </div>
              </Card>
            )}

            <div style={{ marginTop:16 }}>
              <Btn onClick={()=>go(10)}>View Full Analysis →</Btn>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── SCREEN 13: PROFILE ──────────────────────────────────────────────────────
function S_Profile({ go, user, analyses }) {
  const isStriker = user.plan==="striker";
  const fullName  = [user.firstName,user.lastName].filter(Boolean).join(" ");
  const initials  = [user.firstName,user.lastName].filter(Boolean).map(n=>n[0]).join("").toUpperCase();
  const avg = analyses.length>0
    ? Math.round(analyses.reduce((s,a)=>s+a.score,0)/analyses.length) : null;

  const roleLabel = {batter:"Batter",bowler:"Bowler",allrounder:"All-Rounder",keeper:"Wicket-Keeper"}[user.role]||"—";
  const levelLabel = {casual:"Casual",club:"Club / School",competitive:"District / State",pro:"Professional"}[user.level]||"—";

  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingBottom:72 }}>
      <TopBar title="Profile" right={
        <button onClick={()=>go(14)} style={{ background:"none", border:"none",
          cursor:"pointer", display:"flex", alignItems:"center" }}>
          <Mi name="settings" size={22} color={C.textSub} />
        </button>
      } />
      <div style={{ padding:"20px" }}>

        {/* Hero */}
        <Card style={{ marginBottom:18, ...row({ gap:16 }) }}>
          <div style={center({ width:72, height:72, borderRadius:"50%",
            background:C.primaryGlow, border:`2px solid ${C.primary}40`,
            flexShrink:0 })}>
            <span style={{ fontFamily:"Montserrat,sans-serif", fontSize:26,
              fontWeight:800, color:C.primary }}>{initials||"?"}</span>
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:20,
              fontWeight:800, color:C.text, marginBottom:4 }}>
              {fullName||"Your Name"}
            </div>
            <div style={{ fontSize:13, color:C.textSub, marginBottom:8 }}>
              {user.email||"—"}
            </div>
            <Chip color={isStriker?C.primary:C.blue}>
              {isStriker?"⚡ STRIKER":"STANDARD"}
            </Chip>
          </div>
        </Card>

        {/* Details */}
        <Card style={{ marginBottom:18, padding:0, overflow:"hidden" }}>
          {[
            { label:"Role",    value:roleLabel,  icon:"sports_cricket"  },
            { label:"Level",   value:levelLabel, icon:"emoji_events"    },
            { label:"Plan",    value:isStriker?"Striker (Pro)":"Standard (Free)", icon:"workspace_premium" },
            { label:"Analyses",value:`${analyses.length} video${analyses.length!==1?"s":""} analysed`, icon:"analytics" },
          ].map(({label,value,icon},i,arr)=>(
            <div key={label} style={{ ...row({ gap:14, padding:"14px 18px",
              borderBottom:i<arr.length-1?`1px solid ${C.border}`:"none" }) }}>
              <Mi name={icon} size={18} color={C.primary} fill />
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, color:C.textSub }}>{label}</div>
                <div style={{ fontSize:15, fontWeight:600, color:C.text }}>{value}</div>
              </div>
            </div>
          ))}
        </Card>

        {/* Stats */}
        {analyses.length>0 && (
          <Card style={{ marginBottom:18 }}>
            <Label mb={12}>YOUR STATS</Label>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
              {[
                ["ANALYSES", analyses.length,                                     C.primary],
                ["AVG SCORE", avg,                                                 C.gold],
                ["BEST",      Math.max(...analyses.map(a=>a.score)),              C.primary],
              ].map(([l,v,c])=>(
                <div key={l} style={{ background:C.surfaceUp, borderRadius:12,
                  padding:"14px 10px", textAlign:"center" }}>
                  <div style={{ fontFamily:"Montserrat,sans-serif", fontSize:26,
                    fontWeight:800, color:c }}>{v}</div>
                  <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:9,
                    color:C.textSub, marginTop:3, letterSpacing:"0.08em" }}>{l}</div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {!isStriker && (
          <Btn onClick={()=>go(4)} variant="ghost" style={{ marginBottom:12 }}>
            ⚡ Upgrade to Striker Plan
          </Btn>
        )}
        <Btn onClick={()=>go(0)} variant="danger">Sign Out</Btn>
      </div>
    </div>
  );
}

// ─── SCREEN 14: SETTINGS ─────────────────────────────────────────────────────
function S_Settings({ go, user, setUser }) {
  const [notifs, setNotifs] = useState({ upload:true, insights:true, weekly:false });
  const isStriker = user.plan==="striker";

  return (
    <div style={{ minHeight:"100vh", background:C.bg, paddingBottom:72 }}>
      <TopBar title="Settings" onBack={()=>go(13)} />
      <div style={{ padding:"20px" }}>

        <Label mb={10}>ACCOUNT</Label>
        <Card style={{ marginBottom:20, padding:0, overflow:"hidden" }}>
          {[
            ["First Name",   user.firstName||"—"],
            ["Last Name",    user.lastName||"—"],
            ["Email",        user.email||"—"],
            ["Role",         {batter:"Batter",bowler:"Bowler",allrounder:"All-Rounder",keeper:"Wicket-Keeper"}[user.role]||"—"],
            ["Level",        {casual:"Casual",club:"Club",competitive:"District/State",pro:"Professional"}[user.level]||"—"],
            ["Plan",         isStriker?"Striker (Pro)":"Standard (Free)"],
          ].map(({0:l,1:v},i,arr)=>(
            <div key={l} style={{ ...row({ justifyContent:"space-between",
              padding:"13px 18px",
              borderBottom:i<arr.length-1?`1px solid ${C.border}`:"none" }) }}>
              <span style={{ fontSize:14, color:C.textSub }}>{l}</span>
              <span style={{ fontSize:14, fontWeight:600, color:C.text,
                maxWidth:"55%", textAlign:"right",
                overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>
                {v}
              </span>
            </div>
          ))}
        </Card>

        <Label mb={10}>NOTIFICATIONS</Label>
        <Card style={{ marginBottom:20, padding:0, overflow:"hidden" }}>
          {[
            ["After upload completes",    "upload"],
            ["New AI insights available", "insights"],
            ["Weekly progress summary",   "weekly"],
          ].map(([l,k],i,arr)=>(
            <div key={k} style={{ ...row({ justifyContent:"space-between",
              padding:"14px 18px",
              borderBottom:i<arr.length-1?`1px solid ${C.border}`:"none" }) }}>
              <span style={{ fontSize:14, color:C.text }}>{l}</span>
              <Toggle on={notifs[k]} onChange={v=>setNotifs(n=>({...n,[k]:v}))} />
            </div>
          ))}
        </Card>

        {!isStriker && (
          <>
            <Label mb={10}>PLAN</Label>
            <Btn onClick={()=>go(4)} variant="ghost" style={{ marginBottom:20 }}>
              ⚡ Upgrade to Striker
            </Btn>
          </>
        )}

        <Btn onClick={()=>{
          setUser({ firstName:"", lastName:"", email:"", role:"batter",
            plan:"standard", level:"club" });
          go(0);
        }} variant="danger">Sign Out</Btn>
      </div>
    </div>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────────────────────
const SCREENS = [
  S_Welcome, S_SignIn, S_CreateAccount,
  S_Role, S_Plan, S_Level, S_WelcomeComplete,
  S_Home, S_Upload, S_Analysing, S_Analysis, S_History,
  S_GameIQ, S_Profile, S_Settings,
];
const NAV_FROM = 7;

export default function App() {
  const [cur, setCur]     = useState(0);
  const [user, setUser]   = useState({
    firstName:"", lastName:"", email:"",
    role:"batter", plan:"standard", level:"club",
  });
  const [analyses,         setAnalyses]         = useState([]);
  const [currentAnalysis,  setCurrentAnalysis]  = useState(null);

  function go(n) {
    if (n<0||n>=SCREENS.length) return;
    setCur(n);
    try { window.scrollTo(0,0); } catch(_) {}
  }

  const Screen = SCREENS[cur];
  const showNav = cur>=NAV_FROM;

  return (
    <div style={{ background:C.bg, minHeight:"100vh", fontFamily:"Inter,sans-serif",
      color:C.text, maxWidth:480, margin:"0 auto" }}>
      <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@700&family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
      <div style={{ paddingBottom: showNav?64:0 }}>
        <Screen
          go={go}
          user={user}
          setUser={setUser}
          analyses={analyses}
          setAnalyses={setAnalyses}
          currentAnalysis={currentAnalysis}
          setCurrentAnalysis={setCurrentAnalysis}
        />
      </div>
      {showNav && <Nav cur={cur} go={go} />}
    </div>
  );
}
