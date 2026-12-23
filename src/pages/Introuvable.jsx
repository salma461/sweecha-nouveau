import { Link } from 'react-router-dom';

export default function Introuvable() {
  return (
    <div className="hero text-center p-5">
      <div className="display-1">🧁</div>
      <p className="display-3 fw-bold mb-0">404</p>
      <h1>Page introuvable</h1>
      <p>Cette page n'existe pas.</p>
      <Link to="/" className="btn btn-rose">Retour à l'accueil</Link>
    </div>
  );
}
