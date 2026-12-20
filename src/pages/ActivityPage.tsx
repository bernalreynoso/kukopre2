import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  HelpCircle,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
  CheckCircle2,
} from 'lucide-react';
import {
  Activity,
  AppRoute,
  DictionaryEntry,
  KukoAppState,
  ProgressStatus,
} from '../types/kuko';
import { getCharacterById } from '../characters/charactersData';
import { getWeekByNumber } from '../data/weeksData';
import { getDictionaryEntry } from '../data/dictionaryData';
import { getNextActivity, getPreviousActivity } from '../data/activitiesData';
import {
  getStatusLabel,
  isStatusCompleted,
  personalizeText,
} from '../services/storageService';
import { CharacterImage } from '../components/CharacterImage';
import { MaterialIcon } from '../components/MaterialIcon';
import { WorksheetPreview } from '../components/WorksheetPreview';
import { ParentGuidePanel } from '../components/ParentGuidePanel';
import { VocabularyDrawer } from '../components/VocabularyDrawer';
import { ActivityDemonstration } from '../activities/demonstrations/ActivityDemonstration';
import { useAudio } from '../hooks/useAudio';
import { KUKO_VOICE_HOLA_URL } from '../services/audioService';
import {
  buildActivityMaterialsScript,
  buildActivityMissionScript,
  buildClosingCelebrationScript,
  buildYourTurnScript,
} from '../services/narrationScript';

interface ActivityPageProps {
  activity: Activity;
  state: KukoAppState;
  onNavigate: (route: AppRoute) => void;
  onSaveProgress: (activityId: string, status: ProgressStatus, note?: string) => void;
}

const STAGE_LABELS = ['Misión', 'Materiales', 'Mira cómo', 'Tu turno', '¡Listo!'];

const STATUS_OPTIONS: { value: ProgressStatus; label: string; hint: string }[] = [
  { value: 'sin-ayuda', label: 'Realizada sin ayuda', hint: 'S en tu tablero' },
  { value: 'con-ayuda', label: 'Realizada con ayuda', hint: 'A en tu tablero' },
  { value: 'en-proceso', label: 'En proceso', hint: 'La seguimos probando' },
  { value: 'practicar', label: 'Volver a practicar', hint: 'R en tu tablero' },
  { value: 'pendiente', label: 'Pendiente', hint: 'Aún por comenzar' },
];

export function ActivityPage({
  activity,
  state,
  onNavigate,
  onSaveProgress,
}: ActivityPageProps) {
  const [stage, setStage] = useState(0);
  const [activeVocab, setActiveVocab] = useState<DictionaryEntry | null>(null);
  const [celebrated, setCelebrated] = useState(false);

  const audio = useAudio();
  const character = getCharacterById(activity.characterId);
  const weekInfo = getWeekByNumber(activity.week);
  const record = state.progress[activity.id];
  const [noteDraft, setNoteDraft] = useState(record?.note ?? '');

  const prevAct = getPreviousActivity(activity.id);
  const nextAct = getNextActivity(activity.id);

  useEffect(() => {
    setStage(0);
    setCelebrated(false);
    setActiveVocab(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activity.id]);

  useEffect(() => {
    setNoteDraft(state.progress[activity.id]?.note ?? '');
  }, [activity.id, state.progress]);

  const isKuko = activity.characterId === 'kuko';
  const activityVoice = isKuko ? 'kuko' : 'narrator';
  const welcomeMessage = personalizeText(activity.welcomeMessage, state.childName);
  const nowYourTurnPrompt = personalizeText(activity.nowYourTurnPrompt, state.childName);
  const closingMessage = personalizeText(activity.closingMessage, state.childName);
  const isCompleted = isStatusCompleted(record?.status);

  const materialsSpokenText = buildActivityMaterialsScript({
    bookPage: activity.bookPage,
    isKuko,
    materials: activity.materials,
  });

  const vocabEntries = activity.visualVocabulary
    .map((id) => getDictionaryEntry(id))
    .filter((entry): entry is DictionaryEntry => Boolean(entry));

  const handleCompleteClick = () => {
    setCelebrated(true);
    if (!isCompleted) {
      onSaveProgress(activity.id, 'con-ayuda', noteDraft);
    }
    audio.play({
      text: buildClosingCelebrationScript({
        closingMessage: activity.closingMessage,
        isKuko,
      }),
      audioUrl: activity.audioFiles.closing,
      voice: activityVoice,
      key: `closing-${activity.id}`,
    });
  };

  return (
    <main className="max-w-4xl mx-auto px-4 pt-5 pb-24 md:pb-14 space-y-6">
      {/* Barra superior contextual */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigate({ view: 'week', week: activity.week })}
          className="min-h-[44px] px-4 rounded-2xl bg-white border-2 border-[#EADFD1] hover:bg-[#FFF4DF] text-[#563826] font-display font-bold text-sm flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Semana {activity.week}: {weekInfo.title}</span>
        </button>

        <div className="text-xs sm:text-sm font-bold text-[#563826]/80 flex items-center gap-2">
          <span>{activity.day} · {activity.learningArea}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1 text-[#1D7056]">
            <BookOpen className="w-4 h-4" /> Pág. {activity.bookPage}
          </span>
        </div>
      </div>

      {/* Título de actividad y selector de 5 etapas */}
      <header className="rounded-3xl bg-white border-2 border-[#EADFD1] p-5 space-y-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#563826]">
              {activity.title}
            </h1>
            <p className="text-sm text-[#263B52]/75 mt-0.5">
              Con {character.name} · {activity.estimatedMinutes} min aprox. · {getStatusLabel(record?.status)}
            </p>
          </div>
          {isCompleted && (
            <span className="inline-flex items-center gap-1.5 text-sm font-display font-bold text-[#1D7056]">
              <Star className="w-5 h-5 fill-[#FFD166] text-[#563826]" />
              ¡Estrella ganada!
            </span>
          )}
        </div>

        {/* Navegador de 5 etapas */}
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
          {STAGE_LABELS.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                audio.stop();
                setStage(idx);
              }}
              className={`min-h-[52px] sm:min-h-[44px] min-w-0 px-0.5 sm:px-3 py-1 rounded-xl font-display font-bold text-[10px] sm:text-sm leading-tight flex flex-col sm:flex-row items-center justify-center sm:gap-1 text-center transition-colors cursor-pointer ${
                stage === idx
                  ? 'bg-[#563826] text-[#FFF9EF]'
                  : idx < stage
                    ? 'bg-[#EEF9F4] text-[#1D7056] border border-[#79C9A4]/50'
                    : 'bg-[#FFF9EF] text-[#563826]/75 border border-[#EADFD1]'
              }`}
            >
              <span className="text-sm">{idx + 1}<span className="hidden sm:inline">.</span></span>
              <span>{label}</span>
            </button>
          ))}
        </div>
      </header>

      {/* ==================== ETAPA 1: CONOCE TU MISIÓN ==================== */}
      {stage === 0 && (
        <section className="kuko-card p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-4 flex flex-col items-center">
              <div
                className="w-44 h-44 rounded-[32px] border-2 border-[#EADFD1] p-3 flex items-center justify-center"
                style={{ backgroundColor: character.bgTint }}
              >
                <CharacterImage
                  characterId={character.id}
                  className="w-full h-full object-contain animate-gentle-float"
                  loading="eager"
                />
              </div>
              <p className="mt-2 font-display font-bold text-[#563826]">{character.name}</p>
            </div>

            <div className="md:col-span-8 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
                Etapa 1 · Conoce tu misión
              </p>

              <p className="font-display text-xl sm:text-2xl font-bold text-[#563826] leading-snug">
                {welcomeMessage}
              </p>

              {/* Dos indicaciones claras del cuaderno */}
              <ol className="space-y-2.5">
                {activity.childInstructions.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-2xl bg-[#FFF9EF] border border-[#EADFD1] p-3.5"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#1D7056] text-white font-display font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-base sm:text-lg font-bold text-[#263B52] leading-snug pt-0.5">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>

              {/* Botón grande de voz */}
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    audio.play({
                      text: buildActivityMissionScript({
                        bookPage: activity.bookPage,
                        charName: character.name,
                        isKuko,
                        welcomeMessage: activity.welcomeMessage,
                        instructions: activity.childInstructions,
                      }),
                      audioUrl: activity.audioFiles.welcome,
                      introAudioUrl: isKuko ? KUKO_VOICE_HOLA_URL : undefined,
                      voice: activityVoice,
                      key: `welcome-${activity.id}`,
                    })
                  }
                  className="min-h-[58px] px-6 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-lg flex items-center gap-2.5 shadow-sm cursor-pointer transition-colors"
                >
                  {audio.isSpeaking && audio.activeKey === `welcome-${activity.id}` ? (
                    <VolumeX className="w-6 h-6" />
                  ) : (
                    <Volume2 className="w-6 h-6" />
                  )}
                  <span>
                    {audio.isSpeaking && audio.activeKey === `welcome-${activity.id}`
                      ? 'Detener voz'
                      : isKuko
                        ? 'Escuchar a Kuko'
                        : 'Escuchar explicación'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Palabras del diccionario visual (solo si el niño o adulto decide tocarlas) */}
          {vocabEntries.length > 0 && (
            <div className="pt-4 border-t border-[#EADFD1] space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#563826]/75 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-[#68B9E8]" />
                <span>¿Qué significa? Toca una palabra para ver su dibujo:</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {vocabEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setActiveVocab(entry)}
                    className="min-h-[46px] px-4 rounded-2xl bg-[#EEF7FD] hover:bg-[#DCF0FB] border-2 border-[#68B9E8]/45 text-[#263B52] font-display font-bold text-base cursor-pointer transition-colors"
                  >
                    ¿Qué es “{entry.word.toLowerCase()}”?
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                audio.stop();
                setStage(1);
              }}
              className="min-h-[58px] px-7 rounded-2xl bg-[#79C9A4] hover:bg-[#64BA93] text-[#143D30] font-display font-bold text-lg flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Siguiente: Prepara tus materiales</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </section>
      )}

      {/* ==================== ETAPA 2: PREPARA TUS MATERIALES ==================== */}
      {stage === 1 && (
        <section className="kuko-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
                Etapa 2 · Prepara tus materiales
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#563826]">
                Abre tu cuaderno en la página {activity.bookPage}
              </h2>
            </div>

            <button
              type="button"
              onClick={() =>
                audio.play({
                  text: materialsSpokenText,
                  voice: activityVoice,
                  key: `materials-${activity.id}`,
                })
              }
              className="min-h-[48px] px-4 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-sm sm:text-base inline-flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
            >
              {audio.isSpeaking && audio.activeKey === `materials-${activity.id}` ? (
                <VolumeX className="w-5 h-5" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
              <span>
                {audio.isSpeaking && audio.activeKey === `materials-${activity.id}`
                  ? 'Detener voz'
                  : 'Escuchar materiales'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7 space-y-3">
              <p className="text-base font-bold text-[#263B52]">
                Ten listos estos materiales antes de empezar:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activity.materials.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] p-4 flex items-center gap-3.5"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-white border border-[#EADFD1] flex items-center justify-center shrink-0">
                      <MaterialIcon id={item.id} className="w-11 h-11" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-base text-[#563826] leading-tight">
                        {item.name}
                      </p>
                      {item.note && (
                        <p className="text-xs text-[#263B52]/75 mt-0.5">{item.note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5">
              <WorksheetPreview
                src={activity.worksheetPreview}
                pageNumber={activity.bookPage}
                title={activity.title}
                compact
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                audio.stop();
                setStage(0);
              }}
              className="min-h-[56px] px-5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] text-[#563826] font-display font-bold text-base flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audio.stop();
                setStage(2);
              }}
              className="min-h-[58px] px-7 rounded-2xl bg-[#79C9A4] hover:bg-[#64BA93] text-[#143D30] font-display font-bold text-lg flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Siguiente: Mira cómo se hace</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </section>
      )}

      {/* ==================== ETAPA 3: MIRA CÓMO SE HACE ==================== */}
      {stage === 2 && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
                Etapa 3 · Demostración interactiva
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#563826]">
                Mira cómo se hace
              </h2>
            </div>

            {vocabEntries.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {vocabEntries.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setActiveVocab(entry)}
                    className="min-h-[40px] px-3.5 rounded-xl bg-[#EEF7FD] border border-[#68B9E8]/50 text-xs font-bold text-[#263B52] cursor-pointer"
                  >
                    ¿Qué es “{entry.word.toLowerCase()}”?
                  </button>
                ))}
              </div>
            )}
          </div>

          <ActivityDemonstration activity={activity} reduceMotion={state.reduceMotion} />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                audio.stop();
                setStage(1);
              }}
              className="min-h-[56px] px-5 rounded-2xl bg-white border-2 border-[#EADFD1] text-[#563826] font-display font-bold text-base flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Anterior</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audio.stop();
                setStage(3);
              }}
              className="min-h-[58px] px-7 rounded-2xl bg-[#F58B78] hover:bg-[#E77865] text-white font-display font-bold text-lg flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <span>¡Ahora te toca a ti!</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </section>
      )}

      {/* ==================== ETAPA 4: AHORA TE TOCA A TI ==================== */}
      {stage === 3 && (
        <section className="kuko-card p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
              Etapa 4 · Trabajo en tu cuaderno impreso
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#563826]">
              {personalizeText('¡Ahora te toca a ti, {name}!', state.childName)}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-6 space-y-4">
              <div className="rounded-3xl bg-[#FFF9E6] border-2 border-[#FFD166]/70 p-5 space-y-3">
                <p className="font-display text-xl font-bold text-[#563826] leading-snug">
                  {nowYourTurnPrompt}
                </p>
                <p className="text-sm sm:text-base font-bold text-[#263B52]">
                  Puedes dejar la pantalla a un ladito mientras trabajas con calma en la <strong>página {activity.bookPage}</strong> de tu cuaderno.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  audio.play({
                    text: buildYourTurnScript({
                      nowYourTurnPrompt: activity.nowYourTurnPrompt,
                      bookPage: activity.bookPage,
                      isKuko,
                    }),
                    audioUrl: activity.audioFiles.explanation,
                    voice: activityVoice,
                    key: `turn-${activity.id}`,
                  })
                }
                className="min-h-[54px] px-5 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
              >
                {audio.isSpeaking && audio.activeKey === `turn-${activity.id}` ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
                <span>
                  {audio.isSpeaking && audio.activeKey === `turn-${activity.id}`
                    ? 'Detener voz'
                    : 'Escuchar indicación'}
                </span>
              </button>
            </div>

            <div className="md:col-span-6">
              <WorksheetPreview
                src={activity.worksheetPreview}
                pageNumber={activity.bookPage}
                title={activity.title}
                targetArea={activity.worksheetTargetArea}
                showHighlight
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                audio.stop();
                setStage(2);
              }}
              className="min-h-[56px] px-5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] text-[#563826] font-display font-bold text-base flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Ver ejemplo otra vez</span>
            </button>

            <button
              type="button"
              onClick={() => {
                audio.stop();
                setStage(4);
              }}
              className="min-h-[60px] px-7 rounded-2xl bg-[#79C9A4] hover:bg-[#64BA93] text-[#143D30] font-display font-bold text-xl flex items-center gap-2 shadow-md cursor-pointer"
            >
              <CheckCircle2 className="w-6 h-6" />
              <span>¡Ya terminé en mi cuaderno!</span>
            </button>
          </div>
        </section>
      )}

      {/* ==================== ETAPA 5: TERMINAMOS ==================== */}
      {stage === 4 && (
        <section className="kuko-card p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-4">
            <div className="relative inline-flex items-center justify-center">
              <div
                className={`w-40 h-40 rounded-[36px] border-2 border-[#FFD166] p-3 flex items-center justify-center ${
                  celebrated ? 'animate-pop' : ''
                }`}
                style={{ backgroundColor: '#FFF9E6' }}
              >
                <CharacterImage
                  characterId={character.id}
                  variant={character.hasExpressions ? 'expression' : 'front'}
                  expression="alegria"
                  className="w-full h-full object-contain"
                />
              </div>
              {(celebrated || isCompleted) && (
                <div className="absolute -top-3 -right-3 w-12 h-12 rounded-2xl bg-[#FFD166] border-2 border-white shadow-md flex items-center justify-center animate-star-burst">
                  <Star className="w-7 h-7 fill-white text-[#563826]" />
                </div>
              )}
            </div>

            <div className="max-w-lg mx-auto space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
                Etapa 5 · ¡Celebramos tu esfuerzo!
              </p>
              <h2 className="font-display text-3xl font-bold text-[#563826]">
                {celebrated || isCompleted
                  ? personalizeText('¡Excelente trabajo, {name}!', state.childName)
                  : '¿Terminaste tu aventura?'}
              </h2>
              <p className="text-base sm:text-lg font-bold text-[#263B52]">{closingMessage}</p>
            </div>

            <button
              type="button"
              onClick={handleCompleteClick}
              className="min-h-[62px] px-8 rounded-2xl bg-[#FFD166] hover:bg-[#F5C350] text-[#563826] font-display font-bold text-xl inline-flex items-center gap-2.5 shadow-md cursor-pointer transition-colors"
            >
              <Sparkles className="w-6 h-6" />
              <span>{celebrated || isCompleted ? '¡Celebrar de nuevo!' : '¡Ya terminé!'}</span>
            </button>
          </div>

          {/* Registro respetuoso para la familia */}
          <div className="rounded-3xl bg-[#FFF9EF] border-2 border-[#EADFD1] p-5 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#563826]">
                Registro familiar (sin calificaciones)
              </h3>
              <p className="text-xs sm:text-sm text-[#263B52]/75">
                Elige cómo vivieron esta actividad para actualizar el tablero general:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {STATUS_OPTIONS.map((opt) => {
                const selected = (record?.status ?? 'pendiente') === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onSaveProgress(activity.id, opt.value, noteDraft)}
                    className={`min-h-[54px] px-4 py-2.5 rounded-2xl border-2 text-left cursor-pointer transition-all ${
                      selected
                        ? 'bg-[#563826] border-[#563826] text-[#FFF9EF]'
                        : 'bg-white border-[#EADFD1] text-[#563826] hover:border-[#68B9E8]'
                    }`}
                  >
                    <span className="font-display font-bold text-sm block">{opt.label}</span>
                    <span
                      className={`text-[11px] ${
                        selected ? 'text-[#FFF9EF]/80' : 'text-[#263B52]/65'
                      }`}
                    >
                      {opt.hint}
                    </span>
                  </button>
                );
              })}
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-bold text-[#563826]">
                Nota breve de lo que contó o descubrió{state.childName && ' ' + state.childName} (opcional)
              </span>
              <input
                type="text"
                value={noteDraft}
                onChange={(e) => {
                  setNoteDraft(e.target.value);
                  onSaveProgress(
                    activity.id,
                    record?.status ?? 'con-ayuda',
                    e.target.value
                  );
                }}
                placeholder="Ej. Dijo que su capa voladora es azul porque le gusta el cielo."
                className="w-full min-h-[48px] px-4 rounded-2xl bg-white border border-[#EADFD1] focus:border-[#68B9E8] focus:outline-none text-sm text-[#263B52]"
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'week', week: activity.week })}
              className="min-h-[54px] px-5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] text-[#563826] font-display font-bold text-base cursor-pointer"
            >
              Volver a semana {activity.week}
            </button>

            {nextAct ? (
              <button
                type="button"
                onClick={() => onNavigate({ view: 'activity', activityId: nextAct.id })}
                className="min-h-[56px] px-6 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-base flex items-center gap-2 cursor-pointer"
              >
                <span>Siguiente: {nextAct.title}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate({ view: 'progress' })}
                className="min-h-[56px] px-6 rounded-2xl bg-[#F58B78] text-white font-display font-bold text-base flex items-center gap-2 cursor-pointer"
              >
                <span>¡Ir a mi diploma!</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </section>
      )}

      {/* Guía plegable para acompañantes adultos */}
      <ParentGuidePanel activity={activity} />

      {/* Navegación rápida entre actividades */}
      <nav
        aria-label="Cambiar de actividad"
        className="flex flex-wrap items-center justify-between gap-3 pt-1"
      >
        {prevAct ? (
          <button
            type="button"
            onClick={() => onNavigate({ view: 'activity', activityId: prevAct.id })}
            className="text-sm font-bold text-[#563826]/80 hover:text-[#563826] flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Anterior: {prevAct.title}</span>
          </button>
        ) : (
          <span />
        )}

        {nextAct && (
          <button
            type="button"
            onClick={() => onNavigate({ view: 'activity', activityId: nextAct.id })}
            className="text-sm font-bold text-[#563826]/80 hover:text-[#563826] flex items-center gap-1.5 cursor-pointer"
          >
            <span>Siguiente: {nextAct.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </nav>

      {/* Diccionario visual reutilizable bajo demanda */}
      <VocabularyDrawer entry={activeVocab} onClose={() => setActiveVocab(null)} />
    </main>
  );
}
