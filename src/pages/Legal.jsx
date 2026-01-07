import usePageMeta from "../hooks/usePageMeta.js";

export default function Legal() {
  usePageMeta({
    title: "Mentions légales | John Doe",
    description: "Mentions légales : éditeur, hébergeur, crédits.",
    robots: "noindex, nofollow",
  });

  return (
    <section className="py-5">
      <div className="container">
        <h1 className="fw-semibold mb-4">Mentions légales</h1>

        <div className="accordion" id="legalAccordion">
          {/* Éditeur */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingEditor">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseEditor"
                aria-expanded="true"
                aria-controls="collapseEditor"
              >
                Éditeur du site
              </button>
            </h2>

            <div
              id="collapseEditor"
              className="accordion-collapse collapse show"
              aria-labelledby="headingEditor"
              data-bs-parent="#legalAccordion"
            >
              <div className="accordion-body">
                <p className="mb-0">
                  John Doe — 40 Rue Laure Diebold, 69009 Lyon — 06 20 30 40 50
                </p>
              </div>
            </div>
          </div>

          {/* Hébergeur */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingHost">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseHost"
                aria-expanded="false"
                aria-controls="collapseHost"
              >
                Hébergeur
              </button>
            </h2>

            <div
              id="collapseHost"
              className="accordion-collapse collapse"
              aria-labelledby="headingHost"
              data-bs-parent="#legalAccordion"
            >
              <div className="accordion-body">
                <p className="mb-0">
                  Hébergeur à compléter (ex : OVHcloud — 2 rue Kellermann, 59100
                  Roubaix).
                </p>
              </div>
            </div>
          </div>

          {/* Crédits */}
          <div className="accordion-item">
            <h2 className="accordion-header" id="headingCredits">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseCredits"
                aria-expanded="false"
                aria-controls="collapseCredits"
              >
                Crédits
              </button>
            </h2>

            <div
              id="collapseCredits"
              className="accordion-collapse collapse"
              aria-labelledby="headingCredits"
              data-bs-parent="#legalAccordion"
            >
              <div className="accordion-body">
                <p className="mb-2">
                  Images :{" "}
                  <a
                    href="https://pixabay.com/"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    Pixabay
                  </a>
                </p>
                <p className="mb-0">
                  Favicon :{" "}
                  <a
                    href="https://www.flaticon.com/"
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                  >
                    Flaticon
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 small text-secondary">
          Astuce : cette page est configurée en <strong>noindex</strong>{" "}
          (robots).
        </p>
      </div>
    </section>
  );
}
