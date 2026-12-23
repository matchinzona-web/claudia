import { useState, useEffect } from "react";
import { Instagram, Pause, Play } from "lucide-react";
import { site, whatsappUrl } from "@/config/site";

export default function Hero() {
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return (
    <section id="home" className="hero">
      <div
        className="hero-media"
        style={
          {
            "--hero-position": site.hero.position,
            "--hero-mobile-position": site.hero.mobilePosition,
          } as React.CSSProperties
        }
      >
        <img
          className="hero-image"
          src={site.hero.poster}
          alt="Claudia Pauzano fotografa tra i vicoli blu"
          fetchPriority="high"
        />
        {site.hero.video && motionAllowed && playing && !failed && (
          <video
            className="hero-video"
            src={site.hero.video}
            poster={site.hero.poster}
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-title">
          <p className="eyebrow">
            Creative portfolio <span>✳</span> Foto, video & social
          </p>
          <h1>
            Claudia
            <span>
              Pauzano<span className="hero-dot"></span>
            </span>
          </h1>
          <p className="hero-role">Social Media Manager & Content Creator</p>
        </div>
        <div className="hero-bottom">
          <div className="hero-socials">
            {/* Instagram */}
            <a
              href={site.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram size={30} strokeWidth={1.8} />
            </a>

            {/* WhatsApp */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12.04 2a9.84 9.84 0 0 0-8.48 14.84L2 22l5.3-1.39A9.94 9.94 0 1 0 12.04 2Zm0 1.8a8.14 8.14 0 1 1-4.15 15.13l-.3-.18-3.02.79.81-2.94-.2-.32A8.13 8.13 0 0 1 12.04 3.8Zm-3.4 3.84c-.2 0-.5.08-.73.35-.25.27-.95.93-.95 2.25s.97 2.61 1.1 2.79c.14.18 1.91 2.91 4.63 4.08 2.26.98 2.72.79 3.21.74.5-.05 1.6-.66 1.82-1.29.22-.63.22-1.17.15-1.28-.07-.11-.25-.18-.52-.31l-1.85-.87c-.27-.1-.47-.16-.67.16-.2.3-.75.87-.92 1.05-.17.18-.34.2-.61.07-.27-.14-1.15-.42-2.19-1.35-.8-.71-1.34-1.58-1.5-1.85-.16-.27-.02-.42.12-.55.12-.12.27-.31.41-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47l-.83-2c-.2-.48-.4-.49-.6-.5Z" />
              </svg>
            </a>

            {/* TikTok */}
            <a
              href={site.contact.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M16.6 2c.3 2.5 1.7 4 4.4 4.3v3.2c-1.6.1-3-.4-4.4-1.3v6.9a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.2.1v3.3a3 3 0 1 0 1.7 2.7V2z" />
              </svg>
            </a>
          </div>

          {/* Controllo per il futuro video principale */}
          {site.hero.video && motionAllowed && !failed && (
            <button
              className="round-link hero-video-control"
              onClick={() => setPlaying(!playing)}
              aria-label={playing ? "Metti in pausa" : "Riproduci video"}
            >
              {playing ? <Pause size={18} /> : <Play size={18} />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
