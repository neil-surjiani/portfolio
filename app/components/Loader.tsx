"use client";
import { useEffect, useRef } from "react";

export default function Loader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => {
      if (ref.current) ref.current.classList.add("hide");
      setTimeout(() => { if (ref.current) ref.current.style.display = "none"; }, 700);
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div id="intro-loader" ref={ref}>
      <div className="loader-curtain-top" />
      <div className="loader-curtain-bot" />
      <div className="loader-inner">
        <div className="loader-name">Neil<span>.</span></div>
        <div className="loader-tagline">Builder · Musician · Founder</div>
        <div className="loader-bar-wrap"><div className="loader-bar" /></div>
      </div>
    </div>
  );
}
