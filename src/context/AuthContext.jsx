import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // On lit le localStorage pour rester connecté après F5
  const [utilisateur, setUtilisateur] = useState(
    () => JSON.parse(localStorage.getItem('utilisateur'))
  );

  async function login(email, motDePasse) {
    const res = await fetch(`http://localhost:3001/users?email=${email}`);
    if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
    const users = await res.json();
    const user = users.find((u) => u.motDePasse === motDePasse);
    if (!user) throw new Error('Email ou mot de passe incorrect');

    const u = { id: user.id, nom: user.nom }; // jamais le mot de passe
    localStorage.setItem('utilisateur', JSON.stringify(u));
    setUtilisateur(u);
  }

  function logout() {
    localStorage.removeItem('utilisateur');
    setUtilisateur(null);
  }

  return (
    <AuthContext.Provider value={{ utilisateur, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
