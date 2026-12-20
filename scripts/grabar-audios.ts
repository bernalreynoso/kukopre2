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

const missing = [...clips].filter(([file]) => !fs.existsSync(path.join(OUT, file)));
const chars = missing.reduce((sum, [, c]) => sum + c.text.length, 0);
console.log(`Audios: ${clips.size} | por grabar: ${missing.length} | caracteres por grabar: ${chars}`);
if (process.argv.includes('--lista')) for (const [file] of missing) console.log(file);
if (process.argv.includes('--contar') || process.argv.includes('--lista')) process.exit(0);

const env = (name: string) => {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Falta la variable ${name}`);
  return value;
};
const apiKey = env('ELEVENLABS_API_KEY');
const voices = { narrator: env('ELEVENLABS_VOICE_NATALIA_ID'), kuko: env('ELEVENLABS_VOICE_KUKO_ID') };
const at = process.argv.indexOf('--limite');
const limit = at > 0 ? Number(process.argv[at + 1]) || missing.length : missing.length;
fs.mkdirSync(OUT, { recursive: true });

let done = 0;
for (const [file, clip] of missing.slice(0, limit)) {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voices[clip.voice]}?output_format=mp3_44100_64`,
      { method: 'POST', headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clip.text, model_id: 'eleven_v4',
          voice_settings: { stability: 0.5, similarity_boost: 0.75 } }) });
    if (res.ok) {
      fs.writeFileSync(path.join(OUT, file), Buffer.from(await res.arrayBuffer()));
      break;
    }
    const detail = (await res.text()).slice(0, 300);
    if ((res.status === 429 || res.status >= 500) && attempt < 5) {
      await new Promise((r) => setTimeout(r, attempt * 5000));
      continue;
    }
    throw new Error(`ElevenLabs ${res.status} tras ${done} audios: ${detail}`);
  }
  console.log(`${++done}/${Math.min(limit, missing.length)} ${clip.voice} ${file}`);
}
