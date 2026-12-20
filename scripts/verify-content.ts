import fs from 'node:fs';
import path from 'node:path';
import { runQualityCheck } from '../src/utils/qualityCheck';
import { ACTIVITIES } from '../src/data/activitiesData';
import {
  CHARACTERS,
  ExpressionKey,
  getCharacterExpressionSrc,
  getCharacterFrontSrc,
  getCharacterLineSrc,
  getCharacterSheetSrc,
} from '../src/characters/charactersData';

const publicDir = path.resolve(process.cwd(), 'public');
const diskErrors: string[] = [];

function assertPublicFile(urlPath: string, context: string) {
  const rel = urlPath.replace(/^\/+/, '');
  const full = path.join(publicDir, rel);
  if (!fs.existsSync(full)) {
    diskErrors.push(`Falta archivo (${context}): public/${rel}`);
    return;
  }
  const stat = fs.statSync(full);
  if (stat.size < 500) {
    diskErrors.push(`Archivo demasiado pequeño o vacío (${context}): public/${rel} (${stat.size} B)`);
  }
}

const report = runQualityCheck();

// 1. Verificar archivos de páginas del cuaderno para cada actividad
for (const act of ACTIVITIES) {
  assertPublicFile(act.worksheetPreview, `actividad ${act.id} p.${act.bookPage}`);
}

// 2. Verificar ilustraciones de todos los 30 personajes
const expressions: ExpressionKey[] = ['alegria', 'sorpresa', 'enojo', 'tristeza'];
for (const char of CHARACTERS) {
  assertPublicFile(getCharacterFrontSrc(char.id), `front ${char.id}`);
  assertPublicFile(getCharacterSheetSrc(char.id), `sheet ${char.id}`);
  if (char.hasLineArt) {
    assertPublicFile(getCharacterLineSrc(char.id), `line ${char.id}`);
  }
  if (char.hasExpressions) {
    for (const expr of expressions) {
      assertPublicFile(getCharacterExpressionSrc(char.id, expr), `expr ${char.id}-${expr}`);
    }
  }
  if (char.coloringPage) {
    const pageStr = String(char.coloringPage).padStart(2, '0');
    assertPublicFile(`/worksheets/page-${pageStr}.jpg`, `lámina ${char.id} p.${char.coloringPage}`);
  }
}

console.log('=== Verificación de El Cuaderno de Actividades de Kuko ===');
console.log(JSON.stringify(report.stats, null, 2));

if (!report.passed) {
  console.error('Errores de contenido:', report.issues);
}
if (diskErrors.length > 0) {
  console.error('Errores de archivos:', diskErrors);
}

if (!report.passed || diskErrors.length > 0) {
  process.exit(1);
}

console.log('OK: 12 semanas, 60 actividades, 12 láminas, 30 personajes y todos los recursos gráficos verificados.');
