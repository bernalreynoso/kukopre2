import { ReactNode, useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Activity } from '../../types/kuko';
import { useAudio } from '../../hooks/useAudio';
import { buildDemoStepScript } from '../../services/narrationScript';

interface DemoShellProps {
  activity: Activity;
  reduceMotion: boolean;
  children: (ctx: {
    stepIndex: number;
    totalSteps: number;
    isPlaying: boolean;
    goToStep: (idx: number) => void;
    pause: () => void;
  }) => ReactNode;
}

export function DemoShell({ activity, reduceMotion, children }: DemoShellProps) {
  const steps = activity.demonstrationSteps;
  const totalSteps = Math.max(1, steps.length);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audio = useAudio();

  // Reiniciar al cambiar de actividad
  useEffect(() => {
    setStepIndex(0);
    setIsPlaying(false);
  }, [activity.id]);

  // Avance automático cuando el usuario presiona "Reproducir"
  useEffect(() => {
    if (!isPlaying) return;
    const delayMs = reduceMotion ? 4800 : 3800;
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => {
        if (prev + 1 >= totalSteps) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex, totalSteps, reduceMotion]);

  const currentStep = steps[stepIndex] ?? steps[0];
  const stepAudioKey = `demo-${activity.id}-step-${stepIndex}`;
  const isSpeakingStep = audio.isSpeaking && audio.activeKey === stepAudioKey;

  const handlePlayToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (stepIndex >= totalSteps - 1) {
      setStepIndex(0);
    }
    setIsPlaying(true);
  };

  const handleRepeat = () => {
    audio.stop();
    setStepIndex(0);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    audio.stop();
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    audio.stop();
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1));
  };

  const handleSpeakStep = () => {
    if (!currentStep) return;
    const isKuko = activity.characterId === 'kuko';
    audio.play({
      text: buildDemoStepScript({
        stepIndex,
        totalSteps,
        title: currentStep.title,
        spokenText: currentStep.spokenText,
        isKuko,
      }),
      fallbackText: currentStep.spokenText,
      audioUrl: stepIndex === 0 ? activity.audioFiles.demonstration : undefined,
      voice: isKuko ? 'kuko' : 'narrator',
      key: stepAudioKey,
    });
  };

  return (
    <div className="rounded-3xl bg-white border-2 border-[#EADFD1] shadow-sm overflow-hidden">
      {/* Encabezado del paso */}
      <div className="px-4 sm:px-6 pt-4 pb-3 bg-[#FFF9EF] border-b border-[#EADFD1] flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
            Paso {stepIndex + 1} de {totalSteps}
          </p>
          <h4 className="font-display text-lg sm:text-xl font-bold text-[#563826]">
            {currentStep?.title}
          </h4>
        </div>

        <button
          type="button"
          onClick={handleSpeakStep}
          className="min-h-[46px] px-4 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-sm sm:text-base flex items-center gap-2 cursor-pointer transition-colors whitespace-nowrap"
        >
          {isSpeakingStep ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          <span>{isSpeakingStep ? 'Detener' : 'Escuchar paso'}</span>
        </button>
      </div>

      {/* Escenario visual interactivo */}
      <div className="p-4 sm:p-6 bg-gradient-to-b from-[#FFFDF9] to-[#FFF9EF]">
        {children({
          stepIndex,
          totalSteps,
          isPlaying,
          goToStep: (idx: number) => {
            setIsPlaying(false);
            setStepIndex(Math.max(0, Math.min(totalSteps - 1, idx)));
          },
          pause: () => setIsPlaying(false),
        })}

        {/* Descripción breve del paso */}
        {currentStep && (
          <div className="mt-4 rounded-2xl bg-white border border-[#EADFD1] px-4 py-3 text-center">
            <p className="text-base sm:text-lg font-bold text-[#263B52] leading-snug">
              {currentStep.caption}
            </p>
          </div>
        )}
      </div>

      {/* Barra de progreso visual de pasos */}
      <div className="px-4 sm:px-6 pt-2 flex items-center gap-2">
        {steps.map((s, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIndex(idx);
            }}
            aria-label={`Ir al paso ${idx + 1}: ${s.title}`}
            className={`h-3 flex-1 rounded-full transition-colors cursor-pointer ${
              idx === stepIndex
                ? 'bg-[#F58B78]'
                : idx < stepIndex
                  ? 'bg-[#79C9A4]'
                  : 'bg-[#EADFD1]'
            }`}
          />
        ))}
      </div>

      {/* Controles grandes para reproducir, pausar, repetir, regresar y avanzar */}
      <div className="p-4 sm:px-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={handlePrev}
          disabled={stepIndex === 0}
          className="min-h-[56px] px-4 rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] hover:bg-[#FFF1D6] disabled:opacity-40 text-[#563826] font-display font-bold text-base flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-colors whitespace-nowrap"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Regresar</span>
        </button>

        <button
          type="button"
          onClick={handlePlayToggle}
          className="min-h-[56px] px-5 rounded-2xl bg-[#79C9A4] hover:bg-[#64BA93] text-[#143D30] font-display font-bold text-base flex items-center gap-2 shadow-sm cursor-pointer transition-colors whitespace-nowrap"
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          <span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
        </button>

        <button
          type="button"
          onClick={handleRepeat}
          className="min-h-[56px] px-4 rounded-2xl bg-[#FFD166] hover:bg-[#F5C350] text-[#563826] font-display font-bold text-base flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Repetir</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          disabled={stepIndex >= totalSteps - 1}
          className="min-h-[56px] px-4 rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] hover:bg-[#FFF1D6] disabled:opacity-40 text-[#563826] font-display font-bold text-base flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-colors whitespace-nowrap"
        >
          <span>Avanzar</span>
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
