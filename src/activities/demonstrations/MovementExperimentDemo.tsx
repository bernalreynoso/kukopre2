import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ExperimentSceneId, MovementSceneId } from '../../types/kuko';
import { CharacterImage } from '../../components/CharacterImage';

export function MovementDemo({
  scene,
  characterId,
  stepIndex,
  onInteract,
}: {
  scene: MovementSceneId;
  characterId: string;
  stepIndex: number;
  onInteract: () => void;
}) {
  const [mirrorUp, setMirrorUp] = useState(false);

  useEffect(() => {
    setMirrorUp(stepIndex >= 1);
  }, [stepIndex]);

  if (scene === 'mirror-hand') {
    return (
      <div className="space-y-4">
        <div className="rounded-3xl bg-[#FFF9E6] border-2 border-[#FFD166]/60 p-5 flex items-center justify-around gap-4">
          <div className="flex flex-col items-center gap-2">
            <CharacterImage characterId={characterId} className="w-24 h-24 object-contain" />
            <span className="font-display font-bold text-sm text-[#563826]">
              {mirrorUp ? '¡Mano arriba!' : 'Mano abajo'}
            </span>
          </div>

          <div className="h-28 border-l-4 border-dashed border-[#68B9E8]" />

          <div className="flex flex-col items-center gap-2">
            <svg viewBox="0 0 90 100" className="w-24 h-24">
              <circle cx="45" cy="24" r="14" fill="#FFF4DF" stroke="#563826" strokeWidth="3" />
              <line x1="45" y1="38" x2="45" y2="74" stroke="#563826" strokeWidth="5" strokeLinecap="round" />
              <line
                x1="45"
                y1="48"
                x2={mirrorUp ? 18 : 22}
                y2={mirrorUp ? 18 : 66}
                stroke="#F58B78"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line x1="45" y1="48" x2="68" y2="66" stroke="#563826" strokeWidth="5" strokeLinecap="round" />
            </svg>
            <span className="font-display font-bold text-sm text-[#1D7056]">¡Tú imitas!</span>
          </div>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              onInteract();
              setMirrorUp((prev) => !prev);
            }}
            className="min-h-[56px] px-6 rounded-2xl bg-[#FFD166] hover:bg-[#F5C350] text-[#563826] font-display font-bold text-base cursor-pointer"
          >
            {mirrorUp ? 'Bajar la mano' : '¡Levantar la mano juntos!'}
          </button>
        </div>
      </div>
    );
  }

  const sceneCopy: Record<MovementSceneId, { title: string; cue: string; action: string }> = {
    'arms-play': {
      title: 'Mueve tus brazos al jugar',
      cue: 'Abre y mueve los brazos como cuando juegas con tu juguete favorito.',
      action: '¡Haz el movimiento ahora con tu cuerpo!',
    },
    'animal-imitate': {
      title: 'Imita a tu animal favorito',
      cue: '¿Cómo camina, salta o hace sonido ese animalito?',
      action: '¡Muéstraselo a tu familia y di su nombre!',
    },
    'rain-fingers': {
      title: 'Deditos como lluvia',
      cue: 'Mueve tus diez deditos bajando poquito a poquito: plic, plic, plic.',
      action: '¡Caen gotitas desde las nubes!',
    },
    'fruit-hands': {
      title: 'Forma tu fruta con las manos',
      cue: 'Haz un círculo grande o largo con tus manos para mostrar cómo es tu fruta.',
      action: '¡Mmm, qué rica fruta!',
    },
    'travel-motion': {
      title: '¿Cómo viajamos hoy?',
      cue: 'Abre brazos como avión, maneja un volante o rema en un barquito.',
      action: '¡Buen viaje con Elefantito!',
    },
    'shop-greeting': {
      title: '¡Hola, bienvenido a mi tienda!',
      cue: 'Saluda con tu mano y di qué cosa rica o divertida vendes hoy.',
      action: '¡Qué tienda tan alegre!',
    },
    'teach-gesture': {
      title: '¡Ahora tú eres el maestro!',
      cue: 'Elige tu gesto favorito y enséñaselo a alguien de tu familia para que lo copie.',
      action: '¡Qué bien enseñas!',
    },
    'favorite-sheet': {
      title: 'Mi hoja favorita del cuaderno',
      cue: 'Hojea tu cuaderno con calma, señala tu hoja favorita y cuenta por qué te gustó.',
      action: '¡Cuánto lograste en 12 semanas!',
    },
    'mirror-hand': {
      title: 'Juego del espejo',
      cue: 'Levanta una mano y pide a tu familia que te imite.',
      action: '¡Como un espejo mágico!',
    },
  };

  const info = sceneCopy[scene] ?? sceneCopy['arms-play'];

  return (
    <div className="rounded-3xl bg-[#FFF9EF] border-2 border-[#EADFD1] p-5 flex flex-col sm:flex-row items-center justify-center gap-5">
      <CharacterImage characterId={characterId} className="w-28 h-28 object-contain animate-gentle-float" />
      <div className="text-center sm:text-left max-w-sm space-y-2">
        <h5 className="font-display text-xl font-bold text-[#563826]">{info.title}</h5>
        <p className="text-sm sm:text-base font-bold text-[#263B52]">{info.cue}</p>
        <p className="text-sm font-bold text-[#1D7056]">{info.action}</p>
      </div>
    </div>
  );
}

export function ExperimentDemo({
  scene,
  stepIndex,
  onInteract,
}: {
  scene: ExperimentSceneId;
  stepIndex: number;
  onInteract: () => void;
}) {
  const [pushed, setPushed] = useState(false);
  const [lampOn, setLampOn] = useState(true);
  const [dropOnSpoon, setDropOnSpoon] = useState(false);
  const [fingerCount, setFingerCount] = useState(0);
  const [pickedSocks, setPickedSocks] = useState<number[]>([]);

  useEffect(() => {
    setPushed(stepIndex >= 1);
    setDropOnSpoon(stepIndex >= 1);
    if (scene === 'hand-print') {
      setFingerCount(stepIndex === 0 ? 0 : stepIndex === 1 ? 3 : 5);
    }
    if (scene === 'sock-pair') {
      setPickedSocks(stepIndex >= 2 ? [0, 2] : []);
    }
  }, [stepIndex, scene]);

  if (scene === 'ball-vs-box') {
    return (
      <div className="space-y-4">
        <div className="rounded-3xl bg-white border-2 border-[#EADFD1] p-4">
          <svg viewBox="0 0 320 150" className="w-full h-40">
            <line x1="16" y1="72" x2="304" y2="72" stroke="#EADFD1" strokeWidth="3" />
            <line x1="16" y1="136" x2="304" y2="136" stroke="#EADFD1" strokeWidth="3" />

            {/* Pelota que rueda lejos */}
            <g
              style={{
                transform: `translateX(${pushed ? 210 : 0}px)`,
                transition: 'transform 900ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <circle cx="52" cy="48" r="22" fill="#FFD166" stroke="#563826" strokeWidth="3.2" />
              <path d="M36 38 Q52 48 36 58" fill="none" stroke="#F58B78" strokeWidth="3.5" />
            </g>
            {pushed && (
              <line x1="78" y1="48" x2="232" y2="48" stroke="#68B9E8" strokeWidth="3" strokeDasharray="6 6" />
            )}

            {/* Caja que apenas se mueve y se queda */}
            <g
              style={{
                transform: `translateX(${pushed ? 32 : 0}px)`,
                transition: 'transform 500ms ease-out',
              }}
            >
              <rect x="30" y="92" width="44" height="42" rx="5" fill="#D9A875" stroke="#563826" strokeWidth="3.2" />
            </g>
          </svg>
          <p className="text-center text-sm font-bold text-[#563826]">
            {pushed
              ? '¡Mira! La pelota redonda RUEDA lejos y la caja plana SE QUEDA cerquita.'
              : 'Presiona el botón para empujar suavemente la pelota y la caja.'}
          </p>
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              onInteract();
              setPushed((prev) => !prev);
            }}
            className="min-h-[56px] px-6 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-base cursor-pointer"
          >
            {pushed ? 'Regresar al inicio' : '¡Empujar suavemente!'}
          </button>
        </div>
      </div>
    );
  }

  if (scene === 'water-spoon') {
    return (
      <div className="space-y-4">
        <div className="rounded-3xl bg-[#EEF7FD] border-2 border-[#68B9E8]/40 p-4 flex flex-col items-center">
          <svg viewBox="0 0 260 150" className="w-64 h-36">
            <ellipse cx="95" cy="94" rx="46" ry="20" fill="#E2E8F0" stroke="#563826" strokeWidth="3.5" />
            <line x1="140" y1="94" x2="238" y2="86" stroke="#563826" strokeWidth="9" strokeLinecap="round" />
            {dropOnSpoon && (
              <ellipse cx="95" cy="90" rx="18" ry="11" fill="#68B9E8" stroke="#263B52" strokeWidth="2.5" />
            )}
          </svg>
          <p className="text-sm font-bold text-[#263B52] text-center">
            {dropOnSpoon
              ? '¡Mira la gota de agua! Parece una bolita brillante encima de la cuchara.'
              : 'Toca el botón para poner una gotita de agua en la cuchara.'}
          </p>
        </div>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              onInteract();
              setDropOnSpoon((prev) => !prev);
            }}
            className="min-h-[56px] px-6 rounded-2xl bg-[#68B9E8] text-white font-display font-bold text-base cursor-pointer"
          >
            {dropOnSpoon ? 'Secar cuchara' : 'Poner una gota de agua'}
          </button>
        </div>
      </div>
    );
  }

  if (scene === 'hand-shadow') {
    return (
      <div className="space-y-4">
        <div
          className={`rounded-3xl border-2 border-[#EADFD1] p-5 flex flex-col items-center transition-colors ${
            lampOn ? 'bg-[#FFF9E6]' : 'bg-[#263B52]/15'
          }`}
        >
          <svg viewBox="0 0 260 160" className="w-64 h-40">
            <circle cx="52" cy="30" r="18" fill={lampOn ? '#FFD166' : '#CBD5E1'} stroke="#563826" strokeWidth="3" />
            {lampOn && (
              <polygon points="62,46 120,148 242,148 158,46" fill="#FFD166" opacity="0.22" />
            )}
            {/* Mano */}
            <circle cx="118" cy="84" r="22" fill="#F8D2B4" stroke="#563826" strokeWidth="3" />
            {/* Sombra sobre la mesa */}
            {lampOn && (
              <ellipse cx="182" cy="128" rx="44" ry="16" fill="#263B52" opacity="0.45" />
            )}
            <line x1="20" y1="146" x2="240" y2="146" stroke="#563826" strokeWidth="5" strokeLinecap="round" />
          </svg>
          <p className="text-sm font-bold text-[#563826] text-center">
            {lampOn
              ? '¡Con la luz encendida aparece la sombra oscura de la mano sobre la mesa!'
              : 'Sin luz casi no se ve la sombra. ¡Enciende la luz para verla!'}
          </p>
        </div>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              onInteract();
              setLampOn((prev) => !prev);
            }}
            className="min-h-[56px] px-6 rounded-2xl bg-[#FFD166] text-[#563826] font-display font-bold text-base cursor-pointer"
          >
            {lampOn ? 'Apagar la luz de ejemplo' : 'Encender la luz de ejemplo'}
          </button>
        </div>
      </div>
    );
  }

  if (scene === 'sock-pair') {
    const socks = [
      { id: 0, color: '#68B9E8', stripe: '#FFD166', label: 'Azul con rayita amarilla' },
      { id: 1, color: '#F58B78', stripe: '#FFF9EF', label: 'Coral con rayita blanca' },
      { id: 2, color: '#68B9E8', stripe: '#FFD166', label: 'Azul con rayita amarilla' },
    ];

    const toggleSock = (id: number) => {
      onInteract();
      setPickedSocks((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= 2 ? [id] : [...prev, id]
      );
    };

    const isPair = pickedSocks.length === 2 && pickedSocks.includes(0) && pickedSocks.includes(2);
    const isNotPair = pickedSocks.length === 2 && !isPair;

    return (
      <div className="space-y-4">
        <p className="text-center font-display font-bold text-[#563826]">
          Toca los dos calcetines que son IGUALES para formar un par:
        </p>
        <div className="grid grid-cols-3 gap-3">
          {socks.map((sock) => {
            const active = pickedSocks.includes(sock.id);
            return (
              <button
                key={sock.id}
                type="button"
                onClick={() => toggleSock(sock.id)}
                aria-label={sock.label}
                className={`min-h-[112px] rounded-2xl border-[3px] flex flex-col items-center justify-center p-3 cursor-pointer transition-all ${
                  active
                    ? isPair
                      ? 'bg-[#EEF9F4] border-[#79C9A4] scale-105'
                      : 'bg-[#FFF9E6] border-[#FFD166]'
                    : 'bg-white border-[#EADFD1] hover:border-[#68B9E8]'
                }`}
              >
                <svg viewBox="0 0 64 64" className="w-16 h-16">
                  <path
                    d="M22 10 H38 V34 L48 44 C51 48 48 55 42 55 C36 55 29 50 22 41 Z"
                    fill={sock.color}
                    stroke="#563826"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                  <line x1="22" y1="20" x2="38" y2="20" stroke={sock.stripe} strokeWidth="4" />
                </svg>
              </button>
            );
          })}
        </div>
        {isPair && (
          <div className="rounded-2xl bg-[#EEF9F4] border border-[#79C9A4] p-3 text-center flex items-center justify-center gap-2 font-bold text-[#1D7056]">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>¡Sí! Esos dos calcetines azules son iguales y forman un par.</span>
          </div>
        )}
        {isNotPair && (
          <div className="rounded-2xl bg-[#FFF9E6] border border-[#FFD166] p-3 text-center font-bold text-[#563826]">
            Esos dos son de colores diferentes. ¡Prueba buscar los dos que son iguales!
          </div>
        )}
      </div>
    );
  }

  if (scene === 'hand-print') {
    return (
      <div className="space-y-3 text-center">
        <div className="rounded-3xl bg-white border-2 border-[#EADFD1] p-4 flex flex-col items-center">
          <svg viewBox="0 0 220 150" className="w-56 h-36">
            <rect x="64" y="76" width="84" height="58" rx="28" fill="#F8D2B4" stroke="#563826" strokeWidth="3.2" />
            {[
              { x: 52, y: 88, label: '1' },
              { x: 74, y: 38, label: '2' },
              { x: 100, y: 26, label: '3' },
              { x: 126, y: 36, label: '4' },
              { x: 148, y: 52, label: '5' },
            ].map((f, idx) => (
              <g
                key={idx}
                onClick={() => {
                  onInteract();
                  setFingerCount(idx + 1);
                }}
                className="cursor-pointer"
              >
                <circle
                  cx={f.x}
                  cy={f.y}
                  r="14"
                  fill={idx < fingerCount ? '#68B9E8' : '#FFF4DF'}
                  stroke="#563826"
                  strokeWidth="3"
                />
                <text
                  x={f.x}
                  y={f.y + 5}
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="700"
                  fill={idx < fingerCount ? '#FFFFFF' : '#563826'}
                >
                  {f.label}
                </text>
              </g>
            ))}
          </svg>
          <p className="text-sm font-bold text-[#563826]">
            Toca los deditos para contarlos: {fingerCount} de 5 dedos.
          </p>
        </div>
      </div>
    );
  }

  if (scene === 'leaf-border') {
    return (
      <div className="rounded-3xl bg-[#EEF9F4] border-2 border-[#79C9A4]/50 p-5 flex flex-col items-center">
        <svg viewBox="0 0 260 150" className="w-64 h-36">
          <path
            d="M46 118 C46 42 104 18 214 26 C210 96 154 132 46 118 Z"
            fill="#79C9A4"
            stroke={stepIndex >= 1 ? '#F58B78' : '#563826'}
            strokeWidth={stepIndex >= 1 ? '7' : '3.5'}
            strokeDasharray={stepIndex >= 1 ? '10 6' : undefined}
          />
          <path d="M36 126 Q116 78 192 42" fill="none" stroke="#563826" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        <p className="text-sm font-bold text-[#1D7056] text-center">
          La línea punteada naranja muestra el BORDE de la hoja. ¡Pasa tu dedito por la orilla!
        </p>
      </div>
    );
  }

  // fruit-skin y fallback de observación
  return (
    <div className="rounded-3xl bg-[#FFF9EF] border-2 border-[#EADFD1] p-5 flex flex-col sm:flex-row items-center justify-center gap-5">
      <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0">
        <circle cx="60" cy="66" r="40" fill="#F58B78" stroke="#563826" strokeWidth="3.5" />
        <circle cx="46" cy="54" r="4" fill="#FFF9EF" opacity="0.7" />
        <circle cx="72" cy="76" r="3" fill="#563826" opacity="0.25" />
        <circle cx="58" cy="84" r="3" fill="#563826" opacity="0.25" />
        <path d="M60 26 C60 16 68 12 76 12" fill="none" stroke="#563826" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M62 24 C74 16 86 20 80 30 C72 32 66 28 62 24 Z" fill="#79C9A4" stroke="#563826" strokeWidth="2.5" />
      </svg>
      <div className="text-center sm:text-left max-w-xs space-y-1.5">
        <h5 className="font-display text-lg font-bold text-[#563826]">
          ¿Cómo se siente la piel de tu fruta?
        </h5>
        <p className="text-sm font-bold text-[#263B52]">
          Puede ser lisita como una manzana, con puntitos como una naranja o suavecita como un durazno.
        </p>
      </div>
    </div>
  );
}
