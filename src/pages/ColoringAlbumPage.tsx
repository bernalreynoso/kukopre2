import { useState } from 'react';
import { Printer, Maximize2, X, Eye, ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { AppRoute } from '../types/kuko';
import { WEEKLY_CHARACTERS, getCharacterById } from '../characters/charactersData';
import { CharacterImage } from '../components/CharacterImage';
import { useAudio } from '../hooks/useAudio';
import { KUKO_VOICE_HOLA_URL } from '../services/audioService';
import { buildColoringScript } from '../services/narrationScript';

interface ColoringAlbumPageProps {
  initialCharacterId?: string;
  childName: string;
  onNavigate: (route: AppRoute) => void;
}

export function ColoringAlbumPage({
  initialCharacterId,
  childName,
  onNavigate,
}: ColoringAlbumPageProps) {
  const [selectedId, setSelectedId] = useState<string>(
    initialCharacterId && WEEKLY_CHARACTERS.some((c) => c.id === initialCharacterId)
      ? initialCharacterId
      : WEEKLY_CHARACTERS[0].id
  );
  const [compareMode, setCompareMode] = useState<'both' | 'line' | 'color'>('both');
  const [zoomOpen, setZoomOpen] = useState(false);
  const audio = useAudio();

  const selected = getCharacterById(selectedId);
  const isKuko = selected.id === 'kuko';
  const coloringAudioKey = `coloring-${selected.id}`;
  const isPlayingColoring = audio.isSpeaking && audio.activeKey === coloringAudioKey;

  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="max-w-5xl mx-auto px-4 pt-6 pb-24 md:pb-14 space-y-6">
      <header className="no-print rounded-3xl bg-white border-2 border-[#EADFD1] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
            Mi álbum para colorear · 12 láminas originales
          </p>
          <h1 className="font-display text-3xl font-bold text-[#563826]">
            Mis dibujos para colorear
          </h1>
          <p className="text-sm sm:text-base text-[#263B52]/80">
            Elige a tu amigo favorito, mira sus colores originales o inventa los tuyos en tu cuaderno impreso.
          </p>
        </div>
      </header>

      {/* Visor principal de la lámina elegida */}
      <section className="no-print kuko-card p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
              Semana {selected.weekNumber} · Página {selected.coloringPage} del cuaderno
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#563826]">
              Colorea a {selected.name}
            </h2>
            <p className="text-sm font-bold text-[#263B52]/80 mt-0.5">
              “Puedes usar mis colores o inventar los tuyos.”
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'both', label: 'Comparar' },
                { id: 'line', label: 'Lámina B/N' },
                { id: 'color', label: 'A color' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCompareMode(tab.id)}
                className={`min-h-[44px] px-4 rounded-xl font-display font-bold text-sm cursor-pointer transition-colors ${
                  compareMode === tab.id
                    ? 'bg-[#563826] text-[#FFF9EF]'
                    : 'bg-[#FFF9EF] border border-[#EADFD1] text-[#563826]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          className={`grid gap-5 items-center ${
            compareMode === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 max-w-md mx-auto'
          }`}
        >
          {(compareMode === 'both' || compareMode === 'color') && (
            <div
              className="rounded-3xl border-2 border-[#EADFD1] p-6 flex flex-col items-center gap-3"
              style={{ backgroundColor: selected.bgTint }}
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#563826]/75">
                Colores originales de {selected.name}
              </span>
              <CharacterImage
                characterId={selected.id}
                variant="front"
                className="w-56 h-56 sm:w-64 sm:h-64 object-contain"
                loading="eager"
              />
              <div className="flex items-center gap-2">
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
          )}

          {(compareMode === 'both' || compareMode === 'line') && (
            <div className="rounded-3xl bg-white border-2 border-[#EADFD1] p-6 flex flex-col items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#563826]/75">
                Lámina para colorear · Página {selected.coloringPage}
              </span>
              <CharacterImage
                characterId={selected.id}
                variant="line"
                className="w-56 h-56 sm:w-64 sm:h-64 object-contain"
                loading="eager"
              />
              <span className="text-xs font-bold text-[#263B52]/70">
                Artista: {childName || '__________'}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#EADFD1]">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                audio.play({
                  text: buildColoringScript({
                    charName: selected.name,
                    coloringPage: selected.coloringPage ?? 11,
                    isKuko,
                  }),
                  introAudioUrl: isKuko ? KUKO_VOICE_HOLA_URL : undefined,
                  voice: isKuko ? 'kuko' : 'narrator',
                  key: coloringAudioKey,
                })
              }
              className="min-h-[54px] px-5 rounded-2xl bg-[#68B9E8] hover:bg-[#52A9DC] text-white font-display font-bold text-base flex items-center gap-2 shadow-sm cursor-pointer transition-colors"
            >
              {isPlayingColoring ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              <span>
                {isPlayingColoring
                  ? 'Detener voz'
                  : isKuko
                    ? 'Escuchar a Kuko'
                    : 'Escuchar indicación'}
              </span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="min-h-[54px] px-5 rounded-2xl bg-[#79C9A4] hover:bg-[#64BA93] text-[#143D30] font-display font-bold text-base flex items-center gap-2 shadow-sm cursor-pointer"
            >
              <Printer className="w-5 h-5" />
              <span>Imprimir esta lámina</span>
            </button>

            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              className="min-h-[54px] px-5 rounded-2xl bg-[#FFF9EF] border-2 border-[#EADFD1] hover:bg-[#FFF1D6] text-[#563826] font-display font-bold text-base flex items-center gap-2 cursor-pointer"
            >
              <Maximize2 className="w-5 h-5" />
              <span>Ver hoja completa</span>
            </button>
          </div>

          {selected.weekNumber && (
            <button
              type="button"
              onClick={() => onNavigate({ view: 'week', week: selected.weekNumber! })}
              className="min-h-[48px] px-4 rounded-2xl bg-white border border-[#EADFD1] hover:bg-[#FFF9EF] text-sm font-display font-bold text-[#563826] flex items-center gap-1.5 cursor-pointer"
            >
              <span>Ir a Semana {selected.weekNumber}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </section>

      {/* Galería de las 12 láminas */}
      <section className="no-print space-y-3">
        <h2 className="font-display text-2xl font-bold text-[#563826]">
          Elige una de las 12 láminas
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
          {WEEKLY_CHARACTERS.map((char) => {
            const active = char.id === selected.id;
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => {
                  audio.stop();
                  setSelectedId(char.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`rounded-3xl p-4 border-2 text-center flex flex-col items-center gap-2 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FFF4DF] border-[#563826] shadow-md'
                    : 'bg-white border-[#EADFD1] hover:border-[#68B9E8]'
                }`}
              >
                <div className="w-24 h-24 rounded-2xl bg-[#FFF9EF] p-1.5 flex items-center justify-center">
                  <CharacterImage
                    characterId={char.id}
                    variant="line"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-display font-bold text-base text-[#563826]">{char.name}</p>
                  <p className="text-xs font-bold text-[#263B52]/70">
                    Semana {char.weekNumber} · Pág. {char.coloringPage}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Hoja lista para imprimir (solo visible al imprimir) */}
      <section className="print-only p-8 bg-white text-[#263B52]">
        <div className="flex items-start justify-between border-b-2 border-[#1D7056] pb-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#1D7056]">
              SEMANA {String(selected.weekNumber ?? 1).padStart(2, '0')} / MI ÁLBUM PARA COLOREAR
            </p>
            <h1 className="font-display text-4xl font-bold text-[#263B52] mt-1">
              Colorea a {selected.name}
            </h1>
            <p className="text-sm mt-2">
              Puedes guiarte por el dibujo pequeño o inventar tus propios colores.
            </p>
          </div>
          <CharacterImage characterId={selected.id} variant="front" className="w-20 h-20 object-contain" />
        </div>

        <div className="flex items-center justify-center py-8">
          <CharacterImage characterId={selected.id} variant="line" className="w-[460px] h-[460px] object-contain" />
        </div>

        <div className="mt-10 pt-4 border-t border-[#CBD5E1] flex items-center justify-between text-sm font-bold">
          <span>Artista: {childName || '________________________'}</span>
          <span>Fecha: ________________</span>
        </div>
      </section>

      {/* Modal de vista completa */}
      {zoomOpen && (
        <div
          className="no-print fixed inset-0 z-50 bg-[#263B52]/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="max-w-xl w-full max-h-[92vh] overflow-auto rounded-3xl bg-[#FFF9EF] p-5 border-2 border-[#EADFD1] shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <p className="font-display text-xl font-bold text-[#563826] flex items-center gap-2">
                <Eye className="w-5 h-5 text-[#1D7056]" />
                <span>Hoja original · Página {selected.coloringPage}</span>
              </p>
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Cerrar"
                className="w-10 h-10 rounded-xl bg-white border border-[#EADFD1] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={`/worksheets/page-${String(selected.coloringPage).padStart(2, '0')}.jpg`}
              alt={`Lámina original de ${selected.name} página ${selected.coloringPage}`}
              className="w-full h-auto rounded-2xl border border-[#EADFD1] bg-white"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      )}
    </main>
  );
}
