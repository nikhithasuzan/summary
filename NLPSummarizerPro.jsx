import { useState, useEffect, useRef, useCallback } from "react";

const PARTICLE_COUNT = 55;

function useParticles() {
  const [particles] = useState(() =>
    Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2.5 + 0.5,
      speed: Math.random() * 0.015 + 0.005,
      drift: (Math.random() - 0.5) * 0.008,
      opacity: Math.random() * 0.5 + 0.1,
      color: ["#818cf8","#a78bfa","#22d3ee","#6366f1","#c084fc"][Math.floor(Math.random()*5)],
    }))
  );
  const [positions, setPositions] = useState(() => particles.map(p => ({ x: p.x, y: p.y })));
  const animRef = useRef();
  const posRef = useRef(positions);

  useEffect(() => {
    const animate = () => {
      posRef.current = posRef.current.map((pos, i) => {
        let ny = pos.y - particles[i].speed;
        let nx = pos.x + particles[i].drift;
        if (ny < -2) ny = 102;
        if (nx < -2) nx = 102;
        if (nx > 102) nx = -2;
        return { x: nx, y: ny };
      });
      setPositions([...posRef.current]);
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [particles]);

  return { particles, positions };
}

function ParticleField() {
  const { particles, positions } = useParticles();
  return (
    <div style={{ position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden" }}>
      {particles.map((p, i) => (
        <div key={p.id} style={{
          position:"absolute",
          left:`${positions[i].x}%`,
          top:`${positions[i].y}%`,
          width:p.size,
          height:p.size,
          borderRadius:"50%",
          background:p.color,
          opacity:p.opacity,
          boxShadow:`0 0 ${p.size*3}px ${p.color}`,
          transition:"none",
        }}/>
      ))}
    </div>
  );
}

const SUMMARY_MODES = [
  { id:"short", label:"Short Summary", icon:"⚡", desc:"Concise 2-3 sentence overview" },
  { id:"detailed", label:"Detailed Summary", icon:"📋", desc:"Comprehensive breakdown" },
  { id:"bullets", label:"Bullet Points", icon:"•", desc:"Key points as a list" },
  { id:"insights", label:"Key Insights", icon:"💡", desc:"Important takeaways" },
  { id:"academic", label:"Academic Mode", icon:"🎓", desc:"Scholarly tone & structure" },
  { id:"simple", label:"Simple Language", icon:"🌱", desc:"Easy-to-understand version" },
];

const NAV_ITEMS = [
  { id:"dashboard", icon:"⊞", label:"Dashboard" },
  { id:"summarize", icon:"✦", label:"Summarize" },
  { id:"history", icon:"⏱", label:"History" },
  { id:"analytics", icon:"◈", label:"Analytics" },
  { id:"settings", icon:"⚙", label:"Settings" },
];

const STATS = [
  { label:"Total Summaries", value:"2,847", delta:"+12%", color:"#818cf8" },
  { label:"Words Processed", value:"1.2M", delta:"+8%", color:"#22d3ee" },
  { label:"Time Saved", value:"340h", delta:"+23%", color:"#a78bfa" },
  { label:"AI Accuracy", value:"98.4%", delta:"+0.3%", color:"#34d399" },
];



const TESTIMONIALS = [
  { name:"Dr. Sarah Chen", role:"Research Scientist, MIT", text:"NLP Summarizer Pro has transformed how I process academic papers. What used to take hours now takes seconds.", avatar:"SC" },
  { name:"Marcus Thompson", role:"Content Strategist", text:"The AI accuracy is remarkable. The summaries capture nuance I didn't expect from any automated tool.", avatar:"MT" },
  { name:"Priya Patel", role:"PhD Student", text:"Academic Mode is a game-changer. It maintains scholarly rigor while making dense text accessible.", avatar:"PP" },
];

const PRICING = [
  { name:"Starter", price:"Free", features:["5 summaries/day","Basic modes","Copy & share","500 words max"], highlight:false },
  { name:"Pro", price:"$12", features:["Unlimited summaries","All 6 AI modes","PDF export","100K words/summary","Priority processing","API access"], highlight:true },
  { name:"Enterprise", price:"Custom", features:["Team workspace","Custom AI models","SSO & security","Dedicated support","SLA guarantee","White-label option"], highlight:false },
];

const FAQS = [
  { q:"How accurate is the AI summarization?", a:"Our models achieve 98.4% accuracy on benchmark datasets, trained on diverse multilingual corpora." },
  { q:"What file formats are supported?", a:"We support .txt, .pdf, .docx, and direct text paste. PDF up to 50MB." },
  { q:"Is my data private?", a:"Yes. All text is processed ephemerally and never stored or used for training without consent." },
  { q:"Can I use the API?", a:"Pro and Enterprise plans include full API access with detailed documentation." },
];

function formatTimeAgo(ts) {
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff/60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff/3600)}h ago`;
  return `${Math.floor(diff/86400)}d ago`;
}

({ children, style={}, className="" }) {
  return (
    <div className={className} style={{
      background:"rgba(15,15,35,0.7)",
      backdropFilter:"blur(20px)",
      WebkitBackdropFilter:"blur(20px)",
      border:"1px solid rgba(129,140,248,0.15)",
      borderRadius:16,
      ...style,
    }}>
      {children}
    </div>
  );
}

function GlowButton({ children, onClick, variant="primary", style={}, disabled=false }) {
  const base = {
    padding:"10px 22px",
    borderRadius:10,
    border:"none",
    cursor:disabled?"not-allowed":"pointer",
    fontFamily:"'Syne', sans-serif",
    fontWeight:600,
    fontSize:14,
    transition:"all 0.2s",
    opacity:disabled?0.5:1,
    ...style,
  };
  if (variant==="primary") return (
    <button onClick={onClick} disabled={disabled} style={{
      ...base,
      background:"linear-gradient(135deg,#6366f1,#8b5cf6)",
      color:"#fff",
      boxShadow:"0 0 20px rgba(99,102,241,0.4)",
    }}
    onMouseEnter={e=>{if(!disabled)e.target.style.boxShadow="0 0 32px rgba(99,102,241,0.7)"}}
    onMouseLeave={e=>{e.target.style.boxShadow="0 0 20px rgba(99,102,241,0.4)"}}
    >{children}</button>
  );
  if (variant==="cyan") return (
    <button onClick={onClick} disabled={disabled} style={{
      ...base,
      background:"linear-gradient(135deg,#0891b2,#22d3ee)",
      color:"#fff",
      boxShadow:"0 0 20px rgba(34,211,238,0.3)",
    }}
    onMouseEnter={e=>{if(!disabled)e.target.style.boxShadow="0 0 32px rgba(34,211,238,0.6)"}}
    onMouseLeave={e=>{e.target.style.boxShadow="0 0 20px rgba(34,211,238,0.3)"}}
    >{children}</button>
  );
  return (
    <button onClick={onClick} disabled={disabled} style={{
      ...base,
      background:"rgba(129,140,248,0.08)",
      color:"#a5b4fc",
      border:"1px solid rgba(129,140,248,0.25)",
    }}
    onMouseEnter={e=>{if(!disabled){e.target.style.background="rgba(129,140,248,0.15)"}}}
    onMouseLeave={e=>{e.target.style.background="rgba(129,140,248,0.08)"}}
    >{children}</button>
  );
}

function SentimentBadge({ sentiment }) {
  const map = { Positive:["#34d399","rgba(52,211,153,0.15)"], Neutral:["#94a3b8","rgba(148,163,184,0.15)"], Negative:["#f87171","rgba(248,113,113,0.15)"] };
  const [color, bg] = map[sentiment] || map.Neutral;
  return <span style={{ background:bg, color, padding:"2px 10px", borderRadius:20, fontSize:11, fontWeight:600 }}>{sentiment}</span>;
}

function LoadingDots() {
  return (
    <span style={{ display:"inline-flex", gap:4, alignItems:"center" }}>
      {[0,1,2].map(i=>(
        <span key={i} style={{
          width:6, height:6, borderRadius:"50%",
          background:"linear-gradient(135deg,#818cf8,#22d3ee)",
          display:"inline-block",
          animation:`bounce 1.2s ease-in-out ${i*0.2}s infinite`,
        }}/>
      ))}
      <style>{`@keyframes bounce{0%,80%,100%{transform:scale(0)}40%{transform:scale(1)}}`}</style>
    </span>
  );
}

function TypewriterText({ text }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    setDisplayed("");
    let i = 0;
    const id = setInterval(() => {
      if (i < text.length) { setDisplayed(text.slice(0, i+1)); i++; }
      else clearInterval(id);
    }, 12);
    return () => clearInterval(id);
  }, [text]);
  return <span>{displayed}</span>;
}

// ─── LANDING PAGE ────────────────────────────────────────────────────────────
function LandingPage({ onEnter }) {
  const [faqOpen, setFaqOpen] = useState(null);

  return (
    <div style={{ color:"#e2e8f0", fontFamily:"'Syne', sans-serif", position:"relative", zIndex:1 }}>
      {/* Navbar */}
      <nav style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"20px 48px", borderBottom:"1px solid rgba(129,140,248,0.1)", position:"sticky", top:0, zIndex:100, background:"rgba(5,5,20,0.85)", backdropFilter:"blur(20px)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32, height:32, borderRadius:8, background:"linear-gradient(135deg,#6366f1,#22d3ee)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>✦</div>
          <span style={{ fontWeight:800, fontSize:18, background:"linear-gradient(90deg,#818cf8,#22d3ee)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>NLP Summarizer Pro</span>
        </div>
        <div style={{ display:"flex", gap:32, fontSize:14, color:"#94a3b8" }}>
          {["Features","Pricing","About","Blog"].map(item=>(
            <span key={item} style={{ cursor:"pointer" }} onMouseEnter={e=>e.target.style.color="#a5b4fc"} onMouseLeave={e=>e.target.style.color="#94a3b8"}>{item}</span>
          ))}
        </div>
        <GlowButton onClick={onEnter} variant="primary">Launch App →</GlowButton>
      </nav>

      {/* Hero */}
      <section style={{ textAlign:"center", padding:"100px 48px 80px", maxWidth:900, margin:"0 auto" }}>
        <div style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(99,102,241,0.1)", border:"1px solid rgba(99,102,241,0.25)", borderRadius:20, padding:"6px 16px", fontSize:12, color:"#a5b4fc", marginBottom:32 }}>
          <span style={{ width:6, height:6, borderRadius:"50%", background:"#22d3ee", display:"inline-block", animation:"pulse 2s infinite" }}/>
          Powered by Claude AI · v3.0 <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
        </div>
        <h1 style={{ fontSize:"clamp(42px,6vw,78px)", fontWeight:900, lineHeight:1.1, margin:"0 0 24px", letterSpacing:"-2px" }}>
          Summarize Anything{" "}
          <span style={{ background:"linear-gradient(135deg,#818cf8,#22d3ee,#a78bfa)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Instantly</span>
          <br/>with AI
        </h1>
        <p style={{ fontSize:18, color:"#94a3b8", maxWidth:600, margin:"0 auto 40px", lineHeight:1.7 }}>
          Transform dense documents, papers, and articles into clear, intelligent summaries in seconds. Six AI modes. Zero effort.
        </p>
        <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
          <GlowButton onClick={onEnter} variant="primary" style={{ fontSize:16, padding:"14px 36px" }}>Start Summarizing Free →</GlowButton>
          <GlowButton variant="ghost" style={{ fontSize:16, padding:"14px 36px" }}>Watch Demo ▶</GlowButton>
        </div>
        {/* Hero visual */}
        <div style={{ marginTop:64, position:"relative" }}>
          <GlassCard style={{ padding:32, textAlign:"left", maxWidth:700, margin:"0 auto", border:"1px solid rgba(99,102,241,0.3)" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20, borderBottom:"1px solid rgba(129,140,248,0.1)", paddingBottom:16 }}>
              <div style={{ width:10, height:10, borderRadius:"50%", background:"#ef4444" }}/>
              <div style={{ width:10, height:10, borderRadius:"50%", background:"#f59e0b" }}/>
              <div style={{ width:10, height:10, borderRadius:"50%", background:"#22c55e" }}/>
              <span style={{ marginLeft:"auto", fontSize:12, color:"#475569" }}>nlp-summarizer.ai</span>
            </div>
            <div style={{ fontSize:13, color:"#64748b", marginBottom:12 }}>INPUT TEXT</div>
            <p style={{ fontSize:14, color:"#94a3b8", lineHeight:1.7, marginBottom:20, padding:12, background:"rgba(15,23,42,0.5)", borderRadius:8, border:"1px solid rgba(129,140,248,0.1)" }}>
              "The transformer architecture, introduced in 'Attention Is All You Need' (2017), revolutionized natural language processing by replacing recurrent networks with self-attention mechanisms, enabling parallelization and capturing long-range dependencies more effectively..."
            </p>
            <div style={{ fontSize:13, color:"#22d3ee", marginBottom:12 }}>✦ AI SUMMARY · BULLET POINTS MODE</div>
            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
              {["Transformers (2017) replaced recurrent networks with self-attention","Enables parallel processing of sequences","Captures long-range text dependencies more effectively","Foundation for modern LLMs like GPT, BERT, Claude"].map((pt,i)=>(
                <div key={i} style={{ display:"flex", gap:10, fontSize:14, color:"#e2e8f0", alignItems:"flex-start" }}>
                  <span style={{ color:"#818cf8", marginTop:2 }}>▸</span>{pt}
                </div>
              ))}
            </div>
          </GlassCard>
          <div style={{ position:"absolute", top:-20, right:"-5%", width:120, height:120, borderRadius:"50%", background:"radial-gradient(circle,rgba(99,102,241,0.3),transparent)", filter:"blur(20px)", pointerEvents:"none" }}/>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding:"80px 48px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <div style={{ fontSize:12, color:"#818cf8", letterSpacing:3, marginBottom:12 }}>CAPABILITIES</div>
          <h2 style={{ fontSize:42, fontWeight:800, margin:0, letterSpacing:-1 }}>Built for Every Use Case</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24 }}>
          {[
            { icon:"🧠", title:"6 AI Summary Modes", desc:"From academic to simple language — choose the mode that fits your audience and purpose." },
            { icon:"🔍", title:"Keyword Extraction", desc:"Automatically identifies and highlights the most important terms and concepts in your text." },
            { icon:"❤️", title:"Sentiment Analysis", desc:"Understand the emotional tone and bias of any document in real time." },
            { icon:"⏱️", title:"Reading Time Estimate", desc:"Know exactly how long the original and summary take to read before you dive in." },
            { icon:"🌍", title:"Language Detection", desc:"Supports 50+ languages with automatic detection and cross-lingual summarization." },
            { icon:"📄", title:"PDF & File Upload", desc:"Drag and drop .txt or .pdf files directly — no conversion needed." },
          ].map(f=>(
            <GlassCard key={f.title} style={{ padding:28 }}>
              <div style={{ fontSize:32, marginBottom:16 }}>{f.icon}</div>
              <h3 style={{ margin:"0 0 10px", fontSize:18, fontWeight:700, color:"#e2e8f0" }}>{f.title}</h3>
              <p style={{ margin:0, fontSize:14, color:"#64748b", lineHeight:1.7 }}>{f.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding:"80px 48px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <div style={{ fontSize:12, color:"#818cf8", letterSpacing:3, marginBottom:12 }}>TESTIMONIALS</div>
          <h2 style={{ fontSize:42, fontWeight:800, margin:0, letterSpacing:-1 }}>Loved by Researchers & Writers</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:24 }}>
          {TESTIMONIALS.map(t=>(
            <GlassCard key={t.name} style={{ padding:28 }}>
              <div style={{ display:"flex", gap:4, marginBottom:16 }}>
                {[1,2,3,4,5].map(s=><span key={s} style={{ color:"#f59e0b", fontSize:16 }}>★</span>)}
              </div>
              <p style={{ fontSize:15, color:"#94a3b8", lineHeight:1.7, margin:"0 0 24px", fontStyle:"italic" }}>"{t.text}"</p>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:40, height:40, borderRadius:"50%", background:"linear-gradient(135deg,#6366f1,#22d3ee)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:"#fff" }}>{t.avatar}</div>
                <div>
                  <div style={{ fontSize:14, fontWeight:600, color:"#e2e8f0" }}>{t.name}</div>
                  <div style={{ fontSize:12, color:"#64748b" }}>{t.role}</div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section style={{ padding:"80px 48px", maxWidth:1100, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:56 }}>
          <div style={{ fontSize:12, color:"#818cf8", letterSpacing:3, marginBottom:12 }}>PRICING</div>
          <h2 style={{ fontSize:42, fontWeight:800, margin:0, letterSpacing:-1 }}>Simple, Transparent Pricing</h2>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:24 }}>
          {PRICING.map(p=>(
            <GlassCard key={p.name} style={{ padding:32, border:p.highlight?"1px solid rgba(99,102,241,0.6)":"1px solid rgba(129,140,248,0.1)", position:"relative" }}>
              {p.highlight&&<div style={{ position:"absolute", top:-12, left:"50%", transform:"translateX(-50%)", background:"linear-gradient(135deg,#6366f1,#8b5cf6)", padding:"4px 16px", borderRadius:20, fontSize:11, fontWeight:700, whiteSpace:"nowrap" }}>MOST POPULAR</div>}
              <div style={{ fontSize:13, color:"#818cf8", marginBottom:8 }}>{p.name.toUpperCase()}</div>
              <div style={{ fontSize:48, fontWeight:900, margin:"0 0 4px", color:"#e2e8f0" }}>{p.price}<span style={{ fontSize:16, color:"#64748b" }}>{p.price!=="Free"&&p.price!=="Custom"?"/mo":""}</span></div>
              <div style={{ height:1, background:"rgba(129,140,248,0.1)", margin:"24px 0" }}/>
              {p.features.map(f=>(
                <div key={f} style={{ display:"flex", gap:10, alignItems:"center", marginBottom:12, fontSize:14, color:"#94a3b8" }}>
                  <span style={{ color:"#22d3ee" }}>✓</span>{f}
                </div>
              ))}
              <GlowButton onClick={onEnter} variant={p.highlight?"primary":"ghost"} style={{ width:"100%", marginTop:24, justifyContent:"center", display:"block" }}>
                {p.price==="Custom"?"Contact Sales":"Get Started"}
              </GlowButton>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding:"80px 48px", maxWidth:700, margin:"0 auto" }}>
        <div style={{ textAlign:"center", marginBottom:48 }}>
          <div style={{ fontSize:12, color:"#818cf8", letterSpacing:3, marginBottom:12 }}>FAQ</div>
          <h2 style={{ fontSize:42, fontWeight:800, margin:0, letterSpacing:-1 }}>Common Questions</h2>
        </div>
        {FAQS.map((faq,i)=>(
          <GlassCard key={i} style={{ marginBottom:12, overflow:"hidden" }}>
            <div onClick={()=>setFaqOpen(faqOpen===i?null:i)} style={{ padding:"18px 24px", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <span style={{ fontSize:15, fontWeight:600, color:"#e2e8f0" }}>{faq.q}</span>
              <span style={{ color:"#818cf8", transition:"transform 0.2s", transform:faqOpen===i?"rotate(180deg)":"none" }}>▾</span>
            </div>
            {faqOpen===i&&<div style={{ padding:"0 24px 18px", fontSize:14, color:"#64748b", lineHeight:1.7 }}>{faq.a}</div>}
          </GlassCard>
        ))}
      </section>

      {/* CTA Banner */}
      <section style={{ padding:"80px 48px", textAlign:"center" }}>
        <GlassCard style={{ maxWidth:700, margin:"0 auto", padding:"56px 48px", border:"1px solid rgba(99,102,241,0.3)", background:"linear-gradient(135deg,rgba(99,102,241,0.15),rgba(34,211,238,0.08))" }}>
          <h2 style={{ fontSize:42, fontWeight:900, margin:"0 0 16px", letterSpacing:-1 }}>Start Summarizing Today</h2>
          <p style={{ color:"#64748b", fontSize:16, margin:"0 0 32px" }}>No credit card. No setup. Just intelligence.</p>
          <GlowButton onClick={onEnter} variant="primary" style={{ fontSize:17, padding:"16px 48px" }}>Launch the App →</GlowButton>
        </GlassCard>
      </section>

      {/* Footer */}
      <footer style={{ padding:"40px 48px", borderTop:"1px solid rgba(129,140,248,0.1)", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16, fontSize:13, color:"#475569" }}>
        <span>© 2026 NLP Summarizer Pro. All rights reserved.</span>
        <div style={{ display:"flex", gap:24 }}>
          {["Twitter","GitHub","LinkedIn","Discord"].map(s=>(
            <span key={s} style={{ cursor:"pointer" }} onMouseEnter={e=>e.target.style.color="#818cf8"} onMouseLeave={e=>e.target.style.color="#475569"}>{s}</span>
          ))}
        </div>
      </footer>
    </div>
  );
}

// ─── MAIN APP DASHBOARD ──────────────────────────────────────────────────────
function AppDashboard({ onBack }) {
  const [activeNav, setActiveNav] = useState("summarize");
  const [inputText, setInputText] = useState("");
  const [selectedMode, setSelectedMode] = useState("short");
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [darkMode] = useState(true);
  const [history, setHistory] = useState([]);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([{ role:"ai", text:"Hi! I'm your AI assistant. Ask me anything about summarization or NLP." }]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const fileRef = useRef();

  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const readingTime = Math.ceil(wordCount / 200);

  const buildPrompt = () => {
    const modeLabel = SUMMARY_MODES.find(m=>m.id===selectedMode)?.label;
    return `You are an expert NLP summarization AI. Analyze the following text and provide:

1. **SUMMARY** (in "${modeLabel}" style):
${selectedMode==="bullets"?"- Use bullet points starting with •":""}
${selectedMode==="simple"?"- Use simple, clear language a 10-year-old can understand":""}
${selectedMode==="academic"?"- Use formal academic language with proper structure":""}
${selectedMode==="insights"?"- Focus on actionable insights and key takeaways":""}
${selectedMode==="detailed"?"- Provide a thorough, multi-paragraph breakdown":""}
${selectedMode==="short"?"- Keep it to 2-3 concise sentences":""}

2. **KEYWORDS**: List 5-8 most important keywords, comma-separated.

3. **SENTIMENT**: One word only: Positive, Negative, or Neutral.

4. **HIGHLIGHT**: One most important sentence from the original text (exact quote).

Format your response EXACTLY as:
SUMMARY:
[your summary here]

KEYWORDS:
[keywords here]

SENTIMENT:
[one word]

HIGHLIGHT:
[sentence]

Text to analyze:
"${inputText.slice(0,3000)}"`;
  };

  const handleSummarize = async () => {
    if (!inputText.trim() || loading) return;
    setLoading(true); setSummary(null); setError(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:1000,
          messages:[{ role:"user", content:buildPrompt() }],
        }),
      });
      const data = await res.json();
      const text = data.content?.[0]?.text || "";
      const parse = (label) => {
        const match = text.match(new RegExp(`${label}:\\n([\\s\\S]*?)(?=\\n[A-Z]+:|$)`));
        return match?.[1]?.trim() || "";
      };
      const newSummary = {
        text: parse("SUMMARY"),
        keywords: parse("KEYWORDS").split(",").map(k=>k.trim()).filter(Boolean),
        sentiment: parse("SENTIMENT"),
        highlight: parse("HIGHLIGHT"),
        mode: SUMMARY_MODES.find(m=>m.id===selectedMode)?.label,
        wordCount, readingTime,
        summaryWords: parse("SUMMARY").split(/\s+/).length,
      };
      setSummary(newSummary);
      const snippet = inputText.trim().split(/\s+/).slice(0,6).join(" ");
      const title = snippet.length > 40 ? snippet.slice(0,40)+"…" : snippet+"…";
      setHistory(prev => [{
        id: Date.now(),
        title,
        mode: newSummary.mode,
        words: wordCount,
        sentiment: newSummary.sentiment,
        timestamp: Date.now(),
        summaryText: newSummary.text,
        keywords: newSummary.keywords,
        highlight: newSummary.highlight,
      }, ...prev]);
    } catch(e) {
      setError("Connection error. Please try again.");
    }
    setLoading(false);
  };

  const handleCopy = () => {
    if (!summary) return;
    navigator.clipboard.writeText(summary.text);
    setCopied(true);
    setTimeout(()=>setCopied(false), 2000);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.name.endsWith(".txt")) {
      const reader = new FileReader();
      reader.onload = ev => setInputText(ev.target.result);
      reader.readAsText(file);
    } else {
      setError("PDF parsing requires backend integration. Please paste text directly.");
    }
  };

  const handleChat = async () => {
    if (!chatInput.trim() || chatLoading) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    setChatMessages(prev=>[...prev,{role:"user",text:userMsg}]);
    setChatLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:300,
          messages:[{role:"user",content:`You are a helpful AI assistant for an NLP summarization tool. Be concise. User question: ${userMsg}${summary?`\n\nContext: A summary was just generated: "${summary.text.slice(0,200)}..."`:""}`}],
        }),
      });
      const data = await res.json();
      setChatMessages(prev=>[...prev,{role:"ai",text:data.content?.[0]?.text||"I'm here to help!"}]);
    } catch { setChatMessages(prev=>[...prev,{role:"ai",text:"Sorry, I ran into an error."}]); }
    setChatLoading(false);
  };

  const sidebar = (
    <div style={{ width:220, minWidth:220, height:"100vh", background:"rgba(5,5,20,0.95)", borderRight:"1px solid rgba(129,140,248,0.1)", display:"flex", flexDirection:"column", padding:"20px 12px", position:"sticky", top:0 }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 12px", marginBottom:32 }}>
        <div style={{ width:28, height:28, borderRadius:7, background:"linear-gradient(135deg,#6366f1,#22d3ee)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13 }}>✦</div>
        <span style={{ fontWeight:800, fontSize:14, background:"linear-gradient(90deg,#818cf8,#22d3ee)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>NLP Pro</span>
      </div>
      {NAV_ITEMS.map(item=>(
        <button key={item.id} onClick={()=>setActiveNav(item.id)} style={{
          display:"flex", alignItems:"center", gap:10, padding:"10px 14px", borderRadius:10, border:"none", cursor:"pointer", width:"100%", textAlign:"left", marginBottom:4, transition:"all 0.2s",
          background:activeNav===item.id?"rgba(99,102,241,0.15)":"transparent",
          color:activeNav===item.id?"#a5b4fc":"#64748b",
        }}>
          <span style={{ fontSize:16 }}>{item.icon}</span>
          <span style={{ fontSize:14, fontWeight:activeNav===item.id?600:400 }}>{item.label}</span>
          {item.id==="history"&&history.length>0&&(
            <span style={{ marginLeft:"auto", background:"rgba(99,102,241,0.3)", color:"#a5b4fc", fontSize:10, fontWeight:700, padding:"2px 7px", borderRadius:10 }}>{history.length}</span>
          )}
          {activeNav===item.id&&item.id!=="history"&&<span style={{ marginLeft:"auto", width:3, height:18, borderRadius:2, background:"#818cf8" }}/>}
          {activeNav===item.id&&item.id==="history"&&history.length===0&&<span style={{ marginLeft:"auto", width:3, height:18, borderRadius:2, background:"#818cf8" }}/>}
        </button>
      ))}
      <div style={{ marginTop:"auto" }}>
        <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:8, padding:"10px 14px", borderRadius:10, border:"none", cursor:"pointer", background:"transparent", color:"#475569", fontSize:13, width:"100%" }}>
          ← Back to Home
        </button>
      </div>
    </div>
  );

  const topbar = (
    <div style={{ height:60, borderBottom:"1px solid rgba(129,140,248,0.1)", display:"flex", alignItems:"center", padding:"0 28px", gap:16, background:"rgba(5,5,20,0.95)", position:"sticky", top:0, zIndex:50 }}>
      <div style={{ flex:1, display:"flex", alignItems:"center", gap:10, background:"rgba(15,23,42,0.6)", borderRadius:10, padding:"8px 16px", border:"1px solid rgba(129,140,248,0.1)" }}>
        <span style={{ color:"#475569" }}>🔍</span>
        <input placeholder="Search summaries, history..." style={{ background:"transparent", border:"none", outline:"none", color:"#94a3b8", fontSize:14, flex:1, fontFamily:"'Syne',sans-serif" }}/>
      </div>
      <GlowButton onClick={()=>setChatOpen(!chatOpen)} variant="ghost" style={{ padding:"8px 14px", fontSize:13 }}>💬 AI Chat</GlowButton>
      <div style={{ width:36, height:36, borderRadius:"50%", background:"linear-gradient(135deg,#6366f1,#22d3ee)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, cursor:"pointer" }}>U</div>
    </div>
  );

  const renderDashboard = () => (
    <div style={{ padding:28 }}>
      <h1 style={{ fontSize:26, fontWeight:800, margin:"0 0 24px", letterSpacing:-0.5 }}>Dashboard Overview</h1>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16, marginBottom:32 }}>
        {STATS.map(s=>(
          <GlassCard key={s.label} style={{ padding:20 }}>
            <div style={{ fontSize:12, color:"#64748b", marginBottom:8 }}>{s.label}</div>
            <div style={{ fontSize:28, fontWeight:800, color:s.color, marginBottom:4 }}>{s.value}</div>
            <div style={{ fontSize:12, color:"#22d3ee" }}>↑ {s.delta} this month</div>
          </GlassCard>
        ))}
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        <GlassCard style={{ padding:24 }}>
          <h3 style={{ margin:"0 0 16px", fontSize:16, color:"#94a3b8" }}>Recent Activity</h3>
          {history.length===0?(
            <div style={{ textAlign:"center", padding:"24px 0", color:"#475569", fontSize:14 }}>
              No summaries yet. <span style={{ color:"#818cf8", cursor:"pointer" }} onClick={()=>setActiveNav("summarize")}>Summarize something →</span>
            </div>
          ):(
            history.slice(0,4).map((h,i)=>(
              <div key={h.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom:i<Math.min(history.length,4)-1?"1px solid rgba(129,140,248,0.08)":"none" }}>
                <div style={{ width:34, height:34, borderRadius:8, background:"rgba(99,102,241,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:14, flexShrink:0 }}>📄</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:13, fontWeight:600, color:"#e2e8f0", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{h.title}</div>
                  <div style={{ fontSize:11, color:"#475569" }}>{h.mode} · {h.words} words</div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4 }}>
                  <SentimentBadge sentiment={h.sentiment}/>
                  <span style={{ fontSize:10, color:"#475569" }}>{formatTimeAgo(h.timestamp)}</span>
                </div>
              </div>
            ))
          )}
        </GlassCard>
        <GlassCard style={{ padding:24 }}>
          <h3 style={{ margin:"0 0 16px", fontSize:16, color:"#94a3b8" }}>AI Mode Usage</h3>
          {SUMMARY_MODES.map((m,i)=>{
            const pct = [62,48,71,39,25,33][i];
            return (
              <div key={m.id} style={{ marginBottom:14 }}>
                <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, marginBottom:5 }}>
                  <span style={{ color:"#94a3b8" }}>{m.icon} {m.label}</span>
                  <span style={{ color:"#818cf8" }}>{pct}%</span>
                </div>
                <div style={{ height:4, borderRadius:4, background:"rgba(129,140,248,0.1)", overflow:"hidden" }}>
                  <div style={{ height:"100%", width:`${pct}%`, borderRadius:4, background:`linear-gradient(90deg,#6366f1,#22d3ee)` }}/>
                </div>
              </div>
            );
          })}
        </GlassCard>
      </div>
    </div>
  );

  const renderSummarize = () => (
    <div style={{ padding:28, maxWidth:900, margin:"0 auto" }}>
      <h1 style={{ fontSize:26, fontWeight:800, margin:"0 0 8px", letterSpacing:-0.5 }}>Summarize Text</h1>
      <p style={{ color:"#64748b", marginBottom:28, fontSize:14 }}>Paste text, upload a file, and choose your AI mode.</p>
      {/* Mode selector */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))", gap:10, marginBottom:24 }}>
        {SUMMARY_MODES.map(m=>(
          <button key={m.id} onClick={()=>setSelectedMode(m.id)} style={{
            padding:"12px 10px", borderRadius:10, border:`1px solid ${selectedMode===m.id?"rgba(99,102,241,0.6)":"rgba(129,140,248,0.1)"}`,
            background:selectedMode===m.id?"rgba(99,102,241,0.15)":"rgba(15,23,42,0.5)",
            cursor:"pointer", textAlign:"left", transition:"all 0.15s",
          }}>
            <div style={{ fontSize:18, marginBottom:4 }}>{m.icon}</div>
            <div style={{ fontSize:12, fontWeight:600, color:selectedMode===m.id?"#a5b4fc":"#94a3b8" }}>{m.label}</div>
            <div style={{ fontSize:10, color:"#475569", marginTop:2 }}>{m.desc}</div>
          </button>
        ))}
      </div>
      {/* Input area */}
      <GlassCard style={{ marginBottom:20, overflow:"hidden" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 16px", borderBottom:"1px solid rgba(129,140,248,0.1)" }}>
          <span style={{ fontSize:12, color:"#64748b" }}>INPUT · {wordCount} words · ~{readingTime} min read</span>
          <div style={{ display:"flex", gap:8 }}>
            <input type="file" ref={fileRef} onChange={handleFileUpload} accept=".txt,.pdf" style={{ display:"none" }}/>
            <GlowButton variant="ghost" onClick={()=>fileRef.current?.click()} style={{ padding:"5px 12px", fontSize:12 }}>📎 Upload File</GlowButton>
            <GlowButton variant="ghost" onClick={()=>setInputText("")} style={{ padding:"5px 12px", fontSize:12 }}>Clear</GlowButton>
          </div>
        </div>
        <textarea
          value={inputText}
          onChange={e=>setInputText(e.target.value)}
          placeholder="Paste your article, research paper, or any text here…"
          style={{
            width:"100%", minHeight:220, padding:"16px", border:"none", outline:"none", resize:"vertical",
            background:"transparent", color:"#e2e8f0", fontSize:14, lineHeight:1.8,
            fontFamily:"'Syne',sans-serif", boxSizing:"border-box",
          }}
        />
      </GlassCard>
      {error&&<div style={{ padding:"12px 16px", background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.3)", borderRadius:10, color:"#fca5a5", fontSize:13, marginBottom:16 }}>{error}</div>}
      <div style={{ display:"flex", gap:12, marginBottom:32 }}>
        <GlowButton variant="primary" onClick={handleSummarize} disabled={!inputText.trim()||loading} style={{ fontSize:15, padding:"12px 32px" }}>
          {loading?<span style={{ display:"flex", alignItems:"center", gap:8 }}>Processing <LoadingDots/></span>:"✦ Summarize Now"}
        </GlowButton>
        <GlowButton variant="cyan" onClick={()=>setInputText(`The transformer architecture, introduced in the landmark paper "Attention Is All You Need" by Vaswani et al. in 2017, fundamentally revolutionized the field of natural language processing. Prior to transformers, sequence-to-sequence models relied heavily on recurrent neural networks (RNNs) and long short-term memory (LSTM) networks, which processed text sequentially and struggled with long-range dependencies. The transformer's key innovation was the self-attention mechanism, which allows the model to weigh the relevance of each word in the sequence against every other word simultaneously, enabling highly parallelized computation. This architectural shift made it possible to train models on unprecedented scales of data and compute. The transformer became the foundation for a new generation of large language models including BERT, GPT, T5, and Claude — models that have since achieved human-level or superhuman performance on dozens of language benchmarks, from question answering and translation to code generation and creative writing.`)} style={{ fontSize:15, padding:"12px 24px" }}>Load Sample</GlowButton>
      </div>
      {/* Summary output */}
      {summary&&(
        <div style={{ animation:"fadeInUp 0.4s ease" }}>
          <style>{`@keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
          <GlassCard style={{ border:"1px solid rgba(99,102,241,0.3)", overflow:"hidden" }}>
            <div style={{ padding:"14px 20px", borderBottom:"1px solid rgba(129,140,248,0.1)", display:"flex", alignItems:"center", justifyContent:"space-between", background:"rgba(99,102,241,0.08)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ fontSize:16 }}>{SUMMARY_MODES.find(m=>m.label===summary.mode)?.icon}</span>
                <span style={{ fontSize:13, fontWeight:700, color:"#a5b4fc" }}>{summary.mode}</span>
                <SentimentBadge sentiment={summary.sentiment}/>
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <GlowButton variant="ghost" onClick={handleCopy} style={{ padding:"5px 12px", fontSize:12 }}>{copied?"✓ Copied":"Copy"}</GlowButton>
                <GlowButton variant="ghost" onClick={handleSummarize} style={{ padding:"5px 12px", fontSize:12 }}>↻ Regenerate</GlowButton>
                <GlowButton variant="ghost" style={{ padding:"5px 12px", fontSize:12 }}>⬇ Export</GlowButton>
                <GlowButton variant="ghost" style={{ padding:"5px 12px", fontSize:12 }}>↗ Share</GlowButton>
              </div>
            </div>
            <div style={{ padding:24 }}>
              <div style={{ fontSize:15, color:"#e2e8f0", lineHeight:1.9, marginBottom:24, whiteSpace:"pre-wrap" }}>
                <TypewriterText text={summary.text}/>
              </div>
              {summary.highlight&&(
                <div style={{ padding:"12px 16px", background:"rgba(34,211,238,0.07)", border:"1px solid rgba(34,211,238,0.2)", borderLeft:"3px solid #22d3ee", borderRadius:8, marginBottom:20, fontSize:14, color:"#94a3b8", fontStyle:"italic" }}>
                  ✦ Key sentence: "{summary.highlight}"
                </div>
              )}
              <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:20 }}>
                {summary.keywords.map(kw=>(
                  <span key={kw} style={{ background:"rgba(99,102,241,0.12)", border:"1px solid rgba(99,102,241,0.25)", borderRadius:20, padding:"4px 12px", fontSize:12, color:"#a5b4fc" }}>{kw}</span>
                ))}
              </div>
              <div style={{ display:"flex", gap:20, fontSize:12, color:"#475569", paddingTop:16, borderTop:"1px solid rgba(129,140,248,0.08)" }}>
                <span>📊 Original: {summary.wordCount} words</span>
                <span>⚡ Summary: {summary.summaryWords} words</span>
                <span>⏱ Read time: ~{summary.readingTime} min</span>
                <span>🗜 Compressed: {Math.round((1-summary.summaryWords/summary.wordCount)*100)}%</span>
              </div>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );

  const [expandedHistory, setExpandedHistory] = useState(null);

  const renderHistory = () => (
    <div style={{ padding:28 }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:24 }}>
        <div>
          <h1 style={{ fontSize:26, fontWeight:800, margin:"0 0 4px", letterSpacing:-0.5 }}>Summary History</h1>
          <p style={{ fontSize:13, color:"#475569", margin:0 }}>{history.length} {history.length===1?"entry":"entries"} saved this session</p>
        </div>
        {history.length>0&&(
          <GlowButton variant="ghost" onClick={()=>{ setHistory([]); setExpandedHistory(null); }} style={{ fontSize:12, padding:"7px 14px", color:"#f87171", border:"1px solid rgba(248,113,113,0.25)" }}>
            🗑 Clear All
          </GlowButton>
        )}
      </div>
      {history.length===0?(
        <GlassCard style={{ padding:56, textAlign:"center" }}>
          <div style={{ fontSize:48, marginBottom:16 }}>📭</div>
          <div style={{ fontSize:18, fontWeight:700, color:"#94a3b8", marginBottom:8 }}>No history yet</div>
          <div style={{ fontSize:14, color:"#475569", marginBottom:24 }}>Your summaries will appear here after you summarize text.</div>
          <GlowButton variant="primary" onClick={()=>setActiveNav("summarize")}>Go Summarize →</GlowButton>
        </GlassCard>
      ):(
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {history.map((h)=>(
            <GlassCard key={h.id} style={{ overflow:"hidden", cursor:"pointer", transition:"border 0.15s" }}
              onMouseEnter={e=>e.currentTarget.style.border="1px solid rgba(99,102,241,0.35)"}
              onMouseLeave={e=>e.currentTarget.style.border="1px solid rgba(129,140,248,0.15)"}>
              <div style={{ display:"flex", alignItems:"center", gap:16, padding:20 }} onClick={()=>setExpandedHistory(expandedHistory===h.id?null:h.id)}>
                <div style={{ width:44, height:44, borderRadius:10, background:"rgba(99,102,241,0.15)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>📄</div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:600, color:"#e2e8f0", marginBottom:4, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{h.title}</div>
                  <div style={{ fontSize:12, color:"#475569" }}>{h.mode} · {h.words} words · {formatTimeAgo(h.timestamp)}</div>
                </div>
                <SentimentBadge sentiment={h.sentiment}/>
                <span style={{ color:"#818cf8", fontSize:14, marginLeft:8, transition:"transform 0.2s", display:"inline-block", transform:expandedHistory===h.id?"rotate(180deg)":"none" }}>▾</span>
              </div>
              {expandedHistory===h.id&&(
                <div style={{ borderTop:"1px solid rgba(129,140,248,0.1)", padding:"16px 20px", background:"rgba(5,5,20,0.4)", animation:"fadeInUp 0.2s ease" }}>
                  <div style={{ fontSize:14, color:"#94a3b8", lineHeight:1.8, marginBottom:16, whiteSpace:"pre-wrap" }}>{h.summaryText}</div>
                  {h.highlight&&<div style={{ padding:"10px 14px", background:"rgba(34,211,238,0.07)", border:"1px solid rgba(34,211,238,0.2)", borderLeft:"3px solid #22d3ee", borderRadius:8, marginBottom:14, fontSize:13, color:"#94a3b8", fontStyle:"italic" }}>✦ "{h.highlight}"</div>}
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:14 }}>
                    {h.keywords.map(kw=>(
                      <span key={kw} style={{ background:"rgba(99,102,241,0.12)", border:"1px solid rgba(99,102,241,0.25)", borderRadius:20, padding:"3px 10px", fontSize:11, color:"#a5b4fc" }}>{kw}</span>
                    ))}
                  </div>
                  <div style={{ display:"flex", gap:8 }}>
                    <GlowButton variant="ghost" onClick={()=>{ navigator.clipboard.writeText(h.summaryText); }} style={{ fontSize:11, padding:"5px 12px" }}>Copy</GlowButton>
                    <GlowButton variant="ghost" onClick={()=>setHistory(prev=>prev.filter(x=>x.id!==h.id))} style={{ fontSize:11, padding:"5px 12px", color:"#f87171" }}>Delete</GlowButton>
                  </div>
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );

  const renderAnalytics = () => (
    <div style={{ padding:28 }}>
      <h1 style={{ fontSize:26, fontWeight:800, margin:"0 0 24px", letterSpacing:-0.5 }}>Analytics</h1>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:16, marginBottom:28 }}>
        {STATS.map(s=>(
          <GlassCard key={s.label} style={{ padding:20 }}>
            <div style={{ fontSize:11, color:"#64748b", marginBottom:6, letterSpacing:1 }}>{s.label.toUpperCase()}</div>
            <div style={{ fontSize:32, fontWeight:900, color:s.color }}>{s.value}</div>
            <div style={{ fontSize:12, color:"#22d3ee", marginTop:4 }}>↑ {s.delta} vs last month</div>
          </GlassCard>
        ))}
      </div>
      <GlassCard style={{ padding:24 }}>
        <h3 style={{ margin:"0 0 20px", fontSize:16, color:"#94a3b8" }}>Weekly Summary Volume</h3>
        <div style={{ display:"flex", alignItems:"flex-end", gap:8, height:120 }}>
          {[65,80,45,90,75,110,95].map((v,i)=>(
            <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
              <div style={{ width:"100%", background:`linear-gradient(180deg,#818cf8,#6366f1)`, borderRadius:"4px 4px 0 0", height:`${(v/110)*100}%`, minHeight:4, boxShadow:"0 0 8px rgba(99,102,241,0.4)" }}/>
              <span style={{ fontSize:10, color:"#475569" }}>{"SMTWTFS"[i]}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );

  const renderSettings = () => (
    <div style={{ padding:28, maxWidth:600 }}>
      <h1 style={{ fontSize:26, fontWeight:800, margin:"0 0 24px", letterSpacing:-0.5 }}>Settings</h1>
      {[
        { title:"Notifications", desc:"Receive email notifications for completed summaries", checked:true },
        { title:"Auto-save history", desc:"Automatically save all summaries to history", checked:true },
        { title:"Usage analytics", desc:"Help us improve by sharing anonymous usage data", checked:false },
      ].map(s=>(
        <GlassCard key={s.title} style={{ padding:20, marginBottom:12, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ fontSize:15, fontWeight:600, color:"#e2e8f0" }}>{s.title}</div>
            <div style={{ fontSize:12, color:"#475569", marginTop:3 }}>{s.desc}</div>
          </div>
          <div style={{ width:44, height:24, borderRadius:12, background:s.checked?"#6366f1":"rgba(129,140,248,0.1)", cursor:"pointer", position:"relative" }}>
            <div style={{ position:"absolute", top:3, left:s.checked?23:3, width:18, height:18, borderRadius:"50%", background:"#fff", transition:"left 0.2s" }}/>
          </div>
        </GlassCard>
      ))}
    </div>
  );

  return (
    <div style={{ display:"flex", height:"100vh", overflow:"hidden", fontFamily:"'Syne',sans-serif", color:"#e2e8f0", position:"relative", zIndex:1 }}>
      {sidebar}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {topbar}
        <div style={{ flex:1, overflowY:"auto" }}>
          {activeNav==="dashboard"&&renderDashboard()}
          {activeNav==="summarize"&&renderSummarize()}
          {activeNav==="history"&&renderHistory()}
          {activeNav==="analytics"&&renderAnalytics()}
          {activeNav==="settings"&&renderSettings()}
        </div>
      </div>
      {/* AI Chatbot */}
      {chatOpen&&(
        <div style={{ position:"fixed", bottom:24, right:24, width:340, zIndex:200, animation:"fadeInUp 0.3s ease" }}>
          <GlassCard style={{ border:"1px solid rgba(99,102,241,0.35)", overflow:"hidden" }}>
            <div style={{ padding:"14px 16px", borderBottom:"1px solid rgba(129,140,248,0.1)", display:"flex", justifyContent:"space-between", alignItems:"center", background:"rgba(99,102,241,0.1)" }}>
              <span style={{ fontWeight:700, fontSize:14, color:"#a5b4fc" }}>✦ AI Assistant</span>
              <button onClick={()=>setChatOpen(false)} style={{ background:"none", border:"none", color:"#64748b", cursor:"pointer", fontSize:18 }}>×</button>
            </div>
            <div style={{ height:260, overflowY:"auto", padding:16, display:"flex", flexDirection:"column", gap:10 }}>
              {chatMessages.map((m,i)=>(
                <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start" }}>
                  <div style={{
                    maxWidth:"85%", padding:"9px 13px", borderRadius:12, fontSize:13, lineHeight:1.6,
                    background:m.role==="user"?"rgba(99,102,241,0.3)":"rgba(15,23,42,0.6)",
                    color:m.role==="user"?"#c7d2fe":"#94a3b8",
                    border:`1px solid ${m.role==="user"?"rgba(99,102,241,0.25)":"rgba(129,140,248,0.1)"}`,
                  }}>{m.text}</div>
                </div>
              ))}
              {chatLoading&&<div style={{ display:"flex", justifyContent:"flex-start" }}><div style={{ padding:"9px 13px", borderRadius:12, background:"rgba(15,23,42,0.6)", border:"1px solid rgba(129,140,248,0.1)" }}><LoadingDots/></div></div>}
            </div>
            <div style={{ padding:12, borderTop:"1px solid rgba(129,140,248,0.1)", display:"flex", gap:8 }}>
              <input value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleChat()} placeholder="Ask anything…" style={{ flex:1, background:"rgba(15,23,42,0.5)", border:"1px solid rgba(129,140,248,0.15)", borderRadius:8, padding:"8px 12px", color:"#e2e8f0", fontSize:13, outline:"none", fontFamily:"'Syne',sans-serif" }}/>
              <GlowButton variant="primary" onClick={handleChat} style={{ padding:"8px 14px", fontSize:13 }}>→</GlowButton>
            </div>
          </GlassCard>
        </div>
      )}
      {!chatOpen&&(
        <button onClick={()=>setChatOpen(true)} style={{ position:"fixed", bottom:24, right:24, width:52, height:52, borderRadius:"50%", background:"linear-gradient(135deg,#6366f1,#8b5cf6)", border:"none", cursor:"pointer", boxShadow:"0 0 24px rgba(99,102,241,0.5)", color:"#fff", fontSize:22, zIndex:200, display:"flex", alignItems:"center", justifyContent:"center" }}>
          💬
        </button>
      )}
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [view, setView] = useState("landing");
  return (
    <div style={{ minHeight:"100vh", background:"#030712", fontFamily:"'Syne',sans-serif", position:"relative" }}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800;900&display=swap" rel="stylesheet"/>
      <ParticleField/>
      {/* Ambient glows */}
      <div style={{ position:"fixed", top:"10%", left:"15%", width:500, height:500, borderRadius:"50%", background:"radial-gradient(circle,rgba(99,102,241,0.07),transparent 70%)", pointerEvents:"none", zIndex:0 }}/>
      <div style={{ position:"fixed", bottom:"20%", right:"10%", width:400, height:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(34,211,238,0.06),transparent 70%)", pointerEvents:"none", zIndex:0 }}/>
      <div style={{ position:"relative", zIndex:1 }}>
        {view==="landing"
          ? <LandingPage onEnter={()=>setView("app")}/>
          : <AppDashboard onBack={()=>setView("landing")}/>
        }
      </div>
    </div>
  );
}
