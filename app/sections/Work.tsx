"use client";

const projects = [
  {
    id:"tripwise", color:"#38bdf8", status:"In the Lab", icon:"✈️",
    title:"Trip", titleSpan:"Wise",
    subtitle:"Next.js · FastAPI · Supabase · OpenAI · Amadeus API",
    desc1:"TripWise takes you from \"I want to travel\" to \"trip fully planned\" in under 2 minutes. No more switching between 8 tabs for flights, hotels, itinerary, maps, visa info, and exchange rates.",
    desc2:"Enter your destination and dates, and TripWise runs a full Trip Viability Report — weather, crowds, visa, currency, safety — before generating a complete day-by-day itinerary with real cost breakdowns.",
    features:[
      { icon:"🔍", title:"Viability Report", desc:"Weather, visa, crowds, price intel, safety & currency before you book" },
      { icon:"🗓️", title:"AI Itinerary", desc:"Full day-by-day plan with time slots, costs & booking flags" },
      { icon:"✈️", title:"Flights & Hotels", desc:"Cheapest options, layover intel, neighbourhood recommender" },
      { icon:"👥", title:"Group Co-op", desc:"Invite link, real-time sync, activity voting & bill splitting" },
      { icon:"🎒", title:"Smart Packing", desc:"Generated from weather, duration & activities" },
      { icon:"📱", title:"Live Companion", desc:"Offline itinerary, real-time alerts & expense logger" },
    ],
    tags:["Next.js","FastAPI","Python","Supabase","OpenAI GPT-4o","Amadeus API","Vercel"],
    ctas:[{ label:"Open TripWise ↗", href:"https://tripwiseai.vercel.app/", primary:false }],
  },
  {
    id:"kreator", color:"var(--purple-bright)", status:"Live Product", icon:"🎬",
    title:"Kreator", titleSpan:"AI Studio",
    subtitle:"Flutter · FastAPI · Firebase · Supabase · OpenAI · Gemini",
    desc1:"KreatorAI Studio is a full-scale AI content creation platform I built from the ground up — from idea to live product with a real domain, payment infrastructure, and a 15+ tool suite.",
    desc2:"Built with Flutter for cross-platform reach, FastAPI on the backend, Firebase for auth and real-time data, and Supabase for credential management and subscriptions.",
    features:[
      { icon:"✍️", title:"Script Writer", desc:"AI-generated video scripts, hooks, and narrative flow" },
      { icon:"🎨", title:"Image Generation", desc:"Text-to-image, image-to-image, remove background, aspect ratio control" },
      { icon:"🎵", title:"Audio Tools", desc:"Text-to-speech voiceover & AI background music suggester" },
      { icon:"💡", title:"Content Ideas", desc:"Topic & trend generator tailored to your niche" },
      { icon:"🎞️", title:"Caption Generator", desc:"Auto-generate styled captions for your clips" },
      { icon:"⚡", title:"Miscellaneous Suite", desc:"Repurpose, Title Gen, Edit Guide, Hook Gen, Descriptions, Hashtags" },
    ],
    tags:["Flutter","FastAPI","Python","Firebase Auth","Supabase","OpenAI API","Gemini AI","Stripe Payments"],
    ctas:[
      { label:"Visit KreatorAI Studio", href:"https://kreatoraistudio.com", primary:true },
      { label:"YouTube Channel", href:"https://www.youtube.com/@KreatorAIStudio", primary:false },
    ],
  },
  {
    id:"folioai", color:"#4f8ef7", status:"Live Product", icon:"✨",
    title:"Folio", titleSpan:"AI",
    subtitle:"Next.js · Vercel · Google Gemini AI · Tailwind CSS",
    desc1:"Build stunning AI-powered portfolios, websites, and resumes in minutes. FolioAI eliminates the blank-page problem — describe yourself, pick a style, and watch a fully structured, design-ready portfolio come to life.",
    desc2:"No design skills required. No templates to wrestle with. Just your story, amplified by AI — then deployed instantly with a shareable link.",
    features:[
      { icon:"🪄", title:"AI Portfolio Builder", desc:"Describe your work — AI structures and writes it beautifully" },
      { icon:"📄", title:"Resume Generator", desc:"One-click ATS-friendly resumes from your portfolio data" },
      { icon:"🌐", title:"Instant Website", desc:"Publish a personal site with a live shareable link in seconds" },
      { icon:"🎨", title:"Style Themes", desc:"Multiple design personalities — minimal, bold, creative & more" },
      { icon:"⚡", title:"Minutes, Not Days", desc:"From zero to deployed portfolio faster than writing a bio" },
      { icon:"🔗", title:"Shareable Link", desc:"Live URL ready to drop in job apps, LinkedIn & cold emails" },
    ],
    tags:["Next.js","React","Gemini AI","Tailwind CSS","Vercel","TypeScript"],
    ctas:[{ label:"Try FolioAI Live ↗", href:"https://tryfolioai.vercel.app/builder", primary:true }],
  },
  {
    id:"evmate", color:"#00c96b", status:"Live App", icon:"⚡",
    title:"EV", titleSpan:"Mate",
    subtitle:"Flutter · Firebase · OpenStreetMap · Gemini AI",
    desc1:"A full-stack mobile application built to make EV ownership genuinely effortless. Most EV apps are glorified maps — EVMate is an intelligent companion that knows your car, understands your range, and thinks ahead.",
    desc2:"Built from scratch in Flutter with a Firebase backend, it pulls real-time charging station data via OpenStreetMap and layers Gemini AI for smart itinerary generation — handling overnight stays and charge stops timed around your lunch break.",
    features:[
      { icon:"⚡", title:"Find Nearby Chargers", desc:"Live OSM data, opens in Google Maps" },
      { icon:"🗺️", title:"AI Trip Planner", desc:"Mumbai → Delhi? It builds your whole itinerary" },
      { icon:"🚗", title:"Vehicle Profiles", desc:"Battery capacity, range & connector type" },
      { icon:"🌙", title:"Overnight Planning", desc:"Schedules stays + full charges for long trips" },
      { icon:"🎛️", title:"Driving Style Modes", desc:"Eco → Normal → Sport → Ludicrous" },
      { icon:"🤖", title:"Gemini Analysis", desc:"Human-readable AI trip narrative" },
    ],
    tags:["Flutter","Firebase","Dart","OpenStreetMap","Gemini AI","OSRM Routing","Cloud Firestore"],
    ctas:[{ label:"Check it out", href:"https://evmate-8ce3d.firebaseapp.com/", primary:true }],
  },
];

export default function Work() {
  return (
    <section id="work">
      <div className="section-wrap">
        <p className="section-label reveal">02 — Work</p>
        <h2 className="section-title reveal">What I've <span>been building</span></h2>

        {projects.map(p => (
          <div key={p.id} className="reveal" style={{ position:"relative",background:"var(--surface)",border:`1px solid ${p.color}30`,borderRadius:"20px",overflow:"hidden",marginBottom:"24px",transition:"border-color 0.3s,transform 0.3s" }}
            onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.borderColor=`${p.color}70`;(e.currentTarget as HTMLDivElement).style.transform="translateY(-4px)"}}
            onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.borderColor=`${p.color}30`;(e.currentTarget as HTMLDivElement).style.transform=""}}>

            {/* Top bar */}
            <div style={{ position:"absolute",top:0,left:0,right:0,height:"2px",background:`linear-gradient(90deg,${p.color},${p.color}99,${p.color})`,backgroundSize:"300% 100%",animation:"shimmer 4s linear infinite" }} />

            <div style={{ position:"relative",zIndex:1,padding:"clamp(28px,4vw,48px)" }}>
              {/* Badge */}
              <div style={{ display:"inline-flex",alignItems:"center",gap:"7px",fontFamily:"var(--mono)",fontSize:"10px",letterSpacing:"3px",textTransform:"uppercase",color:p.color,background:`${p.color}18`,border:`1px solid ${p.color}40`,padding:"5px 12px",borderRadius:"100px",marginBottom:"20px" }}>
                <div style={{ width:"6px",height:"6px",borderRadius:"50%",background:p.color,animation:"pulse 2s ease-in-out infinite" }} />
                {p.status}
              </div>

              {/* Title */}
              <div style={{ display:"flex",alignItems:"center",gap:"16px",marginBottom:"16px" }}>
                <div style={{ width:"52px",height:"52px",flexShrink:0,background:`${p.color}18`,border:`1px solid ${p.color}40`,borderRadius:"14px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"24px" }}>{p.icon}</div>
                <div>
                  <h3 style={{ fontFamily:"var(--display)",fontWeight:800,fontSize:"clamp(26px,4vw,40px)",letterSpacing:"-1.5px",color:"var(--white)",lineHeight:1 }}>{p.title}<span style={{ color:p.color }}>{p.titleSpan}</span></h3>
                  <p style={{ fontFamily:"var(--mono)",fontSize:"11px",color:`${p.color}80`,letterSpacing:"1px",marginTop:"4px" }}>{p.subtitle}</p>
                </div>
              </div>

              <p style={{ fontSize:"clamp(13px,1.8vw,15px)",fontWeight:300,color:"var(--dim)",lineHeight:1.85,marginBottom:"10px",maxWidth:"680px" }}>{p.desc1}</p>
              <p style={{ fontSize:"clamp(13px,1.8vw,15px)",fontWeight:300,color:"var(--dim)",lineHeight:1.85,marginBottom:"20px",maxWidth:"680px" }}>{p.desc2}</p>

              {/* Features grid */}
              <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"10px",margin:"20px 0" }}>
                {p.features.map(f => (
                  <div key={f.title} style={{ display:"flex",alignItems:"flex-start",gap:"10px",padding:"13px 14px",background:`${p.color}08`,border:`1px solid ${p.color}18`,borderRadius:"10px",transition:"border-color 0.2s,background 0.2s" }}
                    onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.borderColor=`${p.color}40`;(e.currentTarget as HTMLDivElement).style.background=`${p.color}14`}}
                    onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.borderColor=`${p.color}18`;(e.currentTarget as HTMLDivElement).style.background=`${p.color}08`}}>
                    <span style={{ fontSize:"16px",flexShrink:0,marginTop:"1px" }}>{f.icon}</span>
                    <div><strong style={{ display:"block",fontSize:"12px",fontWeight:700,color:"var(--white)",marginBottom:"2px" }}>{f.title}</strong><span style={{ fontSize:"10px",color:"var(--dim)",lineHeight:1.4 }}>{f.desc}</span></div>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div style={{ display:"flex",flexWrap:"wrap",gap:"8px",marginBottom:"24px" }}>
                {p.tags.map(t => <span key={t} style={{ fontFamily:"var(--mono)",fontSize:"11px",padding:"5px 12px",borderRadius:"6px",background:`${p.color}10`,border:`1px solid ${p.color}28`,color:`${p.color}cc` }}>{t}</span>)}
              </div>

              {/* CTAs */}
              <div style={{ display:"flex",gap:"12px",flexWrap:"wrap" }}>
                {p.ctas.map(c => (
                  <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" style={{ display:"inline-flex",alignItems:"center",gap:"8px",padding:"12px 24px",borderRadius:"8px",fontFamily:"var(--display)",fontWeight:700,fontSize:"13px",textDecoration:"none",transition:"all 0.25s",
                    ...(c.primary ? { background:p.color,border:`1px solid ${p.color}`,color:"#05050a",boxShadow:`0 0 32px ${p.color}55` } : { background:"transparent",border:`1px solid ${p.color}50`,color:p.color }) }}
                    onMouseEnter={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.transform="translateY(-2px)";el.style.boxShadow=`0 0 50px ${p.color}66`}}
                    onMouseLeave={e=>{const el=e.currentTarget as HTMLAnchorElement;el.style.transform="";el.style.boxShadow=c.primary?`0 0 32px ${p.color}55`:"none"}}>{c.label}</a>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* GitHub card */}
        <div className="reveal" style={{ background:"var(--surface)",border:"1px solid var(--border)",borderRadius:"16px",padding:"clamp(18px,3vw,28px) clamp(20px,4vw,36px)",display:"flex",alignItems:"center",gap:"clamp(14px,3vw,20px)" }}>
          <div style={{ width:"48px",height:"48px",flexShrink:0,borderRadius:"12px",background:"rgba(124,92,191,0.1)",border:"1px solid rgba(124,92,191,0.2)",display:"flex",alignItems:"center",justifyContent:"center" }}>
            <svg viewBox="0 0 24 24" style={{ width:"22px",height:"22px",fill:"var(--purple-bright)" }}><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          </div>
          <div style={{ flex:1 }}>
            <p style={{ fontWeight:700,fontSize:"16px",marginBottom:"4px" }}>Open Source & More</p>
            <p style={{ fontFamily:"var(--mono)",fontSize:"12px",color:"var(--dim)" }}>See all my code, experiments, and side projects on GitHub.</p>
          </div>
          <a href="https://github.com/neil-surjiani/" target="_blank" rel="noopener noreferrer" style={{ fontFamily:"var(--mono)",fontSize:"12px",color:"var(--accent)",textDecoration:"none",letterSpacing:"1px",textTransform:"uppercase",transition:"gap 0.2s",whiteSpace:"nowrap",flexShrink:0 }}>View GitHub →</a>
        </div>
      </div>
    </section>
  );
}
