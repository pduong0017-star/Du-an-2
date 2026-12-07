import { DEFAULT_COSMETIC_CONFIG, getRealmConfig, getSectConfig } from './rules';
import type {
  AnimState,
  AuraStyleId,
  BackAccessoryId,
  CosmeticConfig,
  Direction4,
  RealmVisualTier,
  RemotePlayerState,
  RobeStyleId,
  SectId,
  Vec2,
} from './types';

export type HairStyle = 'topknot_long' | 'twin_ribbons' | 'wild_ponytail' | 'crown_bun';
export type WeaponStyle =
  | 'jade_sword'
  | 'crimson_blade'
  | 'frost_saber'
  | 'golden_immortal'
  | 'thunder_focus'
  | 'flame_greatsword';

export interface CosmeticOptionMeta<T extends string> {
  id: T;
  label: string;
  shortDesc: string;
  accentHex: string;
}

export const COSMETIC_BACK_OPTIONS: CosmeticOptionMeta<BackAccessoryId>[] = [
  { id: 'auto', label: 'Theo Cảnh Giới', shortDesc: 'Tự mở khi đạt Hóa Thần+', accentHex: '#94a3b8' },
  { id: 'silk_ribbon_white', label: 'Dải Lụa Hồn Bạch', shortDesc: 'Tiên khí trắng ngọc phấp phới', accentHex: '#e0f2fe' },
  { id: 'silk_ribbon_gold', label: 'Dải Lụa Kim Quang', shortDesc: 'Tiên lụa ánh kim rực rỡ', accentHex: '#facc15' },
  { id: 'spirit_wings', label: 'Cánh Linh Khí', shortDesc: 'Cánh bán trong suốt vỗ nhẹ', accentHex: '#5eead4' },
  { id: 'none', label: 'Ẩn Phụ Kiện', shortDesc: 'Chỉ giữ áo choàng môn phái', accentHex: '#64748b' },
];

export const COSMETIC_AURA_OPTIONS: CosmeticOptionMeta<AuraStyleId>[] = [
  { id: 'auto', label: 'Theo Cảnh Giới', shortDesc: 'Kim Đan+ mở Hào Quang', accentHex: '#94a3b8' },
  { id: 'rune_halo', label: 'Vòng Cổ Văn', shortDesc: 'Vòng cổ văn xoay sau lưng', accentHex: '#38bdf8' },
  { id: 'celestial_runes', label: 'Hào Quang + Cổ Tự', shortDesc: 'Vòng lưng & cổ tự xoay chân', accentHex: '#c084fc' },
  { id: 'immortal_radiance', label: 'Tán Tiên Kim Ngọc', shortDesc: 'Ánh sáng vàng ngọc lấp lánh', accentHex: '#fde047' },
  { id: 'none', label: 'Tối Giản', shortDesc: 'Chỉ hiện vòng linh khí mảnh', accentHex: '#64748b' },
];

export const COSMETIC_ROBE_OPTIONS: CosmeticOptionMeta<RobeStyleId>[] = [
  { id: 'sect_default', label: 'Chuẩn Môn Phái', shortDesc: 'Sắc phục nguyên bản', accentHex: '#2dd4bf' },
  { id: 'azure_cloud', label: 'Thanh Vân Bạch', shortDesc: 'Bạch y viền ngọc thanh thoát', accentHex: '#7dd3fc' },
  { id: 'imperial_gold', label: 'Kim Long Hoàng', shortDesc: 'Huyền kim cao quý', accentHex: '#facc15' },
  { id: 'crimson_sovereign', label: 'Huyết Sát Huyền', shortDesc: 'Hắc bào viền đỏ rực', accentHex: '#fb7185' },
];

export interface EffectiveCosmeticVisuals {
  visualTier: RealmVisualTier;
  showRuneHalo: boolean;
  showFootRunes: boolean;
  showImmortalSparkle: boolean;
  resolvedBackAccessory: Exclude<BackAccessoryId, 'auto'>;
  robeGlowLevel: 0 | 1 | 2;
}

/**
 * Maps cultivator realm progression to 4 distinct visual evolution tiers:
 * 0: Luyện Khí – Trúc Cơ (standard sect robe + thin ground Qi ring)
 * 1: Kim Đan – Nguyên Anh (rotating ancient-rune back halo, luminous robe trim, upgraded guardian weapons)
 * 2: Hóa Thần – Luyện Hư – Đại Thừa (celestial silk ribbon / spirit wings + orbiting foot runes)
 * 3: Tán Tiên (full Tier 2 + shimmering golden-jade celestial sparkle & crown halo)
 */
export function resolveRealmVisualTier(
  realmLevel: number,
  hasAscended = false,
  realmName?: string
): RealmVisualTier {
  if (hasAscended || (realmName && realmName.includes('Tán Tiên'))) return 3;
  if (
    realmLevel >= 4 ||
    (realmName &&
      (realmName.includes('Hóa Thần') ||
        realmName.includes('Luyện Hư') ||
        realmName.includes('Đại Thừa')))
  ) {
    return 2;
  }
  if (
    realmLevel >= 2 ||
    (realmName && (realmName.includes('Kim Đan') || realmName.includes('Nguyên Anh')))
  ) {
    return 1;
  }
  return 0;
}

export function resolveEffectiveCosmetics(
  realmLevel: number,
  hasAscended: boolean,
  cosmetics: CosmeticConfig | undefined,
  realmName: string | undefined,
  sectId: SectId
): EffectiveCosmeticVisuals {
  const cfg = cosmetics ?? DEFAULT_COSMETIC_CONFIG;
  const visualTier = resolveRealmVisualTier(realmLevel, hasAscended, realmName);

  let showRuneHalo = visualTier >= 1;
  let showFootRunes = visualTier >= 2;
  let showImmortalSparkle = visualTier >= 3;

  if (cfg.auraStyle === 'none') {
    showRuneHalo = false;
    showFootRunes = false;
    showImmortalSparkle = false;
  } else if (cfg.auraStyle === 'rune_halo') {
    showRuneHalo = true;
    showFootRunes = visualTier >= 2;
    showImmortalSparkle = visualTier >= 3;
  } else if (cfg.auraStyle === 'celestial_runes') {
    showRuneHalo = true;
    showFootRunes = true;
    showImmortalSparkle = visualTier >= 3;
  } else if (cfg.auraStyle === 'immortal_radiance') {
    showRuneHalo = true;
    showFootRunes = true;
    showImmortalSparkle = true;
  }

  let resolvedBackAccessory: Exclude<BackAccessoryId, 'auto'>;
  if (cfg.backAccessory !== 'auto') {
    resolvedBackAccessory = cfg.backAccessory;
  } else if (visualTier >= 3) {
    resolvedBackAccessory = sectId === 'blade' ? 'spirit_wings' : 'silk_ribbon_gold';
  } else if (visualTier >= 2) {
    resolvedBackAccessory =
      sectId === 'sword'
        ? 'silk_ribbon_white'
        : sectId === 'thunder'
          ? 'silk_ribbon_gold'
          : 'spirit_wings';
  } else {
    resolvedBackAccessory = 'none';
  }

  const robeGlowLevel: 0 | 1 | 2 =
    showImmortalSparkle || visualTier >= 2 ? 2 : showRuneHalo || visualTier >= 1 ? 1 : 0;

  return {
    visualTier,
    showRuneHalo,
    showFootRunes,
    showImmortalSparkle,
    resolvedBackAccessory,
    robeGlowLevel,
  };
}

/**
 * Modular visual appearance configuration decoupled from animation skeleton/rig logic.
 * Adding a new sect, skin, hair style, or weapon only requires a new AppearanceConfig entry.
 */
export interface AppearanceConfig {
  id: string;
  sectId: SectId;
  sectName: string;
  realmLevel: number;
  realmName?: string;
  cosmetics: CosmeticConfig;
  skinTone: string;
  skinShade: string;
  hairStyle: HairStyle;
  hairColor: string;
  hairHighlight: string;
  hairOrnament: string;
  robePrimary: string;
  robeSecondary: string;
  robeTrim: string;
  sashColor: string;
  ribbonColor: string;
  cloakColor: string;
  cloakTrim: string;
  bootColor: string;
  weaponKind: WeaponStyle;
  weaponBladeColor: string;
  weaponGlowColor: string;
  weaponHiltColor: string;
  auraPrimary: string;
  auraSecondary: string;
  orbitingSwords: number;
}

export interface SecondaryMotionState {
  initialized: boolean;
  prevX: number;
  prevY: number;
  /** 3-node Verlet/lag chain in local character space for long hair tail */
  hairNodes: Vec2[];
  /** 3-node Verlet/lag chain in local character space for flowing silk sash / robe tail */
  ribbonNodes: Vec2[];
  /** 4-node Verlet/lag chain in local character space for rear flowing silk cape/cloak */
  cloakNodes: Vec2[];
  /** Smoothed velocity used for lean & trailing lag */
  smoothVx: number;
  smoothVy: number;
  /** Continuous walk/run phase in radians */
  stridePhase: number;
  /** Smoothed flying-sword aim blend (0 = calm back arc, 1 = locked onto aimAngle) */
  swordAimBlend: number;
  /** Smoothed guardian sword target angle */
  swordAimAngle: number;
}

export interface RigInput {
  animState: AnimState;
  facing: Direction4;
  vx: number;
  vy: number;
  time: number;
  stridePhase: number;
  comboStep: 0 | 1 | 2;
  /** 0..1 normalized progress through the current attack or skill cast */
  actionProgress: number;
  aimAngle: number;
}

export interface RigPose {
  /** Vertical body offset (negative = hovering upward) */
  bodyY: number;
  /** Forward horizontal lunge offset during 3rd combo hit */
  lungeX: number;
  lungeY: number;
  /** Torso tilt in radians */
  leanRad: number;
  /** Squash & stretch factors (notably during Dash / Thuấn Bộ) */
  scaleX: number;
  scaleY: number;
  /** Ground shadow width & opacity scale */
  shadowScale: number;
  /** Foot offsets for distinct running stride */
  leftFootX: number;
  leftFootY: number;
  rightFootX: number;
  rightFootY: number;
  /** Left & right shoulder anchors and hand endpoints (local character space) */
  leftShoulderX: number;
  leftShoulderY: number;
  leftHandX: number;
  leftHandY: number;
  rightShoulderX: number;
  rightShoulderY: number;
  rightHandX: number;
  rightHandY: number;
  /** Which hand holds the primary Spirit Sword */
  mainHand: 'left' | 'right';
  /** Sword-holding arm angle (world radians) & hand offset */
  swordAngle: number;
  swordHandX: number;
  swordHandY: number;
  /** Off-hand casting seal state & world-local seal anchor */
  castingSeal: boolean;
  castGlowIntensity: number;
  sealX: number;
  sealY: number;
  /** Cross-legged lotus meditation posture */
  isMeditating: boolean;
  /** Whether the flying swords behind the back should aim at the target */
  swordsAiming: boolean;
}

export interface CharacterRenderParams {
  x: number;
  y: number;
  facing: Direction4;
  animState: AnimState;
  vx: number;
  vy: number;
  time: number;
  comboStep: 0 | 1 | 2;
  actionProgress: number;
  aimAngle: number;
  hitFlash: boolean;
  appearance: AppearanceConfig;
  motion: SecondaryMotionState;
  flyingSwordSprite?: HTMLCanvasElement;
  /** Optional vertical hover elevation in pixels (used for Ngự Kiếm Phi Hành & Phi Thăng) */
  elevationY?: number;
  /** Shimmering golden-jade Tán Tiên Halo unlocked after Ascending to the Immortal Realm */
  hasImmortalHalo?: boolean;
  /** Awakened state active during 6s Pháp Tướng Thiên Địa (glowing Qi eyes & luminous hair) */
  isAwakened?: boolean;
}

const BASE_THEME_PRESETS: Record<
  RemotePlayerState['robeTheme'],
  Omit<
    AppearanceConfig,
    'sectId' | 'realmLevel' | 'realmName' | 'cosmetics' | 'auraPrimary' | 'auraSecondary' | 'orbitingSwords' | 'cloakColor' | 'cloakTrim'
  >
> = {
  jade: {
    id: 'sect_thanh_van',
    sectName: 'Thanh Vân Kiếm Tông',
    skinTone: '#f9d8bc',
    skinShade: '#e3b692',
    hairStyle: 'topknot_long',
    hairColor: '#111827',
    hairHighlight: '#334155',
    hairOrnament: '#facc15',
    robePrimary: '#eef8f6',
    robeSecondary: '#14b8a6',
    robeTrim: '#facc15',
    sashColor: '#0f766e',
    ribbonColor: '#5eead4',
    bootColor: '#1e293b',
    weaponKind: 'jade_sword',
    weaponBladeColor: '#e0f2fe',
    weaponGlowColor: '#2dd4bf',
    weaponHiltColor: '#f59e0b',
  },
  crimson: {
    id: 'sect_huyet_sat',
    sectName: 'Huyết Sát Đao Môn',
    skinTone: '#f6d5b8',
    skinShade: '#dfb28c',
    hairStyle: 'wild_ponytail',
    hairColor: '#1f1018',
    hairHighlight: '#4c1d24',
    hairOrnament: '#f97316',
    robePrimary: '#1c1015',
    robeSecondary: '#dc2626',
    robeTrim: '#fb923c',
    sashColor: '#991b1b',
    ribbonColor: '#f87171',
    bootColor: '#181115',
    weaponKind: 'flame_greatsword',
    weaponBladeColor: '#fed7aa',
    weaponGlowColor: '#ef4444',
    weaponHiltColor: '#f59e0b',
  },
  azure: {
    id: 'sect_thien_bang',
    sectName: 'Hàn Nguyệt Kiếm Cung',
    skinTone: '#fbe0ca',
    skinShade: '#e6bea0',
    hairStyle: 'twin_ribbons',
    hairColor: '#1e293b',
    hairHighlight: '#475569',
    hairOrnament: '#7dd3fc',
    robePrimary: '#e0f2fe',
    robeSecondary: '#0284c7',
    robeTrim: '#bae6fd',
    sashColor: '#0369a1',
    ribbonColor: '#7dd3fc',
    bootColor: '#1e3a5f',
    weaponKind: 'frost_saber',
    weaponBladeColor: '#f0f9ff',
    weaponGlowColor: '#38bdf8',
    weaponHiltColor: '#93c5fd',
  },
  violet: {
    id: 'sect_cuu_tieu',
    sectName: 'Cửu Tiêu Lôi Điện',
    skinTone: '#f7d7bb',
    skinShade: '#e0b48f',
    hairStyle: 'crown_bun',
    hairColor: '#18102b',
    hairHighlight: '#3b2667',
    hairOrnament: '#facc15',
    robePrimary: '#ede9fe',
    robeSecondary: '#7c3aed',
    robeTrim: '#facc15',
    sashColor: '#581c87',
    ribbonColor: '#c084fc',
    bootColor: '#2e1065',
    weaponKind: 'thunder_focus',
    weaponBladeColor: '#f5d0fe',
    weaponGlowColor: '#a855f7',
    weaponHiltColor: '#facc15',
  },
  emerald: {
    id: 'sect_van_moc',
    sectName: 'Thanh Mộc Kiếm Cốc',
    skinTone: '#f8d8bc',
    skinShade: '#e2b793',
    hairStyle: 'twin_ribbons',
    hairColor: '#14261c',
    hairHighlight: '#2d4f3d',
    hairOrnament: '#86efac',
    robePrimary: '#ecfdf5',
    robeSecondary: '#10b981',
    robeTrim: '#fde047',
    sashColor: '#047857',
    ribbonColor: '#6ee7b7',
    bootColor: '#064e3b',
    weaponKind: 'jade_sword',
    weaponBladeColor: '#d1fae5',
    weaponGlowColor: '#34d399',
    weaponHiltColor: '#eab308',
  },
  amber: {
    id: 'sect_viem_dao',
    sectName: 'Liệt Diễm Đao Môn',
    skinTone: '#f7d5b7',
    skinShade: '#dfb18c',
    hairStyle: 'wild_ponytail',
    hairColor: '#1c1917',
    hairHighlight: '#44403c',
    hairOrnament: '#fde047',
    robePrimary: '#291512',
    robeSecondary: '#ea580c',
    robeTrim: '#facc15',
    sashColor: '#9a3412',
    ribbonColor: '#fb923c',
    bootColor: '#1c1917',
    weaponKind: 'flame_greatsword',
    weaponBladeColor: '#fef08a',
    weaponGlowColor: '#f97316',
    weaponHiltColor: '#b45309',
  },
};

export function getAppearanceForSect(
  sectId: SectId,
  realmLevel: number,
  themeOverride?: RemotePlayerState['robeTheme'],
  maxSwordsOverride?: number,
  cosmetics?: CosmeticConfig,
  realmName?: string
): AppearanceConfig {
  const defaultTheme: RemotePlayerState['robeTheme'] =
    sectId === 'thunder' ? 'violet' : sectId === 'blade' ? 'crimson' : 'jade';
  const base = BASE_THEME_PRESETS[themeOverride ?? defaultTheme] ?? BASE_THEME_PRESETS[defaultTheme];
  const realm = getRealmConfig(realmLevel);
  const sect = getSectConfig(sectId);
  const cfg: CosmeticConfig = cosmetics ?? { ...DEFAULT_COSMETIC_CONFIG };

  let weaponKind: WeaponStyle =
    sectId === 'thunder'
      ? 'thunder_focus'
      : sectId === 'blade'
        ? 'flame_greatsword'
        : base.weaponKind === 'thunder_focus' || base.weaponKind === 'flame_greatsword'
          ? 'jade_sword'
          : base.weaponKind;

  if (cfg.weaponSkin === 'jade_lotus') weaponKind = 'jade_sword';
  else if (cfg.weaponSkin === 'thunder_sovereign') weaponKind = 'thunder_focus';
  else if (cfg.weaponSkin === 'inferno_cleaver') weaponKind = 'flame_greatsword';

  let robePrimary = base.robePrimary;
  let robeSecondary = base.robeSecondary;
  let robeTrim = base.robeTrim;
  let sashColor = base.sashColor;
  let ribbonColor = base.ribbonColor;
  let cloakColor =
    sectId === 'thunder' ? '#4c1d95' : sectId === 'blade' ? '#7f1d1d' : '#0f766e';
  let cloakTrim = base.robeTrim;

  if (cfg.robeStyle === 'azure_cloud') {
    robePrimary = '#f0f9ff';
    robeSecondary = '#0ea5e9';
    robeTrim = '#bae6fd';
    sashColor = '#0369a1';
    ribbonColor = '#7dd3fc';
    cloakColor = '#0c4a6e';
    cloakTrim = '#7dd3fc';
  } else if (cfg.robeStyle === 'imperial_gold') {
    robePrimary = '#fefce8';
    robeSecondary = '#b45309';
    robeTrim = '#fde047';
    sashColor = '#78350f';
    ribbonColor = '#facc15';
    cloakColor = '#451a03';
    cloakTrim = '#fde047';
  } else if (cfg.robeStyle === 'crimson_sovereign') {
    robePrimary = '#1b0d14';
    robeSecondary = '#be123c';
    robeTrim = '#fb923c';
    sashColor = '#881337';
    ribbonColor = '#fb7185';
    cloakColor = '#4c0519';
    cloakTrim = '#fda4af';
  }

  // Kim Đan+ Kiếm Tu boosts guardian sword count subtly (min 3 at Kim Đan, up to 5 at Hóa Thần+)
  const evolvedSwords =
    realmLevel >= 4 ? Math.max(5, realm.orbitingSwords) : realmLevel >= 2 ? Math.max(3, realm.orbitingSwords) : realm.orbitingSwords;

  return {
    ...base,
    sectId,
    sectName: sect.name,
    realmLevel,
    realmName,
    cosmetics: cfg,
    robePrimary,
    robeSecondary,
    robeTrim,
    sashColor,
    ribbonColor,
    cloakColor,
    cloakTrim,
    weaponKind,
    auraPrimary: sectId === 'sword' ? realm.auraPrimary : sect.accentHex,
    auraSecondary: sectId === 'sword' ? realm.auraSecondary : sect.secondaryHex,
    orbitingSwords:
      maxSwordsOverride !== undefined
        ? Math.min(maxSwordsOverride, evolvedSwords)
        : evolvedSwords,
  };
}

export function getAppearanceForCultivator(
  theme: RemotePlayerState['robeTheme'],
  realmLevel: number,
  maxSwordsOverride?: number,
  sectId?: SectId,
  realmName?: string,
  cosmetics?: CosmeticConfig
): AppearanceConfig {
  const inferredSect: SectId =
    sectId ?? (theme === 'violet' ? 'thunder' : theme === 'crimson' ? 'blade' : 'sword');
  return getAppearanceForSect(inferredSect, realmLevel, theme, maxSwordsOverride, cosmetics, realmName);
}

export function createSecondaryMotionState(x = 0, y = 0): SecondaryMotionState {
  return {
    initialized: false,
    prevX: x,
    prevY: y,
    hairNodes: [
      { x: 0, y: 0 },
      { x: 0, y: 5 },
      { x: 0, y: 10 },
    ],
    ribbonNodes: [
      { x: 0, y: 0 },
      { x: 0, y: 6 },
      { x: 0, y: 12 },
    ],
    cloakNodes: [
      { x: 0, y: 0 },
      { x: 0, y: 5 },
      { x: 0, y: 10 },
      { x: 0, y: 15 },
    ],
    smoothVx: 0,
    smoothVy: 0,
    stridePhase: 0,
    swordAimBlend: 0,
    swordAimAngle: 0,
  };
}

function clampLen(dx: number, dy: number, targetLen: number): Vec2 {
  const d = Math.hypot(dx, dy);
  if (d < 1e-4) return { x: 0, y: targetLen };
  const s = targetLen / d;
  return { x: dx * s, y: dy * s };
}

function lerpAngle(a: number, b: number, t: number): number {
  let diff = b - a;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

/**
 * Simple Verlet/Lag secondary physics for flowing hair and robe silk ribbons.
 * Trails naturally opposite the movement vector and gently overshoots/settles when stopping!
 */
export function updateSecondaryMotion(
  state: SecondaryMotionState,
  x: number,
  y: number,
  vx: number,
  vy: number,
  animState: AnimState,
  aimAngle: number,
  time: number,
  dt: number
): void {
  const safeDt = Math.min(0.05, Math.max(0.001, dt));

  if (!state.initialized || Math.hypot(x - state.prevX, y - state.prevY) > 160) {
    // Snap cleanly on spawn or teleport (e.g. Lôi Độn / Linh Chu zone travel)
    state.initialized = true;
    state.prevX = x;
    state.prevY = y;
    state.smoothVx = 0;
    state.smoothVy = 0;
    state.hairNodes = [
      { x: 0, y: 0 },
      { x: 0, y: 5 },
      { x: 0, y: 10 },
    ];
    state.ribbonNodes = [
      { x: 0, y: 0 },
      { x: 0, y: 6 },
      { x: 0, y: 12 },
    ];
    state.cloakNodes = [
      { x: 0, y: 0 },
      { x: 0, y: 5 },
      { x: 0, y: 10 },
      { x: 0, y: 15 },
    ];
    state.swordAimAngle = aimAngle;
    return;
  }

  // Smooth velocity for lag/inertia when stopping abruptly
  const velLerp = Math.min(1, safeDt * 11);
  state.smoothVx += (vx - state.smoothVx) * velLerp;
  state.smoothVy += (vy - state.smoothVy) * velLerp;

  const speed = Math.hypot(state.smoothVx, state.smoothVy);
  if (animState === 'run' && speed > 12) {
    state.stridePhase += safeDt * (7.5 + Math.min(8, speed * 0.032));
  } else if (animState === 'dash') {
    state.stridePhase += safeDt * 16;
  }

  // Update guardian flying-sword aim blend smoothly
  const wantsAim = animState === 'attack' || animState === 'skill';
  const aimRate = wantsAim ? 18 : 6.5;
  state.swordAimBlend += ((wantsAim ? 1 : 0) - state.swordAimBlend) * Math.min(1, safeDt * aimRate);
  state.swordAimAngle = lerpAngle(state.swordAimAngle, aimAngle, Math.min(1, safeDt * 16));

  // World displacement creates opposite local inertia in the soft cloth/hair chain
  const moveDx = x - state.prevX;
  const moveDy = y - state.prevY;
  state.prevX = x;
  state.prevY = y;

  const windX = Math.sin(time * 2.8 + x * 0.01) * 2.4;
  const windY = Math.cos(time * 2.1 + y * 0.01) * 0.8;
  const gravityY = animState === 'meditate' ? 2.4 : 4.2;

  const updateChain = (nodes: Vec2[], segLen: number, dragFactor: number, windMul: number) => {
    nodes[0].x = 0;
    nodes[0].y = 0;
    for (let i = 1; i < nodes.length; i++) {
      const n = nodes[i];
      const prev = nodes[i - 1];
      // Opposite drag from movement + natural breeze + gravity
      const targetX = prev.x - state.smoothVx * dragFactor * i + windX * windMul * i;
      const targetY =
        prev.y - state.smoothVy * dragFactor * 0.72 * i + gravityY + windY * windMul;

      // Apply direct opposite frame impulse so sudden stops exhibit spring lag
      n.x -= moveDx * 0.42;
      n.y -= moveDy * 0.34;

      const follow = Math.min(1, safeDt * (11.5 - i * 1.8));
      n.x += (targetX - n.x) * follow;
      n.y += (targetY - n.y) * follow;

      // Distance constraint keeps pixel proportions crisp
      const clamped = clampLen(n.x - prev.x, n.y - prev.y, segLen);
      n.x = prev.x + clamped.x;
      n.y = prev.y + clamped.y;
    }
  };

  updateChain(state.hairNodes, 5.2, 0.022, 0.85);
  updateChain(state.ribbonNodes, 6.2, 0.03, 1.15);
  if (state.cloakNodes && state.cloakNodes.length >= 4) {
    updateChain(state.cloakNodes, 5.4, 0.034, 1.25);
  }
}

/**
 * Pure skeleton pose solver for all 6 Xianxia character states:
 * Idle, 8-Dir Run, Dash (Thuấn Bộ), 3-Hit Combo Attack, Cast (Kết Ấn), and Meditate (Tọa Thiền).
 */
export function computeRigPose(input: RigInput): RigPose {
  const { animState, facing, vx, vy, time, stridePhase, comboStep, actionProgress, aimAngle } =
    input;
  const p = Math.max(0, Math.min(1, actionProgress));
  const isLeft = facing === 'left';
  const isRight = facing === 'right';
  const isSide = isLeft || isRight;
  const mainHand: 'left' | 'right' = isLeft ? 'left' : 'right';

  const leftShoulderX = isSide ? (isLeft ? -2 : -4) : -7;
  const rightShoulderX = isSide ? (isRight ? 2 : 4) : 7;
  const shoulderY = -17;

  const base: RigPose = {
    bodyY: 0,
    lungeX: 0,
    lungeY: 0,
    leanRad: 0,
    scaleX: 1,
    scaleY: 1,
    shadowScale: 1,
    leftFootX: -3,
    leftFootY: 0,
    rightFootX: 3,
    rightFootY: 0,
    leftShoulderX,
    leftShoulderY: shoulderY,
    leftHandX: isSide ? (isLeft ? -8 : -6) : -10,
    leftHandY: -9,
    rightShoulderX,
    rightShoulderY: shoulderY,
    rightHandX: isSide ? (isRight ? 8 : 6) : 10,
    rightHandY: -9,
    mainHand,
    swordAngle: isLeft ? Math.PI * 0.78 : Math.PI * 0.22,
    swordHandX: isLeft ? -8 : 10,
    swordHandY: -9,
    castingSeal: false,
    castGlowIntensity: 0,
    sealX: isLeft ? 7 : -7,
    sealY: -15,
    isMeditating: false,
    swordsAiming: false,
  };

  // Helper to assign main (sword) hand and off-hand cleanly based on facing
  const setHands = (mainX: number, mainY: number, offX: number, offY: number) => {
    base.swordHandX = mainX;
    base.swordHandY = mainY;
    if (mainHand === 'right') {
      base.rightHandX = mainX;
      base.rightHandY = mainY;
      base.leftHandX = offX;
      base.leftHandY = offY;
    } else {
      base.leftHandX = mainX;
      base.leftHandY = mainY;
      base.rightHandX = offX;
      base.rightHandY = offY;
    }
  };

  // 1. Meditate / Heavenly Tribulation (Seated cross-legged lotus posture + two hands joined in Daoist seal!)
  if (animState === 'meditate' || animState === 'tribulation') {
    const hover = -10 + Math.sin(time * 3.4) * 2.6;
    base.bodyY = hover;
    base.shadowScale = 0.68;
    base.isMeditating = true;
    base.castingSeal = true;
    base.castGlowIntensity = animState === 'tribulation' ? 1 : 0.78;
    base.leftShoulderX = -7;
    base.leftShoulderY = -18;
    base.rightShoulderX = 7;
    base.rightShoulderY = -18;
    // Both hands curve gracefully inward to rest in front of abdomen/lap forming a mudra seal!
    base.leftHandX = -2.5;
    base.leftHandY = -10.5;
    base.rightHandX = 2.5;
    base.rightHandY = -10.5;
    base.sealX = 0;
    base.sealY = -11.5;
    base.swordAngle = 0;
    base.swordHandX = 0;
    base.swordHandY = -5;
    return base;
  }

  // 2. Dash (Thuấn Bộ) — aerodynamic lunge, sword arm swept back, off-arm parting the wind
  if (animState === 'dash') {
    const dashAngle = Math.hypot(vx, vy) > 5 ? Math.atan2(vy, vx) : aimAngle;
    const cosD = Math.cos(dashAngle);
    const sinD = Math.sin(dashAngle);
    base.bodyY = -3;
    base.leanRad = Math.max(-0.34, Math.min(0.34, cosD * 0.34));
    base.scaleX = 1.18;
    base.scaleY = 0.87;
    base.shadowScale = 0.82;
    base.leftFootX = -4 - cosD * 4;
    base.leftFootY = -2;
    base.rightFootX = 3 - cosD * 4;
    base.rightFootY = -1;
    base.swordAngle = dashAngle + Math.PI;
    setHands(-cosD * 10, -10 - sinD * 3, cosD * 8, -13 + sinD * 2);
    return base;
  }

  // 3. 3-Hit Combo Attack — main arm swings sword along exact arc, off-arm extends for martial balance
  if (animState === 'attack') {
    const ease = 1 - Math.pow(1 - p, 3);
    base.swordsAiming = true;

    if (comboStep === 0) {
      const sweep = -1.45 + ease * 2.75;
      base.swordAngle = aimAngle + sweep;
      base.leanRad = Math.cos(aimAngle) * 0.14 + (ease - 0.5) * 0.16;
      base.lungeX = Math.cos(aimAngle) * Math.sin(p * Math.PI) * 5;
      base.lungeY = Math.sin(aimAngle) * Math.sin(p * Math.PI) * 4;
    } else if (comboStep === 1) {
      const sweep = 1.45 - ease * 2.75;
      base.swordAngle = aimAngle + sweep;
      base.leanRad = Math.cos(aimAngle) * 0.14 - (ease - 0.5) * 0.18;
      base.lungeX = Math.cos(aimAngle) * Math.sin(p * Math.PI) * 6;
      base.lungeY = Math.sin(aimAngle) * Math.sin(p * Math.PI) * 5;
    } else {
      const spin = -Math.PI + ease * Math.PI * 2.15;
      base.swordAngle = aimAngle + spin;
      base.leanRad = Math.cos(aimAngle) * 0.22;
      const lungePulse = Math.sin(p * Math.PI);
      base.lungeX = Math.cos(aimAngle) * lungePulse * 11;
      base.lungeY = Math.sin(aimAngle) * lungePulse * 8;
      base.bodyY = -2.5 * lungePulse;
      base.scaleX = 1 + lungePulse * 0.08;
      base.scaleY = 1 - lungePulse * 0.05;
    }

    const mhX = Math.cos(base.swordAngle) * 11.5;
    const mhY = -12 + Math.sin(base.swordAngle) * 6.5;
    const ohX = -Math.cos(base.swordAngle) * 9.5;
    const ohY = -12 - Math.sin(base.swordAngle) * 3.5;
    setHands(mhX, mhY, ohX, ohY);
    return base;
  }

  // 4. Cast Skill (Kết Ấn) — off-hand raises to form luminous Daoist sword-finger seal, main arm points blade!
  if (animState === 'skill') {
    const pulse = Math.sin(p * Math.PI);
    base.bodyY = -2.8 * pulse;
    base.leanRad = Math.cos(aimAngle) * 0.1;
    base.castingSeal = true;
    base.castGlowIntensity = 0.78 + pulse * 0.22;
    base.swordsAiming = true;
    base.swordAngle = aimAngle;

    const mhX = Math.cos(aimAngle) * 11.5;
    const mhY = -13 + Math.sin(aimAngle) * 5;
    const sealHandX = Math.cos(aimAngle) >= 0 ? -8.5 : 8.5;
    const sealHandY = -17 - pulse * 2;
    setHands(mhX, mhY, sealHandX, sealHandY);
    base.sealX = sealHandX;
    base.sealY = sealHandY - 1;
    return base;
  }

  // 5. 8-Direction Run — arms swing rhythmically in opposite phase to legs!
  if (animState === 'run') {
    const s = Math.sin(stridePhase);
    const c = Math.cos(stridePhase);
    base.bodyY = -Math.abs(s) * 2.2;
    base.leanRad = Math.max(-0.18, Math.min(0.18, (vx / 230) * 0.17));
    base.scaleX = 1 + Math.abs(s) * 0.04;
    base.scaleY = 1 - Math.abs(s) * 0.03;
    base.leftFootX = -3.2 + s * 3.8;
    base.leftFootY = Math.min(0, c * 2.8);
    base.rightFootX = 3.2 - s * 3.8;
    base.rightFootY = Math.min(0, -c * 2.8);

    const dirSign = isLeft ? -1 : 1;
    base.swordAngle = dirSign > 0 ? 0.35 + s * 0.24 : Math.PI - 0.35 - s * 0.24;
    if (isSide) {
      const frontX = dirSign * (7.5 + s * 4.2);
      const frontY = -9.5 + Math.abs(s) * 1.4;
      const backX = -dirSign * (5.5 + s * 4.2);
      const backY = -9.5 + Math.abs(-s) * 1.4;
      setHands(frontX, frontY, backX, backY);
    } else {
      const mhX = 10 + Math.abs(s) * 1.2;
      const mhY = -9.5 - s * 3.4;
      const ohX = -10 - Math.abs(s) * 1.2;
      const ohY = -9.5 + s * 3.4;
      setHands(mhX, mhY, ohX, ohY);
    }
    return base;
  }

  // 6. Idle — calm breathing sway with both ancient sleeves & hands clearly poised
  const breath = Math.sin(time * 3.2);
  base.bodyY = breath * 1.1;
  base.scaleY = 1 - breath * 0.02;
  const dirSign = isLeft ? -1 : 1;
  base.swordAngle = dirSign > 0 ? 0.42 + breath * 0.06 : Math.PI - 0.42 - breath * 0.06;
  if (isSide) {
    setHands(dirSign * 8.5, -9.5 + breath * 0.9, -dirSign * 6.5, -9.5 - breath * 0.6);
  } else {
    setHands(10, -9.5 + breath * 0.9, -10, -9.5 + breath * 0.7);
  }
  return base;
}

/**
 * Modular Pixel Art CharacterRenderer:
 * Draws Ground Shadow -> Realm Aura -> Back-Arc Guardian Swords -> Flowing Hair & Silk Ribbon
 * -> Layered Pixel Body (Boots OR Cross-Legged Lotus, Back Arm, Robe, Sash, Front Arm + Sleeves + Hands, Head, Hair Style, Sword, Cast Seal).
 */
export class CharacterRenderer {
  public drawCultivator(ctx: CanvasRenderingContext2D, params: CharacterRenderParams): void {
    const {
      x,
      y,
      facing,
      animState,
      vx,
      vy,
      time,
      comboStep,
      actionProgress,
      aimAngle,
      hitFlash,
      appearance,
      motion,
      flyingSwordSprite,
      elevationY = 0,
      hasImmortalHalo = false,
      isAwakened = false,
    } = params;

    const pose = computeRigPose({
      animState,
      facing,
      vx,
      vy,
      time,
      stridePhase: motion.stridePhase,
      comboStep,
      actionProgress,
      aimAngle,
    });

    const effective = resolveEffectiveCosmetics(
      appearance.realmLevel ?? 0,
      hasImmortalHalo,
      appearance.cosmetics,
      appearance.realmName,
      appearance.sectId
    );

    const rx = Math.round(x + pose.lungeX);
    const ry = Math.round(y + pose.lungeY);
    const elev = Math.max(0, elevationY);
    const elevShadowScale = Math.max(0.55, 1 - elev * 0.015);
    const finalShadowScale = pose.shadowScale * elevShadowScale;

    // 1. Soft Ground Shadow (stays anchored on ground plane even when levitating or flying!)
    ctx.fillStyle =
      elev > 2
        ? 'rgba(0, 0, 0, 0.24)'
        : pose.isMeditating
          ? 'rgba(0, 0, 0, 0.28)'
          : 'rgba(0, 0, 0, 0.38)';
    ctx.beginPath();
    ctx.ellipse(
      rx,
      ry + 2,
      13.5 * finalShadowScale,
      5.5 * finalShadowScale,
      0,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // 2. Realm Aura Ring, Meditation Formation & Orbiting Foot Runes (Hóa Thần+ / Cosmetic)
    if (elev < 4) {
      this.drawRealmAura(
        ctx,
        rx,
        ry,
        appearance,
        pose.isMeditating,
        animState === 'tribulation',
        time,
        effective,
        isAwakened
      );
    }

    const liftedY = ry + pose.bodyY - elev;

    // 2a. Rotating Ancient-Rune Back Halo (Kim Đan – Nguyên Anh+ or Cosmetic Override)
    if (effective.showRuneHalo) {
      this.drawAncientRuneHalo(
        ctx,
        rx,
        Math.round(liftedY - 21),
        appearance,
        time,
        effective.visualTier,
        isAwakened
      );
    }

    // 2b. Shimmering Tán Tiên Immortal Halo & Golden-Jade Sparkles (Tán Tiên or Immortal Radiance)
    if (hasImmortalHalo || effective.showImmortalSparkle) {
      this.drawImmortalHalo(ctx, rx, Math.round(liftedY - 22), time);
    }

    // 2c. Back Accessory (Dải Lụa Tiên Khí Hồn Bạch/Kim Quang OR Cánh Linh Khí bán trong suốt)
    if (effective.resolvedBackAccessory === 'silk_ribbon_white') {
      this.drawCelestialSilkRibbon(ctx, rx, liftedY, motion, time, false, isAwakened);
    } else if (effective.resolvedBackAccessory === 'silk_ribbon_gold') {
      this.drawCelestialSilkRibbon(ctx, rx, liftedY, motion, time, true, isAwakened);
    } else if (effective.resolvedBackAccessory === 'spirit_wings') {
      this.drawSpiritWings(ctx, rx, liftedY, appearance, time, isAwakened);
    }

    // 3. Sect Signature Back Regalia (automatically evolves in power/detail at Kim Đan+!)
    if (appearance.sectId === 'thunder') {
      this.drawThunderOrbs(ctx, rx, liftedY, time, motion.swordAimBlend, effective.visualTier);
    } else if (appearance.sectId === 'blade') {
      this.drawBladeEmbers(ctx, rx, liftedY, time, effective.visualTier);
    } else if (appearance.orbitingSwords > 0) {
      this.drawGuardianSwords(
        ctx,
        rx,
        liftedY,
        appearance,
        motion,
        facing,
        time,
        effective.visualTier,
        flyingSwordSprite
      );
    }

    // 4. Character Rig Transform Root
    ctx.save();
    ctx.translate(rx, Math.round(liftedY));
    if (pose.leanRad !== 0) ctx.rotate(pose.leanRad);
    if (pose.scaleX !== 1 || pose.scaleY !== 1) ctx.scale(pose.scaleX, pose.scaleY);

    const isBack = !pose.isMeditating && facing === 'up';
    const isLeft = !pose.isMeditating && facing === 'left';
    const isRight = !pose.isMeditating && facing === 'right';
    const isSide = isLeft || isRight;

    // 4a. Flowing Silk Cloak/Cape, Ribbon & Long Hair behind body when facing down/side or meditating
    if (!isBack) {
      this.drawFlowingCloak(
        ctx,
        motion.cloakNodes,
        0,
        pose.isMeditating ? -18 : -17,
        appearance,
        effective.robeGlowLevel,
        hitFlash,
        isSide
      );
      this.drawSoftChain(ctx, motion.ribbonNodes, 0, -10, appearance.ribbonColor, 4, hitFlash);
      this.drawSoftChain(
        ctx,
        motion.hairNodes,
        0,
        -21,
        isAwakened && !hitFlash ? appearance.auraPrimary : appearance.hairColor,
        4,
        hitFlash
      );
    }

    // 4b. Far-side Arm & Ancient Sleeve (drawn BEHIND torso in side profile for crisp 2.5D depth!)
    if (isLeft) {
      this.drawArmWithSleeve(
        ctx,
        pose.rightShoulderX,
        pose.rightShoulderY,
        pose.rightHandX,
        pose.rightHandY,
        appearance,
        hitFlash,
        false
      );
    } else if (isRight) {
      this.drawArmWithSleeve(
        ctx,
        pose.leftShoulderX,
        pose.leftShoulderY,
        pose.leftHandX,
        pose.leftHandY,
        appearance,
        hitFlash,
        false
      );
    }

    // 4c. Feet / Boots (Standing/Running/Attacking) OR Cross-Legged Seated Lotus Posture (Meditating!)
    if (pose.isMeditating) {
      this.drawSeatedLotusLegs(ctx, appearance, hitFlash);
    } else {
      this.drawRect(
        ctx,
        Math.round(pose.leftFootX - 2.5),
        Math.round(-4 + pose.leftFootY),
        5,
        4,
        hitFlash ? '#ffffff' : appearance.bootColor
      );
      this.drawRect(
        ctx,
        Math.round(pose.rightFootX - 2.5),
        Math.round(-4 + pose.rightFootY),
        5,
        4,
        hitFlash ? '#ffffff' : appearance.bootColor
      );
    }

    // 4d. Multi-Layered Xianxia Robe Torso (collar trim, shoulder mantle, luminous belt & jade pendant)
    const bodyTop = pose.isMeditating ? -21 : -20;
    const bodyH = pose.isMeditating ? 12 : 17;
    const bodyW = isSide ? 13 : 16;
    const halfW = Math.floor(bodyW / 2);

    this.drawRect(ctx, -halfW - 1, bodyTop - 1, bodyW + 2, bodyH + 2, hitFlash ? '#ffffff' : '#0f172a');
    this.drawRect(ctx, -halfW, bodyTop, bodyW, bodyH, hitFlash ? '#ffffff' : appearance.robePrimary);
    // Layered shoulder mantle
    this.drawRect(ctx, -halfW, bodyTop, bodyW, 4, hitFlash ? '#ffffff' : appearance.robeSecondary);
    this.drawRect(ctx, -halfW, bodyTop, bodyW, 1, hitFlash ? '#ffffff' : appearance.robeTrim);

    // Lower hem layer & vertical robe pleat shading for crisp depth
    if (!pose.isMeditating) {
      this.drawRect(ctx, -halfW, bodyTop + bodyH - 4, bodyW, 4, hitFlash ? '#ffffff' : appearance.robeSecondary);
      this.drawRect(ctx, -halfW, bodyTop + bodyH - 1, bodyW, 1, hitFlash ? '#ffffff' : appearance.robeTrim);
      if (!isBack && !hitFlash) {
        this.drawRect(ctx, -1, bodyTop + 10, 2, bodyH - 11, appearance.sashColor);
      }
    }

    // Crossed Xianxia V-collar & crisp white inner under-robe neckline
    if (!isBack) {
      const lapelX = isLeft ? -3 : isRight ? 1 : -1;
      this.drawRect(ctx, lapelX - 1, bodyTop, 4, 2, hitFlash ? '#ffffff' : '#f8fafc');
      this.drawRect(ctx, lapelX, bodyTop + 1, 2, 6, hitFlash ? '#ffffff' : appearance.robeTrim);
      if (!isSide) {
        this.drawRect(ctx, -3, bodyTop + 1, 2, 3, hitFlash ? '#ffffff' : appearance.robeTrim);
        this.drawRect(ctx, 1, bodyTop + 1, 2, 3, hitFlash ? '#ffffff' : appearance.robeTrim);
      }
    }

    // Waist sash, softly glowing belt buckle & hanging jade/gold waist tassel
    this.drawRect(ctx, -halfW, bodyTop + 7, bodyW, 3, hitFlash ? '#ffffff' : appearance.sashColor);
    this.drawRect(ctx, -2, bodyTop + 7, 4, 3, hitFlash ? '#ffffff' : appearance.robeTrim);
    if (!hitFlash) {
      // Softly glowing belt highlight & luminous robe trim at Kim Đan+
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const beltPulse = 0.28 + Math.sin(time * 4.2) * 0.14 + (isAwakened ? 0.3 : 0);
      ctx.globalAlpha = beltPulse;
      ctx.fillStyle = appearance.auraPrimary;
      ctx.fillRect(-halfW + 1, bodyTop + 8, bodyW - 2, 1);
      ctx.fillStyle = '#fef9c3';
      ctx.fillRect(-1, bodyTop + 7, 2, 3);
      if (effective.robeGlowLevel >= 1 || isAwakened) {
        ctx.globalAlpha = (effective.robeGlowLevel >= 2 || isAwakened ? 0.55 : 0.34) * (0.8 + Math.sin(time * 5.1) * 0.2);
        ctx.fillStyle = appearance.auraPrimary;
        ctx.fillRect(-halfW, bodyTop, bodyW, 1);
        if (!pose.isMeditating) {
          ctx.fillRect(-halfW, bodyTop + bodyH - 1, bodyW, 1);
        }
      }
      ctx.restore();
    }

    // 4e. Head & Face
    const headY = bodyTop - 11;
    this.drawRect(ctx, -7, headY - 1, 14, 12, hitFlash ? '#ffffff' : '#0f172a');
    this.drawRect(ctx, -6, headY, 12, 10, hitFlash ? '#ffffff' : appearance.skinTone);
    this.drawRect(ctx, -6, headY + 8, 12, 2, hitFlash ? '#ffffff' : appearance.skinShade);

    // Hair Cap, Hairpin (Trâm), Cloth Hairband & Awakened Qi Highlights
    this.drawHairStyle(
      ctx,
      headY,
      pose.isMeditating ? 'down' : facing,
      appearance,
      hitFlash,
      isAwakened,
      time
    );

    // Expressive pixel eyes (serene closed in Meditation, luminous Qi-glowing in Awakened state!)
    if (!isBack && !hitFlash) {
      const eyeY = headY + 5;
      if (pose.isMeditating) {
        // Serene closed meditation eyes (horizontal 2x1 lines)
        this.drawRect(ctx, -4, eyeY + 1, 3, 1, '#0f172a');
        this.drawRect(ctx, 1, eyeY + 1, 3, 1, '#0f172a');
      } else {
        const leftEyeX = isLeft ? -5 : isRight ? -1 : -4;
        const rightEyeX = isLeft ? -1 : isRight ? 3 : 2;
        if (isAwakened) {
          const eyeGlow =
            appearance.sectId === 'thunder'
              ? '#e9d5ff'
              : appearance.sectId === 'blade'
                ? '#fde047'
                : '#5eead4';
          this.drawRect(ctx, leftEyeX, eyeY, 2, 2, '#ffffff');
          this.drawRect(ctx, rightEyeX, eyeY, 2, 2, '#ffffff');
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = eyeGlow;
          ctx.globalAlpha = 0.85;
          ctx.fillRect(leftEyeX - 1, eyeY, 4, 2);
          ctx.fillRect(rightEyeX - 1, eyeY, 4, 2);
          // Crisp horizontal awakened eye-glint streak
          ctx.fillStyle = '#ffffff';
          ctx.globalAlpha = 0.72 + Math.sin(time * 18) * 0.2;
          ctx.fillRect(leftEyeX - 2, eyeY + 0.5, 6, 1);
          ctx.fillRect(rightEyeX - 2, eyeY + 0.5, 6, 1);
          ctx.restore();
        } else {
          this.drawRect(ctx, leftEyeX, eyeY, 2, 2, '#0f172a');
          this.drawRect(ctx, rightEyeX, eyeY, 2, 2, '#0f172a');
          // Subtle 1px crisp eye catchlight for sharp chibi expression
          this.drawRect(ctx, leftEyeX, eyeY, 1, 1, '#334155');
          this.drawRect(ctx, rightEyeX, eyeY, 1, 1, '#334155');
        }
      }
    }

    // 4f. Held Spirit Sword / Weapon (drawn right before the near gripping hand so fingers clasp the hilt!)
    if (!pose.isMeditating) {
      this.drawHeldWeapon(
        ctx,
        pose.swordHandX,
        pose.swordHandY,
        pose.swordAngle,
        appearance,
        hitFlash,
        effective.visualTier,
        time,
        isAwakened
      );
    } else {
      // Sword hovers horizontally in front of crossed knees
      this.drawHeldWeapon(ctx, -8, -4, 0, appearance, hitFlash, effective.visualTier, time, isAwakened);
    }

    // 4g. Foreground Arms, Ancient Sleeves & Hands (always crisp and visible across all 8 directions!)
    if (pose.isMeditating || !isSide) {
      // Draw both left & right sleeves + hands clearly flanking torso (or folded onto lap when meditating!)
      this.drawArmWithSleeve(
        ctx,
        pose.leftShoulderX,
        pose.leftShoulderY,
        pose.leftHandX,
        pose.leftHandY,
        appearance,
        hitFlash,
        pose.isMeditating
      );
      this.drawArmWithSleeve(
        ctx,
        pose.rightShoulderX,
        pose.rightShoulderY,
        pose.rightHandX,
        pose.rightHandY,
        appearance,
        hitFlash,
        pose.isMeditating
      );
    } else if (isLeft) {
      this.drawArmWithSleeve(
        ctx,
        pose.leftShoulderX,
        pose.leftShoulderY,
        pose.leftHandX,
        pose.leftHandY,
        appearance,
        hitFlash,
        false
      );
    } else if (isRight) {
      this.drawArmWithSleeve(
        ctx,
        pose.rightShoulderX,
        pose.rightShoulderY,
        pose.rightHandX,
        pose.rightHandY,
        appearance,
        hitFlash,
        false
      );
    }

    // 4h. Back-facing flowing cloak, ribbon & hair drawn OVER torso/head for crisp north-facing depth!
    if (isBack) {
      this.drawFlowingCloak(
        ctx,
        motion.cloakNodes,
        0,
        -17,
        appearance,
        effective.robeGlowLevel,
        hitFlash,
        false
      );
      this.drawSoftChain(ctx, motion.ribbonNodes, 0, -9, appearance.ribbonColor, 4, hitFlash);
      this.drawSoftChain(
        ctx,
        motion.hairNodes,
        0,
        -21,
        isAwakened && !hitFlash ? appearance.auraPrimary : appearance.hairColor,
        5,
        hitFlash
      );
    }

    // 4i. Daoist Hand Seal / Casting Talisman Spark (centered on palms during Meditation or raised off-hand during Cast!)
    if (pose.castingSeal && pose.castGlowIntensity > 0.05) {
      const sealX = pose.sealX;
      const sealY = pose.sealY;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = pose.castGlowIntensity;
      ctx.fillStyle = appearance.auraPrimary;
      ctx.beginPath();
      ctx.arc(sealX, sealY, (pose.isMeditating ? 5.5 : 5) + Math.sin(time * 16) * 1.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(sealX - 1.5), Math.round(sealY - 1.5), 3, 3);
      ctx.restore();
    }

    ctx.restore();
  }

  /**
   * Draws an ancient Xianxia wide sleeve matching the sect robe + crisp pixel skin hand!
   */
  private drawArmWithSleeve(
    ctx: CanvasRenderingContext2D,
    sx: number,
    sy: number,
    hx: number,
    hy: number,
    appearance: AppearanceConfig,
    hitFlash: boolean,
    foldedLap: boolean
  ): void {
    const midX = (sx + hx) * 0.5 + (foldedLap ? (sx < 0 ? -1.8 : 1.8) : 0);
    const midY = (sy + hy) * 0.5 + (foldedLap ? 1.8 : 0.8);

    const outline = hitFlash ? '#ffffff' : '#0f172a';
    const primary = hitFlash ? '#ffffff' : appearance.robePrimary;
    const secondary = hitFlash ? '#ffffff' : appearance.robeSecondary;
    const trim = hitFlash ? '#ffffff' : appearance.robeTrim;
    const skin = hitFlash ? '#ffffff' : appearance.skinTone;
    const skinShade = hitFlash ? '#ffffff' : appearance.skinShade;

    // 1. Upper sleeve block (Shoulder -> Elbow) with dark 1px outline
    const ux = Math.round((sx + midX) * 0.5);
    const uy = Math.round((sy + midY) * 0.5);
    this.drawRect(ctx, ux - 3, uy - 3, 6, 6, outline);
    this.drawRect(ctx, ux - 2, uy - 2, 4, 4, secondary);

    // 2. Wide draped forearm sleeve (Elbow -> Wrist) matching robePrimary + cuff trim
    const fx = Math.round((midX + hx) * 0.5);
    const fy = Math.round((midY + hy) * 0.5);
    this.drawRect(ctx, fx - 3, fy - 3, 7, 7, outline);
    this.drawRect(ctx, fx - 2, fy - 2, 5, 5, primary);
    // Ancient hanging sleeve cuff fold & trim accent
    this.drawRect(ctx, fx - 2, fy + 1, 5, 2, secondary);
    this.drawRect(ctx, fx - 1, fy + 2, 3, 1, trim);

    // 3. Crisp pixel hand at (hx, hy)
    const rx = Math.round(hx);
    const ry = Math.round(hy);
    this.drawRect(ctx, rx - 2, ry - 2, 5, 5, outline);
    this.drawRect(ctx, rx - 1, ry - 1, 3, 3, skin);
    this.drawRect(ctx, rx - 1, ry + 1, 3, 1, skinShade);
  }

  /**
   * Unmistakable seated cross-legged lotus base (tư thế ngồi khoanh chân tọa thiền) with zero standing feet!
   */
  private drawSeatedLotusLegs(
    ctx: CanvasRenderingContext2D,
    appearance: AppearanceConfig,
    hitFlash: boolean
  ): void {
    const outline = hitFlash ? '#ffffff' : '#0f172a';
    const primary = hitFlash ? '#ffffff' : appearance.robePrimary;
    const secondary = hitFlash ? '#ffffff' : appearance.robeSecondary;
    const trim = hitFlash ? '#ffffff' : appearance.robeTrim;
    const boot = hitFlash ? '#ffffff' : appearance.bootColor;

    // Wide trapezoidal lotus knee silhouette (-12..+12, y = -11..-2)
    this.drawRect(ctx, -12, -10, 24, 8, outline);
    this.drawRect(ctx, -10, -11, 20, 10, outline);

    // Draped robe spread across folded left & right thighs
    this.drawRect(ctx, -11, -9, 22, 6, primary);
    this.drawRect(ctx, -9, -10, 18, 8, primary);

    // Sect-colored lower lotus hem & folded knee creases
    this.drawRect(ctx, -11, -5, 22, 2, secondary);
    this.drawRect(ctx, -9, -4, 18, 2, secondary);
    this.drawRect(ctx, -3, -9, 6, 6, trim);

    // Tucked crossed soles/boots resting visibly atop the opposite thighs!
    this.drawRect(ctx, -7, -6, 4, 3, boot);
    this.drawRect(ctx, 3, -6, 4, 3, boot);
  }

  /**
   * Renders a clean glowing Qi silhouette for Thuấn Bộ (Dash) & Awakened movement afterimages!
   */
  public drawDashSilhouette(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    leanRad: number,
    scaleX: number,
    scaleY: number,
    color: string,
    alpha: number,
    awakened = false
  ): void {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y - 3));
    ctx.rotate(leanRad);
    ctx.scale(scaleX, scaleY);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha;

    // Stylized cultivator dash silhouette (head + torso robe + trailing sleeves + cloak + feet)
    ctx.fillStyle = color;
    ctx.fillRect(-6, -31, 12, 10); // head
    ctx.fillRect(-8, -20, 16, 17); // torso robe
    ctx.fillRect(-13, -17, 5, 7); // left sleeve streak
    ctx.fillRect(8, -17, 5, 7); // right sleeve streak
    ctx.fillRect(-5, -3, 10, 4); // feet
    if (awakened) {
      ctx.globalAlpha = alpha * 0.65;
      ctx.fillRect(-10, -21, 20, 19);
    }
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = alpha * (awakened ? 0.72 : 0.55);
    ctx.fillRect(-3, -28, 6, 20);
    ctx.restore();
  }

  private drawRealmAura(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    appearance: AppearanceConfig,
    isMeditating: boolean,
    isTribulation: boolean,
    time: number,
    effective: EffectiveCosmeticVisuals,
    isAwakened: boolean
  ): void {
    ctx.save();
    ctx.translate(rx, ry);
    ctx.scale(1, 0.65);
    ctx.globalCompositeOperation = 'lighter';

    const baseR = isMeditating ? 26 + Math.sin(time * 4.5) * 2.5 : isAwakened ? 22 : 18;
    ctx.strokeStyle = isTribulation ? '#fde047' : appearance.auraPrimary;
    ctx.globalAlpha = isMeditating ? 0.86 : isAwakened ? 0.72 : effective.visualTier >= 1 ? 0.48 : 0.34;
    ctx.lineWidth = isMeditating ? 2.4 : isAwakened ? 2.2 : 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, baseR, 0, Math.PI * 2);
    ctx.stroke();

    // Hóa Thần+ / Cosmetic: Small glowing ancient runes slowly orbiting around feet!
    if (effective.showFootRunes || isAwakened) {
      const runeCount = effective.showImmortalSparkle ? 8 : 6;
      const runeR = baseR + 5.5;
      ctx.save();
      ctx.rotate(time * 0.72);
      for (let i = 0; i < runeCount; i++) {
        const a = (i / runeCount) * Math.PI * 2;
        const gx = Math.cos(a) * runeR;
        const gy = Math.sin(a) * runeR;
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(a + Math.PI * 0.5);
        ctx.strokeStyle =
          effective.showImmortalSparkle && i % 2 === 0
            ? '#fef08a'
            : appearance.auraSecondary;
        ctx.lineWidth = 1.25;
        ctx.globalAlpha = 0.68 + Math.sin(time * 4 + i) * 0.2;
        // Crisp minimalist ancient Daoist glyph sigil (no heavy font calls per frame)
        ctx.beginPath();
        ctx.moveTo(-2.5, -2);
        ctx.lineTo(2.5, -2);
        ctx.moveTo(0, -3);
        ctx.lineTo(0, 3);
        ctx.moveTo(-2, 1.5);
        ctx.lineTo(2, 1.5);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    if (isMeditating) {
      // Rotating inner Daoist meditation rune ring!
      ctx.rotate(time * 1.4);
      ctx.strokeStyle = appearance.auraSecondary;
      ctx.lineWidth = 1.4;
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const px = Math.cos(a) * (baseR - 5);
        const py = Math.sin(a) * (baseR - 5);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
  }

  /**
   * Kim Đan – Nguyên Anh+: Rotating ancient-rune halo behind the cultivator's back!
   */
  private drawAncientRuneHalo(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    appearance: AppearanceConfig,
    time: number,
    visualTier: number,
    isAwakened: boolean
  ): void {
    ctx.save();
    ctx.translate(rx, ry);
    ctx.globalCompositeOperation = 'lighter';
    const radius = visualTier >= 2 || isAwakened ? 16.5 : 14;
    const pulse = 0.76 + Math.sin(time * 3.8) * 0.18;

    ctx.rotate(time * (isAwakened ? 1.35 : 0.65));
    ctx.strokeStyle = appearance.auraPrimary;
    ctx.globalAlpha = (isAwakened ? 0.75 : 0.52) * pulse;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();

    // Inner counter-accent ring
    ctx.strokeStyle = appearance.auraSecondary;
    ctx.globalAlpha = (isAwakened ? 0.65 : 0.42) * pulse;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, radius - 3.2, 0, Math.PI * 2);
    ctx.stroke();

    // 8 ancient script tick notches around the halo rim
    ctx.fillStyle = appearance.auraSecondary;
    ctx.globalAlpha = 0.78 * pulse;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const nx = Math.cos(a) * (radius - 1.5);
      const ny = Math.sin(a) * (radius - 1.5);
      ctx.fillRect(Math.round(nx - 1), Math.round(ny - 1), 2, 2);
    }
    ctx.restore();
  }

  /**
   * Tán Tiên shimmering golden-jade crown halo & sparkling celestial motes!
   */
  private drawImmortalHalo(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    time: number
  ): void {
    ctx.save();
    ctx.translate(rx, ry);
    ctx.globalCompositeOperation = 'lighter';
    const pulse = 0.74 + Math.sin(time * 4.2) * 0.22;
    const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, 23);
    grad.addColorStop(0, `rgba(254, 240, 138, ${(0.34 * pulse).toFixed(2)})`);
    grad.addColorStop(0.6, `rgba(250, 204, 21, ${(0.16 * pulse).toFixed(2)})`);
    grad.addColorStop(1, 'rgba(94, 234, 212, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 23, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = `rgba(254, 240, 138, ${(0.84 * pulse).toFixed(2)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, 15.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = `rgba(94, 234, 212, ${(0.62 * pulse).toFixed(2)})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(0, 0, 12, 0, Math.PI * 2);
    ctx.stroke();

    // 8 slowly orbiting golden-jade celestial sparkles
    for (let k = 0; k < 8; k++) {
      const a = time * 1.15 + (k / 8) * Math.PI * 2;
      const r = 17 + Math.sin(time * 5 + k) * 1.6;
      const sx = Math.cos(a) * r;
      const sy = Math.sin(a) * r;
      ctx.fillStyle = k % 2 === 0 ? '#fef9c3' : '#5eead4';
      ctx.fillRect(Math.round(sx) - 1, Math.round(sy) - 1, 2, 2);
    }
    ctx.restore();
  }

  /**
   * Hóa Thần+ Back Accessory Option 1: Dải Lụa Tiên Khí (Hồn Bạch / Kim Quang)
   * Graceful dual-arching celestial silk ribbon floating behind shoulders & trailing with motion!
   */
  private drawCelestialSilkRibbon(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    motion: SecondaryMotionState,
    time: number,
    isGold: boolean,
    isAwakened: boolean
  ): void {
    const lagX = Math.max(-12, Math.min(12, -motion.smoothVx * 0.045));
    const lagY = Math.max(-8, Math.min(8, -motion.smoothVy * 0.032));
    const waveA = Math.sin(time * 4.2) * 3.5;
    const waveB = Math.cos(time * 3.6) * 3.2;

    const outerColor = isGold ? '#facc15' : '#7dd3fc';
    const coreColor = isGold ? '#fef9c3' : '#f8fafc';

    ctx.save();
    ctx.translate(rx, Math.round(ry - 16));
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';

    const drawRibbonStroke = (strokeStyle: string, width: number, alpha: number) => {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = width;
      ctx.globalAlpha = alpha;
      // Overhead luminous celestial arch + left & right fluttering ribbon tails
      ctx.beginPath();
      ctx.moveTo(-18 + lagX + waveB * 0.6, 8 + lagY + waveA * 0.5);
      ctx.bezierCurveTo(
        -22 + lagX * 0.6,
        -12 + waveA,
        -11,
        -24 + waveB * 0.5,
        0,
        -20
      );
      ctx.bezierCurveTo(
        11,
        -24 - waveB * 0.5,
        22 + lagX * 0.6,
        -12 - waveA,
        18 + lagX - waveB * 0.6,
        8 + lagY - waveA * 0.5
      );
      ctx.stroke();
    };

    drawRibbonStroke(outerColor, isAwakened ? 6.2 : 4.8, isAwakened ? 0.58 : 0.44);
    drawRibbonStroke(coreColor, isAwakened ? 2.5 : 2.0, 0.88);
    ctx.restore();
  }

  /**
   * Hóa Thần+ Back Accessory Option 2: Cánh Linh Khí (Semi-transparent glowing spirit wings)
   */
  private drawSpiritWings(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    appearance: AppearanceConfig,
    time: number,
    isAwakened: boolean
  ): void {
    const flap = Math.sin(time * (isAwakened ? 8.2 : 5.4)) * 0.16;
    const wingScale = isAwakened ? 1.16 : 1.0;

    ctx.save();
    ctx.translate(rx, Math.round(ry - 17));
    ctx.globalCompositeOperation = 'lighter';

    for (const side of [-1, 1] as const) {
      ctx.save();
      ctx.scale(side * wingScale, wingScale);
      ctx.rotate(-0.18 + flap);

      // Outer translucent luminous wing silhouette (3 tiered spirit plumes)
      ctx.fillStyle = appearance.auraPrimary;
      ctx.globalAlpha = isAwakened ? 0.44 : 0.3;
      ctx.beginPath();
      ctx.moveTo(4, -2);
      ctx.lineTo(24, -15);
      ctx.lineTo(28, -5);
      ctx.lineTo(21, -2);
      ctx.lineTo(24, 5);
      ctx.lineTo(15, 4);
      ctx.lineTo(17, 11);
      ctx.lineTo(5, 5);
      ctx.closePath();
      ctx.fill();

      // Inner bright spirit-feather core
      ctx.fillStyle = appearance.auraSecondary;
      ctx.globalAlpha = isAwakened ? 0.62 : 0.45;
      ctx.beginPath();
      ctx.moveTo(5, -1);
      ctx.lineTo(20, -11);
      ctx.lineTo(22, -4);
      ctx.lineTo(17, 2);
      ctx.lineTo(12, 6);
      ctx.lineTo(5, 3);
      ctx.closePath();
      ctx.fill();

      // Crisp white feather leading edge highlight
      ctx.strokeStyle = '#ffffff';
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(5, -2);
      ctx.lineTo(23, -14);
      ctx.stroke();

      ctx.restore();
    }
    ctx.restore();
  }

  /**
   * Softly flowing rear Xianxia silk cape/cloak driven by 4-node Verlet chain!
   */
  private drawFlowingCloak(
    ctx: CanvasRenderingContext2D,
    nodes: Vec2[] | undefined,
    anchorX: number,
    anchorY: number,
    appearance: AppearanceConfig,
    robeGlowLevel: 0 | 1 | 2,
    hitFlash: boolean,
    isSide: boolean
  ): void {
    if (!nodes || nodes.length < 4) return;
    const n1 = nodes[1];
    const n2 = nodes[2];
    const n3 = nodes[3];
    const topHalf = isSide ? 5 : 7;
    const midHalf = isSide ? 6.5 : 8.5;
    const tipHalf = isSide ? 7.5 : 10;

    ctx.save();
    // Outer dark pixel silhouette
    ctx.fillStyle = hitFlash ? '#ffffff' : '#0f172a';
    ctx.beginPath();
    ctx.moveTo(anchorX - topHalf - 1, anchorY);
    ctx.lineTo(anchorX + topHalf + 1, anchorY);
    ctx.lineTo(anchorX + n2.x + midHalf + 1, anchorY + n2.y);
    ctx.lineTo(anchorX + n3.x + tipHalf + 1, anchorY + n3.y + 1);
    ctx.lineTo(anchorX + n3.x - tipHalf - 1, anchorY + n3.y + 1);
    ctx.lineTo(anchorX + n2.x - midHalf - 1, anchorY + n2.y);
    ctx.closePath();
    ctx.fill();

    // Main cloak body
    ctx.fillStyle = hitFlash ? '#ffffff' : appearance.cloakColor;
    ctx.beginPath();
    ctx.moveTo(anchorX - topHalf, anchorY);
    ctx.lineTo(anchorX + topHalf, anchorY);
    ctx.lineTo(anchorX + n2.x + midHalf, anchorY + n2.y);
    ctx.lineTo(anchorX + n3.x + tipHalf, anchorY + n3.y);
    ctx.lineTo(anchorX + n3.x - tipHalf, anchorY + n3.y);
    ctx.lineTo(anchorX + n2.x - midHalf, anchorY + n2.y);
    ctx.closePath();
    ctx.fill();

    // Inner mid-fold highlight & hem trim
    if (!hitFlash) {
      ctx.fillStyle = appearance.robeSecondary;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      ctx.moveTo(anchorX - topHalf * 0.5, anchorY + 2);
      ctx.lineTo(anchorX + topHalf * 0.5, anchorY + 2);
      ctx.lineTo(anchorX + n2.x + midHalf * 0.45, anchorY + n2.y);
      ctx.lineTo(anchorX + n2.x - midHalf * 0.45, anchorY + n2.y);
      ctx.closePath();
      ctx.fill();

      ctx.globalAlpha = 1;
      ctx.strokeStyle = robeGlowLevel >= 1 ? appearance.auraPrimary : appearance.cloakTrim;
      ctx.lineWidth = robeGlowLevel >= 1 ? 1.5 : 1.1;
      ctx.beginPath();
      ctx.moveTo(anchorX + n3.x - tipHalf + 1, anchorY + n3.y - 0.5);
      ctx.lineTo(anchorX + n1.x * 0.15 + n3.x, anchorY + n3.y + 0.5);
      ctx.lineTo(anchorX + n3.x + tipHalf - 1, anchorY + n3.y - 0.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  /**
   * Symmetric Back-Arc Guardian Flying Swords:
   * Hover gently in a crescent fan behind the back; during Attack/Cast, tips smoothly aim at target!
   * Evolves at Kim Đan+ with sharper luminous Qi blade edges and extra gleaming sword tips!
   */
  private drawGuardianSwords(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    appearance: AppearanceConfig,
    motion: SecondaryMotionState,
    facing: Direction4,
    time: number,
    visualTier: number,
    sprite?: HTMLCanvasElement
  ): void {
    const count = appearance.orbitingSwords;
    const baseArcCenter = facing === 'left' ? 0.35 : facing === 'right' ? Math.PI - 0.35 : -Math.PI * 0.5;
    const spreadSpan = Math.min(2.25, 0.48 * (count - 1));

    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0 : i / (count - 1) - 0.5; // -0.5 .. +0.5 symmetric
      const fanAngle = baseArcCenter + t * spreadSpan;
      const sinBob = Math.sin(time * 3.4 + i * 1.25) * 3.4;
      const sx = rx + Math.cos(fanAngle) * (visualTier >= 1 ? 25.5 : 24);
      const sy = ry - 18 + Math.sin(fanAngle) * 14.5 + sinBob;

      const idleBladeAngle = fanAngle + Math.PI * 0.5;
      const targetBladeAngle = motion.swordAimAngle + Math.PI * 0.5;
      const finalAngle = lerpAngle(idleBladeAngle, targetBladeAngle, motion.swordAimBlend);

      ctx.save();
      ctx.translate(Math.round(sx), Math.round(sy));

      // Luminous Qi halo behind each guardian sword
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = appearance.auraPrimary;
      ctx.globalAlpha = (visualTier >= 1 ? 0.38 : 0.28) + motion.swordAimBlend * 0.32;
      ctx.beginPath();
      ctx.arc(0, 0, (visualTier >= 1 ? 8 : 7) + motion.swordAimBlend * 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.96;
      ctx.rotate(finalAngle);
      if (sprite) {
        ctx.drawImage(sprite, -6, -12);
      } else {
        ctx.fillStyle = appearance.weaponBladeColor;
        ctx.fillRect(-1.5, -10, 3, 13);
        ctx.fillStyle = appearance.weaponHiltColor;
        ctx.fillRect(-3.5, 2, 7, 2);
        ctx.fillRect(-1, 4, 2, 4);
      }
      // Kim Đan+: crisp razor-sharp glowing blade ridge & tip glint!
      if (visualTier >= 1) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = 0.82;
        ctx.fillRect(-0.5, -13, 1, 13);
        ctx.fillStyle = appearance.auraPrimary;
        ctx.globalAlpha = 0.65;
        ctx.fillRect(-1.5, -14, 3, 3);
      }
      ctx.restore();
    }
  }

  /**
   * Cửu Tiêu Lôi Điện (Lôi Tu) signature back regalia:
   * 3–4 luminous purple-gold Lôi Châu (Thunder Orbs) orbiting behind the back with crackling electric arcs!
   * Evolves at Kim Đan+ with brighter branching arcs bridging every orb!
   */
  private drawThunderOrbs(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    time: number,
    aimBlend: number,
    visualTier: number
  ): void {
    const orbCount = visualTier >= 2 ? 4 : 3;
    const orbPositions: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < orbCount; i++) {
      const span = orbCount === 4 ? 0.72 : 0.95;
      const ang =
        -Math.PI * 0.5 + (i - (orbCount - 1) / 2) * span + Math.sin(time * 2.4 + i * 2.1) * 0.16;
      const ox = rx + Math.cos(ang) * (22 + aimBlend * 3);
      const oy = ry - 20 + Math.sin(ang) * 12.5 + Math.cos(time * 4.2 + i * 2.1) * 2.5;
      orbPositions.push({ x: ox, y: oy });
    }

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // Crackling lightning arcs bridging the Thunder Orbs (enhanced multi-segment arcs at Kim Đan+!)
    for (let i = 0; i < orbCount; i++) {
      const a = orbPositions[i];
      const b = orbPositions[(i + 1) % orbCount];
      const m1x = a.x + (b.x - a.x) * 0.35 + Math.sin(time * 32 + i * 7) * (visualTier >= 1 ? 5.2 : 3.5);
      const m1y = a.y + (b.y - a.y) * 0.35 + Math.cos(time * 26 + i * 5) * (visualTier >= 1 ? 4.5 : 3);
      const m2x = a.x + (b.x - a.x) * 0.68 - Math.cos(time * 29 + i * 9) * (visualTier >= 1 ? 4.8 : 3);
      const m2y = a.y + (b.y - a.y) * 0.68 + Math.sin(time * 24 + i * 6) * (visualTier >= 1 ? 4.2 : 3);

      // Outer violet-blue electric corona
      ctx.strokeStyle = visualTier >= 1 ? '#38bdf8' : '#c084fc';
      ctx.lineWidth = visualTier >= 1 ? 2.4 : 1.5;
      ctx.globalAlpha = 0.68 + Math.sin(time * 22 + i) * 0.22;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(m1x, m1y);
      ctx.lineTo(m2x, m2y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // White lightning core at Kim Đan+
      if (visualTier >= 1) {
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.86;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(m1x, m1y);
        ctx.lineTo(m2x, m2y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    // Draw the Lôi Châu orbs (violet outer halo, gold ring, white core)
    for (let i = 0; i < orbCount; i++) {
      const o = orbPositions[i];
      ctx.fillStyle = '#a855f7';
      ctx.globalAlpha = visualTier >= 1 ? 0.52 : 0.42;
      ctx.beginPath();
      ctx.arc(o.x, o.y, visualTier >= 1 ? 8.2 : 7.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalAlpha = 0.95;
      ctx.fillStyle = '#7c3aed';
      ctx.beginPath();
      ctx.arc(o.x, o.y, 4.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(o.x, o.y, 4.8, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(Math.round(o.x - 1.5), Math.round(o.y - 1.5), 3, 3);
    }
    ctx.restore();
  }

  /**
   * Huyết Sát Đao Môn (Đao Tu) rising fiery embers behind shoulders (denser & blazing at Kim Đan+!).
   */
  private drawBladeEmbers(
    ctx: CanvasRenderingContext2D,
    rx: number,
    ry: number,
    time: number,
    visualTier: number
  ): void {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const emberCount = visualTier >= 2 ? 8 : visualTier >= 1 ? 6 : 4;
    for (let i = 0; i < emberCount; i++) {
      const phase = (time * (1.45 + (i % 3) * 0.18) + i / emberCount) % 1;
      const ex = rx + Math.sin(time * 3.4 + i * 2.1) * (visualTier >= 1 ? 17 : 14);
      const ey = ry - 6 - phase * (visualTier >= 1 ? 32 : 26);
      ctx.fillStyle = i % 3 === 0 ? '#fef08a' : i % 2 === 0 ? '#f97316' : '#ef4444';
      ctx.globalAlpha = (1 - phase) * (visualTier >= 1 ? 0.88 : 0.72);
      const sz = visualTier >= 1 && i % 3 === 0 ? 3 : 2.5;
      ctx.fillRect(Math.round(ex - sz * 0.5), Math.round(ey - sz * 0.5), sz, sz);
    }
    ctx.restore();
  }

  private drawSoftChain(
    ctx: CanvasRenderingContext2D,
    nodes: Vec2[],
    anchorX: number,
    anchorY: number,
    color: string,
    width: number,
    hitFlash: boolean
  ): void {
    const c = hitFlash ? '#ffffff' : color;
    for (let i = 1; i < nodes.length; i++) {
      const a = nodes[i - 1];
      const b = nodes[i];
      const segW = Math.max(2, width - (i - 1));
      const mx = Math.round(anchorX + (a.x + b.x) * 0.5 - segW / 2);
      const my = Math.round(anchorY + (a.y + b.y) * 0.5 - segW / 2);
      const bx = Math.round(anchorX + b.x - segW / 2);
      const by = Math.round(anchorY + b.y - segW / 2);
      ctx.fillStyle = c;
      ctx.fillRect(mx, my, segW, segW);
      ctx.fillRect(bx, by, segW, segW);
    }
  }

  private drawHairStyle(
    ctx: CanvasRenderingContext2D,
    headY: number,
    facing: Direction4,
    appearance: AppearanceConfig,
    hitFlash: boolean,
    isAwakened: boolean,
    time: number
  ): void {
    const hc = hitFlash ? '#ffffff' : appearance.hairColor;
    const hl = hitFlash
      ? '#ffffff'
      : isAwakened
        ? appearance.auraPrimary
        : appearance.hairHighlight;
    const orn = hitFlash ? '#ffffff' : appearance.hairOrnament;

    // Hair crown & bangs
    this.drawRect(ctx, -7, headY - 2, 14, 4, hc);
    this.drawRect(ctx, -7, headY, 2, 7, hc);
    this.drawRect(ctx, 5, headY, 2, 7, hc);
    if (facing === 'up') {
      this.drawRect(ctx, -6, headY, 12, 9, hc);
      this.drawRect(ctx, -4, headY + 2, 8, 2, hl);
    } else {
      this.drawRect(ctx, -4, headY - 1, 8, 2, hl);
    }

    // Ancient cloth hairband (Dải buộc tóc cổ trang)
    this.drawRect(ctx, -7, headY - 1, 14, 1, hitFlash ? '#ffffff' : appearance.ribbonColor);

    // Distinct hairstyle silhouette + ancient jade/gold hairpin (Trâm cài tóc)
    if (appearance.hairStyle === 'topknot_long') {
      this.drawRect(ctx, -3, headY - 6, 6, 4, hc);
      this.drawRect(ctx, -4, headY - 4, 8, 2, orn);
      // Crossed hairpin (trâm ngọc) extending past bun
      this.drawRect(ctx, -6, headY - 5, 12, 1, orn);
      if (!hitFlash) this.drawRect(ctx, 5, headY - 6, 2, 2, '#fef9c3');
    } else if (appearance.hairStyle === 'twin_ribbons') {
      this.drawRect(ctx, -6, headY - 5, 4, 3, hc);
      this.drawRect(ctx, 2, headY - 5, 4, 3, hc);
      this.drawRect(ctx, -6, headY - 3, 3, 2, orn);
      this.drawRect(ctx, 3, headY - 3, 3, 2, orn);
      this.drawRect(ctx, -7, headY - 4, 2, 1, appearance.ribbonColor);
      this.drawRect(ctx, 5, headY - 4, 2, 1, appearance.ribbonColor);
    } else if (appearance.hairStyle === 'wild_ponytail') {
      this.drawRect(ctx, -4, headY - 6, 8, 4, hc);
      this.drawRect(ctx, -2, headY - 7, 4, 2, orn);
      this.drawRect(ctx, -5, headY - 5, 10, 1, orn);
    } else {
      // crown_bun
      this.drawRect(ctx, -4, headY - 6, 8, 4, orn);
      this.drawRect(ctx, -2, headY - 7, 4, 2, hc);
      this.drawRect(ctx, -6, headY - 5, 12, 1, '#fef9c3');
    }

    // Awakened state: luminous Qi-infused hair rim sheen & floating sparks!
    if (isAwakened && !hitFlash) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = appearance.auraPrimary;
      ctx.globalAlpha = 0.55 + Math.sin(time * 12) * 0.2;
      ctx.fillRect(-7, headY - 2, 14, 2);
      ctx.fillRect(-4, headY - 6, 8, 2);
      ctx.fillStyle = '#ffffff';
      ctx.globalAlpha = 0.65;
      ctx.fillRect(-3, headY - 2, 6, 1);
      ctx.restore();
    }
  }

  private drawHeldWeapon(
    ctx: CanvasRenderingContext2D,
    handX: number,
    handY: number,
    angle: number,
    appearance: AppearanceConfig,
    hitFlash: boolean,
    visualTier: number,
    time: number,
    isAwakened: boolean
  ): void {
    ctx.save();
    ctx.translate(Math.round(handX), Math.round(handY));
    ctx.rotate(angle);

    // Lôi Tu: Crackling Lightning Focus Orb + Jade Talisman Rod in hand
    if (appearance.weaponKind === 'thunder_focus') {
      if (!hitFlash) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = '#a855f7';
        ctx.globalAlpha = visualTier >= 1 || isAwakened ? 0.7 : 0.55;
        ctx.beginPath();
        ctx.arc(6, 0, visualTier >= 1 ? 7.5 : 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = visualTier >= 1 ? '#67e8f9' : '#fde047';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(1, -3);
        ctx.lineTo(6, 1.5);
        ctx.lineTo(11, -2.5);
        ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = hitFlash ? '#ffffff' : '#facc15';
      ctx.fillRect(-3, -1, 7, 2);
      ctx.fillStyle = hitFlash ? '#ffffff' : '#e9d5ff';
      ctx.fillRect(4, -2, 4, 4);
      ctx.restore();
      return;
    }

    // Đao Tu: Prominent Blazing Great Blade (Thanh Đại Đao rực lửa) + orbiting embers at Kim Đan+!
    if (appearance.weaponKind === 'flame_greatsword') {
      if (!hitFlash) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = visualTier >= 1 || isAwakened ? 0.68 : 0.52;
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(2, -6, 23, 10);
        ctx.fillStyle = '#fb923c';
        ctx.fillRect(5, -4, 19, 6);
        // Kim Đan+: flickering ember sparks radiating around the Great Blade!
        if (visualTier >= 1 || isAwakened) {
          for (let k = 0; k < 4; k++) {
            const sp = (time * 3.2 + k * 0.25) % 1;
            const ex = 6 + sp * 18;
            const ey = Math.sin(time * 9 + k * 2.3) * 6;
            ctx.fillStyle = k % 2 === 0 ? '#fef08a' : '#fb923c';
            ctx.globalAlpha = (1 - sp) * 0.9;
            ctx.fillRect(Math.round(ex), Math.round(ey), 2, 2);
          }
        }
        ctx.restore();
      }
      // Heavy wrapped handle & iron-gold guard
      ctx.fillStyle = hitFlash ? '#ffffff' : '#292524';
      ctx.fillRect(-6, -1.5, 7, 3);
      ctx.fillStyle = hitFlash ? '#ffffff' : '#facc15';
      ctx.fillRect(0, -5, 3, 10);
      // Broad curved crimson-iron Great Blade (Đại Đao)
      ctx.fillStyle = hitFlash ? '#ffffff' : '#450a0a';
      ctx.fillRect(3, -3.5, 19, 7);
      ctx.fillStyle = hitFlash ? '#ffffff' : '#dc2626';
      ctx.fillRect(3, -3, 18, 6);
      // Fiery glowing serrated cutting edge!
      ctx.fillStyle = hitFlash ? '#ffffff' : '#f97316';
      ctx.fillRect(4, -4.5, 18, 3);
      ctx.fillRect(20, -3.5, 5, 4);
      if (!hitFlash) {
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(5, -4, 17, 1.5);
        ctx.fillRect(22, -2.5, 3, 1.5);
      }
      ctx.restore();
      return;
    }

    // Subtle Qi edge glow (Kiếm Tu & Sword variants)
    if (!hitFlash) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = visualTier >= 1 || isAwakened ? 0.62 : 0.45;
      ctx.fillStyle = appearance.weaponGlowColor;
      ctx.fillRect(2, -3.5, visualTier >= 1 ? 19 : 17, 7);
      ctx.restore();
    }

    // Hilt & Crossguard
    ctx.fillStyle = hitFlash ? '#ffffff' : '#78350f';
    ctx.fillRect(-4, -1, 5, 2);
    ctx.fillStyle = hitFlash ? '#ffffff' : appearance.weaponHiltColor;
    ctx.fillRect(0, -3.5, 2.5, 7);

    // Blade shape varies slightly by weaponKind
    ctx.fillStyle = hitFlash ? '#ffffff' : appearance.weaponBladeColor;
    if (appearance.weaponKind === 'crimson_blade' || appearance.weaponKind === 'frost_saber') {
      ctx.fillRect(2, -2, 14, 3.5);
      ctx.fillRect(16, -1.5, 3, 2);
    } else if (appearance.weaponKind === 'golden_immortal') {
      ctx.fillRect(2, -2, 16, 4);
      ctx.fillRect(18, -1, 3, 2);
    } else {
      ctx.fillRect(2, -1.5, 15, 3);
      ctx.fillRect(17, -1, 3, 2);
    }

    // Inner bright ridge
    if (!hitFlash) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(3, -0.5, 13, 1);
    }
    ctx.restore();
  }

  private drawRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    color: string
  ): void {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
}
