import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-4 pb-3">
      <div className="container">
        <div className="row g-4">
          {/* Colonne 1 */}
          <div className="col-12 col-md-4">
            <h5 className="fw-semibold">John Doe</h5>
            <p className="mb-1">40 Rue Laure Diebold</p>
            <p className="mb-1">69009 Lyon, France</p>
            <p className="mb-3">Téléphone : 06 20 30 40 50</p>

            <div className="d-flex gap-3">
              <a
                className="social-link"
                href="https://github.com/github-john-doe"
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label="GitHub"
              >
                <i className="bi bi-github fs-4"></i>
              </a>

              <a
                className="social-link"
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label="Twitter"
              >
                <i className="bi bi-twitter fs-4"></i>
              </a>

              <a
                className="social-link"
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer nofollow"
                aria-label="LinkedIn"
              >
                <i className="bi bi-linkedin fs-4"></i>
              </a>
            </div>
          </div>

          {/* Colonne 2 */}
          <div className="col-12 col-md-4">
            <h5 className="fw-semibold">Navigation</h5>
            <ul className="list-unstyled">
              <li>
                <NavLink className="footer-link" to="/">
                  Accueil
                </NavLink>
              </li>
              <li>
                <NavLink className="footer-link" to="/services">
                  Services
                </NavLink>
              </li>
              <li>
                <NavLink className="footer-link" to="/realisations">
                  Réalisations
                </NavLink>
              </li>
              <li>
                <NavLink className="footer-link" to="/contact">
                  Contact
                </NavLink>
              </li>
              <li>
                <NavLink className="footer-link" to="/mentions-legales">
                  Mentions légales
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Colonne 3 */}
          <div className="col-12 col-md-4">
            <h5 className="fw-semibold">Dernières réalisations</h5>
            <ul className="list-unstyled">
              {/* Tant que tu n’as pas les pages projets, on pointe vers /realisations */}
              <li>
                <NavLink className="footer-link" to="/realisations">
                  Fresh Food
                </NavLink>
              </li>
              <li>
                <NavLink className="footer-link" to="/realisations">
                  Restaurant Akira
                </NavLink>
              </li>
              <li>
                <NavLink className="footer-link" to="/realisations">
                  Espace bien-être
                </NavLink>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-secondary mt-4" />
        <p className="mb-0 text-center small text-secondary">
          © {new Date().getFullYear()} John Doe
        </p>
      </div>
    </footer>
  );
}
