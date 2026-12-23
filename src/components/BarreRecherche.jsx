import { Link } from 'react-router-dom';
import { BIENTOT, CATEGORIES } from '../data/categories.js';

// L'état est dans la page Produits : ici on reçoit les valeurs
// et les fonctions pour les modifier (remontée d'état)
export default function BarreRecherche({
  recherche, onRecherche, categorie, onCategorie, tri, onTri,
}) {
  return (
    <div className="mb-4">
      <div className="filtres">
        <button className={categorie === '' ? 'filtre actif' : 'filtre'}
          onClick={() => onCategorie('')}>
          Tout
        </button>
        {CATEGORIES.map((c) =>
          BIENTOT.includes(c) ? (
            <Link key={c} to="/biscuits" className="filtre">
              {c}
            </Link>
          ) : (
            <button key={c} className={categorie === c ? 'filtre actif' : 'filtre'}
              onClick={() => onCategorie(c)}>
              {c}
            </button>
          )
        )}
      </div>

      <div className="row g-2">
        <div className="col-md-8">
          <input
            className="form-control"
            placeholder="Rechercher une douceur..."
            aria-label="Rechercher"
            value={recherche}
            onChange={(e) => onRecherche(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select className="form-select" aria-label="Tri"
            value={tri} onChange={(e) => onTri(e.target.value)}>
            <option value="">Sans tri</option>
            <option value="croissant">Prix croissant</option>
            <option value="decroissant">Prix décroissant</option>
          </select>
        </div>
      </div>
    </div>
  );
}
