import { CheckCircle2, Sparkles, Compass } from 'lucide-react';
import { AppRoute, KukoAppState } from '../types/kuko';
import { WEEKS } from '../data/weeksData';
import { ACTIVITIES } from '../data/activitiesData';
import { getCharacterById } from '../characters/charactersData';
import { getWeekState } from '../services/storageService';
import { CharacterImage } from '../components/CharacterImage';

interface WeeksMapPageProps {
  state: KukoAppState;
  onNavigate: (route: AppRoute) => void;
}

export function WeeksMapPage({ state, onNavigate }: WeeksMapPageProps) {
  return (
    <main className="max-w-5xl mx-auto px-4 pt-6 pb-24 md:pb-14 space-y-6">
      <header className="rounded-3xl bg-white border-2 border-[#EADFD1] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
            Mapa ilustrado · 12 semanas · 60 retos
          </p>
          <h1 className="font-display text-3xl font-bold text-[#563826]">
            Mis aventuras con Kuko
          </h1>
          <p className="text-sm sm:text-base text-[#263B52]/80">
            {state.childName
          ? `Todas las semanas están abiertas para que ${state.childName} avance en orden o elija la que más le emocione hoy.`
          : 'Puedes avanzar en orden o elegir la semana que más te emocione hoy.'}
          </p>
        </div>

        {/* Motivo ilustrado de bosque y sol */}
        <svg viewBox="0 0 140 70" className="w-36 h-16 shrink-0 hidden sm:block" aria-hidden="true">
          <circle cx="114" cy="20" r="13" fill="#FFD166" />
          <path d="M18 54 C10 54 10 42 20 40 C22 30 36 28 44 34 C54 30 64 38 62 48 C68 50 66 54 58 54 Z" fill="#68B9E8" opacity="0.55" />
          <rect x="82" y="42" width="7" height="18" rx="2" fill="#8C5A3C" />
          <circle cx="85" cy="36" r="14" fill="#79C9A4" />
          <circle cx="38" cy="58" r="5" fill="#F58B78" />
          <circle cx="52" cy="60" r="4" fill="#FFD166" />
        </svg>
      </header>

      {/* Sendero ilustrado de 12 estaciones */}
      <div className="relative">
        {/* Línea conectora suave de camino de cuento */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-1/2 top-10 bottom-10 -translate-x-1/2 w-2 border-l-4 border-dashed border-[#D8C7B2] pointer-events-none"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 relative z-10">
          {WEEKS.map((weekInfo) => {
            const char = getCharacterById(weekInfo.characterId);
            const wState = getWeekState(weekInfo.week, ACTIVITIES, state.progress);
            const isComplete = wState.status === 'Completada';
            const isInProgress = wState.status === 'En progreso';

            return (
              <button
                key={weekInfo.week}
                type="button"
                onClick={() => onNavigate({ view: 'week', week: weekInfo.week })}
                className="group rounded-[30px] border-2 border-[#EADFD1] p-5 text-left flex items-center gap-4 hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer relative overflow-hidden"
                style={{ backgroundColor: weekInfo.softBg }}
              >
                {/* Número de estación */}
                <div className="relative shrink-0">
                  <div className="w-24 h-24 rounded-3xl bg-white border-2 border-[#EADFD1] flex items-center justify-center p-2 shadow-sm">
                    <CharacterImage
                      characterId={char.id}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <span
                    className="absolute -top-2 -left-2 w-9 h-9 rounded-2xl border-2 border-white font-display font-bold text-base text-[#563826] flex items-center justify-center shadow-sm"
                    style={{ backgroundColor: weekInfo.accentColor }}
                  >
                    {weekInfo.week}
                  </span>
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <p className="text-xs font-bold text-[#563826]/70">
                    Semana {String(weekInfo.week).padStart(2, '0')} · {char.name} · Págs. {weekInfo.pageRange}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#563826] leading-tight">
                    {weekInfo.title}
                  </h2>

                  {/* Progreso y estado sin pastillas redundantes */}
                  <div className="flex items-center gap-2 pt-1">
                    <div className="flex-1 h-2.5 rounded-full bg-white/90 border border-[#EADFD1] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${(wState.completedCount / Math.max(1, wState.totalCount)) * 100}%`,
                          backgroundColor: isComplete ? '#79C9A4' : '#F58B78',
                        }}
                      />
                    </div>
                    <span className="text-xs font-bold text-[#563826] whitespace-nowrap">
                      {wState.completedCount}/{wState.totalCount}
                    </span>
                  </div>

                  <p className="text-xs font-bold flex items-center gap-1.5 pt-0.5 text-[#263B52]">
                    {isComplete ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#1D7056]" />
                        <span className="text-[#1D7056]">Completada</span>
                      </>
                    ) : isInProgress ? (
                      <>
                        <Sparkles className="w-4 h-4 text-[#C26A18]" />
                        <span className="text-[#C26A18]">En progreso</span>
                      </>
                    ) : (
                      <>
                        <Compass className="w-4 h-4 text-[#563826]/65" />
                        <span className="text-[#563826]/75">Por descubrir</span>
                      </>
                    )}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </main>
  );
}
