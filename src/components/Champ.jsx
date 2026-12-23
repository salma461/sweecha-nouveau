// Un champ de formulaire avec son label et son message d'erreur
export default function Champ({ label, nom, valeur, onChange, erreur, type = 'text' }) {
  return (
    <div className="mb-3">
      <label htmlFor={nom} className="form-label">{label}</label>
      <input
        id={nom}
        name={nom}
        type={type}
        step={type === 'number' ? 'any' : undefined}
        className={erreur ? 'form-control is-invalid' : 'form-control'}
        value={valeur}
        onChange={onChange}
      />
      {erreur && <div className="invalid-feedback">{erreur}</div>}
    </div>
  );
}
