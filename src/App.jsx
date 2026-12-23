import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import RouteProtegee from './components/RouteProtegee.jsx';
import Accueil from './pages/Accueil.jsx';
import Produits from './pages/Produits.jsx';
import Detail from './pages/Detail.jsx';
import FormulaireProduit from './pages/FormulaireProduit.jsx';
import Connexion from './pages/Connexion.jsx';
import Bientot from './pages/Bientot.jsx';
import Panier from './pages/Panier.jsx';
import Introuvable from './pages/Introuvable.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Accueil />} />
        <Route path="produits" element={<Produits />} />
        <Route path="produits/:id" element={<Detail />} />
        {/* la "key" force un formulaire vide quand on passe de Modifier à Ajouter */}
        <Route
          path="produits/nouveau"
          element={<RouteProtegee><FormulaireProduit key="ajout" /></RouteProtegee>}
        />
        <Route
          path="produits/:id/modifier"
          element={<RouteProtegee><FormulaireProduit key="modification" /></RouteProtegee>}
        />
        <Route path="biscuits" element={<Bientot />} />
        <Route path="panier" element={<Panier />} />
        <Route path="connexion" element={<Connexion />} />
        <Route path="*" element={<Introuvable />} />
      </Route>
    </Routes>
  );
}
