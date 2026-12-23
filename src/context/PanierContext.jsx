import { createContext, useContext, useEffect, useState } from 'react';

const PanierContext = createContext(null);

export function PanierProvider({ children }) {
  const [panier, setPanier] = useState(
    () => JSON.parse(localStorage.getItem('panier')) ?? []
  );

  // le tiroir du panier (à droite) est-il ouvert ?
  const [ouvert, setOuvert] = useState(false);

  // on enregistre le panier à chaque changement
  useEffect(() => {
    localStorage.setItem('panier', JSON.stringify(panier));
  }, [panier]);

  // une ligne = un produit + un type
  function ajouterAuPanier(ligne) {
    const existe = panier.find((l) => l.cle === ligne.cle);
    if (existe) {
      setPanier(panier.map((l) =>
        l.cle === ligne.cle ? { ...l, quantite: l.quantite + ligne.quantite } : l
      ));
    } else {
      setPanier([...panier, ligne]);
    }
    setOuvert(true); // on montre ce qui vient d'être ajouté
  }

  const retirer = (cle) => setPanier(panier.filter((l) => l.cle !== cle));
  const vider = () => setPanier([]);

  // valeurs calculées (pas des états)
  const nombre = panier.reduce((t, l) => t + l.quantite, 0);
  const total = panier.reduce((t, l) => t + l.prix * l.quantite, 0);

  return (
    <PanierContext.Provider value={{ panier, ajouterAuPanier, retirer, vider, nombre, total, ouvert, setOuvert }}>
      {children}
    </PanierContext.Provider>
  );
}

export function usePanier() {
  return useContext(PanierContext);
}
