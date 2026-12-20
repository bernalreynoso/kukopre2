import { PointerEvent, useEffect, useRef, useState } from 'react';
import { Eraser, Sparkles } from 'lucide-react';
import { TracingVariant } from '../../types/kuko';

interface TracingPathDemoProps {
  variant: TracingVariant;
  stepIndex: number;
  reduceMotion: boolean;
  onInteract: () => void;
}

interface PathDef {
  d: string;
  start: { x: number; y: number };
  end: { x: number; y: number };
  label: string;
}

const PATH_DEFS: Record<TracingVariant, PathDef> = {
  ramps: {
    d: 'M 48 56 L 352 128',
    start: { x: 48, y: 56 },
    end: { x: 352, y: 128 },
    label: 'Rampa suave hacia abajo',
  },
  straight: {
    d: 'M 48 92 L 352 92',
    start: { x: 48, y: 92 },
    end: { x: 352, y: 92 },
    label: 'Camino recto de izquierda a derecha',
  },
  'zigzag-down': {
    d: 'M 48 64 L 124 128 L 200 64 L 276 128 L 352 64',
    start: { x: 48, y: 64 },
    end: { x: 352, y: 64 },
    label: 'Sube y baja como picos',
  },
  waves: {
    d: 'M 48 92 C 86 140, 122 140, 160 92 C 198 44, 234 44, 272 92 C 304 134, 326 134, 352 92',
    start: { x: 48, y: 92 },
    end: { x: 352, y: 92 },
    label: 'Olas suaves',
  },
  mountains: {
    d: 'M 48 124 L 124 52 L 200 124 L 276 52 L 352 124',
    start: { x: 48, y: 124 },
    end: { x: 352, y: 124 },
    label: 'Montañas que suben y bajan',
  },
  river: {
    d: 'M 48 86 C 84 138, 120 138, 156 86 C 192 36, 228 36, 264 86 C 300 136, 328 136, 352 86',
    start: { x: 48, y: 86 },
    end: { x: 352, y: 86 },
    label: 'El río con curvas suaves',
  },
  jumps: {
    d: 'M 48 124 Q 124 32 200 124 Q 276 32 352 124',
    start: { x: 48, y: 124 },
    end: { x: 352, y: 124 },
    label: 'Dos saltos grandes',
  },
  road: {
    d: 'M 48 106 C 86 46, 126 46, 164 106 C 202 152, 238 152, 276 92 C 306 46, 330 46, 352 96',
    start: { x: 48, y: 106 },
    end: { x: 352, y: 96 },
    label: 'La carretera con curvas',
  },
  stairs: {
    d: 'M 48 50 L 124 50 L 124 76 L 200 76 L 200 102 L 276 102 L 276 128 L 352 128',
    start: { x: 48, y: 50 },
    end: { x: 352, y: 128 },
    label: 'Escaleras que bajan poquito a poquito',
  },
  smiles: {
    d: 'M 48 64 Q 200 156 352 64',
    start: { x: 48, y: 64 },
    end: { x: 352, y: 64 },
    label: 'Gran sonrisa curva',
  },
  roofs: {
    d: 'M 48 124 L 124 54 L 200 124 L 276 54 L 352 124',
    start: { x: 48, y: 124 },
    end: { x: 352, y: 124 },
    label: 'Techos en pico',
  },
  'grand-route': {
    d: 'M 48 92 C 110 92, 130 62, 178 72 C 224 82, 240 132, 286 116 C 318 104, 334 62, 352 86',
    start: { x: 48, y: 92 },
    end: { x: 352, y: 86 },
    label: 'La gran ruta de la feria',
  },
};

export function TracingPathDemo({
  variant,
  stepIndex,
  reduceMotion,
  onInteract,
}: TracingPathDemoProps) {
  const pathDef = PATH_DEFS[variant] ?? PATH_DEFS.ramps;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const guidePathRef = useRef<SVGPathElement | null>(null);
  const [animProgress, setAnimProgress] = useState(0);
  const [userPoints, setUserPoints] = useState<string[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [reachedStar, setReachedStar] = useState(false);
  const [markerPos, setMarkerPos] = useState(pathDef.start);

  // Actualizar posición del dedito/crayón animado a lo largo de la ruta real SVG
  useEffect(() => {
    const pathEl = guidePathRef.current;
    if (!pathEl) return;
    const totalLen = pathEl.getTotalLength();

    if (stepIndex === 0) {
      setAnimProgress(0);
      const pt = pathEl.getPointAtLength(0);
      setMarkerPos({ x: pt.x, y: pt.y });
      return;
    }

    if (reduceMotion) {
      setAnimProgress(1);
      const pt = pathEl.getPointAtLength(totalLen);
      setMarkerPos({ x: pt.x, y: pt.y });
      return;
    }

    let rafId = 0;
    const duration = 2600;
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      setAnimProgress(t);
      const pt = pathEl.getPointAtLength(totalLen * t);
      setMarkerPos({ x: pt.x, y: pt.y });
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [stepIndex, variant, reduceMotion]);

  const toSvgCoords = (e: PointerEvent<SVGSVGElement>) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 400;
    const y = ((e.clientY - rect.top) / rect.height) * 180;
    return { x, y };
  };

  const handlePointerDown = (e: PointerEvent<SVGSVGElement>) => {
    onInteract();
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toSvgCoords(e);
    if (!pt) return;
    setIsDrawing(true);
    setReachedStar(false);
    setUserPoints([`${pt.x.toFixed(1)},${pt.y.toFixed(1)}`]);
  };

  const handlePointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (!isDrawing) return;
    const pt = toSvgCoords(e);
    if (!pt) return;
    setUserPoints((prev) => [...prev, `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`]);
    const distToStar = Math.hypot(pt.x - pathDef.end.x, pt.y - pathDef.end.y);
    if (distToStar < 32) {
      setReachedStar(true);
    }
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
  };

  const starPoints = (cx: number, cy: number) => {
    const pts: string[] = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 15 : 7;
      const a = (Math.PI / 5) * i - Math.PI / 2;
      pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
    }
    return pts.join(' ');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-[#563826] px-1">
        <span>{pathDef.label} · ¡Practica aquí con tu dedito!</span>
        {userPoints.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setUserPoints([]);
              setReachedStar(false);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-[#EADFD1] hover:bg-[#FFF1D6] text-xs font-bold text-[#563826] cursor-pointer"
          >
            <Eraser className="w-3.5 h-3.5" />
            <span>Limpiar prueba</span>
          </button>
        )}
      </div>

      <div className="rounded-3xl bg-white border-2 border-[#EADFD1] p-2 sm:p-4 select-none">
        <svg
          ref={svgRef}
          viewBox="0 0 400 180"
          className="w-full h-auto touch-none cursor-crosshair"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={`Área de práctica de trazo: ${pathDef.label}`}
        >
          {/* Pistas punteadas como en el cuaderno */}
          <path
            ref={guidePathRef}
            d={pathDef.d}
            fill="none"
            stroke="#94A3B8"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1 14"
          />

          {/* Trazo de demostración */}
          {stepIndex >= 1 && (
            <path
              d={pathDef.d}
              fill="none"
              stroke={stepIndex >= 2 ? '#F58B78' : '#68B9E8'}
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.65"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={100 * (1 - animProgress)}
            />
          )}

          {/* Trazo del peque con dedo o mouse */}
          {userPoints.length > 1 && (
            <polyline
              points={userPoints.join(' ')}
              fill="none"
              stroke="#563826"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeOpacity="0.85"
            />
          )}

          {/* Punto grande verde de inicio (izquierda) */}
          <circle
            cx={pathDef.start.x}
            cy={pathDef.start.y}
            r={stepIndex === 0 ? 12 : 10}
            fill="#1D7056"
            stroke="#FFF9EF"
            strokeWidth="3"
          />

          {/* Estrella meta (derecha) */}
          <polygon
            points={starPoints(pathDef.end.x, pathDef.end.y)}
            fill={reachedStar || animProgress > 0.95 ? '#FFD166' : '#1D7056'}
            stroke="#563826"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Indicador de crayón / dedito guía */}
          <g transform={`translate(${markerPos.x}, ${markerPos.y})`}>
            {stepIndex >= 2 ? (
              <g transform="translate(0, -18) rotate(-25)">
                <rect x="-5" y="-22" width="10" height="22" rx="2" fill="#F58B78" stroke="#563826" strokeWidth="2" />
                <polygon points="-5,0 0,9 5,0" fill="#F58B78" stroke="#563826" strokeWidth="2" />
              </g>
            ) : (
              <circle
                r="11"
                fill="#FFD166"
                fillOpacity="0.85"
                stroke="#563826"
                strokeWidth="2.5"
              />
            )}
          </g>
        </svg>
      </div>

      {reachedStar && (
        <div className="rounded-2xl bg-[#EEF9F4] border border-[#79C9A4] p-2.5 text-center flex items-center justify-center gap-2 text-sm font-bold text-[#1D7056]">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>¡Llegaste a la estrella! Ahora ya puedes hacerlo en tu cuaderno impreso.</span>
        </div>
      )}
    </div>
  );
}
