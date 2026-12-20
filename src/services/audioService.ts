/**
 * Audio del sitio: reproduce MP3 ya grabados. Ningún visitante llama a ElevenLabs.
 * Los audios se graban una sola vez con scripts/grabar-audios.ts.
 */

import { clipFile, toClips, Clip, VoiceRole } from './audioClips';
export type { VoiceRole };

type AudioState = { isSpeaking: boolean; activeKey: string | null; warning: string | null };
type AudioListener = (state: AudioState) => void;


export const KUKO_VOICE_GREETING_URL = '/media/audio/voces/kuko-saludo-completo.mp3';
export const KUKO_VOICE_HOLA_URL = '/media/audio/voces/kuko-hola.mp3';
export const LEONCITO_GAME_AUDIO_URL = '/media/audio/voces/leoncito-escuchar-y-hacer.mp3';

class KukoAudioService {
  // Un solo reproductor: así el navegador permite encadenar saludo y explicación
  private player: HTMLAudioElement | null = null;
  private warning: string | null = null;
  private isSpeaking = false;
  private activeKey: string | null = null;
  private listeners = new Set<AudioListener>();
  private missingMp3Cache = new Set<string>();
  private serverTtsUnavailableUntil = 0;
  private playbackToken = 0;

  subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    listener({ isSpeaking: this.isSpeaking, activeKey: this.activeKey, warning: this.warning });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    const snapshot = { isSpeaking: this.isSpeaking, activeKey: this.activeKey, warning: this.warning };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  isSpeechSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  stop() {
    this.playbackToken += 1;
    this.player?.pause();
    this.isSpeaking = false;
    this.activeKey = null;
    this.emit();
  }

  private finish() {
    this.isSpeaking = false;
    this.activeKey = null;
    this.emit();
  }

  private fail(reason: string) {
    this.warning = reason;
    this.finish();
  }

  dismissWarning() {
    this.warning = null;
    this.emit();
  }

  private async playAudioSrc(
    src: string,
    key: string,
    token: number,
    onEndedNext?: () => void
  ): Promise<boolean> {
    if (token !== this.playbackToken) return true;
    try {
      const audio = (this.player ??= new Audio());
      const done = () => {
        if (token !== this.playbackToken) return;
        if (onEndedNext) onEndedNext();
        else this.finish();
      };
      audio.onended = done;
      audio.onerror = done;
      audio.src = src;
      this.isSpeaking = true;
      this.activeKey = key;
      this.emit();
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }

  private async tryPlayMp3(
    url: string,
    key: string,
    token: number,
    onEndedNext?: () => void
  ): Promise<boolean> {
    if (this.missingMp3Cache.has(url)) return false;

    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (token !== this.playbackToken) return true;
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('audio')) {
        this.missingMp3Cache.add(url);
        return false;
      }

      const played = await this.playAudioSrc(url, key, token, onEndedNext);
      if (!played) {
        this.missingMp3Cache.add(url);
      }
      return played;
    } catch {
      this.missingMp3Cache.add(url);
      return false;
    }
  }

  private async playClips(clips: Clip[], key: string, token: number): Promise<void> {
    const [clip, ...rest] = clips;
    if (!clip) return this.finish();
    const played = await this.playAudioSrc(
      `/media/audio/tts/${clipFile(clip)}`,
      key,
      token,
      rest.length ? () => void this.playClips(rest, key, token) : undefined
    );
    if (!played && token === this.playbackToken) {
      this.fail('No pude reproducir este audio; puede que aún no esté grabado.');
    }
  }

  async play({
    text,
    audioUrl,
    voice = 'narrator',
    key,
  }: {
    text: string;
    fallbackText?: string;
    audioUrl?: string;
    introAudioUrl?: string;
    voice?: VoiceRole;
    key: string;
  }): Promise<void> {
    if (this.isSpeaking && this.activeKey === key) {
      this.stop();
      return;
    }

    this.warning = null;
    this.stop();
    const token = this.playbackToken;

    // MP3 grabado, si existe
    if (audioUrl && (await this.tryPlayMp3(audioUrl, key, token))) return;
    if (token !== this.playbackToken) return;

    await this.playClips(toClips(text, voice), key, token);
  }
}

export const audioService = new KukoAudioService();
