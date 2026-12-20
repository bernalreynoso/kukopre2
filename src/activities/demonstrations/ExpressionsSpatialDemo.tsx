import { useEffect, useState } from 'react';
import { ExpressionKey } from '../../characters/charactersData';
import { CharacterImage } from '../../components/CharacterImage';

const EMOTION_CARDS: { key: ExpressionKey; label: string; prompt: string; bg: string }[] = [
  {
    key: 'alegria',
    label: 'Alegre',
    prompt: '¡Sonríe muy grande y levanta tus mejillas!',
    bg: '#FFF9E6',
  },
  {
    key: 'sorpresa',
    label: 'Sorpresa',
    prompt: 'Abre los ojos bien grandes y haz una "O" con tu boca.',
    bg: '#EEF7FD',
  },
  {
    key: 'enojo',
    label: 'Enojo',
    prompt: 'Junta tus cejas y respira despacito para calmarte.',
    bg: '#FEF2EF',
  },
  {
    key: 'tristeza',
    label: 'Tristeza',
    prompt: 'Cuando te sientes triste, puedes pedir un abrazo fuerte.',
    bg: '#F4F0FC',
  },
];

export function ExpressionsDemo({
  characterId,
  mode,
  stepIndex,
  onInteract,
}: {
  characterId: string;
  mode?: 'emotions-four' | 'happy-smile' | 'ask-help' | 'teach-gesture';
  stepIndex: number;
  onInteract: () => void;
}) {
  const [selected, setSelected] = useState<ExpressionKey>('alegria');

  useEffect(() => {
    if (mode === 'ask-help') {
      setSelected(stepIndex === 0 ? 'tristeza' : 'alegria');
    } else if (mode === 'emotions-four' || mode === 'teach-gesture') {
      const order: ExpressionKey[] = ['alegria', 'sorpresa', 'alegria'];
      setSelected(order[stepIndex % order.length]);
    } else {
      setSelected('alegria');
    }
  }, [stepIndex, mode]);

  const activeCard = EMOTION_CARDS.find((c) => c.key === selected) ?? EMOTION_CARDS[0];

  return (
    <div className="space-y-4">
      <div
        className="rounded-3xl border-2 border-[#EADFD1] p-5 flex flex-col sm:flex-row items-center justify-center gap-5 transition-colors"
        style={{ backgroundColor: activeCard.bg }}
      >
        <CharacterImage
          characterId={characterId}
          variant="expression"
          expression={selected}
          className="w-36 h-36 object-contain drop-shadow-sm"
        />
        <div className="text-center sm:text-left max-w-xs space-y-1.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
            {mode === 'ask-help' ? 'Practiquemos pedir ayuda' : 'Gesto original'}
          </p>
          <h5 className="font-display text-2xl font-bold text-[#563826]">
            {mode === 'ask-help'
              ? selected === 'alegria'
                ? '“¿Me das un abrazo?”'
                : '“Necesito un momentito”'
              : activeCard.label}
          </h5>
          <p className="text-sm sm:text-base font-bold text-[#263B52]">
            {mode === 'ask-help'
              ? selected === 'alegria'
                ? 'Abre tus brazos y dilo con voz suave. ¡Pedir un abrazo se vale siempre!'
                : 'Pon tu mano al frente despacito y di: necesito un poquito de espacio.'
              : activeCard.prompt}
          </p>
        </div>
      </div>

      {/* Selector táctil de expresiones reales del personaje */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {EMOTION_CARDS.map((card) => (
          <button
            key={card.key}
            type="button"
            onClick={() => {
              onInteract();
              setSelected(card.key);
            }}
            className={`min-h-[78px] p-2 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
              selected === card.key
                ? 'bg-white border-[#563826] shadow-sm scale-[1.02]'
                : 'bg-white/75 border-[#EADFD1] hover:border-[#68B9E8]'
            }`}
          >
            <CharacterImage
              characterId={characterId}
              variant="expression"
              expression={card.key}
              className="w-11 h-11 object-contain"
            />
            <span className="font-display text-xs font-bold text-[#563826]">{card.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

type SpatialPos = 'junto' | 'encima' | 'debajo';

export function SpatialDemo({
  characterId,
  stepIndex,
  onInteract,
}: {
  characterId: string;
  stepIndex: number;
  onInteract: () => void;
}) {
  const [position, setPosition] = useState<SpatialPos>('junto');

  useEffect(() => {
    const map: SpatialPos[] = ['junto', 'encima', 'debajo'];
    setPosition(map[stepIndex % map.length]);
  }, [stepIndex]);

  const description: Record<SpatialPos, string> = {
    junto: 'Perrito está JUNTO al cojín: cerquita, a su ladito.',
    encima: 'Ahora la toalla está ENCIMA del cojín: arriba.',
    debajo: 'Ahora la toalla está DEBAJO del cojín: escondida abajo.',
  };

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-[#EEF7FD] border-2 border-[#68B9E8]/40 p-5 min-h-[210px] flex flex-col items-center justify-center relative">
        <div className="flex items-end justify-center gap-4">
          {position === 'junto' && (
            <CharacterImage characterId={characterId} className="w-24 h-24 object-contain" />
          )}

          <div className="relative flex flex-col items-center">
            {position === 'encima' && (
              <div className="w-32 h-9 rounded-xl bg-[#68B9E8] border-[3px] border-[#563826] mb-[-6px] z-10 flex items-center justify-center text-xs font-bold text-white shadow-sm">
                Toalla encima
              </div>
            )}

            {/* Cojín ilustrado */}
            <div className="w-40 h-20 rounded-[28px] bg-[#B8A1E3] border-[3px] border-[#563826] flex items-center justify-center shadow-sm relative z-0">
              <span className="font-display font-bold text-[#563826] bg-[#FFF9EF]/85 px-3 py-0.5 rounded-xl text-sm">
                Cojín
              </span>
            </div>

            {position === 'debajo' && (
              <div className="w-36 h-8 rounded-xl bg-[#68B9E8] border-[3px] border-[#563826] mt-[-6px] flex items-center justify-center text-xs font-bold text-white">
                Toalla debajo
              </div>
            )}
          </div>
        </div>

        <p className="mt-4 text-center font-display font-bold text-[#563826] text-base">
          {description[position]}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {(
          [
            { id: 'junto', label: 'Junto' },
            { id: 'encima', label: 'Encima' },
            { id: 'debajo', label: 'Debajo' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onInteract();
              setPosition(item.id);
            }}
            className={`min-h-[56px] rounded-2xl font-display font-bold text-base cursor-pointer transition-colors ${
              position === item.id
                ? 'bg-[#563826] text-[#FFF9EF]'
                : 'bg-white border-2 border-[#EADFD1] text-[#563826] hover:bg-[#FFF4DF]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
