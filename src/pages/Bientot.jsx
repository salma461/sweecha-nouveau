import { Link } from 'react-router-dom';

export default function Bientot() {
  return (
    <div className="hero text-center p-5">
      <div className="display-1 flotte">🍪</div>
      <h1 className="display-3 fw-bold">404</h1>
      <h2>Nos biscuits sont encore au four !</h2>
      <p className="lead">Cette page est en préparation : nous ne les proposons pas encore.</p>
      <Link to="/produits" className="btn btn-rose btn-lg">Voir nos autres douceurs</Link>
    </div>
  );
}
