import Nav from "./components/Nav";
import Loader from "./components/Loader";
import Effects from "./components/Effects";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Work from "./sections/Work";
import Content from "./sections/Content";
import Music from "./sections/Music";
import Contact from "./sections/Contact";

const marqueeItems = ["Neil Surjiani","Builder","Musician","Founder","Next.js","Python","Flutter","Ableton","KreatorAI","TripWise","EVMate","FolioAI","Guitar","AI Tools","Pune, India"];

export default function Home() {
  return (
    <>
      <Loader />
      <Effects />
      <Nav />

      <main>
        <Hero />

        <div className="marquee-strip" aria-hidden="true">
          <div className="marquee-inner">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i}>{item}<span style={{ marginLeft:"48px", color:"rgba(124,92,191,0.3)" }}>✦</span></span>
            ))}
          </div>
        </div>

        <About />
        <div className="section-divider" />
        <Work />
        <div className="section-divider" />
        <Content />
        <div className="section-divider" />
        <Music />
        <div className="section-divider" />
        <Contact />
      </main>
    </>
  );
}
