import { Home, Map, Palette, Award, Users, Music, VolumeX } from 'lucide-react';
import { AppRoute } from '../types/kuko';
import { CharacterImage } from './CharacterImage';

interface TopNavProps {
  route: AppRoute;
  childName: string;
  musicEnabled: boolean;
  musicThemeLabel: string;
  onToggleMusic: () => void;
  onNavigate: (route: AppRoute) => void;
}

export function TopNav({
  route,
  childName,
  musicEnabled,
  musicThemeLabel,
  onToggleMusic,
  onNavigate,
}: TopNavProps) {
  const isActive = (view: AppRoute['view']) => {
    if (view === 'map' && (route.view === 'map' || route.view === 'week' || route.view === 'activity')) {
      return true;
    }
    return route.view === view;
  };

  return (
    <>
      {/* Encabezado de escritorio y móvil compacto */}
      <header className="no-print sticky top-0 z-30 bg-[#FFF9EF]/95 backdrop-blur-sm border-b border-[#EADFD1]">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Zona 1: Marca */}
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' })}
            className="flex items-center gap-2.5 text-left cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-2xl bg-[#FAF1E4] border border-[#EADFD1] flex items-center justify-center overflow-hidden">
              <CharacterImage characterId="kuko" className="w-9 h-9 object-contain" loading="eager" />
            </div>
            <div className="leading-tight">
              <span className="font-display font-bold text-base sm:text-lg text-[#563826] block whitespace-nowrap">
                Cuaderno de Kuko
              </span>
              <span className="text-[11px] font-bold text-[#563826]/70 hidden sm:block whitespace-nowrap">
                2.º de Preescolar{childName && ' · ' + childName}
              </span>
            </div>
          </button>

          {/* Zona 2: Enlaces principales (escritorio) */}
          <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-1">
            {[
              { label: 'Inicio', view: 'home' as const },
              { label: 'Aventuras', view: 'map' as const },
              { label: 'Personajes', view: 'characters' as const },
              { label: 'Colorear', view: 'coloring' as const },
              { label: 'Familia', view: 'family' as const },
            ].map((item) => {
              const active = isActive(item.view);
              return (
                <button
                  key={item.view}
                  type="button"
                  onClick={() => onNavigate({ view: item.view })}
                  className={`px-3.5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#563826] text-[#FFF9EF]'
                      : 'text-[#563826] hover:bg-[#FFF1D6]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zona 3: Música ambiental y acción principal */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={musicEnabled}
              aria-label={
                musicEnabled
                  ? `Silenciar música de fondo (${musicThemeLabel})`
                  : 'Activar música de fondo suave'
              }
              title={
                musicEnabled
                  ? `Música activa: ${musicThemeLabel} (toca para silenciar)`
                  : 'Activar música de fondo suave'
              }
              className={`min-h-[42px] px-3 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap cursor-pointer transition-colors ${
                musicEnabled
                  ? 'bg-[#EEF9F4] border border-[#79C9A4] text-[#1D7056] hover:bg-[#DCF2E7]'
                  : 'bg-white border border-[#EADFD1] text-[#563826]/70 hover:bg-[#FFF1D6]'
              }`}
            >
              {musicEnabled ? (
                <Music className="w-4 h-4 shrink-0" />
              ) : (
                <VolumeX className="w-4 h-4 shrink-0" />
              )}
              <span className="hidden lg:inline">{musicEnabled ? 'Música' : 'Sin música'}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ view: 'progress' })}
              aria-label="Mis logros"
              className={`min-h-[42px] px-3.5 sm:px-4 rounded-xl font-display font-bold text-sm flex items-center gap-2 whitespace-nowrap cursor-pointer transition-colors shrink-0 ${
                isActive('progress')
                  ? 'bg-[#F58B78] text-white'
                  : 'bg-[#FFD166] hover:bg-[#F7C54F] text-[#563826]'
              }`}
            >
              <Award className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Mis logros</span>
            </button>
          </div>
        </div>
      </header>

      {/* Barra inferior táctil en móvil (compacta <= 68px) */}
      <nav
        aria-label="Navegación móvil"
        className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FFF9EF]/98 border-t border-[#EADFD1] px-2 py-1.5"
      >
        <div className="grid grid-cols-5 gap-1 max-w-md mx-auto">
          {[
            { label: 'Inicio', view: 'home' as const, Icon: Home },
            { label: 'Aventuras', view: 'map' as const, Icon: Map },
            { label: 'Colorear', view: 'coloring' as const, Icon: Palette },
            { label: 'Logros', view: 'progress' as const, Icon: Award },
            { label: 'Familia', view: 'family' as const, Icon: Users },
          ].map(({ label, view, Icon }) => {
            const active = isActive(view);
            return (
              <button
                key={view}
                type="button"
                onClick={() => onNavigate({ view })}
                className={`min-h-[52px] rounded-2xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#563826] text-[#FFF9EF]'
                    : 'text-[#563826]/80 hover:bg-[#FFF1D6]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
