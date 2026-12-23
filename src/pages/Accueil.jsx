import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProduits } from '../api/produits.js';
import CarteProduit from '../components/CarteProduit.jsx';
import Diaporama from '../components/Diaporama.jsx';
import Reveler from '../components/Reveler.jsx';
import { BIENTOT, CATEGORIES } from '../data/categories.js';

const IMAGES = {
  'Gâteaux': 'c&kes.jpg',
  'Cupcakes': '/images/red-velvet.svg',
  'Viennoiseries': '/images/croissant.svg',
  'Biscuits': null,
};

export default function Accueil() {
  const [produits, setProduits] = useState([]);

  // les 4 premiers produits disponibles ; si l'API est éteinte, la section est cachée
  useEffect(() => {
    getProduits()
      .then((liste) => setProduits(liste.filter((p) => p.disponible).slice(0, 4)))
      .catch(() => setProduits([]));
  }, []);

  return (
    <>
      <h1 className="visually-hidden">Sweecha, pâtisserie artisanale</h1>
      <Diaporama />

      <Reveler>
        <section className="container section">
          <h2 className="titre-section">Nos univers gourmands</h2>
          <div className="row g-3 g-md-4">
            {CATEGORIES.map((c) => (
              <div key={c} className="col-6 col-lg-3">
                <Link to={BIENTOT.includes(c) ? '/biscuits' : `/produits?categorie=${c}`}
                  className="univers">
                  {IMAGES[c] ? <img src={IMAGES[c]} alt="" /> : <span className="vide">Au four</span>}
                  <h3>{c}</h3>
                  {BIENTOT.includes(c) && <p>Bientôt</p>}
                </Link>
              </div>
            ))}
          </div>
        </section>
      </Reveler>

      {produits.length > 0 && (
        <section className="container section pt-0">
          <h2 className="titre-section">À commander aujourd'hui</h2>
          <div className="row row-cols-2 row-cols-lg-4 g-3 g-md-4">
            {produits.map((p) => (
              <div key={p.id} className="col">
                <CarteProduit {...p} />
              </div>
            ))}
          </div>
          <p className="text-center mt-5">
            <Link to="/produits" className="btn btn-outline-rose">Voir toutes nos douceurs</Link>
          </p>
        </section>
      )}

      <Reveler>
        <section className="maison">
          <div className="container">
            <h2>Faites maison, avec beaucoup d'amour</h2>
            <p>Gâteaux, cupcakes et viennoiseries : choisissez la taille ou la garniture,
              ajoutez au panier et commandez en ligne.</p>
          </div>
        </section>
      </Reveler>
    </>
  );
}
