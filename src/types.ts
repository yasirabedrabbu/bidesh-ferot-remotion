export type CharId =
  | 'rafiq' | 'chacha' | 'shiuli' | 'ma' | 'sumon' | 'member' | 'karim' | 'extra' | 'extra2';

export type Emotion =
  | 'neutral' | 'happy' | 'excited' | 'sad' | 'angry' | 'shock' | 'sarcastic' | 'worry'
  | 'warm' | 'proud' | 'serious' | 'shout' | 'cry' | 'laugh' | 'mystery' | 'comic';

export type TimeOfDay = 'day' | 'noon' | 'dawn' | 'dusk' | 'night' | 'sepia';

export type BgId =
  | 'airport' | 'dhakaNight' | 'courtyard' | 'agency' | 'dubai' | 'workersRoom' | 'rooftop'
  | 'teaStall' | 'veranda' | 'lane' | 'shop' | 'room' | 'field';

export type PropId =
  | 'bag' | 'screwdriver' | 'notebook' | 'bicycle' | 'fridge' | 'tinbox' | 'receipt' | 'phone'
  | 'wrench' | 'blanket' | 'shirts' | 'moneyBundle' | 'eggs' | 'fan' | 'broom' | 'brochure'
  | 'dog' | 'sign' | 'coin' | 'lamp' | 'chai' | 'stool' | 'ac' | 'suitcase' | 'pump' | 'clock' | 'compressor' | 'motor';

export type FxId =
  | 'smoke' | 'dust' | 'haze' | 'rain' | 'fireflies' | 'rays' | 'impact' | 'sweat' | 'sparks'
  | 'steam' | 'flash' | 'hearts' | 'confetti' | 'stars' | 'leaves' | 'glow' | 'tears' | 'coins';

export type TransId = 'cut' | 'fade' | 'whip' | 'zoom' | 'iris' | 'wipe' | 'dip' | 'slide';

export type AmbId = 'airport' | 'rain' | 'crickets' | 'village' | 'wind' | 'crowd' | 'hum' | 'street' | 'birds' | 'none';

export type ActorSpec = {
  id: CharId;
  x: number;
  y?: number;            // ground y in world (default 960)
  s?: number;            // scale (default 0.5)
  flip?: boolean;
  pose?: 'stand' | 'sit' | 'walk';
  hold?: PropId;
  holdHand?: 'r' | 'l';
  walkTo?: number;       // x at end of shot
  mood?: Emotion;        // resting emotion
  look?: 'speaker' | 'cam' | 'down' | 'left' | 'right';
  enter?: 'pop' | 'slideL' | 'slideR' | 'rise';
  enterAt?: number;      // seconds after shot start
  hide?: boolean;
  gesture?: number;      // force gesture style
};

export type PropSpec = {
  id: PropId; x: number; y: number; s?: number; rot?: number; flip?: boolean;
  line?: number; delay?: number;        // appears at this line (within section/reel) + delay
  until?: number;                       // disappears at this line start
  v?: string; front?: boolean; anim?: 'pop' | 'fall' | 'slide' | 'none'; bob?: boolean; ride?: [number, number]; // ride: x travel over the shot
};

export type FxSpec = {
  type: FxId; x?: number; y?: number; line?: number; delay?: number; dur?: number;
  k?: number; color?: string; screen?: boolean; r?: number;
};

export type CardSpec = {
  text: string; sub?: string; x: number; y: number; line?: number; delay?: number; until?: number;
  color?: string; size?: number; tilt?: number; kind?: 'price' | 'tag' | 'big';
};

export type SfxSpec = { name: string; line?: number; delay?: number; vol?: number };

export type Cam = { x?: [number, number]; y?: [number, number]; z?: [number, number] };

export type ShotSpec = {
  from: number;                 // first line (within section for long; global for reels)
  bg: BgId;
  time: TimeOfDay;
  actors: ActorSpec[];
  props?: PropSpec[];
  fx?: FxSpec[];
  cards?: CardSpec[];
  sfx?: SfxSpec[];
  amb?: AmbId;
  cam?: Cam;                    // landscape camera keyframes
  focus?: number;               // portrait focus x (world) when nobody speaks
  focusY?: number;
  zoomP?: number;               // portrait zoom
  trans?: TransId;
  emo?: Record<number, Emotion | [Emotion, Emotion]>; // line -> speaker emotion | [speaker, others]
  scroll?: number;              // horizontal bg scroll speed px/s (bicycle rides)
  grade?: 'none' | 'warm' | 'cool' | 'flash';
  bgVariant?: string;
};

export type SectionPlan = { sec: number; shots: ShotSpec[] };
