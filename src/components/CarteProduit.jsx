import { Link } from 'react-router-dom';
import Badge from './Badge.jsx';
import Photo from './Photo.jsx';

export default function CarteProduit({ id, nom, categorie, prix, disponible, image }) {
  return (
    // toute la carte est un lien vers le produit
    <Link to={`/produits/${id}`} className="produit">
      <div className="cadre">
        <Photo image={image} nom={nom} categorie={categorie} />
        <span className="voir" aria-hidden="true">Voir le produit</span>
      </div>
      <p className="categorie">{categorie}</p>
      <h3>{nom}</h3>
      <p className="prix">À partir de {prix.toFixed(3)} DT</p>
      {!disponible && <Badge disponible={disponible} />}
    </Link>
  );
}
