import usePageMeta from "../hooks/usePageMeta.js";

const SERVICES = [
  {
    title: "UX Design",
    icon: "bi-pencil-square",
    text: "Conception d’interfaces claires et agréables pour l’utilisateur.",
  },
  {
    title: "Développement Web",
    icon: "bi-code-slash",
    text: "Création de sites modernes, rapides et responsive.",
  },
  {
    title: "Référencement",
    icon: "bi-graph-up-arrow",
    text: "Optimisation de la structure et des contenus pour le SEO.",
  },
];

export default function Services() {
  usePageMeta({
    title: "Services | John Doe",
    description:
      "Découvrez les services de John Doe : UX Design, développement web et référencement.",
  });

  return (
    <section className="py-5">
      <div className="container">
        <h1 className="fw-semibold mb-4">Services</h1>

        <div className="row g-4">
          {SERVICES.map((s) => (
            <div className="col-12 col-md-6 col-lg-4" key={s.title}>
              <div className="card h-100 hover-card">
                <div className="card-body">
                  <i className={`bi ${s.icon} fs-2`}></i>
                  <h2 className="h5 mt-3">{s.title}</h2>
                  <p className="mb-0">{s.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
