/*
 * Capa de servicios: login, registro, contacto y suscripción.
 *
 * IMPLEMENTACIÓN DE DEMOSTRACIÓN. Guarda los datos en localStorage, en el
 * propio navegador: nada llega a un servidor y las contraseñas no están
 * protegidas. Sirve para probar la interfaz. Antes de publicar hay que
 * sustituir estas funciones por un servicio real (Supabase, Firebase o un
 * backend propio) sin tocar los componentes, que solo usan estas firmas.
 */

export interface Usuario {
  nombre: string;
  email: string;
}

const CLAVE_USUARIOS = 'tyc.demo.usuarios';
const CLAVE_SESION = 'tyc.demo.sesion';
const CLAVE_SUSCRIPCIONES = 'tyc.demo.suscripciones';
const CLAVE_MENSAJES = 'tyc.demo.mensajes';

function leer<T>(clave: string, porDefecto: T): T {
  try {
    const crudo = localStorage.getItem(clave);
    return crudo ? (JSON.parse(crudo) as T) : porDefecto;
  } catch {
    return porDefecto;
  }
}

function guardar(clave: string, valor: unknown) {
  localStorage.setItem(clave, JSON.stringify(valor));
}

const esperar = () => new Promise((r) => setTimeout(r, 400));
const normalizar = (email: string) => email.trim().toLowerCase();

type UsuarioGuardado = Usuario & { contrasena: string };

export async function registrar(nombre: string, email: string, contrasena: string): Promise<Usuario> {
  await esperar();
  const usuarios = leer<UsuarioGuardado[]>(CLAVE_USUARIOS, []);
  const correo = normalizar(email);
  if (usuarios.some((u) => u.email === correo)) {
    throw new Error('Ya hay una cuenta con ese correo. Entra con tu contraseña.');
  }
  const usuario = { nombre: nombre.trim(), email: correo };
  guardar(CLAVE_USUARIOS, [...usuarios, { ...usuario, contrasena }]);
  guardar(CLAVE_SESION, usuario);
  return usuario;
}

export async function entrar(email: string, contrasena: string): Promise<Usuario> {
  await esperar();
  const usuarios = leer<UsuarioGuardado[]>(CLAVE_USUARIOS, []);
  const encontrado = usuarios.find(
    (u) => u.email === normalizar(email) && u.contrasena === contrasena,
  );
  if (!encontrado) {
    throw new Error('El correo o la contraseña no coinciden.');
  }
  const usuario = { nombre: encontrado.nombre, email: encontrado.email };
  guardar(CLAVE_SESION, usuario);
  return usuario;
}

export function salir() {
  localStorage.removeItem(CLAVE_SESION);
}

export function sesionActual(): Usuario | null {
  return leer<Usuario | null>(CLAVE_SESION, null);
}

export async function suscribir(email: string): Promise<'nueva' | 'existente'> {
  await esperar();
  const lista = leer<string[]>(CLAVE_SUSCRIPCIONES, []);
  const correo = normalizar(email);
  if (lista.includes(correo)) return 'existente';
  guardar(CLAVE_SUSCRIPCIONES, [...lista, correo]);
  return 'nueva';
}

export async function enviarMensaje(email: string, mensaje: string): Promise<void> {
  await esperar();
  const mensajes = leer<unknown[]>(CLAVE_MENSAJES, []);
  guardar(CLAVE_MENSAJES, [
    ...mensajes,
    { email: normalizar(email), mensaje, fecha: new Date().toISOString() },
  ]);
}
