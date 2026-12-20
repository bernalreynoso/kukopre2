/**
 * Motor musical suave y temático para "El Cuaderno de Actividades de Kuko".
 *
 * Genera melodías cálidas estilo cajita musical, marimba y kalimba infantil
 * mediante Web Audio API (sin archivos pesados ni enlaces externos), con:
 * - 6 atmósferas temáticas acordes a cada semana y sección del cuaderno.
 * - Atenuación automática ("ducking") cuando Kuko o Natalia están hablando
 *   para que la voz siempre se escuche clara y protagonista.
 * - Pausa automática al cambiar de pestaña.
 */

import { AppRoute } from '../types/kuko';
import { audioService } from './audioService';

export type MusicThemeId = 'kuko' | 'cozy' | 'playful' | 'nature' | 'water' | 'dreamy';

interface MusicThemeSpec {
  id: MusicThemeId;
  label: string;
  tempoMs: number;
  /** Frecuencias de melodía principal (Hz, 0 = silencio suave) */
  melody: number[];
  /** Notas suaves de acompañamiento armónico (Hz, cada 4 pulsos) */
  padRoots: number[];
  /** Tipo de timbre cálido */
  timbre: 'marimba' | 'musicbox' | 'kalimba' | 'harp' | 'celesta';
  /** Frecuencia de corte del filtro pasa-bajos para suavidad infantil */
  lowpassHz: number;
}

// Notas musicales temperadas (Hz)
const N = {
  C3: 130.81,
  D3: 146.83,
  Eb3: 155.56,
  F3: 174.61,
  G3: 196.0,
  Ab3: 207.65,
  A3: 220.0,
  Bb3: 233.08,
  C4: 261.63,
  D4: 293.66,
  Eb4: 311.13,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  Ab4: 415.3,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  Eb5: 622.25,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.0,
};

const THEMES: Record<MusicThemeId, MusicThemeSpec> = {
  // Bienvenida, Inicio, Mapa, Semana 1 (Así soy yo)
  kuko: {
    id: 'kuko',
    label: 'Melodía de Kuko',
    tempoMs: 470,
    melody: [
      N.C5, N.E5, N.G5, 0,
      N.E5, N.D5, N.C5, 0,
      N.A4, N.C5, N.D5, N.E5,
      N.G4, 0, N.C5, 0,
      N.E5, N.G5, N.A5, 0,
      N.G5, N.E5, N.D5, 0,
      N.C5, N.D5, N.E5, N.D5,
      N.C5, 0, 0, 0,
    ],
    padRoots: [N.C3, N.A3, N.F3, N.G3, N.C3, N.G3, N.F3, N.C3],
    timbre: 'marimba',
    lowpassHz: 1800,
  },
  // Semanas 2 (Mi casa), 7 (Sabores de casa), 11 (El mercado)
  cozy: {
    id: 'cozy',
    label: 'Tarde en casa',
    tempoMs: 500,
    melody: [
      N.F4, N.A4, N.C5, 0,
      N.D5, N.C5, N.A4, 0,
      N.G4, N.Bb4, N.D5, 0,
      N.C5, N.A4, N.G4, 0,
      N.F4, N.A4, N.C5, N.F5,
      N.D5, N.C5, N.A4, 0,
      N.G4, N.A4, N.G4, N.F4,
      N.F4, 0, 0, 0,
    ],
    padRoots: [N.F3, N.D3, N.Bb3, N.C3, N.F3, N.Bb3, N.C3, N.F3],
    timbre: 'kalimba',
    lowpassHz: 1650,
  },
  // Semanas 3 (Mi cuerpo se mueve), 8 (Viajes y caminos), 12 (La feria de Kuko)
  playful: {
    id: 'playful',
    label: 'Brinquitos alegres',
    tempoMs: 410,
    melody: [
      N.G4, N.B4, N.D5, N.E5,
      N.D5, 0, N.B4, 0,
      N.A4, N.C5, N.E5, N.D5,
      N.B4, 0, N.G4, 0,
      N.G4, N.B4, N.D5, N.G5,
      N.E5, N.D5, N.B4, 0,
      N.A4, N.B4, N.A4, N.G4,
      N.G4, 0, 0, 0,
    ],
    padRoots: [N.G3, N.G3, N.C3, N.D3, N.G3, N.C3, N.D3, N.G3],
    timbre: 'marimba',
    lowpassHz: 2000,
  },
  // Semanas 4 (En el jardín), 5 (Animales y refugios)
  nature: {
    id: 'nature',
    label: 'Brisa del jardín',
    tempoMs: 490,
    melody: [
      N.D5, N.Fs4, N.A4, N.D5,
      N.E5, 0, N.D5, 0,
      N.B4, N.D5, N.E5, N.G5,
      N.Fs4 * 2, 0, N.D5, 0,
      N.A4, N.D5, N.E5, N.Fs4 * 2,
      N.E5, N.D5, N.B4, 0,
      N.A4, N.B4, N.D5, 0,
      N.D5, 0, 0, 0,
    ],
    padRoots: [N.D3, N.G3, N.G3, N.A3, N.D3, N.G3, N.A3, N.D3],
    timbre: 'harp',
    lowpassHz: 1900,
  },
  // Semana 6 (Agua y lluvia)
  water: {
    id: 'water',
    label: 'Gotitas suaves',
    tempoMs: 460,
    melody: [
      N.Eb5, N.G5, N.F5, 0,
      N.C5, N.Eb5, N.Bb4, 0,
      N.G4, N.Bb4, N.C5, N.Eb5,
      N.F5, 0, N.Eb5, 0,
      N.G5, N.F5, N.Eb5, N.C5,
      N.Bb4, 0, N.G4, 0,
      N.Bb4, N.C5, N.Eb5, 0,
      N.Eb5, 0, 0, 0,
    ],
    padRoots: [N.Eb3, N.C3, N.Ab3, N.Bb3, N.Eb3, N.Ab3, N.Bb3, N.Eb3],
    timbre: 'kalimba',
    lowpassHz: 2100,
  },
  // Semanas 9 (Luz y sombra), 10 (Lo que siento), Colorear, Logros y Diploma
  dreamy: {
    id: 'dreamy',
    label: 'Estrellitas suaves',
    tempoMs: 560,
    melody: [
      N.C5, 0, N.G5, N.E5,
      N.F5, 0, N.E5, 0,
      N.D5, N.C5, N.A4, 0,
      N.G4, 0, N.C5, 0,
      N.E5, 0, N.G5, N.A5,
      N.G5, 0, N.E5, 0,
      N.D5, N.E5, N.C5, 0,
      N.C5, 0, 0, 0,
    ],
    padRoots: [N.C3, N.F3, N.A3, N.G3, N.C3, N.F3, N.G3, N.C3],
    timbre: 'celesta',
    lowpassHz: 1600,
  },
};

export function getMusicThemeForWeek(weekNumber: number): MusicThemeId {
  switch (weekNumber) {
    case 1:
      return 'kuko';
    case 2:
    case 7:
    case 11:
      return 'cozy';
    case 3:
    case 8:
    case 12:
      return 'playful';
    case 4:
    case 5:
      return 'nature';
    case 6:
      return 'water';
    case 9:
    case 10:
      return 'dreamy';
    default:
      return 'kuko';
  }
}

export function getMusicThemeForRoute(
  route: AppRoute,
  resolveActivityWeek: (activityId: string) => number | undefined
): MusicThemeId {
  switch (route.view) {
    case 'week':
      return getMusicThemeForWeek(route.week);
    case 'activity': {
      const week = resolveActivityWeek(route.activityId);
      return week ? getMusicThemeForWeek(week) : 'kuko';
    }
    case 'coloring':
    case 'progress':
      return 'dreamy';
    case 'characters':
      return 'playful';
    case 'family':
      return 'cozy';
    case 'welcome':
    case 'home':
    case 'map':
    default:
      return 'kuko';
  }
}

export function getMusicThemeLabel(themeId: MusicThemeId): string {
  return THEMES[themeId]?.label ?? 'Melodía de Kuko';
}

const AMBIENT_GAIN = 0.085;
const DUCKED_GAIN = 0.022;

class BackgroundMusicService {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private enabled = false;
  private isSpeaking = false;
  private isTabHidden = false;
  private themeId: MusicThemeId = 'kuko';
  private initializedListeners = false;

  constructor() {
    this.initSubscriptions();
  }

  private initSubscriptions() {
    if (this.initializedListeners || typeof window === 'undefined') return;
    this.initializedListeners = true;

    // Atenuar suavemente cuando Kuko o Natalia hablan
    audioService.subscribe(({ isSpeaking }) => {
      this.isSpeaking = isSpeaking;
      this.updateTargetGain(isSpeaking ? 0.35 : 0.75);
    });

    // Pausar cuando la pestaña queda oculta
    document.addEventListener('visibilitychange', () => {
      this.isTabHidden = document.hidden;
      if (this.isTabHidden) {
        this.suspendEngine();
      } else if (this.enabled) {
        void this.ensureRunning();
      }
    });
  }

  private createContextIfNeeded(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = THEMES[this.themeId].lowpassHz;
      filter.Q.value = 0.7;

      const master = ctx.createGain();
      master.gain.value = 0.0001;

      filter.connect(master);
      master.connect(ctx.destination);

      this.ctx = ctx;
      this.filterNode = filter;
      this.masterGain = master;
    }
    return this.ctx;
  }

  private updateTargetGain(rampSeconds = 0.45) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const target =
      !this.enabled || this.isTabHidden
        ? 0.0001
        : this.isSpeaking
          ? DUCKED_GAIN
          : AMBIENT_GAIN;

    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(target, now + rampSeconds);
  }

  private playNote(freq: number, timbre: MusicThemeSpec['timbre'], durationSec: number) {
    if (!this.ctx || !this.filterNode || freq <= 0) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    if (timbre === 'marimba') {
      osc.type = 'sine';
      overtone.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      overtone.frequency.setValueAtTime(freq * 2, now);
      overtoneGain.gain.setValueAtTime(0.14, now);
    } else if (timbre === 'kalimba') {
      osc.type = 'triangle';
      overtone.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      overtone.frequency.setValueAtTime(freq * 3, now);
      overtoneGain.gain.setValueAtTime(0.08, now);
    } else if (timbre === 'harp') {
      osc.type = 'triangle';
      overtone.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      overtone.frequency.setValueAtTime(freq * 2, now);
      overtoneGain.gain.setValueAtTime(0.18, now);
    } else {
      // celesta / musicbox
      osc.type = 'sine';
      overtone.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      overtone.frequency.setValueAtTime(freq * 2, now);
      overtoneGain.gain.setValueAtTime(0.22, now);
    }

    const attack = timbre === 'harp' ? 0.018 : 0.012;
    const decay = Math.max(0.35, durationSec * 1.45);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.42, now + attack);
    env.gain.exponentialRampToValueAtTime(0.0008, now + decay);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(this.filterNode);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + decay + 0.05);
    overtone.stop(now + decay + 0.05);
  }

  private playWarmPad(rootFreq: number, durationSec: number) {
    if (!this.ctx || !this.filterNode || rootFreq <= 0) return;
    const now = this.ctx.currentTime;

    // Acorde cálido suave (fundamental + quinta)
    const freqs = [rootFreq, rootFreq * 1.5];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.filterNode) return;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);

      const peak = idx === 0 ? 0.16 : 0.09;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(peak, now + 0.45);
      env.gain.linearRampToValueAtTime(peak * 0.75, now + durationSec * 0.75);
      env.gain.exponentialRampToValueAtTime(0.0008, now + durationSec + 0.25);

      osc.connect(env);
      env.connect(this.filterNode);
      osc.start(now);
      osc.stop(now + durationSec + 0.35);
    });
  }

  private tick() {
    if (!this.enabled || this.isTabHidden || !this.ctx || this.ctx.state !== 'running') {
      return;
    }

    const theme = THEMES[this.themeId];
    const melodyFreq = theme.melody[this.step % theme.melody.length];
    const beatSec = theme.tempoMs / 1000;

    if (melodyFreq > 0) {
      this.playNote(melodyFreq, theme.timbre, beatSec * 1.2);
    }

    if (this.step % 4 === 0) {
      const padIdx = Math.floor(this.step / 4) % theme.padRoots.length;
      this.playWarmPad(theme.padRoots[padIdx], beatSec * 3.8);
    }

    this.step = (this.step + 1) % theme.melody.length;
  }

  private startLoop() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    const theme = THEMES[this.themeId];
    if (this.filterNode && this.ctx) {
      this.filterNode.frequency.setTargetAtTime(theme.lowpassHz, this.ctx.currentTime, 0.3);
    }
    this.tick();
    this.timerId = window.setInterval(() => this.tick(), theme.tempoMs);
  }

  private suspendEngine() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      this.updateTargetGain(0.25);
      window.setTimeout(() => {
        if ((!this.enabled || this.isTabHidden) && this.ctx && this.ctx.state === 'running') {
          void this.ctx.suspend();
        }
      }, 280);
    }
  }

  async ensureRunning() {
    if (!this.enabled || this.isTabHidden) return;
    const ctx = this.createContextIfNeeded();
    if (!ctx) return;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state === 'running') {
        this.updateTargetGain(0.6);
        if (this.timerId === null) {
          this.startLoop();
        }
      }
    } catch {
      // El navegador aún requiere interacción del usuario; se activará en el primer toque
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (enabled) {
      void this.ensureRunning();
    } else {
      this.suspendEngine();
    }
  }

  setTheme(themeId: MusicThemeId) {
    if (this.themeId === themeId) return;
    this.themeId = themeId;
    this.step = 0;
    if (this.enabled && !this.isTabHidden && this.ctx && this.ctx.state === 'running') {
      this.startLoop();
    }
  }

  /** Llamar en la primera interacción del usuario para desbloquear Web Audio si está activa */
  unlockFromGesture() {
    if (this.enabled && !this.isTabHidden) {
      void this.ensureRunning();
    }
  }
}

export const backgroundMusicService = new BackgroundMusicService();
