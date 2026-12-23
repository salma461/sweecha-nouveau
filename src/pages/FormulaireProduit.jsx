import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ajouterProduit, getProduit, modifierProduit } from '../api/produits.js';
import Champ from '../components/Champ.jsx';
import Message from '../components/Message.jsx';
import Photo from '../components/Photo.jsx';
import { CATEGORIES_DISPONIBLES } from '../data/categories.js';

const VIDE = { nom: '', categorie: '', prix: '', description: '', disponible: true, image: '' };

export default function FormulaireProduit() {
  const { id } = useParams(); // undefined quand on ajoute
  const [form, setForm] = useState(VIDE);
  const [chargement, setChargement] = useState(Boolean(id));
  const [erreur, setErreur] = useState(null);
  const navigate = useNavigate();

  // En modification : on pré-remplit le formulaire
  useEffect(() => {
    if (!id) return;
    getProduit(id)
      .then(setForm)
      .catch((e) => setErreur(e.message))
      .finally(() => setChargement(false));
  }, [id]);

  function modifier(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  // FileReader transforme l'image choisie en texte, enregistré dans db.json
  function choisirImage(e) {
    const fichier = e.target.files[0];
    if (!fichier) return;
    if (!fichier.type.startsWith('image/') || fichier.size > 1000000) {
      setErreur('Choisissez une image de moins de 1 Mo');
      e.target.value = '';
      return;
    }
    const lecteur = new FileReader();
    lecteur.onload = () => setForm((f) => ({ ...f, image: lecteur.result }));
    lecteur.readAsDataURL(fichier);
    setErreur(null);
  }

  // Validation : calculée à chaque rendu, pas besoin d'un état
  const erreurNom = form.nom !== '' && form.nom.trim().length < 3;
  const erreurPrix = form.prix !== '' && Number(form.prix) <= 0;
  const valide =
    form.nom.trim().length >= 3 &&
    form.categorie !== '' &&
    Number(form.prix) > 0 &&
    form.description.trim() !== '';

  async function envoyer(e) {
    e.preventDefault();
    if (!valide) return;

    // le champ donne un texte : on le convertit en nombre
    const produit = { ...form, prix: Number(form.prix) };
    try {
      const resultat = id
        ? await modifierProduit(id, produit)
        : await ajouterProduit(produit);
      navigate(`/produits/${resultat.id}`);
    } catch (err) {
      setErreur(err.message);
    }
  }

  if (chargement) return <p>Chargement…</p>;

  return (
    <div className="row justify-content-center">
      <div className="col-md-8 col-lg-6">
        <h1 className="h2 mb-3">{id ? 'Modifier le produit' : 'Ajouter un produit'}</h1>
        {erreur && <Message type="danger">{erreur}</Message>}
        <p className="text-muted">Tous les champs sont obligatoires.</p>

        <form onSubmit={envoyer} noValidate>
          <Champ label="Nom" nom="nom" valeur={form.nom} onChange={modifier}
            erreur={erreurNom && '3 caractères minimum'} />

          <div className="mb-3">
            <label htmlFor="categorie" className="form-label">Catégorie</label>
            <select id="categorie" name="categorie" className="form-select"
              value={form.categorie} onChange={modifier}>
              <option value="">-- Choisir --</option>
              {CATEGORIES_DISPONIBLES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <Champ label="Prix (DT)" nom="prix" type="number" valeur={form.prix}
            onChange={modifier} erreur={erreurPrix && 'Le prix doit être supérieur à 0'} />

          <div className="mb-3">
            <label htmlFor="description" className="form-label">Description</label>
            <textarea id="description" name="description" rows="3" className="form-control"
              value={form.description} onChange={modifier} />
          </div>

          <div className="mb-3">
            <label htmlFor="image" className="form-label">Photo (facultative, 1 Mo maximum)</label>
            <input id="image" type="file" accept="image/*" className="form-control"
              onChange={choisirImage} />
            {form.image && (
              <div className="mt-2" style={{ maxWidth: 200 }}>
                <Photo image={form.image} nom="Aperçu" categorie={form.categorie} />
              </div>
            )}
          </div>

          <div className="form-check mb-3">
            <input id="disponible" name="disponible" type="checkbox" className="form-check-input"
              checked={form.disponible} onChange={modifier} />
            <label htmlFor="disponible" className="form-check-label">Disponible</label>
          </div>

          <button type="submit" className="btn btn-rose" disabled={!valide}>Enregistrer</button>
          <button type="button" className="btn btn-outline-secondary ms-2"
            onClick={() => navigate(-1)}>
            Annuler
          </button>
        </form>
      </div>
    </div>
  );
}
