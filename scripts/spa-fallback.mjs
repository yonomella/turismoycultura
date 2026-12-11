// GitHub Pages no sabe que es una SPA: si alguien entra directamente en
// /caravaca, devuelve 404.html. Copiamos index.html como 404.html para que
// React Router se encargue de la ruta.
import { copyFileSync } from 'node:fs';

copyFileSync('dist/index.html', 'dist/404.html');
console.log('dist/404.html creado (fallback SPA para GitHub Pages)');
