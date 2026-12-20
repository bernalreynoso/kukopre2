import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';

type VoiceRole = 'narrator' | 'kuko';

const PORT = Number(process.env.PORT || 3000);
const HOST = '0.0.0.0';
const MAX_TEXT_LENGTH = 1200;
const VOICE_ID_REGEX = /^[A-Za-z0-9_-]{8,64}$/;
const TTS_CACHE_VERSION = 'v4';

// Eleven v4 es el modelo con el que suenan bien las voces clonadas; no admite <break>,
// style ni speed, así que las pausas se expresan con puntuación.
const TTS_MODEL = process.env.ELEVENLABS_MODEL_ID?.trim() || 'eleven_v4';
const VOICE_SETTINGS = { stability: 0.5, similarity_boost: 0.75 };

function formatExpressiveText(raw: string): string {
  return raw
    .replace(/[<>]/g, '')
    .replace(/\s*\[pausa-larga\]\s*/gi, ' ... ')
    .replace(/([.!?…])\s*\[pausa(-corta)?\]\s*/gi, '$1 ')
    .replace(/\s*\[pausa(-corta)?\]\s*/gi, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Caché en memoria de audios MP3 generados (evita gastar créditos al repetir textos)
const MAX_AUDIO_CACHE_ITEMS = 160;
const audioCache = new Map<string, Buffer>();

// Límite sencillo por IP (máximo 45 solicitudes por minuto)
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 45;
const RATE_MAX_TRACKED_IPS = 500;
const ipRequests = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (ipRequests.size > RATE_MAX_TRACKED_IPS) {
    for (const [key, times] of ipRequests.entries()) {
      const fresh = times.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) ipRequests.delete(key);
      else ipRequests.set(key, fresh);
    }
  }
  const timestamps = (ipRequests.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

// Resolución automática de voces ("Natalia Lizeth" y "Kukukobi") en la cuenta ElevenLabs
interface ResolvedVoices {
  narrator: string | null;
  kuko: string | null;
  fetchedAt: number;
}

let cachedVoices: ResolvedVoices | null = null;
const VOICE_CACHE_TTL_MS = 10 * 60_000;

function sanitizeVoiceId(raw?: string): string | null {
  const trimmed = raw?.trim();
  if (!trimmed || !VOICE_ID_REGEX.test(trimmed)) return null;
  return trimmed;
}

function normalizeName(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

async function resolveVoices(apiKey: string): Promise<{ narrator: string | null; kuko: string | null }> {
  const envNarrator = sanitizeVoiceId(process.env.ELEVENLABS_VOICE_NATALIA_ID);
  const envKuko = sanitizeVoiceId(process.env.ELEVENLABS_VOICE_KUKO_ID);

  if (envNarrator && envKuko) {
    return { narrator: envNarrator, kuko: envKuko };
  }

  if (cachedVoices && Date.now() - cachedVoices.fetchedAt < VOICE_CACHE_TTL_MS) {
    return {
      narrator: envNarrator ?? cachedVoices.narrator,
      kuko: envKuko ?? cachedVoices.kuko,
    };
  }

  try {
    const res = await fetch('https://api.elevenlabs.io/v1/voices', {
      headers: {
        'xi-api-key': apiKey,
        Accept: 'application/json',
      },
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      return { narrator: envNarrator, kuko: envKuko };
    }

    const payload = (await res.json()) as {
      voices?: Array<{ voice_id?: string; name?: string }>;
    };
    const voices = Array.isArray(payload.voices) ? payload.voices : [];

    const findByMatchers = (matchers: string[]): string | null => {
      for (const target of matchers) {
        const match = voices.find((v) => {
          const norm = normalizeName(v.name ?? '');
          return norm.includes(target);
        });
        const id = sanitizeVoiceId(match?.voice_id);
        if (id) return id;
      }
      return null;
    };

    const autoNarrator = findByMatchers(['natalia lizeth', 'natalia']);
    const autoKuko = findByMatchers(['kukukobi', 'kuko']);

    cachedVoices = {
      narrator: autoNarrator,
      kuko: autoKuko,
      fetchedAt: Date.now(),
    };

    return {
      narrator: envNarrator ?? autoNarrator,
      kuko: envKuko ?? autoKuko,
    };
  } catch {
    return { narrator: envNarrator, kuko: envKuko };
  }
}

function getCacheKey(voiceId: string, text: string): string {
  return crypto.createHash('sha256').update(`${voiceId}::${text}`).digest('hex');
}

function storeInCache(key: string, buf: Buffer) {
  if (audioCache.size >= MAX_AUDIO_CACHE_ITEMS) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey) audioCache.delete(oldestKey);
  }
  audioCache.set(key, buf);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  // Estado del servicio de voces (nunca expone claves ni IDs privados)
  app.get('/api/tts/status', async (_req, res) => {
    const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
    if (!apiKey) {
      res.json({
        configured: false,
        voices: { narrator: false, kuko: false },
      });
      return;
    }

    const resolved = await resolveVoices(apiKey);
    res.json({
      configured: Boolean(resolved.narrator || resolved.kuko),
      voices: {
        narrator: Boolean(resolved.narrator),
        kuko: Boolean(resolved.kuko),
      },
    });
  });

  // Proxy seguro hacia ElevenLabs TTS
  app.post('/api/tts', async (req, res) => {
    const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({ error: 'ELEVENLABS_NOT_CONFIGURED' });
      return;
    }

    const clientIp = req.ip || 'local';
    if (isRateLimited(clientIp)) {
      res.status(429).json({ error: 'TOO_MANY_REQUESTS' });
      return;
    }

    const body = req.body as { text?: unknown; voice?: unknown } | undefined;
    const rawText = typeof body?.text === 'string' ? body.text.trim() : '';
    const rawVoice = body?.voice === 'kuko' ? 'kuko' : 'narrator';
    const role: VoiceRole = rawVoice;

    if (!rawText) {
      res.status(400).json({ error: 'EMPTY_TEXT' });
      return;
    }

    const cleanText = formatExpressiveText(rawText.slice(0, MAX_TEXT_LENGTH));
    if (!cleanText) {
      res.status(400).json({ error: 'EMPTY_TEXT' });
      return;
    }

    const resolved = await resolveVoices(apiKey);
    const voiceId =
      role === 'kuko'
        ? resolved.kuko ?? resolved.narrator
        : resolved.narrator ?? resolved.kuko;

    if (!voiceId || !VOICE_ID_REGEX.test(voiceId)) {
      res.status(503).json({ error: 'VOICE_NOT_FOUND' });
      return;
    }

    const cacheKey = getCacheKey(`${TTS_CACHE_VERSION}::${role}::${voiceId}`, cleanText);
    const cached = audioCache.get(cacheKey);
    if (cached) {
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'private, max-age=3600');
      res.send(cached);
      return;
    }

    try {
      const upstream = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`,
        {
          method: 'POST',
          headers: {
            'xi-api-key': apiKey,
            'Content-Type': 'application/json',
            Accept: 'audio/mpeg',
          },
          body: JSON.stringify({
            text: cleanText,
            model_id: TTS_MODEL,
            voice_settings: VOICE_SETTINGS,
          }),
          signal: AbortSignal.timeout(45_000),
        }
      );

      if (!upstream.ok) {
        console.error('ElevenLabs', upstream.status, (await upstream.text()).slice(0, 300));
        res.status(502).json({ error: 'UPSTREAM_TTS_ERROR' });
        return;
      }

      const audioBuffer = Buffer.from(await upstream.arrayBuffer());
      if (audioBuffer.length < 256) {
        res.status(502).json({ error: 'INVALID_AUDIO_RESPONSE' });
        return;
      }

      storeInCache(cacheKey, audioBuffer);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'private, max-age=3600');
      res.send(audioBuffer);
    } catch {
      res.status(502).json({ error: 'TTS_NETWORK_ERROR' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found');
      }
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Cuaderno de Kuko listo en http://${HOST}:${PORT}`);
  });
}

startServer();
