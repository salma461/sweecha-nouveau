import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePanier } from '../context/PanierContext.jsx';
import Message from '../components/Message.jsx';
import Photo from '../components/Photo.jsx';

export default function Panier() {
  const { panier, retirer, vider, total } = usePanier();
  const [confirmee, setConfirmee] = useState(false);

  function commander() {
    vider();
    setConfirmee(true);
  }

  if (confirmee) return <Message type="success">Merci pour votre commande !</Message>;

  if (panier.length === 0) {
    return (
      <Message>Votre panier est vide. <Link to="/produits">Voir nos douceurs</Link></Message>
    );
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h1 className="h2 mb-3">Mon panier</h1>
        {panier.map((l) => (
          <div key={l.cle} className="ligne-panier">
            <div className="d-flex align-items-center gap-3">
              <div style={{ width: 90 }}>
                <Photo image={l.image} nom={l.nom} categorie={l.categorie} />
              </div>
              <div className="flex-grow-1">
                <h2 className="h6 mb-1">{l.nom}</h2>
                <p className="small mb-0">{l.type} × {l.quantite}</p>
              </div>
              <strong>{(l.prix * l.quantite).toFixed(3)} DT</strong>
              <button className="btn-close" aria-label="Retirer" onClick={() => retirer(l.cle)} />
            </div>
          </div>
        ))}
        <p className="h4 text-end">Total : {total.toFixed(3)} DT</p>
        <div className="text-end">
          <button className="btn btn-rose btn-lg" onClick={commander}>Commander</button>
        </div>
      </div>
    </div>
  );
}
