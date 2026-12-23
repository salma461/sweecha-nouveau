import { useState } from 'react';
import { usePanier } from '../context/PanierContext.jsx';
import { TYPES } from '../data/categories.js';

export default function Commande({ produit }) {
  const types = TYPES[produit.categorie] ?? [{ nom: 'Classique', supplement: 0 }];
  const [type, setType] = useState(types[0].nom);
  const [quantite, setQuantite] = useState(1);
  const { ajouterAuPanier } = usePanier();

  const choix = types.find((t) => t.nom === type);
  const prix = produit.prix + choix.supplement;
  const valide = Number.isInteger(Number(quantite)) && quantite >= 1 && quantite <= 20;

  function envoyer(e) {
    e.preventDefault();
    if (!valide || !produit.disponible) return;
    ajouterAuPanier({
      cle: `${produit.id}-${type}`,
      nom: produit.nom,
      image: produit.image,
      categorie: produit.categorie,
      type,
      prix,
      quantite: Number(quantite),
    });
  }

  return (
    <form onSubmit={envoyer} className="mt-3" noValidate>
      <div className="row g-2">
        <div className="col-sm-7">
          <label htmlFor="type" className="form-label">Type</label>
          <select id="type" className="form-select" value={type}
            onChange={(e) => setType(e.target.value)}>
            {types.map((t) => (
              <option key={t.nom} value={t.nom}>{t.nom}</option>
            ))}
          </select>
        </div>
        <div className="col-sm-5">
          <label htmlFor="quantite" className="form-label">Quantité</label>
          <div className="compteur">
            <button type="button" aria-label="Diminuer" disabled={quantite <= 1}
              onClick={() => setQuantite(Math.max(1, Number(quantite) - 1))}>−</button>
            <input id="quantite" type="number" min="1" max="20"
              className={valide ? 'form-control' : 'form-control is-invalid'}
              value={quantite} onChange={(e) => setQuantite(e.target.value)} />
            <button type="button" aria-label="Augmenter" disabled={quantite >= 20}
              onClick={() => setQuantite(Math.min(20, Number(quantite) + 1))}>+</button>
          </div>
        </div>
      </div>
      {!valide && <p className="text-danger small">Choisissez une quantité entre 1 et 20.</p>}

      <p className="prix-total">{(prix * (valide ? quantite : 1)).toFixed(3)} DT</p>
      <button type="submit" className="btn btn-rose btn-lg w-100"
        disabled={!valide || !produit.disponible}>
        {produit.disponible ? 'Ajouter au panier' : 'Épuisé'}
      </button>

    </form>
  );
}
