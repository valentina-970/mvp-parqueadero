/** Placa amarilla del vehículo dibujado. */
function Placa({ x, y, ancho, texto }) {
  return (
    <>
      <rect x={x} y={y} width={ancho} height="18" rx="3" fill="#fcd34d" stroke="#111827" strokeWidth="1.5" />
      <text x={x + ancho / 2} y={y + 14} textAnchor="middle" fontSize="12" fontWeight="800" fill="#111827">
        {texto}
      </text>
    </>
  );
}

function Carro({ placa }) {
  return (
    <>
      <rect x="30" y="118" width="120" height="34" rx="8" fill="#3b82f6" />
      <rect x="50" y="98" width="72" height="26" rx="8" fill="#2563eb" />
      <rect x="58" y="104" width="56" height="14" rx="4" fill="#bfdbfe" />
      <circle cx="62" cy="154" r="13" fill="#111827" />
      <circle cx="120" cy="154" r="13" fill="#111827" />
      {placa && <Placa x={82} y={134} ancho={64} texto={placa} />}
    </>
  );
}

/** Moto de perfil, mirando hacia la barrera, con su conductor y la placa atrás. */
function Moto({ placa }) {
  return (
    <>
      {/* Ruedas */}
      <circle cx="58" cy="150" r="16" fill="#111827" />
      <circle cx="58" cy="150" r="5" fill="#6b7280" />
      <circle cx="140" cy="150" r="16" fill="#111827" />
      <circle cx="140" cy="150" r="5" fill="#6b7280" />
      {/* Horquilla, manubrio y farola */}
      <line x1="140" y1="150" x2="126" y2="110" stroke="#9ca3af" strokeWidth="5" strokeLinecap="round" />
      <line x1="120" y1="106" x2="134" y2="102" stroke="#9ca3af" strokeWidth="5" strokeLinecap="round" />
      <circle cx="134" cy="116" r="5" fill="#fde68a" />
      {/* Chasis: basculante, motor, tanque y sillín */}
      <line x1="58" y1="150" x2="92" y2="136" stroke="#9ca3af" strokeWidth="6" strokeLinecap="round" />
      <rect x="86" y="128" width="30" height="18" rx="4" fill="#4b5563" />
      <path d="M78 128 Q84 110 106 112 L128 116 L124 130 Z" fill="#3b82f6" />
      <rect x="54" y="118" width="40" height="9" rx="4" fill="#1f2937" />
      {/* Conductor */}
      <line x1="80" y1="118" x2="100" y2="138" stroke="#1e293b" strokeWidth="9" strokeLinecap="round" />
      <line x1="80" y1="116" x2="90" y2="90" stroke="#334155" strokeWidth="13" strokeLinecap="round" />
      <line x1="92" y1="96" x2="122" y2="104" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
      <circle cx="94" cy="78" r="12" fill="#2563eb" />
      <rect x="96" y="73" width="10" height="7" rx="2" fill="#bfdbfe" />
      {placa && <Placa x={8} y={124} ancho={60} texto={placa} />}
    </>
  );
}

/**
 * Escena de la sede para el simulador del celular: una vía, la cámara, un vehículo con su
 * placa y la barrera. El vehículo es un carro o una moto según `tipo`. `abierta` puede ser
 * true (barrera levantada, luz verde), false (barrera horizontal, luz roja) o null (sin
 * lectura todavía: barrera cerrada, luz apagada). Es solo una ilustración de interfaz; la
 * decisión real la toma la API.
 */
export default function EscenaSede({ placa, abierta, tipo = 'CARRO' }) {
  const levantada = abierta === true;
  const luz = abierta === true ? '#22c55e' : abierta === false ? '#ef4444' : '#64748b';
  const franjas = levantada ? '#22c55e' : '#ef4444';

  return (
    <svg
      className="escena-sede"
      viewBox="0 0 360 200"
      role="img"
      aria-label={levantada ? 'Barrera abierta' : 'Barrera cerrada'}
    >
      <rect width="360" height="200" fill="#1e3a5f" />
      <rect y="120" width="360" height="80" fill="#374151" />
      <rect y="112" width="360" height="12" fill="#4b5563" />
      {[20, 100, 180, 260, 330].map((x) => (
        <rect key={x} x={x} y="170" width="30" height="4" fill="#e5e7eb" />
      ))}

      {/* Cámara */}
      <rect x="296" y="34" width="46" height="22" rx="4" fill="#e5e7eb" />
      <circle cx="308" cy="45" r="5" fill="#0ea5e9" />
      <rect x="316" y="56" width="5" height="62" fill="#9ca3af" />

      {/* Vehículo: avanza cuando la barrera abre */}
      <g className="escena-vehiculo" style={{ transform: levantada ? 'translateX(70px)' : 'translateX(0)' }}>
        {tipo === 'MOTO' ? <Moto placa={placa} /> : <Carro placa={placa} />}
      </g>

      {/* Barrera: caseta, brazo y luz */}
      <rect x="236" y="104" width="18" height="48" rx="3" fill="#f59e0b" />
      <circle cx="245" cy="94" r="7" fill={luz} />
      <g
        className="escena-brazo"
        style={{ transform: `rotate(${levantada ? 80 : 0}deg)`, transformOrigin: '245px 112px' }}
      >
        <rect x="100" y="108" width="145" height="8" rx="2" fill="#f9fafb" />
        {[110, 140, 170, 200].map((x) => (
          <rect key={x} x={x} y="108" width="15" height="8" fill={franjas} />
        ))}
      </g>
    </svg>
  );
}
