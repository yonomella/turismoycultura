import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import type { CategoriaLugar, Lugar } from '../types';

export const nombresCategoria: Record<CategoriaLugar, string> = {
  patrimonio: 'Patrimonio',
  religioso: 'Religioso',
  naturaleza: 'Naturaleza',
  museo: 'Museo',
  arqueologia: 'Arqueología',
  gastronomia: 'Gastronomía',
};

// Marcadores dibujados con CSS: evita el problema de rutas de las imágenes
// por defecto de Leaflet con Vite y encaja con la paleta de la web.
const iconos = new Map<CategoriaLugar, L.DivIcon>();
function icono(categoria: CategoriaLugar) {
  let i = iconos.get(categoria);
  if (!i) {
    i = L.divIcon({
      className: `marcador marcador-${categoria}`,
      html: '<span></span>',
      iconSize: [26, 26],
      iconAnchor: [13, 26],
      popupAnchor: [0, -24],
    });
    iconos.set(categoria, i);
  }
  return i;
}

/** Ajusta la vista para que se vean todos los lugares. */
function Encuadre({ lugares }: { lugares: Lugar[] }) {
  const map = useMap();
  useEffect(() => {
    if (lugares.length > 1) {
      map.fitBounds(L.latLngBounds(lugares.map((l) => l.coordenadas)), { padding: [40, 40] });
    }
  }, [map, lugares]);
  return null;
}

/** Cuando se elige un lugar desde la lista, vuela hasta él y abre su ficha. */
function Seleccion({ lugar, marcadores }: { lugar: Lugar | null; marcadores: Map<string, L.Marker> }) {
  const map = useMap();
  useEffect(() => {
    if (!lugar) return;
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const zoom = Math.max(map.getZoom(), 15);
    if (reducido) map.setView(lugar.coordenadas, zoom);
    else map.flyTo(lugar.coordenadas, zoom, { duration: 0.8 });
    marcadores.get(lugar.id)?.openPopup();
  }, [lugar, map, marcadores]);
  return null;
}

interface Props {
  centro: [number, number];
  zoom: number;
  lugares: Lugar[];
  seleccionado: Lugar | null;
  onSeleccionar: (id: string) => void;
}

export function MapaMunicipio({ centro, zoom, lugares, seleccionado, onSeleccionar }: Props) {
  const marcadores = useRef(new Map<string, L.Marker>());

  return (
    <MapContainer center={centro} zoom={zoom} scrollWheelZoom={false} className="mapa-municipio">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Encuadre lugares={lugares} />
      <Seleccion lugar={seleccionado} marcadores={marcadores.current} />
      {lugares.map((lugar) => (
        <Marker
          key={lugar.id}
          position={lugar.coordenadas}
          icon={icono(lugar.categoria)}
          title={lugar.nombre}
          ref={(m) => {
            if (m) marcadores.current.set(lugar.id, m);
            else marcadores.current.delete(lugar.id);
          }}
          eventHandlers={{ click: () => onSeleccionar(lugar.id) }}
        >
          <Popup>
            <strong className="popup-titulo">{lugar.nombre}</strong>
            <span className="popup-categoria">{nombresCategoria[lugar.categoria]}</span>
            <p>{lugar.descripcion}</p>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
