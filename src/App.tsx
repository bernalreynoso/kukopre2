import { useEffect, useState } from 'react';
import { AppRoute, KukoAppState, ProgressStatus } from './types/kuko';
import {
  DEFAULT_APP_STATE,
  loadAppState,
  saveAppState,
} from './services/storageService';
import { audioService } from './services/audioService';
import {
  backgroundMusicService,
  getMusicThemeForRoute,
  getMusicThemeLabel,
} from './services/backgroundMusicService';
import { ACTIVITIES, getActivityById } from './data/activitiesData';
import { TopNav } from './components/TopNav';
import { VoiceWarning } from './components/VoiceWarning';
import { WelcomePage } from './pages/WelcomePage';
import { HomePage } from './pages/HomePage';
import { WeeksMapPage } from './pages/WeeksMapPage';
import { WeekDetailPage } from './pages/WeekDetailPage';
import { ActivityPage } from './pages/ActivityPage';
import { ColoringAlbumPage } from './pages/ColoringAlbumPage';
import { CharactersPage } from './pages/CharactersPage';
import { ProgressAndDiplomaPage } from './pages/ProgressAndDiplomaPage';
import { FamilySpacePage } from './pages/FamilySpacePage';

export default function App() {
  const [state, setState] = useState<KukoAppState>(() => loadAppState());
  const [route, setRoute] = useState<AppRoute>(() => {
    const initial = loadAppState();
    return initial.hasCompletedWelcome ? { view: 'home' } : { view: 'welcome' };
  });

  // Persistir cambios localmente
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Aplicar preferencia de reducir animaciones al nodo raíz
  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', state.reduceMotion);
  }, [state.reduceMotion]);

  // Sincronizar música de fondo temática y preferencia de sonido
  const activeMusicTheme = getMusicThemeForRoute(
    route,
    (id) => getActivityById(id)?.week
  );
  const activeMusicLabel = getMusicThemeLabel(activeMusicTheme);

  useEffect(() => {
    backgroundMusicService.setTheme(activeMusicTheme);
  }, [activeMusicTheme]);

  useEffect(() => {
    backgroundMusicService.setEnabled(state.musicEnabled);
  }, [state.musicEnabled]);

  useEffect(() => {
    if (!state.musicEnabled) return;
    const handleUnlock = () => {
      backgroundMusicService.unlockFromGesture();
    };
    window.addEventListener('pointerdown', handleUnlock, { passive: true });
    window.addEventListener('keydown', handleUnlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleUnlock);
      window.removeEventListener('keydown', handleUnlock);
    };
  }, [state.musicEnabled]);

  const navigate = (nextRoute: AppRoute) => {
    audioService.stop();
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: state.reduceMotion ? 'auto' : 'smooth' });
  };

  const handleCompleteWelcome = (name: string) => {
    setState((prev) => ({
      ...prev,
      childName: name.trim(),
      hasCompletedWelcome: true,
    }));
    navigate({ view: 'home' });
  };

  const handleSaveProgress = (
    activityId: string,
    status: ProgressStatus,
    note?: string
  ) => {
    setState((prev) => ({
      ...prev,
      progress: {
        ...prev.progress,
        [activityId]: {
          status,
          updatedAt: new Date().toISOString(),
          note: note !== undefined ? note : prev.progress[activityId]?.note,
        },
      },
    }));
  };

  const handleUpdateWeekNote = (
    week: number,
    field: 'highlight' | 'revisit',
    value: string
  ) => {
    setState((prev) => ({
      ...prev,
      weekNotes: {
        ...prev.weekNotes,
        [week]: {
          ...(prev.weekNotes[week] ?? {}),
          [field]: value,
        },
      },
    }));
  };

  const handleUpdateInitiative = (value: string) => {
    setState((prev) => ({ ...prev, initiativeNote: value }));
  };

  const handleUpdateClosingNote = (
    field: keyof KukoAppState['closingNotes'],
    value: string
  ) => {
    setState((prev) => ({
      ...prev,
      closingNotes: {
        ...prev.closingNotes,
        [field]: value,
      },
    }));
  };

  const handleUpdateName = (name: string) => {
    setState((prev) => ({ ...prev, childName: name.trim() }));
  };

  const handleToggleReduceMotion = () => {
    setState((prev) => ({ ...prev, reduceMotion: !prev.reduceMotion }));
  };

  const handleToggleMusic = () => {
    setState((prev) => {
      const next = !prev.musicEnabled;
      backgroundMusicService.setEnabled(next);
      return { ...prev, musicEnabled: next };
    });
  };

  const handleResetAll = () => {
    audioService.stop();
    setState(DEFAULT_APP_STATE);
    setRoute({ view: 'welcome' });
  };

  if (route.view === 'welcome') {
    return (
      <WelcomePage
        initialName={state.childName}
        musicEnabled={state.musicEnabled}
        onToggleMusic={handleToggleMusic}
        onStart={handleCompleteWelcome}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FFF9EF] text-[#263B52] storybook-dots">
      <TopNav
        route={route}
        childName={state.childName}
        musicEnabled={state.musicEnabled}
        musicThemeLabel={activeMusicLabel}
        onToggleMusic={handleToggleMusic}
        onNavigate={navigate}
      />

      {route.view === 'home' && <HomePage state={state} onNavigate={navigate} />}

      {route.view === 'map' && <WeeksMapPage state={state} onNavigate={navigate} />}

      {route.view === 'week' && (
        <WeekDetailPage
          weekNumber={route.week}
          state={state}
          onNavigate={navigate}
          onUpdateWeekNote={handleUpdateWeekNote}
        />
      )}

      {route.view === 'activity' && (
        <ActivityPage
          activity={getActivityById(route.activityId) ?? ACTIVITIES[0]}
          state={state}
          onNavigate={navigate}
          onSaveProgress={handleSaveProgress}
        />
      )}

      {route.view === 'coloring' && (
        <ColoringAlbumPage
          initialCharacterId={route.characterId}
          childName={state.childName}
          onNavigate={navigate}
        />
      )}

      {route.view === 'characters' && <CharactersPage onNavigate={navigate} />}

      {route.view === 'progress' && (
        <ProgressAndDiplomaPage
          state={state}
          onNavigate={navigate}
          onUpdateInitiative={handleUpdateInitiative}
          onUpdateClosingNote={handleUpdateClosingNote}
        />
      )}

      {route.view === 'family' && (
        <FamilySpacePage
          state={state}
          onUpdateName={handleUpdateName}
          onToggleReduceMotion={handleToggleReduceMotion}
          onToggleMusic={handleToggleMusic}
          onResetAll={handleResetAll}
        />
      )}
      <VoiceWarning />
    </div>
  );
}
