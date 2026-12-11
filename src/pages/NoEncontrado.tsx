import { Link } from 'react-router';

export function NoEncontrado() {
  return (
    <section className="no-encontrado">
      <h1>Esta página no existe</h1>
      <p>Puede que el enlace esté mal escrito o que el municipio aún no esté en la web.</p>
      <Link to="/" className="boton">Ir al mapa de la comarca</Link>
    </section>
  );
}
