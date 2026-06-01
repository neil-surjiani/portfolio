"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener("resize", onResize);
    const pts = Array.from({ length: W < 600 ? 50 : 100 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() + 0.3, vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
      a: Math.random() * 0.2 + 0.04, purple: Math.random() > 0.5,
    }));
    let raf: number;
    const loop = () => {
      ctx.clearRect(0, 0, W, H);
      const cd = W < 600 ? 80 : 120;
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.purple ? `rgba(160,126,232,${p.a})` : `rgba(255,255,255,${p.a * 0.5})`;
        ctx.fill();
        pts.slice(i + 1).forEach(q => {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < cd) { ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.strokeStyle = `rgba(124,92,191,${0.05 * (1 - d / cd)})`; ctx.lineWidth = 0.5; ctx.stroke(); }
        });
      });
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);

  return (
    <section id="home" style={{ position:"relative",minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden" }}>
      <div style={{ position:"absolute",inset:0 }}>
        <canvas ref={canvasRef} style={{ position:"absolute",inset:0,width:"100%",height:"100%" }} />
        <div style={{ position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)",backgroundSize:"60px 60px" }} />
        <div style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:"min(800px,100vw)",height:"min(800px,100vw)",background:"radial-gradient(circle,rgba(80,40,180,0.12) 0%,transparent 60%)",animation:"breathe 6s ease-in-out infinite alternate" }} />
      </div>

      <div style={{ position:"relative",zIndex:1,display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",padding:"calc(var(--nav-h) + 40px) clamp(20px,5vw,40px) 60px",maxWidth:"900px",width:"100%" }}>
        <p style={{ fontFamily:"var(--mono)",fontSize:"clamp(9px,1.8vw,11px)",letterSpacing:"4px",textTransform:"uppercase",color:"var(--accent)",marginBottom:"20px",opacity:0,animation:"fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s forwards" }}>
          16 · Pune, India · Builder
        </p>

        <div style={{ position:"relative",width:"clamp(110px,20vw,160px)",height:"clamp(110px,20vw,160px)",marginBottom:"28px",opacity:0,animation:"fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s forwards" }}>
          <div style={{ position:"absolute",inset:"-5px",borderRadius:"50%",border:"1.5px solid transparent",background:"linear-gradient(135deg,var(--purple-bright),transparent 50%,var(--purple)) border-box",WebkitMask:"linear-gradient(#fff 0 0) padding-box,linear-gradient(#fff 0 0)",WebkitMaskComposite:"destination-out",maskComposite:"exclude",animation:"spin 5s linear infinite" }} />
          <div style={{ position:"absolute",inset:"-2px",borderRadius:"50%",background:"var(--bg)" }} />
          <div style={{ position:"relative",zIndex:2,width:"100%",height:"100%",borderRadius:"50%",background:"linear-gradient(135deg,#1a1a35,#0d0d1f)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"clamp(48px,12vw,72px)" }}>N</div>
        </div>

        <h1 style={{ fontFamily:"var(--display)",fontWeight:800,fontSize:"clamp(44px,10vw,96px)",lineHeight:0.95,letterSpacing:"clamp(-2px,-0.3vw,-4px)",marginBottom:"16px",opacity:0,animation:"fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.3s forwards" }}>
          Neil <span style={{ background:"linear-gradient(135deg,var(--accent) 0%,var(--purple-bright) 100%)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text" }}>Surjiani</span>
        </h1>

        <div style={{ display:"flex",gap:"10px",flexWrap:"wrap",justifyContent:"center",marginBottom:"24px",opacity:0,animation:"fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.45s forwards" }}>
          {["AI Builder","Musician","Entrepreneur","Student"].map(r => (
            <span key={r} style={{ fontFamily:"var(--mono)",fontSize:"clamp(9px,1.5vw,11px)",letterSpacing:"2px",textTransform:"uppercase",padding:"5px 12px",border:"1px solid var(--border)",borderRadius:"100px",color:"var(--dim)",background:"var(--surface)" }}>{r}</span>
          ))}
        </div>

        <p style={{ fontSize:"clamp(14px,2.5vw,16px)",fontWeight:300,color:"var(--dim)",maxWidth:"480px",lineHeight:1.8,marginBottom:"36px",opacity:0,animation:"fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.55s forwards" }}>
          Building things at the intersection of code, creativity &amp; sound. Founder of KreatorAI Studio — making the creator economy smarter, one tool at a time.
        </p>

        <div style={{ display:"flex",gap:"12px",flexWrap:"wrap",justifyContent:"center",opacity:0,animation:"fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.65s forwards" }}>
          <a href="#work" className="btn-primary">View My Work →</a>
          <a href="#contact" className="btn-ghost">Get in Touch</a>
        </div>

        {/* Stats */}
        <div style={{ display:"flex",gap:"clamp(24px,5vw,56px)",marginTop:"48px",opacity:0,animation:"fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.75s forwards" }}>
          {[["3+","Live Projects"],["~15","AI Tools Built"],["4+","Tech Stacks"]].map(([n,l],i) => (
            <>
              {i > 0 && <div style={{ width:"1px",height:"36px",background:"rgba(255,255,255,0.07)",alignSelf:"center" }} />}
              <div key={l} style={{ textAlign:"center" }}>
                <div style={{ fontFamily:"var(--display)",fontWeight:800,fontSize:"clamp(22px,4vw,32px)",letterSpacing:"-1px",color:"var(--white)",lineHeight:1 }}>{n}</div>
                <div style={{ fontFamily:"var(--mono)",fontSize:"9px",letterSpacing:"3px",textTransform:"uppercase",color:"var(--dim)",marginTop:"5px",opacity:0.6 }}>{l}</div>
              </div>
            </>
          ))}
        </div>

        {/* Social */}
        <p style={{ fontFamily:"var(--mono)",fontSize:"9px",letterSpacing:"3px",textTransform:"uppercase",color:"rgba(200,180,255,0.2)",marginTop:"28px",marginBottom:"12px",opacity:0,animation:"fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.85s forwards" }}>Find me on</p>
        <div style={{ display:"flex",gap:"12px",opacity:0,animation:"fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.9s forwards" }}>
          {[
            { href:"https://github.com/neil-surjiani/", title:"GitHub", svg:<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/> },
            { href:"https://www.instagram.com/neilsurjiani28/reels/", title:"Instagram", svg:<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/> },
            { href:"https://www.linkedin.com/in/neil-surjiani", title:"LinkedIn", svg:<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/> },
            { href:"https://youtube.com/@NeilSurjiani", title:"YouTube", svg:<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/> },
          ].map(({ href, title, svg }) => (
            <a key={title} href={href} target="_blank" rel="noopener noreferrer" title={title} style={{ display:"flex",alignItems:"center",justifyContent:"center",width:"44px",height:"44px",borderRadius:"10px",background:"var(--surface)",border:"1px solid var(--border)",color:"var(--dim)",textDecoration:"none",transition:"all 0.25s" }}
              onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.background="rgba(124,92,191,0.15)";(e.currentTarget as HTMLAnchorElement).style.borderColor="var(--purple-bright)";(e.currentTarget as HTMLAnchorElement).style.color="var(--white)";(e.currentTarget as HTMLAnchorElement).style.transform="translateY(-3px)"}}
              onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.background="var(--surface)";(e.currentTarget as HTMLAnchorElement).style.borderColor="var(--border)";(e.currentTarget as HTMLAnchorElement).style.color="var(--dim)";(e.currentTarget as HTMLAnchorElement).style.transform=""}}>
              <svg viewBox="0 0 24 24" style={{ width:"18px",height:"18px",fill:"currentColor" }}>{svg}</svg>
            </a>
          ))}
        </div>

        <a href="#about" style={{ position:"absolute",bottom:"32px",left:"50%",transform:"translateX(-50%)",display:"flex",alignItems:"center",justifyContent:"center",width:"40px",height:"40px",border:"1px solid rgba(200,180,255,0.2)",borderRadius:"50%",color:"rgba(200,180,255,0.4)",textDecoration:"none",opacity:0,animation:"fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 1.1s forwards" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
        </a>
      </div>
    </section>
  );
}
