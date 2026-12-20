import { Activity, KukoAppState, ProgressStatus } from '../types/kuko';

const STORAGE_KEY = 'kuko_cuaderno_preescolar2_v1';

export const DEFAULT_APP_STATE: KukoAppState = {
  childName: '',
  hasCompletedWelcome: false,
  reduceMotion: false,
  musicEnabled: true,
  progress: {},
  weekNotes: {},
  initiativeNote: '',
  closingNotes: {
    usedToBeHard: '',
    canTeachNow: '',
    missionToRepeat: '',
  },
};

export function loadAppState(): KukoAppState {
  if (typeof window === 'undefined') return DEFAULT_APP_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<KukoAppState> & { nameIsExplicit?: boolean };
    const name = parsed.childName?.trim() ?? '';
    return {
      ...DEFAULT_APP_STATE,
      ...parsed,
      // Las versiones anteriores guardaban este apodo si se omitía el nombre.
      childName: !parsed.nameIsExplicit && name === 'Peque' ? '' : name,
      musicEnabled: parsed.musicEnabled !== undefined ? Boolean(parsed.musicEnabled) : true,
      progress: parsed.progress ?? {},
      weekNotes: parsed.weekNotes ?? {},
      closingNotes: {
        ...DEFAULT_APP_STATE.closingNotes,
        ...(parsed.closingNotes ?? {}),
      },
    };
  } catch {
    return DEFAULT_APP_STATE;
  }
}

export function saveAppState(state: KukoAppState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, nameIsExplicit: true }));
  } catch {
    // Ignorar errores de cuota de almacenamiento
  }
}

export function isStatusCompleted(status?: ProgressStatus): boolean {
  return status === 'con-ayuda' || status === 'sin-ayuda';
}

export function getStatusLabel(status?: ProgressStatus): string {
  switch (status) {
    case 'en-proceso':
      return 'En proceso';
    case 'con-ayuda':
      return 'Realizada con ayuda';
    case 'sin-ayuda':
      return 'Realizada sin ayuda';
    case 'practicar':
      return 'Volver a practicar';
    default:
      return 'Pendiente';
  }
}

/** Letra equivalente en el tablero general impreso (página 4 del cuaderno) */
export function getStatusBoardLetter(status?: ProgressStatus): string {
  switch (status) {
    case 'con-ayuda':
      return 'A';
    case 'sin-ayuda':
      return 'S';
    case 'practicar':
      return 'R';
    default:
      return '—';
  }
}

export function getWeekState(
  weekNumber: number,
  activities: Activity[],
  progress: KukoAppState['progress']
): {
  completedCount: number;
  totalCount: number;
  status: 'Por descubrir' | 'En progreso' | 'Completada';
} {
  const weekActs = activities.filter((a) => a.week === weekNumber);
  const completedCount = weekActs.filter((a) =>
    isStatusCompleted(progress[a.id]?.status)
  ).length;
  const touchedCount = weekActs.filter(
    (a) => progress[a.id]?.status && progress[a.id].status !== 'pendiente'
  ).length;

  let status: 'Por descubrir' | 'En progreso' | 'Completada' = 'Por descubrir';
  if (completedCount === weekActs.length && weekActs.length > 0) {
    status = 'Completada';
  } else if (completedCount > 0 || touchedCount > 0) {
    status = 'En progreso';
  }

  return {
    completedCount,
    totalCount: weekActs.length,
    status,
  };
}

export function getProgramSummary(
  activities: Activity[],
  progress: KukoAppState['progress']
) {
  const total = activities.length;
  const completedActivities = activities.filter((a) =>
    isStatusCompleted(progress[a.id]?.status)
  );
  const completedCount = completedActivities.length;
  const percent = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  let completedWeeks = 0;
  for (let w = 1; w <= 12; w++) {
    const info = getWeekState(w, activities, progress);
    if (info.status === 'Completada') completedWeeks++;
  }

  const practiceAgain = activities.filter(
    (a) => progress[a.id]?.status === 'practicar'
  );

  const nextPending =
    activities.find((a) => !isStatusCompleted(progress[a.id]?.status)) ??
    activities[0];

  return {
    total,
    completedCount,
    percent,
    stars: completedCount,
    completedWeeks,
    practiceAgain,
    nextPending,
  };
}

export function personalizeText(text: string, childName: string): string {
  const name = childName.trim();
  if (name) return text.replace(/\{name\}/g, () => name);
  return text
    .replace(/^¡([^!]+), hola \{name\}!/i, '¡$1! ¡Hola!')
    .replace(/,? \{name\}/g, '');
}
