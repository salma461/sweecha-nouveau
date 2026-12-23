export const CATEGORIES = ['Gâteaux', 'Cupcakes', 'Viennoiseries', 'Biscuits'];

// Catégories pas encore prêtes : un clic ouvre la page "en préparation"
export const BIENTOT = ['Biscuits'];
export const CATEGORIES_DISPONIBLES = CATEGORIES.filter((c) => !BIENTOT.includes(c));

export const EMOJIS = {
  'Gâteaux': '🎂',
  'Cupcakes': '🧁',
  'Viennoiseries': '🥐',
  'Biscuits': '🍪',
};

// Les types proposés à la commande, avec le supplément en DT
export const TYPES = {
  'Gâteaux': [
    { nom: '6 personnes', supplement: 0 },
    { nom: '10 personnes', supplement: 20 },
  ],
  'Cupcakes': [
    { nom: 'Glaçage vanille', supplement: 0 },
    { nom: 'Glaçage fraise', supplement: 0 },
    { nom: 'Glaçage chocolat', supplement: 0.5 },
  ],
  'Viennoiseries': [
    { nom: 'Classique', supplement: 0 },
    { nom: 'Aux amandes', supplement: 1 },
  ],
};
