"use client";
import { useState, useRef, useEffect } from "react";

const reels = [
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779097058/Where_Down_We_Go_qthaiq.mp4", title:"Way Down We Go", artist:"KALEO · Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779097048/Bohemian_Rhapsody_Final_wyidhq.mp4", title:"Bohemian Rhapsody", artist:"Queen · Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779097048/Numb_vlxkmm.mp4", title:"Numb", artist:"Linkin Park · Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779097038/VID-20250825-WA0017_vbqljz.mp4", title:"Stormbringer", artist:"Deep Purple · Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779680225/Die_With_a_Smile-2026-02-17_10_17_31_copy_nt4ycx.mp4", title:"Die With a Smile", artist:"Lady Gaga & Bruno Mars · Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779680156/Agiri_Nandini_dk503j.mp4", title:"Agiri Nandini", artist:"Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779680116/Aadat_wpjmb4.mp4", title:"Aadat", artist:"Atif Aslam · Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779680381/Naadan_Parindey_gfxbvw.mp4", title:"Naadan Parindey", artist:"Rockstar · Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779680399/Shubhaarambh_h46k5y.mp4", title:"Shubhaarambh", artist:"Kai Po Che · Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779680533/Slow_Dancing_fucqrq.mp4", title:"Slow Dancing", artist:"Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779680788/Sahiba_1080x30_wmyck7.mp4", title:"Sahiba", artist:"Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779680809/Bekhayali_1080x30_qycmsi.mp4", title:"Bekhayali", artist:"Kabir Singh · Guitar Cover" },
  { src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779680822/Fitoor_vorejm.mp4", title:"Fitoor", artist:"Lootera · Guitar Cover" },
];

const beats = [
  { num:"01", title:"Der Lagi — Remix", meta:"Ableton Live · Bollywood Remix", tag:"Remix", src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779097340/Der_Lagi_lekin_Remix_o9btia.wav" },
  { num:"02", title:"Dil Se — Remix", meta:"Ableton Live · Bollywood Remix", tag:"Remix", src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779097326/Dil_Se_Remix_cekp0m.mp3" },
  { num:"03", title:"Lo-fi Beat", meta:"Ableton Live · Lo-fi / Chill", tag:"Lo-fi", src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779097333/lofi_beat_fzwgek.wav" },
  { num:"04", title:"Trap Beat", meta:"Ableton Live · Trap / Hip-hop", tag:"Trap", src:"https://res.cloudinary.com/dlm0jn7dx/video/upload/v1779097328/Trap_Beat_x1pnpk.wav" },
];

export default function Music() {
  const [tab, setTab] = useState<"guitar"|"beats">("guitar");
  const [active, setActive] = useState(0);
  const [playingBeat, setPlayingBeat] = useState<number|null>(null);
  const audioRef = useRef<HTMLAudioElement|null>(null);
  const videoRefs = useRef<(HTMLVideoElement|null)[]>([]);
  const total = reels.length;

  function getPos(i: number) {
    const diff = i - active;
    const wrap = ((diff % total) + total) % total;
    if (diff === 0) return "center";
    if (wrap === 1 || diff === -(total-1)) return "right";
    if (wrap === total-1 || diff === 1-(total)) return "left";
    if (wrap === 2) return "right2";
    if (wrap === total-2) return "left2";
    return "hidden";
  }

  function pauseAllVideos() {
    videoRefs.current.forEach(v => { if (v) { v.pause(); } });
  }

  function go(dir: number) {
    pauseAllVideos();
    setActive(a => ((a + dir) % total + total) % total);
  }

  function playCenter() {
    const vid = videoRefs.current[active];
    if (!vid) return;
    if (vid.paused) { vid.muted = false; vid.play().catch(() => { vid.muted = true; vid.play(); }); }
    else vid.pause();
  }

  function toggleBeat(i: number) {
    if (playingBeat === i) {
      audioRef.current?.pause();
      setPlayingBeat(null);
    } else {
      if (audioRef.current) { audioRef.current.pause(); audioRef.current.src = ""; }
      const a = new Audio(beats[i].src);
      a.onended = () => setPlayingBeat(null);
      a.play().catch(() => {});
      audioRef.current = a;
      setPlayingBeat(i);
    }
  }

  useEffect(() => () => { audioRef.current?.pause(); }, []);

  const posStyles: Record<string,React.CSSProperties> = {
    center: { transform:"translateX(0) scale(1)", zIndex:10, opacity:1, filter:"none", borderColor:"rgba(200,180,255,0.3)" },
    left:   { transform:"translateX(calc(-52% - 20px)) scale(0.85)", zIndex:5, opacity:0.65, filter:"brightness(0.55)" },
    right:  { transform:"translateX(calc(52% + 20px)) scale(0.85)", zIndex:5, opacity:0.65, filter:"brightness(0.55)" },
    left2:  { transform:"translateX(calc(-94% - 20px)) scale(0.72)", zIndex:2, opacity:0.25, filter:"brightness(0.3)" },
    right2: { transform:"translateX(calc(94% + 20px)) scale(0.72)", zIndex:2, opacity:0.25, filter:"brightness(0.3)" },
    hidden: { opacity:0, pointerEvents:"none", transform:"scale(0.5)", zIndex:0 },
  };

  return (
    <section id="music">
      <div className="section-wrap">
        <p className="section-label reveal">04 — Music</p>
        <h2 className="section-title reveal">Sound & <span>Strings</span></h2>

        {/* Intro band */}
        <div className="reveal" style={{ background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"20px",padding:"clamp(24px,5vw,52px)",marginBottom:"28px",display:"grid",gridTemplateColumns:"1fr auto",gap:"40px",alignItems:"center",position:"relative",overflow:"hidden" }}>
          <div style={{ position:"absolute",inset:0,background:"radial-gradient(ellipse at 90% 50%,rgba(200,180,255,0.06) 0%,transparent 60%)",pointerEvents:"none" }} />
          <div>
            {/* Waveform */}
            <div style={{ display:"flex",alignItems:"flex-end",gap:"3px",height:"36px",marginBottom:"16px" }}>
              {Array.from({length:8},(_,i)=><div key={i} style={{ width:"4px",borderRadius:"2px 2px 0 0",background:"linear-gradient(to top,var(--purple),var(--accent))",animation:`wave 1.4s ease-in-out ${i*0.1}s infinite` }} />)}
            </div>
            <h3 style={{ fontFamily:"var(--display)",fontWeight:800,fontSize:"clamp(28px,5vw,48px)",letterSpacing:"-1.5px",marginBottom:"14px" }}>Guitar, Beats &amp; <span style={{ color:"var(--accent)" }}>Everything In Between</span></h3>
            <p style={{ fontSize:"clamp(14px,2vw,16px)",fontWeight:300,color:"var(--dim)",lineHeight:1.8,maxWidth:"540px",marginBottom:"20px" }}>Music is the other half of my creative life. I've been playing guitar for years, passed Trinity College London Grade 5, and I'm now working toward Grade 6. Alongside performance, I produce original beats in Ableton Live — building tracks from scratch with layered synths, custom samples, and sound design.</p>
            <div style={{ display:"flex",gap:"10px",flexWrap:"wrap" }}>
              {[
                { icon:"🎓", text:"TCL Grade 5 — Acoustic Guitar", url:"https://www.credential.net/2daa90de-1d29-4787-9c0c-ec5cc0a1614a?username=neilsurjiani" },
                { icon:"🎓", text:"TCL Grade 3 — Acoustic Guitar", url:"https://www.credential.net/cceee6e4-5871-40c7-96ec-c740deb9ae71?username=neilsurjiani" },
                { icon:"🎛️", text:"Ableton Live", url:null },
              ].map(({ icon, text, url }) => {
                const El = url ? "a" : "div";
                return <El key={text} href={url||undefined} target={url?"_blank":undefined} rel={url?"noopener noreferrer":undefined} style={{ display:"inline-flex",alignItems:"center",gap:"8px",padding:"8px 14px",background:"rgba(200,180,255,0.06)",border:"1px solid rgba(200,180,255,0.18)",borderRadius:"100px",textDecoration:"none",color:"inherit",fontSize:"12px" }}><span>{icon}</span><strong style={{ fontSize:"12px",color:"var(--white)" }}>{text}</strong>{url && <span style={{ color:"var(--accent)" }}>↗</span>}</El>;
              })}
            </div>
          </div>
          <div style={{ display:"flex",alignItems:"center",justifyContent:"center" }}>
            <div className="float-anim" style={{ width:"clamp(90px,14vw,140px)",height:"clamp(90px,14vw,140px)",background:"var(--surface2)",border:"1px solid var(--border)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"clamp(36px,7vw,60px)" }}>🎸</div>
          </div>
        </div>

        {/* Production cards */}
        <div className="reveal" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px",marginBottom:"28px" }}>
          {[
            { icon:"🎸", title:"Guitar — Performance & Theory", desc:"Started with classical theory, moved into pop, rock, and fingerstyle. Trinity College London syllabus built my foundation — sight-reading, scales, arpeggios, and pieces spanning classical to contemporary.", tools:["TCL Grade 5","Grade 6 WIP","Fingerstyle","Pop / Rock"] },
            { icon:"🎛️", title:"Ableton Live — Beat Making & Production", desc:"I produce in Ableton Live — building beats from the ground up. My process: start with a drum pattern, layer melodic samples, add bass, then shape everything with effects. I work across lo-fi, hip-hop, and electronic styles.", tools:["Ableton Live","Lo-fi","Hip-hop","Electronic","Sound Design"] },
          ].map(({ icon, title, desc, tools }) => (
            <div key={title} style={{ background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"16px",padding:"24px",transition:"border-color 0.25s,transform 0.25s" }}
              onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="rgba(200,180,255,0.2)";(e.currentTarget as HTMLDivElement).style.transform="translateY(-2px)"}}
              onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="var(--border)";(e.currentTarget as HTMLDivElement).style.transform=""}}>
              <div style={{ fontSize:"28px",marginBottom:"12px" }}>{icon}</div>
              <div style={{ fontFamily:"var(--display)",fontWeight:700,fontSize:"16px",color:"var(--white)",marginBottom:"8px" }}>{title}</div>
              <div style={{ fontSize:"13px",fontWeight:300,color:"var(--dim)",lineHeight:1.75,marginBottom:"12px" }}>{desc}</div>
              <div style={{ display:"flex",flexWrap:"wrap",gap:"6px" }}>
                {tools.map(t => <span key={t} style={{ fontFamily:"var(--mono)",fontSize:"10px",padding:"3px 9px",borderRadius:"5px",background:"rgba(124,92,191,0.08)",border:"1px solid rgba(124,92,191,0.18)",color:"var(--purple-bright)" }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="reveal" style={{ display:"flex",gap:"6px",marginBottom:"20px",padding:"4px",background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"12px",width:"fit-content" }}>
          {[{k:"guitar",label:"🎸 Guitar Reels"},{k:"beats",label:"🎛️ Produced Beats"}].map(({ k, label }) => (
            <button key={k} onClick={()=>setTab(k as "guitar"|"beats")} style={{ padding:"9px 20px",borderRadius:"9px",fontFamily:"var(--display)",fontWeight:700,fontSize:"12px",cursor:"pointer",border:"none",transition:"all 0.2s",background:tab===k?"var(--purple)":"transparent",color:tab===k?"var(--white)":"var(--dim)",boxShadow:tab===k?"0 4px 16px rgba(124,92,191,0.35)":"none" }}>{label}</button>
          ))}
        </div>

        {/* Guitar reels carousel */}
        {tab === "guitar" && (
          <div className="reveal">
            <div style={{ position:"relative",width:"100%",height:"clamp(500px,75vw,720px)",display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",marginBottom:"10px" }}>
              {/* Nav buttons */}
              {[{ dir:-1, label:"‹", side:"left" },{ dir:1, label:"›", side:"right" }].map(({ dir, label, side }) => (
                <button key={side} onClick={()=>go(dir)} style={{ position:"absolute",[side]:"clamp(8px,3vw,28px)",top:"50%",transform:"translateY(-50%)",zIndex:20,width:"46px",height:"46px",background:"rgba(255,165,80,0.92)",border:"none",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",boxShadow:"0 4px 20px rgba(0,0,0,0.4)",fontSize:"22px",color:"#fff",fontWeight:700,transition:"transform 0.2s,background 0.2s" }}
                  onMouseEnter={e=>{(e.currentTarget as HTMLButtonElement).style.transform="translateY(-50%) scale(1.1)"}}
                  onMouseLeave={e=>{(e.currentTarget as HTMLButtonElement).style.transform="translateY(-50%)"}}>{label}</button>
              ))}

              {/* Cards */}
              <div style={{ position:"relative",width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center" }}>
                {reels.map((r, i) => {
                  const pos = getPos(i);
                  return (
                    <div key={i} data-pos={pos} style={{ position:"absolute",aspectRatio:"9/16",height:"clamp(380px,58vw,580px)",borderRadius:"22px",overflow:"hidden",background:"#0a0a12",border:"1.5px solid var(--border)",cursor:"pointer",transition:"transform 0.55s cubic-bezier(0.16,1,0.3,1),opacity 0.55s cubic-bezier(0.16,1,0.3,1),filter 0.55s cubic-bezier(0.16,1,0.3,1),border-color 0.3s",...posStyles[pos]||posStyles.hidden }}
                      onClick={()=>pos==="center"?playCenter():go(pos.startsWith("right")?1:-1)}>
                      <video ref={el=>{ videoRefs.current[i]=el; }} src={r.src} playsInline loop preload="metadata" muted style={{ position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover" }} />
                      <div style={{ position:"absolute",inset:0,background:"linear-gradient(to top,rgba(5,5,8,0.88) 0%,rgba(5,5,8,0.1) 50%,transparent 100%)",borderRadius:"22px",pointerEvents:"none" }} />
                      <div style={{ position:"absolute",top:"12px",left:"12px",zIndex:3,display:"flex",alignItems:"center",gap:"5px",background:"rgba(0,0,0,0.55)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,0.1)",borderRadius:"100px",padding:"4px 10px",fontFamily:"var(--mono)",fontSize:"9px",color:"rgba(255,255,255,0.75)",letterSpacing:"0.5px" }}>
                        <div style={{ width:"5px",height:"5px",borderRadius:"50%",background:"var(--accent)",animation:"pulse 2s ease-in-out infinite" }} />{r.title}
                      </div>
                      {pos==="center" && <div style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",zIndex:4,width:"56px",height:"56px",background:"rgba(200,180,255,0.15)",backdropFilter:"blur(10px)",border:"1.5px solid rgba(200,180,255,0.35)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center" }}>
                        <svg viewBox="0 0 24 24" style={{ width:"18px",height:"18px",fill:"var(--white)",marginLeft:"2px" }}><path d="M8 5v14l11-7z"/></svg>
                      </div>}
                      <div style={{ position:"absolute",bottom:0,left:0,right:0,zIndex:3,padding:"14px 16px" }}>
                        <div style={{ fontFamily:"var(--display)",fontWeight:700,fontSize:"15px",color:"var(--white)",marginBottom:"2px",textShadow:"0 1px 6px rgba(0,0,0,0.9)" }}>{r.title}</div>
                        <div style={{ fontFamily:"var(--mono)",fontSize:"10px",color:"rgba(255,255,255,0.5)",letterSpacing:"1px" }}>{r.artist}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            {/* Dots */}
            <div style={{ display:"flex",gap:"7px",justifyContent:"center",marginTop:"8px",flexWrap:"wrap" }}>
              {reels.map((_,i) => <div key={i} onClick={()=>{pauseAllVideos();setActive(i);}} style={{ width:"6px",height:"6px",borderRadius:"50%",background:i===active?"var(--accent)":"rgba(200,180,255,0.2)",cursor:"pointer",transition:"background 0.3s,transform 0.3s",transform:i===active?"scale(1.3)":"scale(1)" }} />)}
            </div>
            <p style={{ fontFamily:"var(--mono)",fontSize:"10px",color:"rgba(200,180,255,0.3)",marginTop:"12px",textAlign:"center",letterSpacing:"1px" }}>Tap center card to play · arrows to browse · {total} covers</p>
          </div>
        )}

        {/* Beats panel */}
        {tab === "beats" && (
          <div className="reveal" style={{ display:"flex",flexDirection:"column",gap:"12px" }}>
            {beats.map((b, i) => (
              <div key={b.num} style={{ display:"flex",alignItems:"center",gap:"16px",padding:"16px 20px",background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"14px",transition:"border-color 0.25s,transform 0.25s" }}
                onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="rgba(200,180,255,0.2)";(e.currentTarget as HTMLDivElement).style.transform="translateX(4px)"}}
                onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="var(--border)";(e.currentTarget as HTMLDivElement).style.transform=""}}>
                <span style={{ fontFamily:"var(--mono)",fontSize:"11px",color:"rgba(200,180,255,0.25)",width:"24px",flexShrink:0 }}>{b.num}</span>
                <button onClick={()=>toggleBeat(i)} style={{ width:"38px",height:"38px",borderRadius:"50%",background:"rgba(124,92,191,0.12)",border:"1.5px solid rgba(124,92,191,0.3)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",flexShrink:0,transition:"all 0.2s" }}>
                  {playingBeat===i
                    ? <svg viewBox="0 0 24 24" style={{ width:"13px",height:"13px",fill:"var(--accent)" }}><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                    : <svg viewBox="0 0 24 24" style={{ width:"13px",height:"13px",fill:"var(--accent)" }}><path d="M8 5v14l11-7z"/></svg>}
                </button>
                <div style={{ flex:1,minWidth:0 }}>
                  <div style={{ fontFamily:"var(--display)",fontWeight:700,fontSize:"14px",color:"var(--white)",marginBottom:"2px",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>{b.title}</div>
                  <div style={{ fontFamily:"var(--mono)",fontSize:"10px",color:"var(--dim)" }}>{b.meta}</div>
                </div>
                <div style={{ flex:1,height:"28px",display:"flex",alignItems:"center",gap:"1.5px",opacity:0.4 }}>
                  {Array.from({length:24},(_,j)=><div key={j} style={{ flex:1,borderRadius:"1px",background:"var(--purple-bright)",height:`${Math.random()*80+10}%` }} />)}
                </div>
                <span style={{ fontFamily:"var(--mono)",fontSize:"9px",padding:"2px 8px",borderRadius:"5px",background:"rgba(124,92,191,0.1)",border:"1px solid rgba(124,92,191,0.2)",color:"var(--purple-bright)",flexShrink:0 }}>{b.tag}</span>
              </div>
            ))}
          </div>
        )}

        {/* Social links */}
        <div className="reveal" style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px",marginTop:"28px" }}>
          {[
            { href:"https://www.instagram.com/neilsurjiani28/reels/", label:"Instagram", sub:"Guitar reels · @neilsurjiani28", svg:<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/> },
            { href:"https://youtube.com/@NeilSurjiani", label:"YouTube", sub:"@NeilSurjiani", svg:<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/> },
          ].map(({ href, label, sub, svg }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" style={{ display:"flex",alignItems:"center",gap:"14px",padding:"18px 20px",background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"12px",textDecoration:"none",color:"var(--dim)",transition:"all 0.25s" }}
              onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor="rgba(200,180,255,0.2)";(e.currentTarget as HTMLAnchorElement).style.color="var(--white)";(e.currentTarget as HTMLAnchorElement).style.transform="translateY(-2px)"}}
              onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor="var(--border)";(e.currentTarget as HTMLAnchorElement).style.color="var(--dim)";(e.currentTarget as HTMLAnchorElement).style.transform=""}}>
              <svg viewBox="0 0 24 24" style={{ width:"22px",height:"22px",fill:"currentColor",flexShrink:0 }}>{svg}</svg>
              <div><strong style={{ display:"block",fontFamily:"var(--display)",fontWeight:700,fontSize:"13px",color:"var(--white)",marginBottom:"2px" }}>{label}</strong><span style={{ fontFamily:"var(--mono)",fontSize:"11px",color:"var(--dim)" }}>{sub}</span></div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
