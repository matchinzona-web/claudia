import { useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { photoProjects } from '@/data/portfolio';
import { site } from '@/config/site';
import MediaDialog from '@/components/ui/MediaDialog';

export default function PhotoPortfolio() {
  const items = photoProjects.filter(p => site.demo || !p.demo);
  const [active, setActive] = useState<number | null>(null);
  const selected = active === null ? null : items[active];
  const step = (offset: number) => setActive(value => value === null ? null : (value + offset + items.length) % items.length);
  return <section className="portfolio-section photo-section" id="fotografia">
    <div className="container">
      <div className="portfolio-heading">
        <p className="eyebrow">02 / Portfolio fotografico</p>
        <h2>photo <em>stories.</em></h2>
        <p>Un punto di vista diverso, in ogni scatto.</p>
      </div>
      {site.demo && <p className="demo-note">Fotografie dimostrative · Da sostituire con gli scatti di Claudia.</p>}
      <div className="media-grid photo-grid">{items.map((p, i) => <button className="photo-card" key={p.id} onClick={() => setActive(i)} aria-label={`Ingrandisci ${p.title}`}><img src={p.src} alt={p.alt} loading="lazy" decoding="async"/>{p.demo && <span className="demo-tag">Demo</span>}<span className="photo-expand"><Maximize2 size={17}/></span></button>)}</div>
      {items.length === 0 && <p className="empty-portfolio">Nuovi scatti in arrivo.</p>}
    </div>
    {selected && <MediaDialog title={selected.title} onClose={() => setActive(null)}>
      <div className="lightbox" onKeyDown={e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); }}>
        <img src={selected.src} alt={selected.alt}/>
        <div className="lightbox-controls"><button className="icon-button" onClick={() => step(-1)} aria-label="Foto precedente"><ChevronLeft/></button><span>{(active ?? 0) + 1} / {items.length}</span><button className="icon-button" onClick={() => step(1)} aria-label="Foto successiva"><ChevronRight/></button></div>
      </div>
    </MediaDialog>}
  </section>;
}
