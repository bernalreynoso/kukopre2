import { useState } from 'react';
import { X, Palette, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { AppRoute, CharacterInfo } from '../types/kuko';
import { CHARACTERS, WEEKLY_CHARACTERS } from '../characters/charactersData';
import { CharacterImage } from '../components/CharacterImage';
import { useAudio } from '../hooks/useAudio';
import {
  LEONCITO_GAME_AUDIO_URL,
} from '../services/audioService';
import { buildCharacterCardScript } from '../services/narrationScript';

interface CharactersPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function CharactersPage({ onNavigate }: CharactersPageProps) {
  const [filter, setFilter] = useState<'cuaderno' | 'todos'>('cuaderno');
  const [selected, setSelected] = useState<CharacterInfo | null>(null);
  const audio = useAudio();

  const list = filter === 'cuaderno' ? WEEKLY_CHARACTERS : CHARACTERS;

  return (
    <main className="max-w-5xl mx-auto px-4 pt-6 pb-24 md:pb-14 space-y-6">
      <header className="rounded-3xl bg-white border-2 border-[#EADFD1] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
            Universo “Las Aventuras de Kuko” · Personajes oficiales
          </p>
          <h1 className="font-display text-3xl font-bold text-[#563826]">
            Mis personajes
          </h1>
          <p className="text-sm sm:text-base text-[#263B52]/80">
            Cada personaje está inspirado en los peluches reales de Naty y conserva sus colores y detalles originales.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setFilter('cuaderno')}
            className={`min-h-[46px] px-4 rounded-2xl font-display font-bold text-sm cursor-pointer transition-colors whitespace-nowrap ${
              filter === 'cuaderno'
                ? 'bg-[#563826] text-[#FFF9EF]'
                : 'bg-[#FFF9EF] border border-[#EADFD1] text-[#563826]'
            }`}
          >
            12 del cuaderno
          </button>
          <button
            type="button"
            onClick={() => setFilter('todos')}
            className={`min-h-[46px] px-4 rounded-2xl font-display font-bold text-sm cursor-pointer transition-colors whitespace-nowrap ${
              filter === 'todos'
                ? 'bg-[#563826] text-[#FFF9EF]'
                : 'bg-[#FFF9EF] border border-[#EADFD1] text-[#563826]'
            }`}
          >
            Los 30 amigos
          </button>
        </div>
      </header>

      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {list.map((char) => (
          <button
            key={char.id}
            type="button"
            onClick={() => setSelected(char)}
            className="rounded-3xl border-2 border-[#EADFD1] p-4 text-center flex flex-col items-center gap-3 hover:-translate-y-1 hover:shadow-md transition-all cursor-pointer"
            style={{ backgroundColor: char.bgTint }}
          >
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-white/90 border border-[#EADFD1] p-2 flex items-center justify-center">
              <CharacterImage characterId={char.id} className="w-full h-full object-contain" />
            </div>
            <div className="space-y-0.5">
              <h2 className="font-display text-lg font-bold text-[#563826]">{char.name}</h2>
              <p className="text-xs font-bold text-[#1D7056]">{char.subject}</p>
            </div>
          </button>
        ))}
      </section>

      {/* Modal con ficha oficial y hoja de referencia original */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#263B52]/65 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => {
            audio.stop();
            setSelected(null);
          }}
        >
          <div
            className="max-w-2xl w-full max-h-[92vh] overflow-auto rounded-3xl bg-[#FFF9EF] border-2 border-[#EADFD1] shadow-2xl p-5 sm:p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
                  {selected.group} · Estatura {selected.height}
                </p>
                <h2 className="font-display text-3xl font-bold text-[#563826]">{selected.name}</h2>
                <p className="text-sm font-bold text-[#563826]/75">{selected.subject}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  audio.stop();
                  setSelected(null);
                }}
                aria-label="Cerrar ficha"
                className="w-11 h-11 rounded-2xl bg-white border border-[#EADFD1] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-3xl bg-white border border-[#EADFD1] p-3">
              <CharacterImage
                characterId={selected.id}
                variant="sheet"
                className="w-full h-auto rounded-2xl object-contain"
              />
            </div>

            <div className="space-y-3">
              <p className="font-display text-lg font-bold text-[#563826]">“{selected.phrase}”</p>
              <p className="text-sm text-[#263B52] leading-relaxed">{selected.trait}</p>

              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-bold text-[#563826]/75">Colores originales:</span>
                {selected.colors.map((hex) => (
                  <span
                    key={hex}
                    className="w-7 h-7 rounded-full border-2 border-white shadow-sm"
                    style={{ backgroundColor: hex }}
                    title={hex}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#EADFD1]">
              <button
                type="button"
                onClick={() =>
                  audio.play({
                    text: buildCharacterCardScript({
                      charName: selected.name,
                      phrase: selected.phrase,
                      trait: selected.trait,
                      isKuko: selected.id === 'kuko',
                    }),
                    audioUrl: selected.id === 'leoncito' ? LEONCITO_GAME_AUDIO_URL : undefined,
                    voice: selected.id === 'kuko' ? 'kuko' : 'narrator',
                    key: `char-${selected.id}`,
                  })
                }
                className="min-h-[52px] px-5 rounded-2xl bg-[#68B9E8] text-white font-display font-bold text-base flex items-center gap-2 cursor-pointer"
              >
                {audio.isSpeaking && audio.activeKey === `char-${selected.id}` ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
                <span>
                  {audio.isSpeaking && audio.activeKey === `char-${selected.id}`
                    ? 'Detener voz'
                    : selected.id === 'leoncito'
                      ? 'Jugar a escuchar y hacer'
                      : selected.id === 'kuko'
                        ? 'Escuchar a Kuko'
                        : `Conocer a ${selected.name}`}
                </span>
              </button>

              {selected.weekNumber && (
                <button
                  type="button"
                  onClick={() => {
                    audio.stop();
                    setSelected(null);
                    onNavigate({ view: 'week', week: selected.weekNumber! });
                  }}
                  className="min-h-[52px] px-5 rounded-2xl bg-[#79C9A4] text-[#143D30] font-display font-bold text-base flex items-center gap-2 cursor-pointer"
                >
                  <span>Ir a Semana {selected.weekNumber}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {selected.hasLineArt && (
                <button
                  type="button"
                  onClick={() => {
                    audio.stop();
                    setSelected(null);
                    onNavigate({ view: 'coloring', characterId: selected.id });
                  }}
                  className="min-h-[52px] px-5 rounded-2xl bg-[#FFD166] text-[#563826] font-display font-bold text-base flex items-center gap-2 cursor-pointer"
                >
                  <Palette className="w-4 h-4" />
                  <span>Colorear</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
