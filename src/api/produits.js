// Tous les appels à l'API sont ici
const URL = 'http://localhost:3001/produits';

async function requete(url, options) {
  const res = await fetch(url, options);
  // fetch ne signale pas les erreurs 404 ou 500 : on vérifie nous-mêmes
  if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
  return res.json();
}

const enJson = (methode, donnees) => ({
  method: methode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(donnees),
});

export const getProduits = () => requete(URL);
export const getProduit = (id) => requete(`${URL}/${id}`);
export const ajouterProduit = (produit) => requete(URL, enJson('POST', produit));
export const modifierProduit = (id, produit) => requete(`${URL}/${id}`, enJson('PUT', produit));
export const supprimerProduit = (id) => requete(`${URL}/${id}`, { method: 'DELETE' });
