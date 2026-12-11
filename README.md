# turismoycultura

Web de los puntos culturales y turísticos de la comarca del Noroeste de Murcia: Bullas, Calasparra, Caravaca de la Cruz, Cehegín y Moratalla.

Está hecha con React, TypeScript y Vite. Los mapas de los municipios usan Leaflet sobre OpenStreetMap.

## Puesta en marcha

```bash
npm install
npm run dev      # servidor de desarrollo en http://localhost:5173
npm run build    # compila en dist/ (incluye 404.html para GitHub Pages)
```

## Estructura

| Ruta | Contenido |
|---|---|
| `src/data/municipios.ts` | Contenido de cada municipio: historia, leyendas, fiestas y lugares con coordenadas |
| `src/data/comarca.ts` | Polígonos del mapa SVG de la comarca |
| `src/pages/` | Portada, página de municipio y 404 |
| `src/components/` | Mapas, cabecera y pie, diálogos y formularios |
| `src/services/api.ts` | Login, registro, contacto y suscripción (**demo**) |
| `legacy/` | Versión anterior en HTML estático, solo como referencia |

Para añadir un municipio, se añade su entrada en `municipios.ts` y su polígono en `comarca.ts`.

## Pendiente antes de publicar

- `src/services/api.ts` es una **demo** que guarda los datos en el `localStorage` del navegador. Nada llega a un servidor. Hay que conectarlo a un servicio real (Supabase, Firebase o un backend propio).
- Revisar los textos y las coordenadas de los lugares con fuentes locales, porque son aproximados.
