export default function Badge({ disponible }) {
  return disponible ? (
    <span className="badge text-bg-success">Disponible</span>
  ) : (
    <span className="badge text-bg-secondary">Épuisé</span>
  );
}
