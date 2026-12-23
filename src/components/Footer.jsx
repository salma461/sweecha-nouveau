import { Link } from 'react-router-dom';
import { CATEGORIES_DISPONIBLES } from '../data/categories.js';

export default function Footer() {
  return (
    <footer className="pied">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6">
            <p className="logo">Sweecha</p>
            <p>Pâtisserie artisanale. La vie est plus douce chez nous.</p>
          </div>
          <div className="col-6 col-md-3">
            <h2>Nos douceurs</h2>
            {CATEGORIES_DISPONIBLES.map((c) => (
              <Link key={c} to={`/produits?categorie=${c}`}>{c}</Link>
            ))}
          </div>
          <div className="col-6 col-md-3">
            <h2>La boutique</h2>
            <Link to="/produits">Tous les produits</Link>
            <Link to="/panier">Mon panier</Link>
            <Link to="/connexion">Connexion</Link>
          </div>
        </div>
        <p className="mention">Mini-projet Intégration Web</p>
      </div>
    </footer>
  );
}
