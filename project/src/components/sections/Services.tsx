import { ArrowUpRight } from 'lucide-react';
import { services } from '@/data/services';

export default function Services() {
  return <section className="services-section" id="servizi">
    <div className="container">
      <div className="section-intro"><p className="eyebrow">03 / Cosa faccio</p><h2>Idee, strategia.<br/><em>E un tocco creativo.</em></h2><p>Una comunicazione che rispecchia la tua attività, dal primo concept all'ultimo dettaglio.</p></div>
      <div className="services-grid">{services.map(s => <article className="service-card" key={s.id}><span className="service-number">{s.number} /</span><h3>{s.title}</h3><p>{s.description}</p><a href="#contatti" aria-label={`Parliamo di ${s.title}`}><ArrowUpRight size={22}/></a></article>)}</div>
    </div>
  </section>;
}
