import type { Collaboration, Testimonial } from '@/types';

/**
 * TESTIMONIANZE E COLLABORAZIONI — PLACEHOLDER.
 *
 * NON sono recensioni o collaborazioni reali: sono segnaposto per
 * mostrare la struttura della sezione. Sostituire con contenuti reali
 * (e consenso scritto dei clienti) oppure impostare `visible: false`
 * in fondo a questo file per nascondere la sezione fino ad allora.
 */

export const testimonials: Testimonial[] = [
  {
    id: 'demo-1',
    quote:
      'Placeholder: qui andrà una citazione breve e concreta di un cliente reale, che descriva l\u2019esperienza di lavoro e il risultato ottenuto.',
    author: 'Nome Cliente (demo)',
    role: 'Ruolo, Attività (demo)',
  },
  {
    id: 'demo-2',
    quote:
      'Placeholder: una seconda testimonianza lascia spazio a voci diverse, per esempio un ristorante e un centro estetico.',
    author: 'Nome Cliente (demo)',
    role: 'Ruolo, Attività (demo)',
  },
];

export const collaborations: Collaboration[] = [
  { id: 'demo-brand-1', name: 'Brand Partner (demo)' },
  { id: 'demo-brand-2', name: 'Attività Locale (demo)' },
  { id: 'demo-brand-3', name: 'Ristorante (demo)' },
  { id: 'demo-brand-4', name: 'Centro Estetico (demo)' },
  { id: 'demo-brand-5', name: 'Boutique (demo)' },
  { id: 'demo-brand-6', name: 'Studio Professionale (demo)' },
];

/** Impostare a true solo quando testi e loghi reali sono pronti. */
export const showTestimonials = false;
