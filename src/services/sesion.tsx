import { createContext, useContext, useState, type ReactNode } from 'react';
import { salir, sesionActual, type Usuario } from './api';

interface Sesion {
  usuario: Usuario | null;
  iniciar: (u: Usuario) => void;
  cerrar: () => void;
}

const SesionContext = createContext<Sesion | null>(null);

export function SesionProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(sesionActual);

  const valor: Sesion = {
    usuario,
    iniciar: setUsuario,
    cerrar: () => {
      salir();
      setUsuario(null);
    },
  };

  return <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>;
}

export function useSesion(): Sesion {
  const ctx = useContext(SesionContext);
  if (!ctx) throw new Error('useSesion debe usarse dentro de <SesionProvider>');
  return ctx;
}
