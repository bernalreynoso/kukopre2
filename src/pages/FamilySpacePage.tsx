import { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  BookOpen,
  RotateCcw,
  SlidersHorizontal,
  ShieldCheck,
} from 'lucide-react';
import { KukoAppState } from '../types/kuko';
import { WEEKS } from '../data/weeksData';
import { runQualityCheck } from '../utils/qualityCheck';

interface FamilySpacePageProps {
  state: KukoAppState;
  onUpdateName: (name: string) => void;
  onToggleReduceMotion: () => void;
  onToggleMusic: () => void;
  onResetAll: () => void;
}

const GUIDE_CARDS = [
  {
    title: 'Preparen una aventura breve',
    text: 'Busquen un momento tranquilo y tengan a mano lápiz y crayones. Calculen de 10 a 15 minutos por juego, con libertad de parar cuando quieran.',
  },
  {
    title: 'Miren, hagan y cuenten',
    text: 'Lean en voz alta las dos indicaciones del recuadro y hagan una pausa entre ellas para que pueda probar cada paso a su manera.',
  },
  {
    title: 'Acompañen sin resolver',
    text: 'Acepten gestos, palabras sueltas y garabatos. Modelen un movimiento y den tiempo para imitarlo.',
  },
  {
    title: 'Usen lo que tengan en casa',
    text: 'Los jueves revisen los materiales en el tablero semanal. Sustituyan objetos por dibujos o mímica. Elijan objetos grandes y seguros, siempre con un adulto presente.',
  },
  {
    title: 'Registren lo que observan',
    text: 'Al terminar, marquen la actividad del día. El viernes anoten una evidencia concreta y pasen el resultado a la página 4. Eviten comparar o dar calificaciones.',
  },
  {
    title: 'Impriman por partes',
    text: 'Usen papel carta vertical a tamaño real o ajusten a A4. Todas las tareas funcionan en blanco y negro. Guarden las hojas para la exposición de la semana 12.',
  },
];

export function FamilySpacePage({
  state,
  onUpdateName,
  onToggleReduceMotion,
  onToggleMusic,
  onResetAll,
}: FamilySpacePageProps) {
  const [nameDraft, setNameDraft] = useState(state.childName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showReport, setShowReport] = useState(false);

  const report = runQualityCheck();

  const handleSaveName = () => {
    onUpdateName(nameDraft.trim());
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 pt-6 pb-24 md:pb-14 space-y-7">
      <header className="rounded-3xl bg-white border-2 border-[#EADFD1] p-5 sm:p-6 space-y-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
          Guía familiar · Basada en la página 2 del cuaderno
        </p>
        <h1 className="font-display text-3xl font-bold text-[#563826]">
          Espacio para la familia
        </h1>
        <p className="text-sm sm:text-base text-[#263B52]/80">
          Todo lo necesario para acompañar el cuaderno impreso de 2.º de preescolar con calma, juego y cero presión.
        </p>
      </header>

      {/* Cómo usar el cuaderno (página 2 oficial) */}
      <section className="space-y-3">
        <h2 className="font-display text-2xl font-bold text-[#563826] flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-[#1D7056]" />
          <span>Cómo usar el cuaderno</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GUIDE_CARDS.map((card) => (
            <article
              key={card.title}
              className="rounded-3xl bg-white border-2 border-[#EADFD1] p-5 space-y-2"
            >
              <h3 className="font-display text-lg font-bold text-[#1D7056]">{card.title}</h3>
              <p className="text-sm text-[#263B52] leading-relaxed">{card.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Lista de materiales de los jueves para las 12 semanas */}
      <section className="rounded-3xl bg-white border-2 border-[#EADFD1] p-5 sm:p-6 space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#563826]">
            Materiales de casa por semana (Jueves de Explorar)
          </h2>
          <p className="text-sm text-[#263B52]/75">
            Todos los demás días solo necesitan el cuaderno impreso, crayones y lápiz.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {WEEKS.map((w) => (
            <div
              key={w.week}
              className="rounded-2xl bg-[#FFF9EF] border border-[#EADFD1] p-3.5"
            >
              <p className="text-xs font-bold text-[#1D7056]">
                Semana {String(w.week).padStart(2, '0')} · {w.title}
              </p>
              <p className="font-display font-bold text-base text-[#563826] mt-0.5">
                {w.thursdayMaterialsLabel}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Ajustes de accesibilidad y personalización */}
      <section className="rounded-3xl bg-white border-2 border-[#EADFD1] p-5 sm:p-6 space-y-5">
        <h2 className="font-display text-2xl font-bold text-[#563826] flex items-center gap-2">
          <SlidersHorizontal className="w-6 h-6 text-[#68B9E8]" />
          <span>Ajustes del dispositivo</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="family-child-name" className="block text-sm font-bold text-[#563826]">
              Nombre o apodo (opcional)
            </label>
            <div className="flex gap-2">
              <input
                id="family-child-name"
                type="text"
                maxLength={28}
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                className="flex-1 min-h-[50px] px-4 rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] focus:border-[#68B9E8] focus:outline-none font-bold text-[#263B52]"
              />
              <button
                type="button"
                onClick={handleSaveName}
                className="min-h-[50px] px-5 rounded-2xl bg-[#79C9A4] hover:bg-[#64BA93] text-[#143D30] font-display font-bold cursor-pointer whitespace-nowrap"
              >
                Guardar
              </button>
            </div>
            {savedNotice && (
              <p className="text-xs font-bold text-[#1D7056]">¡Nombre actualizado con éxito!</p>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4 rounded-2xl bg-[#FFF9EF] border border-[#EADFD1] p-4">
              <div>
                <p className="font-display font-bold text-base text-[#563826]">
                  Música de fondo suave
                </p>
                <p className="text-xs text-[#263B52]/75">
                  Melodía tranquila acorde a cada semana; baja de volumen sola cuando Kuko o Natalia hablan.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={state.musicEnabled}
                onClick={onToggleMusic}
                className={`min-w-[68px] h-10 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                  state.musicEnabled ? 'bg-[#1D7056]' : 'bg-[#D8C7B2]'
                }`}
              >
                <span
                  className={`block w-8 h-8 rounded-full bg-white shadow-sm transition-transform ${
                    state.musicEnabled ? 'translate-x-7' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-2xl bg-[#FFF9EF] border border-[#EADFD1] p-4">
              <div>
                <p className="font-display font-bold text-base text-[#563826]">
                  Reducir animaciones
                </p>
                <p className="text-xs text-[#263B52]/75">
                  Hace los pasos más quietos y pausados si se distrae con el movimiento.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={state.reduceMotion}
                onClick={onToggleReduceMotion}
                className={`min-w-[68px] h-10 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                  state.reduceMotion ? 'bg-[#1D7056]' : 'bg-[#D8C7B2]'
                }`}
              >
                <span
                  className={`block w-8 h-8 rounded-full bg-white shadow-sm transition-transform ${
                    state.reduceMotion ? 'translate-x-7' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Reinicio seguro sin window.confirm */}
        <div className="pt-4 border-t border-[#EADFD1] flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-display font-bold text-base text-[#563826]">
              Reiniciar progreso en este navegador
            </p>
            <p className="text-xs text-[#263B52]/75">
              Útil si otro hermanito quiere empezar el cuaderno desde cero.
            </p>
          </div>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[48px] px-4 rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] hover:border-[#F58B78] text-sm font-bold text-[#563826] flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reiniciar progreso</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="min-h-[48px] px-4 rounded-2xl bg-[#F58B78] text-white font-display font-bold text-sm cursor-pointer"
              >
                Sí, empezar desde cero
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[48px] px-4 rounded-2xl bg-white border border-[#EADFD1] text-sm font-bold text-[#563826] cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Revisión automática de integridad del programa */}
      <section className="rounded-3xl bg-white border-2 border-[#EADFD1] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-6 h-6 text-[#1D7056]" />
            <div>
              <h2 className="font-display text-xl font-bold text-[#563826]">
                Verificación de contenido del cuaderno
              </h2>
              <p className="text-xs text-[#263B52]/75">
                {report.passed
                  ? `Todo completo: ${report.stats.weeks} semanas, ${report.stats.activities} actividades y ${report.stats.coloringSheets} láminas verificadas.`
                  : `${report.issues.length} detalle(s) detectados.`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowReport((prev) => !prev)}
            className="min-h-[44px] px-4 rounded-xl bg-[#FFF9EF] border border-[#EADFD1] text-sm font-bold text-[#563826] cursor-pointer"
          >
            {showReport ? 'Ocultar detalle' : 'Ver detalle'}
          </button>
        </div>

        {showReport && (
          <div className="rounded-2xl bg-[#FFF9EF] border border-[#EADFD1] p-4 space-y-2 text-sm">
            {report.checks.map((chk) => (
              <div key={chk.label} className="flex items-center gap-2">
                {chk.ok ? (
                  <CheckCircle2 className="w-4 h-4 text-[#1D7056] shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-[#C2543E] shrink-0" />
                )}
                <span className="font-bold text-[#263B52]">{chk.label}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
