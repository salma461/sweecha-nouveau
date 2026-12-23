import { EMOJIS } from '../data/categories.js';

// La photo du produit, ou un emoji s'il n'y en a pas
export default function Photo({ image, nom, categorie }) {
  if (!image) {
    return (
      <div className="photo d-flex align-items-center justify-content-center display-1">
        {EMOJIS[categorie]}
      </div>
    );
  }
  return <img src={image} alt={nom} className="photo" />;
}
