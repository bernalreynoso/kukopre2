export type DayOfWeek = 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes';

export type LearningArea =
  | 'Conversar'
  | 'Pensar'
  | 'Trazar'
  | 'Explorar'
  | 'Crear';

export type ProgressStatus =
  | 'pendiente'
  | 'en-proceso'
  | 'con-ayuda'
  | 'sin-ayuda'
  | 'practicar';

export type DemonstrationType =
  | 'face-drawing'
  | 'progressive-drawing'
  | 'counting'
  | 'comparison'
  | 'sequence'
  | 'tracing'
  | 'expressions'
  | 'spatial'
  | 'movement'
  | 'observation'
  | 'experiment';

export type MaterialIconId =
  | 'cuaderno'
  | 'crayones'
  | 'lapiz'
  | 'cojin'
  | 'toalla'
  | 'hoja'
  | 'cuchara'
  | 'agua'
  | 'servilleta'
  | 'fruta'
  | 'pelota'
  | 'caja'
  | 'mesa-luz'
  | 'calcetines'
  | 'trabajos'
  | 'manos'
  | 'espacio'
  | 'imaginacion'
  | 'gestos';

export interface MaterialItem {
  id: MaterialIconId;
  name: string;
  note?: string;
}

export interface AudioFiles {
  welcome: string;
  explanation: string;
  demonstration: string;
  closing: string;
}

export interface WorksheetTargetArea {
  label: string;
  /** Percentages relative to the PDF page container */
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface DemonstrationStep {
  title: string;
  spokenText: string;
  caption: string;
}

export type ShapeKind = 'circle' | 'square' | 'triangle';

export interface CountingRow {
  shape: ShapeKind;
  leftCount: number;
  rightCount?: number;
  /** Cuántas figuras se pintan en modo 'pick-one' (por defecto 1) */
  pickCount?: number;
  /** If 'pick-one', child colors 1 per row; if 'combine', child colors left + right and counts total */
  mode: 'pick-one' | 'combine';
}

export interface ComparisonRow {
  shape: ShapeKind;
  leftCount: number;
  rightCount: number;
  answer: 'left' | 'right';
}

export interface SequenceRow {
  pattern: ShapeKind[];
  answer: ShapeKind;
  /** Segunda figura que sigue (libro 2 pide completar dos casillas) */
  answer2?: ShapeKind;
}

export type TracingVariant =
  | 'ramps'
  | 'straight'
  | 'zigzag-down'
  | 'waves'
  | 'mountains'
  | 'river'
  | 'jumps'
  | 'road'
  | 'stairs'
  | 'smiles'
  | 'roofs'
  | 'grand-route';

export type DrawingSceneId =
  | 'face'
  | 'cape-portrait'
  | 'favorite-corner'
  | 'giant-door'
  | 'favorite-toy'
  | 'airplane-arms'
  | 'flower-simple'
  | 'garden-flower'
  | 'animal-friend'
  | 'dino-shelter'
  | 'rain-clouds'
  | 'boat-waves'
  | 'big-fruit'
  | 'half-fruit'
  | 'dream-trip'
  | 'cloud-car'
  | 'night-light'
  | 'dream-moon'
  | 'happy-smile'
  | 'friendship-gift'
  | 'shop-item'
  | 'market-table'
  | 'favorite-page'
  | 'victory-medal';

export type ExperimentSceneId =
  | 'leaf-border'
  | 'hand-print'
  | 'water-spoon'
  | 'fruit-skin'
  | 'ball-vs-box'
  | 'hand-shadow'
  | 'sock-pair'
  | 'clue-peek';

export type MovementSceneId =
  | 'mirror-hand'
  | 'arms-play'
  | 'animal-imitate'
  | 'rain-fingers'
  | 'fruit-hands'
  | 'travel-motion'
  | 'shop-greeting'
  | 'teach-gesture'
  | 'favorite-sheet';

export interface DemonstrationConfig {
  countingRows?: CountingRow[];
  comparisonRows?: ComparisonRow[];
  sequenceRows?: SequenceRow[];
  tracingVariant?: TracingVariant;
  drawingScene?: DrawingSceneId;
  experimentScene?: ExperimentSceneId;
  movementScene?: MovementSceneId;
  spatialMode?: 'cushion-next-over-under' | 'clue-box';
  expressionMode?: 'emotions-four' | 'happy-smile' | 'ask-help' | 'teach-gesture';
  interactiveHint?: string;
}

export interface ParentGuide {
  whatWillLearn: string;
  howToExplain: string;
  example: string;
  ifDifficult: string;
  whatToObserve: string;
  closingQuestions: string[];
}

export interface Activity {
  id: string;
  week: number;
  day: DayOfWeek;
  dayIndex: number; // 1 = Lunes .. 5 = Viernes
  title: string;
  characterId: string;
  bookPage: number;
  learningArea: LearningArea;
  learningObjective: string;
  estimatedMinutes: number;
  materials: MaterialItem[];
  welcomeMessage: string;
  childInstructions: string[];
  nowYourTurnPrompt: string;
  demonstrationType: DemonstrationType;
  demonstrationConfig: DemonstrationConfig;
  demonstrationSteps: DemonstrationStep[];
  visualVocabulary: string[];
  parentGuide: ParentGuide;
  simplifiedVersion: string;
  additionalChallenge: string;
  closingMessage: string;
  audioFiles: AudioFiles;
  worksheetPreview: string;
  worksheetTargetArea: WorksheetTargetArea;
}

export interface WeekInfo {
  week: number;
  title: string;
  characterId: string;
  pageRange: string;
  boardPage: number;
  coloringPage: number;
  weeklyIntro: string;
  familyChallenge: string;
  thursdayMaterialsLabel: string;
  accentColor: string;
  softBg: string;
}

export interface CharacterInfo {
  id: string;
  name: string;
  role: string;
  group: string;
  height: string;
  colors: string[];
  bgTint: string;
  subject: string;
  trait: string;
  phrase: string;
  /** Week number if this character leads one of the 12 weeks */
  weekNumber?: number;
  coloringPage?: number;
  hasLineArt: boolean;
  hasExpressions: boolean;
}

export interface DictionaryEntry {
  id: string;
  word: string;
  simpleDefinition: string;
  everydayExample: string;
  spokenText: string;
  visualType:
    | 'gesto'
    | 'pista'
    | 'comparar'
    | 'senalar'
    | 'imitar'
    | 'refugio'
    | 'sombra'
    | 'camino'
    | 'recorrido'
    | 'figura'
    | 'grupo'
    | 'tallo'
    | 'petalo'
    | 'encima'
    | 'debajo'
    | 'junto'
    | 'diferente'
    | 'igual'
    | 'imagina'
    | 'observar'
    | 'coleccion'
    | 'serie'
    | 'borde'
    | 'cascara'
    | 'par'
    | 'medalla';
}

export interface ActivityProgressRecord {
  status: ProgressStatus;
  updatedAt: string;
  note?: string;
}

export interface WeekFamilyNotes {
  highlight?: string;
  revisit?: string;
}

export interface KukoAppState {
  childName: string;
  hasCompletedWelcome: boolean;
  reduceMotion: boolean;
  musicEnabled: boolean;
  progress: Record<string, ActivityProgressRecord>;
  weekNotes: Record<number, WeekFamilyNotes>;
  initiativeNote: string;
  closingNotes: {
    usedToBeHard: string;
    canTeachNow: string;
    missionToRepeat: string;
  };
}

export type AppRoute =
  | { view: 'welcome' }
  | { view: 'home' }
  | { view: 'map' }
  | { view: 'week'; week: number }
  | { view: 'activity'; activityId: string }
  | { view: 'coloring'; characterId?: string }
  | { view: 'characters' }
  | { view: 'progress' }
  | { view: 'family' };
