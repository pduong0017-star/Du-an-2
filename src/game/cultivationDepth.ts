import type {
  KimDanGrade,
  ManualId,
  ManualQuality,
  PlayableZoneId,
  SpiritRootId,
  Vec2,
} from './types';

// ============================================================================
// 1. REALM PRIVILEGES & RISKY BREAKTHROUGH RULES
// ============================================================================

export const BREAKTHROUGH_PILL_COST = 25;
export const ENV_RESIST_PILL_COST = 20;
export const SPIRIT_ROOT_WASH_COST = 20;
export const NASCENT_SOUL_COOLDOWN = 60;
export const NASCENT_SOUL_DURATION = 3.5;
export const NASCENT_SOUL_REBIRTH_HP_RATIO = 0.4;
export const QI_DEVIATION_DURATION = 18;
export const QI_DEVIATION_TUVI_LOSS_RATIO = 0.15;
export const ENV_RESIST_BUFF_DURATION = 90;

export const SECRET_REALM_SIZE = 1400;
export const RIFT_SPAWN_MIN_INTERVAL = 90;
export const RIFT_SPAWN_MAX_INTERVAL = 120;
export const RIFT_DURATION = 60;
export const RELIC_EXPLORE_DURATION = 1.5;
export const RELIC_RESPAWN_SECONDS = 90;

export interface RealmPrivilegeInfo {
  level: number;
  name: string;
  shortName: string;
  headline: string;
  perks: string[];
  accentColor: string;
}

export const REALM_PRIVILEGES: RealmPrivilegeInfo[] = [
  {
    level: 0,
    name: 'Luyện Khí Kỳ',
    shortName: 'Luyện Khí',
    headline: 'Nhập Môn Tu Đạo',
    perks: ['Chiêu cơ bản & Chiêu 1, Chiêu 3 môn phái', 'Di chuyển bộ · Chưa mở Ngự Kiếm & Pháp Tướng'],
    accentColor: '#5eead4',
  },
  {
    level: 1,
    name: 'Trúc Cơ Kỳ',
    shortName: 'Trúc Cơ',
    headline: 'Ngự Kiếm Đạp Không',
    perks: ['Mở khóa Ngự Kiếm Phi Hành vượt sông/đảo', '+22% tầm đánh cơ bản & phạm vi chiêu thức', 'Mở khóa Chiêu 2 môn phái'],
    accentColor: '#38bdf8',
  },
  {
    level: 2,
    name: 'Kim Đan Kỳ',
    shortName: 'Kim Đan',
    headline: 'Ngưng Tụ Kim Đan Định Phẩm',
    perks: ['Định phẩm Kim Đan (Hạ / Trung / Thượng / Cực Phẩm)', 'Phẩm chất cao tăng mạnh chỉ số, màu hào quang & cỡ chiêu thức', 'Mở khóa Lãnh Địa Môn Phái'],
    accentColor: '#facc15',
  },
  {
    level: 3,
    name: 'Nguyên Anh Kỳ',
    shortName: 'Nguyên Anh',
    headline: 'Nguyên Anh Xuất Khiếu',
    perks: ['Nội tại hồi chiêu 60s: Khi HP về 0, Nguyên Anh bay thoát miễn thương 3.5s', 'Hết 3.5s tự tái tạo thân xác với 40% HP ngay tại chỗ'],
    accentColor: '#c084fc',
  },
  {
    level: 4,
    name: 'Hóa Thần · Tiên Lộ',
    shortName: 'Hóa Thần+',
    headline: 'Pháp Tướng Thiên Địa & Uy Áp',
    perks: ['Mở khóa Pháp Tướng Thiên Địa khi thi triển Tuyệt Kỹ', 'Uy Áp Cảnh Giới: Quái thấp hơn 2 đại cảnh giới bị làm chậm 35% & run sợ'],
    accentColor: '#fb7185',
  },
];

export interface KimDanGradeConfig {
  grade: KimDanGrade;
  name: string;
  shortName: string;
  statBonusMult: number; // additive bonus to HP, MP, ATK
  skillScaleMult: number; // projectile/slash visual & radius scale
  auraColor: string;
  secondaryColor: string;
  badgeClass: string;
}

export const KIM_DAN_GRADES: Record<KimDanGrade, KimDanGradeConfig> = {
  ha: {
    grade: 'ha',
    name: 'Hạ Phẩm Kim Đan',
    shortName: 'Hạ Phẩm',
    statBonusMult: 0.08,
    skillScaleMult: 1.0,
    auraColor: '#94a3b8',
    secondaryColor: '#e2e8f0',
    badgeClass: 'bg-slate-800/90 border-slate-400/60 text-slate-200',
  },
  trung: {
    grade: 'trung',
    name: 'Trung Phẩm Kim Đan',
    shortName: 'Trung Phẩm',
    statBonusMult: 0.16,
    skillScaleMult: 1.12,
    auraColor: '#38bdf8',
    secondaryColor: '#bae6fd',
    badgeClass: 'bg-sky-950/90 border-sky-400/70 text-sky-200',
  },
  thuong: {
    grade: 'thuong',
    name: 'Thượng Phẩm Kim Đan',
    shortName: 'Thượng Phẩm',
    statBonusMult: 0.28,
    skillScaleMult: 1.24,
    auraColor: '#facc15',
    secondaryColor: '#fef08a',
    badgeClass: 'bg-amber-950/90 border-amber-300/80 text-amber-200',
  },
  cuc: {
    grade: 'cuc',
    name: 'Cực Phẩm Cửu Khiếu Kim Đan',
    shortName: 'Cực Phẩm',
    statBonusMult: 0.42,
    skillScaleMult: 1.38,
    auraColor: '#f43f5e',
    secondaryColor: '#fde047',
    badgeClass: 'bg-rose-950/90 border-yellow-300 text-yellow-200',
  },
};

export function canUseFlight(realmLevel: number, hasAscended: boolean): boolean {
  return realmLevel >= 1 || hasAscended;
}

export function getSkillReachMultiplier(realmLevel: number, kimDanGrade: KimDanGrade | null): number {
  const realmBonus = realmLevel >= 1 ? 1.22 : 1.0;
  const danBonus = kimDanGrade && realmLevel >= 2 ? KIM_DAN_GRADES[kimDanGrade].skillScaleMult : 1.0;
  return Number((realmBonus * (0.65 + danBonus * 0.35)).toFixed(3));
}

export function hasNascentSoulEscape(realmLevel: number, hasAscended: boolean): boolean {
  return realmLevel >= 3 || hasAscended;
}

export function hasDharmaAvatarUnlocked(realmLevel: number, hasAscended: boolean): boolean {
  return realmLevel >= 4 || hasAscended;
}

export function hasRealmSuppressionAura(realmLevel: number, hasAscended: boolean): boolean {
  return realmLevel >= 4 || hasAscended;
}

/**
 * Zone baseline monster realm level (0 = Luyện Khí, 1 = Trúc Cơ, 2 = Kim Đan, ...).
 */
export function getZoneMonsterRealmLevel(zoneId: PlayableZoneId): number {
  switch (zoneId) {
    case 'thanh_van_chau':
      return 0;
    case 'huyen_bang_coc':
      return 1;
    case 'xich_hoa_hoang_mac':
      return 2;
    case 'van_doc_dam_lay':
      return 3;
    case 'loi_minh_son_mach':
      return 4;
    case 'u_minh_co_thanh':
      return 5;
    case 'dang_tien_dai':
      return 6;
    case 'nam_thien_tien_vuc':
      return 7;
  }
}

/**
 * Effective cultivator realm tier (0..4 lower realms, 6 if Tán Tiên ascended).
 */
export function getEffectiveCultivatorRealm(realmLevel: number, hasAscended: boolean): number {
  return hasAscended ? Math.max(6, realmLevel + 2) : realmLevel;
}

/**
 * Pure rule: Hóa Thần+ (or Tán Tiên) suppresses normal monsters at least 2 major realms weaker
 * within 210px -> slows them by 35% and displays fear icon.
 */
export function shouldSuppressEnemy(
  playerRealmLevel: number,
  hasAscended: boolean,
  enemyRealmLevel: number,
  isBoss: boolean,
  isElite: boolean,
  distance: number
): boolean {
  if (isBoss || isElite) return false;
  if (!hasRealmSuppressionAura(playerRealmLevel, hasAscended)) return false;
  if (distance > 215) return false;
  const effRealm = getEffectiveCultivatorRealm(playerRealmLevel, hasAscended);
  return effRealm - enemyRealmLevel >= 2;
}

/**
 * Computes breakthrough success percentage (0..100).
 * Base 60%, +25% per Đan Phá Cảnh (up to 2 pills), + small Khí Vận shift.
 */
export function computeBreakthroughChance(
  currentRealmLevel: number,
  pillsUsed: number,
  luck: number
): number {
  const clampedPills = Math.max(0, Math.min(2, Math.floor(pillsUsed)));
  const clampedLuck = clampLuck(luck);
  // Base 62% for Luyện Khí->Trúc Cơ, 60% for Kim Đan, 56% for Nguyên Anh, 52% for Hóa Thần
  const base =
    currentRealmLevel <= 0 ? 62 : currentRealmLevel === 1 ? 60 : currentRealmLevel === 2 ? 56 : 52;
  const luckBonus = Math.round((clampedLuck - 50) * 0.22); // -11% to +11%
  const pillBonus = clampedPills * 25;
  return Math.max(25, Math.min(100, base + luckBonus + pillBonus));
}

/**
 * Pure rule: determines Kim Đan grade upon reaching Kim Đan Kỳ.
 */
export function determineKimDanGrade(
  pillsUsed: number,
  luck: number,
  defeatedHeartDemon: boolean,
  roll01 = 0.5
): KimDanGrade {
  const score =
    clampLuck(luck) * 0.65 +
    Math.min(2, Math.max(0, pillsUsed)) * 22 +
    (defeatedHeartDemon ? 24 : 0) +
    (roll01 - 0.5) * 20;
  if (score >= 92) return 'cuc';
  if (score >= 70) return 'thuong';
  if (score >= 48) return 'trung';
  return 'ha';
}

/**
 * Pure rule: chance (0..1) of triggering Tâm Ma Kiếp on major breakthroughs (to Kim Đan / Nguyên Anh / Hóa Thần).
 */
export function getHeartDemonChance(currentRealmLevel: number): number {
  if (currentRealmLevel < 1) return 0; // Trúc Cơ does not spawn Heart Demon
  if (currentRealmLevel === 1) return 0.45; // -> Kim Đan
  if (currentRealmLevel === 2) return 0.62; // -> Nguyên Anh
  return 0.78; // -> Hóa Thần
}

/**
 * Pure rule: calculates Qi Deviation Tu Vi loss (-15% of current Tu Vi bar).
 */
export function computeQiDeviationTuViAfterFail(currentTuVi: number, tuViRequired: number): number {
  const loss = Math.max(5, Math.round(Math.max(currentTuVi, tuViRequired) * QI_DEVIATION_TUVI_LOSS_RATIO));
  return Math.max(0, Math.round(currentTuVi - loss));
}

// ============================================================================
// 2. SPIRIT ROOTS (LINH CĂN) & LUCK (KHÍ VẬN)
// ============================================================================

export type SpiritRootRarity = 'ngu_hanh' | 'bien_di' | 'hon_don';

export interface SpiritRootConfig {
  id: SpiritRootId;
  name: string;
  rarity: SpiritRootRarity;
  rarityLabel: string;
  color: string;
  accentBg: string;
  qiAbsorptionMult: number; // multiplies meditate & Tu Vi gains
  attackMultBonus: number;
  hpMultBonus: number;
  mpMultBonus: number;
  critDamageBonus: number;
  armorBonus: number;
  luckBonus: number;
  slowOnHit: boolean;
  description: string;
}

export const SPIRIT_ROOT_LIST: SpiritRootId[] = [
  'kim',
  'moc',
  'thuy',
  'hoa',
  'tho',
  'kiem',
  'loi',
  'bang',
  'hon_don',
];

export const SPIRIT_ROOTS: Record<SpiritRootId, SpiritRootConfig> = {
  kim: {
    id: 'kim',
    name: 'Kim Linh Căn',
    rarity: 'ngu_hanh',
    rarityLabel: 'Ngũ Hành',
    color: '#fbbf24',
    accentBg: 'bg-amber-950/80 border-amber-400/60 text-amber-200',
    qiAbsorptionMult: 1.08,
    attackMultBonus: 0.12,
    hpMultBonus: 0,
    mpMultBonus: 0,
    critDamageBonus: 0.08,
    armorBonus: 0.04,
    luckBonus: 0,
    slowOnHit: false,
    description: '+8% hấp thụ linh khí · +12% sát thương sắc bén & +4% giáp.',
  },
  moc: {
    id: 'moc',
    name: 'Mộc Linh Căn',
    rarity: 'ngu_hanh',
    rarityLabel: 'Ngũ Hành',
    color: '#34d399',
    accentBg: 'bg-emerald-950/80 border-emerald-400/60 text-emerald-200',
    qiAbsorptionMult: 1.12,
    attackMultBonus: 0.04,
    hpMultBonus: 0.15,
    mpMultBonus: 0.05,
    critDamageBonus: 0,
    armorBonus: 0,
    luckBonus: 4,
    slowOnHit: false,
    description: '+12% hấp thụ linh khí · +15% Sinh Lực tối đa & +4 Khí Vận.',
  },
  thuy: {
    id: 'thuy',
    name: 'Thủy Linh Căn',
    rarity: 'ngu_hanh',
    rarityLabel: 'Ngũ Hành',
    color: '#38bdf8',
    accentBg: 'bg-sky-950/80 border-sky-400/60 text-sky-200',
    qiAbsorptionMult: 1.12,
    attackMultBonus: 0.05,
    hpMultBonus: 0.04,
    mpMultBonus: 0.2,
    critDamageBonus: 0,
    armorBonus: 0,
    luckBonus: 2,
    slowOnHit: false,
    description: '+12% hấp thụ linh khí · +20% Linh Lực tối đa & hồi phục dồi dào.',
  },
  hoa: {
    id: 'hoa',
    name: 'Hỏa Linh Căn',
    rarity: 'ngu_hanh',
    rarityLabel: 'Ngũ Hành',
    color: '#f97316',
    accentBg: 'bg-orange-950/80 border-orange-400/60 text-orange-200',
    qiAbsorptionMult: 1.1,
    attackMultBonus: 0.14,
    hpMultBonus: 0,
    mpMultBonus: 0,
    critDamageBonus: 0.18,
    armorBonus: 0,
    luckBonus: 0,
    slowOnHit: false,
    description: '+10% hấp thụ linh khí · +14% sát thương & +18% sát thương Bạo Kích.',
  },
  tho: {
    id: 'tho',
    name: 'Thổ Linh Căn',
    rarity: 'ngu_hanh',
    rarityLabel: 'Ngũ Hành',
    color: '#d97706',
    accentBg: 'bg-stone-900/90 border-amber-500/55 text-amber-200',
    qiAbsorptionMult: 1.06,
    attackMultBonus: 0.04,
    hpMultBonus: 0.18,
    mpMultBonus: 0,
    critDamageBonus: 0,
    armorBonus: 0.14,
    luckBonus: 2,
    slowOnHit: false,
    description: '+6% hấp thụ linh khí · +18% Sinh Lực & +14% giáp kiên cố.',
  },
  kiem: {
    id: 'kiem',
    name: 'Kiếm Linh Căn',
    rarity: 'bien_di',
    rarityLabel: 'Biến Dị Hiếm',
    color: '#2dd4bf',
    accentBg: 'bg-teal-950/90 border-teal-300/80 text-teal-100',
    qiAbsorptionMult: 1.24,
    attackMultBonus: 0.2,
    hpMultBonus: 0.06,
    mpMultBonus: 0.06,
    critDamageBonus: 0.16,
    armorBonus: 0,
    luckBonus: 6,
    slowOnHit: false,
    description: 'Biến dị cực hiếm: +24% hấp thụ linh khí · +20% sát thương & +16% Bạo Kích.',
  },
  loi: {
    id: 'loi',
    name: 'Lôi Linh Căn',
    rarity: 'bien_di',
    rarityLabel: 'Biến Dị Hiếm',
    color: '#c084fc',
    accentBg: 'bg-violet-950/90 border-violet-300/80 text-violet-100',
    qiAbsorptionMult: 1.25,
    attackMultBonus: 0.22,
    hpMultBonus: 0.04,
    mpMultBonus: 0.14,
    critDamageBonus: 0.14,
    armorBonus: 0,
    luckBonus: 5,
    slowOnHit: false,
    description: 'Biến dị thiên lôi: +25% hấp thụ linh khí · +22% sát thương & +14% Linh Lực.',
  },
  bang: {
    id: 'bang',
    name: 'Băng Linh Căn',
    rarity: 'bien_di',
    rarityLabel: 'Biến Dị Hiếm',
    color: '#7dd3fc',
    accentBg: 'bg-cyan-950/90 border-cyan-300/80 text-cyan-100',
    qiAbsorptionMult: 1.22,
    attackMultBonus: 0.15,
    hpMultBonus: 0.08,
    mpMultBonus: 0.16,
    critDamageBonus: 0.1,
    armorBonus: 0.06,
    luckBonus: 6,
    slowOnHit: true,
    description: 'Biến dị hàn băng: +22% hấp thụ linh khí · Đòn đánh làm chậm yêu thú 20%.',
  },
  hon_don: {
    id: 'hon_don',
    name: 'Hỗn Độn Linh Căn',
    rarity: 'hon_don',
    rarityLabel: 'Thái Cổ Chí Tôn',
    color: '#fde047',
    accentBg: 'bg-gradient-to-r from-violet-950/90 via-amber-950/90 to-rose-950/90 border-yellow-300 text-yellow-100',
    qiAbsorptionMult: 1.38,
    attackMultBonus: 0.24,
    hpMultBonus: 0.2,
    mpMultBonus: 0.2,
    critDamageBonus: 0.2,
    armorBonus: 0.1,
    luckBonus: 15,
    slowOnHit: true,
    description: 'Thiên đạo chí bảo: +38% hấp thụ linh khí · +24% công · +20% HP/MP · +15 Khí Vận!',
  },
};

export function getSpiritRootConfig(id: SpiritRootId): SpiritRootConfig {
  return SPIRIT_ROOTS[id] ?? SPIRIT_ROOTS.kiem;
}

export function clampLuck(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.max(1, Math.min(100, Math.round(value)));
}

/**
 * Rolls a weighted random Spirit Root & base Luck (30..92).
 */
export function rollSpiritRootAndLuck(rollRoot = Math.random(), rollLuck = Math.random()): {
  spiritRoot: SpiritRootId;
  baseLuck: number;
} {
  // 58% Ngũ Hành, 35% Biến Dị (Kiếm/Lôi/Băng), 7% Hỗn Độn
  let spiritRoot: SpiritRootId = 'kim';
  if (rollRoot < 0.12) spiritRoot = 'kim';
  else if (rollRoot < 0.24) spiritRoot = 'moc';
  else if (rollRoot < 0.36) spiritRoot = 'thuy';
  else if (rollRoot < 0.47) spiritRoot = 'hoa';
  else if (rollRoot < 0.58) spiritRoot = 'tho';
  else if (rollRoot < 0.7) spiritRoot = 'kiem';
  else if (rollRoot < 0.82) spiritRoot = 'loi';
  else if (rollRoot < 0.93) spiritRoot = 'bang';
  else spiritRoot = 'hon_don';

  const baseLuck = clampLuck(35 + Math.floor(rollLuck * 56));
  return { spiritRoot, baseLuck };
}

// ============================================================================
// 3. NGỌC GIẢN BÍ KÍP / TÂM PHÁP (12 MANUALS · 3 EQUIP SLOTS)
// ============================================================================

export const MAX_EQUIPPED_MANUALS = 3;

export interface ManualConfig {
  id: ManualId;
  name: string;
  quality: ManualQuality;
  qualityLabel: string;
  color: string;
  badgeClass: string;
  shortEffect: string;
  description: string;
  // Gameplay modifiers
  lifestealRatio?: number;
  extraProjectiles?: number;
  dashCdReduction?: number;
  moveSpeedBonus?: number;
  armorBonus?: number;
  thornsRatio?: number;
  luckBonus?: number;
  lightningProcChance?: number;
  meditateMultBonus?: number;
  mpCostReduction?: number;
  mpRegenBonus?: number;
  critChanceBonus?: number;
  critDamageBonus?: number;
  maxHpBonus?: number;
  attackBonus?: number;
  hpRegenPctPerSec?: number;
  daoIntentGainBonus?: number;
  gatherSpeedBonus?: number;
  stoneDropBonus?: number;
}

export const QUALITY_META: Record<
  ManualQuality,
  { label: string; color: string; badgeClass: string; order: number }
> = {
  hoang: {
    label: 'Hoàng Giai',
    color: '#d6d3d1',
    badgeClass: 'bg-stone-800/90 border-stone-400/60 text-stone-200',
    order: 1,
  },
  huyen: {
    label: 'Huyền Giai',
    color: '#38bdf8',
    badgeClass: 'bg-sky-950/90 border-sky-400/70 text-sky-200',
    order: 2,
  },
  dia: {
    label: 'Địa Giai',
    color: '#c084fc',
    badgeClass: 'bg-violet-950/90 border-violet-400/75 text-violet-200',
    order: 3,
  },
  thien: {
    label: 'Thiên Giai',
    color: '#facc15',
    badgeClass: 'bg-amber-950/90 border-amber-300/85 text-amber-200',
    order: 4,
  },
  tien: {
    label: 'Tiên Giai',
    color: '#fb7185',
    badgeClass: 'bg-rose-950/90 border-yellow-300 text-yellow-200',
    order: 5,
  },
};

export const MANUAL_CATALOG: Record<ManualId, ManualConfig> = {
  thanh_tam_phap: {
    id: 'thanh_tam_phap',
    name: 'Thanh Tâm Tụ Linh Quyết',
    quality: 'hoang',
    qualityLabel: 'Hoàng Giai',
    color: '#d6d3d1',
    badgeClass: QUALITY_META.hoang.badgeClass,
    shortEffect: '+40% Tu Vi Tọa Thiền',
    description: 'Tĩnh tâm điều tức: +40% tốc độ Tọa Thiền hấp thụ Tu Vi và giải trừ Tẩu Hỏa Nhập Ma nhanh gấp đôi.',
    meditateMultBonus: 0.4,
  },
  bach_thao_linh_kinh: {
    id: 'bach_thao_linh_kinh',
    name: 'Bách Thảo Linh Kinh',
    quality: 'hoang',
    qualityLabel: 'Hoàng Giai',
    color: '#34d399',
    badgeClass: QUALITY_META.hoang.badgeClass,
    shortEffect: 'Thu thập x2 tốc độ · +25% Linh Thạch',
    description: 'Tinh thông dược lý địa mạch: Thu thập Linh Thảo/Khoáng nhanh gấp đôi và nhận thêm +25% Linh Thạch.',
    gatherSpeedBonus: 1.0,
    stoneDropBonus: 0.25,
  },
  thien_van_quyet: {
    id: 'thien_van_quyet',
    name: 'Thiên Vận Quyết',
    quality: 'huyen',
    qualityLabel: 'Huyền Giai',
    color: '#38bdf8',
    badgeClass: QUALITY_META.huyen.badgeClass,
    shortEffect: '+25 Khí Vận',
    description: 'Cảm ứng thiên cơ: +25 Khí Vận, tăng mạnh tỷ lệ gặp Kỳ Ngộ đại cát, rơi Bí Kíp hiếm và Kim Đan phẩm cao.',
    luckBonus: 25,
  },
  thuan_anh_bo: {
    id: 'thuan_anh_bo',
    name: 'Thuấn Ảnh Bộ',
    quality: 'huyen',
    qualityLabel: 'Huyền Giai',
    color: '#5eead4',
    badgeClass: QUALITY_META.huyen.badgeClass,
    shortEffect: '-35% hồi Thuấn Bộ · +10% Tốc',
    description: 'Thân pháp ảo ảnh: Giảm 35% hồi chiêu Thuấn Bộ và tăng +10% tốc độ di chuyển cơ bản.',
    dashCdReduction: 0.35,
    moveSpeedBonus: 0.1,
  },
  thi_huyet_tam_kinh: {
    id: 'thi_huyet_tam_kinh',
    name: 'Thị Huyết Tâm Kinh',
    quality: 'dia',
    qualityLabel: 'Địa Giai',
    color: '#fb7185',
    badgeClass: QUALITY_META.dia.badgeClass,
    shortEffect: 'Hút 8% HP theo sát thương',
    description: 'Huyết sát luyện tâm: Chuyển hóa 8% sát thương gây lên yêu thú & Boss thành Sinh Lực hồi phục trực tiếp.',
    lifestealRatio: 0.08,
  },
  cuong_loi_tam_phap: {
    id: 'cuong_loi_tam_phap',
    name: 'Cuồng Lôi Tâm Pháp',
    quality: 'dia',
    qualityLabel: 'Địa Giai',
    color: '#c084fc',
    badgeClass: QUALITY_META.dia.badgeClass,
    shortEffect: '20% đánh thường giáng Thiên Lôi',
    description: 'Dẫn lôi nhập thể: Đòn đánh thường có 20% tỷ lệ giáng 1 tia sét phụ gây sát thương lan quanh mục tiêu.',
    lightningProcChance: 0.2,
  },
  bat_diet_kim_than: {
    id: 'bat_diet_kim_than',
    name: 'Bất Diệt Kim Thân',
    quality: 'dia',
    qualityLabel: 'Địa Giai',
    color: '#fbbf24',
    badgeClass: QUALITY_META.dia.badgeClass,
    shortEffect: '+25% Giáp · Phản 20% ST',
    description: 'Kim thân bất hoại: Giảm 25% sát thương nhận vào và phản ngược 20% sát thương lại kẻ tấn công.',
    armorBonus: 0.25,
    thornsRatio: 0.2,
  },
  van_kiem_quyet: {
    id: 'van_kiem_quyet',
    name: 'Vạn Kiếm Quyết',
    quality: 'thien',
    qualityLabel: 'Thiên Giai',
    color: '#facc15',
    badgeClass: QUALITY_META.thien.badgeClass,
    shortEffect: '+2 Phi Kiếm / Tia Sét chiêu thức',
    description: 'Kiếm ý ngút trời: Tăng thêm +2 phi kiếm / lôi cầu / kiếm vũ khi thi triển Chiêu 1 và Chiêu 2.',
    extraProjectiles: 2,
    attackBonus: 0.08,
  },
  cuu_chuyen_linh_quyet: {
    id: 'cuu_chuyen_linh_quyet',
    name: 'Cửu Chuyển Linh Quyết',
    quality: 'thien',
    qualityLabel: 'Thiên Giai',
    color: '#38bdf8',
    badgeClass: QUALITY_META.thien.badgeClass,
    shortEffect: '-25% tốn MP · +25% Hồi MP',
    description: 'Linh hải cửu chuyển: Giảm 25% tiêu hao Linh Lực mọi chiêu thức và tăng +25% tốc độ hồi Linh Lực.',
    mpCostReduction: 0.25,
    mpRegenBonus: 0.25,
  },
  thien_sat_kiem_y: {
    id: 'thien_sat_kiem_y',
    name: 'Thiên Sát Kiếm Ý',
    quality: 'thien',
    qualityLabel: 'Thiên Giai',
    color: '#f97316',
    badgeClass: QUALITY_META.thien.badgeClass,
    shortEffect: '+14% Bạo Kích · +35% ST Bạo',
    description: 'Sát ý lăng lệ: Tăng +14% tỷ lệ Bạo Kích và +35% sát thương khi đòn đánh bạo kích.',
    critChanceBonus: 0.14,
    critDamageBonus: 0.35,
  },
  thai_co_than_ma_the: {
    id: 'thai_co_than_ma_the',
    name: 'Thái Cổ Thần Ma Thể',
    quality: 'tien',
    qualityLabel: 'Tiên Giai',
    color: '#fb7185',
    badgeClass: QUALITY_META.tien.badgeClass,
    shortEffect: '+30% HP · +18% Công · Hồi HP/s',
    description: 'Tiên giai luyện thể: +30% Sinh Lực tối đa, +18% toàn sát thương và tự hồi 1.5% HP mỗi giây.',
    maxHpBonus: 0.3,
    attackBonus: 0.18,
    hpRegenPctPerSec: 0.015,
  },
  hon_don_tien_kinh: {
    id: 'hon_don_tien_kinh',
    name: 'Hỗn Độn Tiên Kinh',
    quality: 'tien',
    qualityLabel: 'Tiên Giai',
    color: '#fde047',
    badgeClass: QUALITY_META.tien.badgeClass,
    shortEffect: '+22% Công · +18 Khí Vận · +45% Đạo Ý',
    description: 'Tiên kinh thái cổ: +22% toàn sát thương, +18 Khí Vận và tích tụ Đạo Ý Tuyệt Kỹ nhanh hơn +45%.',
    attackBonus: 0.22,
    luckBonus: 18,
    daoIntentGainBonus: 0.45,
  },
};

export const ALL_MANUAL_IDS: ManualId[] = Object.keys(MANUAL_CATALOG) as ManualId[];

export interface AggregatedManualEffects {
  lifestealRatio: number;
  extraProjectiles: number;
  dashCdMult: number;
  moveSpeedBonus: number;
  armorReduction: number; // 0..0.6
  thornsRatio: number;
  luckBonus: number;
  lightningProcChance: number;
  meditateMultBonus: number;
  mpCostMult: number;
  mpRegenBonus: number;
  critChanceBonus: number;
  critDamageBonus: number;
  maxHpBonus: number;
  attackBonus: number;
  hpRegenPctPerSec: number;
  daoIntentGainBonus: number;
  gatherSpeedMult: number;
  stoneDropBonus: number;
}

export function aggregateManualEffects(equipped: ManualId[]): AggregatedManualEffects {
  const unique = Array.from(new Set(equipped)).slice(0, MAX_EQUIPPED_MANUALS);
  let lifestealRatio = 0;
  let extraProjectiles = 0;
  let dashCdReduction = 0;
  let moveSpeedBonus = 0;
  let armorReduction = 0;
  let thornsRatio = 0;
  let luckBonus = 0;
  let lightningProcChance = 0;
  let meditateMultBonus = 0;
  let mpCostReduction = 0;
  let mpRegenBonus = 0;
  let critChanceBonus = 0;
  let critDamageBonus = 0;
  let maxHpBonus = 0;
  let attackBonus = 0;
  let hpRegenPctPerSec = 0;
  let daoIntentGainBonus = 0;
  let gatherSpeedBonus = 0;
  let stoneDropBonus = 0;

  for (const id of unique) {
    const m = MANUAL_CATALOG[id];
    if (!m) continue;
    lifestealRatio += m.lifestealRatio ?? 0;
    extraProjectiles += m.extraProjectiles ?? 0;
    dashCdReduction += m.dashCdReduction ?? 0;
    moveSpeedBonus += m.moveSpeedBonus ?? 0;
    armorReduction += m.armorBonus ?? 0;
    thornsRatio += m.thornsRatio ?? 0;
    luckBonus += m.luckBonus ?? 0;
    lightningProcChance += m.lightningProcChance ?? 0;
    meditateMultBonus += m.meditateMultBonus ?? 0;
    mpCostReduction += m.mpCostReduction ?? 0;
    mpRegenBonus += m.mpRegenBonus ?? 0;
    critChanceBonus += m.critChanceBonus ?? 0;
    critDamageBonus += m.critDamageBonus ?? 0;
    maxHpBonus += m.maxHpBonus ?? 0;
    attackBonus += m.attackBonus ?? 0;
    hpRegenPctPerSec += m.hpRegenPctPerSec ?? 0;
    daoIntentGainBonus += m.daoIntentGainBonus ?? 0;
    gatherSpeedBonus += m.gatherSpeedBonus ?? 0;
    stoneDropBonus += m.stoneDropBonus ?? 0;
  }

  return {
    lifestealRatio,
    extraProjectiles,
    dashCdMult: Math.max(0.45, 1 - dashCdReduction),
    moveSpeedBonus,
    armorReduction: Math.min(0.6, armorReduction),
    thornsRatio,
    luckBonus,
    lightningProcChance: Math.min(0.6, lightningProcChance),
    meditateMultBonus,
    mpCostMult: Math.max(0.55, 1 - mpCostReduction),
    mpRegenBonus,
    critChanceBonus,
    critDamageBonus,
    maxHpBonus,
    attackBonus,
    hpRegenPctPerSec,
    daoIntentGainBonus,
    gatherSpeedMult: 1 + gatherSpeedBonus,
    stoneDropBonus,
  };
}

/**
 * Picks a weighted Bí Kíp drop biased toward unowned manuals & boosted by Luck (Khí Vận).
 */
export function rollManualDrop(
  owned: ManualId[],
  luck: number,
  preferHighTier = false,
  roll01 = Math.random()
): ManualId {
  const unowned = ALL_MANUAL_IDS.filter((id) => !owned.includes(id));
  const pool = unowned.length > 0 ? unowned : ALL_MANUAL_IDS;
  const luckNorm = clampLuck(luck) / 100;

  const weighted = pool.map((id) => {
    const q = MANUAL_CATALOG[id].quality;
    let w = 1;
    if (q === 'hoang') w = preferHighTier ? 0.6 : 2.2 - luckNorm;
    else if (q === 'huyen') w = 2.0;
    else if (q === 'dia') w = 1.4 + luckNorm * 1.3;
    else if (q === 'thien') w = (preferHighTier ? 1.5 : 0.75) + luckNorm * 1.4;
    else if (q === 'tien') w = (preferHighTier ? 0.9 : 0.3) + luckNorm * 1.1;
    return { id, w: Math.max(0.15, w) };
  });

  const total = weighted.reduce((acc, item) => acc + item.w, 0);
  let target = Math.max(0, Math.min(0.9999, roll01)) * total;
  for (const item of weighted) {
    target -= item.w;
    if (target <= 0) return item.id;
  }
  return weighted[weighted.length - 1].id;
}

// ============================================================================
// 4. HIDDEN RELICS / ANCIENT CAVE ARRAYS (DI TÍCH / ĐỘNG PHỦ CỔ TU SĨ)
// ============================================================================

export type RelicOutcomeKind = 'great_fortune' | 'ancient_trap' | 'guardian_awakened';

export interface WorldRelicSpot {
  id: string;
  name: string;
  x: number;
  y: number;
  kind: 'ancient_array' | 'hidden_cave';
}

export function getZoneRelicSpots(zoneId: PlayableZoneId): WorldRelicSpot[] {
  switch (zoneId) {
    case 'thanh_van_chau':
      return [
        { id: 'rel_tv_1', name: 'Cổ Trận Kiếm Trủng', x: 2080, y: 1560, kind: 'ancient_array' },
        { id: 'rel_tv_2', name: 'Động Phủ Rừng Trúc Sâu', x: 5420, y: 1620, kind: 'hidden_cave' },
        { id: 'rel_tv_3', name: 'Thạch Động Nam Khê', x: 4240, y: 3820, kind: 'hidden_cave' },
      ];
    case 'huyen_bang_coc':
      return [
        { id: 'rel_hb_1', name: 'Hàn Băng Cổ Động', x: 5280, y: 1480, kind: 'hidden_cave' },
        { id: 'rel_hb_2', name: 'Tuyết Vực Cổ Trận', x: 2420, y: 3680, kind: 'ancient_array' },
        { id: 'rel_hb_3', name: 'Băng Tinh Bí Quật', x: 5120, y: 3640, kind: 'hidden_cave' },
      ];
    case 'xich_hoa_hoang_mac':
      return [
        { id: 'rel_xh_1', name: 'Viêm Đế Cổ Trận', x: 5220, y: 1480, kind: 'ancient_array' },
        { id: 'rel_xh_2', name: 'Phế Tích Sa Mạc Động', x: 2480, y: 3640, kind: 'hidden_cave' },
        { id: 'rel_xh_3', name: 'Dung Nham Bí Phủ', x: 5180, y: 3680, kind: 'hidden_cave' },
      ];
    case 'van_doc_dam_lay':
      return [
        { id: 'rel_vd_1', name: 'Độc Tôn Cổ Động', x: 5200, y: 1480, kind: 'hidden_cave' },
        { id: 'rel_vd_2', name: 'Cửu U Phù Trận', x: 2460, y: 3620, kind: 'ancient_array' },
        { id: 'rel_vd_3', name: 'Đầm Lầy Bí Quật', x: 5120, y: 3660, kind: 'hidden_cave' },
      ];
    case 'loi_minh_son_mach':
      return [
        { id: 'rel_lm_1', name: 'Lôi Cổ Động Phủ', x: 5240, y: 1520, kind: 'hidden_cave' },
        { id: 'rel_lm_2', name: 'Cửu Tiêu Cổ Trận', x: 2360, y: 3620, kind: 'ancient_array' },
        { id: 'rel_lm_3', name: 'Đỉnh Lôi Bí Tàng', x: 5140, y: 3640, kind: 'ancient_array' },
      ];
    case 'u_minh_co_thanh':
      return [
        { id: 'rel_um_1', name: 'U Minh Cổ Mộ', x: 5220, y: 1480, kind: 'hidden_cave' },
        { id: 'rel_um_2', name: 'Vong Xuyên Cổ Trận', x: 2440, y: 3620, kind: 'ancient_array' },
        { id: 'rel_um_3', name: 'Bỉ Ngạn Động Phủ', x: 5120, y: 3660, kind: 'hidden_cave' },
      ];
    case 'dang_tien_dai':
      return [
        { id: 'rel_dt_1', name: 'Tây Dực Tiên Trận', x: 1560, y: 2140, kind: 'ancient_array' },
        { id: 'rel_dt_2', name: 'Đông Dực Tiên Trận', x: 4440, y: 2140, kind: 'ancient_array' },
        { id: 'rel_dt_3', name: 'Kim Long Bí Tàng', x: 2320, y: 1240, kind: 'hidden_cave' },
      ];
    case 'nam_thien_tien_vuc':
      return [
        { id: 'rel_nt_1', name: 'Bàn Đào Cổ Trận', x: 1420, y: 2340, kind: 'ancient_array' },
        { id: 'rel_nt_2', name: 'Tinh Hà Tiên Động', x: 4680, y: 2220, kind: 'hidden_cave' },
        { id: 'rel_nt_3', name: 'Tiên Tôn Di Tích', x: 3000, y: 1280, kind: 'ancient_array' },
      ];
  }
}

export function resolveRelicOutcome(luck: number, roll01 = Math.random()): RelicOutcomeKind {
  const luckNorm = clampLuck(luck) / 100;
  // Higher luck strongly favors Great Fortune over Ancient Trap!
  const fortuneThreshold = 0.36 + luckNorm * 0.28; // 0.36 .. 0.64
  const guardianThreshold = fortuneThreshold + 0.26; // 0.62 .. 0.90
  if (roll01 < fortuneThreshold) return 'great_fortune';
  if (roll01 < guardianThreshold) return 'guardian_awakened';
  return 'ancient_trap';
}

// ============================================================================
// 5. RANDOM XIANXIA ENCOUNTERS (SỰ KIỆN KỲ NGỘ · 3 CHOICES)
// ============================================================================

export interface EncounterChoiceDef {
  id: string;
  label: string;
  styleTag: string;
  riskHint: string;
  tone: 'righteous' | 'bold' | 'cautious';
}

export interface EncounterEventDef {
  id: string;
  title: string;
  badge: string;
  description: string;
  choices: [EncounterChoiceDef, EncounterChoiceDef, EncounterChoiceDef];
}

export interface EncounterResolution {
  headline: string;
  detail: string;
  tone: 'gold' | 'jade' | 'crimson' | 'violet';
  stonesDelta?: number;
  tuViDelta?: number;
  luckDelta?: number;
  hpDeltaPct?: number;
  grantBreakthroughPills?: number;
  grantEnvPills?: number;
  grantManual?: boolean;
  preferHighManual?: boolean;
  spawnPursuer?: { name: string; hpMult: number };
}

export const ENCOUNTER_EVENTS: EncounterEventDef[] = [
  {
    id: 'beggar_tome',
    title: 'Lão Ăn Mày Bán Cổ Thư Rách',
    badge: 'Kỳ Ngộ · Duyên Khởi',
    description:
      'Bên ven đường, một lão ăn mày áo rách nhưng ánh mắt thâm sâu giơ ra cuốn cổ thư bám bụi: "Tiểu hữu căn cốt bất phàm, 20 Linh Thạch đổi lấy bí tịch thượng cổ, dám đánh cược chăng?"',
    choices: [
      { id: 'buy', label: 'Mua Cổ Thư (20 Linh Thạch)', styleTag: 'Tín Duyên', riskHint: 'Cơ hội cao nhận Bí Kíp hiếm', tone: 'righteous' },
      { id: 'inspect', label: 'Dùng Thần Thức Dò Xét', styleTag: 'Mưu Trí', riskHint: 'Dựa vào Khí Vận nhận Tu Vi / Đan', tone: 'bold' },
      { id: 'leave', label: 'Chắp Tay Cáo Từ', styleTag: 'Thận Trọng', riskHint: 'An toàn, nhận chút tĩnh tâm Tu Vi', tone: 'cautious' },
    ],
  },
  {
    id: 'bloody_pouch',
    title: 'Túi Trữ Vật Đẫm Máu',
    badge: 'Kỳ Ngộ · Hiểm Địa',
    description:
      'Trong bụi cỏ rậm có một chiếc túi trữ vật dính vết máu còn ấm, tỏa ra linh khí nồng đậm cùng sát khí mờ ảo của kẻ vừa rời đi.',
    choices: [
      { id: 'take_all', label: 'Mở Ngay Thu Lấy Toàn Bộ', styleTag: 'Tranh Đoạt', riskHint: 'Thưởng lớn nhưng có thể bị truy sát', tone: 'bold' },
      { id: 'bury_respect', label: 'An Táng Cố Nhân Rồi Nhận Di Vật', styleTag: 'Hành Hiệp', riskHint: 'Tăng Khí Vận & nhận Đan Phá Cảnh', tone: 'righteous' },
      { id: 'ignore', label: 'Tránh Xa Phiền Phức', styleTag: 'Thận Trọng', riskHint: 'An toàn tuyệt đối, +3 Khí Vận', tone: 'cautious' },
    ],
  },
  {
    id: 'crevice_sword',
    title: 'Cổ Kiếm Cắm Dưới Khe Đá',
    badge: 'Kỳ Ngộ · Kiếm Ý',
    description:
      'Một thanh cổ kiếm rỉ sét cắm sâu dưới khe đá bỗng ngân vang khi đạo hữu đi qua, kiếm khí sắc lạnh vừa ẩn chứa truyền thừa vừa đầy nguy hiểm.',
    choices: [
      { id: 'pull', label: 'Dốc Toàn Lực Rút Kiếm', styleTag: 'Cường Tranh', riskHint: 'Cơ hội đoạt Bí Kíp Thiên Giai hoặc bị kiếm khí phản phệ', tone: 'bold' },
      { id: 'meditate', label: 'Ngồi Xuống Lĩnh Ngộ Kiếm Ý', styleTag: 'Đạo Tâm', riskHint: 'Ổn định nhận nhiều Tu Vi & Khí Vận', tone: 'righteous' },
      { id: 'step_back', label: 'Thu Liễm Khí Tức Rời Đi', styleTag: 'Thận Trọng', riskHint: 'An toàn, nhận Linh Thạch dọc đường', tone: 'cautious' },
    ],
  },
  {
    id: 'dueling_fruit',
    title: 'Hai Tu Sĩ Tranh Đoạt Linh Quả',
    badge: 'Kỳ Ngộ · Giang Hồ',
    description:
      'Phía trước có một tán tu bị kẻ áo đen vây công để cướp Chu Quả nghìn năm. Linh quả tỏa hương thơm ngào ngạt cách ngươi chỉ vài bước chân.',
    choices: [
      { id: 'help', label: 'Ra Tay Hành Hiệp Trợ Giúp', styleTag: 'Hành Hiệp', riskHint: 'Được tán tu báo đáp Bí Kíp / Khí Vận', tone: 'righteous' },
      { id: 'snatch', label: 'Ngư Ông Đắc Lợi Cướp Linh Quả', styleTag: 'Tranh Đoạt', riskHint: 'Tu Vi tăng vọt nhưng chọc giận địch thủ', tone: 'bold' },
      { id: 'watch', label: 'Ẩn Thân Quan Sát Rồi Đi', styleTag: 'Thận Trọng', riskHint: 'Nhặt mảnh Linh Thạch rơi vãi an toàn', tone: 'cautious' },
    ],
  },
  {
    id: 'crane_cavern',
    title: 'Tiên Hạc Dẫn Lối Cổ Động',
    badge: 'Kỳ Ngộ · Tiên Duyên',
    description:
      'Một con bạch hạc chân đeo ngọc bội cổ liên tục ngoái đầu kêu thanh thoát, như muốn dẫn đạo hữu tiến vào khe núi phủ sương mù.',
    choices: [
      { id: 'follow', label: 'Theo Hạc Vào Sâu Động Phủ', styleTag: 'Tiên Duyên', riskHint: 'Khí Vận cao nhận Ngọc Giản + Đan Phá Cảnh', tone: 'righteous' },
      { id: 'capture', label: 'Thử Bắt Ngọc Bội Trên Chân Hạc', styleTag: 'Tham Lam', riskHint: 'Linh Thạch lớn hoặc trúng cấm chế cổ', tone: 'bold' },
      { id: 'bow', label: 'Cúng Dường Linh Khí Rồi Rời Đi', styleTag: 'Thận Trọng', riskHint: '+6 Khí Vận & Đan Kháng Môi Trường', tone: 'cautious' },
    ],
  },
  {
    id: 'jade_stele',
    title: 'Bia Đá Thượng Cổ Mờ Ảo',
    badge: 'Kỳ Ngộ · Ngộ Đạo',
    description:
      'Tấm bia ngọc khắc đồ hình trận pháp cổ xưa phát ánh sáng chập chờn giữa hoang dã, chạm vào có thể đốn ngộ hoặc kích hoạt tàn hồn thủ bia.',
    choices: [
      { id: 'touch', label: 'Đặt Tay Cảm Ngộ Trận Văn', styleTag: 'Ngộ Đạo', riskHint: 'Nhận Bí Kíp / Tu Vi lớn, rủi ro gọi Tàn Hồn', tone: 'bold' },
      { id: 'copy', label: 'Ghi Chép Lại Cổ Văn Từ Xa', styleTag: 'Hành Hiệp', riskHint: 'An toàn nhận Tu Vi & Đan Phá Cảnh', tone: 'righteous' },
      { id: 'leave', label: 'Không Chạm Vào Cấm Chế', styleTag: 'Thận Trọng', riskHint: 'Bảo toàn khí huyết, +25 Linh Thạch', tone: 'cautious' },
    ],
  },
];

export function resolveEncounterChoice(
  eventId: string,
  choiceId: string,
  luck: number,
  currentStones: number,
  roll01 = Math.random()
): EncounterResolution {
  const luckNorm = clampLuck(luck) / 100;
  // Good threshold increases directly with Khí Vận (0.35 at 1 luck -> 0.85 at 100 luck)
  const successThreshold = 0.35 + luckNorm * 0.5;

  if (eventId === 'beggar_tome') {
    if (choiceId === 'buy') {
      const cost = currentStones >= 20 ? -20 : 0;
      if (roll01 < successThreshold + 0.15) {
        return {
          headline: 'Cổ Thư Phát Quang · Tuyệt Thế Bí Kíp!',
          detail: 'Lão ăn mày cười lớn hóa thanh phong biến mất! Cuốn sách rách hiện nguyên hình Ngọc Giản thượng cổ!',
          tone: 'gold',
          stonesDelta: cost,
          grantManual: true,
          preferHighManual: true,
          luckDelta: 4,
        };
      }
      return {
        headline: 'Tàn Quyển Tâm Đắc',
        detail: 'Sách tuy thiếu vài trang nhưng ẩn chứa tâm đắc luyện khí, giúp tăng +75 Tu Vi và 1 Đan Phá Cảnh!',
        tone: 'jade',
        stonesDelta: cost,
        tuViDelta: 75,
        grantBreakthroughPills: 1,
      };
    }
    if (choiceId === 'inspect') {
      if (roll01 < successThreshold) {
        return {
          headline: 'Thần Thức Nhạy Bén!',
          detail: 'Đạo hữu nhìn thấu chân thân cao nhân, được tặng 1 viên Đan Phá Cảnh và +60 Tu Vi!',
          tone: 'jade',
          tuViDelta: 60,
          grantBreakthroughPills: 1,
          luckDelta: 3,
        };
      }
      return {
        headline: 'Thần Thức Bị Chấn Nhiếp',
        detail: 'Lão giả hừ lạnh chấn thương nhẹ khí hải (-15% HP), nhưng cũng khiến ngươi ngộ ra +40 Tu Vi.',
        tone: 'crimson',
        hpDeltaPct: -0.15,
        tuViDelta: 40,
      };
    }
    return {
      headline: 'Đạo Tâm Vững Vàng',
      detail: 'Không tham tiểu lợi, đạo tâm thêm kiên định (+35 Tu Vi, +2 Khí Vận).',
      tone: 'jade',
      tuViDelta: 35,
      luckDelta: 2,
    };
  }

  if (eventId === 'bloody_pouch') {
    if (choiceId === 'take_all') {
      if (roll01 < successThreshold - 0.05) {
        return {
          headline: 'Đại Hoạch Phong Hậu!',
          detail: 'Trong túi chứa đầy 95 Linh Thạch và một khối Ngọc Giản Bí Kíp chưa kịp luyện hóa!',
          tone: 'gold',
          stonesDelta: 95,
          grantManual: true,
          preferHighManual: true,
        };
      }
      return {
        headline: 'Kẻ Truy Sát Đuổi Tới!',
        detail: 'Vừa nhặt được 55 Linh Thạch thì Huyết Sát Tu Sĩ phóng tới truy sát! Mau nghênh chiến!',
        tone: 'crimson',
        stonesDelta: 55,
        spawnPursuer: { name: 'Huyết Sát Truy Hồn Sứ', hpMult: 1.65 },
      };
    }
    if (choiceId === 'bury_respect') {
      return {
        headline: 'Ân Nghĩa Đạo Đồ',
        detail: 'Linh hồn cố nhân cảm tạ, để lại 1 Đan Phá Cảnh, +45 Linh Thạch và +7 Khí Vận!',
        tone: 'gold',
        stonesDelta: 45,
        grantBreakthroughPills: 1,
        luckDelta: 7,
      };
    }
    return {
      headline: 'Minh Triết Bảo Thân',
      detail: 'Tránh khỏi một trận huyết kiếp, cảm giác thiên cơ thanh minh (+3 Khí Vận, +30 Tu Vi).',
      tone: 'jade',
      luckDelta: 3,
      tuViDelta: 30,
    };
  }

  if (eventId === 'crevice_sword') {
    if (choiceId === 'pull') {
      if (roll01 < successThreshold) {
        return {
          headline: 'Cổ Kiếm Nhận Chủ · Đạt Truyền Thừa!',
          detail: 'Kiếm ý quán đỉnh! Nhận 1 Ngọc Giản Bí Kíp cao giai và +90 Tu Vi!',
          tone: 'gold',
          grantManual: true,
          preferHighManual: true,
          tuViDelta: 90,
        };
      }
      return {
        headline: 'Kiếm Khí Phản Phệ!',
        detail: 'Cổ kiếm bùng nổ kiếm khí cắt rách đạo bào (-20% HP), nhưng cũng tôi luyện +65 Tu Vi!',
        tone: 'crimson',
        hpDeltaPct: -0.2,
        tuViDelta: 65,
      };
    }
    if (choiceId === 'meditate') {
      return {
        headline: 'Lĩnh Ngộ Cổ Kiếm Ý',
        detail: 'Ngồi thiền bên khe đá một khắc, lĩnh hội kiếm ý tinh túy (+85 Tu Vi, +5 Khí Vận).',
        tone: 'jade',
        tuViDelta: 85,
        luckDelta: 5,
      };
    }
    return {
      headline: 'Thu Liễm Phong Mang',
      detail: 'Nhặt được vài mảnh kiếm tinh dọc khe đá (+40 Linh Thạch).',
      tone: 'jade',
      stonesDelta: 40,
    };
  }

  if (eventId === 'dueling_fruit') {
    if (choiceId === 'help') {
      if (roll01 < successThreshold + 0.1) {
        return {
          headline: 'Hành Hiệp Trượng Nghĩa!',
          detail: 'Tán tu cảm kích tặng đạo hữu Ngọc Giản gia truyền, +50 Linh Thạch và +8 Khí Vận!',
          tone: 'gold',
          grantManual: true,
          stonesDelta: 50,
          luckDelta: 8,
        };
      }
      return {
        headline: 'Hắc Y Tu Sĩ Điên Cuồng Phản Kích!',
        detail: 'Cứu được tán tu (+6 Khí Vận, +1 Đan Phá Cảnh) nhưng tên Hắc Y Tu Sĩ quay sang tấn công ngươi!',
        tone: 'crimson',
        luckDelta: 6,
        grantBreakthroughPills: 1,
        spawnPursuer: { name: 'Hắc Y Đoạt Bảo Tu Sĩ', hpMult: 1.55 },
      };
    }
    if (choiceId === 'snatch') {
      if (roll01 < successThreshold - 0.1) {
        return {
          headline: 'Đoạt Đan Chu Quả Thành Công!',
          detail: 'Nuốt trọn Chu Quả nghìn năm, tu vi tăng vọt +130 Tu Vi & 1 Đan Phá Cảnh!',
          tone: 'gold',
          tuViDelta: 130,
          grantBreakthroughPills: 1,
        };
      }
      return {
        headline: 'Bị Trúng Độc Châm & Truy Đuổi!',
        detail: 'Cướp được nửa quả (+75 Tu Vi) nhưng dính độc (-18% HP) và bị Hắc Y Tu Sĩ truy sát!',
        tone: 'crimson',
        tuViDelta: 75,
        hpDeltaPct: -0.18,
        spawnPursuer: { name: 'Hắc Y Độc Thủ', hpMult: 1.55 },
      };
    }
    return {
      headline: 'Tọa Sơn Quan Hổ Đấu',
      detail: 'Chờ hai bên rời đi, đạo hữu nhặt được 45 Linh Thạch và 1 Đan Kháng Môi Trường.',
      tone: 'jade',
      stonesDelta: 45,
      grantEnvPills: 1,
    };
  }

  if (eventId === 'crane_cavern') {
    if (choiceId === 'follow') {
      if (roll01 < successThreshold + 0.08) {
        return {
          headline: 'Tiên Hạc Tặng Cơ Duyên!',
          detail: 'Sâu trong cổ động có Ngọc Giản Bí Kíp cùng 1 Đan Phá Cảnh của tiên nhân để lại!',
          tone: 'gold',
          grantManual: true,
          grantBreakthroughPills: 1,
          luckDelta: 5,
        };
      }
      return {
        headline: 'Linh Tuyền Cổ Động',
        detail: 'Uống một ngụm linh tuyền mát lạnh: hồi đầy khí huyết (+100% HP) & +75 Tu Vi!',
        tone: 'jade',
        hpDeltaPct: 1.0,
        tuViDelta: 75,
      };
    }
    if (choiceId === 'capture') {
      if (roll01 < successThreshold - 0.15) {
        return {
          headline: 'Đoạt Được Cổ Ngọc!',
          detail: 'Bắt hụt bạch hạc nhưng nhặt được khối Tiên Ngọc giá trị (+110 Linh Thạch)!',
          tone: 'gold',
          stonesDelta: 110,
          luckDelta: -4,
        };
      }
      return {
        headline: 'Cấm Chế Bạch Hạc Phản Kích!',
        detail: 'Tiên hạc nổi giận giáng lôi quang (-18% HP, -5 Khí Vận)!',
        tone: 'crimson',
        hpDeltaPct: -0.18,
        luckDelta: -5,
      };
    }
    return {
      headline: 'Thiện Duyên Tiên Cầm',
      detail: 'Bạch hạc gật đầu để lại 1 Đan Kháng Môi Trường và +6 Khí Vận!',
      tone: 'jade',
      grantEnvPills: 1,
      luckDelta: 6,
    };
  }

  // jade_stele
  if (choiceId === 'touch') {
    if (roll01 < successThreshold) {
      return {
        headline: 'Đốn Ngộ Thượng Cổ Trận Pháp!',
        detail: 'Ánh sáng ngọc bia nhập mi tâm: Nhận 1 Ngọc Giản Bí Kíp và +100 Tu Vi!',
        tone: 'violet',
        grantManual: true,
        preferHighManual: true,
        tuViDelta: 100,
      };
    }
    return {
      headline: 'Đánh Thức Tàn Hồn Thủ Bia!',
      detail: 'Trận văn rung chuyển triệu hồi Tàn Hồn Cổ Tu Sĩ! Hạ gục hắn chắc chắn rơi bảo vật!',
      tone: 'crimson',
      tuViDelta: 45,
      spawnPursuer: { name: 'Tàn Hồn Thủ Bia', hpMult: 1.7 },
    };
  }
  if (choiceId === 'copy') {
    return {
      headline: 'Ghi Chép Cổ Văn Thành Công',
      detail: 'Tĩnh tâm sao chép trận đồ: +70 Tu Vi và 1 viên Đan Phá Cảnh!',
      tone: 'jade',
      tuViDelta: 70,
      grantBreakthroughPills: 1,
    };
  }
  return {
    headline: 'An Nhiên Rời Khỏi',
    detail: 'Thu thập linh thạch quanh chân bia (+35 Linh Thạch, +3 Khí Vận).',
    tone: 'jade',
    stonesDelta: 35,
    luckDelta: 3,
  };
}

// ============================================================================
// 6. ENVIRONMENTAL HAZARDS (TUYỆT ĐỊA · HÀN KHÍ / HỎA ĐỘC / CHƯỚNG KHÍ)
// ============================================================================

export type EnvHazardKind = 'han_khi' | 'hoa_doc' | 'chuong_khi';

export interface ActiveEnvHazard {
  kind: EnvHazardKind;
  name: string;
  description: string;
  immuneRealmName: string;
  requiredImmuneRealm: number;
  slowMult: number; // e.g. 0.82 for Hàn Khí
  hpDrainPctPerTick: number; // e.g. 0.03 for Hỏa Độc
  mpDrainPerTick: number;
  vignetteColor: string;
}

export function evaluateZoneEnvHazard(
  zoneId: PlayableZoneId,
  isSafeZone: boolean,
  inSecretRealm: boolean,
  playerRealmLevel: number,
  hasAscended: boolean,
  envResistTimer: number,
  isFlying: boolean
): ActiveEnvHazard | null {
  if (isSafeZone || inSecretRealm) return null;
  if (hasAscended || envResistTimer > 0) return null;

  if (zoneId === 'huyen_bang_coc') {
    // Immune at Kim Đan (2+) or while channeling Ngự Kiếm
    if (playerRealmLevel >= 2 || isFlying) return null;
    return {
      kind: 'han_khi',
      name: 'Hàn Khí Thấu Xương',
      description: 'Giảm 18% tốc chạy · Dùng Đan Kháng hoặc đạt Kim Đan để miễn nhiễm',
      immuneRealmName: 'Kim Đan',
      requiredImmuneRealm: 2,
      slowMult: 0.82,
      hpDrainPctPerTick: 0,
      mpDrainPerTick: 0,
      vignetteColor: 'rgba(56, 189, 248, 0.24)',
    };
  }

  if (zoneId === 'xich_hoa_hoang_mac') {
    // Immune at Nguyên Anh (3+)
    if (playerRealmLevel >= 3) return null;
    return {
      kind: 'hoa_doc',
      name: 'Hỏa Độc Chước Tâm',
      description: 'Rút nhẹ 3% HP mỗi 2.5s · Dùng Đan Kháng hoặc đạt Nguyên Anh để miễn nhiễm',
      immuneRealmName: 'Nguyên Anh',
      requiredImmuneRealm: 3,
      slowMult: 1.0,
      hpDrainPctPerTick: 0.03,
      mpDrainPerTick: 0,
      vignetteColor: 'rgba(239, 68, 68, 0.22)',
    };
  }

  if (zoneId === 'van_doc_dam_lay') {
    // Immune at Hóa Thần (4+)
    if (playerRealmLevel >= 4) return null;
    return {
      kind: 'chuong_khi',
      name: 'Chướng Khí Đầm Lầy',
      description: 'Tối nhẹ tầm nhìn & giảm 10% tốc · Dùng Đan Kháng hoặc đạt Hóa Thần để miễn nhiễm',
      immuneRealmName: 'Hóa Thần',
      requiredImmuneRealm: 4,
      slowMult: 0.9,
      hpDrainPctPerTick: 0.015,
      mpDrainPerTick: 2,
      vignetteColor: 'rgba(22, 101, 52, 0.34)',
    };
  }

  return null;
}

// ============================================================================
// 7. SPATIAL RIFT & 1400x1400 SECRET REALM ARENA HELPERS
// ============================================================================

export function pickRiftSpawnPosition(zoneId: PlayableZoneId, seed = Math.random()): Vec2 {
  const candidates: Record<PlayableZoneId, Vec2[]> = {
    thanh_van_chau: [
      { x: 4120, y: 2480 },
      { x: 4760, y: 1960 },
      { x: 3860, y: 3120 },
    ],
    huyen_bang_coc: [
      { x: 3260, y: 2420 },
      { x: 4520, y: 2240 },
      { x: 3580, y: 3180 },
    ],
    xich_hoa_hoang_mac: [
      { x: 3180, y: 2420 },
      { x: 4620, y: 2360 },
      { x: 3480, y: 3140 },
    ],
    van_doc_dam_lay: [
      { x: 3160, y: 2380 },
      { x: 4580, y: 2440 },
      { x: 3520, y: 3120 },
    ],
    loi_minh_son_mach: [
      { x: 3860, y: 2400 },
      { x: 4840, y: 2320 },
      { x: 3740, y: 3080 },
    ],
    u_minh_co_thanh: [
      { x: 3160, y: 2420 },
      { x: 4660, y: 2360 },
      { x: 3520, y: 3080 },
    ],
    dang_tien_dai: [
      { x: 2420, y: 2560 },
      { x: 3580, y: 2560 },
      { x: 3000, y: 2420 },
    ],
    nam_thien_tien_vuc: [
      { x: 4560, y: 2380 },
      { x: 1520, y: 2380 },
      { x: 3000, y: 1620 },
    ],
  };
  const list = candidates[zoneId] ?? candidates.thanh_van_chau;
  const idx = Math.floor(Math.max(0, Math.min(0.999, seed)) * list.length);
  return { ...list[idx] };
}

export interface SecretRealmChest {
  id: string;
  name: string;
  x: number;
  y: number;
  opened: boolean;
  kind: 'treasure_chest' | 'rare_herb';
}

export function createSecretRealmChests(): SecretRealmChest[] {
  return [
    { id: 'sr_chest_1', name: 'Bảo Rương Thái Cổ', x: 360, y: 380, opened: false, kind: 'treasure_chest' },
    { id: 'sr_chest_2', name: 'Bảo Rương Ngọc Giản', x: 1040, y: 380, opened: false, kind: 'treasure_chest' },
    { id: 'sr_chest_3', name: 'Tiên Thảo Bí Cảnh', x: 360, y: 980, opened: false, kind: 'rare_herb' },
    { id: 'sr_chest_4', name: 'Tinh Hạch Bảo Rương', x: 1040, y: 980, opened: false, kind: 'treasure_chest' },
  ];
}
