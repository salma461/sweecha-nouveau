// Composant réutilisable : le texte arrive par "children", la couleur par "type"
export default function Message({ type = 'info', children }) {
  return <div className={`alert alert-${type}`}>{children}</div>;
}
