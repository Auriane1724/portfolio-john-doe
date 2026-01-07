import { useState } from "react";
import GithubModal from "../components/GithubModal.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

export default function Home() {
  usePageMeta({
    title: "Accueil | John Doe",
    description:
      "Portfolio de John Doe : développeur web, services et réalisations.",
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="container text-center">
            <h1 className="display-4 fw-semibold text-white mb-2">John Doe</h1>
            <h2 className="h4 text-white-50 mb-4">Développeur web</h2>

            <button
              className="btn btn-primary"
              onClick={() => setIsModalOpen(true)}
            >
              En savoir plus
            </button>
          </div>
        </div>
      </section>

      <GithubModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* À PROPOS + COMPÉTENCES */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-12 col-md-6">
              <h3 className="fw-semibold">À propos</h3>
              <p className="mb-0">
                Je suis John Doe, développeur web. Je conçois des sites
                modernes, responsive et performants.
              </p>
            </div>

            <div className="col-12 col-md-6">
              <h3 className="fw-semibold">Compétences</h3>

              <div className="mb-3">
                <div className="d-flex justify-content-between">
                  <span>HTML</span>
                  <span>90%</span>
                </div>
                <div className="progress">
                  <div className="progress-bar" style={{ width: "90%" }} />
                </div>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between">
                  <span>CSS</span>
                  <span>80%</span>
                </div>
                <div className="progress">
                  <div className="progress-bar" style={{ width: "80%" }} />
                </div>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between">
                  <span>JavaScript</span>
                  <span>75%</span>
                </div>
                <div className="progress">
                  <div className="progress-bar" style={{ width: "75%" }} />
                </div>
              </div>

              <div>
                <div className="d-flex justify-content-between">
                  <span>React</span>
                  <span>70%</span>
                </div>
                <div className="progress">
                  <div className="progress-bar" style={{ width: "70%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
