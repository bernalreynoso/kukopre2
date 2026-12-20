# El Cuaderno de Actividades de Kuko — Mi compañero de aventuras

Plataforma web educativa de acompañamiento para el cuaderno impreso de **2.º de Preescolar** (*Las Aventuras de Kuko*, niñas y niños de preescolar acompañados por su familia).

## Contenido incluido (Libro 2: Exploro y encuentro pistas)

- **12 semanas educativas** con mapa ilustrado libremente explorable.
- **60 actividades reales** fieles al cuaderno impreso (`Kuko-Edicion2-Preescolar-2.pdf`), organizadas en 5 etapas claras con demostraciones visuales interactivas y vistas previas reales de cada página del cuaderno.
- **12 láminas originales para colorear** con comparación a color vs. blanco y negro e impresión directa.
- **30 personajes oficiales** del universo de Kuko con sus ilustraciones, hojas de referencia y expresiones originales.
- **Diccionario visual preescolar (`¿Qué significa?`)** con 26 palabras clave ilustradas y con voz.
- **Tablero familiar, seguimiento respetuoso sin calificaciones y diploma personalizado imprimible**, guardados localmente en `localStorage`.

## Instalación y ejecución local

```bash
npm install
npm run dev
```

Abre la aplicación en `http://localhost:3000`.

Para compilar para producción:

```bash
npm run build
```

Para ejecutar la revisión automática de integridad (semanas, actividades, páginas y archivos gráficos):

```bash
npx tsx scripts/verify-content.ts
```

## Cómo agregar o editar actividades

1. Las semanas se definen en `src/data/weeksData.ts`.
2. Las actividades están divididas en `src/data/activitiesWeeks1To4.ts`, `src/data/activitiesWeeks5To8.ts` y `src/data/activitiesWeeks9To12.ts`, y se unifican en `src/data/activitiesData.ts`.
3. Cada actividad sigue la interfaz `Activity` definida en `src/types/kuko.ts`.
4. Las demostraciones visuales interactivas viven en `src/activities/demonstrations/`.
5. El diccionario visual vive en `src/data/dictionaryData.ts`.

## Voces con ElevenLabs (Natalia Lizeth y Kukukobi)

La aplicación cuenta con un servidor proxy seguro en `/api/tts` (`server.ts`) conectado a **ElevenLabs** para leer automáticamente todas las actividades con las voces originales:

- **Natalia Lizeth**: narración de indicaciones, pasos, demostraciones y diccionario visual.
- **Kukukobi**: saludos y participaciones de Kuko.

### Cómo activar las voces

Agrega la variable `ELEVENLABS_API_KEY` en el panel de **Secrets** (o en tu archivo `.env` local):

```env
ELEVENLABS_API_KEY="tu_clave_de_elevenlabs"
```

El servidor busca automáticamente las voces llamadas **Natalia Lizeth** y **Kukukobi** en tu cuenta de ElevenLabs. Si prefieres fijar los identificadores manualmente, también puedes definir:

```env
ELEVENLABS_VOICE_NATALIA_ID="id_de_la_voz_natalia"
ELEVENLABS_VOICE_KUKO_ID="id_de_la_voz_kukukobi"
```

Mientras no exista una clave configurada, la aplicación reproduce los clips MP3 locales incluidos y usa la voz en español de México (`es-MX`) del navegador como respaldo automático.

## Cómo reemplazar audios con MP3 grabados en `public/`

Si también deseas incluir grabaciones MP3 estáticas por actividad, guárdalas siguiendo esta ruta dentro de `public/`:

```text
public/media/audio/semana-01/lunes/bienvenida.mp3
public/media/audio/semana-01/lunes/explicacion.mp3
public/media/audio/semana-01/lunes/demostracion.mp3
public/media/audio/semana-01/lunes/despedida.mp3
```

Los nombres de día válidos son: `lunes`, `martes`, `miercoles`, `jueves` y `viernes` (para semanas `semana-01` hasta `semana-12`). Si el archivo MP3 existe, se reproduce con prioridad sin consumir créditos de la API.

## Audios (voz de Natalia y Kuko)

Todas las voces se graban una sola vez y se guardan como MP3 en `public/media/audio/tts`. Los visitantes nunca generan audio ni gastan créditos de ElevenLabs.

- Ver cuántos faltan: `npx tsx scripts/grabar-audios.ts --contar`
- Grabar los faltantes: GitHub → Actions → **Grabar audios** → Run workflow (necesita los secretos `ELEVENLABS_API_KEY`, `ELEVENLABS_VOICE_NATALIA_ID` y `ELEVENLABS_VOICE_KUKO_ID`).
- Si cambias un texto, los MP3 viejos quedan sin uso; límpialos con `npx tsx scripts/limpiar-audios-viejos.ts --borrar`.
