import { AudioFiles, DayOfWeek, WorksheetTargetArea } from '../types/kuko';

const DAY_SLUG: Record<DayOfWeek, string> = {
  Lunes: 'lunes',
  Martes: 'martes',
  Miércoles: 'miercoles',
  Jueves: 'jueves',
  Viernes: 'viernes',
};

export function makeAudioFiles(week: number, day: DayOfWeek): AudioFiles {
  const w = String(week).padStart(2, '0');
  const d = DAY_SLUG[day];
  const base = `/media/audio/semana-${w}/${d}`;
  return {
    welcome: `${base}/bienvenida.mp3`,
    explanation: `${base}/explicacion.mp3`,
    demonstration: `${base}/demostracion.mp3`,
    closing: `${base}/despedida.mp3`,
  };
}

export function makeWorksheetPreview(page: number): string {
  return `/worksheets/page-${String(page).padStart(2, '0')}.jpg`;
}

export const TARGET_AREAS = {
  lunesDrawing: (label = 'Dibuja en el cuadro de la derecha'): WorksheetTargetArea => ({
    label,
    top: 34.5,
    left: 31,
    width: 63,
    height: 43,
  }),
  martesFigures: (label = 'Trabaja en los cuadros de figuras'): WorksheetTargetArea => ({
    label,
    top: 32.5,
    left: 6,
    width: 88,
    height: 50,
  }),
  miercolesPaths: (label = 'Sigue los 3 caminitos hasta la estrella'): WorksheetTargetArea => ({
    label,
    top: 35,
    left: 9,
    width: 82,
    height: 48,
  }),
  juevesExplore: (label = 'Dibuja lo que observaste en este recuadro'): WorksheetTargetArea => ({
    label,
    top: 34.5,
    left: 6,
    width: 88,
    height: 43,
  }),
  viernesCreate: (label = 'Crea tu obra en este cuadro grande'): WorksheetTargetArea => ({
    label,
    top: 34.5,
    left: 6,
    width: 88,
    height: 43,
  }),
};
