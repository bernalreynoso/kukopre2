import { FormEvent, useState } from 'react';
import { Volume2, VolumeX, ArrowRight, Music } from 'lucide-react';
import { CharacterImage } from '../components/CharacterImage';
import { useAudio } from '../hooks/useAudio';
import { KUKO_VOICE_GREETING_URL } from '../services/audioService';
import { welcomeVoiceText } from '../services/narrationScript';

interface WelcomePageProps {
  initialName: string;
  musicEnabled: boolean;
  onToggleMusic: () => void;
  onStart: (name: string) => void;
}

export function WelcomePage({
  initialName,
  musicEnabled,
  onToggleMusic,
  onStart,
}: WelcomePageProps) {
  const [nameInput, setNameInput] = useState(initialName);
  const audio = useAudio();

  const isPlaying = audio.isSpeaking && audio.activeKey === 'welcome-kuko';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    audio.stop();
    onStart(nameInput.trim());
  };

  return (
    <div className="min-h-screen bg-[#FFF9EF] storybook-dots flex flex-col justify-center px-4 py-8 sm:py-12">
      <main className="max-w-3xl w-full mx-auto">
        <div className="kuko-card p-6 sm:p-10 relative overflow-hidden">
          <div className="flex justify-start mb-4">
            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={musicEnabled}
              className={`min-h-[38px] px-3.5 rounded-xl font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                musicEnabled
                  ? 'bg-[#EEF9F4] border border-[#79C9A4] text-[#1D7056]'
                  : 'bg-[#FFF9EF] border border-[#EADFD1] text-[#563826]/70'
              }`}
            >
              {musicEnabled ? <Music className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span>{musicEnabled ? 'Música suave activada' : 'Activar música suave'}</span>
            </button>
          </div>

          {/* Motivos suaves de cuento infantil */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 60"
            className="w-24 h-12 absolute top-4 right-5 opacity-45 pointer-events-none"
          >
            <path
              d="M20 46 C10 46 8 34 18 30 C19 18 34 14 44 20 C52 12 70 16 72 28 C82 30 82 46 68 46 Z"
              fill="#68B9E8"
            />
            <polygon
              points="98,10 101,18 110,19 103,24 105,33 98,28 91,33 93,24 86,19 95,18"
              fill="#FFD166"
            />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Ilustración protagonista original de Kuko */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-[36px] bg-[#FAF1E4] border-2 border-[#EADFD1] flex items-center justify-center p-4 shadow-inner">
                <CharacterImage
                  characterId="kuko"
                  className="w-full h-full object-contain animate-gentle-float"
                  loading="eager"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  audio.play({
                    text: welcomeVoiceText,
                    audioUrl: KUKO_VOICE_GREETING_URL,
                    voice: 'kuko',
                    key: 'welcome-kuko',
                  })
                }
                className="mt-4 min-h-[48px] px-5 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-base flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
              >
                {isPlaying ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                <span>{isPlaying ? 'Detener voz' : 'Escuchar a Kuko'}</span>
              </button>
            </div>

            {/* Mensaje y acceso sin fricción */}
            <div className="md:col-span-7 text-center md:text-left space-y-5">
              <div>
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1D7056]">
                  Las Aventuras de Kuko · 2.º de Preescolar
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#563826] leading-tight mt-1">
                  El Cuaderno de Actividades de Kuko
                </h1>
                <p className="font-display text-xl sm:text-2xl font-semibold text-[#F58B78] mt-1">
                  ¡Vamos a aprender jugando!
                </p>
              </div>

              <p className="text-base text-[#263B52] leading-relaxed">
                Tu compañero digital para hacer las <strong>12 semanas</strong> de tu cuaderno impreso en familia: escucha a Kuko y sus amigos, mira cómo se hace cada reto y diviértete creando sobre el papel.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="text-left">
                  <label
                    htmlFor="child-name-input"
                    className="block text-sm font-bold text-[#563826] mb-1.5"
                  >
                    ¿Cómo te llamas? (opcional)
                  </label>
                  <input
                    id="child-name-input"
                    type="text"
                    maxLength={28}
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Escribe tu nombre o apodo"
                    className="w-full min-h-[54px] px-4 rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] focus:border-[#68B9E8] focus:outline-none text-lg font-bold text-[#263B52] placeholder:text-[#263B52]/40"
                  />
                  <p className="text-xs text-[#263B52]/70 mt-1">
                    Puedes dejarlo en blanco. Tu nombre aparecerá en pantalla y solo se guardará en este dispositivo.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[60px] px-6 rounded-2xl bg-[#79C9A4] hover:bg-[#64BA93] text-[#143D30] font-display font-bold text-xl flex items-center justify-center gap-2.5 shadow-md cursor-pointer transition-colors"
                >
                  <span>¡Comenzar mi aventura!</span>
                  <ArrowRight className="w-6 h-6" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
