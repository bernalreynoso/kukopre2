import { ArrowLeft, BookOpen, Palette, CheckCircle2, Clock, Volume2, VolumeX } from 'lucide-react';
import { AppRoute, KukoAppState } from '../types/kuko';
import { getWeekByNumber } from '../data/weeksData';
import { getActivitiesByWeek } from '../data/activitiesData';
import { getCharacterById } from '../characters/charactersData';
import { getStatusLabel, isStatusCompleted } from '../services/storageService';
import { CharacterImage } from '../components/CharacterImage';
import { useAudio } from '../hooks/useAudio';
import { KUKO_VOICE_HOLA_URL } from '../services/audioService';
import { buildWeekIntroScript } from '../services/narrationScript';

interface WeekDetailPageProps {
  weekNumber: number;
  state: KukoAppState;
  onNavigate: (route: AppRoute) => void;
  onUpdateWeekNote: (week: number, field: 'highlight' | 'revisit', value: string) => void;
}

const DAY_COLORS: Record<number, string> = {
  1: '#EEF7FD',
  2: '#FFF9E6',
  3: '#EEF9F4',
  4: '#FEF2EF',
  5: '#F4F0FC',
};

export function WeekDetailPage({
  weekNumber,
  state,
  onNavigate,
  onUpdateWeekNote,
}: WeekDetailPageProps) {
  const weekInfo = getWeekByNumber(weekNumber);
  const weekActivities = getActivitiesByWeek(weekNumber);
  const character = getCharacterById(weekInfo.characterId);
  const weekNotes = state.weekNotes[weekNumber] ?? {};
  const audio = useAudio();

  const introKey = `week-intro-${weekNumber}`;
  const isPlayingIntro = audio.isSpeaking && audio.activeKey === introKey;

  return (
    <main className="max-w-5xl mx-auto px-4 pt-6 pb-24 md:pb-14 space-y-6">
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ view: 'map' })}
          className="min-h-[46px] px-4 rounded-2xl bg-white border-2 border-[#EADFD1] hover:bg-[#FFF4DF] text-[#563826] font-display font-bold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Volver al mapa</span>
        </button>

        <span className="text-xs sm:text-sm font-bold text-[#563826]/75">
          Tablero en página {weekInfo.boardPage} · Págs. {weekInfo.pageRange}
        </span>
      </div>

      {/* Cabecera de la semana con su personaje original */}
      <section
        className="rounded-[32px] border-2 border-[#EADFD1] p-6 sm:p-7 flex flex-col md:flex-row items-center gap-6"
        style={{ backgroundColor: weekInfo.softBg }}
      >
        <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-white border-2 border-[#EADFD1] p-3 flex items-center justify-center shrink-0 shadow-sm">
          <CharacterImage characterId={character.id} className="w-full h-full object-contain" loading="eager" />
        </div>

        <div className="flex-1 text-center md:text-left space-y-3">
          <div>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1D7056]">
              Semana {String(weekInfo.week).padStart(2, '0')} · Con {character.name}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#563826]">
              {weekInfo.title}
            </h1>
          </div>

          <p className="text-base text-[#263B52] leading-relaxed">{weekInfo.weeklyIntro}</p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-5 gap-y-2 text-sm font-bold text-[#563826]">
            <span>Reto familiar: {weekInfo.familyChallenge}</span>
            <span>·</span>
            <span>Para el jueves: {weekInfo.thursdayMaterialsLabel}</span>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={() =>
                audio.play({
                  text: buildWeekIntroScript({
                    weekNumber: weekInfo.week,
                    weekTitle: weekInfo.title,
                    charName: character.name,
                    isKuko: character.id === 'kuko',
                    weeklyIntro: weekInfo.weeklyIntro,
                  }),
                  introAudioUrl: character.id === 'kuko' ? KUKO_VOICE_HOLA_URL : undefined,
                  voice: character.id === 'kuko' ? 'kuko' : 'narrator',
                  key: introKey,
                })
              }
              className="min-h-[48px] px-5 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer transition-colors"
            >
              {isPlayingIntro ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              <span>
                {isPlayingIntro
                  ? 'Detener voz'
                  : character.id === 'kuko'
                    ? 'Escuchar a Kuko'
                    : 'Escuchar presentación'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 5 actividades de lunes a viernes + 6ta tarjeta para colorear */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-[#563826]">
          Actividades de esta semana
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {weekActivities.map((act) => {
            const record = state.progress[act.id];
            const completed = isStatusCompleted(record?.status);
            const statusText = getStatusLabel(record?.status);

            return (
              <button
                key={act.id}
                type="button"
                onClick={() => onNavigate({ view: 'activity', activityId: act.id })}
                className="rounded-3xl border-2 border-[#EADFD1] p-5 text-left flex flex-col justify-between gap-4 hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
                style={{ backgroundColor: DAY_COLORS[act.dayIndex] ?? '#FFFFFF' }}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#563826]/75">
                    <span>
                      {act.day} · {act.learningArea}
                    </span>
                    <span className="flex items-center gap-1 whitespace-nowrap">
                      <BookOpen className="w-3.5 h-3.5" /> Pág. {act.bookPage}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#563826] leading-snug">
                    {act.title}
                  </h3>

                  <p className="text-sm text-[#263B52]/85 leading-snug line-clamp-2">
                    {act.childInstructions[0]}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#EADFD1]/80 flex items-center justify-between gap-2 text-xs font-bold">
                  <span
                    className={`flex items-center gap-1.5 ${
                      completed ? 'text-[#1D7056]' : 'text-[#563826]/75'
                    }`}
                  >
                    {completed ? (
                      <CheckCircle2 className="w-4 h-4 text-[#1D7056]" />
                    ) : (
                      <Clock className="w-4 h-4 text-[#563826]/60" />
                    )}
                    <span>{statusText}</span>
                  </span>

                  <span className="text-[#563826]/70 whitespace-nowrap">
                    {act.estimatedMinutes} min
                  </span>
                </div>
              </button>
            );
          })}

          {/* 6ta tarjeta especial: ¡Vamos a colorear! */}
          <button
            type="button"
            onClick={() => onNavigate({ view: 'coloring', characterId: character.id })}
            className="rounded-3xl border-2 border-dashed border-[#F58B78] bg-[#FFF4DF] p-5 text-left flex flex-col justify-between gap-4 hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#C2543E]">
                  Lámina especial · Pág. {weekInfo.coloringPage}
                </p>
                <h3 className="font-display text-xl font-bold text-[#563826]">
                  ¡Vamos a colorear!
                </h3>
                <p className="text-sm text-[#263B52]/85">
                  Colorea a {character.name} con sus colores o inventa los tuyos.
                </p>
              </div>
              <div className="w-16 h-16 rounded-2xl bg-white border border-[#EADFD1] p-1 shrink-0">
                <CharacterImage characterId={character.id} variant="line" className="w-full h-full object-contain" />
              </div>
            </div>

            <div className="pt-2 border-t border-[#EADFD1] flex items-center gap-2 text-sm font-display font-bold text-[#563826]">
              <Palette className="w-4 h-4 text-[#F58B78]" />
              <span>Abrir lámina de {character.name}</span>
            </div>
          </button>
        </div>
      </section>

      {/* Notas del tablero familiar impreso (página de inicio de cada semana) */}
      <section className="rounded-3xl bg-white border-2 border-[#EADFD1] p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#563826]">
            Bitácora familiar de la semana {weekInfo.week}
          </h2>
          <p className="text-sm text-[#263B52]/75">
            Igual que en tu tablero impreso (página {weekInfo.boardPage}), anota un recuerdo bonito sin calificar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-sm font-bold text-[#1D7056]">
              Algo que hizo o dijo esta semana
            </span>
            <textarea
              rows={2}
              value={weekNotes.highlight ?? ''}
              onChange={(e) => onUpdateWeekNote(weekNumber, 'highlight', e.target.value)}
              placeholder="Ej. Hoy contó solito hasta tres y sonrió mucho al mostrar su dibujo."
              className="w-full rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] focus:border-[#68B9E8] focus:outline-none p-3 text-sm text-[#263B52]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-bold text-[#563826]">
              Lo que queremos volver a probar
            </span>
            <textarea
              rows={2}
              value={weekNotes.revisit ?? ''}
              onChange={(e) => onUpdateWeekNote(weekNumber, 'revisit', e.target.value)}
              placeholder="Ej. Volver a jugar con el caminito de pistas el fin de semana."
              className="w-full rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] focus:border-[#68B9E8] focus:outline-none p-3 text-sm text-[#263B52]"
            />
          </label>
        </div>
      </section>
    </main>
  );
}
