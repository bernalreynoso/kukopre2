import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import {
  ComparisonRow,
  CountingRow,
  SequenceRow,
  ShapeKind,
} from '../../types/kuko';

function ShapeSvg({
  shape,
  filled,
  fillColor,
  size = 46,
}: {
  shape: ShapeKind;
  filled: boolean;
  fillColor: string;
  size?: number;
}) {
  const fill = filled ? fillColor : '#FFFFFF';
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" className="shrink-0">
      {shape === 'circle' && (
        <circle
          cx="28"
          cy="28"
          r="21"
          fill={fill}
          stroke="#263B52"
          strokeWidth="3.2"
        />
      )}
      {shape === 'square' && (
        <rect
          x="8"
          y="8"
          width="40"
          height="40"
          rx="4"
          fill={fill}
          stroke="#263B52"
          strokeWidth="3.2"
        />
      )}
      {shape === 'triangle' && (
        <polygon
          points="28,7 50,48 6,48"
          fill={fill}
          stroke="#263B52"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

const SHAPE_NAMES: Record<ShapeKind, string> = {
  circle: 'círculo',
  square: 'cuadrado',
  triangle: 'triángulo',
};

const ROW_COLORS = ['#68B9E8', '#FFD166', '#F58B78'];

export function CountingDemo({
  rows,
  stepIndex,
  onInteract,
}: {
  rows: CountingRow[];
  stepIndex: number;
  onInteract: () => void;
}) {
  const isCombine = rows[0]?.mode === 'combine';
  const [coloredMap, setColoredMap] = useState<Record<string, boolean>>({});

  // Cuando cambia el paso en modo automático, previsualizar el ejemplo
  useEffect(() => {
    if (stepIndex === 0) {
      setColoredMap({});
    } else if (stepIndex === 1) {
      if (isCombine) {
        const next: Record<string, boolean> = {};
        const r0 = rows[0];
        if (r0) {
          for (let i = 0; i < r0.leftCount; i++) next[`0-L-${i}`] = true;
          for (let i = 0; i < (r0.rightCount ?? 0); i++) next[`0-R-${i}`] = true;
        }
        setColoredMap(next);
      } else {
        const next: Record<string, boolean> = {};
        for (let i = 0; i < (rows[0]?.pickCount ?? 1); i++) next[`0-L-${i}`] = true;
        setColoredMap(next);
      }
    } else if (stepIndex >= 2) {
      const next: Record<string, boolean> = {};
      rows.forEach((r, rIdx) => {
        if (r.mode === 'combine') {
          for (let i = 0; i < r.leftCount; i++) next[`${rIdx}-L-${i}`] = true;
          for (let i = 0; i < (r.rightCount ?? 0); i++) next[`${rIdx}-R-${i}`] = true;
        } else {
          for (let i = 0; i < (r.pickCount ?? 1); i++) next[`${rIdx}-L-${i}`] = true;
        }
      });
      setColoredMap(next);
    }
  }, [stepIndex, rows, isCombine]);

  const toggleItem = (key: string) => {
    onInteract();
    setColoredMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalColored = Object.values(coloredMap).filter(Boolean).length;

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between gap-2 text-sm font-bold text-[#563826] px-1">
        <span>Toca las figuras para pintarlas y contarlas:</span>
        <span className="font-display text-base text-[#1D7056] whitespace-nowrap">
          Pintadas: {totalColored}
        </span>
      </div>

      <div className="space-y-3">
        {rows.map((row, rIdx) => {
          const color = ROW_COLORS[rIdx % ROW_COLORS.length];
          const rowLeftIndices = Array.from({ length: row.leftCount }, (_, i) => i);
          const rowRightIndices = Array.from(
            { length: row.rightCount ?? 0 },
            (_, i) => i
          );
          const rowCount =
            rowLeftIndices.filter((i) => coloredMap[`${rIdx}-L-${i}`]).length +
            rowRightIndices.filter((i) => coloredMap[`${rIdx}-R-${i}`]).length;

          return (
            <div
              key={rIdx}
              className="rounded-2xl bg-white border-2 border-[#EADFD1] p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3"
            >
              {row.mode === 'combine' ? (
                <div className="flex flex-wrap items-center justify-center gap-3 flex-1">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#FFF9EF] border border-[#EADFD1]">
                    {rowLeftIndices.map((i) => {
                      const key = `${rIdx}-L-${i}`;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleItem(key)}
                          aria-label={`Pintar ${SHAPE_NAMES[row.shape]}`}
                          className="p-1.5 rounded-xl hover:bg-[#FFF1D6] transition-transform active:scale-95 cursor-pointer"
                        >
                          <ShapeSvg
                            shape={row.shape}
                            filled={Boolean(coloredMap[key])}
                            fillColor={color}
                          />
                        </button>
                      );
                    })}
                  </div>

                  <span className="font-display text-2xl font-bold text-[#563826]">+</span>

                  <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#FFF9EF] border border-[#EADFD1]">
                    {rowRightIndices.map((i) => {
                      const key = `${rIdx}-R-${i}`;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => toggleItem(key)}
                          aria-label={`Pintar ${SHAPE_NAMES[row.shape]}`}
                          className="p-1.5 rounded-xl hover:bg-[#FFF1D6] transition-transform active:scale-95 cursor-pointer"
                        >
                          <ShapeSvg
                            shape={row.shape}
                            filled={Boolean(coloredMap[key])}
                            fillColor={color}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-around flex-1 gap-4">
                  {rowLeftIndices.map((i) => {
                    const key = `${rIdx}-L-${i}`;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleItem(key)}
                        aria-label={`Pintar ${SHAPE_NAMES[row.shape]}`}
                        className="p-2 rounded-2xl hover:bg-[#FFF4DF] transition-transform active:scale-95 cursor-pointer"
                      >
                        <ShapeSvg
                          shape={row.shape}
                          filled={Boolean(coloredMap[key])}
                          fillColor={color}
                          size={50}
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="min-w-[44px] h-11 rounded-2xl bg-[#EEF9F4] border border-[#79C9A4]/60 flex items-center justify-center font-display text-xl font-bold text-[#1D7056]">
                {rowCount}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ComparisonDemo({
  rows,
  stepIndex,
  onInteract,
}: {
  rows: ComparisonRow[];
  stepIndex: number;
  onInteract: () => void;
}) {
  const [activeRowIdx, setActiveRowIdx] = useState(0);
  const [choice, setChoice] = useState<'left' | 'right' | null>(null);

  useEffect(() => {
    setChoice(null);
    if (stepIndex >= 2) {
      setChoice(rows[activeRowIdx]?.answer ?? 'left');
    }
  }, [stepIndex, activeRowIdx, rows]);

  const row = rows[activeRowIdx] ?? rows[0];
  if (!row) return null;

  const isCorrect = choice === row.answer;
  const isWrong = choice !== null && choice !== row.answer;

  const handleChoose = (side: 'left' | 'right') => {
    onInteract();
    setChoice(side);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-2">
        {rows.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              onInteract();
              setActiveRowIdx(idx);
              setChoice(null);
            }}
            className={`min-h-[42px] px-4 rounded-xl font-display font-bold text-sm cursor-pointer transition-colors ${
              idx === activeRowIdx
                ? 'bg-[#563826] text-[#FFF9EF]'
                : 'bg-white border border-[#EADFD1] text-[#563826]'
            }`}
          >
            Fila {idx + 1}
          </button>
        ))}
      </div>

      <p className="text-center font-display text-lg font-bold text-[#563826]">
        ¿En cuál cuadro hay más {SHAPE_NAMES[row.shape]}s? ¡Tócalo!
      </p>

      <div className="grid grid-cols-2 gap-3 sm:gap-5">
        {(['left', 'right'] as const).map((side) => {
          const count = side === 'left' ? row.leftCount : row.rightCount;
          const selected = choice === side;
          const showSuccess = selected && isCorrect;
          const showTryAgain = selected && isWrong;

          return (
            <button
              key={side}
              type="button"
              onClick={() => handleChoose(side)}
              className={`min-h-[126px] rounded-3xl p-4 border-[3px] flex flex-col items-center justify-center gap-3 cursor-pointer transition-all ${
                showSuccess
                  ? 'bg-[#EEF9F4] border-[#79C9A4] shadow-md scale-[1.02]'
                  : showTryAgain
                    ? 'bg-[#FFF9E6] border-[#FFD166]'
                    : 'bg-white border-[#EADFD1] hover:border-[#68B9E8]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-center gap-2">
                {Array.from({ length: count }).map((_, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <ShapeSvg
                      shape={row.shape}
                      filled={stepIndex >= 1 || selected}
                      fillColor={side === 'left' ? '#68B9E8' : '#F58B78'}
                      size={44}
                    />
                    {(stepIndex >= 1 || choice !== null) && (
                      <span className="font-display text-sm font-bold text-[#563826]">
                        {i + 1}
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <span className="text-xs font-bold text-[#563826]/75">
                {side === 'left' ? 'Izquierda' : 'Derecha'}
              </span>
            </button>
          );
        })}
      </div>

      {isCorrect && (
        <div className="rounded-2xl bg-[#EEF9F4] border border-[#79C9A4] p-3 text-center flex items-center justify-center gap-2 font-bold text-[#1D7056]">
          <Sparkles className="w-5 h-5 shrink-0" />
          <span>
            ¡Muy bien! Aquí hay {Math.max(row.leftCount, row.rightCount)} figuras, es el grupo con más.
          </span>
        </div>
      )}

      {isWrong && (
        <div className="rounded-2xl bg-[#FFF9E6] border border-[#FFD166] p-3 text-center font-bold text-[#563826]">
          ¡Buen intento! Vamos a contarlas juntos otra vez: prueba tocar el otro cuadro.
        </div>
      )}
    </div>
  );
}

export function SequenceDemo({
  rows,
  stepIndex,
  onInteract,
}: {
  rows: SequenceRow[];
  stepIndex: number;
  onInteract: () => void;
}) {
  const [activeRowIdx, setActiveRowIdx] = useState(0);
  const [picks, setPicks] = useState<(ShapeKind | null)[]>([null, null]);

  const row = rows[activeRowIdx] ?? rows[0];
  const answers: ShapeKind[] = row ? (row.answer2 ? [row.answer, row.answer2] : [row.answer]) : [];

  useEffect(() => {
    if (stepIndex >= 2) {
      setPicks([answers[0] ?? null, answers[1] ?? null]);
    } else {
      setPicks([null, null]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIndex, activeRowIdx, rows]);

  if (!row) return null;

  const blanks = answers.length;
  const filled = picks.slice(0, blanks);
  const complete = filled.every((p) => p !== null);
  const isCorrect = complete && filled.every((p, i) => p === answers[i]);
  const isWrong = complete && !isCorrect;
  const nextBlank = filled.findIndex((p) => p === null);

  const shapeColor = (shape: ShapeKind) =>
    shape === 'circle' ? '#68B9E8' : shape === 'square' ? '#FFD166' : '#F58B78';

  const options: ShapeKind[] = ['circle', 'square', 'triangle'];

  const pick = (shape: ShapeKind) => {
    onInteract();
    setPicks((prev) => {
      const next = [...prev];
      const idx = complete ? 0 : nextBlank;
      if (complete) {
        next[0] = shape;
        next[1] = null;
      } else {
        next[idx] = shape;
      }
      return next;
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-2">
        {rows.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              onInteract();
              setActiveRowIdx(idx);
              setPicks([null, null]);
            }}
            className={`min-h-[42px] px-4 rounded-xl font-display font-bold text-sm cursor-pointer transition-colors ${
              idx === activeRowIdx
                ? 'bg-[#563826] text-[#FFF9EF]'
                : 'bg-white border border-[#EADFD1] text-[#563826]'
            }`}
          >
            Fila {idx + 1}
          </button>
        ))}
      </div>

      {/* Secuencia de figuras */}
      <div className="rounded-3xl bg-white border-2 border-[#EADFD1] p-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
        {row.pattern.map((shape, i) => (
          <div
            key={i}
            className={`p-2 rounded-2xl transition-transform ${
              stepIndex === 1 && i < 3 ? 'bg-[#FFF9E6] scale-105' : ''
            }`}
          >
            <ShapeSvg shape={shape} filled fillColor={shapeColor(shape)} size={44} />
          </div>
        ))}

        {/* Casillas vacías o completadas */}
        {Array.from({ length: blanks }, (_, b) => (
          <div
            key={`blank-${b}`}
            className={`w-16 h-16 rounded-2xl border-[3px] border-dashed flex items-center justify-center ${
              isCorrect
                ? 'border-[#79C9A4] bg-[#EEF9F4]'
                : 'border-[#563826]/45 bg-[#FFF9EF]'
            }`}
          >
            {picks[b] ? (
              <ShapeSvg shape={picks[b] as ShapeKind} filled fillColor={shapeColor(picks[b] as ShapeKind)} size={44} />
            ) : (
              <span className="font-display text-2xl font-bold text-[#563826]/50">?</span>
            )}
          </div>
        ))}
      </div>

      <p className="text-center text-sm font-bold text-[#563826]">
        {blanks > 1
          ? '¿Qué dos figuras siguen? Elige la primera y luego la segunda.'
          : '¿Qué figura sigue en la casilla vacía? ¡Elígela!'}
      </p>

      <div className="flex items-center justify-center gap-3">
        {options.map((shape) => (
          <button
            key={shape}
            type="button"
            onClick={() => pick(shape)}
            className="min-w-[74px] min-h-[74px] rounded-2xl bg-white border-2 border-[#EADFD1] hover:border-[#68B9E8] flex flex-col items-center justify-center gap-1 p-2 cursor-pointer transition-all"
          >
            <ShapeSvg shape={shape} filled fillColor={shapeColor(shape)} size={36} />
            <span className="text-[11px] font-bold text-[#563826] capitalize">
              {SHAPE_NAMES[shape]}
            </span>
          </button>
        ))}
      </div>

      {isCorrect && (
        <div className="rounded-2xl bg-[#EEF9F4] border border-[#79C9A4] p-3 text-center font-bold text-[#1D7056]">
          ¡Exacto! El grupo se repite y siguen: {answers.map((a) => SHAPE_NAMES[a]).join(' y ')}.
        </div>
      )}

      {isWrong && (
        <div className="rounded-2xl bg-[#FFF9E6] border border-[#FFD166] p-3 text-center font-bold text-[#563826]">
          Digamos el grupo juntos en voz alta:{' '}
          {row.pattern.slice(0, Math.ceil(row.pattern.length / 2)).map((s) => SHAPE_NAMES[s]).join(', ')}... ¡prueba otra vez!
        </div>
      )}
    </div>
  );
}
