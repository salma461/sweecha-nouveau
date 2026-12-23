import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import TiroirPanier from './TiroirPanier.jsx';

export default function Layout() {
  const { pathname } = useLocation();

  // nouvelle page : on remonte en haut
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      {/* l'accueil occupe toute la largeur, les autres pages sont centrées */}
      <main className={pathname === '/' ? 'flex-grow-1' : 'container py-5 flex-grow-1'}>
        {/* la page de la route actuelle s'affiche ici */}
        <Outlet />
      </main>
      <Footer />
      <TiroirPanier />
    </div>
  );
}
