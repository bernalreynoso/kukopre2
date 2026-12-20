import { useState } from 'react';
import { Volume2, VolumeX, X, Sparkles } from 'lucide-react';
import { DictionaryEntry } from '../types/kuko';
import { useAudio } from '../hooks/useAudio';
import { buildVocabularyScript } from '../services/narrationScript';

interface VocabularyDrawerProps {
  entry: DictionaryEntry | null;
  onClose: () => void;
}

function InteractiveClueIllustration() {
  const [found, setFound] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-full max-w-[260px] h-40 rounded-2xl bg-[#EEF7FD] border-2 border-[#68B9E8]/40 flex items-end justify-center p-4 overflow-hidden">
        {/* Pelota parcialmente escondida detrás de la caja */}
        <button
          type="button"
          onClick={() => setFound((prev) => !prev)}
          aria-label="Tocar la pelota escondida"
          className={`absolute transition-all duration-500 cursor-pointer focus:outline-none ${
            found
              ? 'bottom-10 right-7 scale-110 z-20'
              : 'bottom-8 right-12 scale-100 z-0'
          }`}
        >
          <svg viewBox="0 0 64 64" className="w-16 h-16 drop-shadow-sm">
            <circle cx="32" cy="32" r="24" fill="#F58B78" stroke="#563826" strokeWidth="3.5" />
            <path d="M16 18 Q32 32 16 46" fill="none" stroke="#FFD166" strokeWidth="4.5" />
            <path d="M48 18 Q32 32 48 46" fill="none" stroke="#FFF9EF" strokeWidth="4.5" />
            <circle cx="32" cy="32" r="24" fill="none" stroke="#563826" strokeWidth="3.5" />
          </svg>
        </button>

        {/* Caja en primer plano */}
        <svg viewBox="0 0 120 96" className="w-28 h-24 relative z-10 pointer-events-none mr-10">
          <rect x="14" y="24" width="90" height="64" rx="8" fill="#D9A875" stroke="#563826" strokeWidth="4" />
          <path d="M14 26 L28 10 L90 10 L104 26" fill="#E9C69F" stroke="#563826" strokeWidth="4" strokeLinejoin="round" />
          <rect x="48" y="24" width="22" height="18" fill="#FFF9EF" stroke="#563826" strokeWidth="3" />
        </svg>

        {found && (
          <span className="absolute top-3 left-3 flex items-center gap-1 text-xs font-bold text-[#1D7056] bg-white/90 px-2.5 py-1 rounded-xl border border-[#79C9A4]">
            <Sparkles className="w-3.5 h-3.5" /> ¡La encontraste!
          </span>
        )}
      </div>
      <p className="text-sm font-semibold text-[#563826] text-center">
        {found
          ? '¡Muy bien! La pista te ayudó a encontrar la pelota detrás de la caja.'
          : 'Pista: la pelota está asomándose detrás de la caja. ¡Tócala para descubrirla!'}
      </p>
    </div>
  );
}

function DictionaryVisual({ type }: { type: DictionaryEntry['visualType'] }) {
  if (type === 'pista') {
    return <InteractiveClueIllustration />;
  }

  return (
    <div className="w-full max-w-[260px] h-36 mx-auto rounded-2xl bg-[#FFF4DF] border-2 border-[#FFD166]/60 flex items-center justify-center p-3">
      {type === 'gesto' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <circle cx="55" cy="50" r="32" fill="#FFD166" stroke="#563826" strokeWidth="3.5" />
          <circle cx="44" cy="43" r="4" fill="#563826" />
          <circle cx="66" cy="43" r="4" fill="#563826" />
          <path d="M40 57 Q55 72 70 57" fill="none" stroke="#563826" strokeWidth="4" strokeLinecap="round" />
          <circle cx="145" cy="50" r="32" fill="#68B9E8" stroke="#563826" strokeWidth="3.5" />
          <circle cx="134" cy="42" r="4.5" fill="#563826" />
          <circle cx="156" cy="42" r="4.5" fill="#563826" />
          <ellipse cx="145" cy="60" rx="8" ry="10" fill="#FFF9EF" stroke="#563826" strokeWidth="3.5" />
        </svg>
      )}
      {type === 'comparar' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <rect x="12" y="18" width="76" height="64" rx="12" fill="#FFF9EF" stroke="#79C9A4" strokeWidth="3.5" />
          <circle cx="36" cy="50" r="13" fill="#F58B78" stroke="#563826" strokeWidth="2.8" />
          <circle cx="66" cy="50" r="13" fill="#F58B78" stroke="#563826" strokeWidth="2.8" />
          <rect x="112" y="18" width="76" height="64" rx="12" fill="#FFF9EF" stroke="#68B9E8" strokeWidth="3.5" />
          <circle cx="150" cy="50" r="13" fill="#F58B78" stroke="#563826" strokeWidth="2.8" />
        </svg>
      )}
      {type === 'senalar' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <circle cx="142" cy="50" r="24" fill="#FFD166" stroke="#563826" strokeWidth="3.5" />
          <path d="M35 52 H96" stroke="#563826" strokeWidth="8" strokeLinecap="round" />
          <polygon points="94,40 112,52 94,64" fill="#F58B78" stroke="#563826" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      )}
      {type === 'imitar' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <circle cx="58" cy="28" r="13" fill="#FFD166" stroke="#563826" strokeWidth="3" />
          <path d="M58 42 V72 M58 50 L36 30 M58 50 L76 62" stroke="#563826" strokeWidth="4" strokeLinecap="round" />
          <line x1="100" y1="14" x2="100" y2="86" stroke="#68B9E8" strokeWidth="3" strokeDasharray="6 5" />
          <circle cx="142" cy="28" r="13" fill="#79C9A4" stroke="#563826" strokeWidth="3" />
          <path d="M142 42 V72 M142 50 L164 30 M142 50 L124 62" stroke="#563826" strokeWidth="4" strokeLinecap="round" />
        </svg>
      )}
      {type === 'refugio' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <line x1="35" y1="12" x2="28" y2="26" stroke="#68B9E8" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="165" y1="12" x2="158" y2="26" stroke="#68B9E8" strokeWidth="3.5" strokeLinecap="round" />
          <polygon points="48,50 100,16 152,50" fill="#F58B78" stroke="#563826" strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="64" y="50" width="72" height="36" rx="4" fill="#FFF9EF" stroke="#563826" strokeWidth="3.5" />
          <circle cx="100" cy="70" r="10" fill="#68B9E8" stroke="#563826" strokeWidth="2.5" />
        </svg>
      )}
      {type === 'sombra' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <circle cx="42" cy="24" r="14" fill="#FFD166" stroke="#563826" strokeWidth="3" />
          <circle cx="96" cy="48" r="16" fill="#79C9A4" stroke="#563826" strokeWidth="3" />
          <ellipse cx="146" cy="74" rx="28" ry="12" fill="#263B52" opacity="0.45" />
        </svg>
      )}
      {(type === 'camino' || type === 'recorrido') && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <circle cx="28" cy="52" r="10" fill="#1D7056" />
          <path d="M44 52 Q80 20 112 52 T164 52" fill="none" stroke="#563826" strokeWidth="4.5" strokeDasharray="1 11" strokeLinecap="round" />
          <polygon points="174,36 178,46 189,47 181,54 183,65 174,59 165,65 167,54 159,47 170,46" fill="#FFD166" stroke="#563826" strokeWidth="2.5" />
        </svg>
      )}
      {(type === 'figura' || type === 'coleccion') && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <circle cx="46" cy="52" r="20" fill="#68B9E8" stroke="#563826" strokeWidth="3" />
          <rect x="82" y="32" width="38" height="38" rx="4" fill="#FFD166" stroke="#563826" strokeWidth="3" />
          <polygon points="158,30 180,70 136,70" fill="#F58B78" stroke="#563826" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      )}
      {type === 'grupo' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <rect x="28" y="18" width="144" height="64" rx="18" fill="#FFF9EF" stroke="#79C9A4" strokeWidth="3.5" strokeDasharray="8 5" />
          <circle cx="64" cy="50" r="15" fill="#F58B78" stroke="#563826" strokeWidth="3" />
          <circle cx="100" cy="50" r="15" fill="#FFD166" stroke="#563826" strokeWidth="3" />
          <circle cx="136" cy="50" r="15" fill="#68B9E8" stroke="#563826" strokeWidth="3" />
        </svg>
      )}
      {(type === 'tallo' || type === 'petalo') && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <line x1="100" y1="45" x2="100" y2="90" stroke={type === 'tallo' ? '#1D7056' : '#79C9A4'} strokeWidth={type === 'tallo' ? '8' : '5'} strokeLinecap="round" />
          <circle cx="100" cy="22" r="11" fill="#F58B78" stroke="#563826" strokeWidth={type === 'petalo' ? '3.5' : '2'} />
          <circle cx="118" cy="34" r="11" fill="#F58B78" stroke="#563826" strokeWidth={type === 'petalo' ? '3.5' : '2'} />
          <circle cx="82" cy="34" r="11" fill="#F58B78" stroke="#563826" strokeWidth={type === 'petalo' ? '3.5' : '2'} />
          <circle cx="112" cy="50" r="11" fill="#F58B78" stroke="#563826" strokeWidth={type === 'petalo' ? '3.5' : '2'} />
          <circle cx="88" cy="50" r="11" fill="#F58B78" stroke="#563826" strokeWidth={type === 'petalo' ? '3.5' : '2'} />
          <circle cx="100" cy="37" r="10" fill="#FFD166" stroke="#563826" strokeWidth="2.5" />
        </svg>
      )}
      {type === 'encima' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <rect x="52" y="54" width="96" height="28" rx="10" fill="#B8A1E3" stroke="#563826" strokeWidth="3" />
          <circle cx="100" cy="32" r="16" fill="#F58B78" stroke="#563826" strokeWidth="3" />
        </svg>
      )}
      {type === 'debajo' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <rect x="44" y="20" width="112" height="24" rx="10" fill="#B8A1E3" stroke="#563826" strokeWidth="3" />
          <circle cx="100" cy="68" r="16" fill="#68B9E8" stroke="#563826" strokeWidth="3" />
        </svg>
      )}
      {type === 'junto' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <rect x="40" y="34" width="60" height="40" rx="12" fill="#B8A1E3" stroke="#563826" strokeWidth="3" />
          <circle cx="132" cy="54" r="20" fill="#FFD166" stroke="#563826" strokeWidth="3" />
        </svg>
      )}
      {type === 'diferente' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <circle cx="62" cy="50" r="22" fill="#68B9E8" stroke="#563826" strokeWidth="3" />
          <polygon points="140,26 164,74 116,74" fill="#F58B78" stroke="#563826" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      )}
      {(type === 'igual' || type === 'par') && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <circle cx="68" cy="50" r="22" fill="#79C9A4" stroke="#563826" strokeWidth="3" />
          <circle cx="132" cy="50" r="22" fill="#79C9A4" stroke="#563826" strokeWidth="3" />
        </svg>
      )}
      {type === 'imagina' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <path d="M54 68 C36 68 32 48 48 42 C50 24 76 18 92 26 C108 14 138 22 140 40 C158 44 156 68 136 68 Z" fill="#B8A1E3" opacity="0.45" stroke="#563826" strokeWidth="3" />
          <polygon points="100,26 105,39 119,40 108,49 111,62 100,54 89,62 92,49 81,40 95,39" fill="#FFD166" stroke="#563826" strokeWidth="2.5" />
        </svg>
      )}
      {type === 'observar' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <circle cx="90" cy="46" r="26" fill="#FFF9EF" stroke="#563826" strokeWidth="4" />
          <circle cx="90" cy="46" r="12" fill="#79C9A4" />
          <line x1="110" y1="64" x2="134" y2="86" stroke="#563826" strokeWidth="8" strokeLinecap="round" />
        </svg>
      )}
      {type === 'serie' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <circle cx="32" cy="50" r="14" fill="#68B9E8" stroke="#563826" strokeWidth="2.8" />
          <rect x="58" y="36" width="28" height="28" rx="3" fill="#FFD166" stroke="#563826" strokeWidth="2.8" />
          <circle cx="114" cy="50" r="14" fill="#68B9E8" stroke="#563826" strokeWidth="2.8" />
          <rect x="140" y="36" width="28" height="28" rx="3" fill="#FFD166" stroke="#563826" strokeWidth="2.8" />
        </svg>
      )}
      {type === 'borde' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <path d="M52 78 C52 34 86 16 146 20 C144 62 114 82 52 78 Z" fill="#79C9A4" opacity="0.4" stroke="#F58B78" strokeWidth="6" strokeDasharray="8 5" />
        </svg>
      )}
      {type === 'cascara' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <path d="M40 34 A60 54 0 0 0 160 34 Z" fill="#F58B78" stroke="#79C9A4" strokeWidth="10" />
          <circle cx="84" cy="52" r="3" fill="#563826" />
          <circle cx="100" cy="58" r="3" fill="#563826" />
          <circle cx="116" cy="52" r="3" fill="#563826" />
        </svg>
      )}
      {type === 'medalla' && (
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <path d="M76 12 L94 46 M124 12 L106 46" stroke="#68B9E8" strokeWidth="10" strokeLinecap="round" />
          <circle cx="100" cy="60" r="24" fill="#FFD166" stroke="#563826" strokeWidth="3.5" />
          <polygon points="100,45 104,54 114,55 107,62 109,72 100,67 91,72 93,62 86,55 96,54" fill="#FFF9EF" stroke="#563826" strokeWidth="2" />
        </svg>
      )}
    </div>
  );
}

export function VocabularyDrawer({ entry, onClose }: VocabularyDrawerProps) {
  const audio = useAudio();

  if (!entry) return null;

  const audioKey = `dict-${entry.id}`;
  const isPlaying = audio.isSpeaking && audio.activeKey === audioKey;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#263B52]/45 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vocab-drawer-title"
      onClick={() => {
        audio.stop();
        onClose();
      }}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-[#FFF9EF] border-2 border-[#EADFD1] shadow-2xl p-6 space-y-5 animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
              ¿Qué significa?
            </p>
            <h3
              id="vocab-drawer-title"
              className="font-display text-3xl font-bold text-[#563826] mt-0.5"
            >
              {entry.word}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              audio.stop();
              onClose();
            }}
            aria-label="Cerrar explicación"
            className="w-11 h-11 rounded-2xl bg-white border border-[#EADFD1] flex items-center justify-center text-[#563826] hover:bg-[#FFF1D6] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <DictionaryVisual type={entry.visualType} />

        <div className="space-y-3">
          <p className="text-base font-bold text-[#263B52] leading-relaxed">
            {entry.simpleDefinition}
          </p>
          <div className="rounded-2xl bg-white border border-[#EADFD1] p-3.5">
            <p className="text-xs font-bold uppercase tracking-wide text-[#563826]/70 mb-1">
              Ejemplo de casa
            </p>
            <p className="text-sm text-[#263B52] leading-relaxed">
              {entry.everydayExample}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() =>
              audio.play({
                text: buildVocabularyScript({
                  word: entry.word,
                  simpleDefinition: entry.simpleDefinition,
                  everydayExample: entry.everydayExample,
                }),
                fallbackText: entry.spokenText,
                voice: 'narrator',
                key: audioKey,
              })
            }
            className="flex-1 min-h-[56px] px-5 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-lg flex items-center justify-center gap-2.5 shadow-sm cursor-pointer transition-colors"
          >
            {isPlaying ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            <span>{isPlaying ? 'Detener voz' : 'Escuchar'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              audio.stop();
              onClose();
            }}
            className="min-h-[56px] px-5 rounded-2xl bg-white border-2 border-[#EADFD1] hover:bg-[#FFF4DF] text-[#563826] font-display font-bold text-lg cursor-pointer transition-colors"
          >
            ¡Entendido!
          </button>
        </div>
      </div>
    </div>
  );
}
