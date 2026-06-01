"use client";

export default function Content() {
  return (
    <section id="content">
      <div className="section-wrap">
        <p className="section-label reveal">03 — Content Creation</p>
        <h2 className="section-title reveal">Videos & <span>Editing</span></h2>

        {/* YouTube hero */}
        <div className="reveal" style={{ position:"relative",background:"var(--surface)",border:"1px solid rgba(255,80,0,0.2)",borderRadius:"20px",overflow:"hidden",marginBottom:"28px",padding:"clamp(28px,5vw,48px)" }}>
          <div style={{ position:"absolute",top:0,left:0,right:0,height:"2px",background:"linear-gradient(90deg,#ff4500,#ff7c00,#ffb347,#ff4500)",backgroundSize:"300% 100%",animation:"shimmer 4s linear infinite" }} />
          <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse at 80% 20%,rgba(255,69,0,0.08) 0%,transparent 60%)",pointerEvents:"none" }} />
          <div style={{ position:"relative",zIndex:1,display:"grid",gridTemplateColumns:"1fr auto",gap:"32px",alignItems:"center" }}>
            <div>
              <div style={{ display:"inline-flex",alignItems:"center",gap:"8px",fontFamily:"var(--mono)",fontSize:"10px",letterSpacing:"3px",textTransform:"uppercase",color:"#ff6a2f",background:"rgba(255,106,47,0.1)",border:"1px solid rgba(255,106,47,0.25)",padding:"5px 12px",borderRadius:"100px",marginBottom:"18px" }}>
                <div style={{ width:"6px",height:"6px",borderRadius:"50%",background:"#ff6a2f",animation:"pulse 2s ease-in-out infinite" }} />
                YouTube Creator
              </div>
              <h3 style={{ fontFamily:"var(--display)",fontWeight:800,fontSize:"clamp(26px,5vw,44px)",letterSpacing:"-1.5px",marginBottom:"14px",lineHeight:1.05 }}>Neil <span style={{ color:"#ff6a2f" }}>Surjiani</span></h3>
              <p style={{ fontSize:"clamp(14px,2vw,15px)",fontWeight:300,color:"var(--dim)",lineHeight:1.8,maxWidth:"560px",marginBottom:"24px" }}>I make videos about tech, building, and creative work — sharing the journey of a 16-year-old founder, musician, and builder. From product deep-dives to coding tutorials and music content.</p>
              <div style={{ display:"flex",gap:"10px",flexWrap:"wrap" }}>
                <a href="https://www.youtube.com/@NeilSurjiani" target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex",alignItems:"center",gap:"8px",padding:"12px 24px",background:"#ff4500",border:"1px solid #ff4500",borderRadius:"8px",color:"#fff",textDecoration:"none",fontFamily:"var(--display)",fontWeight:700,fontSize:"13px",boxShadow:"0 0 32px rgba(255,69,0,0.35)",transition:"all 0.25s" }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  Visit Channel
                </a>
                <a href="https://www.instagram.com/neilsurjiani28/reels/" target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex",alignItems:"center",gap:"8px",padding:"12px 24px",background:"transparent",border:"1px solid var(--border)",borderRadius:"8px",color:"var(--dim)",textDecoration:"none",fontFamily:"var(--display)",fontWeight:700,fontSize:"13px",transition:"all 0.25s" }}>Instagram Reels →</a>
              </div>
            </div>
            <div style={{ display:"flex",alignItems:"center",justifyContent:"center" }}>
              <div className="float-anim" style={{ width:"120px",height:"120px",background:"rgba(255,69,0,0.1)",border:"1px solid rgba(255,69,0,0.25)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",position:"relative",fontSize:"48px" }}>🎬</div>
            </div>
          </div>
        </div>

        {/* Featured video */}
        <div className="reveal" style={{ background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"20px",overflow:"hidden",marginBottom:"28px" }}>
          <div style={{ padding:"24px 28px 16px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"12px" }}>
            <div>
              <p style={{ fontFamily:"var(--mono)",fontSize:"10px",letterSpacing:"3px",textTransform:"uppercase",color:"#ff6a2f",marginBottom:"6px" }}>Featured Video</p>
              <p style={{ fontFamily:"var(--display)",fontWeight:700,fontSize:"clamp(16px,2.5vw,20px)",color:"var(--white)" }}>Watch my latest content</p>
            </div>
            <a href="https://www.youtube.com/@NeilSurjiani" target="_blank" rel="noopener noreferrer" style={{ fontFamily:"var(--mono)",fontSize:"12px",padding:"8px 16px",border:"1px solid var(--border)",borderRadius:"8px",color:"var(--dim)",textDecoration:"none" }}>See all →</a>
          </div>
          <div style={{ position:"relative",paddingBottom:"56.25%",height:0,margin:"0 28px 28px",borderRadius:"12px",overflow:"hidden",background:"#000" }}>
            <iframe src="https://www.youtube.com/embed/trPL636BeyY?start=83&rel=0&modestbranding=1" title="Neil Surjiani - Featured Video" allowFullScreen allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" style={{ position:"absolute",top:0,left:0,width:"100%",height:"100%",border:0,borderRadius:"12px" }} />
          </div>
        </div>

        {/* Skills grid */}
        <p className="section-label reveal" style={{ marginBottom:"16px" }}>What I Do</p>
        <div className="reveal" style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"16px",marginBottom:"28px" }}>
          {[
            { icon:"✂️", name:"Video Editing", desc:"Cutting, colour grading, transitions, and motion graphics — I edit my own content end-to-end.", tools:["Premiere Pro","After Effects","DaVinci"] },
            { icon:"📱", name:"Short-form Reels", desc:"Hook-driven vertical content for Instagram and YouTube Shorts — fast cuts, trending audio, story arcs that retain.", tools:["CapCut","Instagram","Shorts"] },
            { icon:"🎙️", name:"Scripting & Voiceover", desc:"Writing tight, engaging scripts and recording clean voiceovers — clarity and personality in every line.", tools:["Script writing","Audio editing"] },
            { icon:"🎨", name:"Thumbnail Design", desc:"High-contrast, clickable thumbnails with intentional typography that stand out in feed.", tools:["Photoshop","Figma","Canva"] },
            { icon:"📊", name:"Analytics & Strategy", desc:"Understanding what performs and why — retention curves, CTR optimization, content calendars built on data.", tools:["YT Studio","Notion"] },
            { icon:"🤖", name:"AI-Assisted Creation", desc:"Leveraging AI tools for faster ideation, script drafts, and asset generation — the creator-builder crossover.", tools:["KreatorAI","Claude","Midjourney"] },
          ].map(({ icon, name, desc, tools }) => (
            <div key={name} style={{ background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"16px",padding:"22px 20px",transition:"border-color 0.25s,transform 0.25s" }}
              onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="rgba(255,106,47,0.25)";(e.currentTarget as HTMLDivElement).style.transform="translateY(-3px)"}}
              onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="var(--border)";(e.currentTarget as HTMLDivElement).style.transform=""}}>
              <div style={{ fontSize:"26px",marginBottom:"12px" }}>{icon}</div>
              <div style={{ fontFamily:"var(--display)",fontWeight:700,fontSize:"14px",color:"var(--white)",marginBottom:"6px" }}>{name}</div>
              <div style={{ fontSize:"12px",fontWeight:300,color:"var(--dim)",lineHeight:1.65,marginBottom:"10px" }}>{desc}</div>
              <div style={{ display:"flex",flexWrap:"wrap",gap:"5px" }}>
                {tools.map(t => <span key={t} style={{ fontFamily:"var(--mono)",fontSize:"9px",padding:"2px 8px",borderRadius:"4px",background:"rgba(255,106,47,0.08)",border:"1px solid rgba(255,106,47,0.2)",color:"#ff8c5a" }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>

        <a href="https://www.youtube.com/@NeilSurjiani" target="_blank" rel="noopener noreferrer" className="reveal" style={{ display:"flex",alignItems:"center",justifyContent:"center",gap:"10px",padding:"20px",background:"rgba(255,69,0,0.06)",border:"1px dashed rgba(255,69,0,0.2)",borderRadius:"14px",textDecoration:"none",color:"var(--dim)",fontSize:"14px",fontWeight:600,transition:"all 0.25s" }}
          onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor="rgba(255,106,47,0.4)";(e.currentTarget as HTMLAnchorElement).style.color="var(--white)";(e.currentTarget as HTMLAnchorElement).style.background="rgba(255,69,0,0.1)"}}
          onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor="rgba(255,69,0,0.2)";(e.currentTarget as HTMLAnchorElement).style.color="var(--dim)";(e.currentTarget as HTMLAnchorElement).style.background="rgba(255,69,0,0.06)"}}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#ff4500"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          See everything on @NeilSurjiani →
        </a>
      </div>
    </section>
  );
}
