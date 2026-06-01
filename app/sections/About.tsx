"use client";
export default function About() {
  const skills = [
    { icon:"🐍", name:"Python", pct:88 },
    { icon:"📱", name:"Flutter/Dart", pct:82 },
    { icon:"⚡", name:"FastAPI", pct:80 },
    { icon:"🔥", name:"Firebase", pct:78 },
    { icon:"🌐", name:"Next.js", pct:55 },
    { icon:"🤖", name:"AI APIs", pct:85 },
  ];
  const stack = ["Python","Java","Flutter/Dart","FastAPI","Firebase","Supabase","Next.js","NumPy","OpenAI API","Gemini AI","Ableton Live","Git"];
  const timeline = [
    { year:"2022 · May · Age 13", title:"Started learning guitar 🎸", desc:"Picked up my first guitar and never put it down. Classical foundations, then pop, rock and fingerstyle.", color:"#a07ee8", link:null },
    { year:"2023 · June · Age 14", title:"Started learning Java — ICSE syllabus", desc:"Two-year ICSE Java curriculum. Built logic, OOP fundamentals, and a serious appreciation for typed languages.", color:"var(--purple)", link:null },
    { year:"2023 · Aug · Age 14", title:"Started music production 🎛️", desc:"Dove into Ableton, Cubase and FL Studio — crafting beats, original songs and remixes from scratch.", color:"#a07ee8", link:null },
    { year:"2024 · Age 15", title:"Advanced guitar + mastered Ableton", desc:"Produced 40+ beats and remixes. December: Trinity College London Grade 3 Acoustic Guitar certified.", color:"#a07ee8", link:{ url:"https://www.credential.net/cceee6e4-5871-40c7-96ec-c740deb9ae71?username=neilsurjiani", label:"View cert →" } },
    { year:"2025 · May · Age 16", title:"96.4% in Std 10 Boards — 100 in Maths 🏆", desc:"Top 0.1% in the country, topped school in Maths and History.", color:"#facc15", link:{ url:"https://www.credential.net/c3824895-56ce-465d-81ef-cfaf56bba63b?username=neilsurjiani", label:"View certificate →", color:"#facc15" } },
    { year:"2025 · Aug · Age 16", title:"Started coding seriously — full stack", desc:"Picked up Python, Flutter, Firebase, Dart, Google Cloud Console, Supabase and Next.js all at once. Went from zero to shipping in months.", color:"var(--purple)", link:null },
    { year:"2025 · Aug", title:"Started posting guitar reels on Instagram 📱", desc:"Began sharing covers publicly — built an audience one reel at a time.", color:"#a07ee8", link:null },
    { year:"2025 · Nov", title:"Built & shipped EVMate 🚗⚡", desc:"My first real SaaS — full-stack Flutter app for EV trip planning with OpenStreetMap + Gemini AI.", color:"#00c96b", link:null },
    { year:"2026 · Feb", title:"Trinity College London Grade 5 — Acoustic Guitar 🎓", desc:"Passed the Grade 5 performance exam.", color:"#a07ee8", link:{ url:"https://www.credential.net/2daa90de-1d29-4787-9c0c-ec5cc0a1614a?username=neilsurjiani", label:"View certificate →" } },
    { year:"2026 · Mar", title:"Built & shipped KreatorAI Studio 🤖", desc:"Full AI SaaS platform — 15+ tools, four subscription tiers, FastAPI backend, Flutter app, live at kreatoraistudio.com.", color:"#a07ee8", link:null },
    { year:"2026 · Apr", title:"Started YouTube — content creation 🎬", desc:"Launched my channel: tech, building, music — the full journey.", color:"#ff6a2f", link:null },
    { year:"2026 · May · Now", title:"Building TripWise ✈️", desc:"A full travel platform — from 'I want to go somewhere' to complete itinerary in under 2 minutes. Next.js + AI + Amadeus API.", color:"#38bdf8", link:null },
    { year:"2026 · May · Now", title:"Building FolioAI 🤖✨", desc:"AI-powered portfolio generator — paste your resume and get a live portfolio site in seconds.", color:"var(--accent)", link:null },
  ];
  return (
    <section id="about">
      <div className="section-wrap">
        <p className="section-label reveal">01 — About</p>
        <h2 className="section-title reveal">A little <span>about me</span></h2>

        {/* Hero banner */}
        <div className="reveal" style={{ position:"relative",background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"20px",padding:"clamp(28px,5vw,52px)",marginBottom:"32px",overflow:"hidden",display:"grid",gridTemplateColumns:"1fr auto",gap:"32px",alignItems:"center" }}>
          <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse at 80% 50%,rgba(124,92,191,0.1) 0%,transparent 60%)",pointerEvents:"none" }} />
          <div>
            <p style={{ fontFamily:"var(--mono)",fontSize:"10px",letterSpacing:"4px",textTransform:"uppercase",color:"var(--accent)",marginBottom:"12px",opacity:0.7 }}>16 · Pune, India · Builder & Creator</p>
            <h3 style={{ fontFamily:"var(--display)",fontWeight:800,fontSize:"clamp(32px,5vw,56px)",letterSpacing:"-2px",lineHeight:0.95,marginBottom:"14px" }}>Neil <span style={{ color:"var(--accent)" }}>Surjiani</span></h3>
            <p style={{ fontSize:"clamp(14px,2vw,16px)",fontWeight:300,color:"var(--dim)",lineHeight:1.8,maxWidth:"540px" }}>I build real products, make music, and think about startups — all at 16. Code is my primary language, guitar is my second. I believe the best products feel inevitable once they exist.</p>
          </div>
          <div style={{ display:"flex",flexDirection:"column",gap:"10px",flexShrink:0 }}>
            {[
              { icon:"🚀", title:"Founder", sub:"KreatorAI Studio", href:null },
              { icon:"🎓", title:"TCL Grade 5", sub:"Guitar Certified · View ↗", href:"https://www.credential.net/2daa90de-1d29-4787-9c0c-ec5cc0a1614a?username=neilsurjiani" },
              { icon:"📍", title:"Pune, India", sub:"Building globally", href:null },
            ].map(({ icon, title, sub, href }) => {
              const El = href ? "a" : "div";
              return (
                <El key={title} href={href||undefined} target={href?"_blank":undefined} rel={href?"noopener noreferrer":undefined} style={{ display:"flex",alignItems:"center",gap:"10px",padding:"10px 16px",background:"rgba(124,92,191,0.08)",border:"1px solid rgba(124,92,191,0.18)",borderRadius:"10px",textDecoration:"none",color:"inherit",whiteSpace:"nowrap" }}>
                  <span style={{ fontSize:"16px" }}>{icon}</span>
                  <div><strong style={{ display:"block",fontSize:"12px",fontWeight:700,color:"var(--white)" }}>{title}</strong><span style={{ fontFamily:"var(--mono)",fontSize:"10px",color:"var(--dim)" }}>{sub}</span></div>
                </El>
              );
            })}
          </div>
        </div>

        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"clamp(20px,4vw,48px)",alignItems:"start" }} className="about-two-col">
          {/* Left: timeline */}
          <div>
            <p className="section-label reveal" style={{ marginBottom:"16px" }}>Journey</p>
            <div className="reveal" style={{ position:"relative",paddingLeft:"28px" }}>
              <div style={{ position:"absolute",left:"6px",top:"6px",bottom:"6px",width:"1.5px",background:"linear-gradient(to bottom,var(--purple),rgba(124,92,191,0.1))",borderRadius:"2px" }} />
              {timeline.map(({ year, title, desc, color, link }) => (
                <div key={title} style={{ position:"relative",marginBottom:"24px" }}>
                  <div style={{ position:"absolute",left:"-25px",top:"5px",width:"10px",height:"10px",borderRadius:"50%",background:color,boxShadow:`0 0 12px ${color}80`,border:"2px solid var(--bg)" }} />
                  <p style={{ fontFamily:"var(--mono)",fontSize:"10px",letterSpacing:"2px",textTransform:"uppercase",color:"var(--accent)",marginBottom:"4px" }}>{year}</p>
                  <p style={{ fontWeight:700,fontSize:"14px",color:"var(--white)",marginBottom:"4px" }}>{title}</p>
                  <p style={{ fontSize:"13px",fontWeight:300,color:"var(--dim)",lineHeight:1.7 }}>
                    {desc}{" "}
                    {link && <a href={link.url} target="_blank" rel="noopener noreferrer" style={{ color:(link as {url:string;label:string;color?:string}).color||"var(--accent)",textDecoration:"none",fontWeight:600 }}>{link.label}</a>}
                  </p>
                </div>
              ))}
            </div>
            <blockquote className="reveal" style={{ margin:"24px 0",padding:"20px 24px 20px 28px",background:"rgba(124,92,191,0.06)",borderLeft:"2px solid var(--purple)",borderRadius:"0 12px 12px 0" }}>
              <p style={{ fontSize:"clamp(14px,2vw,16px)",fontStyle:"italic",color:"var(--dim)",lineHeight:1.8 }}>"The best software is invisible. It just gets things done."</p>
              <span style={{ display:"block",fontFamily:"var(--mono)",fontSize:"10px",color:"rgba(200,180,255,0.35)",letterSpacing:"2px",marginTop:"8px" }}>— Neil Surjiani</span>
            </blockquote>
          </div>

          {/* Right: skills + stack + interests */}
          <div>
            <p className="section-label reveal" style={{ marginBottom:"16px" }}>Skills</p>
            <div className="reveal" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginBottom:"28px" }}>
              {skills.map(({ icon, name, pct }) => (
                <div key={name} style={{ background:"var(--surface2)",border:"1px solid var(--border)",borderRadius:"10px",padding:"12px 14px" }}>
                  <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:"8px" }}>
                    <div style={{ fontSize:"12px",fontWeight:600,color:"var(--white)",display:"flex",alignItems:"center",gap:"6px" }}><span>{icon}</span>{name}</div>
                    <div style={{ fontFamily:"var(--mono)",fontSize:"10px",color:"var(--accent)" }}>{pct}%</div>
                  </div>
                  <div style={{ height:"3px",background:"rgba(255,255,255,0.05)",borderRadius:"3px",overflow:"hidden" }}>
                    <div style={{ height:"100%",width:`${pct}%`,borderRadius:"3px",background:"linear-gradient(90deg,var(--purple),var(--accent))" }} />
                  </div>
                </div>
              ))}
            </div>

            <p className="section-label reveal" style={{ marginBottom:"12px",marginTop:"8px" }}>Stack</p>
            <div className="reveal" style={{ display:"flex",flexWrap:"wrap",gap:"10px",marginBottom:"28px" }}>
              {stack.map(s => (
                <span key={s} style={{ fontFamily:"var(--mono)",fontSize:"11px",padding:"6px 14px",borderRadius:"100px",border:"1px solid rgba(200,180,255,0.18)",background:"rgba(12,12,20,0.8)",color:"var(--dim)",transition:"all 0.25s",cursor:"default" }}
                  onMouseEnter={e=>{(e.currentTarget as HTMLSpanElement).style.borderColor="rgba(200,180,255,0.45)";(e.currentTarget as HTMLSpanElement).style.color="var(--white)"}}
                  onMouseLeave={e=>{(e.currentTarget as HTMLSpanElement).style.borderColor="rgba(200,180,255,0.18)";(e.currentTarget as HTMLSpanElement).style.color="var(--dim)"}}>{s}</span>
              ))}
            </div>

            <p className="section-label reveal" style={{ marginBottom:"12px" }}>Beyond the code</p>
            <div className="reveal" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"10px" }}>
              {[
                { icon:"🎸", label:"Guitar", sub:"TCL Grade 5 · Working on Grade 6" },
                { icon:"🎛️", label:"Music Production", sub:"Ableton · beats & soundscapes" },
                { icon:"🏸", label:"Badminton", sub:"Competitive player" },
                { icon:"✈️", label:"Travel", sub:"Hence building TripWise" },
              ].map(({ icon, label, sub }) => (
                <div key={label} style={{ display:"flex",alignItems:"center",gap:"12px",padding:"14px 16px",background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"12px",transition:"all 0.25s" }}
                  onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="rgba(200,180,255,0.2)";(e.currentTarget as HTMLDivElement).style.transform="translateY(-2px)"}}
                  onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="var(--border)";(e.currentTarget as HTMLDivElement).style.transform=""}}>
                  <span style={{ fontSize:"22px" }}>{icon}</span>
                  <div><div style={{ fontWeight:600,fontSize:"13px",color:"var(--white)",marginBottom:"2px" }}>{label}</div><div style={{ fontSize:"11px",color:"var(--dim)" }}>{sub}</div></div>
                </div>
              ))}
            </div>

            {/* Certifications */}
            <p className="section-label reveal" style={{ marginBottom:"12px",marginTop:"28px" }}>Certifications</p>
            <div className="reveal" style={{ display:"flex",flexDirection:"column",gap:"10px" }}>
              {[
                { icon:"🎓", title:"TCL Grade 5 — Acoustic Guitar", sub:"Trinity College London · 2026", url:"https://www.credential.net/2daa90de-1d29-4787-9c0c-ec5cc0a1614a?username=neilsurjiani" },
                { icon:"🎓", title:"TCL Grade 3 — Acoustic Guitar", sub:"Trinity College London · 2024", url:"https://www.credential.net/cceee6e4-5871-40c7-96ec-c740deb9ae71?username=neilsurjiani" },
                { icon:"🏆", title:"96.4% — ICSE Board Exams", sub:"Top 0.1% nationally · 100/100 Maths", url:"https://www.credential.net/c3824895-56ce-465d-81ef-cfaf56bba63b?username=neilsurjiani" },
              ].map(({ icon, title, sub, url }) => (
                <a key={title} href={url} target="_blank" rel="noopener noreferrer" style={{ display:"flex",alignItems:"center",gap:"14px",padding:"14px 18px",background:"rgba(200,180,255,0.04)",border:"1px solid rgba(200,180,255,0.15)",borderRadius:"12px",textDecoration:"none",color:"inherit",transition:"all 0.25s" }}
                  onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor="rgba(200,180,255,0.35)";(e.currentTarget as HTMLAnchorElement).style.transform="translateX(4px)"}}
                  onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor="rgba(200,180,255,0.15)";(e.currentTarget as HTMLAnchorElement).style.transform=""}}>
                  <span style={{ fontSize:"22px" }}>{icon}</span>
                  <div style={{ flex:1 }}><strong style={{ display:"block",fontSize:"13px",fontWeight:700,color:"var(--white)",marginBottom:"2px" }}>{title}</strong><span style={{ fontFamily:"var(--mono)",fontSize:"10px",color:"var(--dim)" }}>{sub}</span></div>
                  <span style={{ fontFamily:"var(--mono)",fontSize:"11px",color:"var(--accent)" }}>↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`.about-two-col { @media (max-width:900px) { grid-template-columns:1fr !important; } }`}</style>
    </section>
  );
}
