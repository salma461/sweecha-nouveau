import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const DIAPOS = [
  { titre: 'Le fraisier de la maison', texte: 'Génoise, crème mousseline et fraises fraîches.',
    image: '/images/hero/fraisier.svg', lien: '/produits/2', fond: '#f4dfe3' },
  { titre: 'Tout chocolat', texte: 'Un gâteau fondant au chocolat noir, à partager.',
    image: '/images/hero/chocolat.svg', lien: '/produits/1', fond: '#ecd9d3' },
  { titre: 'Le croissant du matin', texte: 'Feuilleté au beurre, préparé chaque matin.',
    image: '/images/hero/croissant.svg', lien: '/produits/6', fond: '#f3e3cd' },
];

export default function Diaporama() {
  const [index, setIndex] = useState(0);
  // pas de défilement automatique si l'utilisateur préfère moins d'animations
  const [pause, setPause] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // on passe à la diapo suivante toutes les 6 secondes
  useEffect(() => {
    if (pause) return;
    const minuterie = setTimeout(() => setIndex((index + 1) % DIAPOS.length), 6000);
    return () => clearTimeout(minuterie); // nettoyage de l'effet
  }, [index, pause]);

  return (
    <section className="diaporama" aria-label="À la une">
      {DIAPOS.map((d, i) => (
        <div key={d.titre} className={i === index ? 'diapo active' : 'diapo'}
          style={{ background: d.fond }} inert={i !== index}>
          <div className="container diapo-contenu">
            <div>
              <h2>{d.titre}</h2>
              <p>{d.texte}</p>
              <Link to={d.lien} className="btn btn-rose">Découvrir</Link>
            </div>
            <img src={d.image} alt="" />
          </div>
        </div>
      ))}
      <div className="commandes">
        {DIAPOS.map((d, i) => (
          <button key={d.titre} className={i === index ? 'trait actif' : 'trait'}
            aria-label={`Afficher : ${d.titre}`} aria-current={i === index}
            onClick={() => setIndex(i)} />
        ))}
        <button className="pause" onClick={() => setPause(!pause)}>
          {pause ? 'Lecture' : 'Pause'}
        </button>
      </div>
    </section>
  );
}
