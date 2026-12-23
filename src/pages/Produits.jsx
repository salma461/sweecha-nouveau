import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { getProduits } from '../api/produits.js';
import { useAuth } from '../context/AuthContext.jsx';
import BarreRecherche from '../components/BarreRecherche.jsx';
import CarteProduit from '../components/CarteProduit.jsx';
import Message from '../components/Message.jsx';

export default function Produits() {
  const [produits, setProduits] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [recherche, setRecherche] = useState('');
  const [tri, setTri] = useState('');
  const { utilisateur } = useAuth();

  // la catégorie est dans l'adresse : /produits?categorie=Cupcakes
  const [params, setParams] = useSearchParams();
  const categorie = params.get('categorie') ?? '';
  const setCategorie = (c) => setParams(c ? { categorie: c } : {});

  // [] : on charge les produits une seule fois
  useEffect(() => {
    getProduits()
      .then(setProduits)
      .catch((e) => setErreur(e.message))
      .finally(() => setChargement(false));
  }, []);

  // Liste affichée : calculée à partir de l'état (état dérivé)
  const visibles = produits
    .filter((p) => p.nom.toLowerCase().includes(recherche.toLowerCase()))
    .filter((p) => categorie === '' || p.categorie === categorie);

  // filter a déjà créé une copie, donc sort ne modifie pas l'état
  if (tri === 'croissant') visibles.sort((a, b) => a.prix - b.prix);
  if (tri === 'decroissant') visibles.sort((a, b) => b.prix - a.prix);

  if (chargement) {
    return (
      <div className="row row-cols-2 row-cols-lg-3 g-4" aria-label="Chargement">
        {[1, 2, 3].map((n) => (
          <div key={n} className="col"><div className="squelette" /></div>
        ))}
      </div>
    );
  }
  if (erreur) return <Message type="danger">Impossible de charger les produits : {erreur}</Message>;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="mb-0">Nos douceurs ({visibles.length})</h1>
        {utilisateur && (
          <Link to="/produits/nouveau" className="btn btn-rose">+ Ajouter</Link>
        )}
      </div>

      <BarreRecherche
        recherche={recherche} onRecherche={setRecherche}
        categorie={categorie} onCategorie={setCategorie}
        tri={tri} onTri={setTri}
      />

      {visibles.length === 0 ? (
        <Message>Aucun produit trouvé.</Message>
      ) : (
        <div className="row row-cols-2 row-cols-lg-3 g-3 g-md-4">
          {visibles.map((p) => (
            <div key={p.id} className="col">
              <CarteProduit {...p} />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
