import { useEffect, useState } from "react";

export default function GithubModal({ isOpen, onClose }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ✅ Appel API UNE SEULE FOIS (au montage du composant)
  useEffect(() => {
    let isMounted = true;

    async function loadProfile() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("https://api.github.com/users/github-john-doe");
        if (!res.ok)
          throw new Error("Impossible de récupérer le profil GitHub.");

        const data = await res.json();
        if (isMounted) setProfile(data);
      } catch (e) {
        if (isMounted) setError(e.message || "Erreur inconnue.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadProfile();

    return () => {
      isMounted = false;
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop-custom" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="h5 mb-0">Profil GitHub</h3>
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={onClose}
          >
            Fermer
          </button>
        </div>

        {loading && <p className="mb-0">Chargement…</p>}

        {!loading && error && (
          <div className="alert alert-danger mb-0">{error}</div>
        )}

        {!loading && profile && (
          <div className="d-flex gap-3 align-items-start">
            <img
              src={profile.avatar_url}
              alt={`Avatar de ${profile.login}`}
              width="96"
              height="96"
              style={{ borderRadius: "12px" }}
            />

            <div>
              <p className="mb-1 fw-semibold">
                {profile.name ? profile.name : profile.login}
              </p>
              <p className="mb-2 text-secondary">@{profile.login}</p>

              {profile.bio && <p className="mb-2">{profile.bio}</p>}

              <p className="mb-3 small text-secondary">
                Repos : {profile.public_repos} • Followers : {profile.followers}
              </p>

              <a
                className="btn btn-primary btn-sm"
                href={profile.html_url}
                target="_blank"
                rel="noopener noreferrer nofollow"
              >
                Voir sur GitHub
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
