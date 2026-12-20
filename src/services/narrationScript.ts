/**
 * Guiones de narración con énfasis, calidez y pausas naturales
 * diseñados para niños y niñas de 2.º de preescolar en español de México.
 *
 * Los marcadores [pausa-corta], [pausa] y [pausa-larga] son convertidos en el servidor
 * en pausas reales (<break>) para ElevenLabs, y limpiados si se usa voz de respaldo.
 */

import { MaterialItem } from '../types/kuko';

export const welcomeVoiceText =
  'Hola, soy Kuko, y el día de hoy quiero jugar contigo con mi cuaderno de actividades.';

export const PAUSE_SHORT = ' [pausa-corta] ';
export const PAUSE = ' [pausa] ';
export const PAUSE_LONG = ' [pausa-larga] ';

/** Convierte marcadores de pausa en puntuación natural para el respaldo del navegador */
export function stripPauseMarkers(text: string): string {
  return text
    .replace(/\s*\[pausa-larga\]\s*/g, '... ')
    .replace(/\s*\[pausa\]\s*/g, ', ')
    .replace(/\s*\[pausa-corta\]\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Añade pausas suaves entre oraciones largas para evitar lectura acelerada */
function addSentenceBreaths(text: string): string {
  return text
    .trim()
    .replace(/([.!?])\s+(?=[¡¿A-ZÁÉÍÓÚÑ])/g, `$1${PAUSE_SHORT}`);
}

const KUKO = '[kuko]';
const NATALIA = '[natalia]';

// Las páginas 6 a 10 son las cinco actividades de Kuko en la primera semana.
const missionByPage: Record<number, string> = {
  6: '¿Puedes tocarte la nariz con un dedo?',
  7: '¿Me ayudas a elegir las figuras para mi colección?',
  8: '¿Ves la estrella? ¡Vamos a llegar hasta allá!',
  9: '¿Qué cara pones cuando algo te da mucha risa?',
  10: 'Si pudieras volar, ¿a dónde irías?',
};

const encouragement = [
  '¡Tú puedes!',
  '¡Vamos a intentarlo juntos!',
  '¡Ya quiero ver cómo te queda!',
  '¡Aquí estoy contigo!',
  '¡Confío en ti!',
];

export function buildHomeScript(params: {
  weekCharName: string;
  isKuko: boolean;
  activityTitle: string;
  bookPage: number;
}): string {
  const { weekCharName, isKuko, activityTitle, bookPage } = params;
  if (isKuko) {
    return [
      KUKO + '¡Qué alegría verte! ¿Qué nos toca hacer?',
      NATALIA + `Hoy tenemos una aventura muy divertida: ${activityTitle}.`,
      `La vas a encontrar en la página ${bookPage} de tu cuaderno.`,
      '¿Listo para jugar conmigo?',
    ].join(PAUSE);
  }

  return [
    `¡Hola!`,
    `Mira quién te está esperando hoy... ¡Es ${weekCharName}!`,
    `Te invita a jugar con la aventura: ${activityTitle}, en la página ${bookPage} de tu cuaderno.`,
    'Toca el botón naranja cuando estés listo para empezar.',
  ].join(PAUSE);
}

export function buildWeekIntroScript(params: {
  weekNumber: number;
  weekTitle: string;
  charName: string;
  isKuko: boolean;
  weeklyIntro: string;
}): string {
  const { weekNumber, weekTitle, charName, isKuko, weeklyIntro } = params;
  if (isKuko) {
    return [
      KUKO + '¡Quiero conocerte mejor!',
      NATALIA + `¡Bienvenidos a la semana ${weekNumber}... ${weekTitle}!`,
      addSentenceBreaths(weeklyIntro),
      'Elige cualquier día abajo y vamos a divertirnos juntos.',
    ].join(PAUSE);
  }

  return [
    `¡Hola!`,
    `Llegamos a la semana ${weekNumber}... ${weekTitle}.`,
    `Esta semana te acompaña tu amigo ${charName}.`,
    addSentenceBreaths(weeklyIntro),
    'Cuando quieras, elige la actividad del día para comenzar.',
  ].join(PAUSE);
}

export function buildActivityMissionScript(params: {
  charName: string;
  isKuko: boolean;
  bookPage: number;
  welcomeMessage: string;
  instructions: string[];
}): string {
  const { charName, isKuko, welcomeMessage, instructions } = params;
  const step1 = instructions[0] ?? '';
  const step2 = instructions[1] ?? '';

  // Conserva la plantilla en pantalla. En voz, usa un solo saludo, incluso con sonidos de animales.
  const message = welcomeMessage
    .replace(/,? (?:profe )?\{name\}/g, '')
    .replace(/^¡([^!]+), hola!/i, '¡$1!')
    .replace(/^(?:¡Hola!\s*)+/i, '');
  const companion = !isKuko && !message.includes(charName)
    ? 'Hoy vamos a jugar junto con ' + charName + '.' + PAUSE
    : '';
  const intro = isKuko
    ? KUKO + (missionByPage[params.bookPage] ?? '¡Vamos a jugar!') + NATALIA
      + addSentenceBreaths(message.replace(/^Soy Kuko\.\s*/i, ''))
    : '¡Hola!' + PAUSE_SHORT + companion + addSentenceBreaths(message);

  const parts = [intro, 'Escucha con calma lo que vamos a hacer hoy.'];
  if (step1) {
    parts.push(`Primero...${PAUSE_SHORT}${addSentenceBreaths(step1)}`);
  }
  if (step2) {
    parts.push(`Y después...${PAUSE_SHORT}${addSentenceBreaths(step2)}`);
  }
  parts.push('¡Verás qué padre nos va a quedar!');

  return parts.join(PAUSE);
}

export function buildActivityMaterialsScript(params: {
  bookPage: number;
  isKuko: boolean;
  materials: MaterialItem[];
}): string {
  const { bookPage, isKuko, materials } = params;
  const opener = isKuko
    ? '¡Muy bien! Antes de empezar, vamos a preparar nuestra mesa.'
    : '¡Hora de preparar todo para jugar!';

  const itemsSpoken = materials
    .map((m, idx) => (idx === materials.length - 1 && materials.length > 1 ? `y ${m.name}` : m.name))
    .join(PAUSE_SHORT);

  return [
    NATALIA + opener,
    `Busca tu cuaderno impreso... y ábrelo en la página ${bookPage}.`,
    `También vamos a necesitar:${PAUSE_SHORT}${itemsSpoken}.`,
    'Tómate tu tiempo para reunir todo... ¡aquí te espero!',
  ].join(PAUSE);
}

export function buildDemoStepScript(params: {
  stepIndex: number;
  totalSteps: number;
  title: string;
  spokenText: string;
  isKuko: boolean;
}): string {
  const { stepIndex, totalSteps, title, spokenText, isKuko } = params;
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === totalSteps - 1;

  const lead = isFirst
    ? isKuko
      ? `¡Pon mucha atención! Vamos a ver el paso uno... ${title}.`
      : `¡Mira con atención! Paso uno... ${title}.`
    : isLast
      ? `¡Y por último! Paso ${stepIndex + 1}... ${title}.`
      : `¡Muy bien! Ahora sigue el paso ${stepIndex + 1}... ${title}.`;

  return `${NATALIA}${lead}${PAUSE}${addSentenceBreaths(spokenText)}`;
}

export function buildYourTurnScript(params: {
  nowYourTurnPrompt: string;
  bookPage: number;
  isKuko: boolean;
}): string {
  const { nowYourTurnPrompt, bookPage, isKuko } = params;
  const prompt = nowYourTurnPrompt.replace(/, \{name\}/g, '');
  const body = isKuko ? prompt.replace(/^¡Ahora (?:te toca|es tu turno)!\s*/, '') : prompt;

  return [
    NATALIA + addSentenceBreaths(body),
    prompt.includes('página ' + bookPage)
      ? 'Trabaja con mucha calma.'
      : `Trabaja con mucha calma en la página ${bookPage} de tu cuaderno.`,
    'Puedes dejar la pantalla a un ladito... ¡y disfrutar muchísimo!',
    KUKO + encouragement[(bookPage - 6) % encouragement.length],
  ].join(PAUSE);
}

export function buildClosingCelebrationScript(params: {
  closingMessage: string;
  isKuko: boolean;
}): string {
  const { closingMessage, isKuko } = params;
  const message = closingMessage.replace(/, \{name\}/g, '');
  if (!isKuko) return addSentenceBreaths(message);
  const body = message.replace(/^¡Bravo!\s*/i, '');
  return KUKO + addSentenceBreaths(body
    .replace('A Kuko le encantó', 'Me encantó')
    .replace('toda la Semana 1 con Kuko', 'la primera semana conmigo'));
}

export function buildColoringScript(params: {
  charName: string;
  coloringPage: number;
  isKuko: boolean;
}): string {
  const { charName, coloringPage, isKuko } = params;
  if (isKuko) {
    return [
      KUKO + '¿De qué color vas a pintar mis orejas?',
      `Busca la página ${coloringPage} de tu cuaderno... ¡ahí estoy listo para que me colorees!`,
      'Puedes usar mis colores originales... o inventar los colores mágicos que tú quieras.',
      '¡Diviértete pintando!',
    ].join(PAUSE);
  }

  return [
    `¡Hora de colorear!`,
    `Hoy vamos a pintar a ${charName}, en la página ${coloringPage} de tu cuaderno.`,
    'Mira sus colores originales en la pantalla... o usa tu imaginación para inventar los tuyos.',
    '¡Toma tus crayones y disfruta!',
  ].join(PAUSE);
}

export function buildCharacterCardScript(params: {
  charName: string;
  phrase: string;
  trait: string;
  isKuko: boolean;
}): string {
  const { charName, phrase, trait, isKuko } = params;
  if (isKuko) {
    const body = phrase.replace(/^¡Hola!\s*Soy Kuko y tengo /i, 'Tengo ');
    return KUKO + addSentenceBreaths(body);
  }

  return [
    `¡Mira! Te presento a ${charName}.`,
    addSentenceBreaths(phrase),
    addSentenceBreaths(trait),
  ].join(PAUSE);
}

export function buildVocabularyScript(params: {
  word: string;
  simpleDefinition: string;
  everydayExample: string;
}): string {
  const { word, simpleDefinition, everydayExample } = params;
  return [
    `¿Sabes qué significa... ${word}?`,
    addSentenceBreaths(simpleDefinition),
    `Por ejemplo:${PAUSE_SHORT}${addSentenceBreaths(everydayExample)}`,
  ].join(PAUSE);
}

export function buildParentGuideScript(params: {
  title: string;
  howToExplain: string;
  example: string;
  ifDifficult: string;
}): string {
  const { title, howToExplain, example, ifDifficult } = params;
  return [
    `Guía familiar para la actividad... ${title}.`,
    `Cómo explicarlo con palabras sencillas:${PAUSE_SHORT}${addSentenceBreaths(howToExplain)}`,
    `Ejemplo concreto:${PAUSE_SHORT}${addSentenceBreaths(example)}`,
    `Y si le cuesta un poquito de trabajo:${PAUSE_SHORT}${addSentenceBreaths(ifDifficult)}`,
  ].join(PAUSE_LONG);
}

export function buildProgressScript(): string {
  return [
    KUKO + '¡Mira tus estrellas!',
    'Cada una cuenta una aventura.',
    '¿Cuál te gustaría repetir?',
  ].join(PAUSE);
}

export function buildDiplomaScript(): string {
  return [
    KUKO + '¡Lo conseguimos!',
    '¡Doce semanas de aventuras juntos!',
    'Jugaste, creaste y aprendiste en familia.',
    '¡Te ganaste tu diploma! ¡Choca esos cinco!',
  ].join(PAUSE);
}
