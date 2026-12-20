// Graba con ElevenLabs, una sola vez, todos los audios del sitio.
//   npx tsx scripts/grabar-audios.ts --contar      (no gasta créditos)
//   npx tsx scripts/grabar-audios.ts --limite 10   (prueba)
//   npx tsx scripts/grabar-audios.ts               (todo; omite lo ya grabado)
import fs from 'node:fs';
import path from 'node:path';
import { ACTIVITIES } from '../src/data/activitiesData';
import { WEEKS } from '../src/data/weeksData';
import { VISUAL_DICTIONARY } from '../src/data/dictionaryData';
import { CHARACTERS, getCharacterById } from '../src/characters/charactersData';
import * as n from '../src/services/narrationScript';
import { clipFile, toClips, Clip, VoiceRole } from '../src/services/audioClips';

const OUT = path.resolve('public/media/audio/tts');
const clips = new Map<string, Clip>();

function add(script: string, voice: VoiceRole = 'narrator', recorded?: string) {
  // Si ya existe un MP3 propio para este botón, no se graba otro
  if (recorded && fs.existsSync(path.join('public', recorded))) return;
  for (const clip of toClips(script, voice)) clips.set(clipFile(clip), clip);
}

add(n.welcomeVoiceText, 'kuko',
  '/media/audio/voces/kuko-saludo-completo.mp3');
add(n.buildProgressScript(), 'kuko');
add(n.buildDiplomaScript(), 'kuko');

for (const week of WEEKS) {
  const char = getCharacterById(week.characterId);
  const isKuko = char.id === 'kuko';
  add(n.buildWeekIntroScript({ weekNumber: week.week, weekTitle: week.title,
    charName: char.name, isKuko, weeklyIntro: week.weeklyIntro }), isKuko ? 'kuko' : 'narrator');
}

for (const a of ACTIVITIES) {
  const char = getCharacterById(a.characterId);
  const isKuko = a.characterId === 'kuko';
  const voice: VoiceRole = isKuko ? 'kuko' : 'narrator';
  const weekChar = getCharacterById(WEEKS.find((w) => w.week === a.week)!.characterId);

  add(n.buildHomeScript({ weekCharName: weekChar.name, isKuko: weekChar.id === 'kuko',
    activityTitle: a.title, bookPage: a.bookPage }), weekChar.id === 'kuko' ? 'kuko' : 'narrator');
  add(n.buildActivityMissionScript({ bookPage: a.bookPage, charName: char.name, isKuko,
    welcomeMessage: a.welcomeMessage, instructions: a.childInstructions }),
    voice, a.audioFiles.welcome);
  add(n.buildActivityMaterialsScript({ bookPage: a.bookPage, isKuko, materials: a.materials }), voice);
  a.demonstrationSteps.forEach((step, stepIndex) =>
    add(n.buildDemoStepScript({ stepIndex, totalSteps: Math.max(1, a.demonstrationSteps.length),
      title: step.title, spokenText: step.spokenText, isKuko }), voice,
      stepIndex === 0 ? a.audioFiles.demonstration : undefined));
  add(n.buildYourTurnScript({ bookPage: a.bookPage, isKuko,
    nowYourTurnPrompt: a.nowYourTurnPrompt }), voice, a.audioFiles.explanation);
  add(n.buildClosingCelebrationScript({ isKuko,
    closingMessage: a.closingMessage }), voice, a.audioFiles.closing);
  add(n.buildParentGuideScript({ title: a.title, howToExplain: a.parentGuide.howToExplain,
    example: a.parentGuide.example, ifDifficult: a.parentGuide.ifDifficult }));
}

for (const c of CHARACTERS) {
  const isKuko = c.id === 'kuko';
  const voice: VoiceRole = isKuko ? 'kuko' : 'narrator';
  const own = c.id === 'leoncito' ? '/media/audio/voces/leoncito-escuchar-y-hacer.mp3' : undefined;
  add(n.buildCharacterCardScript({ charName: c.name, phrase: c.phrase, trait: c.trait, isKuko }), voice, own);
  add(n.buildColoringScript({ charName: c.name, coloringPage: c.coloringPage ?? 11,
    isKuko }), voice);
}

for (const d of VISUAL_DICTIONARY) {
  add(n.buildVocabularyScript({ word: d.word, simpleDefinition: d.simpleDefinition,
    everydayExample: d.everydayExample }));
}

// Borra los MP3 que el sitio ya no usa (los de cuando decía "Peque").
//   npx tsx scripts/limpiar-audios-viejos.ts          (solo muestra)
//   npx tsx scripts/limpiar-audios-viejos.ts --borrar (borra)
const keep = new Set(clips.keys());
const old = fs.readdirSync(OUT).filter((f) => f.endsWith('.mp3') && !keep.has(f));
console.log(`Audios sin uso: ${old.length}`);
if (process.argv.includes('--borrar')) {
  for (const f of old) fs.unlinkSync(path.join(OUT, f));
  console.log('Borrados.');
}
