import { ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { site, whatsappUrl, emailUrl } from '@/config/site';

export default function FinalCta() {
  return <section className="contact-section" id="contatti"><div className="container contact-inner">
    <p className="eyebrow">05 / Let's work together</p>
    <h2>Facciamo<br/><em>qualcosa di bello.</em></h2>
    <p>Hai un progetto, un brand o semplicemente un'idea? Raccontamela.</p>
    <div className="contact-links">
      {whatsappUrl && <a className="solid-button" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={19}/> WhatsApp <ArrowUpRight size={17}/></a>}
      {emailUrl && <a className="solid-button" href={emailUrl}><Mail size={19}/> Email <ArrowUpRight size={17}/></a>}
      {site.contact.instagram && <a className="solid-button" href={site.contact.instagram} target="_blank" rel="noreferrer"><Instagram size={19}/> Instagram <ArrowUpRight size={17}/></a>}
      {!whatsappUrl && !emailUrl && !site.contact.instagram && <p className="contact-pending">Recapiti in aggiornamento.</p>}
    </div>
  </div></section>;
}
