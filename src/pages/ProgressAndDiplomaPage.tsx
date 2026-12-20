import { Printer, Star, Sparkles, ArrowRight, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { AppRoute, KukoAppState } from '../types/kuko';
import { ACTIVITIES, getActivitiesByWeek } from '../data/activitiesData';
import { WEEKS } from '../data/weeksData';
import {
  getProgramSummary,
  getStatusBoardLetter,
} from '../services/storageService';
import { CharacterImage } from '../components/CharacterImage';
import { useAudio } from '../hooks/useAudio';
import { KUKO_VOICE_HOLA_URL } from '../services/audioService';
import { buildDiplomaScript, buildProgressScript } from '../services/narrationScript';

interface ProgressAndDiplomaPageProps {
  state: KukoAppState;
  onNavigate: (route: AppRoute) => void;
  onUpdateInitiative: (value: string) => void;
  onUpdateClosingNote: (
    field: keyof KukoAppState['closingNotes'],
    value: string
  ) => void;
}

export function ProgressAndDiplomaPage({
  state,
  onNavigate,
  onUpdateInitiative,
  onUpdateClosingNote,
}: ProgressAndDiplomaPageProps) {
  const summary = getProgramSummary(ACTIVITIES, state.progress);
  const audio = useAudio();
  const todayLabel = new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const isPlayingProgress = audio.isSpeaking && audio.activeKey === 'progress-kuko';
  const isPlayingDiploma = audio.isSpeaking && audio.activeKey === 'diploma-kuko';

  return (
    <main className="max-w-5xl mx-auto px-4 pt-6 pb-24 md:pb-14 space-y-7">
      {/* Cabecera positiva de logros (sin notas numéricas ni mensajes negativos) */}
      <section className="no-print rounded-[32px] bg-[#FFF4DF] border-2 border-[#FFD166]/80 p-6 sm:p-7 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
            Mi camino de aprendizaje · Sin calificaciones
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#563826]">
            ¡Mira todo lo que has descubierto{state.childName && ', ' + state.childName}!
          </h1>
          <p className="text-base font-bold text-[#263B52]">
            Cada intento cuenta y nunca pierdes tus estrellas. Llevas{' '}
            <strong>{summary.stars}</strong> {summary.stars === 1 ? 'estrella' : 'estrellas'} y{' '}
            <strong>{summary.completedWeeks}</strong> de 12 semanas completas.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={() =>
                audio.play({
                  text: buildProgressScript(),
                  introAudioUrl: KUKO_VOICE_HOLA_URL,
                  voice: 'kuko',
                  key: 'progress-kuko',
                })
              }
              className="min-h-[46px] px-5 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-sm sm:text-base inline-flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
            >
              {isPlayingProgress ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              <span>{isPlayingProgress ? 'Detener voz' : 'Escuchar a Kuko'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="rounded-3xl bg-white border-2 border-[#EADFD1] px-6 py-4 text-center shadow-sm">
            <div className="flex items-center justify-center gap-1.5 font-display text-3xl font-bold text-[#563826]">
              <Star className="w-7 h-7 fill-[#FFD166] text-[#563826]" />
              <span>{summary.stars}</span>
            </div>
            <p className="text-xs font-bold text-[#563826]/70 mt-0.5">de 60 retos</p>
          </div>
          <CharacterImage characterId="kuko" className="w-24 h-24 object-contain hidden sm:block" />
        </div>
      </section>

      {/* Actividades marcadas para volver a practicar con cariño */}
      {summary.practiceAgain.length > 0 && (
        <section className="no-print rounded-3xl bg-white border-2 border-[#EADFD1] p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2">
            <RotateCcw className="w-5 h-5 text-[#68B9E8]" />
            <h2 className="font-display text-xl font-bold text-[#563826]">
              Juegos que queremos volver a probar
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {summary.practiceAgain.map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => onNavigate({ view: 'activity', activityId: act.id })}
                className="rounded-2xl bg-[#EEF7FD] border border-[#68B9E8]/40 p-4 text-left flex items-center justify-between gap-3 hover:bg-[#E1F2FC] cursor-pointer"
              >
                <div>
                  <p className="text-xs font-bold text-[#563826]/70">
                    Semana {act.week} · {act.day} · Pág. {act.bookPage}
                  </p>
                  <p className="font-display font-bold text-base text-[#563826]">{act.title}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-[#563826] shrink-0" />
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Tablero general equivalente a página 4 del cuaderno */}
      <section className="no-print rounded-3xl bg-white border-2 border-[#EADFD1] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
              Tablero general · Página 4 del cuaderno impreso
            </p>
            <h2 className="font-display text-2xl font-bold text-[#563826]">
              Así voy aprendiendo
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#263B52]/80">
            A = con apoyo · S = sin ayuda · R = retomar
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b-2 border-[#EADFD1] text-xs font-bold uppercase text-[#1D7056]">
                <th className="py-2.5 px-3">Semana</th>
                <th className="py-2.5 px-2 text-center">Conversar</th>
                <th className="py-2.5 px-2 text-center">Pensar</th>
                <th className="py-2.5 px-2 text-center">Trazar</th>
                <th className="py-2.5 px-2 text-center">Explorar</th>
                <th className="py-2.5 px-2 text-center">Crear</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EADFD1]/60 text-sm">
              {WEEKS.map((w) => {
                const acts = getActivitiesByWeek(w.week);
                return (
                  <tr key={w.week} className="hover:bg-[#FFF9EF]">
                    <td className="py-2.5 px-3 font-bold text-[#563826]">
                      <button
                        type="button"
                        onClick={() => onNavigate({ view: 'week', week: w.week })}
                        className="hover:underline cursor-pointer text-left"
                      >
                        {String(w.week).padStart(2, '0')} · {w.title}
                      </button>
                    </td>
                    {acts.map((act) => {
                      const letter = getStatusBoardLetter(state.progress[act.id]?.status);
                      return (
                        <td key={act.id} className="py-2 px-2 text-center">
                          <button
                            type="button"
                            onClick={() => onNavigate({ view: 'activity', activityId: act.id })}
                            title={`${act.title} (Pág. ${act.bookPage})`}
                            className={`w-9 h-9 rounded-xl font-display font-bold text-sm cursor-pointer transition-colors ${
                              letter === 'S'
                                ? 'bg-[#79C9A4] text-[#143D30]'
                                : letter === 'A'
                                  ? 'bg-[#FFD166] text-[#563826]'
                                  : letter === 'R'
                                    ? 'bg-[#68B9E8]/35 text-[#263B52]'
                                    : 'bg-[#FFF9EF] text-[#563826]/40 hover:bg-[#FFF1D6]'
                            }`}
                          >
                            {letter}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <label className="block space-y-1.5 pt-2">
          <span className="text-sm font-bold text-[#1D7056]">
            Algo que ahora intenta por iniciativa propia (Página 4)
          </span>
          <input
            type="text"
            value={state.initiativeNote}
            onChange={(e) => onUpdateInitiative(e.target.value)}
            placeholder="Ej. Ahora toma sus crayones solito y cuenta sus juguetes en voz alta."
            className="w-full min-h-[48px] px-4 rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] focus:border-[#68B9E8] focus:outline-none text-sm text-[#263B52]"
          />
        </label>
      </section>

      {/* Cierre del recorrido: Mi pequeña exposición (Página 89) */}
      <section className="no-print rounded-3xl bg-white border-2 border-[#EADFD1] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-4">
          <CharacterImage characterId="borreguito" className="w-16 h-16 object-contain shrink-0" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
              Cierre del recorrido · Página 89
            </p>
            <h2 className="font-display text-2xl font-bold text-[#563826]">
              Mi pequeña exposición
            </h2>
            <p className="text-sm text-[#263B52]/80">
              Elijan una hoja del principio y una de las últimas semanas. Miren juntos qué ha cambiado.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="block space-y-1.5">
            <span className="text-sm font-bold text-[#563826]">Lo que antes me costaba</span>
            <textarea
              rows={3}
              value={state.closingNotes.usedToBeHard}
              onChange={(e) => onUpdateClosingNote('usedToBeHard', e.target.value)}
              placeholder="Ej. Seguir las líneas de curvas sin apurarse."
              className="w-full rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] p-3 text-sm text-[#263B52] focus:border-[#68B9E8] focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-bold text-[#563826]">Algo que ahora puedo enseñar</span>
            <textarea
              rows={3}
              value={state.closingNotes.canTeachNow}
              onChange={(e) => onUpdateClosingNote('canTeachNow', e.target.value)}
              placeholder="Ej. Contar figuras y hacer sombras con las manos."
              className="w-full rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] p-3 text-sm text-[#263B52] focus:border-[#68B9E8] focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-sm font-bold text-[#563826]">La misión que quiero repetir</span>
            <textarea
              rows={3}
              value={state.closingNotes.missionToRepeat}
              onChange={(e) => onUpdateClosingNote('missionToRepeat', e.target.value)}
              placeholder="Ej. El barco con olas y el juego de la pelota."
              className="w-full rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] p-3 text-sm text-[#263B52] focus:border-[#68B9E8] focus:outline-none"
            />
          </label>
        </div>
      </section>

      {/* Diploma de finalización imprimible (Página 90) */}
      <section className="space-y-4">
        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
              Página 90 · Recuerdo especial
            </p>
            <h2 className="font-display text-2xl font-bold text-[#563826]">
              Diploma de finalización
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                audio.play({
                  text: buildDiplomaScript(),
                  introAudioUrl: KUKO_VOICE_HOLA_URL,
                  voice: 'kuko',
                  key: 'diploma-kuko',
                })
              }
              className="min-h-[54px] px-5 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-base flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
            >
              {isPlayingDiploma ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              <span>{isPlayingDiploma ? 'Detener voz' : 'Felicitación de Kuko'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[54px] px-6 rounded-2xl bg-[#79C9A4] hover:bg-[#64BA93] text-[#143D30] font-display font-bold text-base flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <Printer className="w-5 h-5" />
              <span>Imprimir diploma</span>
            </button>
          </div>
        </div>

        {/* Diploma visible en pantalla y en impresión */}
        <article className="rounded-[36px] bg-white border-[10px] border-[#DCF2E7] p-8 sm:p-12 text-center shadow-md space-y-6">
          <div className="space-y-1">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#1D7056]">
              LAS AVENTURAS DE KUKO
            </p>
            <h3 className="font-display text-5xl sm:text-6xl font-bold text-[#263B52]">
              Diploma
            </h3>
          </div>

          <div className="flex items-center justify-center gap-4">
            <CharacterImage characterId="borreguito" className="w-20 h-20 object-contain hidden sm:block" />
            <CharacterImage characterId="kuko" className="w-36 h-36 sm:w-44 sm:h-44 object-contain" />
            <CharacterImage characterId="conejito" className="w-20 h-20 object-contain hidden sm:block" />
          </div>

          <div className="space-y-2 max-w-xl mx-auto">
            <p className="font-display text-xl font-bold text-[#1D7056]">Celebramos a</p>
            <p className="font-display text-4xl sm:text-5xl font-bold text-[#563826] border-b-2 border-[#563826]/40 pb-3">
              {state.childName || '\u00a0'}
            </p>
            <p className="text-lg sm:text-xl font-bold text-[#263B52] pt-2">
              por explorar, crear y aprender en familia
            </p>
            <p className="text-base sm:text-lg text-[#263B52]/85">
              durante 12 semanas de aventuras con Kuko.
            </p>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#1D7056] pt-2 flex items-center justify-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>2.º DE PREESCOLAR</span>
              <Sparkles className="w-4 h-4" />
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 max-w-lg mx-auto pt-8 text-sm font-bold text-[#263B52]/80">
            <div className="border-t-2 border-[#CBD5E1] pt-2">
              <p className="text-[#563826]">{todayLabel}</p>
              <p className="text-xs mt-0.5">Fecha</p>
            </div>
            <div className="border-t-2 border-[#CBD5E1] pt-2">
              <p className="text-[#563826]">&nbsp;</p>
              <p className="text-xs mt-0.5">Firma de la familia</p>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
