import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Champ from '../components/Champ.jsx';
import Message from '../components/Message.jsx';

export default function Connexion() {
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const erreurEmail = email !== '' && !email.includes('@');
  const valide = email.includes('@') && motDePasse !== '';

  async function envoyer(e) {
    e.preventDefault();
    if (!valide) return;
    try {
      await login(email, motDePasse);
      navigate('/produits');
    } catch (err) {
      setErreur(err.message);
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-4">
        <h1 className="h2 mb-3">Connexion</h1>
        {erreur && <Message type="danger">{erreur}</Message>}

        <form onSubmit={envoyer} noValidate>
          <Champ label="Email" nom="email" type="email" valeur={email}
            onChange={(e) => setEmail(e.target.value)}
            erreur={erreurEmail && 'Email invalide'} />
          <Champ label="Mot de passe" nom="motDePasse" type="password" valeur={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)} />
          <button type="submit" className="btn btn-rose w-100" disabled={!valide}>
            Se connecter
          </button>
        </form>
      </div>
    </div>
  );
}
