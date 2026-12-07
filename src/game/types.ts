export type GamePhase =
  | 'title'
  | 'sect_select'
  | 'playing'
  | 'paused'
  | 'npc'
  | 'world_map'
  | 'gameover';

export type SectId = 'sword' | 'thunder' | 'blade';

export type RobeStyleId =
  | 'sect_default'
  | 'azure_cloud'
  | 'imperial_gold'
  | 'crimson_sovereign';

export type WeaponSkinId =
  | 'sect_default'
  | 'jade_lotus'
  | 'thunder_sovereign'
  | 'inferno_cleaver';

export type AuraStyleId =
  | 'auto'
  | 'none'
  | 'rune_halo'
  | 'celestial_runes'
  | 'immortal_radiance';

export type BackAccessoryId =
  | 'auto'
  | 'none'
  | 'silk_ribbon_white'
  | 'silk_ribbon_gold'
  | 'spirit_wings';

export interface CosmeticConfig {
  robeStyle: RobeStyleId;
  weaponSkin: WeaponSkinId;
  auraStyle: AuraStyleId;
  backAccessory: BackAccessoryId;
}

export type RealmVisualTier = 0 | 1 | 2 | 3;

export type ZoneId =
  | 'thanh_van_chau'
  | 'huyen_bang_coc'
  | 'xich_hoa_hoang_mac'
  | 'van_doc_dam_lay'
  | 'loi_minh_son_mach'
  | 'u_minh_co_thanh'
  | 'dang_tien_dai'
  | 'nam_thien_tien_vuc'
  | 'dao_tri_tien_cung'
  | 'bong_lai_than_dao'
  | 'thai_co_tinh_hai'
  | 'hon_don_dao_trang';

export type PlayableZoneId =
  | 'thanh_van_chau'
  | 'huyen_bang_coc'
  | 'xich_hoa_hoang_mac'
  | 'van_doc_dam_lay'
  | 'loi_minh_son_mach'
  | 'u_minh_co_thanh'
  | 'dang_tien_dai'
  | 'nam_thien_tien_vuc';

export type RegionId =
  | 'ben_linh_chu'
  | 'thanh_van_tran'
  | 'rung_truc'
  | 'co_kiem_dan'
  | 'tuyet_cang'
  | 'bang_lam'
  | 'han_bang_dan'
  | 'xich_hoa_cang'
  | 'hoa_mac'
  | 'hoa_than_dan'
  | 'van_doc_cang'
  | 'doc_dam'
  | 'cuu_u_dan'
  | 'loi_minh_cang'
  | 'loi_son'
  | 'loi_de_dan'
  | 'u_minh_cang'
  | 'u_minh_thanh'
  | 'diem_la_dan'
  | 'dang_tien_cang'
  | 'thien_giai'
  | 'kim_long_dan'
  | 'dang_tien_co_tran'
  | 'nam_thien_cang'
  | 'nam_thien_mon_dao'
  | 'ban_dao_vien'
  | 'tinh_ha_dao'
  | 'tinh_tu_dan';

export type Direction4 = 'down' | 'up' | 'left' | 'right';

export type CombatMode = 'peace' | 'pk';

export type AnimState =
  | 'idle'
  | 'run'
  | 'dash'
  | 'attack'
  | 'skill'
  | 'meditate'
  | 'tribulation'
  | 'dead';

export type EnemyKind =
  | 'fox_spirit'
  | 'wolf_fiend'
  | 'blossom_demon'
  | 'bamboo_mage'
  | 'sword_golem'
  | 'world_boss'
  | 'ice_wolf'
  | 'snow_sprite'
  | 'ice_golem'
  | 'ice_phoenix_boss'
  | 'fire_lion'
  | 'lava_mage'
  | 'fire_qilin_boss'
  | 'venom_spider'
  | 'carnivore_flower'
  | 'poison_serpent_boss'
  | 'thunder_ape'
  | 'thunder_golem'
  | 'thunder_emperor_boss'
  | 'ghost_swordsman'
  | 'ghost_mage'
  | 'ghost_king_boss'
  | 'heavenly_soldier'
  | 'array_envoy'
  | 'golden_dragon_boss'
  | 'immortal_war_crane'
  | 'starlight_spirit'
  | 'immortal_sovereign_boss';

export type BossEnemyKind =
  | 'world_boss'
  | 'ice_phoenix_boss'
  | 'fire_qilin_boss'
  | 'poison_serpent_boss'
  | 'thunder_emperor_boss'
  | 'ghost_king_boss'
  | 'golden_dragon_boss'
  | 'immortal_sovereign_boss';

export type EnemyArchetype = 'melee' | 'ranged' | 'boss';

export type BossTelegraphShape = 'circle' | 'line' | 'cone' | 'nova';

export type BossSkillKind = 'multi_circle' | 'breath_sweep' | 'enrage_nova';

export interface BossTelegraph {
  id: number;
  bossId: string;
  bossKind: BossEnemyKind;
  skillKind: BossSkillKind;
  shape: BossTelegraphShape;
  x: number;
  y: number;
  /** Used by circle & nova */
  radius: number;
  /** Used by line & cone */
  angle: number;
  length: number;
  width: number; // full width for line, or half-angle in radians for cone
  timer: number;
  maxTimer: number;
  damage: number;
}

export type NpcRole = 'elder' | 'merchant' | 'boatman' | 'sect_master';

export type SkillId = 'swords' | 'sword_rain' | 'thunder_chain' | 'taiji_domain';

export type PetKind = 'azure_dragon' | 'nine_tail_fox';

export type FormationMode = 'tu_linh' | 'tru_tien';

export type UpgradeId = 'flying_sword' | 'qi_meridian' | 'jade_body';

export type KimDanGrade = 'ha' | 'trung' | 'thuong' | 'cuc';

export type SpiritRootId =
  | 'kim'
  | 'moc'
  | 'thuy'
  | 'hoa'
  | 'tho'
  | 'kiem'
  | 'loi'
  | 'bang'
  | 'hon_don';

export type ManualQuality = 'hoang' | 'huyen' | 'dia' | 'thien' | 'tien';

export type ManualId =
  | 'thanh_tam_phap'
  | 'bach_thao_linh_kinh'
  | 'thien_van_quyet'
  | 'thuan_anh_bo'
  | 'thi_huyet_tam_kinh'
  | 'cuong_loi_tam_phap'
  | 'bat_diet_kim_than'
  | 'van_kiem_quyet'
  | 'cuu_chuyen_linh_quyet'
  | 'thien_sat_kiem_y'
  | 'thai_co_than_ma_the'
  | 'hon_don_tien_kinh';

export type AmbientParticleTheme =
  | 'petals'
  | 'bamboo'
  | 'embers'
  | 'snow'
  | 'sandstorm'
  | 'poison_mist'
  | 'thunder_clouds'
  | 'ghost_mist'
  | 'golden_ascension'
  | 'celestial_starlight';

export interface Vec2 {
  x: number;
  y: number;
}

export interface RealmConfig {
  level: number; // 0..4
  name: string;
  shortName: string;
  tuViRequired: number;
  maxHpBonus: number;
  maxMpBonus: number;
  attackBonusMult: number;
  auraPrimary: string;
  auraSecondary: string;
  orbitingSwords: number;
  unlockSummary: string;
}

export type PropKind =
  | 'bamboo_cluster'
  | 'spirit_pine'
  | 'peach_tree'
  | 'spirit_herb'
  | 'wildflower_bush'
  | 'stone_lantern'
  | 'ancient_pillar'
  | 'broken_sword'
  | 'qi_fountain'
  | 'rock_cluster'
  | 'mountain_gate'
  | 'grand_hall'
  | 'pavilion_alchemy'
  | 'pavilion_library'
  | 'pagoda_library_3f'
  | 'alchemy_cauldron'
  | 'forge_hall'
  | 'forge_furnace'
  | 'weapon_rack'
  | 'market_stall'
  | 'dps_stele'
  | 'sword_tomb_cluster'
  | 'cave_abode'
  | 'cottage_a'
  | 'cottage_b'
  | 'lakeside_pavilion'
  | 'plaza_wall_h'
  | 'plaza_wall_v'
  | 'lotus_pond'
  | 'sword_statue'
  | 'spirit_ship'
  | 'ice_palace'
  | 'snow_tent'
  | 'frozen_gate'
  | 'snow_lotus'
  | 'ice_crystal_large'
  | 'ice_crystal_small'
  | 'snow_pine'
  | 'ice_pillar'
  | 'frost_lantern'
  | 'fire_temple'
  | 'fire_pillar'
  | 'desert_ruin'
  | 'qi_cactus'
  | 'scorched_tree'
  | 'venom_hall'
  | 'glowing_mushroom'
  | 'weeping_willow'
  | 'marsh_roots'
  | 'green_lantern'
  | 'thunder_temple'
  | 'lightning_rod'
  | 'purple_thunder_tree'
  | 'magnetic_boulder'
  | 'ghost_city_gate'
  | 'yama_palace'
  | 'broken_statue'
  | 'ghost_lantern'
  | 'abandoned_house'
  | 'spider_lily_patch'
  | 'golden_dragon_pillar'
  | 'ancient_censer'
  | 'rune_stele_pillar'
  | 'golden_parasol_tree'
  | 'nam_thien_mon'
  | 'immortal_palace'
  | 'golden_lotus_pond'
  | 'immortal_peach_tree'
  | 'descent_portal';

export type ResourceNodeKind = 'spirit_herb_node' | 'spirit_ore_node';

export interface ResourceNodeConfig {
  id: string;
  kind: ResourceNodeKind;
  name: string;
  x: number;
  y: number;
  rewardStones: number;
  rewardTuVi: number;
  accentColor: string;
}

export interface WorldProp {
  id: string;
  kind: PropKind;
  x: number;
  y: number; // ground baseline (used for Y-sorting & foot collider)
  radius: number; // circular footprint collider radius (0 if box or non-solid)
  /** Optional rectangular foundation collider centered on (x, y + colliderOffsetY) */
  colliderW?: number;
  colliderH?: number;
  colliderOffsetY?: number;
  /** Optional archway pillar colliders on left/right edges so players walk through center */
  archHalfGap?: number;
  archPillarRadius?: number;
  /** Optional custom sortY override (e.g. ground-level lotus pond sorts behind characters) */
  sortYOffset?: number;
  /** Warm/icy light halo drawn around lanterns or crystals */
  glowColor?: string;
  glowRadius?: number;
}

export interface WorldNpc {
  id: string;
  name: string;
  title: string;
  role: NpcRole;
  x: number;
  y: number;
  greeting: string;
}

export interface QuestProgress {
  id: string;
  title: string;
  description: string;
  targetType: 'kill_monsters' | 'meditate_seconds' | 'reach_realm' | 'damage_boss';
  current: number;
  target: number;
  rewardTuVi: number;
  rewardStones: number;
  completed: boolean;
  claimed: boolean;
}

export interface UpgradeLevels {
  flying_sword: number;
  qi_meridian: number;
  jade_body: number;
}

export interface ShopUpgradeView {
  id: UpgradeId;
  name: string;
  description: string;
  level: number;
  maxLevel: number;
  cost: number;
  canAfford: boolean;
}

export interface SkillSlotSnapshot {
  id: SkillId;
  name: string;
  shortName: string;
  cooldown: number;
  maxCooldown: number;
  mpCost: number;
  ready: boolean;
  unlocked: boolean;
  unlockRealm: string;
  isUltimate?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: string;
  senderRealm: string;
  channel: 'world' | 'system' | 'boss';
  text: string;
  color: string;
  timestamp: number;
}

export interface RemotePlayerState {
  id: string;
  name: string;
  sectId: SectId;
  realmLevel: number;
  realmName?: string;
  robeTheme: 'jade' | 'crimson' | 'azure' | 'violet' | 'emerald' | 'amber';
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: Direction4;
  animState: AnimState;
  hp: number;
  maxHp: number;
  pvpMode: CombatMode;
  chatBubble: string | null;
  chatBubbleTimer: number;
  lastSkillId: SkillId | null;
  lastSkillTarget: Vec2 | null;
  lastSkillSeq: number;
  respawnTimer: number;
}

export interface LocalPlayerSyncPayload {
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: Direction4;
  animState: AnimState;
  sectId: SectId;
  realmLevel: number;
  hp: number;
  maxHp: number;
  pvpMode: CombatMode;
}

export interface MinimapDot {
  x: number;
  y: number;
  kind: 'player' | 'remote' | 'enemy' | 'boss' | 'npc' | 'dock' | 'relic' | 'rift' | 'chest' | 'exit';
}

export interface BossHudSnapshot {
  name: string;
  title: string;
  hp: number;
  maxHp: number;
  alive: boolean;
  respawnIn: number;
  playerDamageContribution: number;
  engaged: boolean;
}

export interface HudSnapshot {
  phase: GamePhase;
  hasSavedProgress: boolean;
  // Local cultivator vitals
  playerName: string;
  sectId: SectId;
  sectName: string;
  sectShortName: string;
  basicAttackLabel: string;
  hp: number;
  maxHp: number;
  shieldHp: number;
  maxShieldHp: number;
  mp: number;
  maxMp: number;
  daoIntent: number; // 0..100 for Ultimate (Domain)
  realmLevel: number;
  realmName: string;
  nextRealmName: string | null;
  tuVi: number;
  tuViRequired: number;
  canBreakthrough: boolean;
  isMeditating: boolean;
  isTribulation: boolean;
  spiritStones: number;
  hpPills: number;
  mpPills: number;
  combatMode: CombatMode;
  // World Zone & Region
  zoneId: PlayableZoneId;
  zoneName: string;
  regionId: RegionId;
  regionName: string;
  isSafeZone: boolean;
  nearDock: boolean;
  playerX: number;
  playerY: number;
  worldWidth: number;
  worldHeight: number;
  onlineCount: number;
  // Combat & Skills
  dashCooldown: number;
  dashMaxCooldown: number;
  skills: SkillSlotSnapshot[];
  domainActive: boolean;
  domainTimer: number;
  dharmaName: string | null;
  isAwakened: boolean;
  awakeningBannerTitle: string | null;
  awakeningBannerSubtitle: string | null;
  awakeningBannerTone: 'jade' | 'gold' | 'crimson' | 'violet';
  cosmetics: CosmeticConfig;
  targetName: string | null;
  // New Cultivation Systems: Formation, Talisman, Aerial Flight & Spirit Pet
  isFlying: boolean;
  formationCooldown: number;
  formationMaxCooldown: number;
  activeFormationMode: FormationMode | null;
  activeFormationTimer: number;
  talismanCooldown: number;
  talismanMaxCooldown: number;
  goldenBellTimer: number;
  petKind: PetKind;
  petName: string;
  // Interactions
  nearbyNpc: WorldNpc | null;
  activeNpcRole: NpcRole | null;
  nearbyResource: {
    id: string;
    name: string;
    kind: ResourceNodeKind;
  } | null;
  gatherProgress: number; // 0..1 when actively harvesting
  gatheringName: string | null;
  inPlazaFormation: boolean;
  /** True when standing inside Zone 7 Đăng Tiên Cổ Trận */
  inAscensionAltar: boolean;
  /** True when standing near Cổng Hạ Phàm in Nam Thiên Tiên Vực */
  nearDescentPortal: boolean;
  /** True while the 3.5s Độ Kiếp Phi Thăng cinematic is playing */
  isAscending: boolean;
  /** 0..1 normalized progress through the 3.5s Ascension cinematic */
  ascensionProgress: number;
  /** Permanently unlocked after completing Độ Kiếp Phi Thăng (grants Tán Tiên halo & title) */
  hasAscended: boolean;
  /** Displays "Tán Tiên" once ascended */
  immortalTitle: string | null;
  dpsMeter: {
    active: boolean;
    currentDps: number;
    peakDps: number;
    totalDamage: number;
    hits: number;
  } | null;
  quests: QuestProgress[];
  upgrades: ShopUpgradeView[];
  hpPillCost: number;
  mpPillCost: number;
  // Boss & Minimap & Chat
  boss: BossHudSnapshot;
  minimapDots: MinimapDot[];
  chatMessages: ChatMessage[];
  // Feedback & Stats
  muted: boolean;
  bannerTitle: string | null;
  bannerSubtitle: string | null;
  bannerTone: 'jade' | 'gold' | 'crimson' | 'violet';
  monstersSlain: number;
  damageBonusPct: number;
  // --- Pillar 1: Realm Privileges, Kim Đan Grade, Risky Breakthrough, Nguyên Anh, Tâm Ma, Tẩu Hỏa ---
  canFly: boolean;
  hasDharmaAvatar: boolean;
  kimDanGrade: KimDanGrade | null;
  kimDanGradeName: string | null;
  breakthroughPills: number;
  breakthroughPillCost: number;
  envResistPills: number;
  envResistPillCost: number;
  envResistTimer: number;
  qiDeviationTimer: number;
  nascentSoulActive: boolean;
  nascentSoulTimer: number;
  nascentSoulCooldown: number;
  heartDemonActive: boolean;
  // --- Pillar 2: Relics, Kỳ Ngộ Encounters, Spatial Rift Secret Realm & Environmental Hazards ---
  nearbyRelic: { id: string; name: string; kind: 'ancient_array' | 'hidden_cave' } | null;
  relicProgress: number;
  exploringRelicName: string | null;
  activeRift: { x: number; y: number; timeLeft: number } | null;
  nearRift: boolean;
  inSecretRealm: boolean;
  secretRealmElitesLeft: number;
  secretRealmChestsLeft: number;
  nearSecretChest: { id: string; name: string } | null;
  nearSecretExit: boolean;
  activeEncounter: {
    eventId: string;
    title: string;
    badge: string;
    description: string;
    choices: Array<{
      id: string;
      label: string;
      styleTag: string;
      riskHint: string;
      tone: 'righteous' | 'bold' | 'cautious';
    }>;
  } | null;
  activeEnvHazard: {
    kind: 'han_khi' | 'hoa_doc' | 'chuong_khi';
    name: string;
    description: string;
    vignetteColor: string;
  } | null;
  // --- Pillar 3: Spirit Root (Linh Căn), Luck (Khí Vận) & 3-Slot Bí Kíp Manuals ---
  spiritRoot: SpiritRootId;
  spiritRootName: string;
  spiritRootRarityLabel: string;
  spiritRootColor: string;
  spiritRootDesc: string;
  baseLuck: number;
  totalLuck: number;
  ownedManuals: ManualId[];
  equippedManuals: ManualId[];
  spiritRootWashCount: number;
}

export interface SavedMmorpgData {
  sectId?: SectId;
  petKind?: PetKind;
  realmLevel: number;
  tuVi: number;
  spiritStones: number;
  hpPills: number;
  mpPills: number;
  upgrades: UpgradeLevels;
  monstersSlain: number;
  claimedQuestIds: string[];
  zoneId?: PlayableZoneId;
  hasAscended?: boolean;
  kimDanGrade?: KimDanGrade | null;
  breakthroughPills?: number;
  envResistPills?: number;
  spiritRoot?: SpiritRootId;
  baseLuck?: number;
  ownedManuals?: ManualId[];
  equippedManuals?: ManualId[];
  spiritRootWashCount?: number;
  cosmetics?: CosmeticConfig;
}
