import usePageMeta from "../hooks/usePageMeta.js";

export default function Contact() {
  usePageMeta({
    title: "Contact | John Doe",
    description:
      "Contactez John Doe via le formulaire, ou retrouvez ses coordonnées et sa localisation.",
  });

  return (
    <section className="py-5">
      <div className="container">
        <h1 className="fw-semibold mb-4">Contact</h1>

        <div className="row g-4">
          {/* Formulaire */}
          <div className="col-12 col-lg-6">
            <form className="card p-4">
              <div className="mb-3">
                <label className="form-label">Nom</label>
                <input className="form-control" type="text" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Courriel</label>
                <input className="form-control" type="email" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Numéro de téléphone</label>
                <input className="form-control" type="tel" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Sujet</label>
                <input className="form-control" type="text" required />
              </div>

              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea className="form-control" rows="5" required />
              </div>

              <button className="btn btn-primary" type="submit">
                Envoyer
              </button>
            </form>
          </div>

          {/* Coordonnées + Map */}
          <div className="col-12 col-lg-6">
            <div className="card p-4 mb-4">
              <h2 className="h5">Coordonnées</h2>
              <p className="mb-1">John Doe</p>
              <p className="mb-1">40 Rue Laure Diebold</p>
              <p className="mb-1">69009 Lyon, France</p>
              <p className="mb-1">06 20 30 40 50</p>
              <p className="mb-0">johndoe@gmail.com</p>
            </div>

            <div className="ratio ratio-16x9">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps?q=40%20Rue%20Laure%20Diebold%2069009%20Lyon&output=embed"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
