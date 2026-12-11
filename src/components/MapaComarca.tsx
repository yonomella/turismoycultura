import { useNavigate } from 'react-router';
import { zonasComarca } from '../data/comarca';

interface Props {
  activo: string | null;
  onActivar: (id: string | null) => void;
}

/**
 * Mapa SVG de la comarca. Cada municipio es un enlace navegable con teclado.
 * El municipio activo se dibuja el último para que su borde quede por encima
 * de los vecinos (en SVG no existe z-index).
 */
export function MapaComarca({ activo, onActivar }: Props) {
  const navigate = useNavigate();
  const ordenadas = [...zonasComarca].sort((a, b) =>
    a.id === activo ? 1 : b.id === activo ? -1 : 0,
  );

  return (
    <svg
      className="mapa-comarca"
      viewBox="0 0 662 552"
      role="group"
      aria-label="Mapa de la comarca del Noroeste de Murcia. Elige un municipio."
      onMouseLeave={() => onActivar(null)}
    >
      {ordenadas.map((zona) => (
        <a
          key={zona.id}
          href={`/${zona.id}`}
          aria-label={zona.etiqueta.texto}
          className={`zona zona-${zona.id}${activo === zona.id ? ' activa' : ''}`}
          onMouseEnter={() => onActivar(zona.id)}
          onFocus={() => onActivar(zona.id)}
          onClick={(e) => {
            e.preventDefault();
            navigate(`/${zona.id}`);
          }}
        >
          <polygon points={zona.puntos} />
        </a>
      ))}
      <g className="etiquetas" aria-hidden="true">
        {zonasComarca.map((zona) => (
          <text
            key={zona.id}
            x={zona.etiqueta.x}
            y={zona.etiqueta.y}
            className={activo === zona.id ? 'activa' : undefined}
          >
            {zona.etiqueta.texto}
          </text>
        ))}
      </g>
    </svg>
  );
}
