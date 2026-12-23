import { site, whatsappUrl } from "@/config/site";

export default function About() {
  return (
    <section className="about-section" id="su-di-me">
      <div className="container about-layout">
        <div className="about-photo">
          <img
            src={site.about.photo}
            alt="Claudia Pauzano con la sua fotocamera"
            loading="lazy"
          />
          <span>CP / Creatività in movimento</span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">04 / Su di me</p>
          <h2>
            Ciao, sono
            <br />
            <em>Claudia.</em>
          </h2>
          <p>
            Sono una Social Media Manager e Content Creator. Mi piace osservare,
            trovare il dettaglio che fa la differenza e trasformarlo in qualcosa
            da raccontare.
          </p>
          <p>
            Affianco attività locali, professionisti e brand nella creazione di
            contenuti visivi e di una presenza digitale che parli davvero di
            loro.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="solid-button"
          >
            Lavoriamo insieme ↗
          </a>
        </div>
      </div>
    </section>
  );
}
