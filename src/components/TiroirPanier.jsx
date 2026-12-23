import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { usePanier } from '../context/PanierContext.jsx';
import Photo from './Photo.jsx';

// Le panier qui glisse depuis la droite.
// <dialog> gère tout seul la touche Échap et le clavier.
export default function TiroirPanier() {
  const { panier, retirer, total, ouvert, setOuvert } = usePanier();
  const ref = useRef(null);
  const fermer = () => setOuvert(false);

  useEffect(() => {
    const dialogue = ref.current;
    if (ouvert && !dialogue.open) dialogue.showModal();
    if (!ouvert && dialogue.open) dialogue.close();
  }, [ouvert]);

  return (
    <dialog ref={ref} className="tiroir" aria-labelledby="titre-tiroir" onClose={fermer}
      onClick={(e) => e.target === ref.current && fermer()}>
      <div className="tiroir-contenu">
        <div className="d-flex justify-content-between align-items-center">
          <h2 id="titre-tiroir">Votre panier</h2>
          <button className="btn-close" aria-label="Fermer" onClick={fermer} />
        </div>

        <div className="tiroir-liste">
          {panier.length === 0 && <p>Votre panier est vide.</p>}
          {panier.map((l) => (
            <div key={l.cle} className="ligne-panier d-flex align-items-center gap-3">
              <div className="vignette">
                <Photo image={l.image} nom={l.nom} categorie={l.categorie} />
              </div>
              <div className="flex-grow-1">
                <h3>{l.nom}</h3>
                <p className="small mb-0">{l.type} × {l.quantite}</p>
                <p className="small mb-0">{(l.prix * l.quantite).toFixed(3)} DT</p>
              </div>
              <button className="btn-close" aria-label={`Retirer ${l.nom}`}
                onClick={() => retirer(l.cle)} />
            </div>
          ))}
        </div>

        {panier.length > 0 ? (
          <>
            <p className="d-flex justify-content-between fs-5">
              <span>Total</span><span>{total.toFixed(3)} DT</span>
            </p>
            <Link to="/panier" className="btn btn-rose" onClick={fermer}>Voir mon panier</Link>
          </>
        ) : (
          <Link to="/produits" className="btn btn-rose" onClick={fermer}>Voir nos douceurs</Link>
        )}
      </div>
    </dialog>
  );
}
