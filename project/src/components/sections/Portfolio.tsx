import InstagramReel from "@/components/ui/InstagramReel";
import { videoProjects } from "@/data/portfolio";
import { site } from "@/config/site";

export default function Portfolio() {
  const projects = videoProjects.filter((p) => site.demo || !p.demo);
  return (
    <section className="portfolio-section video-section" id="portfolio">
      <div className="container">
        <div className="portfolio-heading">
          <p className="eyebrow">01 / Portfolio video</p>
          <h2>
            video <em>stories.</em>
          </h2>
          <p>Storie in movimento, pensate per farsi ricordare.</p>
        </div>
        {site.demo && (
          <p className="demo-note">
            Anteprime dimostrative · I progetti reali saranno aggiunti a breve.
          </p>
        )}
        <p className="demo-note">
          Premendo Play verranno caricati contenuti di Instagram.
        </p>
        <div className="media-grid">
          {projects.map((project) => (
            <InstagramReel key={project.id} project={project} />
          ))}
        </div>
        {projects.length === 0 && (
          <p className="empty-portfolio">Nuovi progetti in arrivo.</p>
        )}
      </div>
    </section>
  );
}
