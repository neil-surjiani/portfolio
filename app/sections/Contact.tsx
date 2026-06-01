"use client";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");

  async function handleSubmit(e: React.MouseEvent) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    try {
      await fetch(`https://formsubmit.co/ajax/neilsurjiani@gmail.com`, {
        method:"POST", headers:{"Content-Type":"application/json","Accept":"application/json"},
        body: JSON.stringify({ _subject:"Portfolio Contact: "+form.subject, ...form, _captcha:"false" }),
      });
      setStatus("sent");
      setForm({ name:"", email:"", subject:"", message:"" });
    } catch { setStatus("error"); }
  }

  const links = [
    { icon:<svg viewBox="0 0 24 24" style={{width:"20px",height:"20px",fill:"currentColor"}}><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>,
      label:"Email", val:"neilsurjiani@gmail.com", href:"mailto:neilsurjiani@gmail.com", color:"#7c5cbf" },
    { icon:<svg viewBox="0 0 24 24" style={{width:"20px",height:"20px",fill:"currentColor"}}><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>,
      label:"Phone / WhatsApp", val:"+91 9145729529", href:"tel:+919145729529", color:"#25d366" },
    { icon:<svg viewBox="0 0 24 24" style={{width:"20px",height:"20px",fill:"currentColor"}}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>,
      label:"LinkedIn", val:"neil-surjiani", href:"https://www.linkedin.com/in/neil-surjiani", color:"#0a66c2" },
    { icon:<svg viewBox="0 0 24 24" style={{width:"20px",height:"20px",fill:"currentColor"}}><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>,
      label:"GitHub", val:"neil-surjiani", href:"https://github.com/neil-surjiani/", color:"#a07ee8" },
    { icon:<svg viewBox="0 0 24 24" style={{width:"20px",height:"20px",fill:"currentColor"}}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>,
      label:"Instagram", val:"@neilsurjiani28", href:"https://www.instagram.com/neilsurjiani28/", color:"#e4405f" },
    { icon:<svg viewBox="0 0 24 24" style={{width:"20px",height:"20px",fill:"currentColor"}}><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>,
      label:"YouTube", val:"@NeilSurjiani", href:"https://youtube.com/@NeilSurjiani", color:"#ff4500" },
  ];

  const inputStyle: React.CSSProperties = {
    width:"100%", padding:"14px 18px", background:"var(--surface2)", border:"1px solid var(--border)",
    borderRadius:"10px", color:"var(--white)", fontFamily:"var(--display)", fontSize:"14px", outline:"none", transition:"border-color 0.2s",
  };

  return (
    <section id="contact">
      <div className="section-wrap">
        <p className="section-label reveal">05 — Contact</p>
        <h2 className="section-title reveal">Let's <span>connect</span></h2>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(20px,4vw,48px)", alignItems:"start" }} className="contact-grid">

          {/* Left col */}
          <div>
            <div className="reveal" style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"20px", padding:"clamp(24px,4vw,40px)", marginBottom:"20px", position:"relative", overflow:"hidden" }}>
              <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse at 20% 80%, rgba(124,92,191,0.1) 0%, transparent 60%)", pointerEvents:"none" }} />
              <div style={{ position:"relative", zIndex:1 }}>
                <div style={{ fontSize:"48px", marginBottom:"16px" }}>👋</div>
                <h3 style={{ fontFamily:"var(--display)", fontWeight:800, fontSize:"clamp(22px,3.5vw,32px)", letterSpacing:"-1px", marginBottom:"14px", lineHeight:1.1 }}>
                  Got an idea? <span style={{ color:"var(--accent)" }}>Let's talk.</span>
                </h3>
                <p style={{ fontSize:"14px", fontWeight:300, color:"var(--dim)", lineHeight:1.85, marginBottom:"20px" }}>
                  Whether it's a collaboration, project, question, or just saying hi — my inbox is open. I respond to every message personally.
                </p>
                <div style={{ display:"flex", flexDirection:"column", gap:"10px" }}>
                  {["Open to freelance & contract work","Collaborations with creators & builders","Mentorship & tech conversations","Music features & session work"].map(item => (
                    <div key={item} style={{ display:"flex", alignItems:"center", gap:"10px", fontSize:"13px", color:"var(--dim)" }}>
                      <div style={{ width:"6px", height:"6px", borderRadius:"50%", background:"var(--accent)", flexShrink:0 }} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Links grid */}
            <div className="reveal" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px" }}>
              {links.map(({ icon, label, val, href, color }) => (
                <a key={label} href={href} target={href.startsWith("http")?"_blank":undefined} rel="noopener noreferrer" style={{ display:"flex", alignItems:"center", gap:"12px", padding:"14px 16px", background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"12px", textDecoration:"none", color:"var(--dim)", transition:"all 0.25s" }}
                  onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = color + "55"; el.style.background = color + "10"; el.style.color = "var(--white)"; el.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "var(--border)"; el.style.background = "var(--surface)"; el.style.color = "var(--dim)"; el.style.transform = ""; }}>
                  <div style={{ color, flexShrink:0 }}>{icon}</div>
                  <div style={{ minWidth:0 }}>
                    <div style={{ fontFamily:"var(--display)", fontWeight:700, fontSize:"11px", color:"var(--white)", marginBottom:"2px" }}>{label}</div>
                    <div style={{ fontFamily:"var(--mono)", fontSize:"9px", color:"var(--dim)", whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{val}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right col: form */}
          <div className="reveal" style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:"20px", padding:"clamp(24px,4vw,40px)", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:0, left:0, right:0, height:"2px", background:"linear-gradient(90deg,var(--purple),var(--accent),var(--purple))", backgroundSize:"300% 100%", animation:"shimmer 4s linear infinite" }} />
            <div style={{ position:"relative", zIndex:1 }}>
              <p style={{ fontFamily:"var(--mono)", fontSize:"10px", letterSpacing:"3px", textTransform:"uppercase", color:"var(--accent)", marginBottom:"20px" }}>Send a message</p>

              {status === "sent" ? (
                <div style={{ textAlign:"center", padding:"40px 20px" }}>
                  <div style={{ fontSize:"48px", marginBottom:"16px" }}>✅</div>
                  <h4 style={{ fontFamily:"var(--display)", fontWeight:800, fontSize:"22px", marginBottom:"10px" }}>Message sent!</h4>
                  <p style={{ color:"var(--dim)", fontSize:"14px" }}>I'll get back to you soon.</p>
                  <button onClick={()=>setStatus("idle")} style={{ marginTop:"20px", padding:"10px 24px", background:"var(--purple)", border:"none", borderRadius:"8px", color:"var(--white)", fontFamily:"var(--display)", fontWeight:700, fontSize:"13px", cursor:"pointer" }}>Send another</button>
                </div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:"14px" }}>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px" }}>
                    {[{ key:"name", placeholder:"Your name", label:"Name" }, { key:"email", placeholder:"your@email.com", label:"Email" }].map(({ key, placeholder, label }) => (
                      <div key={key}>
                        <label style={{ display:"block", fontFamily:"var(--mono)", fontSize:"10px", letterSpacing:"2px", textTransform:"uppercase", color:"rgba(200,180,255,0.4)", marginBottom:"6px" }}>{label}</label>
                        <input value={form[key as keyof typeof form]} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))} placeholder={placeholder} style={inputStyle}
                          onFocus={e=>(e.target as HTMLInputElement).style.borderColor="rgba(200,180,255,0.35)"}
                          onBlur={e=>(e.target as HTMLInputElement).style.borderColor="var(--border)"} />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label style={{ display:"block", fontFamily:"var(--mono)", fontSize:"10px", letterSpacing:"2px", textTransform:"uppercase", color:"rgba(200,180,255,0.4)", marginBottom:"6px" }}>Subject</label>
                    <input value={form.subject} onChange={e=>setForm(f=>({...f,subject:e.target.value}))} placeholder="What's this about?" style={inputStyle}
                      onFocus={e=>(e.target as HTMLInputElement).style.borderColor="rgba(200,180,255,0.35)"}
                      onBlur={e=>(e.target as HTMLInputElement).style.borderColor="var(--border)"} />
                  </div>
                  <div>
                    <label style={{ display:"block", fontFamily:"var(--mono)", fontSize:"10px", letterSpacing:"2px", textTransform:"uppercase", color:"rgba(200,180,255,0.4)", marginBottom:"6px" }}>Message</label>
                    <textarea value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))} placeholder="Tell me what you're thinking..." rows={5} style={{...inputStyle, resize:"vertical", minHeight:"120px"}}
                      onFocus={e=>(e.target as HTMLTextAreaElement).style.borderColor="rgba(200,180,255,0.35)"}
                      onBlur={e=>(e.target as HTMLTextAreaElement).style.borderColor="var(--border)"} />
                  </div>
                  {status === "error" && <p style={{ fontFamily:"var(--mono)", fontSize:"11px", color:"#ff6b6b" }}>Something went wrong. Please email me directly at neilsurjiani@gmail.com</p>}
                  <button onClick={handleSubmit} disabled={status==="sending"} style={{ padding:"14px 28px", background:"var(--purple)", border:"1px solid var(--purple)", borderRadius:"10px", color:"var(--white)", fontFamily:"var(--display)", fontWeight:700, fontSize:"13px", letterSpacing:"0.5px", cursor:status==="sending"?"not-allowed":"pointer", transition:"all 0.25s", boxShadow:"0 0 32px rgba(124,92,191,0.35)", opacity:status==="sending"?0.6:1 }}
                    onMouseEnter={e=>{if(status!=="sending"){(e.currentTarget as HTMLButtonElement).style.background="var(--accent)";(e.currentTarget as HTMLButtonElement).style.color="#05050a";(e.currentTarget as HTMLButtonElement).style.transform="translateY(-2px)";}}}
                    onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.background="var(--purple)";(e.currentTarget as HTMLButtonElement).style.color="var(--white)";(e.currentTarget as HTMLButtonElement).style.transform="";}}>
                    {status==="sending" ? "Sending…" : "Send Message →"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="reveal" style={{ marginTop:"clamp(48px,6vw,72px)", paddingTop:"32px", borderTop:"1px solid var(--border)", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:"16px" }}>
          <div>
            <p style={{ fontFamily:"var(--display)", fontWeight:800, fontSize:"20px", letterSpacing:"-0.5px", marginBottom:"4px" }}>Neil <span style={{ color:"var(--accent)" }}>Surjiani</span></p>
            <p style={{ fontFamily:"var(--mono)", fontSize:"10px", color:"var(--dim)", letterSpacing:"1px" }}>Builder · Musician · Founder · Pune, India</p>
          </div>
          <p style={{ fontFamily:"var(--mono)", fontSize:"10px", color:"rgba(200,180,255,0.2)", letterSpacing:"1px" }}>© 2026 Neil Surjiani · Built with Next.js &amp; ☕</p>
        </div>
      </div>
      <style>{`.contact-grid { @media (max-width:768px) { grid-template-columns:1fr !important; } }`}</style>
    </section>
  );
}
