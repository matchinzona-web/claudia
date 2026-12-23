import { useState } from "react";
import { ArrowUpRight, Instagram, Play } from "lucide-react";
import type { VideoProject } from "@/data/portfolio";
import MediaDialog from "./MediaDialog";

/** Converte link condivisi da Instagram in URL embed; limita agli host ufficiali. */
function getInstagramUrls(value: string) {
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      !["www.instagram.com", "instagram.com"].includes(url.hostname)
    )
      return null;
    const match = url.pathname.match(
      /\/(reel|reels|p|tv)\/([A-Za-z0-9_-]+)(?:\/|$)/,
    );
    if (!match) return null;
    const type = match[1] === "reels" ? "reel" : match[1];
    const canonical = `https://www.instagram.com/${type}/${match[2]}/`;
    return { canonical, embed: `${canonical}embed/` };
  } catch {
    return null;
  }
}
export default function InstagramReel({ project }: { project: VideoProject }) {
  const [playing, setPlaying] = useState(false);
  const urls = getInstagramUrls(project.reelUrl);

  if (playing && urls) {
    return (
      <div className="reel-card reel-card--playing">
        <iframe
          className="reel-inline-player"
          src={urls.embed}
          title={project.title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />

        <button
          className="reel-close"
          onClick={() => setPlaying(false)}
          aria-label="Chiudi video"
        >
          ✕
        </button>

        <a
          className="reel-external"
          href={urls.canonical}
          target="_blank"
          rel="noopener noreferrer"
        >
          Apri su Instagram ↗
        </a>
      </div>
    );
  }

  return (
    <button
      type="button"
      className="reel-card"
      onClick={() => setPlaying(true)}
      disabled={!urls}
      aria-label={`Guarda ${project.title}`}
    >
      <img src={project.cover.src} alt={project.cover.alt} loading="lazy" />

      <span className="reel-gradient" />

      {project.demo && <span className="demo-tag">Demo</span>}

      <span className="play-circle">
        <Play size={23} fill="currentColor" strokeWidth={0} />
      </span>

      <span className="reel-caption">
        <small>{project.category}</small>
        <strong>{project.title}</strong>
      </span>
    </button>
  );
}
