import { ArrowRight, Map, Users, Palette, Award, HeartHandshake, Star, BookOpen, Volume2, VolumeX } from 'lucide-react';
import { AppRoute, KukoAppState } from '../types/kuko';
import { ACTIVITIES } from '../data/activitiesData';
import { getWeekByNumber } from '../data/weeksData';
import { getCharacterById } from '../characters/charactersData';
import { getProgramSummary, getWeekState } from '../services/storageService';
import { CharacterImage } from '../components/CharacterImage';
import { useAudio } from '../hooks/useAudio';
import { KUKO_VOICE_HOLA_URL } from '../services/audioService';
import { buildHomeScript } from '../services/narrationScript';

interface HomePageProps {
  state: KukoAppState;
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({ state, onNavigate }: HomePageProps) {
  const summary = getProgramSummary(ACTIVITIES, state.progress);
  const nextAct = summary.nextPending;
  const currentWeek = getWeekByNumber(nextAct.week);
  const weekChar = getCharacterById(currentWeek.characterId);
  const weekState = getWeekState(currentWeek.week, ACTIVITIES, state.progress);
  const audio = useAudio();

  const homeAudioKey = `home-next-${nextAct.id}`;
  const isPlayingHome = audio.isSpeaking && audio.activeKey === homeAudioKey;
  const isKuko = weekChar.id === 'kuko';

  return (
    <main className="max-w-5xl mx-auto px-4 pt-6 pb-24 md:pb-12 space-y-8">
      {/* Héroe principal con una sola acción dominante */}
      <section
        className="rounded-[32px] border-2 border-[#EADFD1] p-6 sm:p-8 shadow-sm overflow-hidden"
        style={{ backgroundColor: currentWeek.softBg }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-7 space-y-4">
            <div className="space-y-1">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1D7056]">
                Semana {currentWeek.week} · {currentWeek.title}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#563826] leading-tight">
                {state.childName ? '¡Hola, ' + state.childName + '!' : '¡Hola! ¿Jugamos?'}
              </h1>
            </div>

            <p className="text-base sm:text-lg font-bold text-[#263B52] leading-relaxed">
              {weekChar.name} te invita a tu siguiente aventura del cuaderno:
            </p>

            <div className="rounded-2xl bg-white/90 border border-[#EADFD1] p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#563826]/70">
                  {nextAct.day} · {nextAct.learningArea} · Página {nextAct.bookPage}
                </p>
                <p className="font-display text-xl font-bold text-[#563826]">{nextAct.title}</p>
              </div>
              <span className="text-xs font-bold text-[#1D7056] flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                {nextAct.estimatedMinutes} min
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate({ view: 'activity', activityId: nextAct.id })}
                className="min-h-[60px] px-7 rounded-2xl bg-[#F58B78] hover:bg-[#E77865] text-white font-display font-bold text-xl flex items-center gap-2.5 shadow-md cursor-pointer transition-colors"
              >
                <span>¡Vamos a jugar!</span>
                <ArrowRight className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={() =>
                  audio.play({
                    text: buildHomeScript({
                      weekCharName: weekChar.name,
                      isKuko,
                      activityTitle: nextAct.title,
                      bookPage: nextAct.bookPage,
                    }),
                    introAudioUrl: isKuko ? KUKO_VOICE_HOLA_URL : undefined,
                    voice: isKuko ? 'kuko' : 'narrator',
                    key: homeAudioKey,
                  })
                }
                className="min-h-[60px] px-5 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-base flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
              >
                {isPlayingHome ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                <span>{isPlayingHome ? 'Detener' : isKuko ? 'Escuchar a Kuko' : 'Escuchar'}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ view: 'week', week: currentWeek.week })}
                className="min-h-[60px] px-5 rounded-2xl bg-white hover:bg-[#FFF9EF] border-2 border-[#EADFD1] text-[#563826] font-display font-bold text-base cursor-pointer transition-colors"
              >
                Ver semana {currentWeek.week}
              </button>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col items-center">
            <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-[36px] bg-white/85 border-2 border-[#EADFD1] flex items-center justify-center p-4 shadow-sm">
              <CharacterImage
                characterId={weekChar.id}
                className="w-full h-full object-contain animate-gentle-float"
                loading="eager"
              />
            </div>
            <p className="mt-3 text-sm font-bold text-[#563826] text-center">
              Progreso de la semana: {weekState.completedCount} de {weekState.totalCount} actividades
            </p>
          </div>
        </div>
      </section>

      {/* Resumen alegre de progreso */}
      <section className="rounded-3xl bg-white border-2 border-[#EADFD1] p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-[#FFF9E6] border border-[#FFD166] flex items-center justify-center text-[#563826] shrink-0">
            <Star className="w-7 h-7 fill-[#FFD166] text-[#563826]" />
          </div>
          <div>
            <p className="font-display text-xl font-bold text-[#563826]">
              {summary.stars} {summary.stars === 1 ? 'estrella ganada' : 'estrellas ganadas'}
            </p>
            <p className="text-sm font-bold text-[#263B52]/75">
              {summary.completedCount} de {summary.total} actividades · {summary.completedWeeks} de 12 semanas completas
            </p>
          </div>
        </div>

        <div className="w-full sm:w-64">
          <div className="h-4 rounded-full bg-[#FFF4DF] border border-[#EADFD1] overflow-hidden">
            <div
              className="h-full bg-[#79C9A4] rounded-full transition-all duration-500"
              style={{ width: `${Math.max(4, summary.percent)}%` }}
            />
          </div>
          <p className="text-xs font-bold text-[#563826]/70 mt-1 text-right">
            {summary.percent}% del cuaderno recorrido
          </p>
        </div>
      </section>

      {/* Accesos directos ilustrados */}
      <section aria-label="Explora el cuaderno" className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-[#563826]">
          ¿A dónde vamos hoy?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              title: 'Mis aventuras',
              desc: 'Recorre el mapa de las 12 semanas y elige cualquier actividad.',
              bg: '#EEF7FD',
              iconBg: '#68B9E8',
              charId: 'kuko',
              Icon: Map,
              route: { view: 'map' } as AppRoute,
            },
            {
              title: 'Mis personajes',
              desc: 'Conoce a Kuko y a todos sus amigos con sus colores originales.',
              bg: '#FDF3E3',
              iconBg: '#FFD166',
              charId: 'changuito',
              Icon: Users,
              route: { view: 'characters' } as AppRoute,
            },
            {
              title: 'Mis dibujos para colorear',
              desc: 'Las 12 láminas originales listas para ver, comparar e imprimir.',
              bg: '#EDF9F3',
              iconBg: '#79C9A4',
              charId: 'sunbejita',
              Icon: Palette,
              route: { view: 'coloring' } as AppRoute,
            },
            {
              title: 'Mis logros y diploma',
              desc: 'Mira tus estrellas, el tablero familiar y tu diploma personalizado.',
              bg: '#FFF1F3',
              iconBg: '#F58B78',
              charId: 'conejito',
              Icon: Award,
              route: { view: 'progress' } as AppRoute,
            },
            {
              title: 'Espacio para la familia',
              desc: 'Guía de acompañamiento, materiales por semana y ajustes.',
              bg: '#F4F0FC',
              iconBg: '#B8A1E3',
              charId: 'borreguito',
              Icon: HeartHandshake,
              route: { view: 'family' } as AppRoute,
            },
          ].map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => onNavigate(card.route)}
              className="group rounded-3xl border-2 border-[#EADFD1] p-5 text-left flex items-center gap-4 hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
              style={{ backgroundColor: card.bg }}
            >
              <div className="w-20 h-20 rounded-2xl bg-white/90 border border-[#EADFD1] flex items-center justify-center p-1.5 shrink-0">
                <CharacterImage characterId={card.charId} className="w-full h-full object-contain" />
              </div>
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <card.Icon className="w-4 h-4 text-[#563826] shrink-0" />
                  <h3 className="font-display text-lg font-bold text-[#563826] leading-tight">
                    {card.title}
                  </h3>
                </div>
                <p className="text-sm text-[#263B52]/85 leading-snug">{card.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}
