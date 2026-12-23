import { Quote } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import SectionHeading from '@/components/ui/SectionHeading';
import { collaborations, showTestimonials, testimonials } from '@/data/testimonials';

/**
 * Sezione predisposta per loghi e testimonianze reali.
 * Finché `showTestimonials` è false, le testimonianze restano nascoste
 * e i loghi appaiono come segnaposto chiaramente identificati.
 */
export default function Collaborations() {
  return (
    <section className="bg-background" aria-label="Collaborazioni e testimonianze">
      <div className="mx-auto max-w-7xl px-5 py-[var(--section-padding)] md:px-10">
        <Reveal>
          <SectionHeading
            kicker="Collaborazioni"
            title="Belle idee, grandi collaborazioni."
            subtitle="Un luogo per i brand e le attività con cui ho lavorato. I contenuti seguenti sono segnaposto in attesa dei progetti reali."
            align="center"
          />
        </Reveal>

        {/* Loghi — placeholder sostituibili con immagini reali in /images/logos */}
        <Reveal delay={0.1}>
          <ul className="mt-14 flex flex-wrap items-center justify-center gap-4 md:gap-6">
            {collaborations.map((collab) => (
              <li
                key={collab.id}
                className="flex min-h-[56px] items-center rounded-md border border-dashed border-line-strong bg-background-soft px-6 text-sm font-medium tracking-wide text-text-muted"
              >
                {collab.logo ? (
                  <img src={collab.logo} alt={`Logo di ${collab.name}`} loading="lazy" className="h-8 w-auto" />
                ) : (
                  collab.name
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Testimonianze — visibili solo quando i contenuti reali sono pronti */}
        {showTestimonials && (
          <ul className="mt-16 grid grid-cols-1 gap-6 md:mt-20 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <Reveal as="li" key={testimonial.id} delay={index * 0.08}>
                <figure className="flex h-full flex-col gap-5 rounded-lg border border-line bg-background-soft p-8">
                  <Quote size={24} className="text-secondary" aria-hidden />
                  <blockquote className="text-base leading-relaxed text-text-main md:text-lg">
                    “{testimonial.quote}”
                  </blockquote>
                  <figcaption className="mt-auto">
                    <p className="font-medium text-text-main">{testimonial.author}</p>
                    <p className="text-sm text-text-muted">{testimonial.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
