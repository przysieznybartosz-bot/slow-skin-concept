import React, { useEffect } from "react";
import { ArrowUpRight, Play } from "lucide-react";

const start = 19 * 60 + 59;
const video = "Jx4jlQM6gWA";
export const mediaTitle = "O nużeńcu w mediach";
export const mediaId = "o-nuzencu-w-mediach";

export default function DemodexMedia() {
  useEffect(() => {
    if (window.location.hash !== "#" + mediaId) return;
    const section = document.getElementById(mediaId);
    const article = section?.closest("article");
    if (!section || !article) return;
    const align = () => {
      if (window.location.hash === "#" + mediaId)
        section.scrollIntoView({ behavior: "instant" });
    };
    const observer = new ResizeObserver(align);
    observer.observe(article);
    const events = ["wheel", "touchstart", "keydown"];
    const stop = () => {
      observer.disconnect();
      events.forEach(event => window.removeEventListener(event, stop));
      clearTimeout(timer);
    };
    const timer = setTimeout(stop, 4500);
    events.forEach(event => window.addEventListener(event, stop, { passive: true }));
    return stop;
  }, []);

  return (
    <section id={mediaId} className="az-media" aria-labelledby="az-media-title">
      <small>Studio VTV · 21 marca 2024</small>
      <h2 id="az-media-title">{mediaTitle}</h2>
      <p>Temat nużeńca i nużycy miałam również okazję poruszyć podczas wystąpienia w telewizji VTV. Zapraszam do obejrzenia rozmowy poświęconej temu zagadnieniu.</p>
      <a className="az-film az-play" href={`https://www.youtube.com/watch?v=${video}&t=${start}s`} target="_blank" rel="noopener noreferrer">
        <span className="az-circle"><Play size={26} fill="currentColor" aria-hidden="true"/></span>
        <span>Obejrzyj rozmowę</span>
        <small>YouTube · od 19:59 <ArrowUpRight size={15} className="inline" aria-hidden="true"/></small>
      </a>
      <div className="az-film-caption">Katarzyna Brzezińska i Edyta Gała w Studio VTV</div>
    </section>
  );
}
