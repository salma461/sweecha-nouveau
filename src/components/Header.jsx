import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { usePanier } from '../context/PanierContext.jsx';
import { BIENTOT, CATEGORIES } from '../data/categories.js';

export default function Header() {
  const { utilisateur, logout } = useAuth();
  const { nombre, setOuvert } = usePanier();
  const [menu, setMenu] = useState(false); // menu du téléphone
  const [compact, setCompact] = useState(false);
  const { key } = useLocation();

  // l'en-tête devient plus petit quand on défile
  useEffect(() => {
    const surDefilement = () => setCompact(window.scrollY > 60);
    window.addEventListener('scroll', surDefilement, { passive: true });
    return () => window.removeEventListener('scroll', surDefilement);
  }, []);

  // on ferme le menu quand on change de page
  useEffect(() => setMenu(false), [key]);

  return (
    <>
      <p className="bandeau">Des douceurs faites maison, commandez en ligne</p>
      <header className={compact ? 'entete compact' : 'entete'}>
        <div className="container barre">
          <button className="burger" aria-expanded={menu} aria-controls="menu"
            onClick={() => setMenu(!menu)}>
            {menu ? 'Fermer' : 'Menu'}
          </button>

          <Link to="/" className="logo">Sweecha</Link>

          <div className="actions">
            {utilisateur ? (
              <>
                <span className="d-none d-md-inline">Bonjour {utilisateur.nom}</span>
                <button onClick={logout}>Déconnexion</button>
              </>
            ) : (
              <Link to="/connexion">Connexion</Link>
            )}
            <button onClick={() => setOuvert(true)}>
              Panier <span key={nombre} className="pastille">{nombre}</span>
            </button>
          </div>
        </div>

        <nav id="menu" className={menu ? 'menu ouvert' : 'menu'}>
          <NavLink to="/" end>Accueil</NavLink>
          <div className="deroulant">
            <NavLink to="/produits">Nos douceurs</NavLink>
            <div className="sous-menu">
              {CATEGORIES.map((c) => (
                <Link key={c} to={BIENTOT.includes(c) ? '/biscuits' : `/produits?categorie=${c}`}
                  onClick={(e) => e.currentTarget.blur()}>
                  {c}{BIENTOT.includes(c) && ' (bientôt)'}
                </Link>
              ))}
            </div>
          </div>
          <NavLink to="/panier">Mon panier</NavLink>
        </nav>
      </header>
    </>
  );
}
