import usePageMeta from "../hooks/usePageMeta.js";

const PROJECTS = [
  {
    title: "Fresh Food",
    text: "Site de livraison de repas.",
    tech: "HTML / CSS",
    href: "#",
  },
  {
    title: "Restaurant Akira",
    text: "Site vitrine de restaurant.",
    tech: "Bootstrap",
    href: "#",
  },
  {
    title: "Espace bien-être",
    text: "Landing page d’un spa.",
    tech: "React",
    href: "#",
  },
  {
    title: "Portfolio photo",
    text: "Galerie responsive.",
    tech: "JS",
    href: "#",
  },
  {
    title: "Association",
    text: "Site institutionnel.",
    tech: "SEO",
    href: "#",
  },
  {
    title: "Blog tech",
    text: "Blog simple et performant.",
    tech: "React Router",
    href: "#",
  },
];

export default function Portfolio() {
  usePageMeta({
    title: "Réalisations | John Doe",
    description: "Découvrez une sélection de réalisations web de John Doe.",
  });

  return (
    <section className="py-5">
      <div className="container">
        <h1 className="fw-semibold mb-4">Réalisations</h1>

        <div className="row g-4">
          {PROJECTS.map((p) => (
            <div className="col-12 col-md-6 col-lg-4" key={p.title}>
              <div className="card h-100 hover-card">
                <div className="card-body d-flex flex-column">
                  <h2 className="h5">{p.title}</h2>
                  <p className="mb-2">{p.text}</p>
                  <p className="small text-secondary mb-3">{p.tech}</p>

                  <a
                    className="btn btn-primary btn-lighten mt-auto"
                    href={p.href}
                  >
                    Voir le projet
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
