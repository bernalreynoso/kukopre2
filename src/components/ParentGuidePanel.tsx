import { useState } from 'react';
import { ChevronDown, ChevronUp, HeartHandshake, Volume2, VolumeX } from 'lucide-react';
import { Activity } from '../types/kuko';
import { useAudio } from '../hooks/useAudio';
import { buildParentGuideScript } from '../services/narrationScript';

interface ParentGuidePanelProps {
  activity: Activity;
}

export function ParentGuidePanel({ activity }: ParentGuidePanelProps) {
  const [open, setOpen] = useState(false);
  const { parentGuide } = activity;
  const audio = useAudio();
  const guideKey = `parent-guide-${activity.id}`;
  const isPlayingGuide = audio.isSpeaking && audio.activeKey === guideKey;

  const spokenGuideText = buildParentGuideScript({
    title: activity.title,
    howToExplain: parentGuide.howToExplain,
    example: parentGuide.example,
    ifDifficult: parentGuide.ifDifficult,
  });

  return (
    <section className="rounded-3xl bg-white border-2 border-[#EADFD1] overflow-hidden shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#FFF9EF] transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#EEF9F4] text-[#1D7056] flex items-center justify-center shrink-0">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-[#563826]">
              Guía para la familia
            </h3>
            <p className="text-xs sm:text-sm text-[#263B52]/75">
              Guía familiar paso a paso · Página {activity.bookPage}
            </p>
          </div>
        </div>
        <span className="w-10 h-10 rounded-xl bg-[#FFF9EF] border border-[#EADFD1] flex items-center justify-center text-[#563826] shrink-0">
          {open ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </span>
      </button>

      {open && (
        <div className="px-5 pb-6 pt-3 border-t border-[#EADFD1]/70 space-y-5 text-sm sm:text-base text-[#263B52]">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                audio.play({
                  text: spokenGuideText,
                  voice: 'narrator',
                  key: guideKey,
                })
              }
              className="min-h-[44px] px-4 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-sm inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              {isPlayingGuide ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{isPlayingGuide ? 'Detener guía' : 'Escuchar guía familiar'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#FFF9EF] p-4 border border-[#EADFD1]/80">
              <h4 className="font-display font-bold text-[#563826] mb-1">
                Qué va a aprender
              </h4>
              <p className="leading-relaxed">{parentGuide.whatWillLearn}</p>
            </div>

            <div className="rounded-2xl bg-[#FFF9EF] p-4 border border-[#EADFD1]/80">
              <h4 className="font-display font-bold text-[#563826] mb-1">
                Materiales necesarios
              </h4>
              <ul className="space-y-1">
                {activity.materials.map((m, idx) => (
                  <li key={`${m.id}-${idx}`} className="leading-snug">
                    • <strong>{m.name}</strong>
                    {m.note ? ` — ${m.note}` : ''}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-display font-bold text-[#563826] mb-1">
                Cómo explicarlo con palabras sencillas
              </h4>
              <p className="leading-relaxed">{parentGuide.howToExplain}</p>
            </div>

            <div>
              <h4 className="font-display font-bold text-[#563826] mb-1">
                Ejemplo concreto para mostrarle
              </h4>
              <p className="leading-relaxed">{parentGuide.example}</p>
            </div>

            <div>
              <h4 className="font-display font-bold text-[#563826] mb-1">
                Si le cuesta trabajo
              </h4>
              <p className="leading-relaxed">{parentGuide.ifDifficult}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#EEF9F4] p-4 border border-[#79C9A4]/40">
                <h4 className="font-display font-bold text-[#1D7056] mb-1">
                  Versión más sencilla
                </h4>
                <p className="leading-relaxed">{activity.simplifiedVersion}</p>
              </div>

              <div className="rounded-2xl bg-[#F4F0FC] p-4 border border-[#B8A1E3]/45">
                <h4 className="font-display font-bold text-[#563826] mb-1">
                  Reto opcional si pide más
                </h4>
                <p className="leading-relaxed">{activity.additionalChallenge}</p>
              </div>
            </div>

            <div>
              <h4 className="font-display font-bold text-[#563826] mb-1">
                Qué observar sin calificar
              </h4>
              <p className="leading-relaxed">{parentGuide.whatToObserve}</p>
            </div>

            <div className="rounded-2xl bg-[#FFF9E6] p-4 border border-[#FFD166]/60">
              <h4 className="font-display font-bold text-[#563826] mb-2">
                Preguntas para platicar al terminar
              </h4>
              <ul className="space-y-1.5">
                {parentGuide.closingQuestions.map((q, idx) => (
                  <li key={idx} className="leading-relaxed">
                    • {q}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
