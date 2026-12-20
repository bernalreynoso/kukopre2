// Lógica compartida entre el sitio y scripts/grabar-audios.ts: ambos deben
// calcular el mismo nombre de archivo para cada audio.
export type VoiceRole = 'narrator' | 'kuko';

export interface Clip {
  voice: VoiceRole;
  text: string;
}

export function formatText(raw: string): string {
  return raw
    .replace(/[<>]/g, '')
    .replace(/\s*\[pausa-larga\]\s*/gi, ' ... ')
    .replace(/([.!?…])\s*\[pausa(-corta)?\]\s*/gi, '$1 ')
    .replace(/\s*\[pausa(-corta)?\]\s*/gi, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Los cambios de voz se indican en el guion, sin depender del saludo o de la puntuación. */
export function toClips(script: string, voice: VoiceRole): Clip[] {
  const clips: Clip[] = [];
  let role = voice;
  for (const part of script.split(/(\[kuko\]|\[natalia\])/)) {
    if (part === '[kuko]') role = 'kuko';
    else if (part === '[natalia]') role = 'narrator';
    else {
      const text = formatText(part);
      if (text) clips.push({ voice: role, text });
    }
  }
  return clips;
}

/** Nombre estable del MP3 (cyrb53). Si el texto cambia, cambia el nombre. */
export function clipFile({ voice, text }: Clip): string {
  const value = `${voice}|${text}`;
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < value.length; i++) {
    const ch = value.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hash = (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, '0');
  return `${voice}-${hash}.mp3`;
}
