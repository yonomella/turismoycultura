import { createContext, useContext, useState } from 'react';
import { Link, Outlet } from 'react-router';
import { useSesion } from '../services/sesion';
import { Dialogo } from './Dialogo';
import { FormAcceso, FormContacto, FormSuscripcion } from './Formularios';

type DialogoAbierto = 'acceso' | 'contacto' | null;

const AbrirContactoContext = createContext<() => void>(() => {});
/** Permite abrir el formulario de contacto desde cualquier página. */
export const useAbrirContacto = () => useContext(AbrirContactoContext);

export function Layout() {
  const [dialogo, setDialogo] = useState<DialogoAbierto>(null);
  const { usuario, cerrar } = useSesion();
  const cerrarDialogo = () => setDialogo(null);

  return (
    <AbrirContactoContext.Provider value={() => setDialogo('contacto')}>
      <a href="#contenido" className="saltar">Saltar al contenido</a>
      <header className="cabecera">
        <Link to="/" className="marca">
          Noroeste <span>de Murcia</span>
        </Link>
        <nav className="nav" aria-label="Cuenta y contacto">
          <a href="#suscripcion">Novedades</a>
          <button type="button" onClick={() => setDialogo('contacto')}>Contacto</button>
          {usuario ? (
            <span className="nav-usuario">
              Hola, {usuario.nombre}
              <button type="button" onClick={cerrar}>Salir</button>
            </span>
          ) : (
            <button type="button" className="nav-entrar" onClick={() => setDialogo('acceso')}>
              Entrar
            </button>
          )}
        </nav>
      </header>

      <main id="contenido">
        <Outlet />
      </main>

      <footer className="pie">
        <section id="suscripcion" className="pie-suscripcion" aria-labelledby="titulo-suscripcion">
          <h2 id="titulo-suscripcion">Novedades del Noroeste</h2>
          <p>Un correo cuando añadamos lugares, fiestas o rutas. Nada más.</p>
          <FormSuscripcion />
        </section>
        <p className="pie-legal">
          © {new Date().getFullYear()} Turismo y Cultura ·{' '}
          <button type="button" className="enlace" onClick={() => setDialogo('contacto')}>
            Escríbenos
          </button>
        </p>
      </footer>

      <Dialogo abierto={dialogo === 'acceso'} titulo="Tu cuenta" onCerrar={cerrarDialogo}>
        <FormAcceso onHecho={cerrarDialogo} />
      </Dialogo>
      <Dialogo abierto={dialogo === 'contacto'} titulo="Contacto" onCerrar={cerrarDialogo}>
        <FormContacto />
      </Dialogo>
    </AbrirContactoContext.Provider>
  );
}
