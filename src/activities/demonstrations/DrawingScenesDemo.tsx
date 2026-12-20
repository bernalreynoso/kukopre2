import { useState } from 'react';
import { DrawingSceneId } from '../../types/kuko';
import { CharacterImage } from '../../components/CharacterImage';

interface DrawingScenesDemoProps {
  scene: DrawingSceneId;
  characterId: string;
  stepIndex: number;
  onInteract: () => void;
}

const SWATCHES = [
  { name: 'Rojo coral', hex: '#F58B78' },
  { name: 'Azul cielo', hex: '#68B9E8' },
  { name: 'Amarillo miel', hex: '#FFD166' },
  { name: 'Verde menta', hex: '#79C9A4' },
  { name: 'Lavanda', hex: '#B8A1E3' },
];

export function DrawingScenesDemo({
  scene,
  characterId,
  stepIndex,
  onInteract,
}: DrawingScenesDemoProps) {
  const [selectedColor, setSelectedColor] = useState(SWATCHES[0].hex);
  const [secondColor, setSecondColor] = useState(SWATCHES[3].hex);
  const [tappedPart, setTappedPart] = useState<string | null>(null);
  const [doorOpen, setDoorOpen] = useState(false);

  const showColorPicker = [
    'cape-portrait',
    'flower-simple',
    'garden-flower',
    'boat-waves',
    'half-fruit',
    'victory-medal',
  ].includes(scene);

  // Escena especial: Semana 1 Lunes "Mi cara"
  if (scene === 'face') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          {/* Kuko original interactivo para señalar ojos y boca */}
          <div className="rounded-3xl bg-[#FAF1E4] border-2 border-[#EADFD1] p-4 flex flex-col items-center">
            <p className="text-xs font-bold text-[#563826] mb-2">
              Toca los botones para señalar con Kuko:
            </p>
            <CharacterImage characterId="kuko" className="w-32 h-32 object-contain" />
            <div className="flex flex-wrap justify-center gap-2 mt-3">
              {[
                { id: 'ojos', label: 'Ojos', msg: 'Con mis ojos puedo mirar tus dibujos.' },
                { id: 'boca', label: 'Boca', msg: 'Con mi boca puedo sonreír, hablar y comer.' },
              ].map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => {
                    onInteract();
                    setTappedPart(part.msg);
                  }}
                  className="min-h-[44px] px-4 rounded-xl bg-white border-2 border-[#EADFD1] hover:border-[#68B9E8] font-display font-bold text-sm text-[#563826] cursor-pointer"
                >
                  {part.label}
                </button>
              ))}
            </div>
            {tappedPart && (
              <p className="mt-2 text-xs font-bold text-[#1D7056] text-center">{tappedPart}</p>
            )}
          </div>

          {/* Dibujo paso a paso de la carita */}
          <div className="rounded-3xl bg-white border-2 border-[#EADFD1] p-4 flex flex-col items-center">
            <p className="text-xs font-bold text-[#563826]/75 mb-1">Ejemplo en tu cuadro</p>
            <svg viewBox="0 0 180 150" className="w-44 h-36">
              <circle
                cx="90"
                cy="78"
                r="52"
                fill="#FFF4DF"
                stroke="#563826"
                strokeWidth="4"
                opacity={stepIndex >= 0 ? 1 : 0.25}
              />
              {stepIndex >= 1 && (
                <>
                  <circle cx="70" cy="68" r="7" fill="#263B52" />
                  <circle cx="110" cy="68" r="7" fill="#263B52" />
                  <circle cx="68" cy="66" r="2" fill="#FFFFFF" />
                  <circle cx="108" cy="66" r="2" fill="#FFFFFF" />
                </>
              )}
              {stepIndex >= 2 && (
                <>
                  <circle cx="57" cy="84" r="7" fill="#F58B78" opacity="0.45" />
                  <circle cx="123" cy="84" r="7" fill="#F58B78" opacity="0.45" />
                  <path
                    d="M66 92 Q90 116 114 92"
                    fill="none"
                    stroke="#563826"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </>
              )}
            </svg>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {showColorPicker && (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <span className="text-xs font-bold text-[#563826]">
            {scene === 'half-fruit' ? 'Color interior:' : 'Elige un color:'}
          </span>
          {SWATCHES.map((sw) => (
            <button
              key={sw.hex}
              type="button"
              onClick={() => {
                onInteract();
                setSelectedColor(sw.hex);
              }}
              aria-label={`Color ${sw.name}`}
              className={`w-10 h-10 rounded-full border-[3px] cursor-pointer transition-transform ${
                selectedColor === sw.hex ? 'border-[#563826] scale-110' : 'border-white shadow-sm'
              }`}
              style={{ backgroundColor: sw.hex }}
            />
          ))}

          {scene === 'half-fruit' && (
            <>
              <span className="text-xs font-bold text-[#563826] ml-2">Cáscara:</span>
              {SWATCHES.map((sw) => (
                <button
                  key={`outer-${sw.hex}`}
                  type="button"
                  onClick={() => {
                    onInteract();
                    setSecondColor(sw.hex);
                  }}
                  aria-label={`Cáscara ${sw.name}`}
                  className={`w-9 h-9 rounded-full border-[3px] cursor-pointer ${
                    secondColor === sw.hex ? 'border-[#563826] scale-110' : 'border-white shadow-sm'
                  }`}
                  style={{ backgroundColor: sw.hex }}
                />
              ))}
            </>
          )}
        </div>
      )}

      <div className="rounded-3xl bg-white border-2 border-[#EADFD1] p-4 flex flex-col items-center justify-center min-h-[210px]">
        {scene === 'cape-portrait' && (
          <svg viewBox="0 0 260 180" className="w-64 h-44">
            {stepIndex >= 1 && (
              <path
                d="M110 74 L58 152 Q130 166 202 152 L150 74 Z"
                fill={selectedColor}
                stroke="#563826"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
            )}
            <circle cx="130" cy="48" r="24" fill="#FFF4DF" stroke="#563826" strokeWidth="3.5" />
            <circle cx="122" cy="45" r="3" fill="#563826" />
            <circle cx="138" cy="45" r="3" fill="#563826" />
            <path d="M120 55 Q130 63 140 55" fill="none" stroke="#563826" strokeWidth="3" strokeLinecap="round" />
            <rect x="112" y="74" width="36" height="54" rx="14" fill="#68B9E8" stroke="#563826" strokeWidth="3.5" />
            <path d="M112 86 L84 68 M148 86 L176 68" stroke="#563826" strokeWidth="5" strokeLinecap="round" />
            {stepIndex >= 2 && (
              <polygon points="130,86 133,93 141,94 135,99 137,107 130,103 123,107 125,99 119,94 127,93" fill="#FFD166" stroke="#563826" strokeWidth="2" />
            )}
          </svg>
        )}

        {scene === 'favorite-corner' && (
          <svg viewBox="0 0 260 180" className="w-64 h-44">
            <rect x="24" y="138" width="212" height="22" rx="10" fill="#FFD166" opacity="0.5" />
            <rect x="44" y="88" width="90" height="52" rx="16" fill="#B8A1E3" stroke="#563826" strokeWidth="3.5" />
            {stepIndex >= 1 && (
              <circle cx="186" cy="116" r="26" fill="#F58B78" stroke="#563826" strokeWidth="3.5" />
            )}
            {stepIndex >= 2 && (
              <rect x="150" y="54" width="54" height="36" rx="8" fill="#79C9A4" stroke="#563826" strokeWidth="3" />
            )}
          </svg>
        )}

        {scene === 'giant-door' && (
          <div className="flex flex-col items-center gap-3">
            <svg viewBox="0 0 260 180" className="w-64 h-44">
              <polygon points="46,66 130,16 214,66" fill="#F58B78" stroke="#563826" strokeWidth="3.5" strokeLinejoin="round" />
              <rect x="58" y="66" width="144" height="100" rx="8" fill="#FFF4DF" stroke="#563826" strokeWidth="3.5" />
              {/* Interior al abrir */}
              <rect x="92" y="82" width="76" height="84" rx="34" fill="#EEF7FD" stroke="#563826" strokeWidth="3" />
              {(doorOpen || stepIndex >= 2) && (
                <circle cx="130" cy="126" r="18" fill="#FFD166" stroke="#563826" strokeWidth="3" />
              )}
              {/* Puerta gigante */}
              <rect
                x={doorOpen ? 56 : 92}
                y="82"
                width={doorOpen ? 36 : 76}
                height="84"
                rx="18"
                fill="#79C9A4"
                stroke="#563826"
                strokeWidth="3.5"
              />
              <circle cx={doorOpen ? 82 : 154} cy="128" r="5" fill="#FFD166" stroke="#563826" strokeWidth="2" />
            </svg>
            <button
              type="button"
              onClick={() => {
                onInteract();
                setDoorOpen((prev) => !prev);
              }}
              className="min-h-[44px] px-4 rounded-xl bg-[#FFD166] text-[#563826] font-display font-bold text-sm cursor-pointer"
            >
              {doorOpen ? 'Cerrar puerta gigante' : '¡Tocar para abrir la puerta!'}
            </button>
          </div>
        )}

        {scene === 'airplane-arms' && (
          <svg viewBox="0 0 260 180" className="w-64 h-44">
            <circle cx="130" cy="48" r="22" fill="#FFF4DF" stroke="#563826" strokeWidth="3.5" />
            <circle cx="123" cy="46" r="3" fill="#563826" />
            <circle cx="137" cy="46" r="3" fill="#563826" />
            <path d="M122 55 Q130 62 138 55" fill="none" stroke="#563826" strokeWidth="3" strokeLinecap="round" />
            <rect x="114" y="72" width="32" height="56" rx="12" fill="#79C9A4" stroke="#563826" strokeWidth="3.5" />
            {stepIndex >= 1 && (
              <>
                <line x1="114" y1="88" x2="36" y2="76" stroke="#F58B78" strokeWidth="10" strokeLinecap="round" />
                <line x1="146" y1="88" x2="224" y2="76" stroke="#F58B78" strokeWidth="10" strokeLinecap="round" />
              </>
            )}
            {stepIndex >= 2 && (
              <>
                <path d="M24 58 Q46 50 64 58" fill="none" stroke="#68B9E8" strokeWidth="4" strokeLinecap="round" />
                <path d="M196 58 Q214 50 236 58" fill="none" stroke="#68B9E8" strokeWidth="4" strokeLinecap="round" />
              </>
            )}
          </svg>
        )}

        {(scene === 'flower-simple' || scene === 'garden-flower') && (
          <svg viewBox="0 0 260 180" className="w-64 h-44">
            {stepIndex >= 2 && (
              <>
                <line x1="130" y1="90" x2="130" y2="164" stroke="#1D7056" strokeWidth="8" strokeLinecap="round" />
                <path d="M130 132 C152 120 166 132 152 146 C142 148 134 140 130 132 Z" fill="#79C9A4" stroke="#563826" strokeWidth="2.8" />
                <path d="M130 142 C108 130 94 142 108 156 C118 158 126 150 130 142 Z" fill="#79C9A4" stroke="#563826" strokeWidth="2.8" />
              </>
            )}
            {stepIndex >= 1 && (
              <>
                {[0, 60, 120, 180, 240, 300].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={deg}
                      cx={130 + Math.cos(rad) * 32}
                      cy={68 + Math.sin(rad) * 32}
                      r="18"
                      fill={selectedColor}
                      stroke="#563826"
                      strokeWidth="3"
                    />
                  );
                })}
              </>
            )}
            <circle cx="130" cy="68" r="20" fill="#FFD166" stroke="#563826" strokeWidth="3.5" />
          </svg>
        )}

        {scene === 'dino-shelter' && (
          <div className="relative w-64 h-44 flex items-end justify-center">
            <svg viewBox="0 0 260 180" className="absolute inset-0 w-full h-full">
              {/* Lluvia */}
              {[38, 80, 180, 222].map((x, idx) => (
                <line
                  key={x}
                  x1={x}
                  y1={12 + (idx % 2) * 14}
                  x2={x - 8}
                  y2={32 + (idx % 2) * 14}
                  stroke="#68B9E8"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              ))}
              {stepIndex >= 1 && (
                <polygon
                  points="52,72 130,24 208,72"
                  fill="#F58B78"
                  stroke="#563826"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
              )}
              {stepIndex >= 2 && (
                <>
                  <line x1="68" y1="72" x2="68" y2="168" stroke="#563826" strokeWidth="6" strokeLinecap="round" />
                  <line x1="192" y1="72" x2="192" y2="168" stroke="#563826" strokeWidth="6" strokeLinecap="round" />
                </>
              )}
            </svg>
            <CharacterImage characterId="dino" className="w-24 h-24 object-contain relative z-10 mb-2" />
          </div>
        )}

        {scene === 'boat-waves' && (
          <svg viewBox="0 0 260 180" className="w-64 h-44">
            {/* Barco igual al del cuaderno p. 45 */}
            <line x1="130" y1="24" x2="130" y2="96" stroke="#263B52" strokeWidth="4" />
            <polygon
              points="130,24 196,86 130,86"
              fill={stepIndex >= 2 ? selectedColor : '#FFFFFF'}
              stroke="#263B52"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <polygon
              points="64,96 196,96 174,124 86,124"
              fill="#FFF9EF"
              stroke="#263B52"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {stepIndex >= 1 && (
              <>
                <path d="M24 142 Q52 126 80 142 T136 142 T192 142 T236 142" fill="none" stroke="#68B9E8" strokeWidth="6" strokeLinecap="round" />
                <path d="M36 162 Q64 148 92 162 T148 162 T204 162 T236 162" fill="none" stroke="#68B9E8" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
              </>
            )}
          </svg>
        )}

        {scene === 'half-fruit' && (
          <svg viewBox="0 0 260 180" className="w-64 h-44">
            <path
              d="M42 74 A88 82 0 0 0 218 74 Z"
              fill={stepIndex >= 1 ? selectedColor : '#FFF9EF'}
              stroke={stepIndex >= 2 ? secondColor : '#563826'}
              strokeWidth={stepIndex >= 2 ? '16' : '4'}
              strokeLinejoin="round"
            />
            <path d="M42 74 A88 82 0 0 0 218 74 Z" fill="none" stroke="#563826" strokeWidth="3" />
            {stepIndex >= 1 && (
              <>
                <circle cx="96" cy="102" r="4" fill="#563826" />
                <circle cx="130" cy="116" r="4" fill="#563826" />
                <circle cx="164" cy="102" r="4" fill="#563826" />
              </>
            )}
          </svg>
        )}

        {scene === 'cloud-car' && (
          <svg viewBox="0 0 260 180" className="w-64 h-44">
            <path
              d="M72 108 C48 108 44 82 64 74 C66 48 100 40 122 54 C140 36 184 44 188 70 C212 76 208 108 182 108 Z"
              fill="#EEF7FD"
              stroke="#563826"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {stepIndex >= 1 && (
              <>
                <circle cx="92" cy="118" r="18" fill="#563826" />
                <circle cx="92" cy="118" r="8" fill="#FFD166" />
                <circle cx="168" cy="118" r="18" fill="#563826" />
                <circle cx="168" cy="118" r="8" fill="#FFD166" />
              </>
            )}
            {stepIndex >= 2 && (
              <>
                <line x1="20" y1="146" x2="240" y2="146" stroke="#563826" strokeWidth="8" strokeLinecap="round" />
                <line x1="40" y1="146" x2="220" y2="146" stroke="#FFD166" strokeWidth="3" strokeDasharray="14 12" />
              </>
            )}
          </svg>
        )}

        {(scene === 'night-light' || scene === 'dream-moon') && (
          <svg viewBox="0 0 260 180" className="w-64 h-44">
            <rect x="16" y="14" width="228" height="152" rx="22" fill="#263B52" />
            <path
              d="M140 44 A44 44 0 1 0 140 134 A32 32 0 1 1 140 44 Z"
              fill="#FFD166"
              stroke="#FFF9EF"
              strokeWidth="2.5"
            />
            {stepIndex >= 1 && (
              <>
                <circle cx="66" cy="56" r="5" fill="#FFF9EF" />
                <circle cx="198" cy="60" r="6" fill="#FFD166" />
                <circle cx="190" cy="126" r="4" fill="#FFF9EF" />
              </>
            )}
            {stepIndex >= 2 && (
              <polygon points="74,116 78,124 87,125 80,131 82,140 74,135 66,140 68,131 61,125 70,124" fill="#FFD166" />
            )}
          </svg>
        )}

        {scene === 'friendship-gift' && (
          <svg viewBox="0 0 260 180" className="w-64 h-44">
            <rect x="76" y="68" width="108" height="84" rx="12" fill="#F58B78" stroke="#563826" strokeWidth="3.5" />
            {stepIndex >= 1 && (
              <>
                <rect x="120" y="68" width="20" height="84" fill="#FFD166" stroke="#563826" strokeWidth="3" />
                <rect x="76" y="100" width="108" height="20" fill="#FFD166" stroke="#563826" strokeWidth="3" />
              </>
            )}
            {stepIndex >= 2 && (
              <>
                <ellipse cx="112" cy="54" rx="18" ry="12" fill="#FFD166" stroke="#563826" strokeWidth="3" />
                <ellipse cx="148" cy="54" rx="18" ry="12" fill="#FFD166" stroke="#563826" strokeWidth="3" />
                <circle cx="130" cy="58" r="8" fill="#F58B78" stroke="#563826" strokeWidth="2.5" />
              </>
            )}
          </svg>
        )}

        {scene === 'market-table' && (
          <svg viewBox="0 0 260 180" className="w-64 h-44">
            <rect x="44" y="96" width="172" height="18" rx="6" fill="#D9A875" stroke="#563826" strokeWidth="3.5" />
            <line x1="64" y1="114" x2="64" y2="162" stroke="#563826" strokeWidth="8" strokeLinecap="round" />
            <line x1="196" y1="114" x2="196" y2="162" stroke="#563826" strokeWidth="8" strokeLinecap="round" />
            {stepIndex >= 1 && (
              <>
                <circle cx="94" cy="76" r="18" fill="#F58B78" stroke="#563826" strokeWidth="3" />
                <circle cx="132" cy="76" r="18" fill="#FFD166" stroke="#563826" strokeWidth="3" />
                <circle cx="170" cy="76" r="18" fill="#79C9A4" stroke="#563826" strokeWidth="3" />
              </>
            )}
          </svg>
        )}

        {scene === 'victory-medal' && (
          <svg viewBox="0 0 260 180" className="w-64 h-44">
            {stepIndex >= 1 && (
              <>
                <path d="M96 18 L120 78" stroke="#68B9E8" strokeWidth="16" strokeLinecap="round" />
                <path d="M164 18 L140 78" stroke="#F58B78" strokeWidth="16" strokeLinecap="round" />
              </>
            )}
            <circle cx="130" cy="112" r="44" fill={selectedColor} stroke="#563826" strokeWidth="4" />
            <circle cx="130" cy="112" r="34" fill="none" stroke="#FFF9EF" strokeWidth="3" strokeDasharray="6 4" />
            {stepIndex >= 2 && (
              <polygon points="130,86 137,103 155,104 141,115 145,133 130,123 115,133 119,115 105,104 123,103" fill="#FFF9EF" stroke="#563826" strokeWidth="2.5" />
            )}
          </svg>
        )}

        {/* Fallback para escenas de dibujo con personaje acompañante */}
        {[
          'favorite-toy',
          'animal-friend',
          'rain-clouds',
          'big-fruit',
          'dream-trip',
          'happy-smile',
          'shop-item',
          'favorite-page',
        ].includes(scene) && (
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <CharacterImage characterId={characterId} className="w-28 h-28 object-contain" />
            <div className="rounded-2xl bg-[#FFF9EF] border-2 border-dashed border-[#563826]/35 px-6 py-5 text-center max-w-xs">
              <p className="font-display font-bold text-[#563826] text-base">
                {stepIndex === 0
                  ? 'Primero platícalo y muéstralo con tus manos'
                  : stepIndex === 1
                    ? 'Ahora haz tu dibujo grande dentro del cuadro'
                    : '¡Enséñaselo a tu familia y cuéntales qué dibujaste!'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
