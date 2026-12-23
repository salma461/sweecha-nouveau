import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProduit, supprimerProduit } from '../api/produits.js';
import { useAuth } from '../context/AuthContext.jsx';
import Badge from '../components/Badge.jsx';
import Message from '../components/Message.jsx';
import Photo from '../components/Photo.jsx';
import Commande from '../components/Commande.jsx';

export default function Detail() {
  const { id } = useParams(); // le :id de l'adresse
  const [produit, setProduit] = useState(null);
  const [erreur, setErreur] = useState(null);
  const { utilisateur } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    getProduit(id)
      .then(setProduit)
      .catch((e) => setErreur(e.message));
  }, [id]);

  async function supprimer() {
    if (!window.confirm(`Supprimer « ${produit.nom} » ?`)) return;
    try {
      await supprimerProduit(id);
      navigate('/produits');
    } catch (e) {
      setErreur(e.message);
    }
  }

  if (erreur) return <Message type="danger">Une erreur s'est produite : {erreur}</Message>;
  if (!produit) return <p>Chargement…</p>;

  return (
    <>
      <Link to="/produits" className="retour">Retour à nos douceurs</Link>
      <div className="fiche">
        <div className="row g-4 g-lg-5">
          <div className="col-md-6">
            <Photo image={produit.image} nom={produit.nom} categorie={produit.categorie} />
          </div>
          <div className="col-md-6 align-self-center">
            <p className="categorie">{produit.categorie}</p>
            <h1>{produit.nom}</h1>
            <p>{produit.description}</p>
            <Badge disponible={produit.disponible} />

            {/* la "key" remet le type et la quantité à zéro si le produit change */}
            <Commande key={produit.id} produit={produit} />

            {utilisateur && (
              <div className="mt-4 d-flex gap-2 border-top pt-3">
                <Link to={`/produits/${id}/modifier`} className="btn btn-warning btn-sm">Modifier</Link>
                <button className="btn btn-danger btn-sm" onClick={supprimer}>Supprimer</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
