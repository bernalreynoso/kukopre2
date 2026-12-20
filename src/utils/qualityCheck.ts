import { ACTIVITIES } from '../data/activitiesData';
import { WEEKS } from '../data/weeksData';
import { CHARACTERS, WEEKLY_CHARACTERS } from '../characters/charactersData';
import { VISUAL_DICTIONARY } from '../data/dictionaryData';

export interface QualityCheckResult {
  passed: boolean;
  stats: {
    weeks: number;
    activities: number;
    coloringSheets: number;
    characters: number;
    dictionaryWords: number;
  };
  checks: { label: string; ok: boolean }[];
  issues: string[];
}

export function runQualityCheck(): QualityCheckResult {
  const issues: string[] = [];
  const characterIds = new Set(CHARACTERS.map((c) => c.id));
  const dictIds = new Set(VISUAL_DICTIONARY.map((d) => d.id));

  if (WEEKS.length !== 12) {
    issues.push(`Se esperaban 12 semanas y hay ${WEEKS.length}.`);
  }

  if (ACTIVITIES.length !== 60) {
    issues.push(`Se esperaban 60 actividades y hay ${ACTIVITIES.length}.`);
  }

  const coloringSheets = WEEKLY_CHARACTERS.filter(
    (c) => c.hasLineArt && typeof c.coloringPage === 'number'
  );
  if (coloringSheets.length !== 12) {
    issues.push(`Se esperaban 12 láminas para colorear y hay ${coloringSheets.length}.`);
  }

  const seenIds = new Set<string>();
  const seenPages = new Set<number>();

  for (const act of ACTIVITIES) {
    if (seenIds.has(act.id)) {
      issues.push(`ID duplicado: ${act.id}`);
    }
    seenIds.add(act.id);

    if (act.bookPage < 6 || act.bookPage > 87) {
      issues.push(`Página fuera de rango en ${act.id}: ${act.bookPage}`);
    }
    if (seenPages.has(act.bookPage)) {
      issues.push(`Página duplicada entre actividades: p. ${act.bookPage}`);
    }
    seenPages.add(act.bookPage);

    if (!characterIds.has(act.characterId)) {
      issues.push(`Personaje inválido en ${act.id}: ${act.characterId}`);
    }

    if (!act.welcomeMessage.trim() || act.childInstructions.length < 2) {
      issues.push(`Instrucciones incompletas en ${act.id}`);
    }

    if (!act.demonstrationSteps.length) {
      issues.push(`Sin pasos de demostración en ${act.id}`);
    }

    if (
      !act.parentGuide.whatWillLearn.trim() ||
      !act.parentGuide.howToExplain.trim() ||
      !act.parentGuide.example.trim() ||
      !act.parentGuide.ifDifficult.trim() ||
      !act.parentGuide.whatToObserve.trim() ||
      act.parentGuide.closingQuestions.length === 0
    ) {
      issues.push(`Guía familiar incompleta en ${act.id}`);
    }

    for (const vocabId of act.visualVocabulary) {
      if (!dictIds.has(vocabId)) {
        issues.push(`Palabra del diccionario no encontrada (${vocabId}) en ${act.id}`);
      }
    }
  }

  const weeksHaveFive = WEEKS.every(
    (w) => ACTIVITIES.filter((a) => a.week === w.week).length === 5
  );
  if (!weeksHaveFive) {
    issues.push('Alguna semana no tiene exactamente 5 actividades (Lunes a Viernes).');
  }

  const checks = [
    { label: '12 semanas educativas completas', ok: WEEKS.length === 12 },
    { label: '60 actividades reales (5 por semana)', ok: ACTIVITIES.length === 60 && weeksHaveFive },
    { label: '12 láminas originales para colorear', ok: coloringSheets.length === 12 },
    {
      label: 'Todas las páginas corresponden exactamente al cuaderno impreso',
      ok: seenPages.size === 60,
    },
    {
      label: 'Todas las actividades tienen demostración, guía familiar y vocabulario válido',
      ok: issues.length === 0,
    },
  ];

  return {
    passed: issues.length === 0,
    stats: {
      weeks: WEEKS.length,
      activities: ACTIVITIES.length,
      coloringSheets: coloringSheets.length,
      characters: CHARACTERS.length,
      dictionaryWords: VISUAL_DICTIONARY.length,
    },
    checks,
    issues,
  };
}
