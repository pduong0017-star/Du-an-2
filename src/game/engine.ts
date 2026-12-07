import { XianxiaAudio } from './audio';
import {
  CharacterRenderer,
  createSecondaryMotionState,
  getAppearanceForCultivator,
  getAppearanceForSect,
  updateSecondaryMotion,
  type SecondaryMotionState,
} from './characterRenderer';
import { NetworkManager } from './networkManager';
import {
  getTopDownSpriteBank,
  type TopDownSpriteBank,
} from './pixelArt';
import {
  BASE_MOVE_SPEED,
  canAttackRemotePlayer,
  canBreakthrough,
  canGatherResource,
  clampDt,
  clearSavedProgress,
  computeRollingDps,
  createDefaultSave,
  createInitialQuests,
  DEFAULT_COSMETIC_CONFIG,
  DPS_WINDOW_SECONDS,
  findAutoAimTarget,
  getDerivedPlayerStats,
  getEnemyStats,
  getNextRealmConfig,
  getRealmConfig,
  getSectConfig,
  getSectSkillMeta,
  getShopUpgrades,
  getUpgradeCost,
  HP_PILL_COST,
  isInViewport,
  isPointInTelegraph,
  isSkillUnlocked,
  loadSavedProgress,
  MAX_UPGRADE_LEVEL,
  MEDITATE_HP_PER_SEC,
  MEDITATE_MP_PER_SEC,
  MP_PILL_COST,
  normalizeVector,
  resolveNameplateOffsets,
  RESOURCE_GATHER_DURATION,
  RESOURCE_GATHER_RANGE,
  RESOURCE_RESPAWN_SECONDS,
  sanitizeCosmeticConfig,
  saveProgress,
  SKILL_COOLDOWNS,
  SKILL_MP_COSTS,
  TAIJI_DOMAIN_DURATION,
  vectorToDirection4,
  VIEWPORT_CULL_MARGIN,
  WORLD_BOSS_RESPAWN_SECONDS,
  type DpsHitRecord,
} from './rules';
import {
  applyGoldenBellMitigation,
  createActiveFormation,
  createCompanionPet,
  determineFormationMode,
  drawAscensionPillar,
  drawBaguaFormationGround,
  drawCompanionPet,
  drawDharmaAvatar,
  drawFlightTrail,
  drawFlyingArtifact,
  drawFormationFlag,
  drawGoldenBellShield,
  drawGroundCracks,
  drawGroundHazards,
  drawImmobilizeSealGlyph,
  drawPlazaSpiritFormation,
  drawResourceNode,
  drawSpectralChainRoot,
  drawTribulationBarrier,
  drawTribulationClouds,
  FLYING_SPEED_MULT,
  FLYING_TARGET_HEIGHT,
  FORMATION_COOLDOWN,
  FORMATION_DETECT_RANGE,
  FORMATION_MP_COST,
  getDharmaConfig,
  getPetConfig,
  getTribulationStrikeCount,
  GOLDEN_BELL_DURATION,
  PET_ATTACK_INTERVAL,
  PET_CHARGE_DURATION,
  PET_COMBAT_RANGE,
  PET_LOOT_SCAN_RANGE,
  TALISMAN_BOSS_SLOW_DURATION,
  TALISMAN_COOLDOWN,
  TALISMAN_MP_COST,
  TALISMAN_ROOT_DURATION,
  type ActiveFormation,
  type CompanionPetState,
  type FlightTrailNode,
  type GroundCrack,
  type PersistentGroundHazard,
} from './cultivationSystems';
import {
  aggregateManualEffects,
  BREAKTHROUGH_PILL_COST,
  canUseFlight,
  clampLuck,
  computeBreakthroughChance,
  computeQiDeviationTuViAfterFail,
  createSecretRealmChests,
  determineKimDanGrade,
  ENCOUNTER_EVENTS,
  ENV_RESIST_BUFF_DURATION,
  ENV_RESIST_PILL_COST,
  evaluateZoneEnvHazard,
  getHeartDemonChance,
  getSkillReachMultiplier,
  getSpiritRootConfig,
  getZoneMonsterRealmLevel,
  getZoneRelicSpots,
  hasDharmaAvatarUnlocked,
  hasNascentSoulEscape,
  hasRealmSuppressionAura,
  KIM_DAN_GRADES,
  MANUAL_CATALOG,
  MAX_EQUIPPED_MANUALS,
  NASCENT_SOUL_COOLDOWN,
  NASCENT_SOUL_DURATION,
  NASCENT_SOUL_REBIRTH_HP_RATIO,
  pickRiftSpawnPosition,
  QI_DEVIATION_DURATION,
  RELIC_EXPLORE_DURATION,
  RELIC_RESPAWN_SECONDS,
  resolveEncounterChoice,
  resolveRelicOutcome,
  RIFT_DURATION,
  RIFT_SPAWN_MAX_INTERVAL,
  RIFT_SPAWN_MIN_INTERVAL,
  rollManualDrop,
  rollSpiritRootAndLuck,
  SECRET_REALM_SIZE,
  shouldSuppressEnemy,
  SPIRIT_ROOT_WASH_COST,
  type ActiveEnvHazard,
  type EncounterEventDef,
  type SecretRealmChest,
  type WorldRelicSpot,
} from './cultivationDepth';
import {
  drawFearIcon,
  drawNascentSoulSpirit,
  drawRealmSuppressionRing,
  drawSecretRealmArenaFloor,
  drawSecretRealmChest,
  drawSecretRealmExitPortal,
  drawSpatialRift,
  drawWorldRelicSpot,
} from './cultivationDepthRender';
import type {
  AmbientParticleTheme,
  AnimState,
  BossEnemyKind,
  BossSkillKind,
  BossTelegraph,
  CombatMode,
  CosmeticConfig,
  Direction4,
  EnemyArchetype,
  EnemyKind,
  GamePhase,
  HudSnapshot,
  KimDanGrade,
  ManualId,
  MinimapDot,
  NpcRole,
  PetKind,
  PlayableZoneId,
  QuestProgress,
  RemotePlayerState,
  ResourceNodeConfig,
  SectId,
  SkillId,
  SkillSlotSnapshot,
  SpiritRootId,
  UpgradeId,
  UpgradeLevels,
  WorldNpc,
} from './types';
import {
  drawBloodBladeDomain,
  drawFireCyclone,
  drawQiShield,
  drawSealingChains,
  drawTaijiGroundDomain,
  drawThunderDomain,
  TopDownVfx,
  type DustBiome,
} from './vfx';
import { AmbientWildlifeManager } from './wildlife';
import {
  findSafeLandingPoint,
  getRegionAt,
  getWorldMap,
  isPointBlockedByFlightTerrain,
  isPointBlockedByTerrain,
  resolveFlyingPropCollisions,
  resolvePropCollisions,
  TILE_CLOUD_WATER,
  TILE_GOLD_CLOUD_SEA,
  TILE_LAVA,
  TILE_POISON_WATER,
  TILE_RAINBOW_BRIDGE,
  TILE_SIZE,
  TILE_STARRY_VOID,
  TILE_THUNDER_CRACK,
  TILE_VONG_XUYEN,
  TILE_WATER,
  type WorldMapData,
} from './worldMap';
import { getZoneConfig, isZonePlayable, type PlayableZoneConfig } from './zoneConfig';

interface LocalPlayer {
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: Direction4;
  animState: AnimState;
  animTimer: number;
  animDuration: number;
  aimAngle: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  daoIntent: number;
  comboStep: 0 | 1 | 2;
  comboResetTimer: number;
  attackCooldown: number;
  dashTimer: number;
  dashDirX: number;
  dashDirY: number;
  afterimageTick: number;
  dustTick: number;
  hitFlashTimer: number;
  invulnTimer: number;
  cdDash: number;
  cdSwords: number;
  cdSwordRain: number;
  cdThunder: number;
  domainTimer: number;
  domainAttackTick: number;
  meditateParticleTick: number;
  shieldHp: number;
  maxShieldHp: number;
  shieldTimer: number;
  whirlwindTimer: number;
  whirlwindTick: number;
  chatBubble: string | null;
  chatBubbleTimer: number;
  // New Cultivation Systems
  isFlying: boolean;
  flyHeight: number;
  flyTrailTick: number;
  cdFormation: number;
  cdTalisman: number;
  goldenBellTimer: number;
  dharmaSwingTimer: number;
  dharmaSwingDuration: number;
  dharmaSwingAngle: number;
  dharmaSwingStep: 0 | 1 | 2;
}

interface WorldEnemy {
  id: string;
  kind: EnemyKind;
  archetype: EnemyArchetype;
  name: string;
  isBoss: boolean;
  homeX: number;
  homeY: number;
  patrolRadius: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: Direction4;
  hp: number;
  maxHp: number;
  speed: number;
  damage: number;
  attackRange: number;
  preferredRange: number;
  aggroRange: number;
  windupDuration: number;
  tuViDrop: number;
  stoneDrop: number;
  radius: number;
  alive: boolean;
  respawnTimer: number;
  hitFlashTimer: number;
  hitShakeTimer: number;
  damagedRevealTimer: number;
  kbVx: number;
  kbVy: number;
  stunTimer: number;
  rootTimer: number;
  slowTimer: number;
  talismanSealTimer: number;
  attackCooldown: number;
  combatPhase: 'idle' | 'move' | 'windup' | 'lunge' | 'charge';
  attackAngle: number;
  windupTimer: number;
  lungeTimer: number;
  lungeHitApplied: boolean;
  bossSkillCycle: number;
  bossEnragedTriggered: boolean;
  bossRoarTimer: number;
  patrolTargetX: number;
  patrolTargetY: number;
  patrolWait: number;
  isElite?: boolean;
  isHeartDemon?: boolean;
  isFearSuppressed?: boolean;
  guaranteedRareDrop?: boolean;
  noRespawn?: boolean;
}

interface HomingProjectile {
  id: number;
  fromPlayer: boolean;
  fromRemote: boolean;
  kind:
    | 'flying_sword'
    | 'qi_wave'
    | 'enemy_orb'
    | 'bamboo_orb'
    | 'ice_shard'
    | 'fireball'
    | 'poison_spit'
    | 'thunder_orb'
    | 'thunder_bolt'
    | 'thunder_beam'
    | 'ghost_fire'
    | 'golden_beam'
    | 'starlight_bolt'
    | 'blade_wave'
    | 'dharma_sword_qi'
    | 'talisman_seal'
    | 'pet_orb';
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  damage: number;
  radius: number;
  color: string;
  life: number;
  targetEnemyId: string | null;
  homing: boolean;
  piercing?: boolean;
  aoeRadius?: number;
  hitIds?: Set<string>;
  isRootTalisman?: boolean;
  curveRate?: number;
}

interface LootDrop {
  id: number;
  kind: 'tuvi' | 'stone';
  x: number;
  y: number;
  vx: number;
  vy: number;
  value: number;
  life: number;
}

interface DrawableItem {
  sortY: number;
  draw: (ctx: CanvasRenderingContext2D) => void;
}

export class TopDownXianxiaEngine {
  private container: HTMLElement;
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private map: WorldMapData;
  private sprites: TopDownSpriteBank;
  private audio: XianxiaAudio;
  private vfx: TopDownVfx;
  private network: NetworkManager;
  private onHudUpdate: (snapshot: HudSnapshot) => void;

  private viewW = 840;
  private viewH = 440;
  private cameraX = 0;
  private cameraY = 0;

  private rafId: number | null = null;
  private lastTimestamp = 0;
  private hudEmitAccum = 0;
  private lastHudHash = '';
  private resizeObserver: ResizeObserver | null = null;

  private phase: GamePhase = 'title';
  private worldTime = 0;
  private hitstopTimer = 0;
  private shakeTrauma = 0;

  // Multi-touch joystick vector (-1..1, -1..1)
  private joyX = 0;
  private joyY = 0;

  // Persistent RPG Progression
  private hasSavedProgress = false;
  private sectId: SectId = 'sword';
  private petKind: PetKind = 'azure_dragon';
  private realmLevel = 0;
  private tuVi = 0;
  private spiritStones = 30;
  private hpPills = 3;
  private mpPills = 2;
  private upgrades: UpgradeLevels = { flying_sword: 0, qi_meridian: 0, jade_body: 0 };
  private monstersSlain = 0;
  private combatMode: CombatMode = 'peace';
  private quests: QuestProgress[] = createInitialQuests();
  private activeNpcRole: NpcRole | null = null;
  private wildlife = new AmbientWildlifeManager('thanh_van_chau');

  // Tribulation state & upgraded VFX
  private tribulationTimer = 0;
  private tribulationStrikesLeft = 0;
  private tribulationNextStrike = 0;
  private tribulationSkyIntensity = 0;
  private tribulationFlashAlpha = 0;
  private tribulationImpactPulse = 0;
  private ascensionPillarTimer = 0;
  private ascensionPillarColor = '#facc15';
  private groundCracks: GroundCrack[] = [];

  // Ascension Ritual (Độ Kiếp Phi Thăng -> Tiên Giới) & Tán Tiên status
  private hasAscended = false;
  private ascensionRitualActive = false;
  private ascensionRitualTimer = 0;
  private ascensionNextStrike = 0;
  private ascensionBurstDone = false;
  private ascensionPillarStarted = false;
  private ascensionElevation = 0;

  // New Cultivation Systems: Spirit Pet, Bagua Formation & Aerial Flight Trail
  private pet: CompanionPetState = createCompanionPet('azure_dragon', 0, 0);
  private activeFormation: ActiveFormation | null = null;
  private flightTrail: FlightTrailNode[] = [];
  private keysHeld = new Set<string>();

  // World Boss tracking & Modular Character Renderer + Secondary Motion states
  private bossDamageByPlayer = 0;
  private botLastSkillSeqSeen = new Map<string, number>();
  private charRenderer = new CharacterRenderer();
  private localMotion: SecondaryMotionState = createSecondaryMotionState();
  private remoteMotions = new Map<string, SecondaryMotionState>();
  private remoteDustTicks = new Map<string, number>();
  private remoteDashTicks = new Map<string, number>();

  // Banners & Awakening Burst state
  private bannerTitle: string | null = null;
  private bannerSubtitle: string | null = null;
  private bannerTone: 'jade' | 'gold' | 'crimson' | 'violet' = 'jade';
  private bannerTimer = 0;
  private awakeningBurstTimer = 0;
  private awakeningBannerTimer = 0;
  private awakeningBannerTitle: string | null = null;
  private awakeningBannerSubtitle: string | null = null;
  private awakeningBannerTone: 'jade' | 'gold' | 'crimson' | 'violet' = 'gold';
  private cosmetics: CosmeticConfig = { ...DEFAULT_COSMETIC_CONFIG };

  // Entities & Active Zone
  private zoneId: PlayableZoneId = 'thanh_van_chau';
  private zoneConfig: PlayableZoneConfig = getZoneConfig('thanh_van_chau');
  private player: LocalPlayer;
  private enemies: WorldEnemy[] = [];
  private bossTelegraphs: BossTelegraph[] = [];
  private groundHazards: PersistentGroundHazard[] = [];
  private hazardDamageTick = 0;
  private projectiles: HomingProjectile[] = [];
  private drops: LootDrop[] = [];
  private nextId = 1;

  // Gatherable Field Resources (Linh Thảo & Mỏ Linh Thạch across all zones)
  private resourceRespawns = new Map<string, number>();
  private gatheringNodeId: string | null = null;
  private gatherTimer = 0;

  // Thạch Bi Thí Luyện (DPS Test Stele in Thanh Vân Trấn)
  private dpsSteleHits: DpsHitRecord[] = [];
  private dpsPeak = 0;
  private dpsLastHitTime = -999;
  private dpsSteleFlash = 0;
  private dpsSteleShake = 0;
  private propParticleTick = 0;
  private playerRootTimer = 0;
  private edgeLightningTimer = 5.0;
  private edgeLightningAlpha = 0;
  private edgeLightningSide = 0;

  // --- Pillar 1: Realm Privileges, Kim Đan Grade, Risky Breakthrough, Tâm Ma, Tẩu Hỏa, Nguyên Anh ---
  private kimDanGrade: KimDanGrade | null = null;
  private breakthroughPills = 2;
  private envResistPills = 2;
  private envResistTimer = 0;
  private qiDeviationTimer = 0;
  private qiDeviationSmokeTick = 0;
  private nascentSoulActive = false;
  private nascentSoulTimer = 0;
  private nascentSoulCooldown = 0;
  private pendingBreakthroughPills = 0;
  private pendingBreakthroughSuccess = true;
  private heartDemonEnemyId: string | null = null;

  // --- Pillar 2: Hidden Relics, Kỳ Ngộ Encounters, Spatial Rift Secret Realm & Environmental Hazards ---
  private relicRespawns = new Map<string, number>();
  private exploringRelicId: string | null = null;
  private relicTimer = 0;
  private activeEncounter: EncounterEventDef | null = null;
  private encounterCooldown = 14;
  private exploreEncounterTick = 12;
  private activeRift: { x: number; y: number; timeLeft: number } | null = null;
  private riftSpawnTimer = 35;
  private inSecretRealm = false;
  private secretRealmReturn: { zoneId: PlayableZoneId; x: number; y: number } | null = null;
  private secretRealmChests: SecretRealmChest[] = [];
  private savedOverworldEnemies: WorldEnemy[] = [];
  private activeEnvHazard: ActiveEnvHazard | null = null;
  private envHazardTick = 2.5;
  private relicTrapCircles: Array<{ x: number; y: number; radius: number; timer: number; maxTimer: number; damage: number }> = [];

  // --- Pillar 3: Spirit Root (Linh Căn), Luck (Khí Vận) & 3-Slot Bí Kíp Manuals ---
  private spiritRoot: SpiritRootId = 'kiem';
  private baseLuck = 58;
  private ownedManuals: ManualId[] = ['thanh_tam_phap', 'thuan_anh_bo'];
  private equippedManuals: ManualId[] = ['thanh_tam_phap'];
  private spiritRootWashCount = 0;

  private ambientParticles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    phase: number;
    alpha: number;
  }> = [];

  constructor(container: HTMLElement, onHudUpdate: (snapshot: HudSnapshot) => void) {
    this.container = container;
    this.onHudUpdate = onHudUpdate;
    this.sprites = getTopDownSpriteBank();
    this.audio = new XianxiaAudio();
    this.vfx = new TopDownVfx();
    this.network = new NetworkManager();

    const saved = loadSavedProgress();
    this.hasSavedProgress = saved !== null;
    if (saved) this.applySave(saved);

    this.zoneConfig = getZoneConfig(this.zoneId);
    this.map = getWorldMap(this.zoneId);
    this.wildlife.loadZone(this.zoneId);

    this.canvas = document.createElement('canvas');
    this.canvas.className = 'w-full h-full block pixel-canvas';
    this.canvas.setAttribute('data-testid', 'game-canvas');
    this.container.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d')!;

    this.player = this.createPlayer();
    this.pet = createCompanionPet(this.petKind, this.player.x, this.player.y);
    this.initAmbientParticles();
    this.spawnAllWorldEnemies();
    this.network.connect('local_player', this.player.name);
    if (this.zoneId !== 'thanh_van_chau') {
      this.network.switchZone(this.zoneId);
    }

    this.handleResize();
    this.snapCameraToPlayer();
    this.syncBodyState();

    window.addEventListener('blur', this.onBlur);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(this.container);

    this.lastTimestamp = performance.now();
    if (typeof window !== 'undefined') {
      (window as unknown as Record<string, unknown>).__GAME_DEBUG__ = {
        getState: () => ({
          phase: this.phase,
          zoneId: this.zoneId,
          x: Math.round(this.player.x),
          y: Math.round(this.player.y),
          worldWidth: this.map.width,
          worldHeight: this.map.height,
          propsCount: this.map.props.length,
          resourcesCount: this.map.resources.length,
          enemiesCount: this.enemies.length,
          spiritStones: Math.round(this.spiritStones),
          tuVi: Math.round(this.tuVi),
          dpsPeak: this.dpsPeak,
          inPlazaFormation: this.isPlayerInPlazaFormation(),
          firstResource: this.map.resources[0] ?? null,
          bossPos: this.zoneConfig.bossAltarCenter,
          ascensionAltarPos: this.zoneConfig.ascensionAltarCenter ?? null,
          dpsStelePos: this.zoneConfig.dpsStelePosition ?? null,
          hasAscended: this.hasAscended,
          inAscensionAltar: this.isPlayerInAscensionAltar(),
          isAscending: this.ascensionRitualActive,
          realmLevel: this.realmLevel,
          kimDanGrade: this.kimDanGrade,
          spiritRoot: this.spiritRoot,
          totalLuck: this.getTotalLuck(),
          ownedManuals: [...this.ownedManuals],
          equippedManuals: [...this.equippedManuals],
          inSecretRealm: this.inSecretRealm,
          activeRift: this.activeRift,
          activeEncounter: this.activeEncounter?.id ?? null,
          activeEnvHazard: this.activeEnvHazard?.kind ?? null,
          nascentSoulActive: this.nascentSoulActive,
          heartDemonActive: this.heartDemonEnemyId !== null,
          qiDeviationTimer: Number(this.qiDeviationTimer.toFixed(1)),
          relics: getZoneRelicSpots(this.zoneId),
          cosmetics: { ...this.cosmetics },
          isAwakened: this.player.domainTimer > 0,
          awakeningBurstTimer: Number(this.awakeningBurstTimer.toFixed(2)),
          awakeningBannerTitle: this.awakeningBannerTitle,
        }),
        teleportTo: (x: number, y: number) => {
          const maxW = this.inSecretRealm ? SECRET_REALM_SIZE : this.map.width;
          const maxH = this.inSecretRealm ? SECRET_REALM_SIZE : this.map.height;
          this.player.x = Math.max(48, Math.min(maxW - 48, x));
          this.player.y = Math.max(48, Math.min(maxH - 48, y));
          this.snapCameraToPlayer();
          this.emitHud(true);
        },
        travelToZone: (z: PlayableZoneId, atDock = false) => this.travelToZone(z, atDock),
        triggerAscensionRitual: () => this.triggerAscensionRitual(),
        updateCosmetics: (patch: Partial<CosmeticConfig>) => this.updateCosmetics(patch),
        switchSect: (s: SectId) => this.switchSect(s),
        fillDaoIntent: () => {
          this.player.daoIntent = 100;
          this.emitHud(true);
        },
        triggerSkill: (skillId: SkillId) => this.triggerSkill(skillId),
        triggerAttack: () => this.triggerAttack(),
        toggleMeditate: () => this.toggleMeditate(),
        openNpc: (role: NpcRole) => {
          this.activeNpcRole = role;
          this.phase = 'npc';
          this.syncBodyState();
          this.emitHud(true);
        },
        setRealm: (lvl: number, tuVi?: number) => {
          this.realmLevel = Math.max(0, Math.min(4, Math.floor(lvl)));
          if (this.realmLevel >= 2 && !this.kimDanGrade) {
            this.kimDanGrade = 'thuong';
          }
          if (typeof tuVi === 'number') this.tuVi = tuVi;
          this.syncPlayerMaxStats(true);
          this.persist();
          this.emitHud(true);
        },
        addTuVi: (amt: number) => {
          this.tuVi += amt;
          this.emitHud(true);
        },
        spawnRiftNearPlayer: () => {
          this.activeRift = {
            x: Math.max(200, Math.min(this.map.width - 200, this.player.x + 85)),
            y: Math.max(200, Math.min(this.map.height - 200, this.player.y)),
            timeLeft: RIFT_DURATION,
          };
          this.emitHud(true);
        },
        triggerEncounter: (idx = 0) => {
          const ev = ENCOUNTER_EVENTS[idx % ENCOUNTER_EVENTS.length];
          this.activeEncounter = ev;
          this.joyX = 0;
          this.joyY = 0;
          this.emitHud(true);
        },
        dealLethalDamage: () => {
          this.player.invulnTimer = 0;
          this.player.shieldHp = 0;
          this.player.goldenBellTimer = 0;
          this.damageLocalPlayer(this.player.maxHp * 3, true);
        },
        teleportToRelic: (idx = 0) => {
          const list = getZoneRelicSpots(this.zoneId);
          const r = list[idx % list.length];
          if (r) {
            this.player.x = r.x;
            this.player.y = r.y + 32;
            this.snapCameraToPlayer();
            this.emitHud(true);
          }
        },
      };
    }
    this.emitHud(true);
    this.rafId = requestAnimationFrame(this.loop);
  }

  private getManualEffects() {
    return aggregateManualEffects(this.equippedManuals);
  }

  private getPlayerDerived() {
    return getDerivedPlayerStats(this.realmLevel, this.upgrades, this.sectId, {
      kimDanGrade: this.kimDanGrade,
      spiritRoot: this.spiritRoot,
      equippedManuals: this.equippedManuals,
    });
  }

  private getTotalLuck(): number {
    const root = getSpiritRootConfig(this.spiritRoot);
    const man = this.getManualEffects();
    return clampLuck(this.baseLuck + root.luckBonus + man.luckBonus);
  }

  private syncPlayerMaxStats(fullHeal = false): void {
    const derived = this.getPlayerDerived();
    const hpDiff = derived.maxHp - this.player.maxHp;
    this.player.maxHp = derived.maxHp;
    this.player.maxMp = derived.maxMp;
    if (fullHeal) {
      this.player.hp = derived.maxHp;
      this.player.mp = derived.maxMp;
    } else {
      if (hpDiff > 0) this.player.hp = Math.min(derived.maxHp, this.player.hp + hpDiff);
      else this.player.hp = Math.min(derived.maxHp, this.player.hp);
      this.player.mp = Math.min(derived.maxMp, this.player.mp);
    }
  }

  private initAmbientParticles(): void {
    this.ambientParticles = [];
    for (let i = 0; i < 38; i++) {
      this.ambientParticles.push({
        x: Math.random() * 960,
        y: Math.random() * 540,
        vx: (Math.random() - 0.5) * 18,
        vy: 10 + Math.random() * 18,
        size: 1.5 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.5,
      });
    }
  }

  private applySave(data: ReturnType<typeof createDefaultSave>): void {
    this.sectId = data.sectId === 'thunder' || data.sectId === 'blade' ? data.sectId : 'sword';
    this.petKind = data.petKind === 'nine_tail_fox' ? 'nine_tail_fox' : 'azure_dragon';
    this.realmLevel = data.realmLevel;
    this.tuVi = data.tuVi;
    this.spiritStones = data.spiritStones;
    this.hpPills = data.hpPills;
    this.mpPills = data.mpPills;
    this.upgrades = { ...data.upgrades };
    this.monstersSlain = data.monstersSlain;
    this.quests = createInitialQuests(data.claimedQuestIds);
    this.zoneId = data.zoneId && isZonePlayable(data.zoneId) ? data.zoneId : 'thanh_van_chau';
    this.hasAscended = Boolean(data.hasAscended);
    this.kimDanGrade = data.kimDanGrade ?? (this.realmLevel >= 2 ? 'trung' : null);
    this.breakthroughPills = typeof data.breakthroughPills === 'number' ? data.breakthroughPills : 2;
    this.envResistPills = typeof data.envResistPills === 'number' ? data.envResistPills : 2;
    this.spiritRoot = data.spiritRoot ?? 'kiem';
    this.baseLuck = typeof data.baseLuck === 'number' ? clampLuck(data.baseLuck) : 58;
    this.ownedManuals =
      Array.isArray(data.ownedManuals) && data.ownedManuals.length > 0
        ? [...data.ownedManuals]
        : ['thanh_tam_phap', 'thuan_anh_bo'];
    this.equippedManuals = Array.isArray(data.equippedManuals)
      ? data.equippedManuals.filter((m) => this.ownedManuals.includes(m)).slice(0, MAX_EQUIPPED_MANUALS)
      : ['thanh_tam_phap'];
    this.spiritRootWashCount = typeof data.spiritRootWashCount === 'number' ? data.spiritRootWashCount : 0;
    this.cosmetics = sanitizeCosmeticConfig(data.cosmetics);
  }

  private persist(): void {
    this.hasSavedProgress = true;
    saveProgress({
      sectId: this.sectId,
      petKind: this.petKind,
      realmLevel: this.realmLevel,
      tuVi: Math.round(this.tuVi),
      spiritStones: Math.round(this.spiritStones),
      hpPills: this.hpPills,
      mpPills: this.mpPills,
      upgrades: { ...this.upgrades },
      monstersSlain: this.monstersSlain,
      claimedQuestIds: this.quests.filter((q) => q.claimed).map((q) => q.id),
      zoneId: this.zoneId,
      hasAscended: this.hasAscended,
      kimDanGrade: this.kimDanGrade,
      breakthroughPills: this.breakthroughPills,
      envResistPills: this.envResistPills,
      spiritRoot: this.spiritRoot,
      baseLuck: this.baseLuck,
      ownedManuals: [...this.ownedManuals],
      equippedManuals: [...this.equippedManuals],
      spiritRootWashCount: this.spiritRootWashCount,
      cosmetics: { ...this.cosmetics },
    });
  }

  private createPlayer(): LocalPlayer {
    const derived = this.getPlayerDerived();
    return {
      name: 'Thanh Phong',
      x: this.zoneConfig.playerSpawnAtTown.x,
      y: this.zoneConfig.playerSpawnAtTown.y,
      vx: 0,
      vy: 0,
      facing: 'down',
      animState: 'idle',
      animTimer: 0,
      animDuration: 0.2,
      aimAngle: Math.PI * 0.5,
      hp: derived.maxHp,
      maxHp: derived.maxHp,
      mp: derived.maxMp,
      maxMp: derived.maxMp,
      daoIntent: 45,
      comboStep: 0,
      comboResetTimer: 0,
      attackCooldown: 0,
      dashTimer: 0,
      dashDirX: 0,
      dashDirY: 1,
      afterimageTick: 0,
      dustTick: 0,
      hitFlashTimer: 0,
      invulnTimer: 0,
      cdDash: 0,
      cdSwords: 0,
      cdSwordRain: 0,
      cdThunder: 0,
      domainTimer: 0,
      domainAttackTick: 0,
      meditateParticleTick: 0,
      shieldHp: 0,
      maxShieldHp: 0,
      shieldTimer: 0,
      whirlwindTimer: 0,
      whirlwindTick: 0,
      chatBubble: null,
      chatBubbleTimer: 0,
      isFlying: false,
      flyHeight: 0,
      flyTrailTick: 0,
      cdFormation: 0,
      cdTalisman: 0,
      goldenBellTimer: 0,
      dharmaSwingTimer: 0,
      dharmaSwingDuration: 0.34,
      dharmaSwingAngle: Math.PI * 0.5,
      dharmaSwingStep: 0,
    };
  }

  private spawnAllWorldEnemies(): void {
    this.enemies = [];
    this.bossTelegraphs = [];
    for (const sp of this.zoneConfig.monsterSpawns) {
      const st = getEnemyStats(sp.kind);
      this.enemies.push({
        id: sp.id,
        kind: sp.kind,
        archetype: st.archetype,
        name: sp.name,
        isBoss: false,
        homeX: sp.x,
        homeY: sp.y,
        patrolRadius: sp.patrolRadius,
        x: sp.x,
        y: sp.y,
        vx: 0,
        vy: 0,
        facing: 'down',
        hp: st.hp,
        maxHp: st.hp,
        speed: st.speed,
        damage: st.damage,
        attackRange: st.attackRange,
        preferredRange: st.preferredRange,
        aggroRange: st.aggroRange,
        windupDuration: st.windupDuration,
        tuViDrop: st.tuViDrop,
        stoneDrop: st.stoneDrop,
        radius: st.radius,
        alive: true,
        respawnTimer: 0,
        hitFlashTimer: 0,
        hitShakeTimer: 0,
        damagedRevealTimer: 0,
        kbVx: 0,
        kbVy: 0,
        stunTimer: 0,
        rootTimer: 0,
        slowTimer: 0,
        talismanSealTimer: 0,
        attackCooldown: 1 + Math.random(),
        combatPhase: 'idle',
        attackAngle: 0,
        windupTimer: 0,
        lungeTimer: 0,
        lungeHitApplied: false,
        bossSkillCycle: 0,
        bossEnragedTriggered: false,
        bossRoarTimer: 0,
        patrolTargetX: sp.x,
        patrolTargetY: sp.y,
        patrolWait: 1 + Math.random() * 2,
      });
    }

    // Spawn Zone World Boss (Huyết Ma Long in Thanh Vân Châu / Băng Phượng in Huyền Băng Cốc!)
    const bossStats = getEnemyStats(this.zoneConfig.bossKind);
    const altar = this.zoneConfig.bossAltarCenter;
    this.enemies.push({
      id: `${this.zoneConfig.id}_boss_main`,
      kind: this.zoneConfig.bossKind,
      archetype: 'boss',
      name: this.zoneConfig.bossName.split('·')[0].trim(),
      isBoss: true,
      homeX: altar.x,
      homeY: altar.y,
      patrolRadius: 95,
      x: altar.x,
      y: altar.y,
      vx: 0,
      vy: 0,
      facing: 'down',
      hp: bossStats.hp,
      maxHp: bossStats.hp,
      speed: bossStats.speed,
      damage: bossStats.damage,
      attackRange: bossStats.attackRange,
      preferredRange: bossStats.preferredRange,
      aggroRange: bossStats.aggroRange,
      windupDuration: bossStats.windupDuration,
      tuViDrop: bossStats.tuViDrop,
      stoneDrop: bossStats.stoneDrop,
      radius: bossStats.radius,
      alive: true,
      respawnTimer: 0,
      hitFlashTimer: 0,
      hitShakeTimer: 0,
      damagedRevealTimer: 0,
      kbVx: 0,
      kbVy: 0,
      stunTimer: 0,
      rootTimer: 0,
      slowTimer: 0,
      talismanSealTimer: 0,
      attackCooldown: 1.6,
      combatPhase: 'idle',
      attackAngle: Math.PI * 0.5,
      windupTimer: 0,
      lungeTimer: 0,
      lungeHitApplied: false,
      bossSkillCycle: 0,
      bossEnragedTriggered: false,
      bossRoarTimer: 0,
      patrolTargetX: altar.x,
      patrolTargetY: altar.y,
      patrolWait: 1,
    });
  }

  private handleResize(): void {
    const rect = this.container.getBoundingClientRect();
    const w = Math.max(320, this.container.clientWidth || rect.width || window.innerWidth);
    const h = Math.max(240, this.container.clientHeight || rect.height || window.innerHeight);
    const aspect = w / h;

    // Fixed crisp pixel vertical resolution (~420px) adapted cleanly to any landscape or portrait ratio!
    const targetH = aspect >= 1 ? 420 : 540;
    const targetW = Math.max(360, Math.min(960, Math.round(targetH * aspect)));
    if (this.viewW !== targetW || this.viewH !== targetH) {
      this.viewW = targetW;
      this.viewH = targetH;
      this.canvas.width = targetW;
      this.canvas.height = targetH;
      this.snapCameraToPlayer();
    }
  }

  private snapCameraToPlayer(): void {
    const worldW = this.inSecretRealm ? SECRET_REALM_SIZE : this.map.width;
    const worldH = this.inSecretRealm ? SECRET_REALM_SIZE : this.map.height;
    this.cameraX = Math.max(0, Math.min(Math.max(0, worldW - this.viewW), this.player.x - this.viewW * 0.5));
    this.cameraY = Math.max(0, Math.min(Math.max(0, worldH - this.viewH), this.player.y - this.viewH * 0.5));
  }

  private syncBodyState(): void {
    if (typeof document !== 'undefined') {
      document.body.dataset.state = this.phase;
    }
  }

  private onBlur = (): void => {
    this.joyX = 0;
    this.joyY = 0;
    this.keysHeld.clear();
  };

  private onKeyDown = (e: KeyboardEvent): void => {
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const key = e.key.toLowerCase();
    this.keysHeld.add(key);

    if (this.phase === 'playing') {
      if (key === ' ' || key === 'j') {
        e.preventDefault();
        this.triggerAttack();
      } else if (key === 'k' || key === 'shift') {
        this.triggerDash();
      } else if (key === '1') {
        this.triggerSkill('swords');
      } else if (key === '2') {
        this.triggerSkill('sword_rain');
      } else if (key === '3') {
        this.triggerSkill('thunder_chain');
      } else if (key === '4') {
        this.triggerSkill('taiji_domain');
      } else if (key === 'q') {
        this.triggerFormation();
      } else if (key === 'e') {
        this.triggerTalisman();
      } else if (key === 'f') {
        this.toggleFlight();
      } else if (key === 'g') {
        this.startGathering();
      } else if (key === 'm') {
        this.toggleMeditate();
      } else if (key === 'b') {
        this.triggerBreakthrough();
      } else if (key === 'escape') {
        this.pauseGame();
      }
    } else if (this.phase === 'paused' && key === 'escape') {
      this.resumeGame();
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keysHeld.delete(e.key.toLowerCase());
  };

  private getMovementInput(): { x: number; y: number } {
    if (Math.hypot(this.joyX, this.joyY) > 0.12) {
      return { x: this.joyX, y: this.joyY };
    }
    let kx = 0;
    let ky = 0;
    if (this.keysHeld.has('a') || this.keysHeld.has('arrowleft')) kx -= 1;
    if (this.keysHeld.has('d') || this.keysHeld.has('arrowright')) kx += 1;
    if (this.keysHeld.has('w') || this.keysHeld.has('arrowup')) ky -= 1;
    if (this.keysHeld.has('s') || this.keysHeld.has('arrowdown')) ky += 1;
    return { x: kx, y: ky };
  }

  public destroy(): void {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    window.removeEventListener('blur', this.onBlur);
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    this.resizeObserver?.disconnect();
    this.network.disconnect();
    if (typeof window !== 'undefined') {
      delete (window as unknown as Record<string, unknown>).__GAME_DEBUG__;
    }
    if (this.canvas.parentElement === this.container) {
      this.container.removeChild(this.canvas);
    }
  }

  // ---------------------------------------------------------------------------
  // PUBLIC CONTROLS (100% TOUCH & MOBILE-LANDSCAPE NATIVE)
  // ---------------------------------------------------------------------------
  public openSectSelect(): void {
    this.joyX = 0;
    this.joyY = 0;
    this.activeNpcRole = null;
    this.phase = 'sect_select';
    this.syncBodyState();
    this.emitHud(true);
  }

  public startWithSect(sectId: SectId): void {
    clearSavedProgress();
    this.applySave(createDefaultSave(sectId));
    this.hasSavedProgress = false;
    this.zoneId = 'thanh_van_chau';
    this.zoneConfig = getZoneConfig(this.zoneId);
    this.map = getWorldMap(this.zoneId);
    this.wildlife.loadZone(this.zoneId);
    this.network.switchZone(this.zoneId);
    this.spawnAllWorldEnemies();

    this.joyX = 0;
    this.joyY = 0;
    this.player = this.createPlayer();
    this.pet = createCompanionPet(this.petKind, this.player.x, this.player.y);
    this.localMotion = createSecondaryMotionState(this.player.x, this.player.y);
    this.projectiles = [];
    this.drops = [];
    this.bossTelegraphs = [];
    this.groundHazards = [];
    this.playerRootTimer = 0;
    this.resourceRespawns.clear();
    this.gatheringNodeId = null;
    this.gatherTimer = 0;
    this.dpsSteleHits = [];
    this.dpsPeak = 0;
    this.dpsSteleFlash = 0;
    this.dpsSteleShake = 0;
    this.activeFormation = null;
    this.flightTrail = [];
    this.groundCracks = [];
    this.tribulationSkyIntensity = 0;
    this.tribulationFlashAlpha = 0;
    this.ascensionPillarTimer = 0;
    this.vfx.clear();
    this.tribulationTimer = 0;
    this.activeNpcRole = null;
    this.snapCameraToPlayer();

    const sect = getSectConfig(this.sectId);
    this.phase = 'playing';
    this.syncBodyState();
    this.showBanner(
      `${sect.name.toUpperCase()} · NHẬP ĐẠO!`,
      `${this.zoneConfig.name} · ${sect.shortName}`,
      sectId === 'thunder' ? 'violet' : sectId === 'blade' ? 'crimson' : 'jade',
      3.0
    );
    this.persist();
    this.audio.playBreakthrough();
    this.emitHud(true);
  }

  public switchSect(sectId: SectId): void {
    if (this.sectId === sectId) {
      this.activeNpcRole = null;
      this.phase = 'playing';
      this.syncBodyState();
      this.emitHud(true);
      return;
    }

    const p = this.player;
    const hpRatio = p.maxHp > 0 ? p.hp / p.maxHp : 1;
    const mpRatio = p.maxMp > 0 ? p.mp / p.maxMp : 1;

    this.sectId = sectId;
    const derived = this.getPlayerDerived();
    p.maxHp = derived.maxHp;
    p.maxMp = derived.maxMp;
    p.hp = Math.max(1, Math.min(derived.maxHp, Math.round(derived.maxHp * hpRatio)));
    p.mp = Math.max(0, Math.min(derived.maxMp, Math.round(derived.maxMp * mpRatio)));
    p.cdSwords = 0;
    p.cdSwordRain = 0;
    p.cdThunder = 0;
    p.domainTimer = 0;
    p.whirlwindTimer = 0;
    p.shieldHp = 0;
    p.maxShieldHp = 0;
    p.shieldTimer = 0;
    p.comboStep = 0;
    p.animState = 'idle';

    const sect = getSectConfig(sectId);
    this.activeNpcRole = null;
    this.phase = 'playing';
    this.syncBodyState();
    this.vfx.addRing(p.x, p.y, 120, sect.accentHex, 0.52, 0.2);
    this.vfx.burst(p.x, p.y, 26, [sect.accentHex, sect.secondaryHex, '#ffffff'], 55, 190, 3.8, true);
    this.vfx.addText(p.x, p.y - 44, `CHUYỂN PHÁI · ${sect.shortName.toUpperCase()}!`, sect.secondaryHex, 13);
    this.showBanner(
      `CHUYỂN SANG ${sect.name.toUpperCase()}`,
      `Toàn bộ chiêu thức & ngoại hình đã đổi thành ${sect.shortName}`,
      sectId === 'thunder' ? 'violet' : sectId === 'blade' ? 'crimson' : 'jade',
      2.6
    );
    this.audio.playBreakthrough();
    this.persist();
    this.emitHud(true);
  }

  public updateCosmetics(patch: Partial<CosmeticConfig>): void {
    this.cosmetics = sanitizeCosmeticConfig({ ...this.cosmetics, ...patch });
    const p = this.player;
    const sect = getSectConfig(this.sectId);
    this.vfx.addRing(p.x, p.y, 76, sect.secondaryHex, 0.36, 0.14);
    this.vfx.burst(p.x, p.y - 12, 16, [sect.accentHex, sect.secondaryHex, '#fef08a', '#ffffff'], 35, 130, 3.0, true);
    this.vfx.addText(p.x, p.y - 44, 'ĐỔI NGOẠI HÌNH!', '#fef08a', 12);
    this.audio.playSkillSwords();
    this.persist();
    this.emitHud(true);
  }

  public startGame(freshReset = false): void {
    if (freshReset) {
      this.openSectSelect();
      return;
    }
    const saved = loadSavedProgress();
    if (saved) this.applySave(saved);

    this.zoneConfig = getZoneConfig(this.zoneId);
    this.map = getWorldMap(this.zoneId);
    this.wildlife.loadZone(this.zoneId);
    this.network.switchZone(this.zoneId);
    this.spawnAllWorldEnemies();

    this.joyX = 0;
    this.joyY = 0;
    this.player = this.createPlayer();
    this.pet = createCompanionPet(this.petKind, this.player.x, this.player.y);
    this.localMotion = createSecondaryMotionState(this.player.x, this.player.y);
    this.projectiles = [];
    this.drops = [];
    this.bossTelegraphs = [];
    this.groundHazards = [];
    this.playerRootTimer = 0;
    this.resourceRespawns.clear();
    this.gatheringNodeId = null;
    this.gatherTimer = 0;
    this.dpsSteleHits = [];
    this.dpsPeak = 0;
    this.activeFormation = null;
    this.flightTrail = [];
    this.groundCracks = [];
    this.tribulationSkyIntensity = 0;
    this.tribulationFlashAlpha = 0;
    this.ascensionPillarTimer = 0;
    this.awakeningBurstTimer = 0;
    this.awakeningBannerTimer = 0;
    this.awakeningBannerTitle = null;
    this.awakeningBannerSubtitle = null;
    this.vfx.clear();
    this.tribulationTimer = 0;
    this.activeNpcRole = null;
    this.snapCameraToPlayer();

    this.phase = 'playing';
    this.syncBodyState();
    this.showBanner(
      this.zoneConfig.name.toUpperCase(),
      this.zoneConfig.subtitle,
      this.getZoneBannerTone(this.zoneId),
      3.0
    );
    this.persist();
    this.audio.playBreakthrough();
    this.emitHud(true);
  }

  private getZoneBannerTone(z: PlayableZoneId): 'jade' | 'gold' | 'crimson' | 'violet' {
    if (z === 'huyen_bang_coc' || z === 'nam_thien_tien_vuc') return 'violet';
    if (z === 'xich_hoa_hoang_mac') return 'crimson';
    if (z === 'dang_tien_dai') return 'gold';
    return 'jade';
  }

  private isPlayerInAscensionAltar(): boolean {
    const center = this.zoneConfig.ascensionAltarCenter;
    const radius = this.zoneConfig.ascensionAltarRadius ?? 185;
    if (!center) return false;
    return Math.hypot(this.player.x - center.x, this.player.y - center.y) <= radius;
  }

  private isPlayerNearDescentPortal(): boolean {
    const portal = this.zoneConfig.descentPortalPosition;
    if (!portal) return false;
    return Math.hypot(this.player.x - portal.x, this.player.y - portal.y) <= 130;
  }

  public triggerAscensionRitual(): void {
    if (this.phase !== 'playing' || this.ascensionRitualActive) return;
    const center = this.zoneConfig.ascensionAltarCenter;
    if (center) {
      this.player.x = center.x;
      this.player.y = center.y;
    }
    this.joyX = 0;
    this.joyY = 0;
    this.gatheringNodeId = null;
    this.gatherTimer = 0;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.isFlying = false;
    this.player.flyHeight = 0;
    this.player.animState = 'tribulation';
    this.player.invulnTimer = 5.0;

    this.ascensionRitualActive = true;
    this.ascensionRitualTimer = 0;
    this.ascensionNextStrike = 0.68;
    this.ascensionBurstDone = false;
    this.ascensionPillarStarted = false;
    this.ascensionElevation = 0;
    this.ascensionPillarColor = '#facc15';
    this.shakeTrauma = 0.45;
    this.audio.playDomainExpansion();
    this.showBanner(
      'CỬU TRỌNG THIÊN KIẾP GIÁNG LÂM',
      'Đăng Tiên Cổ Trận kích hoạt — Chuẩn bị Độ Kiếp Phi Thăng!',
      'gold',
      2.2
    );
    this.emitHud(true);
  }

  public openWorldMap(): void {
    if (this.phase !== 'playing' && this.phase !== 'paused' && this.phase !== 'npc') return;
    this.joyX = 0;
    this.joyY = 0;
    this.activeNpcRole = null;
    this.phase = 'world_map';
    this.syncBodyState();
    this.emitHud(true);
  }

  public closeWorldMap(): void {
    if (this.phase !== 'world_map') return;
    this.phase = 'playing';
    this.syncBodyState();
    this.emitHud(true);
  }

  public travelToZone(targetZone: PlayableZoneId, spawnAtDock = true): void {
    this.zoneId = targetZone;
    this.zoneConfig = getZoneConfig(targetZone);
    this.map = getWorldMap(targetZone);
    this.wildlife.loadZone(targetZone);

    this.joyX = 0;
    this.joyY = 0;
    this.projectiles = [];
    this.drops = [];
    this.bossTelegraphs = [];
    this.groundHazards = [];
    this.playerRootTimer = 0;
    this.resourceRespawns.clear();
    this.gatheringNodeId = null;
    this.gatherTimer = 0;
    this.relicRespawns.clear();
    this.exploringRelicId = null;
    this.relicTimer = 0;
    this.activeRift = null;
    this.inSecretRealm = false;
    this.secretRealmReturn = null;
    this.secretRealmChests = [];
    this.savedOverworldEnemies = [];
    this.activeEncounter = null;
    this.relicTrapCircles = [];
    this.heartDemonEnemyId = null;
    this.dpsSteleHits = [];
    this.dpsPeak = 0;
    this.activeFormation = null;
    this.flightTrail = [];
    this.groundCracks = [];
    this.vfx.clear();
    this.botLastSkillSeqSeen.clear();
    this.bossDamageByPlayer = 0;
    this.activeNpcRole = null;

    const spawn = spawnAtDock ? this.zoneConfig.playerSpawnAtDock : this.zoneConfig.playerSpawnAtTown;
    this.player.x = spawn.x;
    this.player.y = spawn.y;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.isFlying = false;
    this.player.flyHeight = 0;
    this.player.facing = 'right';
    this.player.animState = 'idle';
    this.player.invulnTimer = 1.8;
    this.pet = createCompanionPet(this.petKind, this.player.x, this.player.y);

    this.spawnAllWorldEnemies();
    this.network.switchZone(targetZone);
    this.localMotion = createSecondaryMotionState(this.player.x, this.player.y);
    this.remoteMotions.clear();
    this.remoteDustTicks.clear();
    this.remoteDashTicks.clear();
    this.snapCameraToPlayer();

    this.phase = 'playing';
    this.syncBodyState();
    const arrivalSub = this.zoneConfig.isImmortalRealm
      ? `Tiên Giới mở rộng · ${this.zoneConfig.subtitle}`
      : `Linh Chu đã cập bến · ${this.zoneConfig.subtitle}`;
    this.showBanner(
      this.zoneConfig.name.toUpperCase(),
      arrivalSub,
      this.getZoneBannerTone(targetZone),
      3.2
    );
    this.persist();
    this.audio.playBreakthrough();
    this.emitHud(true);
  }

  public reviveAtTown(): void {
    if (this.inSecretRealm) {
      this.inSecretRealm = false;
      this.secretRealmReturn = null;
      this.secretRealmChests = [];
      if (this.savedOverworldEnemies.length > 0) {
        this.enemies = this.savedOverworldEnemies;
        this.savedOverworldEnemies = [];
      } else {
        this.spawnAllWorldEnemies();
      }
    }
    this.nascentSoulActive = false;
    this.nascentSoulTimer = 0;
    this.qiDeviationTimer = 0;
    this.heartDemonEnemyId = null;
    this.activeEncounter = null;
    const derived = this.getPlayerDerived();
    this.player.hp = derived.maxHp;
    this.player.maxHp = derived.maxHp;
    this.player.mp = derived.maxMp;
    this.player.maxMp = derived.maxMp;
    this.player.x = this.zoneConfig.playerSpawnAtTown.x;
    this.player.y = this.zoneConfig.playerSpawnAtTown.y;
    this.player.isFlying = false;
    this.player.flyHeight = 0;
    this.player.goldenBellTimer = 0;
    this.player.animState = 'idle';
    this.player.invulnTimer = 2.0;
    this.pet = createCompanionPet(this.petKind, this.player.x, this.player.y);
    this.snapCameraToPlayer();
    this.phase = 'playing';
    this.syncBodyState();
    this.audio.playHeal();
    this.emitHud(true);
  }

  public pauseGame(): void {
    if (this.phase !== 'playing') return;
    this.joyX = 0;
    this.joyY = 0;
    this.phase = 'paused';
    this.syncBodyState();
    this.emitHud(true);
  }

  public resumeGame(): void {
    if (this.phase !== 'paused' && this.phase !== 'npc' && this.phase !== 'world_map') return;
    this.activeNpcRole = null;
    this.phase = 'playing';
    this.syncBodyState();
    this.emitHud(true);
  }

  public returnToTitle(): void {
    this.joyX = 0;
    this.joyY = 0;
    this.activeNpcRole = null;
    this.phase = 'title';
    this.player.x = this.zoneConfig.playerSpawnAtTown.x;
    this.player.y = this.zoneConfig.playerSpawnAtTown.y;
    this.snapCameraToPlayer();
    this.syncBodyState();
    this.emitHud(true);
  }

  public toggleMute(): void {
    this.audio.toggleMute();
    this.emitHud(true);
  }

  public toggleCombatMode(): void {
    this.combatMode = this.combatMode === 'peace' ? 'pk' : 'peace';
    this.vfx.addText(
      this.player.x,
      this.player.y - 34,
      this.combatMode === 'pk' ? 'BẬT ĐỒ SÁT (PvP)!' : 'CHẾ ĐỘ HÒA BÌNH',
      this.combatMode === 'pk' ? '#fb7185' : '#5eead4',
      12
    );
    this.emitHud(true);
  }

  public setJoystick(dx: number, dy: number): void {
    this.joyX = Math.max(-1, Math.min(1, dx));
    this.joyY = Math.max(-1, Math.min(1, dy));
    if (Math.hypot(this.joyX, this.joyY) > 0.15) {
      if (this.gatheringNodeId) this.cancelGathering();
      if (this.player.animState === 'meditate') {
        this.player.animState = 'idle';
        this.emitHud(true);
      }
    }
  }

  public triggerDash(): void {
    if (this.phase !== 'playing') return;
    const p = this.player;
    if (p.animState === 'tribulation' || p.animState === 'dead' || p.cdDash > 0) return;

    this.cancelGathering();
    this.exploringRelicId = null;
    this.relicTimer = 0;
    if (this.playerRootTimer > 0) {
      this.playerRootTimer = 0;
      this.vfx.addText(p.x, p.y - 42, 'THUẤN BỘ · PHÁ XÍCH!', '#5eead4', 11);
    }
    if (p.animState === 'meditate') p.animState = 'idle';
    const norm =
      Math.hypot(this.joyX, this.joyY) > 0.15
        ? normalizeVector(this.joyX, this.joyY)
        : this.facingToVector(p.facing);
    p.dashDirX = norm.x;
    p.dashDirY = norm.y;
    p.dashTimer = 0.21;
    p.afterimageTick = 0; // Immediately emit first afterimage so 3-4 trail clearly!
    p.cdDash = Number((SKILL_COOLDOWNS.dash * this.getManualEffects().dashCdMult).toFixed(2));
    p.invulnTimer = Math.max(p.invulnTimer, 0.28);
    p.animState = 'dash';
    p.aimAngle = Math.atan2(norm.y, norm.x);
    p.facing = vectorToDirection4(norm.x, norm.y, p.facing);
    this.audio.playDash();
    const realm = getRealmConfig(this.realmLevel);
    this.vfx.burst(p.x, p.y, 10, [realm.auraPrimary, '#ffffff'], 40, 120, 3, true);
    this.emitHud(true);
  }

  private landFromFlight(silent = false): void {
    const p = this.player;
    if (!p.isFlying) return;
    p.isFlying = false;
    if (!this.inSecretRealm) {
      const safe = findSafeLandingPoint(p.x, p.y, 13, this.map);
      p.x = safe.x;
      p.y = safe.y;
    }
    if (!silent) {
      const sect = getSectConfig(this.sectId);
      this.vfx.addRing(p.x, p.y, 44, sect.accentHex, 0.28);
      this.vfx.addDust(p.x, p.y, this.getDustBiomeAt(p.x, p.y));
    }
  }

  public toggleFlight(): void {
    if (this.phase !== 'playing') return;
    const p = this.player;
    if (p.animState === 'tribulation' || p.animState === 'dead' || this.nascentSoulActive) return;
    if (!canUseFlight(this.realmLevel, this.hasAscended)) {
      this.vfx.addText(p.x, p.y - 42, 'Cần đột phá Trúc Cơ Kỳ để Ngự Kiếm!', '#fda4af', 12);
      this.showBanner(
        'CHƯA MỞ KHÓA NGỰ KIẾM PHI HÀNH',
        'Đạt cảnh giới Trúc Cơ Kỳ để Ngự Kiếm vượt sông biển & tăng tầm chiêu thức!',
        'violet',
        2.4
      );
      this.emitHud(true);
      return;
    }
    if (p.isFlying) {
      this.landFromFlight(false);
      this.vfx.addText(p.x, p.y - 36, 'HẠ KIẾM', '#cbd5e1', 11);
      this.emitHud(true);
      return;
    }
    if (p.animState === 'meditate') p.animState = 'idle';
    this.cancelGathering();
    this.exploringRelicId = null;
    this.relicTimer = 0;
    p.isFlying = true;
    p.dashTimer = 0;
    p.animTimer = 0;
    p.animState = 'idle';
    const sect = getSectConfig(this.sectId);
    this.audio.playDash();
    this.vfx.addRing(p.x, p.y, 64, sect.accentHex, 0.36, 0.16);
    this.vfx.burst(p.x, p.y - 8, 16, [sect.accentHex, sect.secondaryHex, '#ffffff'], 45, 145, 3.2, true);
    const label =
      this.sectId === 'thunder'
        ? 'NGỰ LÔI VÂN PHI HÀNH!'
        : this.sectId === 'blade'
          ? 'NGỰ HỎA ĐAO PHI HÀNH!'
          : 'NGỰ KIẾM PHI HÀNH!';
    this.vfx.addText(p.x, p.y - 44, label, sect.secondaryHex, 12);
    this.emitHud(true);
  }

  public switchPet(kind?: PetKind): void {
    const nextKind: PetKind =
      kind ?? (this.petKind === 'azure_dragon' ? 'nine_tail_fox' : 'azure_dragon');
    this.petKind = nextKind;
    this.pet.kind = nextKind;
    const cfg = getPetConfig(nextKind);
    this.vfx.addRing(this.pet.x, this.pet.y, 46, cfg.primaryColor, 0.38, 0.16);
    this.vfx.burst(
      this.pet.x,
      this.pet.y - 8,
      16,
      [cfg.primaryColor, cfg.secondaryColor, '#ffffff'],
      35,
      125,
      3,
      true
    );
    this.vfx.addText(this.player.x, this.player.y - 44, `LINH THÚ · ${cfg.name.toUpperCase()}!`, cfg.secondaryColor, 12);
    this.audio.playPickup(true);
    this.persist();
    this.emitHud(true);
  }

  public triggerFormation(): void {
    if (this.phase !== 'playing') return;
    const p = this.player;
    if (p.animState === 'tribulation' || p.animState === 'dead') return;
    if (p.cdFormation > 0) return;
    if (p.mp < FORMATION_MP_COST) {
      this.vfx.addText(p.x, p.y - 36, 'Không đủ Linh Lực!', '#7dd3fc', 11);
      return;
    }

    this.cancelGathering();
    this.landFromFlight(true);
    if (p.animState === 'meditate') p.animState = 'idle';
    p.cdFormation = FORMATION_COOLDOWN;
    p.mp -= FORMATION_MP_COST;
    p.animState = 'skill';
    p.animDuration = 0.3;
    p.animTimer = p.animDuration;

    const region = getRegionAt(p.x, p.y, this.zoneId);
    const hasHostiles = this.enemies.some(
      (e) => e.alive && Math.hypot(e.x - p.x, e.y - p.y) <= FORMATION_DETECT_RANGE
    );
    const mode = determineFormationMode(region.isSafeZone, hasHostiles);
    this.activeFormation = createActiveFormation(p.x, p.y, mode);

    const primary = mode === 'tu_linh' ? '#38bdf8' : '#ef4444';
    this.vfx.addRing(p.x, p.y, 145, primary, 0.48, 0.2);
    for (const c of this.activeFormation.flagCorners) {
      this.vfx.burst(c.x, c.y - 10, 10, [primary, '#facc15', '#ffffff'], 35, 115, 2.8, true);
    }
    this.vfx.addText(
      p.x,
      p.y - 44,
      mode === 'tu_linh' ? 'CẮM TRẬN KỲ · TỤ LINH TRẬN!' : 'CẮM TRẬN KỲ · TRU TIÊN TRẤN YÊU TRẬN!',
      mode === 'tu_linh' ? '#7dd3fc' : '#fde047',
      12
    );
    this.audio.playDomainExpansion();
    this.emitHud(true);
  }

  public triggerTalisman(): void {
    if (this.phase !== 'playing') return;
    const p = this.player;
    if (p.animState === 'tribulation' || p.animState === 'dead') return;
    if (p.cdTalisman > 0) return;
    if (p.mp < TALISMAN_MP_COST) {
      this.vfx.addText(p.x, p.y - 36, 'Không đủ Linh Lực!', '#7dd3fc', 11);
      return;
    }

    this.cancelGathering();
    this.landFromFlight(true);
    if (p.animState === 'meditate') p.animState = 'idle';
    p.cdTalisman = TALISMAN_COOLDOWN;
    p.mp -= TALISMAN_MP_COST;
    p.goldenBellTimer = GOLDEN_BELL_DURATION;
    p.animState = 'skill';
    p.animDuration = 0.28;
    p.animTimer = p.animDuration;

    const aim = this.getAutoAimAngle(360);
    p.aimAngle = aim;
    p.facing = vectorToDirection4(Math.cos(aim), Math.sin(aim), p.facing);
    const derived = getDerivedPlayerStats(this.realmLevel, this.upgrades, this.sectId);
    const target = this.findNearestHostileEnemy(380);

    for (let i = 0; i < 3; i++) {
      const spread = (i - 1) * 0.42;
      const a = aim + spread;
      this.projectiles.push({
        id: this.nextId++,
        fromPlayer: true,
        fromRemote: false,
        kind: 'talisman_seal',
        x: p.x + Math.cos(a) * 16,
        y: p.y + Math.sin(a) * 16,
        vx: Math.cos(a) * 330,
        vy: Math.sin(a) * 330,
        speed: 365,
        damage: Math.round(24 * derived.attackMult),
        radius: 14,
        color: '#facc15',
        life: 1.65,
        targetEnemyId: target?.id ?? null,
        homing: true,
        isRootTalisman: true,
      });
    }

    this.vfx.addRing(p.x, p.y, 76, '#facc15', 0.42, 0.18);
    this.vfx.burst(p.x, p.y - 12, 16, ['#facc15', '#fef08a', '#fb923c'], 40, 130, 3, true);
    this.vfx.addText(p.x, p.y - 44, 'ĐỊNH THÂN PHÙ · KIM QUANG HỘ THỂ!', '#fef08a', 12);
    this.audio.playSkillSwords();
    this.emitHud(true);
  }

  public triggerAttack(): void {
    if (this.phase !== 'playing') return;
    const p = this.player;
    if (p.animState === 'tribulation' || p.animState === 'dead' || p.attackCooldown > 0 || this.nascentSoulActive || this.activeEncounter) return;

    this.cancelGathering();
    this.exploringRelicId = null;
    this.relicTimer = 0;
    const wasFlying = p.isFlying;
    if (wasFlying) this.landFromFlight(true);
    const cancelledMeditate = p.animState === 'meditate';
    if (cancelledMeditate) p.animState = 'idle';
    const domainBoost =
      p.domainTimer > 0 ? (this.sectId === 'blade' ? 0.56 : 0.65) : 1;
    p.comboStep = ((p.comboStep + 1) % 3) as 0 | 1 | 2;
    const isThirdHit = p.comboStep === 2;
    p.attackCooldown =
      (this.sectId === 'blade'
        ? isThirdHit
          ? 0.34
          : 0.27
        : this.sectId === 'thunder'
          ? isThirdHit
            ? 0.3
            : 0.23
          : isThirdHit
            ? 0.31
            : 0.24) * domainBoost;
    p.comboResetTimer = 1.25;
    p.animState = 'attack';
    p.animDuration = isThirdHit ? 0.26 : 0.19;
    p.animTimer = p.animDuration;

    const reachMult = getSkillReachMultiplier(this.realmLevel, this.kimDanGrade);
    const aimRange = Math.round((this.sectId === 'thunder' ? 330 : 260) * reachMult);
    const aimAngle = this.getAutoAimAngle(aimRange);
    p.aimAngle = aimAngle;
    p.facing = vectorToDirection4(Math.cos(aimAngle), Math.sin(aimAngle), p.facing);

    const derived = this.getPlayerDerived();
    const realm = getRealmConfig(this.realmLevel);

    // Synchronize Towering Dharma Avatar swing ONLY when Hóa Thần+ (or Tán Tiên) AND Ultimate Domain active!
    const isAwakened = p.domainTimer > 0;
    const awakenedSlashMult = isAwakened ? 1.4 : 1.0;
    const dharmaActive = isAwakened && hasDharmaAvatarUnlocked(this.realmLevel, this.hasAscended);
    if (dharmaActive) {
      p.dharmaSwingDuration = 0.34;
      p.dharmaSwingTimer = 0.34;
      p.dharmaSwingAngle = aimAngle;
      p.dharmaSwingStep = p.comboStep;
      this.triggerDharmaBonusAttack(aimAngle, derived.attackMult);
    }

    // -----------------------------------------------------------------------
    // SECT 2: CỬU TIÊU LÔI ĐIỆN (LÔI TU) — Branching Lightning + Residual Electric Ground Patch!
    // -----------------------------------------------------------------------
    if (this.sectId === 'thunder') {
      if (!isThirdHit) {
        this.audio.playSlash(((p.comboStep + 1) as 1 | 2 | 3));
        const boltDmg = Math.round((p.comboStep === 1 ? 24 : 21) * derived.attackMult);
        this.projectiles.push({
          id: this.nextId++,
          fromPlayer: true,
          fromRemote: false,
          kind: 'thunder_bolt',
          x: p.x + Math.cos(aimAngle) * 16,
          y: p.y + Math.sin(aimAngle) * 16,
          vx: Math.cos(aimAngle) * 540,
          vy: Math.sin(aimAngle) * 540,
          speed: 540,
          damage: boltDmg,
          radius: Math.round(14 * (isAwakened ? 1.35 : 1)),
          color: '#c084fc',
          life: 0.65,
          targetEnemyId: null,
          homing: false,
        });
        // Crisp short branching muzzle spark arc
        const sparkX = p.x + Math.cos(aimAngle) * (36 * awakenedSlashMult);
        const sparkY = p.y - 10 + Math.sin(aimAngle) * (36 * awakenedSlashMult);
        this.vfx.addLightning(p.x, p.y - 12, sparkX, sparkY, '#a855f7', false, 0.16, true);
        this.vfx.burst(
          p.x + Math.cos(aimAngle) * 16,
          p.y - 10 + Math.sin(aimAngle) * 10,
          7,
          ['#c084fc', '#38bdf8', '#ffffff'],
          40,
          120,
          2.6,
          true
        );
      } else {
        // Hit 3: Branching Chain Lightning bouncing across up to 3 nearby enemies + 1s static patch!
        this.audio.playThunder();
        const primary = this.findNearestHostileEnemy(300);
        const chainDmg = Math.round(35 * derived.attackMult);
        if (primary) {
          const hitChain: WorldEnemy[] = [primary];
          let prevX = p.x;
          let prevY = p.y - 14;
          let cur: WorldEnemy | null = primary;
          while (cur && hitChain.length <= 3) {
            const crit = Math.random() < derived.critChance || hitChain.length === 1;
            const dmg = Math.round(chainDmg * (crit ? 1.4 : 1) * (hitChain.length === 1 ? 1 : 0.82));
            const dx = cur.x - prevX;
            const dy = cur.y - prevY;
            const d = Math.hypot(dx, dy) || 1;
            this.vfx.addLightning(prevX, prevY, cur.x, cur.y - 12, '#a855f7', isAwakened, 0.34, true);
            this.vfx.addLightning(prevX, prevY, cur.x, cur.y - 12, '#38bdf8', false, 0.24, true);
            this.vfx.addGroundDecal('electric_patch', cur.x, cur.y, 36 * awakenedSlashMult, 1.0);
            this.damageEnemy(cur, dmg, crit, true, { x: dx / d, y: dy / d }, 185);
            prevX = cur.x;
            prevY = cur.y - 12;

            if (hitChain.length >= 3) break;
            let nextHop: WorldEnemy | null = null;
            let bestDist = 175;
            for (const cand of this.enemies) {
              if (!cand.alive || hitChain.includes(cand)) continue;
              const cd = Math.hypot(cand.x - cur.x, cand.y - cur.y);
              if (cd < bestDist) {
                bestDist = cd;
                nextHop = cand;
              }
            }
            if (nextHop) hitChain.push(nextHop);
            cur = nextHop;
          }
          this.hitstopTimer = Math.max(this.hitstopTimer, 0.032);
          this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.22);
          p.daoIntent = Math.min(100, p.daoIntent + 10);
          p.mp = Math.min(p.maxMp, p.mp + 5);
        } else {
          // Check Thạch Bi Thí Luyện (DPS Test Stele) in Town!
          const stele = this.zoneConfig.dpsStelePosition;
          if (stele && Math.hypot(stele.x - p.x, stele.y - p.y) <= 300) {
            const crit = Math.random() < derived.critChance;
            const dmg = Math.round(chainDmg * (crit ? 1.4 : 1));
            this.vfx.addLightning(p.x, p.y - 12, stele.x, stele.y - 26, '#a855f7', isAwakened, 0.34, true);
            this.vfx.addLightning(p.x, p.y - 12, stele.x, stele.y - 26, '#38bdf8', false, 0.24, true);
            this.vfx.addGroundDecal('electric_patch', stele.x, stele.y, 38 * awakenedSlashMult, 1.0);
            this.hitDpsStele(dmg, crit);
          } else {
            // Whiff branching lightning arc forward + crackling ground static patch!
            const tx = p.x + Math.cos(aimAngle) * (155 * (isAwakened ? 1.2 : 1));
            const ty = p.y + Math.sin(aimAngle) * (155 * (isAwakened ? 1.2 : 1));
            this.vfx.addLightning(p.x, p.y - 12, tx, ty - 12, '#a855f7', isAwakened, 0.32, true);
            this.vfx.addRing(tx, ty, 44 * awakenedSlashMult, '#38bdf8', 0.26);
            this.vfx.addGroundDecal('electric_patch', tx, ty, 36 * awakenedSlashMult, 1.0);
          }
        }
      }
      if (cancelledMeditate) this.emitHud(true);
      return;
    }

    // -----------------------------------------------------------------------
    // SECT 3: HUYẾT SÁT ĐAO MÔN (ĐAO TU) — Heavy Fiery Blade Arcs + Embers + Hit 3 Molten Fissure!
    // -----------------------------------------------------------------------
    if (this.sectId === 'blade') {
      if (isThirdHit) {
        this.moveWithWorldCollision(p, Math.cos(aimAngle) * 20, Math.sin(aimAngle) * 20, 13);
        this.vfx.addDust(p.x, p.y, this.getDustBiomeAt(p.x, p.y));
      }

      const baseDmg = isThirdHit ? 42 : p.comboStep === 1 ? 28 : 25;
      const reach = Math.round((isThirdHit ? 116 : 96) * reachMult);
      const slamX = p.x + Math.cos(aimAngle) * (isThirdHit ? 26 : 16);
      const slamY = p.y + Math.sin(aimAngle) * (isThirdHit ? 26 : 16);

      this.audio.playSlash(((p.comboStep + 1) as 1 | 2 | 3));
      this.vfx.addSlash(
        slamX,
        slamY,
        aimAngle,
        reach * (isThirdHit ? 0.82 : 0.78) * awakenedSlashMult,
        isThirdHit ? '#dc2626' : '#f97316',
        '#fef08a',
        isThirdHit ? 'spin360' : p.comboStep === 1 ? 'right' : 'left',
        'blade',
        isAwakened ? 1.28 : 1.05
      );

      // Flying fiery ember sparks spraying along the heavy blade arc
      for (let s = 0; s < (isThirdHit ? 10 : 6); s++) {
        const sparkAng = aimAngle + (s - 3) * 0.28;
        const spd = 75 + Math.random() * 115;
        this.vfx.spawnParticle(
          slamX + Math.cos(sparkAng) * (reach * 0.45),
          slamY + Math.sin(sparkAng) * (reach * 0.35),
          Math.cos(sparkAng) * spd,
          Math.sin(sparkAng) * spd * 0.75,
          s % 2 === 0 ? 3.4 : 2.6,
          s % 3 === 0 ? '#fef08a' : s % 2 === 0 ? '#f97316' : '#ef4444',
          0.32 + Math.random() * 0.2,
          true,
          10,
          45 + Math.random() * 55
        );
      }

      if (isThirdHit) {
        // Hit 3 slams great-blade into the earth creating a glowing molten lava fissure!
        this.vfx.addGroundDecal('lava_fissure', slamX, slamY, 54 * awakenedSlashMult, 1.3);
        this.vfx.addRing(slamX, slamY, 102 * awakenedSlashMult, '#ef4444', 0.34, 0.16);
        this.vfx.addRing(slamX, slamY, 64 * awakenedSlashMult, '#fb923c', 0.26, 0.12);
        this.vfx.burst(slamX, slamY, 20, ['#ef4444', '#fb923c', '#fde047'], 50, 185, 3.6, true);
      }

      // Huyết Ma Lãnh Địa passive: EVERY basic slash explodes in a fiery shockwave!
      const domainExplosion = isAwakened;
      if (domainExplosion) {
        this.vfx.addRing(slamX, slamY, 102, '#dc2626', 0.28, 0.14);
        this.vfx.burst(slamX, slamY, 12, ['#dc2626', '#fb923c', '#fde047'], 55, 165, 3.2, true);
      }

      let landed = false;
      let landedCrit = false;
      for (const e of this.enemies) {
        if (!e.alive) continue;
        const dx = e.x - p.x;
        const dy = e.y - p.y;
        const dist = Math.hypot(dx, dy);
        const distToSlam = Math.hypot(e.x - slamX, e.y - slamY);
        const inHit =
          (dist <= reach + e.radius &&
            (isThirdHit || Math.abs(this.angleDiff(Math.atan2(dy, dx), aimAngle)) <= 1.52 || dist < 40)) ||
          (domainExplosion && distToSlam <= 96 + e.radius);
        if (inHit) {
          const crit = Math.random() < derived.critChance || isThirdHit;
          const dmg = Math.round(
            baseDmg * derived.attackMult * (crit ? 1.5 : 1) * (domainExplosion ? 1.2 : 1)
          );
          const kbDir =
            dist > 1 ? { x: dx / dist, y: dy / dist } : { x: Math.cos(aimAngle), y: Math.sin(aimAngle) };
          this.damageEnemy(e, dmg, crit, true, kbDir, isThirdHit ? 350 : 210);
          landed = true;
          if (crit) landedCrit = true;
        }
      }

      this.tryPvpMelee(aimAngle, reach, Math.round(baseDmg * derived.attackMult));

      // Check Thạch Bi Thí Luyện (DPS Test Stele)
      const bladeSteleCrit = Math.random() < derived.critChance || isThirdHit;
      const bladeSteleDmg = Math.round(
        baseDmg * derived.attackMult * (bladeSteleCrit ? 1.5 : 1) * (domainExplosion ? 1.2 : 1)
      );
      if (this.tryHitDpsSteleInRadius(slamX, slamY, reach, bladeSteleDmg, bladeSteleCrit)) {
        landed = true;
        if (bladeSteleCrit) landedCrit = true;
      }

      if (landed) {
        if (isThirdHit) {
          // Hit 3 Huyết Hấp lifesteal!
          const heal = Math.max(8, Math.round(p.maxHp * 0.06));
          p.hp = Math.min(p.maxHp, p.hp + heal);
          this.vfx.addText(p.x, p.y - 42, `+${heal} HP`, '#4ade80', 12);
        }
        if (isThirdHit || landedCrit) {
          this.hitstopTimer = Math.max(this.hitstopTimer, isThirdHit ? 0.042 : 0.034);
        }
        this.shakeTrauma = Math.min(1, this.shakeTrauma + (isThirdHit ? 0.34 : landedCrit ? 0.22 : 0.14));
        p.daoIntent = Math.min(100, p.daoIntent + (isThirdHit ? 10 : 7));
        p.mp = Math.min(p.maxMp, p.mp + 4);
      }
      if (cancelledMeditate) this.emitHud(true);
      return;
    }

    // -----------------------------------------------------------------------
    // SECT 1: THANH VÂN KIẾM TÔNG (KIẾM TU) — Multi-Layer Jade-White Crescent + Hit 3 Fan of 3 Sword Qi!
    // -----------------------------------------------------------------------
    if (isThirdHit) {
      this.moveWithWorldCollision(p, Math.cos(aimAngle) * 16, Math.sin(aimAngle) * 16, 13);
      this.vfx.addDust(p.x, p.y, this.getDustBiomeAt(p.x, p.y));
    }

    const baseDmg = isThirdHit ? 36 : p.comboStep === 1 ? 24 : 22;
    const reach = Math.round((isThirdHit ? 96 : 78) * reachMult);
    const kimDanColor = this.kimDanGrade && this.realmLevel >= 2 ? KIM_DAN_GRADES[this.kimDanGrade].auraColor : realm.auraPrimary;

    this.audio.playSlash(((p.comboStep + 1) as 1 | 2 | 3));
    this.vfx.addSlash(
      p.x + Math.cos(aimAngle) * (isThirdHit ? 8 : 15),
      p.y + Math.sin(aimAngle) * (isThirdHit ? 8 : 15),
      aimAngle,
      reach * (isThirdHit ? 0.78 : 0.72) * awakenedSlashMult,
      isThirdHit ? '#2dd4bf' : kimDanColor,
      isThirdHit ? '#fef08a' : '#67e8f9',
      isThirdHit ? 'spin360' : p.comboStep === 1 ? 'right' : 'left',
      'sword',
      isAwakened ? 1.28 : 1.05
    );
    if (isThirdHit) {
      this.vfx.addRing(p.x, p.y, 76 * awakenedSlashMult, '#5eead4', 0.28, 0.1);
      // 3rd hit launches 3 crisp fan-spread piercing Sword Qi crescent beams!
      const fanAngles = [-0.24, 0, 0.24];
      const waveDmg = Math.round(18 * derived.attackMult);
      for (const offset of fanAngles) {
        const wa = aimAngle + offset;
        this.projectiles.push({
          id: this.nextId++,
          fromPlayer: true,
          fromRemote: false,
          kind: 'qi_wave',
          x: p.x + Math.cos(wa) * 20,
          y: p.y + Math.sin(wa) * 20,
          vx: Math.cos(wa) * 440,
          vy: Math.sin(wa) * 440,
          speed: 440,
          damage: waveDmg,
          radius: Math.round(20 * awakenedSlashMult),
          color: '#2dd4bf',
          life: 0.44,
          targetEnemyId: null,
          homing: false,
          piercing: true,
          hitIds: new Set<string>(),
        });
      }
    }

    let landed = false;
    let landedCrit = false;
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const dx = e.x - p.x;
      const dy = e.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist > reach + e.radius) continue;
      const diff = Math.abs(this.angleDiff(Math.atan2(dy, dx), aimAngle));
      if (isThirdHit || diff <= 1.25 || dist < 34) {
        const crit = Math.random() < derived.critChance || isThirdHit;
        const dmg = Math.round(baseDmg * derived.attackMult * (crit ? 1.48 : 1));
        const kbDir = dist > 1 ? { x: dx / dist, y: dy / dist } : { x: Math.cos(aimAngle), y: Math.sin(aimAngle) };
        this.damageEnemy(e, dmg, crit, true, kbDir, isThirdHit ? 310 : 155);
        landed = true;
        if (crit) landedCrit = true;
      }
    }

    this.tryPvpMelee(aimAngle, reach, Math.round(baseDmg * derived.attackMult));

    // Check Thạch Bi Thí Luyện (DPS Test Stele)
    const swordSteleCrit = Math.random() < derived.critChance || isThirdHit;
    const swordSteleDmg = Math.round(baseDmg * derived.attackMult * (swordSteleCrit ? 1.48 : 1));
    if (
      this.tryHitDpsSteleInRadius(
        p.x + Math.cos(aimAngle) * 18,
        p.y + Math.sin(aimAngle) * 18,
        reach,
        swordSteleDmg,
        swordSteleCrit
      )
    ) {
      landed = true;
      if (swordSteleCrit) landedCrit = true;
    }

    if (landed) {
      if (isThirdHit || landedCrit) {
        this.hitstopTimer = Math.max(this.hitstopTimer, isThirdHit ? 0.038 : 0.032);
      }
      this.shakeTrauma = Math.min(1, this.shakeTrauma + (isThirdHit ? 0.28 : landedCrit ? 0.2 : 0.1));
      p.daoIntent = Math.min(100, p.daoIntent + (isThirdHit ? 9 : 6));
      p.mp = Math.min(p.maxMp, p.mp + 4);
    }
    if (cancelledMeditate || wasFlying) this.emitHud(true);
  }

  /**
   * Synchronized Colossal Dharma Avatar bonus attack during Ultimate Domain (~6s):
   * - Kiếm Tu (Thanh Liên Kiếm Tiên): launches giant piercing jade-gold Sword Qi wave.
   * - Lôi Tu (Cửu Tiêu Lôi Thần): drops an extra thick sky lightning column on target.
   * - Đao Tu (Huyết Ma Cổ Thần): unleashes a wide blazing fire shockwave explosion.
   */
  private triggerDharmaBonusAttack(aimAngle: number, attackMult: number): void {
    const p = this.player;
    const dharma = getDharmaConfig(this.sectId);

    if (this.sectId === 'sword') {
      this.projectiles.push({
        id: this.nextId++,
        fromPlayer: true,
        fromRemote: false,
        kind: 'dharma_sword_qi',
        x: p.x + Math.cos(aimAngle) * 28,
        y: p.y + Math.sin(aimAngle) * 28,
        vx: Math.cos(aimAngle) * 440,
        vy: Math.sin(aimAngle) * 440,
        speed: 440,
        damage: Math.round(38 * attackMult * dharma.attackBonusMult),
        radius: 44,
        color: '#2dd4bf',
        life: 0.95,
        targetEnemyId: null,
        homing: false,
        piercing: true,
        hitIds: new Set<string>(),
      });
      this.vfx.addRing(p.x + Math.cos(aimAngle) * 22, p.y + Math.sin(aimAngle) * 22, 62, '#facc15', 0.25);
    } else if (this.sectId === 'thunder') {
      const target = this.findNearestHostileEnemy(340);
      const stele = this.zoneConfig.dpsStelePosition;
      const aimStele = !target && stele && Math.hypot(stele.x - p.x, stele.y - p.y) <= 340 ? stele : null;
      const tx = target ? target.x : aimStele ? aimStele.x : p.x + Math.cos(aimAngle) * 150;
      const ty = target ? target.y : aimStele ? aimStele.y : p.y + Math.sin(aimAngle) * 150;
      this.vfx.addLightning(tx, ty - 280, tx, ty, '#a855f7', true, 0.36);
      this.vfx.addLightning(tx + 5, ty - 280, tx, ty, '#fde047', false, 0.28);
      this.vfx.addRing(tx, ty, 84, '#c084fc', 0.34, 0.16);
      this.vfx.burst(tx, ty, 14, ['#c084fc', '#fde047', '#ffffff'], 45, 165, 3.2, true);
      this.audio.playThunder();
      const dmg = Math.round(32 * attackMult * dharma.attackBonusMult);
      for (const e of this.enemies) {
        if (!e.alive) continue;
        const dist = Math.hypot(e.x - tx, e.y - ty);
        if (dist <= 86 + e.radius) {
          this.damageEnemy(e, dmg, Math.random() < 0.3, true);
        }
      }
      this.tryHitDpsSteleInRadius(tx, ty, 86, dmg, Math.random() < 0.3);
    } else {
      const fx = p.x + Math.cos(aimAngle) * 46;
      const fy = p.y + Math.sin(aimAngle) * 46;
      this.vfx.addRing(fx, fy, 148, '#ef4444', 0.38, 0.22);
      this.vfx.addRing(fx, fy, 104, '#fb923c', 0.3, 0.16);
      this.vfx.burst(fx, fy, 20, ['#ef4444', '#fb923c', '#fef08a'], 65, 210, 3.8, true);
      const dmg = Math.round(30 * attackMult * dharma.attackBonusMult);
      for (const e of this.enemies) {
        if (!e.alive) continue;
        const dx = e.x - fx;
        const dy = e.y - fy;
        const dist = Math.hypot(dx, dy);
        if (dist <= 148 + e.radius) {
          const kb = dist > 1 ? { x: dx / dist, y: dy / dist } : { x: Math.cos(aimAngle), y: Math.sin(aimAngle) };
          this.damageEnemy(e, dmg, Math.random() < 0.3, true, kb, 240);
        }
      }
      this.tryHitDpsSteleInRadius(fx, fy, 148, dmg, Math.random() < 0.3);
    }
  }

  public triggerSkill(skillId: SkillId): void {
    if (this.phase !== 'playing') return;
    const p = this.player;
    if (p.animState === 'tribulation' || p.animState === 'dead' || this.nascentSoulActive || this.activeEncounter) return;

    if (!isSkillUnlocked(skillId, this.realmLevel)) {
      const req = skillId === 'sword_rain' ? 'Trúc Cơ Kỳ' : 'Kim Đan Kỳ';
      this.vfx.addText(p.x, p.y - 36, `Cần đột phá ${req}!`, '#fda4af', 12);
      return;
    }

    this.cancelGathering();
    this.exploringRelicId = null;
    this.relicTimer = 0;
    if (p.isFlying) this.landFromFlight(true);
    if (p.animState === 'meditate') p.animState = 'idle';
    const derived = this.getPlayerDerived();
    const manEff = this.getManualEffects();
    const reachMult = getSkillReachMultiplier(this.realmLevel, this.kimDanGrade);
    const realm = getRealmConfig(this.realmLevel);
    const skillAccent = this.kimDanGrade && this.realmLevel >= 2 ? KIM_DAN_GRADES[this.kimDanGrade].auraColor : realm.auraPrimary;

    // -----------------------------------------------------------------------
    // SKILL 1 ('swords' slot)
    // -----------------------------------------------------------------------
    if (skillId === 'swords') {
      const mpCost = Math.max(4, Math.round(SKILL_MP_COSTS.swords * manEff.mpCostMult));
      if (p.cdSwords > 0 || p.mp < mpCost) return;
      p.cdSwords = SKILL_COOLDOWNS.swords;
      p.mp -= mpCost;
      p.animState = 'skill';
      p.animDuration = 0.28;
      p.animTimer = p.animDuration;
      const aim = this.getAutoAimAngle(Math.round(360 * reachMult));
      p.aimAngle = aim;
      p.facing = vectorToDirection4(Math.cos(aim), Math.sin(aim), p.facing);

      if (this.sectId === 'thunder') {
        // Lôi Cầu Truy Kích — 3 (+extraProjectiles) slow homing AoE exploding lightning orbs!
        const orbCount = 3 + manEff.extraProjectiles;
        const target = this.findNearestHostileEnemy(Math.round(400 * reachMult));
        this.audio.playThunder();
        for (let i = 0; i < orbCount; i++) {
          const spread = (i - (orbCount - 1) / 2) * 0.36;
          const a = aim + spread;
          this.projectiles.push({
            id: this.nextId++,
            fromPlayer: true,
            fromRemote: false,
            kind: 'thunder_orb',
            x: p.x + Math.cos(a) * 18,
            y: p.y + Math.sin(a) * 18,
            vx: Math.cos(a) * 225,
            vy: Math.sin(a) * 225,
            speed: 245,
            damage: Math.round(32 * derived.attackMult),
            radius: Math.round(15 * reachMult),
            color: '#a855f7',
            life: 2.3,
            targetEnemyId: target?.id ?? null,
            homing: true,
            aoeRadius: Math.round(78 * reachMult),
          });
        }
        this.vfx.addRing(p.x, p.y, 48, '#c084fc', 0.32);
        this.vfx.addText(p.x, p.y - 38, 'LÔI CẦU TRUY KÍCH!', '#e9d5ff', 12);
        this.emitHud(true);
        return;
      }

      if (this.sectId === 'blade') {
        // Liệt Hỏa Đao Mang — Huge piercing fiery crescent wave (+extraProjectiles fan)!
        this.audio.playSlash(3);
        const waveCount = 1 + (manEff.extraProjectiles > 0 ? 2 : 0);
        for (let i = 0; i < waveCount; i++) {
          const a = aim + (i - (waveCount - 1) / 2) * 0.24;
          this.projectiles.push({
            id: this.nextId++,
            fromPlayer: true,
            fromRemote: false,
            kind: 'blade_wave',
            x: p.x + Math.cos(a) * 24,
            y: p.y + Math.sin(a) * 24,
            vx: Math.cos(a) * 370,
            vy: Math.sin(a) * 370,
            speed: 370,
            damage: Math.round(48 * derived.attackMult),
            radius: Math.round(38 * reachMult),
            color: '#f97316',
            life: 1.05,
            targetEnemyId: null,
            homing: false,
            piercing: true,
            hitIds: new Set<string>(),
          });
        }
        this.vfx.addRing(p.x, p.y, 52, '#f97316', 0.3);
        this.vfx.addText(p.x, p.y - 38, 'LIỆT HỎA ĐAO MANG!', '#fed7aa', 12);
        this.emitHud(true);
        return;
      }

      // Kiếm Tu: Ngự Kiếm Truy Hồn (+extraProjectiles from Vạn Kiếm Quyết!)
      const count = 3 + Math.min(2, this.realmLevel) + manEff.extraProjectiles;
      const target = this.findNearestHostileEnemy(Math.round(380 * reachMult));
      this.audio.playSkillSwords();
      for (let i = 0; i < count; i++) {
        const spread = (i - (count - 1) / 2) * 0.25;
        const a = aim + spread;
        this.projectiles.push({
          id: this.nextId++,
          fromPlayer: true,
          fromRemote: false,
          kind: 'flying_sword',
          x: p.x + Math.cos(a) * 18,
          y: p.y + Math.sin(a) * 18,
          vx: Math.cos(a) * 380,
          vy: Math.sin(a) * 380,
          speed: 410,
          damage: Math.round(28 * derived.attackMult),
          radius: Math.round(14 * reachMult),
          color: skillAccent,
          life: 1.5,
          targetEnemyId: target?.id ?? null,
          homing: true,
        });
      }
      this.vfx.addRing(p.x, p.y, 44, skillAccent, 0.3);
      this.emitHud(true);
      return;
    }

    // -----------------------------------------------------------------------
    // SKILL 2 ('sword_rain' slot — Trúc Cơ)
    // -----------------------------------------------------------------------
    if (skillId === 'sword_rain') {
      const mpCost = Math.max(6, Math.round(SKILL_MP_COSTS.sword_rain * manEff.mpCostMult));
      if (p.cdSwordRain > 0 || p.mp < mpCost) return;
      p.cdSwordRain = SKILL_COOLDOWNS.sword_rain;
      p.mp -= mpCost;
      p.animState = 'skill';
      p.animDuration = 0.32;
      p.animTimer = p.animDuration;
      const target = this.findNearestHostileEnemy(360);
      const aim = this.getAutoAimAngle(360);
      p.aimAngle = aim;
      p.facing = vectorToDirection4(Math.cos(aim), Math.sin(aim), p.facing);

      if (this.sectId === 'thunder') {
        // Cửu Thiên Thần Lôi — Overhead sky sigil ring + colossal branching lightning column + shockwave + 1.1s static patch!
        const stele = this.zoneConfig.dpsStelePosition;
        const aimStele = !target && stele && Math.hypot(stele.x - p.x, stele.y - p.y) <= 360 ? stele : null;
        const tx = target ? target.x : aimStele ? aimStele.x : p.x + Math.cos(aim) * 145;
        const ty = target ? target.y : aimStele ? aimStele.y : p.y + Math.sin(aim) * 145;
        this.vfx.addSkySeal(tx, ty - 255, 58, '#c084fc', 0.74);
        this.vfx.addLightning(tx, ty - 255, tx, ty, '#a855f7', true, 0.56, true);
        this.vfx.addLightning(tx - 8, ty - 255, tx + 4, ty, '#38bdf8', true, 0.46, true);
        this.vfx.addLightning(tx + 8, ty - 255, tx - 4, ty, '#ffffff', false, 0.38, false);
        this.vfx.addRing(tx, ty, 124, '#c084fc', 0.5, 0.24);
        this.vfx.addRing(tx, ty, 78, '#38bdf8', 0.38, 0.16);
        this.vfx.addGroundDecal('electric_patch', tx, ty, 66, 1.15);
        this.vfx.burst(tx, ty, 28, ['#c084fc', '#38bdf8', '#fde047', '#ffffff'], 65, 220, 4, true);
        this.audio.playThunder();
        this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.45);
        this.hitstopTimer = Math.max(this.hitstopTimer, 0.038);

        for (const e of this.enemies) {
          if (!e.alive) continue;
          const dx = e.x - tx;
          const dy = e.y - ty;
          const dist = Math.hypot(dx, dy);
          if (dist <= 114 + e.radius) {
            e.stunTimer = Math.max(e.stunTimer, e.isBoss ? 1.1 : 2.2);
            const dir = dist > 1 ? { x: dx / dist, y: dy / dist } : { x: 0, y: 1 };
            this.damageEnemy(e, Math.round(78 * derived.attackMult), true, true, dir, 260);
          }
        }
        this.tryHitDpsSteleInRadius(tx, ty, 114, Math.round(78 * derived.attackMult), true);
        this.vfx.addText(tx, ty - 48, 'CỬU THIÊN THẦN LÔI!', '#e9d5ff', 13);
        this.emitHud(true);
        return;
      }

      if (this.sectId === 'blade') {
        // Toàn Phong Hỏa Đao — 1.5s spinning fiery whirlwind pulling mobs gently inward!
        p.whirlwindTimer = 1.5;
        p.whirlwindTick = 0.04;
        this.audio.playDomainExpansion();
        this.vfx.addRing(p.x, p.y, 125, '#f97316', 0.42, 0.18);
        this.vfx.addText(p.x, p.y - 42, 'TOÀN PHONG HỎA ĐAO!', '#fed7aa', 13);
        this.emitHud(true);
        return;
      }

      // Kiếm Tu: Vạn Kiếm Quy Tông
      const stele = this.zoneConfig.dpsStelePosition;
      const aimStele = !target && stele && Math.hypot(stele.x - p.x, stele.y - p.y) <= 360 ? stele : null;
      const tx = target ? target.x : aimStele ? aimStele.x : p.x + Math.cos(aim) * 130;
      const ty = target ? target.y : aimStele ? aimStele.y : p.y + Math.sin(aim) * 130;
      this.vfx.addSwordRainZone(tx, ty, 96, Math.round(34 * derived.attackMult), true, '#38bdf8');
      this.vfx.addText(tx, ty - 42, 'VẠN KIẾM QUY TÔNG!', '#7dd3fc', 12);
      this.audio.playDomainExpansion();
      this.emitHud(true);
      return;
    }

    // -----------------------------------------------------------------------
    // SKILL 3 ('thunder_chain' slot)
    // -----------------------------------------------------------------------
    if (skillId === 'thunder_chain') {
      const mpCost = Math.max(5, Math.round(SKILL_MP_COSTS.thunder_chain * manEff.mpCostMult));
      if (p.cdThunder > 0 || p.mp < mpCost) return;
      p.cdThunder = SKILL_COOLDOWNS.thunder_chain;
      p.mp -= mpCost;
      p.animState = 'skill';
      p.animDuration = 0.3;
      p.animTimer = p.animDuration;

      const target = this.findNearestHostileEnemy(320);
      const aim = this.getAutoAimAngle(320);
      p.aimAngle = aim;
      p.facing = vectorToDirection4(Math.cos(aim), Math.sin(aim), p.facing);
      const oldX = p.x;
      const oldY = p.y;

      if (this.sectId === 'thunder') {
        // Lôi Quang Độn — Transform into lightning dashing 165px leaving electric trail!
        const destX = p.x + Math.cos(aim) * 165;
        const destY = p.y + Math.sin(aim) * 165;
        for (let step = 1; step <= 6; step++) {
          const sx = oldX + ((destX - oldX) * step) / 6;
          const sy = oldY + ((destY - oldY) * step) / 6;
          if (!isPointBlockedByTerrain(sx, sy, this.map)) {
            const safe = resolvePropCollisions(sx, sy, 14, this.map.props);
            p.x = safe.x;
            p.y = safe.y;
          }
        }
        p.invulnTimer = Math.max(p.invulnTimer, 0.42);
        this.vfx.addLightning(oldX, oldY - 12, p.x, p.y - 12, '#c084fc', true, 0.48);
        this.vfx.addLightning(oldX, oldY - 18, p.x, p.y - 6, '#fde047', false, 0.42);
        this.vfx.addRing(oldX, oldY, 55, '#c084fc', 0.35);
        this.vfx.addRing(p.x, p.y, 75, '#fde047', 0.35);
        this.audio.playThunder();

        // Damage all enemies along the lightning path!
        const segDx = p.x - oldX;
        const segDy = p.y - oldY;
        const segLenSq = Math.max(1, segDx * segDx + segDy * segDy);
        for (const e of this.enemies) {
          if (!e.alive) continue;
          const t = Math.max(0, Math.min(1, ((e.x - oldX) * segDx + (e.y - oldY) * segDy) / segLenSq));
          const projX = oldX + segDx * t;
          const projY = oldY + segDy * t;
          const dist = Math.hypot(e.x - projX, e.y - projY);
          if (dist <= 62 + e.radius) {
            e.stunTimer = Math.max(e.stunTimer, e.isBoss ? 0.6 : 1.5);
            this.vfx.addLightning(projX, projY - 10, e.x, e.y - 10, '#fde047', false, 0.28);
            this.damageEnemy(e, Math.round(48 * derived.attackMult), true, true, { x: Math.cos(aim), y: Math.sin(aim) }, 220);
          }
        }
        this.tryHitDpsSteleInRadius((oldX + p.x) * 0.5, (oldY + p.y) * 0.5, 115, Math.round(48 * derived.attackMult), true);
        this.vfx.addText(p.x, p.y - 38, 'LÔI QUANG ĐỘN!', '#e9d5ff', 12);
        this.emitHud(true);
        return;
      }

      if (this.sectId === 'blade') {
        // Bá Thể Xung Phong — Heavy forward charge knocking mobs aside + Qi Shield!
        const destX = p.x + Math.cos(aim) * 145;
        const destY = p.y + Math.sin(aim) * 145;
        for (let step = 1; step <= 6; step++) {
          const sx = oldX + ((destX - oldX) * step) / 6;
          const sy = oldY + ((destY - oldY) * step) / 6;
          if (!isPointBlockedByTerrain(sx, sy, this.map)) {
            const safe = resolvePropCollisions(sx, sy, 14, this.map.props);
            p.x = safe.x;
            p.y = safe.y;
          }
        }
        const shieldAmt = Math.round(p.maxHp * 0.35);
        p.shieldHp = shieldAmt;
        p.maxShieldHp = shieldAmt;
        p.shieldTimer = 5.5;
        p.invulnTimer = Math.max(p.invulnTimer, 0.35);
        this.audio.playHit(true);
        this.vfx.addRing(p.x, p.y, 108, '#fb923c', 0.42, 0.18);
        this.vfx.burst(p.x, p.y, 22, ['#ef4444', '#fb923c', '#fde047'], 55, 195, 3.6, true);

        const segDx = p.x - oldX;
        const segDy = p.y - oldY;
        const segLenSq = Math.max(1, segDx * segDx + segDy * segDy);
        let hitAny = false;
        for (const e of this.enemies) {
          if (!e.alive) continue;
          const t = Math.max(0, Math.min(1, ((e.x - oldX) * segDx + (e.y - oldY) * segDy) / segLenSq));
          const projX = oldX + segDx * t;
          const projY = oldY + segDy * t;
          const dist = Math.hypot(e.x - projX, e.y - projY);
          if (dist <= 78 + e.radius) {
            const kdx = e.x - projX;
            const kdy = e.y - projY;
            const kd = Math.hypot(kdx, kdy) || 1;
            this.damageEnemy(e, Math.round(45 * derived.attackMult), true, true, { x: kdx / kd, y: kdy / kd }, 370);
            hitAny = true;
          }
        }
        if (hitAny) {
          this.hitstopTimer = Math.max(this.hitstopTimer, 0.036);
          this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.32);
        }
        this.tryHitDpsSteleInRadius((oldX + p.x) * 0.5, (oldY + p.y) * 0.5, 120, Math.round(45 * derived.attackMult), true);
        this.vfx.addText(p.x, p.y - 40, `BÁ THỂ XUNG PHONG · +${shieldAmt} GIÁP!`, '#fed7aa', 12);
        this.emitHud(true);
        return;
      }

      // Kiếm Tu: Lôi Độn · Tỏa Tiên
      const destX = target ? target.x - Math.cos(aim) * 44 : p.x + Math.cos(aim) * 130;
      const destY = target ? target.y - Math.sin(aim) * 44 : p.y + Math.sin(aim) * 130;

      if (!isPointBlockedByTerrain(destX, destY, this.map)) {
        const safe = resolvePropCollisions(destX, destY, 14, this.map.props);
        p.x = safe.x;
        p.y = safe.y;
      }
      p.invulnTimer = Math.max(p.invulnTimer, 0.35);
      this.vfx.addLightning(oldX, oldY - 12, p.x, p.y - 12, '#c084fc', false, 0.35);
      this.vfx.addRing(p.x, p.y, 115, '#c084fc', 0.4, 0.15);
      this.audio.playThunder();

      let hitAny = false;
      for (const e of this.enemies) {
        if (!e.alive) continue;
        const dx = e.x - p.x;
        const dy = e.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 125 + e.radius) {
          e.stunTimer = Math.max(e.stunTimer, e.isBoss ? 1.2 : 2.6);
          this.vfx.addLightning(p.x, p.y - 14, e.x, e.y - 14, '#fde047', false, 0.32);
          const dir = dist > 1 ? { x: dx / dist, y: dy / dist } : { x: Math.cos(aim), y: Math.sin(aim) };
          this.damageEnemy(e, Math.round(42 * derived.attackMult), true, true, dir, 290);
          hitAny = true;
        }
      }
      if (this.tryHitDpsSteleInRadius(p.x, p.y, 125, Math.round(42 * derived.attackMult), true)) {
        hitAny = true;
      }
      if (hitAny) {
        this.hitstopTimer = Math.max(this.hitstopTimer, 0.036);
        this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.3);
      }
      this.vfx.addText(p.x, p.y - 38, 'LÔI ĐỘN · TỎA TIÊN!', '#e9d5ff', 12);
      this.emitHud(true);
      return;
    }

    // -----------------------------------------------------------------------
    // ULTIMATE ('taiji_domain' slot — Kim Đan)
    // -----------------------------------------------------------------------
    if (skillId === 'taiji_domain') {
      if (p.daoIntent < 100) {
        this.vfx.addText(p.x, p.y - 36, 'Chưa đủ 100% Đạo Ý!', '#fde047', 12);
        return;
      }
      p.daoIntent = 0;
      p.domainTimer = TAIJI_DOMAIN_DURATION;
      p.domainAttackTick = 0.2;
      p.animState = 'skill';
      p.animDuration = 0.36;
      p.animTimer = p.animDuration;
      p.aimAngle = this.getAutoAimAngle(260);
      p.invulnTimer = Math.max(p.invulnTimer, 0.85);
      // Non-blocking ~0.35s Awakening Burst: camera zoom pulse + outward Qi shockwave + calligraphy title (no input lock!)
      this.awakeningBurstTimer = 0.35;
      this.awakeningBannerTimer = 2.4;
      this.shakeTrauma = 0.62;
      this.audio.playDomainExpansion();

      const ringColor =
        this.sectId === 'thunder' ? '#c084fc' : this.sectId === 'blade' ? '#ef4444' : '#facc15';
      const ringAccent =
        this.sectId === 'thunder' ? '#38bdf8' : this.sectId === 'blade' ? '#fb923c' : '#5eead4';
      this.vfx.addRing(p.x, p.y, 215, ringColor, 0.48, 0.22);
      this.vfx.addRing(p.x, p.y, 145, ringAccent, 0.36, 0.16);
      this.vfx.addRing(p.x, p.y, 88, '#ffffff', 0.28, 0.12);

      // Radial dust & Qi particle scatter pushing outward from caster
      for (let i = 0; i < 28; i++) {
        const ang = (i / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.15;
        const spd = 125 + Math.random() * 145;
        this.vfx.spawnParticle(
          p.x + Math.cos(ang) * 14,
          p.y + Math.sin(ang) * 10,
          Math.cos(ang) * spd,
          Math.sin(ang) * spd * 0.72,
          i % 3 === 0 ? 4.2 : 3.0,
          i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? ringColor : ringAccent,
          0.34 + Math.random() * 0.22,
          true,
          10,
          40 + Math.random() * 55
        );
      }

      for (const e of this.enemies) {
        if (!e.alive) continue;
        const dx = e.x - p.x;
        const dy = e.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 190 + e.radius) {
          const dir = dist > 1 ? { x: dx / dist, y: dy / dist } : { x: 1, y: 0 };
          this.damageEnemy(e, Math.round(35 * derived.attackMult), true, true, dir, 330);
        }
      }

      this.tryHitDpsSteleInRadius(p.x, p.y, 190, Math.round(35 * derived.attackMult), true);

      const dharma = getDharmaConfig(this.sectId);
      const hasDharma = hasDharmaAvatarUnlocked(this.realmLevel, this.hasAscended);
      if (this.sectId === 'thunder') {
        this.awakeningBannerTitle = hasDharma ? dharma.name : 'Lôi Trì Lãnh Địa';
        this.awakeningBannerSubtitle = 'Thức Tỉnh 6s · Vệt lôi +40% & Dư ảnh Lôi Quang';
        this.awakeningBannerTone = 'violet';
      } else if (this.sectId === 'blade') {
        this.awakeningBannerTitle = hasDharma ? dharma.name : 'Huyết Ma Lãnh Địa';
        this.awakeningBannerSubtitle = 'Thức Tỉnh 6s · Vệt đao +40% & Dư ảnh Hỏa Diễm';
        this.awakeningBannerTone = 'crimson';
      } else {
        this.awakeningBannerTitle = hasDharma ? dharma.name : 'Kiếm Vực Thái Cực';
        this.awakeningBannerSubtitle = 'Thức Tỉnh 6s · Kiếm khí +40% & Dư ảnh Thanh Liên';
        this.awakeningBannerTone = 'gold';
      }
      this.emitHud(true);
    }
  }

  public toggleMeditate(): void {
    if (this.phase !== 'playing') return;
    const p = this.player;
    if (p.animState === 'tribulation' || p.animState === 'dead') return;
    if (p.animState === 'meditate') {
      p.animState = 'idle';
      this.emitHud(true);
      return;
    }
    this.cancelGathering();
    this.landFromFlight(true);
    this.joyX = 0;
    this.joyY = 0;
    p.vx = 0;
    p.vy = 0;
    p.animTimer = 0;
    p.dashTimer = 0;
    p.facing = 'down';
    p.animState = 'meditate';
    this.vfx.addRing(p.x, p.y, 52, getRealmConfig(this.realmLevel).auraPrimary, 0.45);
    this.vfx.addText(
      p.x,
      p.y - 42,
      this.isPlayerInPlazaFormation() ? 'TỌA THIỀN · TỤ LINH QUẢNG TRƯỜNG x1.6!' : 'TỌA THIỀN · HẤP THỤ LINH KHÍ',
      '#5eead4',
      12
    );
    this.audio.playHeal();
    this.emitHud(true);
  }

  public startGathering(): void {
    if (this.phase !== 'playing') return;
    const p = this.player;
    if (p.animState === 'tribulation' || p.animState === 'dead') return;
    if (this.gatheringNodeId) return;
    const node = this.findNearbyReadyResource();
    if (!node) return;

    this.landFromFlight(true);
    if (p.animState === 'meditate') p.animState = 'idle';
    this.joyX = 0;
    this.joyY = 0;
    p.vx = 0;
    p.vy = 0;
    p.facing = vectorToDirection4(node.x - p.x, node.y - p.y, p.facing);
    p.animState = 'skill';
    p.animDuration = 0.28;
    p.animTimer = 0.28;
    this.gatheringNodeId = node.id;
    this.gatherTimer = 0.02;
    this.vfx.burst(
      node.x,
      node.y - 10,
      8,
      node.kind === 'spirit_herb_node' ? ['#34d399', '#a7f3d0', '#fef08a'] : ['#38bdf8', '#facc15', '#ffffff'],
      24,
      85,
      2.5,
      true
    );
    this.audio.playPickup(false);
    this.emitHud(true);
  }

  private cancelGathering(): void {
    if (!this.gatheringNodeId) return;
    this.gatheringNodeId = null;
    this.gatherTimer = 0;
    this.emitHud(true);
  }

  private findNearbyReadyResource() {
    const p = this.player;
    let best = null;
    let bestDist = RESOURCE_GATHER_RANGE;
    for (const node of this.map.resources) {
      const respawn = this.resourceRespawns.get(node.id) ?? 0;
      if (!canGatherResource(p.x, p.y, node.x, node.y, respawn, RESOURCE_GATHER_RANGE)) continue;
      const d = Math.hypot(node.x - p.x, node.y - p.y);
      if (d <= bestDist) {
        bestDist = d;
        best = node;
      }
    }
    return best;
  }

  private isPlayerInPlazaFormation(): boolean {
    const c = this.zoneConfig.plazaFormationCenter;
    const r = this.zoneConfig.plazaFormationRadius;
    if (!c || !r) return false;
    return Math.hypot(this.player.x - c.x, this.player.y - c.y) <= r;
  }

  private hitDpsStele(amount: number, crit: boolean): void {
    const pos = this.zoneConfig.dpsStelePosition;
    if (!pos) return;
    if (this.dpsSteleHits.length > 0 && this.worldTime - this.dpsLastHitTime > 8.0) {
      this.dpsSteleHits = [];
      this.dpsPeak = 0;
    }
    this.dpsSteleHits.push({ time: this.worldTime, damage: amount });
    this.dpsLastHitTime = this.worldTime;
    this.dpsSteleFlash = 0.095;
    this.dpsSteleShake = 0.16;

    const cutoff = this.worldTime - 60;
    while (this.dpsSteleHits.length > 0 && this.dpsSteleHits[0].time < cutoff) {
      this.dpsSteleHits.shift();
    }
    const stats = computeRollingDps(this.dpsSteleHits, this.worldTime, DPS_WINDOW_SECONDS);
    if (stats.currentDps > this.dpsPeak) this.dpsPeak = stats.currentDps;

    this.audio.playHit(crit);
    this.vfx.addDamageNumber(pos.x, pos.y - 54, amount, crit);
    this.vfx.burst(
      pos.x,
      pos.y - 24,
      crit ? 12 : 7,
      [crit ? '#fbbf24' : '#38bdf8', '#ffffff'],
      45,
      145,
      crit ? 3.5 : 2.8,
      true
    );
    this.player.daoIntent = Math.min(100, this.player.daoIntent + (crit ? 7 : 4));
    this.player.mp = Math.min(this.player.maxMp, this.player.mp + 4);
    if (crit) {
      this.hitstopTimer = Math.max(this.hitstopTimer, 0.024);
      this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.12);
    }
  }

  private tryHitDpsSteleInRadius(
    cx: number,
    cy: number,
    radius: number,
    damage: number,
    crit: boolean
  ): boolean {
    const pos = this.zoneConfig.dpsStelePosition;
    if (!pos) return false;
    if (Math.hypot(pos.x - cx, pos.y - cy) <= radius + 28) {
      this.hitDpsStele(damage, crit);
      return true;
    }
    return false;
  }

  public triggerBreakthrough(pillsToUse = 0): void {
    if (this.phase !== 'playing') return;
    if (!canBreakthrough(this.realmLevel, this.tuVi)) return;
    const p = this.player;
    if (p.animState === 'tribulation' || p.animState === 'dead' || this.nascentSoulActive) return;

    const clampedPills = Math.max(0, Math.min(2, Math.min(this.breakthroughPills, Math.floor(pillsToUse))));
    this.breakthroughPills -= clampedPills;
    this.pendingBreakthroughPills = clampedPills;

    this.cancelGathering();
    this.exploringRelicId = null;
    this.relicTimer = 0;
    this.landFromFlight(true);
    this.joyX = 0;
    this.joyY = 0;
    p.vx = 0;
    p.vy = 0;

    // Chance to summon Heart Demon (Tâm Ma Kiếp) on major breakthroughs (to Kim Đan / Nguyên Anh / Hóa Thần)!
    const heartChance = getHeartDemonChance(this.realmLevel);
    if (!this.inSecretRealm && heartChance > 0 && !this.heartDemonEnemyId && Math.random() < heartChance) {
      this.spawnHeartDemon();
      this.persist();
      this.emitHud(true);
      return;
    }

    const chance = computeBreakthroughChance(this.realmLevel, clampedPills, this.getTotalLuck());
    this.pendingBreakthroughSuccess = Math.random() * 100 < chance;

    p.facing = 'down';
    p.animState = 'tribulation';
    const strikes = getTribulationStrikeCount(this.realmLevel);
    this.tribulationStrikesLeft = strikes;
    this.tribulationNextStrike = 0.65;
    this.tribulationTimer = 0.75 + strikes * 0.72;
    p.invulnTimer = this.tribulationTimer + 1.2;

    const next = getNextRealmConfig(this.realmLevel);
    this.showBanner(
      'KIẾP VÂN TỤ TẬP · THIÊN KIẾP GIÁNG LÂM!',
      `Tỷ lệ ${chance}% · Vượt ${strikes} đạo Thiên Lôi đột phá ${next?.name ?? 'Cảnh Giới Mới'}`,
      'violet',
      3.0
    );
    this.audio.playDomainExpansion();
    this.persist();
    this.emitHud(true);
  }

  private spawnHeartDemon(): void {
    const p = this.player;
    const id = `heart_demon_${this.nextId++}`;
    const derived = this.getPlayerDerived();
    const spawnX = Math.max(96, Math.min(this.map.width - 96, p.x + 115));
    const spawnY = Math.max(96, Math.min(this.map.height - 96, p.y + 12));
    const hp = Math.round(derived.maxHp * 1.45);
    this.enemies.push({
      id,
      kind: 'ghost_swordsman',
      archetype: 'melee',
      name: `Tâm Ma · ${p.name}`,
      isBoss: false,
      isElite: true,
      isHeartDemon: true,
      noRespawn: true,
      homeX: spawnX,
      homeY: spawnY,
      patrolRadius: 260,
      x: spawnX,
      y: spawnY,
      vx: 0,
      vy: 0,
      facing: 'left',
      hp,
      maxHp: hp,
      speed: 148,
      damage: Math.max(16, Math.round(derived.maxHp * 0.085)),
      attackRange: 62,
      preferredRange: 42,
      aggroRange: 520,
      windupDuration: 0.45,
      tuViDrop: 45,
      stoneDrop: 30,
      radius: 19,
      alive: true,
      respawnTimer: 0,
      hitFlashTimer: 0,
      hitShakeTimer: 0,
      damagedRevealTimer: 99,
      kbVx: 0,
      kbVy: 0,
      stunTimer: 0,
      rootTimer: 0,
      slowTimer: 0,
      talismanSealTimer: 0,
      attackCooldown: 0.8,
      combatPhase: 'idle',
      attackAngle: Math.PI,
      windupTimer: 0,
      lungeTimer: 0,
      lungeHitApplied: false,
      bossSkillCycle: 0,
      bossEnragedTriggered: false,
      bossRoarTimer: 0,
      patrolTargetX: spawnX,
      patrolTargetY: spawnY,
      patrolWait: 0,
    });
    this.heartDemonEnemyId = id;
    this.vfx.addRing(spawnX, spawnY, 120, '#a855f7', 0.55, 0.22);
    this.vfx.burst(spawnX, spawnY, 24, ['#581c87', '#c084fc', '#ef4444'], 50, 170, 3.8, true);
    this.audio.playDomainExpansion();
    this.showBanner(
      'TÂM MA KIẾP XUẤT HIỆN!',
      'Đánh bại Ảnh Phân Thân Tâm Ma để Đột Phá 100% & nâng cao phẩm chất Kim Đan!',
      'crimson',
      3.8
    );
  }

  public interactNearbyNpc(): void {
    if (this.phase !== 'playing') return;
    const npc = this.findNearbyNpc();
    if (!npc) return;
    if (npc.role === 'boatman') {
      this.openWorldMap();
      return;
    }
    this.joyX = 0;
    this.joyY = 0;
    this.activeNpcRole = npc.role;
    this.phase = 'npc';
    this.syncBodyState();
    this.emitHud(true);
  }

  public openMerchantShop(): void {
    if (this.phase !== 'playing' && this.phase !== 'paused') return;
    this.joyX = 0;
    this.joyY = 0;
    this.activeNpcRole = 'merchant';
    this.phase = 'npc';
    this.syncBodyState();
    this.emitHud(true);
  }

  public claimQuest(questId: string): void {
    const q = this.quests.find((item) => item.id === questId);
    if (!q || !q.completed || q.claimed) return;
    q.claimed = true;
    this.tuVi += q.rewardTuVi;
    this.spiritStones += q.rewardStones;
    this.audio.playBreakthrough();
    this.vfx.addText(
      this.player.x,
      this.player.y - 38,
      `+${q.rewardTuVi} Tu Vi · +${q.rewardStones} Linh Thạch`,
      '#fde047',
      12
    );
    this.persist();
    this.emitHud(true);
  }

  public buyUpgrade(id: UpgradeId): void {
    const cur = this.upgrades[id];
    if (cur >= MAX_UPGRADE_LEVEL) return;
    const cost = getUpgradeCost(id, cur);
    if (this.spiritStones < cost) return;
    this.spiritStones -= cost;
    this.upgrades = { ...this.upgrades, [id]: cur + 1 };
    this.syncPlayerMaxStats(false);
    this.audio.playBreakthrough();
    this.persist();
    this.emitHud(true);
  }

  public buyPill(kind: 'hp' | 'mp'): void {
    const cost = kind === 'hp' ? HP_PILL_COST : MP_PILL_COST;
    if (this.spiritStones < cost) return;
    this.spiritStones -= cost;
    if (kind === 'hp') this.hpPills += 1;
    else this.mpPills += 1;
    this.audio.playPickup(true);
    this.persist();
    this.emitHud(true);
  }

  public buyBreakthroughPill(): void {
    if (this.spiritStones < BREAKTHROUGH_PILL_COST) return;
    this.spiritStones -= BREAKTHROUGH_PILL_COST;
    this.breakthroughPills += 1;
    this.audio.playPickup(true);
    this.vfx.addText(this.player.x, this.player.y - 38, '+1 Đan Phá Cảnh!', '#fde047', 12);
    this.persist();
    this.emitHud(true);
  }

  public buyEnvResistPill(): void {
    if (this.spiritStones < ENV_RESIST_PILL_COST) return;
    this.spiritStones -= ENV_RESIST_PILL_COST;
    this.envResistPills += 1;
    this.audio.playPickup(true);
    this.vfx.addText(this.player.x, this.player.y - 38, '+1 Đan Kháng Môi Trường!', '#5eead4', 12);
    this.persist();
    this.emitHud(true);
  }

  public useEnvResistPill(): void {
    if (this.player.animState === 'dead' || this.envResistPills <= 0) return;
    this.envResistPills -= 1;
    this.envResistTimer = ENV_RESIST_BUFF_DURATION;
    this.audio.playHeal();
    this.vfx.addRing(this.player.x, this.player.y, 70, '#5eead4', 0.45, 0.16);
    this.vfx.addText(this.player.x, this.player.y - 42, 'KHÁNG MÔI TRƯỜNG (90s)!', '#5eead4', 12);
    this.persist();
    this.emitHud(true);
  }

  public washSpiritRoot(): void {
    const cost = this.spiritRootWashCount === 0 ? 0 : SPIRIT_ROOT_WASH_COST;
    if (this.spiritStones < cost) return;
    this.spiritStones -= cost;
    this.spiritRootWashCount += 1;
    const rolled = rollSpiritRootAndLuck();
    this.spiritRoot = rolled.spiritRoot;
    this.baseLuck = rolled.baseLuck;
    this.syncPlayerMaxStats(false);
    const cfg = getSpiritRootConfig(this.spiritRoot);
    this.audio.playBreakthrough();
    this.vfx.addRing(this.player.x, this.player.y, 95, cfg.color, 0.55, 0.2);
    this.vfx.burst(this.player.x, this.player.y, 24, [cfg.color, '#fde047', '#ffffff'], 45, 160, 3.4, true);
    this.showBanner(
      `TẨY TỦY THÀNH CÔNG · ${cfg.name.toUpperCase()}!`,
      `${cfg.rarityLabel} · Khí Vận ${this.getTotalLuck()} · ${cfg.description}`,
      cfg.rarity === 'hon_don' ? 'gold' : cfg.rarity === 'bien_di' ? 'violet' : 'jade',
      3.4
    );
    this.persist();
    this.emitHud(true);
  }

  public enlightenQuickTuVi(): void {
    const cost = 15;
    if (this.spiritStones < cost) return;
    this.spiritStones -= cost;
    const gain = Math.round(140 * getSpiritRootConfig(this.spiritRoot).qiAbsorptionMult);
    this.tuVi += gain;
    this.audio.playHeal();
    this.vfx.addRing(this.player.x, this.player.y, 72, '#fde047', 0.42, 0.16);
    this.vfx.addText(this.player.x, this.player.y - 42, `BẾ QUAN LĨNH NGỘ · +${gain} TU VI!`, '#fde047', 12);
    this.persist();
    this.emitHud(true);
  }

  public toggleEquipManual(id: ManualId): void {
    if (!this.ownedManuals.includes(id)) return;
    const idx = this.equippedManuals.indexOf(id);
    if (idx >= 0) {
      this.equippedManuals.splice(idx, 1);
      this.vfx.addText(this.player.x, this.player.y - 36, `Tháo ${MANUAL_CATALOG[id].name}`, '#cbd5e1', 11);
    } else {
      if (this.equippedManuals.length >= MAX_EQUIPPED_MANUALS) {
        this.vfx.addText(this.player.x, this.player.y - 38, 'Đã đầy 3 ô Bí Kíp! Tháo bớt 1 cuốn.', '#fda4af', 11);
        this.emitHud(true);
        return;
      }
      this.equippedManuals.push(id);
      this.vfx.addText(this.player.x, this.player.y - 38, `Vận chuyển ${MANUAL_CATALOG[id].name}!`, '#fde047', 12);
      this.audio.playPickup(true);
    }
    this.syncPlayerMaxStats(false);
    this.persist();
    this.emitHud(true);
  }

  private grantManualDrop(preferHighTier = false): ManualId {
    const id = rollManualDrop(this.ownedManuals, this.getTotalLuck(), preferHighTier);
    const manual = MANUAL_CATALOG[id];
    if (!this.ownedManuals.includes(id)) {
      this.ownedManuals.push(id);
      this.vfx.addText(this.player.x, this.player.y - 54, `NHẬN BÍ KÍP: ${manual.name}!`, manual.color, 13);
      this.network.announceSystem(
        'system',
        `✦ Đạo hữu ${this.player.name} cơ duyên xảo hợp nhận được Ngọc Giản [${manual.qualityLabel}] ${manual.name}!`
      );
    } else {
      // Duplicate manual converts cleanly into Spirit Stones + Tu Vi!
      this.spiritStones += 45;
      this.tuVi += 65;
      this.vfx.addText(this.player.x, this.player.y - 54, `Trùng ${manual.name} → +45 LT +65 Tu Vi`, '#fde047', 12);
    }
    this.persist();
    return id;
  }

  private findNearbyReadyRelic(): WorldRelicSpot | null {
    if (this.inSecretRealm) return null;
    const p = this.player;
    const spots = getZoneRelicSpots(this.zoneId);
    let best: WorldRelicSpot | null = null;
    let bestDist = 92;
    for (const s of spots) {
      if ((this.relicRespawns.get(s.id) ?? 0) > 0) continue;
      const d = Math.hypot(s.x - p.x, s.y - p.y);
      if (d <= bestDist) {
        bestDist = d;
        best = s;
      }
    }
    return best;
  }

  public startExploreRelic(): void {
    if (this.phase !== 'playing' || this.inSecretRealm || this.exploringRelicId) return;
    const p = this.player;
    if (p.animState === 'tribulation' || p.animState === 'dead' || this.nascentSoulActive) return;
    const relic = this.findNearbyReadyRelic();
    if (!relic) return;
    this.cancelGathering();
    this.landFromFlight(true);
    if (p.animState === 'meditate') p.animState = 'idle';
    this.joyX = 0;
    this.joyY = 0;
    p.vx = 0;
    p.vy = 0;
    p.facing = vectorToDirection4(relic.x - p.x, relic.y - p.y, p.facing);
    this.exploringRelicId = relic.id;
    this.relicTimer = 0.02;
    this.vfx.addRing(relic.x, relic.y, 64, '#facc15', 0.45, 0.16);
    this.audio.playPickup(false);
    this.emitHud(true);
  }

  public chooseEncounterOption(choiceId: string): void {
    if (!this.activeEncounter) return;
    const ev = this.activeEncounter;
    this.activeEncounter = null;
    const res = resolveEncounterChoice(ev.id, choiceId, this.getTotalLuck(), this.spiritStones);

    if (typeof res.stonesDelta === 'number' && res.stonesDelta !== 0) {
      this.spiritStones = Math.max(0, this.spiritStones + res.stonesDelta);
    }
    if (typeof res.tuViDelta === 'number' && res.tuViDelta !== 0) {
      this.tuVi = Math.max(0, this.tuVi + res.tuViDelta);
    }
    if (typeof res.luckDelta === 'number' && res.luckDelta !== 0) {
      this.baseLuck = clampLuck(this.baseLuck + res.luckDelta);
    }
    if (typeof res.hpDeltaPct === 'number' && res.hpDeltaPct !== 0) {
      const delta = Math.round(this.player.maxHp * res.hpDeltaPct);
      this.player.hp = Math.max(Math.round(this.player.maxHp * 0.15), Math.min(this.player.maxHp, this.player.hp + delta));
    }
    if (res.grantBreakthroughPills) {
      this.breakthroughPills += res.grantBreakthroughPills;
    }
    if (res.grantEnvPills) {
      this.envResistPills += res.grantEnvPills;
    }
    if (res.grantManual) {
      this.grantManualDrop(Boolean(res.preferHighManual));
    }
    if (res.spawnPursuer) {
      this.spawnEliteGuardianNearPlayer(res.spawnPursuer.name, res.spawnPursuer.hpMult, true);
    }

    this.showBanner(res.headline.toUpperCase(), res.detail, res.tone, 3.6);
    this.audio.playBreakthrough();
    this.persist();
    this.emitHud(true);
  }

  private spawnEliteGuardianNearPlayer(name: string, hpMult: number, guaranteedRareDrop: boolean): void {
    const p = this.player;
    const sx = Math.max(100, Math.min((this.inSecretRealm ? SECRET_REALM_SIZE : this.map.width) - 100, p.x + 110));
    const sy = Math.max(100, Math.min((this.inSecretRealm ? SECRET_REALM_SIZE : this.map.height) - 100, p.y + 18));
    const baseKind = this.zoneConfig.monsterSpawns[0]?.kind ?? 'sword_golem';
    const st = getEnemyStats(baseKind);
    const hp = Math.round(st.hp * hpMult * (1 + this.realmLevel * 0.35));
    this.enemies.push({
      id: `elite_${this.nextId++}`,
      kind: baseKind,
      archetype: 'melee',
      name,
      isBoss: false,
      isElite: true,
      guaranteedRareDrop,
      noRespawn: true,
      homeX: sx,
      homeY: sy,
      patrolRadius: 240,
      x: sx,
      y: sy,
      vx: 0,
      vy: 0,
      facing: 'left',
      hp,
      maxHp: hp,
      speed: st.speed * 1.08,
      damage: Math.round(st.damage * 1.15),
      attackRange: 58,
      preferredRange: 40,
      aggroRange: 480,
      windupDuration: 0.48,
      tuViDrop: Math.round(st.tuViDrop * 2.5),
      stoneDrop: Math.round(st.stoneDrop * 2.5),
      radius: st.radius + 3,
      alive: true,
      respawnTimer: 0,
      hitFlashTimer: 0,
      hitShakeTimer: 0,
      damagedRevealTimer: 99,
      kbVx: 0,
      kbVy: 0,
      stunTimer: 0,
      rootTimer: 0,
      slowTimer: 0,
      talismanSealTimer: 0,
      attackCooldown: 0.9,
      combatPhase: 'idle',
      attackAngle: Math.PI,
      windupTimer: 0,
      lungeTimer: 0,
      lungeHitApplied: false,
      bossSkillCycle: 0,
      bossEnragedTriggered: false,
      bossRoarTimer: 0,
      patrolTargetX: sx,
      patrolTargetY: sy,
      patrolWait: 0,
    });
    this.vfx.addRing(sx, sy, 92, '#facc15', 0.48, 0.2);
  }

  public enterSecretRealm(): void {
    if (this.phase !== 'playing' || this.inSecretRealm || !this.activeRift) return;
    const p = this.player;
    if (Math.hypot(p.x - this.activeRift.x, p.y - this.activeRift.y) > 125) return;

    this.cancelGathering();
    this.exploringRelicId = null;
    this.relicTimer = 0;
    this.landFromFlight(true);
    this.secretRealmReturn = { zoneId: this.zoneId, x: p.x, y: p.y };
    this.savedOverworldEnemies = this.enemies;
    this.activeRift = null;
    this.inSecretRealm = true;
    this.projectiles = [];
    this.drops = [];
    this.bossTelegraphs = [];
    this.groundHazards = [];
    this.relicTrapCircles = [];
    this.secretRealmChests = createSecretRealmChests();

    // Place player at southern arrival gate of 1400x1400 Secret Realm Arena!
    p.x = SECRET_REALM_SIZE * 0.5;
    p.y = SECRET_REALM_SIZE - 220;
    p.vx = 0;
    p.vy = 0;
    p.facing = 'up';
    p.invulnTimer = 1.6;
    this.pet = createCompanionPet(this.petKind, p.x, p.y);

    // Spawn 4 Elite Guardians protecting the 4 Secret Realm chests
    const baseKind = this.zoneConfig.monsterSpawns[0]?.kind ?? 'sword_golem';
    const st = getEnemyStats(baseKind);
    const eliteCoords = [
      { x: 430, y: 450, name: 'Tinh Anh · Cổ Trận Thủ Vệ' },
      { x: 970, y: 450, name: 'Tinh Anh · Bí Cảnh Kiếm Nô' },
      { x: 430, y: 920, name: 'Tinh Anh · Huyền Thạch Cự Thú' },
      { x: 970, y: 920, name: 'Tinh Anh · Tàn Hồn Đạo Quân' },
    ];
    this.enemies = eliteCoords.map((ec, i) => {
      const hp = Math.round(st.hp * 1.8 * (1 + this.realmLevel * 0.25));
      return {
        id: `sr_elite_${i}_${this.nextId++}`,
        kind: baseKind,
        archetype: i % 2 === 0 ? 'melee' : 'ranged',
        name: ec.name,
        isBoss: false,
        isElite: true,
        guaranteedRareDrop: i === 0,
        noRespawn: true,
        homeX: ec.x,
        homeY: ec.y,
        patrolRadius: 180,
        x: ec.x,
        y: ec.y,
        vx: 0,
        vy: 0,
        facing: 'down',
        hp,
        maxHp: hp,
        speed: st.speed * 1.05,
        damage: Math.round(st.damage * 1.1),
        attackRange: i % 2 === 0 ? 56 : 230,
        preferredRange: i % 2 === 0 ? 38 : 170,
        aggroRange: 380,
        windupDuration: 0.52,
        tuViDrop: Math.round(st.tuViDrop * 2.4),
        stoneDrop: Math.round(st.stoneDrop * 2.4),
        radius: st.radius + 3,
        alive: true,
        respawnTimer: 0,
        hitFlashTimer: 0,
        hitShakeTimer: 0,
        damagedRevealTimer: 0,
        kbVx: 0,
        kbVy: 0,
        stunTimer: 0,
        rootTimer: 0,
        slowTimer: 0,
        talismanSealTimer: 0,
        attackCooldown: 0.9,
        combatPhase: 'idle',
        attackAngle: Math.PI * 0.5,
        windupTimer: 0,
        lungeTimer: 0,
        lungeHitApplied: false,
        bossSkillCycle: 0,
        bossEnragedTriggered: false,
        bossRoarTimer: 0,
        patrolTargetX: ec.x,
        patrolTargetY: ec.y,
        patrolWait: 0,
      };
    });

    this.snapCameraToPlayer();
    this.audio.playDomainExpansion();
    this.showBanner(
      'TIẾN VÀO BÍ CẢNH KHÔNG GIAN!',
      'Đấu trường 1400×1400px · Mở 4 Bảo Rương & hạ Tinh Anh nhận Bí Kíp quý!',
      'violet',
      3.5
    );
    this.emitHud(true);
  }

  public openSecretChest(): void {
    if (!this.inSecretRealm) return;
    const p = this.player;
    const chest = this.secretRealmChests.find(
      (c) => !c.opened && Math.hypot(c.x - p.x, c.y - p.y) <= 90
    );
    if (!chest) return;
    chest.opened = true;
    const stoneBonus = Math.round((45 + Math.floor(Math.random() * 25)) * (1 + this.getManualEffects().stoneDropBonus));
    const tuViBonus = 85;
    this.spiritStones += stoneBonus;
    this.tuVi += tuViBonus;
    this.vfx.addRing(chest.x, chest.y, 72, '#facc15', 0.48, 0.18);
    this.vfx.burst(chest.x, chest.y - 8, 22, ['#facc15', '#c084fc', '#5eead4', '#ffffff'], 45, 165, 3.5, true);
    this.audio.playBreakthrough();

    if (chest.id === 'sr_chest_2' || Math.random() < 0.45) {
      this.grantManualDrop(true);
    } else {
      this.breakthroughPills += 1;
      this.vfx.addText(p.x, p.y - 46, `+${stoneBonus} LT · +${tuViBonus} Tu Vi · +1 Đan Phá Cảnh!`, '#fde047', 12);
    }
    this.persist();
    this.emitHud(true);
  }

  public exitSecretRealm(): void {
    if (!this.inSecretRealm) return;
    const ret = this.secretRealmReturn ?? {
      zoneId: this.zoneId,
      x: this.zoneConfig.playerSpawnAtTown.x,
      y: this.zoneConfig.playerSpawnAtTown.y,
    };
    this.inSecretRealm = false;
    this.secretRealmReturn = null;
    this.secretRealmChests = [];
    this.projectiles = [];
    this.drops = [];
    this.bossTelegraphs = [];
    this.groundHazards = [];
    if (this.savedOverworldEnemies.length > 0) {
      this.enemies = this.savedOverworldEnemies;
      this.savedOverworldEnemies = [];
    } else {
      this.spawnAllWorldEnemies();
    }
    this.player.x = ret.x;
    this.player.y = ret.y;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.invulnTimer = 1.6;
    this.pet = createCompanionPet(this.petKind, this.player.x, this.player.y);
    this.snapCameraToPlayer();
    this.audio.playHeal();
    this.showBanner('RỜI KHỎI BÍ CẢNH KHÔNG GIAN', `Trở lại vị trí cũ tại ${this.zoneConfig.name}`, 'jade', 2.4);
    this.persist();
    this.emitHud(true);
  }

  public usePill(kind: 'hp' | 'mp'): void {
    if (this.player.animState === 'dead') return;
    if (kind === 'hp') {
      if (this.hpPills <= 0 || this.player.hp >= this.player.maxHp) return;
      this.hpPills -= 1;
      const heal = Math.round(this.player.maxHp * 0.55);
      this.player.hp = Math.min(this.player.maxHp, this.player.hp + heal);
      this.vfx.addText(this.player.x, this.player.y - 34, `+${heal} HP`, '#4ade80', 13);
    } else {
      if (this.mpPills <= 0 || this.player.mp >= this.player.maxMp) return;
      this.mpPills -= 1;
      const restore = Math.round(this.player.maxMp * 0.65);
      this.player.mp = Math.min(this.player.maxMp, this.player.mp + restore);
      this.vfx.addText(this.player.x, this.player.y - 34, `+${restore} MP`, '#38bdf8', 13);
    }
    this.audio.playHeal();
    this.persist();
    this.emitHud(true);
  }

  public sendWorldChat(text: string): void {
    const clean = text.trim();
    if (!clean) return;
    const realm = getRealmConfig(this.realmLevel);
    this.network.sendChat(this.player.name, realm.shortName, clean);
    this.player.chatBubble = clean.slice(0, 48);
    this.player.chatBubbleTimer = 3.6;
    this.emitHud(true);
  }

  // ---------------------------------------------------------------------------
  // MAIN 60FPS LOOP
  // ---------------------------------------------------------------------------
  private loop = (ts: number): void => {
    const dt = clampDt((ts - this.lastTimestamp) / 1000);
    this.lastTimestamp = ts;

    const isStaticModal =
      this.phase === 'world_map' ||
      this.phase === 'paused' ||
      this.phase === 'npc' ||
      this.phase === 'sect_select';

    if (!isStaticModal) {
      this.worldTime += dt;
      if (this.phase === 'title') {
        this.updateTitleAmbient(dt);
      } else if (this.phase === 'playing') {
        this.updatePlaying(dt);
      }
      this.render();
    }

    if (this.phase === 'playing') {
      this.hudEmitAccum += dt;
      const emitInterval = this.gatheringNodeId || this.ascensionRitualActive ? 0.06 : 0.24;
      if (this.hudEmitAccum >= emitInterval) {
        this.hudEmitAccum = 0;
        this.emitHud(false);
      }
    }

    this.rafId = requestAnimationFrame(this.loop);
  };

  private updateTitleAmbient(dt: number): void {
    const boss = this.enemies.find((e) => e.isBoss);
    this.network.update(dt, {
      bossAlive: Boolean(boss?.alive),
      bossPosition: boss ? { x: boss.x, y: boss.y } : this.zoneConfig.bossAltarCenter,
      activeMonsters: [],
    });
    updateSecondaryMotion(
      this.localMotion,
      this.player.x,
      this.player.y,
      0,
      0,
      'idle',
      this.player.aimAngle,
      this.worldTime,
      dt
    );
    this.syncRemoteSecondaryMotion(dt, false);
    this.pet.bobPhase += dt * 1.4;
    this.pet.orbitAngle += dt * 1.1;
    this.pet.mode = 'follow';
    this.pet.x += (this.player.x - 36 + Math.cos(this.pet.orbitAngle) * 14 - this.pet.x) * Math.min(1, dt * 4);
    this.pet.y += (this.player.y - 12 + Math.sin(this.pet.orbitAngle) * 8 - this.pet.y) * Math.min(1, dt * 4);
    this.wildlife.update(dt, this.player.x, this.player.y, this.worldTime);
    this.updateAmbientParticles(dt, this.zoneConfig.defaultAmbient);
    this.cameraX = Math.max(
      0,
      Math.min(
        this.map.width - this.viewW,
        this.zoneConfig.safeCenter.x - this.viewW * 0.5 + Math.sin(this.worldTime * 0.35) * 55
      )
    );
    this.cameraY = Math.max(
      0,
      Math.min(
        this.map.height - this.viewH,
        this.zoneConfig.safeCenter.y - 35 - this.viewH * 0.5 + Math.cos(this.worldTime * 0.28) * 26
      )
    );
  }

  private getDustBiomeAt(x: number, y: number): DustBiome {
    if (this.zoneId === 'huyen_bang_coc') return 'snow';
    const region = getRegionAt(x, y, this.zoneId);
    if (
      region.id === 'thanh_van_tran' ||
      region.id === 'ben_linh_chu' ||
      this.zoneId === 'loi_minh_son_mach' ||
      this.zoneId === 'u_minh_co_thanh'
    ) {
      return region.id === 'loi_de_dan' || region.id === 'diem_la_dan' ? 'altar' : 'stone';
    }
    if (region.id === 'co_kiem_dan') return 'altar';
    return 'earth';
  }

  private getOrCreateRemoteMotion(bot: RemotePlayerState): SecondaryMotionState {
    let st = this.remoteMotions.get(bot.id);
    if (!st) {
      st = createSecondaryMotionState(bot.x, bot.y);
      this.remoteMotions.set(bot.id, st);
    }
    return st;
  }

  private syncRemoteSecondaryMotion(dt: number, emitDust: boolean): void {
    for (const bot of this.network.getRemotePlayers()) {
      if (bot.respawnTimer > 0) continue;
      const st = this.getOrCreateRemoteMotion(bot);
      const aim = bot.lastSkillTarget
        ? Math.atan2(bot.lastSkillTarget.y - bot.y, bot.lastSkillTarget.x - bot.x)
        : Math.hypot(bot.vx, bot.vy) > 5
          ? Math.atan2(bot.vy, bot.vx)
          : Math.PI * 0.5;
      updateSecondaryMotion(st, bot.x, bot.y, bot.vx, bot.vy, bot.animState, aim, this.worldTime, dt);

      if (emitDust && bot.animState === 'dash' && Math.hypot(bot.vx, bot.vy) > 120) {
        const nextDash = (this.remoteDashTicks.get(bot.id) ?? 0) - dt;
        if (nextDash <= 0) {
          this.remoteDashTicks.set(bot.id, 0.055);
          const realm = getRealmConfig(bot.realmLevel);
          const dashAng = Math.atan2(bot.vy, bot.vx);
          const lean = Math.max(-0.34, Math.min(0.34, Math.cos(dashAng) * 0.34));
          this.vfx.addPoseAfterimage(bot.x, bot.y, lean, 1.18, 0.87, realm.auraPrimary, 0.24);
        } else {
          this.remoteDashTicks.set(bot.id, nextDash);
        }
      } else if (emitDust && bot.animState === 'run' && Math.hypot(bot.vx, bot.vy) > 25) {
        const nextTick = (this.remoteDustTicks.get(bot.id) ?? 0) - dt;
        if (nextTick <= 0) {
          this.remoteDustTicks.set(bot.id, 0.22);
          this.vfx.addDust(bot.x, bot.y, this.getDustBiomeAt(bot.x, bot.y));
        } else {
          this.remoteDustTicks.set(bot.id, nextTick);
        }
      }
    }
  }

  private updateAmbientParticles(dt: number, theme: AmbientParticleTheme): void {
    const w = this.viewW || 844;
    const h = this.viewH || 420;
    for (let i = 0; i < this.ambientParticles.length; i++) {
      const pt = this.ambientParticles[i];
      pt.phase += dt * 2.1;
      if (theme === 'petals') {
        pt.x += (12 + Math.sin(pt.phase) * 10) * dt;
        pt.y += (14 + Math.cos(pt.phase * 0.7) * 5) * dt;
      } else if (theme === 'bamboo') {
        pt.x -= (32 + Math.sin(pt.phase) * 8) * dt;
        pt.y += (26 + Math.cos(pt.phase) * 6) * dt;
      } else if (theme === 'embers') {
        pt.x += Math.sin(pt.phase * 1.4) * 14 * dt;
        pt.y -= (22 + (i % 5) * 4) * dt;
      } else if (theme === 'sandstorm') {
        const isSpark = i % 4 === 0;
        pt.x -= (isSpark ? 38 : 92 + (i % 4) * 16) * dt;
        pt.y += (isSpark ? -24 : 18 + Math.sin(pt.phase) * 9) * dt;
      } else if (theme === 'poison_mist') {
        pt.x += (14 + Math.sin(pt.phase * 0.9) * 16) * dt;
        pt.y -= (10 + Math.cos(pt.phase * 0.8) * 10) * dt;
      } else if (theme === 'golden_ascension') {
        // Golden sunlight motes rising steadily upward from the golden cloud sea!
        pt.x += Math.sin(pt.phase * 1.2) * 14 * dt;
        pt.y -= (24 + (i % 4) * 8) * dt;
      } else if (theme === 'celestial_starlight') {
        // Gentle cosmic starlight motes & drifting nebula wisps
        pt.x += (10 + Math.sin(pt.phase * 0.8) * 12) * dt;
        pt.y -= (12 + (i % 3) * 5) * dt;
      } else {
        // snow
        pt.x += (-14 + Math.sin(pt.phase) * 12) * dt;
        pt.y += (28 + (i % 4) * 6) * dt;
      }
      if (pt.x < -12) pt.x = w + 10;
      if (pt.x > w + 12) pt.x = -10;
      if (pt.y < -12) pt.y = h + 10;
      if (pt.y > h + 12) pt.y = -10;
    }
  }

  private updatePlaying(dt: number): void {
    if (this.bannerTimer > 0) {
      this.bannerTimer -= dt;
      if (this.bannerTimer <= 0) {
        this.bannerTitle = null;
        this.bannerSubtitle = null;
      }
    }

    if (this.awakeningBurstTimer > 0) {
      this.awakeningBurstTimer = Math.max(0, this.awakeningBurstTimer - dt);
    }
    if (this.awakeningBannerTimer > 0) {
      this.awakeningBannerTimer -= dt;
      if (this.awakeningBannerTimer <= 0) {
        this.awakeningBannerTitle = null;
        this.awakeningBannerSubtitle = null;
      }
    }

    this.shakeTrauma = Math.max(0, this.shakeTrauma - dt * 2.2);
    this.tribulationFlashAlpha = Math.max(0, this.tribulationFlashAlpha - dt * 2.6);
    this.tribulationImpactPulse = Math.max(0, this.tribulationImpactPulse - dt * 2.8);
    this.ascensionPillarTimer = Math.max(0, this.ascensionPillarTimer - dt);

    const skyTarget =
      this.ascensionRitualActive
        ? this.ascensionRitualTimer < 1.85
          ? 1
          : 0
        : this.player.animState === 'tribulation'
          ? 1
          : 0;
    this.tribulationSkyIntensity += (skyTarget - this.tribulationSkyIntensity) * Math.min(1, dt * 4.2);

    if (this.ascensionRitualActive) {
      this.updateAscensionRitual(dt);
    }

    for (let i = this.groundCracks.length - 1; i >= 0; i--) {
      this.groundCracks[i].life -= dt;
      if (this.groundCracks[i].life <= 0) {
        this.groundCracks.splice(i, 1);
      }
    }

    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= dt;
      return;
    }

    this.dpsSteleFlash = Math.max(0, this.dpsSteleFlash - dt);
    this.dpsSteleShake = Math.max(0, this.dpsSteleShake - dt);

    if (!this.ascensionRitualActive) {
      this.updateLocalPlayer(dt);
    } else {
      updateSecondaryMotion(
        this.localMotion,
        this.player.x,
        this.player.y,
        0,
        0,
        'tribulation',
        this.player.aimAngle,
        this.worldTime,
        dt
      );
    }
    this.updateResources(dt);
    this.updateCultivationDepthSystems(dt);
    this.updateActiveFormation(dt);
    this.updateCompanionPet(dt);
    this.updateCamera(dt);
    this.updateEnemies(dt);
    this.updateBossTelegraphs(dt);
    this.updateGroundHazards(dt);
    if (!this.inSecretRealm) {
      this.updatePropAmbientParticles(dt);
      this.updateNetworkAndBotCombat(dt);
    }
    this.updateSwordRainZones(dt);
    this.updateFallingSwords(dt);
    this.updateProjectiles(dt);
    this.updateDrops(dt);
    if (!this.inSecretRealm) {
      this.wildlife.update(dt, this.player.x, this.player.y, this.worldTime);
    }
    this.vfx.update(dt);
    const pRegion = getRegionAt(this.player.x, this.player.y, this.zoneId);
    this.updateAmbientParticles(dt, this.inSecretRealm ? 'celestial_starlight' : pRegion.ambient);
  }

  private updateCultivationDepthSystems(dt: number): void {
    const p = this.player;
    const manEff = this.getManualEffects();

    // 1. Timers: Environmental Resist Buff, Nascent Soul CD/Active, Qi Deviation Smoke
    if (this.envResistTimer > 0) {
      this.envResistTimer = Math.max(0, this.envResistTimer - dt);
    }
    if (this.nascentSoulCooldown > 0) {
      this.nascentSoulCooldown = Math.max(0, this.nascentSoulCooldown - dt);
    }
    if (this.nascentSoulActive) {
      this.nascentSoulTimer -= dt;
      p.invulnTimer = Math.max(p.invulnTimer, 0.35);
      if (Math.random() < 0.4) {
        this.vfx.spawnParticle(
          p.x + (Math.random() - 0.5) * 14,
          p.y - 16 + (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 28,
          -20 - Math.random() * 25,
          2.6,
          Math.random() > 0.5 ? '#fde047' : '#c084fc',
          0.35,
          true,
          8,
          0
        );
      }
      if (this.nascentSoulTimer <= 0) {
        this.nascentSoulActive = false;
        this.nascentSoulTimer = 0;
        p.hp = Math.max(1, Math.round(p.maxHp * NASCENT_SOUL_REBIRTH_HP_RATIO));
        p.invulnTimer = 1.4;
        this.vfx.addRing(p.x, p.y, 125, '#fde047', 0.55, 0.22);
        this.vfx.burst(p.x, p.y - 12, 28, ['#fde047', '#c084fc', '#5eead4', '#ffffff'], 60, 195, 3.6, true);
        this.vfx.addText(p.x, p.y - 46, `TÁI TẠO NHỤC THÂN · +${p.hp} HP!`, '#fde047', 13);
        this.audio.playBreakthrough();
        this.emitHud(true);
      }
    }

    if (this.qiDeviationTimer > 0) {
      const cureRate = p.animState === 'meditate' ? (manEff.meditateMultBonus > 0 ? 4.5 : 2.8) : 1.0;
      this.qiDeviationTimer = Math.max(0, this.qiDeviationTimer - dt * cureRate);
      this.qiDeviationSmokeTick -= dt;
      if (this.qiDeviationSmokeTick <= 0) {
        this.qiDeviationSmokeTick = 0.14;
        this.vfx.spawnParticle(
          p.x + (Math.random() - 0.5) * 18,
          p.y - 12,
          (Math.random() - 0.5) * 18,
          -28 - Math.random() * 22,
          3.4,
          Math.random() > 0.45 ? '#a855f7' : '#581c87',
          0.55,
          false,
          4,
          0
        );
      }
      if (this.qiDeviationTimer <= 0) {
        this.vfx.addText(p.x, p.y - 40, 'ĐÃ ĐIỀU TỨC HÓA GIẢI TẨU HỎA!', '#5eead4', 12);
        this.emitHud(true);
      }
    }

    // 2. Hidden Relics Respawn & Exploration Channel (1.5s)
    for (const [id, rem] of this.relicRespawns.entries()) {
      const next = rem - dt;
      if (next <= 0) this.relicRespawns.delete(id);
      else this.relicRespawns.set(id, next);
    }
    if (this.exploringRelicId) {
      const spots = getZoneRelicSpots(this.zoneId);
      const relic = spots.find((s) => s.id === this.exploringRelicId);
      if (!relic || this.inSecretRealm || p.animState === 'dead' || Math.hypot(relic.x - p.x, relic.y - p.y) > 105) {
        this.exploringRelicId = null;
        this.relicTimer = 0;
        this.emitHud(true);
      } else {
        this.relicTimer += dt;
        if (Math.random() < 0.4) {
          this.vfx.spawnParticle(
            relic.x + (Math.random() - 0.5) * 26,
            relic.y - 14,
            (p.x - relic.x) * 1.6,
            (p.y - relic.y) * 1.6 - 16,
            2.6,
            '#facc15',
            0.42,
            true,
            6,
            0
          );
        }
        if (this.relicTimer >= RELIC_EXPLORE_DURATION) {
          this.exploringRelicId = null;
          this.relicTimer = 0;
          this.relicRespawns.set(relic.id, RELIC_RESPAWN_SECONDS);
          const outcome = resolveRelicOutcome(this.getTotalLuck());
          if (outcome === 'great_fortune') {
            this.spiritStones += 45;
            this.breakthroughPills += 1;
            const manualId = this.grantManualDrop(true);
            const manual = MANUAL_CATALOG[manualId];
            this.vfx.addRing(relic.x, relic.y, 110, '#facc15', 0.55, 0.22);
            this.vfx.burst(relic.x, relic.y - 10, 26, ['#fde047', '#c084fc', '#ffffff'], 55, 190, 3.6, true);
            this.showBanner(
              'CƠ DUYÊN LỚN · DI TÍCH CỔ TU SĨ!',
              `Nhận Ngọc Giản [${manual.name}], +1 Đan Phá Cảnh & +45 Linh Thạch!`,
              'gold',
              3.6
            );
            this.audio.playBreakthrough();
          } else if (outcome === 'ancient_trap') {
            this.relicTrapCircles.push({
              x: p.x,
              y: p.y,
              radius: 98,
              timer: 1.25,
              maxTimer: 1.25,
              damage: Math.max(24, Math.round(p.maxHp * 0.22)),
            });
            this.showBanner(
              'BẪY CỔ TRẬN KÍCH HOẠT!',
              'Mau dùng Thuấn Bộ né khỏi vòng đỏ trong 1.2 giây!',
              'crimson',
              2.6
            );
            this.audio.playBossRoar();
          } else {
            this.spawnEliteGuardianNearPlayer('Tàn Hồn Cổ Tu Sĩ (Tinh Anh)', 1.9, true);
            this.showBanner(
              'ĐÁNH THỨC THỦ HỘ DI TÍCH!',
              'Tàn Hồn Cổ Tu Sĩ tỉnh giấc! Hạ gục chắc chắn rơi Bí Kíp & Đan Phá Cảnh!',
              'violet',
              3.4
            );
            this.audio.playBossRoar();
          }
          this.persist();
          this.emitHud(true);
        }
      }
    }

    // 3. Ancient Relic Red-Telegraph Trap Detonations
    for (let i = this.relicTrapCircles.length - 1; i >= 0; i--) {
      const t = this.relicTrapCircles[i];
      t.timer -= dt;
      if (t.timer <= 0) {
        this.relicTrapCircles.splice(i, 1);
        this.vfx.addRing(t.x, t.y, t.radius, '#ef4444', 0.45, 0.24);
        this.vfx.burst(t.x, t.y, 20, ['#ef4444', '#f97316', '#fde047'], 55, 190, 3.5, true);
        this.audio.playThunder();
        if (Math.hypot(p.x - t.x, p.y - t.y) <= t.radius) {
          this.damageLocalPlayer(t.damage, true);
        } else {
          this.vfx.addText(p.x, p.y - 42, 'NÉ BẪY CỔ TRẬN THÀNH CÔNG!', '#5eead4', 12);
        }
      }
    }

    // 4. Spatial Rift Spawner (every 90–120s outside Secret Realm, 60s duration)
    if (!this.inSecretRealm) {
      if (this.activeRift) {
        this.activeRift.timeLeft -= dt;
        if (this.activeRift.timeLeft <= 0) {
          this.activeRift = null;
          this.riftSpawnTimer =
            RIFT_SPAWN_MIN_INTERVAL + Math.random() * (RIFT_SPAWN_MAX_INTERVAL - RIFT_SPAWN_MIN_INTERVAL);
          this.network.announceSystem('system', '✦ Vết Nứt Bí Cảnh Không Gian đã khép lại.');
          this.emitHud(true);
        }
      } else {
        this.riftSpawnTimer -= dt;
        if (this.riftSpawnTimer <= 0) {
          const pos = pickRiftSpawnPosition(this.zoneId);
          this.activeRift = { x: pos.x, y: pos.y, timeLeft: RIFT_DURATION };
          this.network.announceSystem(
            'boss',
            `✦ Vết Nứt Bí Cảnh Không Gian vừa xuất hiện tại ${this.zoneConfig.name}! Mau xem Minimap tiến vào đoạt bảo (tồn tại 60s)!`
          );
          this.showBanner(
            'VẾT NỨT BÍ CẢNH XUẤT HIỆN!',
            'Xoáy tím đã hiện trên Minimap · Tiến vào đấu trường Bí Cảnh trong 60 giây!',
            'violet',
            3.5
          );
          this.audio.playDomainExpansion();
          this.emitHud(true);
        }
      }
    }

    // 5. Random Field Exploration Kỳ Ngộ Encounter (outside safe zones)
    if (this.encounterCooldown > 0) {
      this.encounterCooldown = Math.max(0, this.encounterCooldown - dt);
    }
    const pRegion = getRegionAt(p.x, p.y, this.zoneId);
    if (!this.inSecretRealm && !pRegion.isSafeZone && !this.activeEncounter && this.encounterCooldown <= 0 && !this.nascentSoulActive && p.animState !== 'tribulation') {
      this.exploreEncounterTick -= dt;
      if (this.exploreEncounterTick <= 0) {
        this.exploreEncounterTick = 16;
        if (Math.hypot(p.vx, p.vy) > 25 && Math.random() < 0.22) {
          this.triggerRandomEncounter();
        }
      }
    }

    // 6. Environmental Hazards (Tuyệt Địa: Khu 2 Hàn Khí / Khu 3 Hỏa Độc / Khu 4 Chướng Khí)
    const hazard = evaluateZoneEnvHazard(
      this.zoneId,
      pRegion.isSafeZone,
      this.inSecretRealm,
      this.realmLevel,
      this.hasAscended,
      this.envResistTimer,
      p.isFlying
    );
    this.activeEnvHazard = hazard;
    if (hazard && p.animState !== 'dead' && !this.nascentSoulActive && !this.activeEncounter) {
      this.envHazardTick -= dt;
      if (this.envHazardTick <= 0) {
        this.envHazardTick = 2.5;
        if (hazard.hpDrainPctPerTick > 0) {
          const drain = Math.max(4, Math.round(p.maxHp * hazard.hpDrainPctPerTick));
          p.hp = Math.max(1, p.hp - drain);
          this.vfx.addText(
            p.x,
            p.y - 38,
            `${hazard.kind === 'hoa_doc' ? 'Hỏa Độc' : 'Chướng Khí'} -${drain}`,
            hazard.kind === 'hoa_doc' ? '#fb923c' : '#4ade80',
            11
          );
        }
        if (hazard.mpDrainPerTick > 0) {
          p.mp = Math.max(0, p.mp - hazard.mpDrainPerTick);
        }
      }
    } else {
      this.envHazardTick = 2.0;
    }
  }

  private triggerRandomEncounter(): void {
    if (this.activeEncounter) return;
    const ev = ENCOUNTER_EVENTS[Math.floor(Math.random() * ENCOUNTER_EVENTS.length)];
    this.activeEncounter = ev;
    this.encounterCooldown = 65;
    this.joyX = 0;
    this.joyY = 0;
    this.player.vx = 0;
    this.player.vy = 0;
    this.audio.playPickup(true);
    this.emitHud(true);
  }

  private updateAscensionRitual(dt: number): void {
    const p = this.player;
    this.ascensionRitualTimer += dt;
    const t = this.ascensionRitualTimer;
    p.animState = 'tribulation';
    p.invulnTimer = 2.0;

    // Phase 1 & 2 (0.68s -> 1.85s): Consecutive massive gold-purple Cửu Trọng Thiên Kiếp lightning columns!
    if (t >= 0.65 && t < 1.85 && t >= this.ascensionNextStrike) {
      this.ascensionNextStrike = t + 0.26;
      const ox = (Math.random() - 0.5) * 44;
      const oy = (Math.random() - 0.5) * 24;
      this.vfx.addLightning(p.x + ox, p.y - 310, p.x + ox * 0.3, p.y + oy * 0.3, '#facc15', true, 0.44);
      this.vfx.addLightning(p.x - ox * 0.6, p.y - 310, p.x, p.y, '#a855f7', true, 0.38);
      this.vfx.addRing(p.x, p.y, 118, '#facc15', 0.42, 0.24);
      this.vfx.addRing(p.x, p.y, 76, '#c084fc', 0.36, 0.18);
      this.vfx.burst(p.x, p.y - 12, 22, ['#facc15', '#c084fc', '#ffffff'], 70, 220, 4, true);
      this.groundCracks.push({
        x: p.x + ox * 0.4,
        y: p.y + oy * 0.4,
        radius: 34,
        life: 3.5,
        maxLife: 3.5,
        seed: Math.random() * 10,
      });
      this.tribulationFlashAlpha = 0.85;
      this.tribulationImpactPulse = 1.0;
      this.shakeTrauma = 0.72;
      this.audio.playThunder();
    }

    // Phase 3 (1.85s): Golden Dao Aura Burst shattering the dark clouds!
    if (t >= 1.85 && !this.ascensionBurstDone) {
      this.ascensionBurstDone = true;
      this.tribulationFlashAlpha = 1.0;
      this.shakeTrauma = 0.85;
      this.vfx.addRing(p.x, p.y, 260, '#facc15', 0.68, 0.32);
      this.vfx.addRing(p.x, p.y, 180, '#fef08a', 0.56, 0.22);
      this.vfx.addRing(p.x, p.y, 110, '#5eead4', 0.45, 0.16);
      this.vfx.burst(p.x, p.y - 16, 48, ['#facc15', '#fef08a', '#ffffff', '#5eead4'], 90, 310, 4.8, true);
      this.audio.playBreakthrough();
    }

    // Phase 4 (2.25s -> 3.5s): Towering Cột Ánh Sáng Tiếp Dẫn pulls the cultivator upward into the Immortal Realm!
    if (t >= 2.25) {
      if (!this.ascensionPillarStarted) {
        this.ascensionPillarStarted = true;
        this.ascensionPillarTimer = 1.65;
        this.ascensionPillarColor = '#fef08a';
        this.audio.playDomainExpansion();
      }
      const liftProg = Math.min(1, (t - 2.25) / 1.2);
      this.ascensionElevation = liftProg * liftProg * 145;
      if (Math.random() < 0.7) {
        this.vfx.spawnParticle(
          p.x + (Math.random() - 0.5) * 48,
          p.y - this.ascensionElevation + 16,
          (Math.random() - 0.5) * 14,
          -90 - Math.random() * 65,
          3.2,
          Math.random() > 0.35 ? '#fef08a' : '#5eead4',
          0.6,
          true,
          6,
          0
        );
      }
    }

    // Completion (3.5s): Ascend permanently to Nam Thiên Tiên Vực with Tán Tiên title & halo!
    if (t >= 3.5) {
      this.ascensionRitualActive = false;
      this.ascensionRitualTimer = 0;
      this.ascensionElevation = 0;
      this.ascensionPillarTimer = 0;
      this.hasAscended = true;
      this.persist();
      this.network.announceSystem(
        'system',
        `★ CHẤN ĐỘNG CỬU CHÂU! ${p.name} đã Độ Kiếp Phi Thăng thành công, chứng đạo Tán Tiên bước vào Nam Thiên Tiên Vực!`
      );
      this.travelToZone('nam_thien_tien_vuc', false);
      this.showBanner(
        'PHI THĂNG THÀNH CÔNG · TÁN TIÊN',
        'Chào mừng bước vào Nam Thiên Tiên Vực — Tiên Giới đã mở khóa vĩnh viễn!',
        'gold',
        4.2
      );
    }
  }

  private updateLocalPlayer(dt: number): void {
    const p = this.player;
    const derived = this.getPlayerDerived();
    const manEff = this.getManualEffects();
    p.maxHp = derived.maxHp;
    p.maxMp = derived.maxMp;
    if (manEff.hpRegenPctPerSec > 0 && p.animState !== 'dead' && p.hp > 0 && p.hp < p.maxHp) {
      p.hp = Math.min(p.maxHp, p.hp + p.maxHp * manEff.hpRegenPctPerSec * dt);
    }

    p.attackCooldown = Math.max(0, p.attackCooldown - dt);
    p.comboResetTimer = Math.max(0, p.comboResetTimer - dt);
    if (p.comboResetTimer <= 0) p.comboStep = 0;
    p.cdDash = Math.max(0, p.cdDash - dt);
    p.cdSwords = Math.max(0, p.cdSwords - dt);
    p.cdSwordRain = Math.max(0, p.cdSwordRain - dt);
    p.cdThunder = Math.max(0, p.cdThunder - dt);
    p.cdFormation = Math.max(0, p.cdFormation - dt);
    p.cdTalisman = Math.max(0, p.cdTalisman - dt);
    p.goldenBellTimer = Math.max(0, p.goldenBellTimer - dt);
    p.dharmaSwingTimer = Math.max(0, p.dharmaSwingTimer - dt);
    p.hitFlashTimer = Math.max(0, p.hitFlashTimer - dt);
    p.invulnTimer = Math.max(0, p.invulnTimer - dt);

    // Smooth aerial sword-flight altitude & luminous Qi ribbon trail
    const targetFlyH = p.isFlying ? FLYING_TARGET_HEIGHT : 0;
    p.flyHeight += (targetFlyH - p.flyHeight) * Math.min(1, dt * 11);
    if (!p.isFlying && p.flyHeight < 0.4) p.flyHeight = 0;

    for (let i = this.flightTrail.length - 1; i >= 0; i--) {
      this.flightTrail[i].life -= dt;
      if (this.flightTrail[i].life <= 0) this.flightTrail.splice(i, 1);
    }
    if (p.isFlying) {
      const last = this.flightTrail[this.flightTrail.length - 1];
      const ty = p.y - p.flyHeight + 2;
      if (!last || Math.hypot(p.x - last.x, ty - last.y) >= 5) {
        this.flightTrail.push({ x: p.x, y: ty, life: 0.44, maxLife: 0.44 });
        if (this.flightTrail.length > 28) this.flightTrail.shift();
      }
      if (Math.random() < 0.35) {
        const trailCol =
          this.sectId === 'thunder' ? '#c084fc' : this.sectId === 'blade' ? '#fb923c' : '#2dd4bf';
        this.vfx.spawnParticle(
          p.x + (Math.random() - 0.5) * 10,
          ty + (Math.random() - 0.5) * 6,
          -p.vx * 0.12,
          -p.vy * 0.12,
          2.2,
          trailCol,
          0.32,
          true,
          8,
          0
        );
      }
    }
    if (p.shieldTimer > 0) {
      p.shieldTimer -= dt;
      if (p.shieldTimer <= 0) {
        p.shieldHp = 0;
        p.maxShieldHp = 0;
      }
    }
    if (p.chatBubbleTimer > 0) {
      p.chatBubbleTimer -= dt;
      if (p.chatBubbleTimer <= 0) p.chatBubble = null;
    }

    // Passive MP regen + Safe-zone Qi Fountain & Plaza Spirit Formation bonus regen!
    const nearFountain = Math.hypot(p.x - this.zoneConfig.safeCenter.x, p.y - this.zoneConfig.safeCenter.y) < 160;
    const inPlazaForm = this.isPlayerInPlazaFormation();
    p.mp = Math.min(p.maxMp, p.mp + (derived.mpRegenPerSec + (nearFountain ? 10 : 0) + (inPlazaForm ? 8 : 0)) * dt);
    if (nearFountain || inPlazaForm) {
      p.hp = Math.min(p.maxHp, p.hp + (nearFountain ? 12 : 8) * dt);
    }

    // Active Đao Tu Whirlwind (Toàn Phong Hỏa Đao) — spins 1.5s, gently pulls mobs inward & slashes!
    if (p.whirlwindTimer > 0) {
      p.whirlwindTimer = Math.max(0, p.whirlwindTimer - dt);
      p.whirlwindTick -= dt;
      if (p.whirlwindTick <= 0) {
        p.whirlwindTick = 0.22;
        const spinAng = this.worldTime * 14;
        this.vfx.addSlash(p.x, p.y, spinAng, 92, '#dc2626', '#f97316', 'spin360', 'blade', 1.25);
        this.vfx.addRing(p.x, p.y, 114, '#fb923c', 0.24, 0.12);
        this.vfx.burst(p.x, p.y - 10, 10, ['#dc2626', '#f97316', '#fef08a'], 45, 165, 3.2, true);
        this.audio.playSlash(2);
        for (const e of this.enemies) {
          if (!e.alive) continue;
          const dx = p.x - e.x;
          const dy = p.y - e.y;
          const dist = Math.hypot(dx, dy);
          if (dist <= 148 + e.radius) {
            if (!e.isBoss && dist > 38) {
              const pull = Math.min(26, dist - 32);
              this.moveWithWorldCollision(e, (dx / dist) * pull, (dy / dist) * pull, e.radius * 0.8);
            }
            if (dist <= 118 + e.radius) {
              const crit = Math.random() < derived.critChance;
              this.damageEnemy(e, Math.round(24 * derived.attackMult * (crit ? 1.4 : 1)), crit, true);
            }
          }
        }
        const wwCrit = Math.random() < derived.critChance;
        this.tryHitDpsSteleInRadius(p.x, p.y, 120, Math.round(24 * derived.attackMult * (wwCrit ? 1.4 : 1)), wwCrit);
      }
    }

    // Active Ultimate Domain per Sect (6 seconds)
    if (p.domainTimer > 0) {
      p.domainTimer = Math.max(0, p.domainTimer - dt);
      p.domainAttackTick -= dt;
      if (p.domainAttackTick <= 0) {
        if (this.sectId === 'thunder') {
          // Lôi Trì Lãnh Địa: sky lightning strikes random enemy (or DPS stele) inside domain every 0.45s!
          p.domainAttackTick = 0.45;
          const inside = this.enemies.filter(
            (e) => e.alive && Math.hypot(e.x - p.x, e.y - p.y) <= 215
          );
          if (inside.length > 0) {
            const target = inside[Math.floor(Math.random() * inside.length)];
            this.vfx.addLightning(target.x, target.y - 230, target.x, target.y, '#c084fc', false, 0.34);
            this.vfx.addLightning(target.x + 4, target.y - 230, target.x, target.y, '#fde047', false, 0.25);
            this.vfx.addRing(target.x, target.y, 52, '#c084fc', 0.28, 0.14);
            this.audio.playThunder();
            this.damageEnemy(target, Math.round(34 * derived.attackMult), Math.random() < 0.35, true);
          } else if (this.zoneConfig.dpsStelePosition) {
            const st = this.zoneConfig.dpsStelePosition;
            if (Math.hypot(st.x - p.x, st.y - p.y) <= 215) {
              this.vfx.addLightning(st.x, st.y - 230, st.x, st.y - 20, '#c084fc', false, 0.34);
              this.vfx.addRing(st.x, st.y, 52, '#c084fc', 0.28, 0.14);
              this.audio.playThunder();
              this.hitDpsStele(Math.round(34 * derived.attackMult), Math.random() < 0.35);
            }
          }
        } else if (this.sectId === 'blade') {
          // Huyết Ma Lãnh Địa: rising hellfire embers + passive burn pulse around caster
          p.domainAttackTick = 0.4;
          const ang = Math.random() * Math.PI * 2;
          const r = 30 + Math.random() * 145;
          this.vfx.burst(
            p.x + Math.cos(ang) * r,
            p.y + Math.sin(ang) * r * 0.72,
            5,
            ['#ef4444', '#fb923c', '#fde047'],
            25,
            85,
            3,
            true
          );
          for (const e of this.enemies) {
            if (!e.alive) continue;
            if (Math.hypot(e.x - p.x, e.y - p.y) <= 180 + e.radius) {
              this.damageEnemy(e, Math.round(14 * derived.attackMult), false, true);
            }
          }
          this.tryHitDpsSteleInRadius(p.x, p.y, 180, Math.round(14 * derived.attackMult), false);
        } else {
          // Thái Cực Kiếm Vực: auto-fires golden flying sword at enemies (or DPS stele) inside!
          p.domainAttackTick = 0.42;
          const target = this.findNearestHostileEnemy(210);
          const stele = this.zoneConfig.dpsStelePosition;
          const tx = target ? target.x : stele && Math.hypot(stele.x - p.x, stele.y - p.y) <= 210 ? stele.x : null;
          const ty = target ? target.y : stele && Math.hypot(stele.x - p.x, stele.y - p.y) <= 210 ? stele.y : null;
          if (tx !== null && ty !== null) {
            const ang = Math.atan2(ty - p.y, tx - p.x);
            this.projectiles.push({
              id: this.nextId++,
              fromPlayer: true,
              fromRemote: false,
              kind: 'flying_sword',
              x: p.x + Math.cos(ang) * 20,
              y: p.y + Math.sin(ang) * 20,
              vx: Math.cos(ang) * 440,
              vy: Math.sin(ang) * 440,
              speed: 460,
              damage: Math.round(24 * derived.attackMult),
              radius: 14,
              color: '#facc15',
              life: 0.9,
              targetEnemyId: target?.id ?? null,
              homing: Boolean(target),
            });
            this.vfx.addSlash(tx, ty, ang, 38, '#facc15', '#5eead4');
          }
        }
      }
    }

    // 1. Heavenly Tribulation Lôi Kiếp Breakthrough Sequence!
    if (p.animState === 'tribulation') {
      p.vx = 0;
      p.vy = 0;
      this.tribulationTimer -= dt;
      this.tribulationNextStrike -= dt;
      if (this.tribulationStrikesLeft > 0 && this.tribulationNextStrike <= 0) {
        this.tribulationStrikesLeft -= 1;
        this.tribulationNextStrike = 0.72;
        const isFinal = this.tribulationStrikesLeft === 0;
        const jitterX = (Math.random() - 0.5) * 26;
        // Triple-layered colossal Thiên Lôi bolts from Kiếp Vân!
        this.vfx.addLightning(p.x + jitterX, p.y - 310, p.x, p.y, '#a855f7', true, 0.48);
        this.vfx.addLightning(p.x + jitterX * 0.4 + 5, p.y - 310, p.x, p.y, isFinal ? '#facc15' : '#e9d5ff', true, 0.42);
        this.vfx.addLightning(p.x - 4, p.y - 310, p.x, p.y, '#ffffff', true, 0.3);
        this.vfx.addRing(p.x, p.y, isFinal ? 168 : 132, isFinal ? '#fde047' : '#c084fc', 0.5, 0.25);
        this.vfx.burst(p.x, p.y, isFinal ? 36 : 26, ['#fde047', '#c084fc', '#ffffff', '#38bdf8'], 80, 260, 4.2, true);
        this.tribulationFlashAlpha = isFinal ? 0.85 : 0.62;
        this.tribulationImpactPulse = 1.0;
        this.shakeTrauma = 1.0;
        this.groundCracks.push({
          x: p.x + (Math.random() - 0.5) * 14,
          y: p.y + (Math.random() - 0.5) * 10,
          life: 6.5,
          maxLife: 6.5,
          seed: Math.random() * 100,
          radius: isFinal ? 68 : 48,
        });
        this.audio.playThunder();
        this.vfx.addText(
          p.x,
          p.y - 48,
          isFinal ? 'CỬU THIÊN LÔI KIẾP · ĐỘT PHÁ!' : 'THIÊN LÔI RÈN CỐT!',
          isFinal ? '#fde047' : '#e9d5ff',
          13
        );
      }
      updateSecondaryMotion(
        this.localMotion,
        p.x,
        p.y,
        0,
        0,
        'tribulation',
        p.aimAngle,
        this.worldTime,
        dt
      );
      if (this.tribulationTimer <= 0) {
        if (this.pendingBreakthroughSuccess) {
          this.completeBreakthrough(false);
        } else {
          this.triggerQiDeviation();
        }
      }
      return;
    }

    const moveInput = this.getMovementInput();
    const moveMag = Math.hypot(moveInput.x, moveInput.y);

    // 2. Meditation (Tọa Thiền)
    if (p.animState === 'meditate') {
      if (moveMag > 0.18) {
        p.animState = 'idle';
      } else {
        p.vx = 0;
        p.vy = 0;
        const fountainBonus = nearFountain ? 1.5 : 1;
        const plazaBonus = inPlazaForm ? 1.6 : 1;
        const inGatherFormation =
          this.activeFormation !== null &&
          this.activeFormation.mode === 'tu_linh' &&
          Math.hypot(p.x - this.activeFormation.x, p.y - this.activeFormation.y) <=
            this.activeFormation.radius;
        const totalBonus = fountainBonus * plazaBonus * (inGatherFormation ? 2.0 : 1.0);
        p.hp = Math.min(p.maxHp, p.hp + MEDITATE_HP_PER_SEC * totalBonus * dt);
        p.mp = Math.min(p.maxMp, p.mp + MEDITATE_MP_PER_SEC * totalBonus * dt);
        const curRealm = getRealmConfig(this.realmLevel);
        if (curRealm.tuViRequired > 0) {
          this.tuVi = Math.min(
            curRealm.tuViRequired,
            this.tuVi + derived.meditateTuViPerSec * totalBonus * dt
          );
        }
        this.advanceQuest('meditate_seconds', dt);

        p.meditateParticleTick -= dt;
        if (p.meditateParticleTick <= 0) {
          p.meditateParticleTick = inGatherFormation ? 0.05 : 0.08;
          const ang = Math.random() * Math.PI * 2;
          const dist = 54 + Math.random() * 44;
          const sx = p.x + Math.cos(ang) * dist;
          const sy = p.y + Math.sin(ang) * dist * 0.72;
          this.vfx.spawnParticle(
            sx,
            sy,
            (p.x - sx) * 2.1,
            (p.y - sy) * 2.1,
            3,
            Math.random() > 0.4 ? curRealm.auraPrimary : '#fef08a',
            0.48,
            true,
            8,
            12
          );
        }
        updateSecondaryMotion(
          this.localMotion,
          p.x,
          p.y,
          0,
          0,
          p.animState,
          p.aimAngle,
          this.worldTime,
          dt
        );
        return;
      }
    }

    // 3. Dash (Thuấn Bộ) — stretched dash silhouette + 3-4 Qi-tinted afterimages!
    if (p.dashTimer > 0) {
      p.dashTimer -= dt;
      p.vx = p.dashDirX * 520;
      p.vy = p.dashDirY * 520;
      this.moveWithWorldCollision(p, p.vx * dt, p.vy * dt, 13);
      p.afterimageTick -= dt;
      if (p.afterimageTick <= 0) {
        p.afterimageTick = 0.048;
        const realm = getRealmConfig(this.realmLevel);
        const dashAngle = Math.atan2(p.dashDirY, p.dashDirX);
        const leanRad = Math.max(-0.34, Math.min(0.34, Math.cos(dashAngle) * 0.34));
        this.vfx.addPoseAfterimage(p.x, p.y, leanRad, 1.18, 0.87, realm.auraPrimary, 0.25);
      }
      updateSecondaryMotion(
        this.localMotion,
        p.x,
        p.y,
        p.vx,
        p.vy,
        'dash',
        p.aimAngle,
        this.worldTime,
        dt
      );
      if (p.dashTimer <= 0) p.animState = 'idle';
      return;
    }

    // Subtle peripheral edge lightning timer in Zone 5 (Lôi Minh Sơn Mạch)
    if (this.zoneId === 'loi_minh_son_mach') {
      this.edgeLightningAlpha = Math.max(0, this.edgeLightningAlpha - dt * 1.9);
      this.edgeLightningTimer -= dt;
      if (this.edgeLightningTimer <= 0) {
        this.edgeLightningTimer = 5.5 + Math.random() * 4.5;
        this.edgeLightningAlpha = 0.16;
        this.edgeLightningSide = Math.random() < 0.5 ? 0 : 1;
      }
    } else {
      this.edgeLightningAlpha = 0;
    }

    if (this.playerRootTimer > 0) {
      this.playerRootTimer = Math.max(0, this.playerRootTimer - dt);
    }

    // 4. Smooth 8-Direction Free Movement (Ground, Aerial Ngự Kiếm, OR high-speed Nguyên Anh escape!)
    const envSlow = this.activeEnvHazard ? this.activeEnvHazard.slowMult : 1;
    const qiDevSlow = this.qiDeviationTimer > 0 ? 0.88 : 1;
    const baseSpeed =
      BASE_MOVE_SPEED *
      (p.domainTimer > 0 ? 1.18 : 1) *
      (1 + manEff.moveSpeedBonus) *
      envSlow *
      qiDevSlow;
    const speed = this.nascentSoulActive
      ? baseSpeed * 2.05
      : p.isFlying
        ? baseSpeed * FLYING_SPEED_MULT
        : baseSpeed;
    if (this.activeEncounter) {
      p.vx = 0;
      p.vy = 0;
      if (p.animTimer <= 0) p.animState = 'idle';
    } else if (this.playerRootTimer > 0 && !this.nascentSoulActive) {
      // Bound by U Minh Xích Sắt spectral iron chains (Thuấn Bộ breaks free!)
      p.vx = 0;
      p.vy = 0;
      if (p.animTimer <= 0) p.animState = 'idle';
    } else if (moveMag > 0.12) {
      if (this.gatheringNodeId) this.cancelGathering();
      const n = normalizeVector(moveInput.x, moveInput.y);
      const scale = Math.min(1, moveMag);
      p.vx = n.x * speed * scale;
      p.vy = n.y * speed * scale;
      if (p.isFlying) {
        this.moveFlyingWithWorldCollision(p, p.vx * dt, p.vy * dt, 13);
      } else {
        this.moveWithWorldCollision(p, p.vx * dt, p.vy * dt, 13);
      }
      p.facing = vectorToDirection4(p.vx, p.vy, p.facing);
      if (p.animTimer <= 0) {
        p.animState = p.isFlying ? 'idle' : 'run';
        p.aimAngle = Math.atan2(p.vy, p.vx);
      }

      if (!p.isFlying) {
        p.dustTick -= dt;
        if (p.dustTick <= 0) {
          p.dustTick = 0.13;
          this.vfx.addDust(p.x, p.y, this.getDustBiomeAt(p.x, p.y));
        }
      }

      // Awakened State (during 6s Pháp Tướng Thiên Địa): leaves richer, glowing movement afterimages!
      if (p.domainTimer > 0) {
        p.afterimageTick -= dt;
        if (p.afterimageTick <= 0) {
          p.afterimageTick = 0.075;
          const awakenedColor =
            this.sectId === 'thunder' ? '#c084fc' : this.sectId === 'blade' ? '#f97316' : '#5eead4';
          const leanRad = Math.max(-0.22, Math.min(0.22, (p.vx / Math.max(1, speed)) * 0.18));
          this.vfx.addPoseAfterimage(p.x, p.y - p.flyHeight, leanRad, 1.08, 0.95, awakenedColor, 0.28, true);
        }
      }
    } else {
      p.vx = 0;
      p.vy = 0;
      if (p.animTimer <= 0) p.animState = 'idle';
    }

    if (p.animTimer > 0) {
      p.animTimer -= dt;
      if (p.animTimer <= 0 && (p.animState === 'attack' || p.animState === 'skill')) {
        p.animState = !p.isFlying && moveMag > 0.12 ? 'run' : 'idle';
      }
    }

    updateSecondaryMotion(
      this.localMotion,
      p.x,
      p.y,
      p.vx,
      p.vy,
      p.animState,
      p.aimAngle,
      this.worldTime,
      dt
    );

    // Sync to NetworkManager (ready for Firebase Realtime DB)
    this.network.syncLocalPlayer({
      x: Math.round(p.x),
      y: Math.round(p.y),
      vx: Math.round(p.vx),
      vy: Math.round(p.vy),
      facing: p.facing,
      animState: p.animState,
      realmLevel: this.realmLevel,
      sectId: this.sectId,
      hp: Math.round(p.hp),
      maxHp: Math.round(p.maxHp),
      pvpMode: this.combatMode,
    });
  }

  private triggerQiDeviation(): void {
    const p = this.player;
    const cur = getRealmConfig(this.realmLevel);
    this.tuVi = computeQiDeviationTuViAfterFail(this.tuVi, cur.tuViRequired);
    this.qiDeviationTimer = QI_DEVIATION_DURATION;
    p.hp = Math.max(Math.round(p.maxHp * 0.25), Math.round(p.hp * 0.72));
    p.animState = 'idle';
    this.shakeTrauma = 0.8;
    this.vfx.addRing(p.x, p.y, 145, '#a855f7', 0.55, 0.22);
    this.vfx.burst(p.x, p.y, 28, ['#581c87', '#a855f7', '#ef4444'], 50, 185, 4, false);
    this.audio.playBossRoar();
    this.showBanner(
      'TẨU HỎA NHẬP MA · ĐỘT PHÁ THẤT BẠI!',
      'Tổn hao 15% Tu Vi · Mau bấm [Tọa Thiền] để điều tức giải trừ khói tím!',
      'crimson',
      4.0
    );
    this.persist();
    this.emitHud(true);
  }

  private completeBreakthrough(defeatedHeartDemon = false): void {
    const cur = getRealmConfig(this.realmLevel);
    const next = getNextRealmConfig(this.realmLevel);
    if (!next) {
      this.player.animState = 'idle';
      return;
    }
    this.tuVi = Math.max(0, this.tuVi - cur.tuViRequired);
    this.realmLevel = next.level;

    // Define Kim Đan Grade upon stepping into Kim Đan Kỳ (level 2)!
    let gradeAnnouncement = '';
    if (this.realmLevel === 2) {
      this.kimDanGrade = determineKimDanGrade(
        this.pendingBreakthroughPills,
        this.getTotalLuck(),
        defeatedHeartDemon
      );
      const gCfg = KIM_DAN_GRADES[this.kimDanGrade];
      gradeAnnouncement = ` · Ngưng tụ [${gCfg.name}]!`;
    }
    this.pendingBreakthroughPills = 0;

    const derived = this.getPlayerDerived();
    this.player.maxHp = derived.maxHp;
    this.player.maxMp = derived.maxMp;
    this.player.hp = derived.maxHp;
    this.player.mp = derived.maxMp;
    this.player.daoIntent = 100;
    this.player.animState = 'idle';

    this.advanceQuest('reach_realm', this.realmLevel, true);
    this.audio.playBreakthrough();
    // Colossal Golden Ascension Pillar + Expanding Qi Shockwave!
    this.ascensionPillarTimer = 1.65;
    this.ascensionPillarColor =
      this.realmLevel === 2 && this.kimDanGrade
        ? KIM_DAN_GRADES[this.kimDanGrade].auraColor
        : next.auraPrimary;
    this.tribulationFlashAlpha = 0.72;
    this.shakeTrauma = 0.9;
    this.vfx.addRing(this.player.x, this.player.y, 240, '#fde047', 0.72, 0.22);
    this.vfx.addRing(this.player.x, this.player.y, 175, this.ascensionPillarColor, 0.62, 0.18);
    this.vfx.burst(
      this.player.x,
      this.player.y,
      44,
      ['#fde047', this.ascensionPillarColor, next.auraSecondary, '#ffffff'],
      80,
      270,
      4.5,
      true
    );

    // Expanding Qi shockwave pushes nearby hostile enemies outward!
    for (const e of this.enemies) {
      if (!e.alive) continue;
      const dx = e.x - this.player.x;
      const dy = e.y - this.player.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= 240 + e.radius) {
        const dir = dist > 1 ? { x: dx / dist, y: dy / dist } : { x: 1, y: 0 };
        this.damageEnemy(e, Math.round(45 * derived.attackMult), true, true, dir, 360);
      }
    }

    this.showBanner(
      `ĐỘT PHÁ THÀNH CÔNG · ${next.name.toUpperCase()}!`,
      `${next.unlockSummary}${gradeAnnouncement}`,
      'gold',
      3.8
    );
    this.network.announceSystem(
      'system',
      `✦ Thiên Kiếp tiêu tan! Chúc mừng đạo hữu ${this.player.name} độ kiếp thành công, tấn thăng ${next.name}${gradeAnnouncement}!`
    );
    this.network.sendChat(
      'Lý Trường Sinh',
      'Nguyên Anh',
      `Chúc mừng ${this.player.name} độ kiếp thành công, uy áp ${next.name} thật kinh người!`
    );
    this.persist();
    this.emitHud(true);
  }

  private moveWithWorldCollision(
    entity: { x: number; y: number },
    dx: number,
    dy: number,
    radius: number
  ): void {
    if (this.inSecretRealm) {
      const minB = 96;
      const maxB = SECRET_REALM_SIZE - 96;
      entity.x = Math.max(minB, Math.min(maxB, entity.x + dx));
      entity.y = Math.max(minB, Math.min(maxB, entity.y + dy));
      return;
    }
    // Axis-separated movement so player slides smoothly along riverbanks & trees
    const nextX = entity.x + dx;
    if (!isPointBlockedByTerrain(nextX, entity.y, this.map)) {
      entity.x = nextX;
    }
    const nextY = entity.y + dy;
    if (!isPointBlockedByTerrain(entity.x, nextY, this.map)) {
      entity.y = nextY;
    }
    const resolved = resolvePropCollisions(entity.x, entity.y, radius, this.map.props);
    if (!isPointBlockedByTerrain(resolved.x, resolved.y, this.map)) {
      entity.x = resolved.x;
      entity.y = resolved.y;
    }
  }

  private moveFlyingWithWorldCollision(
    entity: { x: number; y: number },
    dx: number,
    dy: number,
    radius: number
  ): void {
    if (this.inSecretRealm) {
      const minB = 96;
      const maxB = SECRET_REALM_SIZE - 96;
      entity.x = Math.max(minB, Math.min(maxB, entity.x + dx));
      entity.y = Math.max(minB, Math.min(maxB, entity.y + dy));
      return;
    }
    // Glides freely over rivers, streams, lotus ponds, rocks & bushes; still respects cliffs & tall halls!
    const nextX = entity.x + dx;
    if (!isPointBlockedByFlightTerrain(nextX, entity.y, this.map)) {
      entity.x = nextX;
    }
    const nextY = entity.y + dy;
    if (!isPointBlockedByFlightTerrain(entity.x, nextY, this.map)) {
      entity.y = nextY;
    }
    const resolved = resolveFlyingPropCollisions(entity.x, entity.y, radius, this.map.props);
    if (!isPointBlockedByFlightTerrain(resolved.x, resolved.y, this.map)) {
      entity.x = resolved.x;
      entity.y = resolved.y;
    }
  }

  private updateResources(dt: number): void {
    for (const [id, rem] of this.resourceRespawns.entries()) {
      const next = rem - dt;
      if (next <= 0) this.resourceRespawns.delete(id);
      else this.resourceRespawns.set(id, next);
    }

    if (!this.gatheringNodeId) return;
    const node = this.map.resources.find((r) => r.id === this.gatheringNodeId);
    const p = this.player;
    if (
      !node ||
      (this.resourceRespawns.get(node.id) ?? 0) > 0 ||
      p.animState === 'dead' ||
      Math.hypot(node.x - p.x, node.y - p.y) > RESOURCE_GATHER_RANGE + 20
    ) {
      this.cancelGathering();
      return;
    }

    const manEff = this.getManualEffects();
    this.gatherTimer += dt * manEff.gatherSpeedMult;
    if (Math.random() < 0.35) {
      const col = node.kind === 'spirit_herb_node' ? '#34d399' : '#38bdf8';
      this.vfx.spawnParticle(
        node.x + (Math.random() - 0.5) * 14,
        node.y - 10,
        (p.x - node.x) * 2.2,
        (p.y - node.y) * 2.2 - 14,
        2.4,
        col,
        0.38,
        true,
        6,
        0
      );
    }

    if (this.gatherTimer >= RESOURCE_GATHER_DURATION) {
      const stones = Math.round(node.rewardStones * (1 + manEff.stoneDropBonus));
      const tuViGain = Math.round(node.rewardTuVi * getSpiritRootConfig(this.spiritRoot).qiAbsorptionMult);
      this.spiritStones += stones;
      this.tuVi += tuViGain;
      this.resourceRespawns.set(node.id, RESOURCE_RESPAWN_SECONDS);
      this.gatheringNodeId = null;
      this.gatherTimer = 0;
      const cols =
        node.kind === 'spirit_herb_node'
          ? ['#34d399', '#a7f3d0', '#fde047']
          : ['#38bdf8', '#fde047', '#ffffff'];
      this.vfx.addRing(node.x, node.y, 44, cols[0], 0.36, 0.14);
      this.vfx.burst(node.x, node.y - 10, 14, cols, 35, 125, 3, true);
      this.vfx.addText(
        p.x,
        p.y - 42,
        `+${stones} Linh Thạch · +${tuViGain} Tu Vi`,
        '#fde047',
        12
      );
      this.audio.playPickup(true);
      if (!this.activeEncounter && this.encounterCooldown <= 0 && Math.random() < 0.32) {
        this.triggerRandomEncounter();
      }
      this.persist();
      this.emitHud(true);
    }
  }

  private updateGroundHazards(dt: number): void {
    const p = this.player;
    const pSafe = getRegionAt(p.x, p.y, this.zoneId).isSafeZone;

    for (let i = this.groundHazards.length - 1; i >= 0; i--) {
      const h = this.groundHazards[i];
      h.life -= dt;
      if (h.life <= 0) {
        this.groundHazards.splice(i, 1);
        continue;
      }
      if (
        Math.random() < 0.16 &&
        isInViewport(h.x, h.y, this.cameraX, this.cameraY, this.viewW, this.viewH, VIEWPORT_CULL_MARGIN)
      ) {
        const ang = Math.random() * Math.PI * 2;
        const r = Math.random() * h.radius * 0.78;
        this.vfx.spawnParticle(
          h.x + Math.cos(ang) * r,
          h.y + Math.sin(ang) * r * 0.65,
          (Math.random() - 0.5) * 14,
          h.kind === 'fire_trail' ? -42 - Math.random() * 20 : -18 - Math.random() * 14,
          h.kind === 'fire_trail' ? 2.6 : 2.3,
          h.kind === 'fire_trail' ? '#fb923c' : '#4ade80',
          0.42,
          true,
          6,
          0
        );
      }
    }

    if (this.groundHazards.length === 0) return;
    this.hazardDamageTick -= dt;
    if (this.hazardDamageTick <= 0) {
      this.hazardDamageTick = 0.5;
      if (!pSafe && !p.isFlying && p.animState !== 'dead') {
        for (const h of this.groundHazards) {
          if (Math.hypot(p.x - h.x, p.y - h.y) <= h.radius + 8) {
            this.damageLocalPlayer(h.damagePerTick);
            break;
          }
        }
      }
    }
  }

  private updatePropAmbientParticles(dt: number): void {
    this.propParticleTick -= dt;
    if (this.propParticleTick > 0) return;
    this.propParticleTick = 0.19;

    const camX = this.cameraX;
    const camY = this.cameraY;
    for (let i = 0; i < this.map.props.length; i++) {
      const prop = this.map.props[i];
      if (!isInViewport(prop.x, prop.y, camX, camY, this.viewW, this.viewH, VIEWPORT_CULL_MARGIN)) {
        continue;
      }
      if (prop.kind === 'alchemy_cauldron') {
        this.vfx.spawnParticle(
          prop.x + (Math.random() - 0.5) * 16,
          prop.y - 30,
          (Math.random() - 0.5) * 10,
          -26 - Math.random() * 18,
          3.2,
          Math.random() > 0.35 ? '#2dd4bf' : '#fde047',
          0.72,
          true,
          5,
          0
        );
      } else if (prop.kind === 'forge_furnace' || prop.kind === 'fire_pillar') {
        const yOff = prop.kind === 'forge_furnace' ? 30 : 38;
        this.vfx.spawnParticle(
          prop.x + (Math.random() - 0.5) * 14,
          prop.y - yOff,
          (Math.random() - 0.5) * 18,
          -36 - Math.random() * 24,
          2.6,
          Math.random() > 0.4 ? '#fb923c' : '#fde047',
          0.56,
          true,
          5,
          0
        );
      } else if (prop.kind === 'sword_tomb_cluster' && Math.random() < 0.25) {
        this.vfx.spawnParticle(
          prop.x + (Math.random() - 0.5) * 26,
          prop.y - 16,
          0,
          -20 - Math.random() * 14,
          2.1,
          '#67e8f9',
          0.6,
          true,
          4,
          0
        );
      } else if (prop.kind === 'cave_abode' && Math.random() < 0.32) {
        this.vfx.spawnParticle(
          prop.x + (Math.random() - 0.5) * 22,
          prop.y - 22,
          (Math.random() - 0.5) * 12,
          -16 - Math.random() * 12,
          2.3,
          '#5eead4',
          0.65,
          true,
          4,
          0
        );
      } else if (prop.kind === 'ancient_censer') {
        // Rising golden-white spirit incense smoke from Lư Hương Cổ
        this.vfx.spawnParticle(
          prop.x + (Math.random() - 0.5) * 12,
          prop.y - 36,
          (Math.random() - 0.5) * 10,
          -24 - Math.random() * 16,
          3.4,
          Math.random() > 0.4 ? '#fef9c3' : '#fde047',
          0.88,
          true,
          5,
          0
        );
      } else if (prop.kind === 'golden_lotus_pond') {
        // Shimmering spirit-qi waterfall spray & floating golden lotus motes at Ao Sen Vàng
        this.vfx.spawnParticle(
          prop.x + (Math.random() - 0.5) * 62,
          prop.y - 18,
          (Math.random() - 0.5) * 10,
          -14 - Math.random() * 12,
          2.4,
          Math.random() > 0.45 ? '#fde047' : '#67e8f9',
          0.72,
          true,
          5,
          0
        );
        // Waterfall mist cascading southward into the cloud sea
        this.vfx.spawnParticle(
          prop.x + (Math.random() - 0.5) * 34,
          prop.y + 88 + Math.random() * 44,
          (Math.random() - 0.5) * 12,
          36 + Math.random() * 24,
          3.2,
          '#e0f2fe',
          0.68,
          true,
          5,
          0
        );
      } else if (prop.kind === 'descent_portal') {
        const ang = this.worldTime * 3.5 + Math.random() * Math.PI * 2;
        this.vfx.spawnParticle(
          prop.x + Math.cos(ang) * 26,
          prop.y - 46 + Math.sin(ang) * 26,
          -Math.sin(ang) * 24,
          Math.cos(ang) * 24,
          2.6,
          Math.random() > 0.45 ? '#38bdf8' : '#fef08a',
          0.65,
          true,
          6,
          0
        );
      }
    }
  }

  private updateActiveFormation(dt: number): void {
    const f = this.activeFormation;
    if (!f) return;
    f.duration -= dt;
    if (f.duration <= 0) {
      this.activeFormation = null;
      this.emitHud(true);
      return;
    }

    const p = this.player;
    const derived = getDerivedPlayerStats(this.realmLevel, this.upgrades, this.sectId);

    // Ambient Qi absorption / sword-lightning sparks inside the Bagua array
    f.particleTick -= dt;
    if (f.particleTick <= 0) {
      f.particleTick = 0.085;
      const ang = Math.random() * Math.PI * 2;
      const dist = f.radius * (0.45 + Math.random() * 0.55);
      const sx = f.x + Math.cos(ang) * dist;
      const sy = f.y + Math.sin(ang) * dist * 0.68;
      if (f.mode === 'tu_linh') {
        this.vfx.spawnParticle(
          sx,
          sy,
          (f.x - sx) * 1.9,
          (f.y - sy) * 1.9,
          2.6,
          Math.random() > 0.35 ? '#38bdf8' : '#fde047',
          0.52,
          true,
          8,
          10
        );
      } else {
        this.vfx.spawnParticle(
          sx,
          sy,
          (Math.random() - 0.5) * 16,
          -42 - Math.random() * 25,
          2.6,
          Math.random() > 0.4 ? '#facc15' : '#ef4444',
          0.42,
          true,
          8,
          0
        );
      }
    }

    if (f.mode === 'tu_linh') {
      // Standing inside Tụ Linh Trận doubles passive HP/MP regen + grants steady Tu Vi!
      const inArray = Math.hypot(p.x - f.x, p.y - f.y) <= f.radius;
      if (inArray && p.animState !== 'dead') {
        p.hp = Math.min(p.maxHp, p.hp + 16 * dt);
        p.mp = Math.min(p.maxMp, p.mp + derived.mpRegenPerSec * dt);
        if (p.animState !== 'meditate') {
          const curRealm = getRealmConfig(this.realmLevel);
          if (curRealm.tuViRequired > 0) {
            this.tuVi = Math.min(curRealm.tuViRequired, this.tuVi + derived.meditateTuViPerSec * 0.85 * dt);
          }
        }
      }
    } else {
      // Tru Tiên Trấn Yêu Trận: slows enemies inside & drops Sword Qi / Thunder Seals every 1.0s!
      f.tickTimer -= dt;
      for (const e of this.enemies) {
        if (!e.alive) continue;
        if (Math.hypot(e.x - f.x, e.y - f.y) <= f.radius + e.radius) {
          e.slowTimer = Math.max(e.slowTimer, 0.35);
        }
      }
      if (f.tickTimer <= 0) {
        f.tickTimer = 1.0;
        const targets = this.enemies.filter(
          (e) => e.alive && Math.hypot(e.x - f.x, e.y - f.y) <= f.radius + e.radius
        );
        if (targets.length > 0) {
          this.vfx.addRing(f.x, f.y, f.radius * 0.92, '#facc15', 0.32, 0.12);
          for (const e of targets) {
            if (this.sectId === 'thunder') {
              this.vfx.addLightning(e.x + (Math.random() - 0.5) * 16, e.y - 210, e.x, e.y, '#facc15', false, 0.3);
            } else {
              this.vfx.addSlash(e.x, e.y, -Math.PI * 0.5 + (Math.random() - 0.5) * 0.5, 52, '#ef4444', '#fde047');
              this.vfx.addRing(e.x, e.y, 44, '#facc15', 0.25, 0.1);
            }
            const crit = Math.random() < derived.critChance;
            this.damageEnemy(e, Math.round(28 * derived.attackMult * (crit ? 1.35 : 1)), crit, true);
          }
          this.audio.playSlash(1);
        }
      }
    }
  }

  private updateCompanionPet(dt: number): void {
    const pet = this.pet;
    const p = this.player;
    const cfg = getPetConfig(pet.kind);
    pet.bobPhase += dt * 1.6;
    pet.attackCooldown = Math.max(0, pet.attackCooldown - dt);

    // 1. Meditate / Tribulation protective orbit
    if (p.animState === 'meditate' || p.animState === 'tribulation') {
      pet.mode = 'meditate';
      pet.chargeTimer = 0;
      pet.orbitAngle += dt * (p.animState === 'tribulation' ? 3.2 : 1.75);
      const orbitR = p.animState === 'tribulation' ? 54 : 42;
      const tx = p.x + Math.cos(pet.orbitAngle) * orbitR;
      const ty = p.y + Math.sin(pet.orbitAngle) * orbitR * 0.65;
      pet.vx = (tx - pet.x) * 6;
      pet.vy = (ty - pet.y) * 6;
      pet.x += pet.vx * dt;
      pet.y += pet.vy * dt;
      pet.facingLeft = pet.vx < -4;
      return;
    }

    // 2. Smart Auto-Loot: fly out to gather nearby Spirit Stones & Tu Vi drops!
    let nearestDropIdx = -1;
    let nearestDropDist = PET_LOOT_SCAN_RANGE;
    for (let i = 0; i < this.drops.length; i++) {
      const d = this.drops[i];
      const distFromPlayer = Math.hypot(d.x - p.x, d.y - p.y);
      if (distFromPlayer > PET_LOOT_SCAN_RANGE + 50) continue;
      const distFromPet = Math.hypot(d.x - pet.x, d.y - pet.y);
      if (distFromPet < nearestDropDist) {
        nearestDropDist = distFromPet;
        nearestDropIdx = i;
      }
    }

    if (nearestDropIdx >= 0) {
      pet.mode = 'loot';
      pet.chargeTimer = 0;
      const d = this.drops[nearestDropIdx];
      const dx = d.x - pet.x;
      const dy = d.y - pet.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= 20) {
        this.collectDrop(nearestDropIdx, true);
      } else {
        const spd = 285;
        pet.vx = (dx / dist) * spd;
        pet.vy = (dy / dist) * spd;
        pet.x += pet.vx * dt;
        pet.y += pet.vy * dt;
        pet.facingLeft = pet.vx < -4;
      }
      return;
    }

    // 3. Smart Combat Assist: charge & launch Spirit Water/Fire Orb every 2.5s!
    const pSafe = getRegionAt(p.x, p.y, this.zoneId).isSafeZone;
    const combatTarget = !pSafe ? this.findNearestHostileEnemy(PET_COMBAT_RANGE) : null;

    if (combatTarget) {
      pet.mode = 'combat';
      pet.targetEnemyId = combatTarget.id;
      if (pet.chargeTimer > 0) {
        pet.chargeTimer -= dt;
        pet.facingLeft = combatTarget.x < pet.x;
        if (pet.chargeTimer <= 0) {
          const derived = getDerivedPlayerStats(this.realmLevel, this.upgrades, this.sectId);
          const ang = Math.atan2(combatTarget.y - pet.y, combatTarget.x - pet.x);
          this.projectiles.push({
            id: this.nextId++,
            fromPlayer: true,
            fromRemote: false,
            kind: 'pet_orb',
            x: pet.x + Math.cos(ang) * 10,
            y: pet.y + Math.sin(ang) * 10,
            vx: Math.cos(ang) * 390,
            vy: Math.sin(ang) * 390,
            speed: 410,
            damage: Math.round(22 * derived.attackMult),
            radius: 10,
            color: cfg.orbColor,
            life: 1.0,
            targetEnemyId: combatTarget.id,
            homing: true,
          });
          this.vfx.burst(pet.x, pet.y - 6, 6, [cfg.orbColor, '#ffffff'], 25, 85, 2.2, true);
          pet.attackCooldown = PET_ATTACK_INTERVAL;
        }
      } else if (pet.attackCooldown <= 0) {
        pet.chargeTimer = PET_CHARGE_DURATION;
      }
    } else {
      pet.mode = 'follow';
      pet.chargeTimer = 0;
      pet.targetEnemyId = null;
    }

    // Smooth hover follow behind/beside owner (keeps pace during Ngự Kiếm Phi Hành!)
    const sideAngle = p.aimAngle + Math.PI * 0.72;
    const followDist = p.isFlying ? 42 : 34;
    const desiredX = p.x + Math.cos(sideAngle) * followDist;
    const desiredY = p.y - p.flyHeight * 0.85 + Math.sin(sideAngle) * followDist * 0.72;
    const fdx = desiredX - pet.x;
    const fdy = desiredY - pet.y;
    const followRate = p.isFlying ? 9.5 : 6.2;
    pet.vx = fdx * followRate;
    pet.vy = fdy * followRate;
    pet.x += pet.vx * dt;
    pet.y += pet.vy * dt;
    if (Math.abs(pet.vx) > 6) {
      pet.facingLeft = pet.vx < 0;
    }
  }

  private collectDrop(index: number, byPet = false): void {
    const d = this.drops[index];
    if (!d) return;
    const tx = byPet ? this.pet.x : this.player.x;
    const ty = byPet ? this.pet.y : this.player.y;
    if (d.kind === 'tuvi') {
      this.tuVi += d.value;
      this.vfx.addText(tx, ty - 28, `+${d.value} Tu Vi`, '#5eead4', 11);
      this.audio.playPickup(false);
    } else {
      this.spiritStones += d.value;
      this.vfx.addText(tx, ty - 34, `+${d.value} Linh Thạch`, '#fde047', 11);
      this.audio.playPickup(true);
    }
    if (byPet) {
      this.vfx.burst(d.x, d.y, 5, ['#fde047', '#5eead4'], 20, 70, 2, true);
    }
    this.drops.splice(index, 1);
    this.persist();
  }

  private updateCamera(dt: number): void {
    const worldW = this.inSecretRealm ? SECRET_REALM_SIZE : this.map.width;
    const worldH = this.inSecretRealm ? SECRET_REALM_SIZE : this.map.height;
    const targetX = Math.max(0, Math.min(Math.max(0, worldW - this.viewW), this.player.x - this.viewW * 0.5));
    const targetY = Math.max(0, Math.min(Math.max(0, worldH - this.viewH), this.player.y - this.viewH * 0.5));
    const lerp = Math.min(1, dt * 7.5);
    this.cameraX += (targetX - this.cameraX) * lerp;
    this.cameraY += (targetY - this.cameraY) * lerp;
  }

  private updateEnemies(dt: number): void {
    const p = this.player;
    const pRegion = getRegionAt(p.x, p.y, this.zoneId);
    const playerProtected =
      (!this.inSecretRealm && pRegion.isSafeZone) ||
      p.animState === 'dead' ||
      this.nascentSoulActive ||
      this.activeEncounter !== null;
    const remotes = this.inSecretRealm ? [] : this.network.getRemotePlayers();
    const zoneMobRealm = getZoneMonsterRealmLevel(this.zoneId);

    for (const e of this.enemies) {
      if (!e.alive) {
        if (e.noRespawn) continue;
        e.respawnTimer -= dt;
        if (e.respawnTimer <= 0) {
          e.alive = true;
          e.hp = e.maxHp;
          e.x = e.homeX;
          e.y = e.homeY;
          e.stunTimer = 0;
          e.rootTimer = 0;
          e.slowTimer = 0;
          e.talismanSealTimer = 0;
          e.windupTimer = 0;
          e.lungeTimer = 0;
          e.lungeHitApplied = false;
          e.combatPhase = 'idle';
          e.bossSkillCycle = 0;
          e.bossEnragedTriggered = false;
          e.bossRoarTimer = 0;
          e.damagedRevealTimer = 0;
          e.kbVx = 0;
          e.kbVy = 0;
          e.hitShakeTimer = 0;
          if (e.isBoss) {
            this.bossDamageByPlayer = 0;
            this.showBanner(
              'BOSS THẾ GIỚI XUẤT HIỆN!',
              `${this.zoneConfig.bossName} đã hồi sinh tại ${this.zoneConfig.name}!`,
              'crimson',
              3.5
            );
            this.network.announceSystem(
              'boss',
              `${this.zoneConfig.bossName} đã hồi sinh! Chư vị đạo hữu mau hợp lực tiêu diệt!`
            );
          }
        }
        continue;
      }

      e.hitFlashTimer = Math.max(0, e.hitFlashTimer - dt);
      e.hitShakeTimer = Math.max(0, e.hitShakeTimer - dt);
      e.attackCooldown = Math.max(0, e.attackCooldown - dt);
      e.damagedRevealTimer = Math.max(0, e.damagedRevealTimer - dt);
      e.bossRoarTimer = Math.max(0, e.bossRoarTimer - dt);
      e.rootTimer = Math.max(0, e.rootTimer - dt);
      e.slowTimer = Math.max(0, e.slowTimer - dt);
      e.talismanSealTimer = Math.max(0, e.talismanSealTimer - dt);

      // Uy Áp Cảnh Giới (Hóa Thần+): normal monsters ≥2 realms weaker within 215px are slowed 35% & tremble!
      const distToPlayer = Math.hypot(p.x - e.x, p.y - e.y);
      e.isFearSuppressed = shouldSuppressEnemy(
        this.realmLevel,
        this.hasAscended,
        zoneMobRealm,
        e.isBoss,
        Boolean(e.isElite),
        distToPlayer
      );

      if (this.activeEncounter) {
        continue;
      }

      // Apply smooth knockback decay on normal monsters (Bosses resist knockback!)
      if (!e.isBoss && (Math.abs(e.kbVx) > 2 || Math.abs(e.kbVy) > 2)) {
        this.moveWithWorldCollision(e, e.kbVx * dt, e.kbVy * dt, e.radius * 0.8);
        const damp = Math.exp(-13 * dt);
        e.kbVx *= damp;
        e.kbVy *= damp;
        if (Math.hypot(e.kbVx, e.kbVy) < 8) {
          e.kbVx = 0;
          e.kbVy = 0;
        }
      }

      if (e.stunTimer > 0) {
        e.stunTimer -= dt;
        e.combatPhase = 'idle';
        e.windupTimer = 0;
        e.lungeTimer = 0;
        continue;
      }

      // Immobilized by Định Thân Phù (normal monsters frozen completely for 2s!)
      if (e.rootTimer > 0) {
        e.combatPhase = 'idle';
        e.windupTimer = 0;
        e.lungeTimer = 0;
        continue;
      }

      const effSpeed =
        e.speed *
        (e.slowTimer > 0 ? (e.isBoss ? 0.7 : 0.52) : 1) *
        (e.isFearSuppressed ? 0.65 : 1);

      // Active melee pounce/lunge phase
      if (e.combatPhase === 'lunge' && e.lungeTimer > 0) {
        e.lungeTimer -= dt;
        const lungeSpeed =
          e.kind === 'ghost_swordsman'
            ? 325
            : e.kind === 'wolf_fiend' ||
                e.kind === 'ice_wolf' ||
                e.kind === 'fire_lion' ||
                e.kind === 'venom_spider' ||
                e.kind === 'thunder_ape'
              ? 305
              : 255;
        this.moveWithWorldCollision(
          e,
          Math.cos(e.attackAngle) * lungeSpeed * dt,
          Math.sin(e.attackAngle) * lungeSpeed * dt,
          e.radius * 0.78
        );

        if (!e.lungeHitApplied) {
          const hitRadius = e.kind === 'thunder_ape' ? e.radius + 46 : e.radius + 26;
          // Check local player hit
          if (!playerProtected) {
            const dp = Math.hypot(p.x - e.x, p.y - e.y);
            if (dp <= hitRadius) {
              this.damageLocalPlayer(e.damage, Boolean(e.isHeartDemon));
              e.lungeHitApplied = true;
            }
          }
          // Check nearby remote cultivator hit
          if (!e.lungeHitApplied) {
            for (const r of remotes) {
              if (r.respawnTimer > 0 || getRegionAt(r.x, r.y, this.zoneId).isSafeZone) continue;
              if (Math.hypot(r.x - e.x, r.y - e.y) <= hitRadius - 2) {
                this.network.applyPvpDamage(r.id, e.damage * 0.45);
                e.lungeHitApplied = true;
                break;
              }
            }
          }
        }

        if (e.lungeTimer <= 0) {
          // Lôi Viên slams ground creating an electric shockwave ring at lunge finish!
          if (e.kind === 'thunder_ape') {
            this.vfx.addRing(e.x, e.y, 72, '#a855f7', 0.34, 0.16);
            this.vfx.burst(e.x, e.y, 10, ['#38bdf8', '#c084fc', '#fde047'], 40, 130, 2.8, true);
          }
          e.combatPhase = 'idle';
          e.lungeHitApplied = false;
        }
        continue;
      }

      // Active melee windup (crouch/growl) OR ranged energy charge
      if (e.windupTimer > 0) {
        e.windupTimer -= dt;
        if (e.windupTimer <= 0) {
          this.executeMobAttack(e);
        }
        continue;
      }

      // Pick nearest valid combatant (player if outside safe zone, or nearby remote bot)
      let targetX = p.x;
      let targetY = p.y;
      let targetDist = playerProtected && !e.isHeartDemon ? 9999 : distToPlayer;

      for (const r of remotes) {
        if (r.respawnTimer > 0) continue;
        if (getRegionAt(r.x, r.y, this.zoneId).isSafeZone) continue;
        const d = Math.hypot(r.x - e.x, r.y - e.y);
        if (d < targetDist) {
          targetDist = d;
          targetX = r.x;
          targetY = r.y;
        }
      }

      const distFromHome = Math.hypot(e.x - e.homeX, e.y - e.homeY);
      if (targetDist < e.aggroRange && distFromHome < (e.isBoss ? 320 : 360)) {
        const dx = targetX - e.x;
        const dy = targetY - e.y;
        e.facing = vectorToDirection4(dx, dy, e.facing);

        // --- WORLD BOSS AI (3 RHYTHMIC TELEGRAPHED SKILLS) ---
        if (e.isBoss) {
          // One-time <50% HP immediate Enrage Nova Roar!
          if (e.hp <= e.maxHp * 0.5 && !e.bossEnragedTriggered) {
            e.bossEnragedTriggered = true;
            e.attackCooldown = 2.9;
            e.combatPhase = 'idle';
            e.bossRoarTimer = 1.25;
            this.spawnBossSkillTelegraphs(e, 'enrage_nova', targetX, targetY, remotes);
            continue;
          }

          if (targetDist > 118) {
            const n = normalizeVector(dx, dy);
            this.moveWithWorldCollision(e, n.x * effSpeed * dt, n.y * effSpeed * dt, e.radius * 0.8);
            e.combatPhase = 'move';
          } else {
            e.combatPhase = 'idle';
          }

          if (e.attackCooldown <= 0 && targetDist <= e.aggroRange * 0.96) {
            const enraged = e.hp <= e.maxHp * 0.5;
            const cycleOrder: BossSkillKind[] = enraged
              ? ['multi_circle', 'breath_sweep', 'enrage_nova']
              : ['multi_circle', 'breath_sweep'];
            const skill = cycleOrder[e.bossSkillCycle % cycleOrder.length];
            e.bossSkillCycle += 1;
            e.attackCooldown = enraged ? 2.55 : 2.95;
            this.spawnBossSkillTelegraphs(e, skill, targetX, targetY, remotes);
          }
          continue;
        }

        // --- RANGED MONSTER AI (KITING + CHARGE + STRAIGHT PROJECTILE) ---
        if (e.archetype === 'ranged') {
          const tooClose = Math.max(96, e.preferredRange * 0.58);
          const tooFar = e.attackRange * 0.92;
          if (targetDist < tooClose) {
            // Backpedal away to keep safe casting distance
            const n = normalizeVector(-dx, -dy);
            this.moveWithWorldCollision(e, n.x * effSpeed * 0.92 * dt, n.y * effSpeed * 0.92 * dt, e.radius * 0.8);
            e.combatPhase = 'move';
          } else if (targetDist > tooFar) {
            const n = normalizeVector(dx, dy);
            this.moveWithWorldCollision(e, n.x * effSpeed * dt, n.y * effSpeed * dt, e.radius * 0.8);
            e.combatPhase = 'move';
          } else if (e.attackCooldown <= 0) {
            e.combatPhase = 'charge';
            e.windupTimer = e.windupDuration;
            e.attackAngle = Math.atan2(dy, dx);
            e.attackCooldown = 2.25;
          } else {
            // Light strafe while waiting for cast cooldown
            const perpX = -dy / Math.max(1, targetDist);
            const perpY = dx / Math.max(1, targetDist);
            const strafeSign = Math.round(e.homeX) % 2 === 0 ? 1 : -1;
            this.moveWithWorldCollision(
              e,
              perpX * strafeSign * effSpeed * 0.35 * dt,
              perpY * strafeSign * effSpeed * 0.35 * dt,
              e.radius * 0.8
            );
            e.combatPhase = 'move';
          }
          continue;
        }

        // --- MELEE MONSTER AI (CHASE + CROUCH WINDUP + LUNGE CLAW) ---
        if (targetDist > e.attackRange * 0.92) {
          const n = normalizeVector(dx, dy);
          this.moveWithWorldCollision(e, n.x * effSpeed * dt, n.y * effSpeed * dt, e.radius * 0.8);
          e.combatPhase = 'move';
        } else if (e.attackCooldown <= 0) {
          e.combatPhase = 'windup';
          e.windupTimer = e.windupDuration;
          e.attackAngle = Math.atan2(dy, dx);
          e.attackCooldown = 1.65;
        } else {
          e.combatPhase = 'idle';
        }
      } else {
        // Peaceful patrol around home territory
        e.patrolWait -= dt;
        const distPt = Math.hypot(e.patrolTargetX - e.x, e.patrolTargetY - e.y);
        if (distPt < 16 || e.patrolWait <= 0) {
          e.patrolWait = 2.4 + Math.random() * 2.4;
          const ang = Math.random() * Math.PI * 2;
          const rad = Math.random() * e.patrolRadius;
          e.patrolTargetX = e.homeX + Math.cos(ang) * rad;
          e.patrolTargetY = e.homeY + Math.sin(ang) * rad;
          e.combatPhase = 'idle';
        } else {
          const n = normalizeVector(e.patrolTargetX - e.x, e.patrolTargetY - e.y);
          e.facing = vectorToDirection4(n.x, n.y, e.facing);
          this.moveWithWorldCollision(e, n.x * effSpeed * 0.48 * dt, n.y * effSpeed * 0.48 * dt, e.radius * 0.8);
          e.combatPhase = 'move';
        }
      }
    }
  }

  private executeMobAttack(e: WorldEnemy): void {
    if (e.archetype === 'melee') {
      // Transition from crouch windup into forward pounce/lunge with claw/sword slash VFX!
      e.combatPhase = 'lunge';
      e.lungeTimer = e.kind === 'ghost_swordsman' ? 0.2 : 0.22;
      e.lungeHitApplied = false;
      const slashColor =
        e.kind === 'ice_wolf' || e.kind === 'ice_golem'
          ? '#7dd3fc'
          : e.kind === 'fire_lion'
            ? '#f97316'
            : e.kind === 'venom_spider'
              ? '#4ade80'
              : e.kind === 'thunder_ape'
                ? '#c084fc'
                : e.kind === 'ghost_swordsman'
                  ? '#5eead4'
                  : e.kind === 'heavenly_soldier'
                    ? '#facc15'
                    : e.kind === 'immortal_war_crane'
                      ? '#fde047'
                      : '#fb923c';
      this.vfx.addSlash(
        e.x + Math.cos(e.attackAngle) * 16,
        e.y + Math.sin(e.attackAngle) * 16,
        e.attackAngle,
        e.radius + 28,
        slashColor,
        '#ffffff',
        Math.round(e.homeX) % 2 === 0 ? 'left' : 'right'
      );
      return;
    }

    if (e.archetype === 'ranged') {
      e.combatPhase = 'idle';
      const ang = e.attackAngle;

      if (e.kind === 'thunder_golem') {
        // Lôi Pháp Khôi Lỗi: fires high-speed straight lightning bolt!
        const projSpeed = 385;
        this.projectiles.push({
          id: this.nextId++,
          fromPlayer: false,
          fromRemote: false,
          kind: 'thunder_beam',
          x: e.x + Math.cos(ang) * 14,
          y: e.y - 8 + Math.sin(ang) * 8,
          vx: Math.cos(ang) * projSpeed,
          vy: Math.sin(ang) * projSpeed,
          speed: projSpeed,
          damage: e.damage,
          radius: 10,
          color: '#38bdf8',
          life: 1.4,
          targetEnemyId: null,
          homing: false,
        });
        this.vfx.burst(e.x + Math.cos(ang) * 14, e.y - 8, 8, ['#38bdf8', '#c084fc', '#ffffff'], 35, 110, 2.6, true);
        return;
      }

      if (e.kind === 'ghost_mage') {
        // U Hồn Pháp Sư: fires a 3-orb chain of gently curving Quỷ Hỏa ghost fire orbs!
        const curves = [-0.62, 0, 0.62];
        const offsets = [-0.22, 0, 0.22];
        for (let k = 0; k < 3; k++) {
          const a = ang + offsets[k];
          const spd = 218 + (k === 1 ? 16 : 0);
          this.projectiles.push({
            id: this.nextId++,
            fromPlayer: false,
            fromRemote: false,
            kind: 'ghost_fire',
            x: e.x + Math.cos(a) * 14,
            y: e.y - 12 + Math.sin(a) * 8,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            speed: spd,
            damage: Math.round(e.damage * 0.72),
            radius: 9,
            color: '#2dd4bf',
            life: 2.0,
            targetEnemyId: null,
            homing: false,
            curveRate: curves[k],
          });
        }
        this.vfx.burst(e.x + Math.cos(ang) * 12, e.y - 12, 8, ['#2dd4bf', '#38bdf8', '#ecfeff'], 30, 95, 2.5, true);
        return;
      }

      if (e.kind === 'array_envoy') {
        // Thiên Sứ Cổ Trận: fires a focused golden array light beam!
        const projSpeed = 365;
        this.projectiles.push({
          id: this.nextId++,
          fromPlayer: false,
          fromRemote: false,
          kind: 'golden_beam',
          x: e.x + Math.cos(ang) * 14,
          y: e.y - 12 + Math.sin(ang) * 8,
          vx: Math.cos(ang) * projSpeed,
          vy: Math.sin(ang) * projSpeed,
          speed: projSpeed,
          damage: e.damage,
          radius: 10,
          color: '#facc15',
          life: 1.5,
          targetEnemyId: null,
          homing: false,
        });
        this.vfx.burst(e.x + Math.cos(ang) * 14, e.y - 12, 8, ['#facc15', '#fef08a', '#ffffff'], 35, 110, 2.6, true);
        return;
      }

      if (e.kind === 'starlight_spirit') {
        // Tinh Linh Tinh Hà: fires twin twinkling cosmic starlight bolts!
        for (const off of [-0.14, 0.14]) {
          const a = ang + off;
          const spd = 290;
          this.projectiles.push({
            id: this.nextId++,
            fromPlayer: false,
            fromRemote: false,
            kind: 'starlight_bolt',
            x: e.x + Math.cos(a) * 14,
            y: e.y - 12 + Math.sin(a) * 8,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd,
            speed: spd,
            damage: Math.round(e.damage * 0.76),
            radius: 10,
            color: '#c084fc',
            life: 1.8,
            targetEnemyId: null,
            homing: false,
          });
        }
        this.vfx.burst(e.x + Math.cos(ang) * 14, e.y - 12, 8, ['#c084fc', '#38bdf8', '#fef08a'], 35, 110, 2.6, true);
        return;
      }

      const isIce = e.kind === 'snow_sprite';
      const isBamboo = e.kind === 'bamboo_mage';
      const isLava = e.kind === 'lava_mage';
      const isPoison = e.kind === 'carnivore_flower';
      const projKind = isIce
        ? 'ice_shard'
        : isBamboo
          ? 'bamboo_orb'
          : isLava
            ? 'fireball'
            : isPoison
              ? 'poison_spit'
              : 'enemy_orb';
      const projSpeed = isIce ? 250 : isLava ? 245 : isPoison ? 232 : isBamboo ? 220 : 210;
      const projColor = isIce
        ? '#67e8f9'
        : isLava
          ? '#fb923c'
          : isPoison
            ? '#4ade80'
            : isBamboo
              ? '#34d399'
              : '#e879f9';

      this.projectiles.push({
        id: this.nextId++,
        fromPlayer: false,
        fromRemote: false,
        kind: projKind,
        x: e.x + Math.cos(ang) * 12,
        y: e.y - 8 + Math.sin(ang) * 8,
        vx: Math.cos(ang) * projSpeed,
        vy: Math.sin(ang) * projSpeed,
        speed: projSpeed,
        damage: e.damage,
        radius: isLava ? 11 : isIce ? 9 : 10,
        color: projColor,
        life: 1.9,
        targetEnemyId: null,
        homing: false,
      });
      this.vfx.burst(
        e.x + Math.cos(ang) * 12,
        e.y - 8,
        6,
        [projColor, '#ffffff'],
        28,
        85,
        2.5,
        true
      );
    }
  }

  private spawnBossSkillTelegraphs(
    boss: WorldEnemy,
    skill: BossSkillKind,
    targetX: number,
    targetY: number,
    remotes: RemotePlayerState[]
  ): void {
    const bossKind: BossEnemyKind =
      boss.kind === 'ice_phoenix_boss'
        ? 'ice_phoenix_boss'
        : boss.kind === 'fire_qilin_boss'
          ? 'fire_qilin_boss'
          : boss.kind === 'poison_serpent_boss'
            ? 'poison_serpent_boss'
            : boss.kind === 'thunder_emperor_boss'
              ? 'thunder_emperor_boss'
              : boss.kind === 'ghost_king_boss'
                ? 'ghost_king_boss'
                : boss.kind === 'golden_dragon_boss'
                  ? 'golden_dragon_boss'
                  : boss.kind === 'immortal_sovereign_boss'
                    ? 'immortal_sovereign_boss'
                    : 'world_boss';
    const isFrost = bossKind === 'ice_phoenix_boss';
    const isFire = bossKind === 'fire_qilin_boss';
    const isPoison = bossKind === 'poison_serpent_boss';
    const isThunder = bossKind === 'thunder_emperor_boss';
    const isGhost = bossKind === 'ghost_king_boss';
    const isGoldenDragon = bossKind === 'golden_dragon_boss';
    const isImmortalSovereign = bossKind === 'immortal_sovereign_boss';
    const p = this.player;
    const pSafe = getRegionAt(p.x, p.y, this.zoneId).isSafeZone;

    if (skill === 'multi_circle') {
      const candidates: Array<{ x: number; y: number }> = [];
      if (!pSafe && p.animState !== 'dead' && Math.hypot(p.x - boss.x, p.y - boss.y) < boss.aggroRange + 110) {
        candidates.push({ x: p.x, y: p.y });
      }
      for (const r of remotes) {
        if (r.respawnTimer > 0) continue;
        if (Math.hypot(r.x - boss.x, r.y - boss.y) < boss.aggroRange + 80) {
          candidates.push({ x: r.x, y: r.y });
        }
        if (candidates.length >= 3) break;
      }
      const desiredCount =
        isThunder || isGoldenDragon || isImmortalSovereign
          ? boss.hp <= boss.maxHp * 0.5
            ? 6
            : 5
          : isGhost
            ? 4
            : boss.hp <= boss.maxHp * 0.5
              ? 5
              : 4;
      while (candidates.length < desiredCount) {
        const ang = (candidates.length / desiredCount) * Math.PI * 2 + this.worldTime * 0.7;
        const rad = isGhost
          ? 95 + (candidates.length % 2) * 45
          : isGoldenDragon || isImmortalSovereign
            ? 92 + (candidates.length % 2) * 62
            : 76 + (candidates.length % 2) * 58;
        candidates.push({
          x: Math.max(80, Math.min(this.map.width - 80, targetX + Math.cos(ang) * rad)),
          y: Math.max(80, Math.min(this.map.height - 80, targetY + Math.sin(ang) * rad)),
        });
      }

      for (const pt of candidates.slice(0, desiredCount)) {
        this.bossTelegraphs.push({
          id: this.nextId++,
          bossId: boss.id,
          bossKind,
          skillKind: 'multi_circle',
          shape: 'circle',
          x: pt.x,
          y: pt.y,
          radius: isGoldenDragon || isImmortalSovereign ? 70 : isGhost ? 66 : isFire || isPoison || isThunder ? 64 : 58,
          angle: 0,
          length: 0,
          width: 0,
          timer: isGhost ? 1.15 : 1.08,
          maxTimer: isGhost ? 1.15 : 1.08,
          damage: boss.damage,
        });
      }
      const callout = isFrost
        ? 'BĂNG PHƯỢNG · MƯA BĂNG TRỤ!'
        : isFire
          ? 'HỎA KỲ LÂN · MƯA THIÊN THẠCH LỬA!'
          : isPoison
            ? 'CỬU U ĐỘC XÀ · ĐẦM ĐỘC BÙNG PHÁT!'
            : isThunder
              ? 'LÔI ĐẾ THÚ · CỬU THIÊN TỬ LÔI GIÁNG!'
              : isGhost
                ? 'U MINH QUỶ VƯƠNG · U MINH XÍCH SẮT!'
                : isGoldenDragon
                  ? 'THÁI CỔ KIM LONG · CỬU THIÊN KIM LÔI!'
                  : isImmortalSovereign
                    ? 'TIÊN TÔN PHÂN THÂN · TINH TÚ LẠC VẪN!'
                    : 'HUYẾT MA LONG · HUYẾT LÔI GIÁNG!';
      this.vfx.addText(
        boss.x,
        boss.y - 68,
        callout,
        isGoldenDragon ? '#fef08a' : isImmortalSovereign ? '#e9d5ff' : isThunder ? '#e9d5ff' : isGhost ? '#5eead4' : '#fda4af',
        12
      );
      return;
    }

    if (skill === 'breath_sweep') {
      // Zone 5 Boss Skill 2: Intersecting Cross (X or +) twin Lôi Quang beams cutting across arena!
      if (isThunder) {
        const baseAngle = boss.bossSkillCycle % 2 === 0 ? Math.PI * 0.25 : 0; // X or + cross!
        const halfLen = 215;
        for (let k = 0; k < 2; k++) {
          const ang = baseAngle + k * (Math.PI * 0.5);
          this.bossTelegraphs.push({
            id: this.nextId++,
            bossId: boss.id,
            bossKind,
            skillKind: 'breath_sweep',
            shape: 'line',
            x: boss.x - Math.cos(ang) * halfLen,
            y: boss.y - Math.sin(ang) * halfLen,
            radius: 0,
            angle: ang,
            length: halfLen * 2,
            width: 68,
            timer: 1.18,
            maxTimer: 1.18,
            damage: Math.round(boss.damage * 1.18),
          });
        }
        this.vfx.addText(boss.x, boss.y - 68, 'LÔI ĐẾ THÚ · THẬP TỰ LÔI QUANG!', '#e9d5ff', 12);
        return;
      }

      // Skill 2 for other bosses (Zone 7 Golden Dragon straight-line Long Tức | Immortal Sovereign Rainbow Sword Wave Cone!)
      const aim = Math.atan2(targetY - boss.y, targetX - boss.x);
      const useLine =
        isFire || isGoldenDragon
          ? true
          : isPoison || isGhost || isImmortalSovereign
            ? false
            : boss.bossSkillCycle % 2 === 0;
      this.bossTelegraphs.push({
        id: this.nextId++,
        bossId: boss.id,
        bossKind,
        skillKind: 'breath_sweep',
        shape: useLine ? 'line' : 'cone',
        x: boss.x,
        y: boss.y,
        radius: 0,
        angle: aim,
        length: isGoldenDragon ? 355 : isImmortalSovereign ? 310 : isFire ? 310 : isGhost ? 285 : isPoison ? 275 : useLine ? 285 : 255,
        width: isGoldenDragon ? 86 : isImmortalSovereign ? 0.72 : isFire ? 82 : isGhost ? 0.78 : isPoison ? 0.62 : useLine ? 76 : 0.48,
        timer: 1.12,
        maxTimer: 1.12,
        damage: Math.round(boss.damage * 1.2),
      });
      const callout = isFrost
        ? 'HÀN BĂNG THỔ TỨC!'
        : isFire
          ? 'KỲ LÂN HỎA XUNG PHONG!'
          : isPoison
            ? 'CỬU U ĐỘC VỤ PHUN TRÀO!'
            : isGhost
              ? 'U MINH QUỶ VƯƠNG · HẮC ÁM TRẢM KÍCH!'
              : isGoldenDragon
                ? 'THÁI CỔ KIM LONG · LONG TỨC VÀNG KIM!'
                : isImmortalSovereign
                  ? 'TIÊN TÔN PHÂN THÂN · CẦU VỒNG KIẾM KHÍ TRẢM!'
                  : 'HUYẾT DIỄM QUÉT NGANG!';
      this.vfx.addText(
        boss.x,
        boss.y - 68,
        callout,
        isGoldenDragon ? '#fef08a' : isImmortalSovereign ? '#f0abfc' : isGhost ? '#5eead4' : '#fda4af',
        12
      );
      return;
    }

    // Skill 3 (<50% HP): Enrage signature!
    boss.bossRoarTimer = 1.2;
    this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.35);
    this.audio.playDomainExpansion();

    // Zone 6 Boss Enrage: Short teleport to arena center + 8 sequential spiral detonating red circles!
    if (isGhost) {
      this.vfx.burst(boss.x, boss.y, 18, ['#2dd4bf', '#10b981', '#0f172a'], 50, 160, 3.5, true);
      boss.x = this.zoneConfig.bossAltarCenter.x;
      boss.y = this.zoneConfig.bossAltarCenter.y;
      this.vfx.addRing(boss.x, boss.y, 120, '#2dd4bf', 0.45, 0.18);
      this.vfx.addText(boss.x, boss.y - 74, 'CUỒNG NỘ · U MINH XOẮN ỐC BẠO TẠC!', '#5eead4', 13);
      for (let k = 0; k < 8; k++) {
        const ang = k * 0.88 + this.worldTime * 0.5;
        const rad = 72 + k * 24;
        const delay = 0.82 + k * 0.14;
        this.bossTelegraphs.push({
          id: this.nextId++,
          bossId: boss.id,
          bossKind,
          skillKind: 'enrage_nova',
          shape: 'circle',
          x: Math.max(80, Math.min(this.map.width - 80, boss.x + Math.cos(ang) * rad)),
          y: Math.max(80, Math.min(this.map.height - 80, boss.y + Math.sin(ang) * rad)),
          radius: 56,
          angle: 0,
          length: 0,
          width: 0,
          timer: delay,
          maxTimer: delay,
          damage: Math.round(boss.damage * 1.25),
        });
      }
      return;
    }

    const ringCol = isFrost
      ? '#7dd3fc'
      : isFire
        ? '#f97316'
        : isPoison
          ? '#22c55e'
          : isThunder
            ? '#a855f7'
            : isGoldenDragon
              ? '#facc15'
              : isImmortalSovereign
                ? '#c084fc'
                : '#f43f5e';
    this.vfx.addRing(boss.x, boss.y, 130, ringCol, 0.45, 0.16);
    const roarText = isFrost
      ? 'CUỒNG NỘ · TUYỆT BĂNG BẠO TẠC!'
      : isFire
        ? 'CUỒNG NỘ · VIÊM HOÀNG BẠO VIÊM!'
        : isPoison
          ? 'CUỒNG NỘ · VẠN ĐỘC PHỆ THIÊN!'
          : isThunder
            ? 'CUỒNG NỘ · BÃO ĐIỆN HÓA THẦN!'
            : isGoldenDragon
              ? 'CUỒNG NỘ · KIM LONG HỘ THIÊN NỘ!'
              : isImmortalSovereign
                ? 'CUỒNG NỘ · VẠN KIẾM QUY TINH HÀ!'
                : 'CUỒNG NỘ · HUYẾT SÁT NỘ HỐNG!';
    this.vfx.addText(boss.x, boss.y - 72, roarText, '#fef08a', 13);

    // Gentle outward gust if player is standing right on top of the Boss
    if (!pSafe && p.animState !== 'dead') {
      const dx = p.x - boss.x;
      const dy = p.y - boss.y;
      const d = Math.hypot(dx, dy);
      if (d < 120) {
        const n = d > 1 ? { x: dx / d, y: dy / d } : { x: 0, y: 1 };
        this.moveWithWorldCollision(p, n.x * 46, n.y * 46, 13);
      }
    }

    this.bossTelegraphs.push({
      id: this.nextId++,
      bossId: boss.id,
      bossKind,
      skillKind: 'enrage_nova',
      shape: 'nova',
      x: boss.x,
      y: boss.y,
      radius: isThunder ? 235 : 195,
      angle: 0,
      length: 0,
      width: 0,
      timer: 1.22,
      maxTimer: 1.22,
      damage: Math.round(boss.damage * 1.35),
    });
  }

  private updateBossTelegraphs(dt: number): void {
    for (let i = this.bossTelegraphs.length - 1; i >= 0; i--) {
      const h = this.bossTelegraphs[i];
      h.timer -= dt;
      if (h.timer <= 0) {
        this.detonateBossTelegraph(h);
        this.bossTelegraphs.splice(i, 1);
      }
    }
  }

  private detonateBossTelegraph(h: BossTelegraph): void {
    const p = this.player;
    const pSafe = getRegionAt(p.x, p.y, this.zoneId).isSafeZone;
    const remotes = this.network.getRemotePlayers();
    const isFrost = h.bossKind === 'ice_phoenix_boss';
    const isFire = h.bossKind === 'fire_qilin_boss';
    const isPoison = h.bossKind === 'poison_serpent_boss';
    const isThunder = h.bossKind === 'thunder_emperor_boss';
    const isGhost = h.bossKind === 'ghost_king_boss';
    const isGoldenDragon = h.bossKind === 'golden_dragon_boss';
    const isImmortalSovereign = h.bossKind === 'immortal_sovereign_boss';

    if (h.skillKind === 'multi_circle') {
      if (isFrost) {
        this.vfx.addIcePillar(h.x, h.y);
        this.vfx.addRing(h.x, h.y, h.radius, '#67e8f9', 0.42, 0.2);
        this.vfx.burst(h.x, h.y, 16, ['#38bdf8', '#e0f2fe', '#ffffff'], 55, 165, 3.5, true);
      } else if (isFire) {
        // Meteor fire drop + lingering burning crater
        this.vfx.addLightning(h.x - 45, h.y - 250, h.x, h.y, '#f97316', true, 0.36);
        this.vfx.addRing(h.x, h.y, h.radius, '#ef4444', 0.44, 0.24);
        this.vfx.addRing(h.x, h.y, h.radius * 0.6, '#fde047', 0.34, 0.16);
        this.vfx.burst(h.x, h.y, 20, ['#ef4444', '#fb923c', '#fde047'], 65, 195, 3.8, true);
        this.groundHazards.push({
          id: this.nextId++,
          kind: 'fire_trail',
          x: h.x,
          y: h.y,
          radius: 44,
          life: 4.0,
          maxLife: 4.0,
          tickTimer: 0.4,
          damagePerTick: Math.max(8, Math.round(h.damage * 0.24)),
          seed: Math.random() * Math.PI * 2,
        });
      } else if (isPoison) {
        // Erupting venom geyser + lingering bubbling poison pool!
        this.vfx.addRing(h.x, h.y, h.radius, '#22c55e', 0.46, 0.22);
        this.vfx.burst(h.x, h.y, 18, ['#22c55e', '#a3e635', '#ecfccb'], 55, 175, 3.5, true);
        this.groundHazards.push({
          id: this.nextId++,
          kind: 'poison_pool',
          x: h.x,
          y: h.y,
          radius: 56,
          life: 6.5,
          maxLife: 6.5,
          tickTimer: 0.45,
          damagePerTick: Math.max(9, Math.round(h.damage * 0.24)),
          seed: Math.random() * Math.PI * 2,
        });
      } else if (isThunder) {
        // Towering Purple Tử Lôi lightning column from the heavens!
        this.vfx.addLightning(h.x, h.y - 280, h.x, h.y, '#a855f7', true, 0.45);
        this.vfx.addLightning(h.x + 5, h.y - 280, h.x, h.y, '#38bdf8', false, 0.36);
        this.vfx.addRing(h.x, h.y, h.radius, '#a855f7', 0.45, 0.24);
        this.vfx.addRing(h.x, h.y, h.radius * 0.55, '#67e8f9', 0.32, 0.16);
        this.vfx.burst(h.x, h.y, 20, ['#a855f7', '#38bdf8', '#fef08a'], 65, 195, 3.6, true);
      } else if (isGhost) {
        // U Minh Xích Sắt iron chains erupting from underworld circle!
        this.vfx.addRing(h.x, h.y, h.radius, '#14b8a6', 0.48, 0.24);
        this.vfx.addRing(h.x, h.y, h.radius * 0.55, '#5eead4', 0.34, 0.16);
        this.vfx.burst(h.x, h.y, 18, ['#2dd4bf', '#38bdf8', '#0f172a'], 55, 175, 3.5, true);
      } else if (isGoldenDragon) {
        // Zone 7 Boss: Cửu Thiên Kim Lôi giant golden lightning pillar!
        this.vfx.addLightning(h.x, h.y - 300, h.x, h.y, '#facc15', true, 0.48);
        this.vfx.addLightning(h.x + 6, h.y - 300, h.x, h.y, '#ffffff', false, 0.36);
        this.vfx.addRing(h.x, h.y, h.radius, '#facc15', 0.46, 0.24);
        this.vfx.addRing(h.x, h.y, h.radius * 0.55, '#fef9c3', 0.34, 0.18);
        this.vfx.burst(h.x, h.y, 22, ['#facc15', '#fde047', '#ffffff'], 65, 205, 3.8, true);
      } else if (isImmortalSovereign) {
        // Immortal Boss: Tinh Tú Lạc Vẫn cosmic starlight meteor strike!
        this.vfx.addLightning(h.x - 50, h.y - 310, h.x, h.y, '#c084fc', true, 0.46);
        this.vfx.addLightning(h.x - 42, h.y - 310, h.x, h.y, '#fde047', false, 0.36);
        this.vfx.addRing(h.x, h.y, h.radius, '#a855f7', 0.46, 0.24);
        this.vfx.addRing(h.x, h.y, h.radius * 0.6, '#38bdf8', 0.36, 0.18);
        this.vfx.burst(h.x, h.y, 24, ['#c084fc', '#38bdf8', '#fde047', '#ffffff'], 70, 215, 3.9, true);
      } else {
        this.vfx.addLightning(h.x, h.y - 240, h.x, h.y, '#fb7185', false, 0.42);
        this.vfx.addLightning(h.x + 6, h.y - 240, h.x, h.y, '#fde047', false, 0.34);
        this.vfx.addRing(h.x, h.y, h.radius, '#ef4444', 0.42, 0.24);
        this.vfx.burst(h.x, h.y, 18, ['#ef4444', '#facc15', '#ffffff'], 60, 175, 3.5, true);
      }
      this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.26);
      this.audio.playThunder();
    } else if (h.skillKind === 'breath_sweep') {
      this.vfx.addBreathWave(
        h.x,
        h.y,
        h.angle,
        h.length,
        h.width,
        h.shape === 'line' ? 'line' : 'cone',
        isFrost || isGhost
      );
      const midX = h.x + Math.cos(h.angle) * (h.length * 0.5);
      const midY = h.y + Math.sin(h.angle) * (h.length * 0.5);
      const endX = h.x + Math.cos(h.angle) * h.length;
      const endY = h.y + Math.sin(h.angle) * h.length;
      const burstCols = isFrost
        ? ['#38bdf8', '#a5f3fc', '#ffffff']
        : isPoison
          ? ['#22c55e', '#a3e635', '#ecfccb']
          : isThunder
            ? ['#a855f7', '#38bdf8', '#fef08a']
            : isGhost
              ? ['#14b8a6', '#5eead4', '#e0f2fe']
              : isGoldenDragon
                ? ['#facc15', '#fde047', '#ffffff']
                : isImmortalSovereign
                  ? ['#f472b6', '#fde047', '#38bdf8', '#c084fc']
                  : ['#ef4444', '#fb923c', '#fde047'];
      this.vfx.burst(midX, midY, 24, burstCols, 65, 210, 4, true);

      // Zone 5 Cross Lôi Quang beams / Zone 7 Golden Dragon Long Tức / Immortal Rainbow Sword Wave!
      if (isThunder && h.shape === 'line') {
        this.vfx.addLightning(h.x, h.y, endX, endY, '#a855f7', true, 0.44);
        this.vfx.addLightning(h.x, h.y, endX, endY, '#38bdf8', false, 0.36);
        this.vfx.addLightning(h.x, h.y, endX, endY, '#fef08a', false, 0.24);
        this.audio.playThunder();
      } else if (isGoldenDragon && h.shape === 'line') {
        this.vfx.addLightning(h.x, h.y, endX, endY, '#facc15', true, 0.46);
        this.vfx.addLightning(h.x, h.y, endX, endY, '#fef9c3', false, 0.34);
        this.audio.playThunder();
      } else if (isImmortalSovereign && h.shape === 'cone') {
        // Prismatic Cầu Vồng Kiếm Khí Trảm multi-layered rainbow crescents!
        this.vfx.addSlash(h.x, h.y, h.angle, h.length * 0.58, '#f472b6', '#fde047', 'left');
        this.vfx.addSlash(h.x, h.y, h.angle, h.length * 0.78, '#38bdf8', '#c084fc', 'right');
      } else if (isGhost && h.shape === 'cone') {
        // Zone 6 Hắc Ám Trảm Kích sweeping dark-emerald scythe crescent!
        this.vfx.addSlash(h.x, h.y, h.angle, h.length * 0.68, '#10b981', '#99f6e4', 'left');
        this.vfx.addSlash(h.x, h.y, h.angle, h.length * 0.85, '#0f766e', '#5eead4', 'right');
      } else if (isFire && h.shape === 'line') {
        const boss = this.enemies.find((e) => e.id === h.bossId && e.alive);
        const startX = h.x;
        const startY = h.y;
        if (boss) {
          const steps = 6;
          const stepDist = (h.length * 0.72) / steps;
          for (let s = 0; s < steps; s++) {
            this.moveWithWorldCollision(
              boss,
              Math.cos(h.angle) * stepDist,
              Math.sin(h.angle) * stepDist,
              boss.radius * 0.8
            );
          }
        }
        for (let k = 0; k < 5; k++) {
          const frac = (k + 0.5) / 5;
          const fx = startX + Math.cos(h.angle) * (h.length * 0.85 * frac);
          const fy = startY + Math.sin(h.angle) * (h.length * 0.85 * frac);
          this.groundHazards.push({
            id: this.nextId++,
            kind: 'fire_trail',
            x: fx,
            y: fy,
            radius: 40,
            life: 5.2,
            maxLife: 5.2,
            tickTimer: 0.4,
            damagePerTick: Math.max(9, Math.round(h.damage * 0.22)),
            seed: k * 1.25 + Math.random(),
          });
        }
      } else if (isPoison && h.shape === 'cone') {
        for (let k = -1; k <= 1; k++) {
          const a = h.angle + k * 0.34;
          const dist = h.length * (k === 0 ? 0.62 : 0.52);
          this.groundHazards.push({
            id: this.nextId++,
            kind: 'poison_pool',
            x: h.x + Math.cos(a) * dist,
            y: h.y + Math.sin(a) * dist,
            radius: 48,
            life: 6.0,
            maxLife: 6.0,
            tickTimer: 0.45,
            damagePerTick: Math.max(9, Math.round(h.damage * 0.22)),
            seed: (k + 2) * 1.7 + Math.random(),
          });
        }
      }

      this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.36);
      this.audio.playHit(true);
    } else {
      // enrage_nova (Note: Zone 6 uses spiral circle detonations!)
      if (isGhost && h.shape === 'circle') {
        this.vfx.addRing(h.x, h.y, h.radius, '#14b8a6', 0.42, 0.22);
        this.vfx.addRing(h.x, h.y, h.radius * 0.55, '#5eead4', 0.3, 0.14);
        this.vfx.burst(h.x, h.y, 16, ['#14b8a6', '#38bdf8', '#f0fdfa'], 55, 175, 3.4, true);
        this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.18);
        this.audio.playHit(true);
      } else {
        const novaCol = isFrost
          ? '#38bdf8'
          : isFire
            ? '#f97316'
            : isPoison
              ? '#22c55e'
              : isThunder
                ? '#a855f7'
                : isGoldenDragon
                  ? '#facc15'
                  : isImmortalSovereign
                    ? '#c084fc'
                    : '#ef4444';
        this.vfx.addRing(h.x, h.y, h.radius, novaCol, 0.58, 0.28);
        this.vfx.addRing(
          h.x,
          h.y,
          h.radius * 0.65,
          isThunder || isImmortalSovereign ? '#38bdf8' : '#facc15',
          0.44,
          0.16
        );
        const novaCols = isFrost
          ? ['#38bdf8', '#e0f2fe', '#ffffff']
          : isPoison
            ? ['#22c55e', '#a3e635', '#ecfccb']
            : isThunder
              ? ['#a855f7', '#38bdf8', '#fef08a', '#ffffff']
              : isGoldenDragon
                ? ['#facc15', '#fde047', '#fef9c3', '#ffffff']
                : isImmortalSovereign
                  ? ['#c084fc', '#38bdf8', '#fde047', '#f472b6', '#ffffff']
                  : ['#ef4444', '#fb923c', '#facc15', '#ffffff'];
        this.vfx.burst(h.x, h.y, 34, novaCols, 75, 250, 4.5, true);
        this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.58);
        this.audio.playDomainExpansion();

        // Radial storm orbs from Nova center
        const projKind = isFrost
          ? 'ice_shard'
          : isFire
            ? 'fireball'
            : isPoison
              ? 'poison_spit'
              : isThunder
                ? 'thunder_beam'
                : isGoldenDragon
                  ? 'golden_beam'
                  : isImmortalSovereign
                    ? 'starlight_bolt'
                    : 'enemy_orb';
        const projCol = isFrost
          ? '#67e8f9'
          : isFire
            ? '#fb923c'
            : isPoison
              ? '#4ade80'
              : isThunder
                ? '#38bdf8'
                : isGoldenDragon
                  ? '#fde047'
                  : isImmortalSovereign
                    ? '#e879f9'
                    : '#fb7185';
        const boltCount = isThunder || isImmortalSovereign ? 12 : 10;
        for (let k = 0; k < boltCount; k++) {
          const ang = (k / boltCount) * Math.PI * 2 + this.worldTime;
          const spd = isThunder || isImmortalSovereign ? 265 : isGoldenDragon ? 240 : 205;
          this.projectiles.push({
            id: this.nextId++,
            fromPlayer: false,
            fromRemote: false,
            kind: projKind,
            x: h.x,
            y: h.y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            speed: spd,
            damage: Math.round(h.damage * 0.55),
            radius: 10,
            color: projCol,
            life: 1.75,
            targetEnemyId: null,
            homing: false,
          });
        }
        if (isPoison || isFire) {
          for (let k = 0; k < 4; k++) {
            const ang = (k / 4) * Math.PI * 2 + 0.4;
            this.groundHazards.push({
              id: this.nextId++,
              kind: isFire ? 'fire_trail' : 'poison_pool',
              x: h.x + Math.cos(ang) * 105,
              y: h.y + Math.sin(ang) * 105,
              radius: 46,
              life: 5.5,
              maxLife: 5.5,
              tickTimer: 0.45,
              damagePerTick: Math.max(9, Math.round(h.damage * 0.22)),
              seed: k * 1.6 + Math.random(),
            });
          }
        }
      }
    }

    // Apply damage (and U Minh Xích Sắt iron-chain root for Zone 6 Boss Skill 2!) to local player if caught inside
    if (!pSafe && p.animState !== 'dead' && isPointInTelegraph(p.x, p.y, h, 8)) {
      this.damageLocalPlayer(h.damage);
      if (isGhost && h.skillKind === 'multi_circle') {
        this.playerRootTimer = Math.max(this.playerRootTimer, 1.65);
        this.vfx.addText(p.x, p.y - 44, 'BỊ XÍCH SẮT TRÓI! (THUẤN BỘ ĐỂ PHÁ)', '#5eead4', 11);
      }
    }

    // Apply damage to any remote cultivator who failed to Thuấn Bộ out
    for (const r of remotes) {
      if (r.respawnTimer > 0) continue;
      if (isPointInTelegraph(r.x, r.y, h, 4)) {
        this.network.applyPvpDamage(r.id, Math.round(h.damage * 0.45));
      }
    }
  }

  private updateNetworkAndBotCombat(dt: number): void {
    const boss = this.enemies.find((e) => e.isBoss);
    const activeMonsters = this.enemies
      .filter((e) => e.alive && !e.isBoss)
      .map((e) => ({ id: e.id, x: e.x, y: e.y }));

    this.network.update(dt, {
      bossAlive: Boolean(boss?.alive),
      bossPosition: boss ? { x: boss.x, y: boss.y } : this.zoneConfig.bossAltarCenter,
      activeMonsters,
      bossTelegraphs: this.bossTelegraphs,
      resourcePositions: this.map.resources.map((r) => ({ x: r.x, y: r.y })),
    });
    this.syncRemoteSecondaryMotion(dt, true);

    // Render/apply remote cultivator skills visibly in the shared world matching their sect!
    for (const bot of this.network.getRemotePlayers()) {
      const seenSeq = this.botLastSkillSeqSeen.get(bot.id) ?? 0;
      if (bot.lastSkillSeq > seenSeq && bot.lastSkillTarget && bot.lastSkillId) {
        this.botLastSkillSeqSeen.set(bot.id, bot.lastSkillSeq);
        const realm = getRealmConfig(bot.realmLevel);
        const ang = Math.atan2(bot.lastSkillTarget.y - bot.y, bot.lastSkillTarget.x - bot.x);

        if (bot.sectId === 'thunder') {
          if (bot.lastSkillId === 'sword_rain') {
            this.vfx.addLightning(
              bot.lastSkillTarget.x,
              bot.lastSkillTarget.y - 230,
              bot.lastSkillTarget.x,
              bot.lastSkillTarget.y,
              '#c084fc',
              false,
              0.38
            );
            this.vfx.addRing(bot.lastSkillTarget.x, bot.lastSkillTarget.y, 68, '#c084fc', 0.34, 0.16);
            for (const e of this.enemies) {
              if (e.alive && Math.hypot(e.x - bot.lastSkillTarget.x, e.y - bot.lastSkillTarget.y) <= 78 + e.radius) {
                this.damageEnemy(e, 22 + bot.realmLevel * 7, false, false);
              }
            }
          } else {
            this.projectiles.push({
              id: this.nextId++,
              fromPlayer: false,
              fromRemote: true,
              kind: 'thunder_orb',
              x: bot.x,
              y: bot.y,
              vx: Math.cos(ang) * 260,
              vy: Math.sin(ang) * 260,
              speed: 260,
              damage: 18 + bot.realmLevel * 5,
              radius: 13,
              color: '#a855f7',
              life: 1.5,
              targetEnemyId: null,
              homing: false,
              aoeRadius: 62,
            });
          }
        } else if (bot.sectId === 'blade') {
          this.vfx.addSlash(bot.x + Math.cos(ang) * 18, bot.y + Math.sin(ang) * 18, ang, 62, '#ef4444', '#fde047');
          this.projectiles.push({
            id: this.nextId++,
            fromPlayer: false,
            fromRemote: true,
            kind: 'blade_wave',
            x: bot.x + Math.cos(ang) * 16,
            y: bot.y + Math.sin(ang) * 16,
            vx: Math.cos(ang) * 320,
            vy: Math.sin(ang) * 320,
            speed: 320,
            damage: 20 + bot.realmLevel * 6,
            radius: 26,
            color: '#f97316',
            life: 0.9,
            targetEnemyId: null,
            homing: false,
            piercing: true,
            hitIds: new Set<string>(),
          });
        } else if (bot.lastSkillId === 'sword_rain') {
          this.vfx.addSwordRainZone(
            bot.lastSkillTarget.x,
            bot.lastSkillTarget.y,
            72,
            18 + bot.realmLevel * 6,
            false,
            realm.auraPrimary
          );
        } else {
          this.projectiles.push({
            id: this.nextId++,
            fromPlayer: false,
            fromRemote: true,
            kind: 'flying_sword',
            x: bot.x,
            y: bot.y,
            vx: Math.cos(ang) * 340,
            vy: Math.sin(ang) * 340,
            speed: 360,
            damage: 16 + bot.realmLevel * 5,
            radius: 12,
            color: realm.auraPrimary,
            life: 1.2,
            targetEnemyId: null,
            homing: false,
          });
        }
      }
    }
  }

  private updateSwordRainZones(dt: number): void {
    for (let i = this.vfx.swordZones.length - 1; i >= 0; i--) {
      const z = this.vfx.swordZones[i];
      z.duration -= dt;
      z.spawnTick -= dt;
      if (z.spawnTick <= 0 && z.duration > 0.25) {
        z.spawnTick = 0.22;
        const ang = Math.random() * Math.PI * 2;
        const dist = Math.random() * z.radius * 0.85;
        this.vfx.spawnFallingSword(
          z.x + Math.cos(ang) * dist,
          z.y + Math.sin(ang) * dist,
          z.damagePerSword,
          z.fromPlayer,
          z.color
        );
      }
      if (z.duration <= 0) this.vfx.swordZones.splice(i, 1);
    }
  }

  private updateFallingSwords(dt: number): void {
    for (let i = this.vfx.fallingSwords.length - 1; i >= 0; i--) {
      const fs = this.vfx.fallingSwords[i];
      if (!fs.impacted) {
        fs.z += fs.vz * dt;
        if (fs.z <= 0) {
          fs.z = 0;
          fs.impacted = true;
          this.vfx.addRing(fs.x, fs.y, 50, fs.color, 0.3, 0.16);
          this.vfx.addGroundDecal('sword_crack', fs.x, fs.y, 34, 1.15);
          this.vfx.burst(fs.x, fs.y, 10, [fs.color, '#ffffff', '#fde047'], 45, 140, 3, true);
          if (fs.fromPlayer) {
            this.audio.playHit(false);
            this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.12);
          }
          for (const e of this.enemies) {
            if (!e.alive) continue;
            const dx = e.x - fs.x;
            const dy = e.y - fs.y;
            const dist = Math.hypot(dx, dy);
            if (dist <= 56 + e.radius) {
              const dir = dist > 1 ? { x: dx / dist, y: dy / dist } : { x: 0, y: 1 };
              this.damageEnemy(
                e,
                fs.damage,
                fs.fromPlayer && Math.random() < 0.25,
                fs.fromPlayer,
                dir,
                220
              );
            }
          }
          if (fs.fromPlayer) {
            this.tryHitDpsSteleInRadius(fs.x, fs.y, 60, fs.damage, Math.random() < 0.25);
          }
        }
      } else {
        fs.life -= dt;
        if (fs.life <= 0) this.vfx.fallingSwords.splice(i, 1);
      }
    }
  }

  private updateProjectiles(dt: number): void {
    const p = this.player;
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const proj = this.projectiles[i];
      proj.life -= dt;
      if (proj.life <= 0) {
        this.projectiles.splice(i, 1);
        continue;
      }

      // Curving homing logic for Ngự Kiếm Truy Hồn!
      if (proj.homing && proj.fromPlayer) {
        let target = this.enemies.find((e) => e.id === proj.targetEnemyId && e.alive);
        if (!target) {
          target = this.findNearestHostileEnemy(320) ?? undefined;
          proj.targetEnemyId = target?.id ?? null;
        }
        if (target) {
          const desired = normalizeVector(target.x - proj.x, target.y - proj.y);
          proj.vx += (desired.x * proj.speed - proj.vx) * Math.min(1, dt * 8.5);
          proj.vy += (desired.y * proj.speed - proj.vy) * Math.min(1, dt * 8.5);
        }
      }

      if (proj.curveRate) {
        const ca = proj.curveRate * dt;
        const cos = Math.cos(ca);
        const sin = Math.sin(ca);
        const nvx = proj.vx * cos - proj.vy * sin;
        const nvy = proj.vx * sin + proj.vy * cos;
        proj.vx = nvx;
        proj.vy = nvy;
      }

      proj.x += proj.vx * dt;
      proj.y += proj.vy * dt;

      if (
        (proj.kind === 'flying_sword' ||
          proj.kind === 'qi_wave' ||
          proj.kind === 'thunder_orb' ||
          proj.kind === 'blade_wave' ||
          proj.kind === 'dharma_sword_qi' ||
          proj.kind === 'talisman_seal' ||
          proj.kind === 'pet_orb') &&
        Math.random() < 0.65
      ) {
        this.vfx.spawnParticle(
          proj.x,
          proj.y,
          0,
          0,
          proj.kind === 'blade_wave' || proj.kind === 'dharma_sword_qi' ? 3.2 : 2.2,
          proj.color,
          0.22,
          true,
          10,
          0
        );
      }

      if (proj.fromPlayer || proj.fromRemote) {
        let shouldRemove = false;
        for (const e of this.enemies) {
          if (!e.alive) continue;
          if (proj.hitIds && proj.hitIds.has(e.id)) continue;
          if (Math.hypot(e.x - proj.x, e.y - proj.y) <= proj.radius + e.radius) {
            const pSpd = Math.hypot(proj.vx, proj.vy) || 1;
            const crit = proj.fromPlayer && Math.random() < 0.22;

            if (proj.aoeRadius && proj.aoeRadius > 0) {
              // Exploding Thunder Orb AoE detonation + 1s static electric ground patch!
              this.vfx.addRing(proj.x, proj.y, proj.aoeRadius, '#c084fc', 0.34, 0.18);
              this.vfx.addGroundDecal('electric_patch', proj.x, proj.y, 48, 1.0);
              this.vfx.burst(proj.x, proj.y, 14, ['#c084fc', '#38bdf8', '#fde047', '#ffffff'], 45, 165, 3, true);
              if (proj.fromPlayer) this.audio.playThunder();
              for (const near of this.enemies) {
                if (!near.alive) continue;
                const ad = Math.hypot(near.x - proj.x, near.y - proj.y);
                if (ad <= proj.aoeRadius + near.radius) {
                  const dir = ad > 1 ? { x: (near.x - proj.x) / ad, y: (near.y - proj.y) / ad } : { x: 1, y: 0 };
                  this.damageEnemy(
                    near,
                    crit ? Math.round(proj.damage * 1.38) : proj.damage,
                    crit,
                    proj.fromPlayer,
                    dir,
                    195
                  );
                }
              }
              shouldRemove = true;
              break;
            }

            if (proj.kind === 'thunder_bolt') {
              this.vfx.addGroundDecal('electric_patch', e.x, e.y, 28, 1.0);
              this.vfx.addLightning(proj.x - proj.vx * 0.04, proj.y - 12 - proj.vy * 0.04, e.x, e.y - 10, '#a855f7', false, 0.2, true);
            }

            // Định Thân Phù seal effect: roots normal monsters 2s, slows World Boss 2.5s!
            if (proj.isRootTalisman) {
              if (e.isBoss) {
                e.slowTimer = Math.max(e.slowTimer, TALISMAN_BOSS_SLOW_DURATION);
                e.talismanSealTimer = Math.max(e.talismanSealTimer, TALISMAN_BOSS_SLOW_DURATION);
                this.vfx.addText(e.x, e.y - 54, 'TRÌ HOÃN!', '#facc15', 12);
              } else {
                e.rootTimer = Math.max(e.rootTimer, TALISMAN_ROOT_DURATION);
                e.talismanSealTimer = Math.max(e.talismanSealTimer, TALISMAN_ROOT_DURATION);
                this.vfx.addText(e.x, e.y - 36, 'ĐỊNH THÂN!', '#fde047', 12);
              }
              this.vfx.addRing(e.x, e.y, e.radius + 26, '#facc15', 0.3, 0.14);
              this.vfx.burst(e.x, e.y - 10, 10, ['#fde047', '#f59e0b', '#ffffff'], 35, 120, 2.8, true);
            }

            this.damageEnemy(
              e,
              crit ? Math.round(proj.damage * 1.4) : proj.damage,
              crit,
              proj.fromPlayer,
              { x: proj.vx / pSpd, y: proj.vy / pSpd },
              proj.kind === 'blade_wave' || proj.kind === 'dharma_sword_qi' ? 270 : 180
            );

            if (proj.piercing) {
              proj.hitIds?.add(e.id);
            } else {
              shouldRemove = true;
              break;
            }
          }
        }
        // Allow local player projectiles to strike Thạch Bi Thí Luyện (DPS Test Stele)!
        if (!shouldRemove && proj.fromPlayer && this.zoneConfig.dpsStelePosition) {
          const st = this.zoneConfig.dpsStelePosition;
          if (
            !(proj.hitIds && proj.hitIds.has('__dps_stele__')) &&
            Math.hypot(st.x - proj.x, st.y - proj.y) <= proj.radius + 26
          ) {
            const crit = Math.random() < 0.22;
            const dmg = crit ? Math.round(proj.damage * 1.4) : proj.damage;
            if (proj.aoeRadius && proj.aoeRadius > 0) {
              this.vfx.addRing(proj.x, proj.y, proj.aoeRadius, '#c084fc', 0.34, 0.18);
              this.vfx.burst(proj.x, proj.y, 14, ['#c084fc', '#fde047', '#ffffff'], 45, 165, 3, true);
              this.audio.playThunder();
            }
            this.hitDpsStele(dmg, crit);
            if (proj.piercing) {
              proj.hitIds?.add('__dps_stele__');
            } else {
              shouldRemove = true;
            }
          }
        }

        if (shouldRemove) this.projectiles.splice(i, 1);
      } else {
        // Hostile enemy orb hitting local player
        if (Math.hypot(p.x - proj.x, p.y - proj.y) <= proj.radius + 14) {
          this.damageLocalPlayer(proj.damage);
          this.projectiles.splice(i, 1);
        }
      }
    }
  }

  private updateDrops(dt: number): void {
    const p = this.player;
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.life -= dt;
      if (d.life <= 0) {
        this.drops.splice(i, 1);
        continue;
      }
      d.x += d.vx * dt;
      d.y += d.vy * dt;
      d.vx *= 0.88;
      d.vy *= 0.88;

      const dx = p.x - d.x;
      const dy = p.y - d.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 135) {
        const pull = 360 * dt;
        d.x += (dx / Math.max(1, dist)) * pull;
        d.y += (dy / Math.max(1, dist)) * pull;
      }
      if (dist < 22) {
        this.collectDrop(i, false);
      }
    }
  }

  private damageEnemy(
    e: WorldEnemy,
    amount: number,
    crit: boolean,
    fromLocalPlayer: boolean,
    knockbackDir?: { x: number; y: number },
    knockbackForce = 160,
    allowExtraProc = true
  ): void {
    if (!e.alive) return;
    e.hp = Math.max(0, e.hp - amount);
    // Crisp ~75ms pure white hit flash on monsters and Bosses
    e.hitFlashTimer = 0.075;
    e.damagedRevealTimer = 5.0;

    // Knockback for normal monsters; Bosses resist knockback and visibly shudder in place!
    if (e.isBoss) {
      e.hitShakeTimer = 0.14;
    } else if (knockbackDir && knockbackForce > 0) {
      e.kbVx = knockbackDir.x * knockbackForce;
      e.kbVy = knockbackDir.y * knockbackForce;
    }

    if (fromLocalPlayer) {
      const manEff = this.getManualEffects();
      const rootCfg = getSpiritRootConfig(this.spiritRoot);
      this.audio.playHit(crit);
      this.vfx.addDamageNumber(e.x, e.y - (e.isBoss ? 54 : 30), amount, crit);
      this.vfx.burst(
        e.x,
        e.y,
        crit ? 12 : 6,
        [crit ? '#fbbf24' : '#5eead4', crit ? '#fb923c' : '#ffffff'],
        45,
        155,
        crit ? 3.5 : 3,
        true
      );
      const daoGain = Math.round((crit ? 6 : 3) * (1 + manEff.daoIntentGainBonus));
      this.player.daoIntent = Math.min(100, this.player.daoIntent + daoGain);

      // Băng / Hỗn Độn Linh Căn slows hit target!
      if (rootCfg.slowOnHit && e.slowTimer < 1.8) {
        e.slowTimer = Math.max(e.slowTimer, 1.8);
      }

      // Thị Huyết Tâm Kinh: lifesteal 8% of damage dealt!
      if (manEff.lifestealRatio > 0 && this.player.hp > 0 && this.player.hp < this.player.maxHp) {
        const heal = Math.max(2, Math.round(amount * manEff.lifestealRatio));
        this.player.hp = Math.min(this.player.maxHp, this.player.hp + heal);
      }

      // Cuồng Lôi Tâm Pháp: 20% chance to drop an extra Heavenly Lightning bolt on hit!
      if (allowExtraProc && manEff.lightningProcChance > 0 && e.hp > 0 && Math.random() < manEff.lightningProcChance) {
        const boltDmg = Math.max(12, Math.round(amount * 0.55));
        this.vfx.addLightning(e.x, e.y - 210, e.x, e.y, '#c084fc', false, 0.28);
        this.vfx.addRing(e.x, e.y, 44, '#fde047', 0.24, 0.12);
        this.audio.playThunder();
        this.damageEnemy(e, boltDmg, false, true, undefined, 0, false);
      }

      if (crit) {
        this.hitstopTimer = Math.max(this.hitstopTimer, 0.034);
        this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.16);
      }

      if (e.isBoss) {
        this.bossDamageByPlayer += amount;
        this.advanceQuest('damage_boss', amount);
      }
    }

    if (e.hp <= 0) {
      e.alive = false;
      e.kbVx = 0;
      e.kbVy = 0;
      e.windupTimer = 0;
      e.lungeTimer = 0;
      e.combatPhase = 'idle';
      if (e.isBoss) {
        this.bossTelegraphs = this.bossTelegraphs.filter((h) => h.bossId !== e.id);
      }
      e.respawnTimer = e.isBoss ? WORLD_BOSS_RESPAWN_SECONDS : 12;
      this.vfx.burst(e.x, e.y, e.isBoss ? 36 : 16, ['#facc15', '#5eead4', '#fb7185', '#ffffff'], 55, 200, 4, true);

      if (fromLocalPlayer || (e.isBoss && this.bossDamageByPlayer > 0)) {
        this.monstersSlain += 1;
        if (!e.isBoss) this.advanceQuest('kill_monsters', 1);
        const manEff = this.getManualEffects();
        const rootMult = getSpiritRootConfig(this.spiritRoot).qiAbsorptionMult;
        this.spawnLoot(
          e.x,
          e.y,
          Math.round(e.tuViDrop * rootMult),
          Math.round(e.stoneDrop * (1 + manEff.stoneDropBonus)),
          e.isBoss
        );

        // Defeating Tâm Ma guarantees Breakthrough + improves Kim Đan grade!
        if (e.isHeartDemon && this.heartDemonEnemyId === e.id) {
          this.heartDemonEnemyId = null;
          this.completeBreakthrough(true);
          return;
        }

        if (e.guaranteedRareDrop) {
          this.breakthroughPills += 1;
          this.grantManualDrop(true);
          this.vfx.addText(e.x, e.y - 36, '+1 Đan Phá Cảnh & Ngọc Giản!', '#fde047', 12);
        } else if (e.isBoss) {
          this.breakthroughPills += 1;
          if (Math.random() < 0.65) {
            this.grantManualDrop(true);
          }
          this.showBanner(
            `TRẢM ${this.zoneConfig.bossName.split('·')[0].trim().toUpperCase()} THÀNH CÔNG!`,
            `Nhận thưởng Tu Vi, Linh Thạch, Đan Phá Cảnh · Hồi sinh sau ${WORLD_BOSS_RESPAWN_SECONDS}s`,
            'gold',
            3.5
          );
          this.network.announceSystem(
            'boss',
            `Chư vị tu sĩ đã hợp lực tiêu diệt ${this.zoneConfig.bossName}! Boss sẽ hồi sinh sau ${WORLD_BOSS_RESPAWN_SECONDS} giây.`
          );
          this.audio.playBreakthrough();
        }
        this.persist();
      }
    }
  }

  private tryPvpMelee(aimAngle: number, reach: number, damage: number): void {
    const pSafe = getRegionAt(this.player.x, this.player.y, this.zoneId).isSafeZone;
    for (const r of this.network.getRemotePlayers()) {
      if (r.respawnTimer > 0) continue;
      const rSafe = getRegionAt(r.x, r.y, this.zoneId).isSafeZone;
      if (!canAttackRemotePlayer(this.combatMode, pSafe, rSafe)) continue;
      const dx = r.x - this.player.x;
      const dy = r.y - this.player.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= reach + 16 && Math.abs(this.angleDiff(Math.atan2(dy, dx), aimAngle)) <= 1.25) {
        this.network.applyPvpDamage(r.id, damage);
        this.vfx.addText(r.x, r.y - 34, `-${damage} PvP`, '#fb7185', 13);
        this.vfx.burst(r.x, r.y, 8, ['#fb7185', '#fde047'], 50, 140, 3, true);
      }
    }
  }

  private damageLocalPlayer(amount: number, bypassSafeZone = false): void {
    const p = this.player;
    if (p.invulnTimer > 0 || p.animState === 'dead' || p.animState === 'tribulation' || this.nascentSoulActive || this.activeEncounter) return;
    if (!bypassSafeZone && !this.inSecretRealm && getRegionAt(p.x, p.y, this.zoneId).isSafeZone) return;

    const derived = this.getPlayerDerived();
    const manEff = this.getManualEffects();
    let remaining = Math.max(1, Math.round(amount * (1 - derived.armorReduction)));

    // Bất Diệt Kim Thân: thorns reflect 20% damage to nearest hostile attacker!
    if (manEff.thornsRatio > 0) {
      const attacker = this.findNearestHostileEnemy(185);
      if (attacker) {
        const reflect = Math.max(4, Math.round(amount * manEff.thornsRatio));
        this.damageEnemy(attacker, reflect, false, true, undefined, 0, false);
        this.vfx.addRing(p.x, p.y, 44, '#fbbf24', 0.2, 0.08);
      }
    }

    if (p.goldenBellTimer > 0) {
      const reduced = applyGoldenBellMitigation(remaining, true);
      if (reduced < remaining) {
        this.vfx.burst(p.x, p.y - 12, 6, ['#fde047', '#f59e0b', '#ffffff'], 28, 95, 2.2, true);
      }
      remaining = reduced;
    }
    if (p.shieldHp > 0) {
      const absorbed = Math.min(p.shieldHp, remaining);
      p.shieldHp -= absorbed;
      remaining -= absorbed;
      if (p.shieldHp <= 0) {
        p.maxShieldHp = 0;
        p.shieldTimer = 0;
      }
      if (remaining <= 0) {
        p.invulnTimer = 0.28;
        this.vfx.addText(p.x, p.y - 34, `Chặn -${absorbed}`, '#fdba74', 12);
        this.vfx.burst(p.x, p.y - 10, 8, ['#fb923c', '#fde047'], 35, 110, 2.5, true);
        return;
      }
    }

    p.hp = Math.max(0, p.hp - remaining);
    p.hitFlashTimer = 0.16;
    p.invulnTimer = 0.45;
    this.cancelGathering();
    this.exploringRelicId = null;
    this.relicTimer = 0;
    const wasMed = p.animState === 'meditate';
    if (wasMed) {
      p.animState = 'idle';
      this.emitHud(true);
    }
    this.shakeTrauma = Math.min(1, this.shakeTrauma + 0.32);
    this.vfx.addText(p.x, p.y - 32, `-${remaining}`, '#fb7185', 13);
    this.audio.playHit(false);

    if (p.hp <= 0) {
      // Nguyên Anh Xuất Khiếu (Nguyên Anh Kỳ 3+ · 60s CD): Body shatters, glowing Tiểu Nhân flies out invulnerable for 3.5s!
      if (hasNascentSoulEscape(this.realmLevel, this.hasAscended) && this.nascentSoulCooldown <= 0) {
        p.hp = 1;
        p.isFlying = false;
        p.flyHeight = 0;
        p.invulnTimer = NASCENT_SOUL_DURATION + 0.5;
        this.nascentSoulActive = true;
        this.nascentSoulTimer = NASCENT_SOUL_DURATION;
        this.nascentSoulCooldown = NASCENT_SOUL_COOLDOWN;
        this.vfx.addRing(p.x, p.y, 140, '#c084fc', 0.55, 0.22);
        this.vfx.burst(p.x, p.y - 10, 32, ['#fde047', '#c084fc', '#fb7185', '#ffffff'], 70, 220, 4, true);
        this.audio.playDomainExpansion();
        this.showBanner(
          'NGUYÊN ANH XUẤT KHIẾU!',
          'Miễn thương & tăng tốc chạy thoát 3.5 giây — Hết thời gian tự tái tạo thân xác (40% HP)!',
          'violet',
          3.4
        );
        this.emitHud(true);
        return;
      }

      p.animState = 'dead';
      this.joyX = 0;
      this.joyY = 0;
      this.phase = 'gameover';
      this.syncBodyState();
      this.emitHud(true);
    }
  }

  private spawnLoot(x: number, y: number, tuVi: number, stones: number, isBoss: boolean): void {
    const orbCount = isBoss ? 6 : 2;
    const stoneCount = isBoss ? 5 : 2;
    for (let i = 0; i < orbCount; i++) {
      const a = Math.random() * Math.PI * 2;
      this.drops.push({
        id: this.nextId++,
        kind: 'tuvi',
        x,
        y,
        vx: Math.cos(a) * (45 + Math.random() * 65),
        vy: Math.sin(a) * (45 + Math.random() * 65),
        value: Math.max(4, Math.round(tuVi / orbCount)),
        life: 18,
      });
    }
    for (let i = 0; i < stoneCount; i++) {
      const a = Math.random() * Math.PI * 2;
      this.drops.push({
        id: this.nextId++,
        kind: 'stone',
        x,
        y,
        vx: Math.cos(a) * (50 + Math.random() * 70),
        vy: Math.sin(a) * (50 + Math.random() * 70),
        value: Math.max(2, Math.round(stones / stoneCount)),
        life: 18,
      });
    }
  }

  private advanceQuest(
    type: QuestProgress['targetType'],
    amount: number,
    absolute = false
  ): void {
    for (const q of this.quests) {
      if (q.targetType !== type || q.claimed) continue;
      q.current = absolute ? Math.max(q.current, amount) : q.current + amount;
      if (q.current >= q.target) {
        q.current = q.target;
        if (!q.completed) {
          q.completed = true;
          this.showBanner('HOÀN THÀNH NHIỆM VỤ!', `${q.title} · Gặp Trưởng Lão nhận thưởng`, 'jade', 2.4);
        }
      }
    }
  }

  private findNearestHostileEnemy(maxRange: number): WorldEnemy | null {
    return findAutoAimTarget(this.player.x, this.player.y, this.enemies, maxRange);
  }

  private getAutoAimAngle(maxRange: number): number {
    const nearest = this.findNearestHostileEnemy(maxRange);
    if (nearest) {
      return Math.atan2(nearest.y - this.player.y, nearest.x - this.player.x);
    }
    const stele = this.zoneConfig.dpsStelePosition;
    if (stele && Math.hypot(stele.x - this.player.x, stele.y - this.player.y) <= maxRange) {
      return Math.atan2(stele.y - this.player.y, stele.x - this.player.x);
    }
    if (Math.hypot(this.joyX, this.joyY) > 0.15) {
      return Math.atan2(this.joyY, this.joyX);
    }
    const v = this.facingToVector(this.player.facing);
    return Math.atan2(v.y, v.x);
  }

  private findNearbyNpc(): WorldNpc | null {
    for (const npc of this.zoneConfig.npcs) {
      if (Math.hypot(npc.x - this.player.x, npc.y - this.player.y) <= 84) {
        return npc;
      }
    }
    return null;
  }

  private facingToVector(dir: Direction4): { x: number; y: number } {
    if (dir === 'left') return { x: -1, y: 0 };
    if (dir === 'right') return { x: 1, y: 0 };
    if (dir === 'up') return { x: 0, y: -1 };
    return { x: 0, y: 1 };
  }

  private angleDiff(a: number, b: number): number {
    let d = a - b;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    return d;
  }

  private showBanner(
    title: string,
    subtitle: string,
    tone: 'jade' | 'gold' | 'crimson' | 'violet',
    duration = 2.4
  ): void {
    this.bannerTitle = title;
    this.bannerSubtitle = subtitle;
    this.bannerTone = tone;
    this.bannerTimer = duration;
  }

  // ---------------------------------------------------------------------------
  // TOP-DOWN 2.5D RENDERING PIPELINE (TILEMAP + GROUND EFFECTS + Y-SORTED WORLD!)
  // ---------------------------------------------------------------------------
  private render(): void {
    const ctx = this.ctx;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = this.zoneConfig.bgColor;
    ctx.fillRect(0, 0, this.viewW, this.viewH);

    const shakeMag = this.shakeTrauma * this.shakeTrauma * 9;
    const camX = Math.round(this.cameraX + (Math.random() * 2 - 1) * shakeMag);
    const camY = Math.round(this.cameraY + (Math.random() * 2 - 1) * shakeMag);

    ctx.save();
    // Non-blocking ~0.35s Awakening Burst camera zoom pulse when summoning Pháp Tướng Thiên Địa!
    if (this.awakeningBurstTimer > 0) {
      const burstProg = (0.35 - this.awakeningBurstTimer) / 0.35;
      const zoom = 1 + Math.sin(burstProg * Math.PI) * 0.085;
      ctx.translate(this.viewW * 0.5, this.viewH * 0.5);
      ctx.scale(zoom, zoom);
      ctx.translate(-this.viewW * 0.5, -this.viewH * 0.5);
    }
    ctx.translate(-camX, -camY);

    const viewport = {
      camX,
      camY,
      viewW: this.viewW,
      viewH: this.viewH,
      margin: VIEWPORT_CULL_MARGIN,
    };

    // 1. Visible Tilemap Ground Pass OR 1400x1400 Secret Realm Arena Floor!
    if (this.inSecretRealm) {
      drawSecretRealmArenaFloor(ctx, camX, camY, this.viewW, this.viewH, this.worldTime);
      const elitesLeft = this.enemies.filter((e) => e.alive).length;
      const chestsLeft = this.secretRealmChests.filter((c) => !c.opened).length;
      drawSecretRealmExitPortal(ctx, SECRET_REALM_SIZE * 0.5, SECRET_REALM_SIZE - 140, elitesLeft === 0 && chestsLeft === 0, this.worldTime);
    } else {
      this.renderVisibleTiles(ctx, camX, camY);
    }

    // 2. Permanent Sacred Altar Formation + Town Plaza Tụ Linh Trận (strictly culled!)
    if (
      !this.inSecretRealm &&
      isInViewport(
        this.zoneConfig.bossAltarCenter.x,
        this.zoneConfig.bossAltarCenter.y,
        camX,
        camY,
        this.viewW,
        this.viewH,
        VIEWPORT_CULL_MARGIN
      )
    ) {
      this.renderBossAltarFormation(ctx);
    }
    if (
      !this.inSecretRealm &&
      this.zoneConfig.plazaFormationCenter &&
      this.zoneConfig.plazaFormationRadius &&
      isInViewport(
        this.zoneConfig.plazaFormationCenter.x,
        this.zoneConfig.plazaFormationCenter.y,
        camX,
        camY,
        this.viewW,
        this.viewH,
        VIEWPORT_CULL_MARGIN
      )
    ) {
      drawPlazaSpiritFormation(
        ctx,
        this.zoneConfig.plazaFormationCenter.x,
        this.zoneConfig.plazaFormationCenter.y,
        this.zoneConfig.plazaFormationRadius,
        this.worldTime,
        this.isPlayerInPlazaFormation() && this.player.animState === 'meditate'
      );
    }

    // 2a. Zone 7 Đăng Tiên Cổ Trận (Glowing Golden Ancient Ascension Altar Formation!)
    if (
      !this.inSecretRealm &&
      this.zoneConfig.ascensionAltarCenter &&
      isInViewport(
        this.zoneConfig.ascensionAltarCenter.x,
        this.zoneConfig.ascensionAltarCenter.y,
        camX,
        camY,
        this.viewW,
        this.viewH,
        VIEWPORT_CULL_MARGIN + 120
      )
    ) {
      const ac = this.zoneConfig.ascensionAltarCenter;
      const inAltar = this.isPlayerInAscensionAltar();
      ctx.save();
      ctx.translate(ac.x, ac.y);
      ctx.scale(1, 0.78);
      ctx.globalCompositeOperation = 'lighter';
      const pulse = 0.68 + Math.sin(this.worldTime * 3.2) * 0.24;
      // Outer golden halo ring
      ctx.strokeStyle = `rgba(250, 204, 21, ${(inAltar ? 0.95 : 0.72 * pulse).toFixed(2)})`;
      ctx.lineWidth = inAltar ? 5 : 3.5;
      ctx.beginPath();
      ctx.arc(0, 0, 178, 0, Math.PI * 2);
      ctx.stroke();
      // Rotating ancient octagonal rune circle
      ctx.save();
      ctx.rotate(this.worldTime * 0.42);
      ctx.strokeStyle = `rgba(254, 240, 138, ${(0.82 * pulse).toFixed(2)})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const px = Math.cos(a) * 150;
        const py = Math.sin(a) * 150;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
      // Counter-rotating inner star seal
      ctx.save();
      ctx.rotate(-this.worldTime * 0.65);
      ctx.strokeStyle = `rgba(255, 251, 235, ${(0.78 * pulse).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 102, Math.sin(a) * 102);
      }
      ctx.stroke();
      ctx.restore();
      // Radiant golden center core glow
      const coreGrad = ctx.createRadialGradient(0, 0, 8, 0, 0, 130);
      coreGrad.addColorStop(0, `rgba(255, 251, 235, ${(inAltar ? 0.52 : 0.32).toFixed(2)})`);
      coreGrad.addColorStop(0.55, `rgba(250, 204, 21, ${(inAltar ? 0.28 : 0.16).toFixed(2)})`);
      coreGrad.addColorStop(1, 'rgba(250, 204, 21, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 130, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2b. Scorched Heavenly Tribulation Ground Cracks + Boss Fire/Poison Ground Hazards + Active Bagua Formation
    if (this.groundCracks.length > 0) {
      drawGroundCracks(ctx, this.groundCracks);
    }
    if (this.groundHazards.length > 0) {
      drawGroundHazards(ctx, this.groundHazards, this.worldTime, camX, camY, this.viewW, this.viewH);
    }
    if (this.activeFormation) {
      drawBaguaFormationGround(ctx, this.activeFormation, this.worldTime);
    }

    // 3. Player Ultimate Ground Domain (Kiếm Vực / Lôi Trì / Huyết Ma)
    if (this.player.domainTimer > 0) {
      const alpha = Math.min(1, this.player.domainTimer / 0.6);
      if (this.sectId === 'thunder') {
        drawThunderDomain(ctx, this.player.x, this.player.y, 190, this.worldTime, alpha);
      } else if (this.sectId === 'blade') {
        drawBloodBladeDomain(ctx, this.player.x, this.player.y, 185, this.worldTime, alpha);
      } else {
        drawTaijiGroundDomain(ctx, this.player.x, this.player.y, 175, this.worldTime, alpha);
      }
    }

    // 4. Auto-Aim Target Lock-On Ring + Boss AoE Telegraph Circles on Ground (culled)
    this.renderGroundIndicators(ctx, camX, camY);

    // 5. Ground VFX (Sword Rain formations, shockwave rings, Qi dash afterimages)
    this.vfx.renderGroundEffects(ctx, this.worldTime, this.charRenderer);

    // 5b. Aerial Flight Luminous Ribbon Trail (behind flying cultivator)
    if (this.flightTrail.length >= 2) {
      drawFlightTrail(ctx, this.flightTrail, this.sectId);
    }

    // 6. Dropped Loot Orbs & Spirit Stones (culled)
    this.renderDrops(ctx, camX, camY);

    // 7. STRICT Y-SORTING PASS (Architecture + Resources + Swaying Flora + Wildlife + NPCs + Monsters + Boss + Bots + Pet + Flags + Player!)
    const drawables: DrawableItem[] = [];
    const nameplates: Array<{
      id: string;
      x: number;
      y: number;
      width: number;
      height: number;
      priority: number;
      text: string;
      color: string;
      subText?: string;
      subColor?: string;
      chatBubble?: string | null;
    }> = [];
    const pad = VIEWPORT_CULL_MARGIN;

    const visibleLightningRods: Array<{ x: number; y: number }> = [];
    // Ancient Relic Red-Telegraph Trap Warning Rings
    for (const trap of this.relicTrapCircles) {
      const prog = Math.max(0, Math.min(1, 1 - trap.timer / Math.max(0.1, trap.maxTimer)));
      ctx.save();
      ctx.translate(trap.x, trap.y);
      ctx.fillStyle = 'rgba(239, 68, 68, 0.18)';
      ctx.beginPath();
      ctx.arc(0, 0, trap.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(239, 68, 68, 0.36)';
      ctx.beginPath();
      ctx.arc(0, 0, trap.radius * prog, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, trap.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (this.inSecretRealm) {
      // Secret Realm Treasure Chests & Rare Herbs
      for (const ch of this.secretRealmChests) {
        const hl = !ch.opened && Math.hypot(ch.x - this.player.x, ch.y - this.player.y) <= 95;
        drawables.push({
          sortY: ch.y,
          draw: (c) => drawSecretRealmChest(c, ch, this.worldTime, hl),
        });
        if (!ch.opened) {
          nameplates.push({
            id: `chest_${ch.id}`,
            x: ch.x,
            y: ch.y - 30,
            width: ch.name.length * 5.2 + 18,
            height: 15,
            priority: 3,
            text: `✦ ${ch.name}`,
            color: ch.kind === 'rare_herb' ? '#86efac' : '#fde047',
          });
        }
      }
    } else {
      // Hidden Ancient Relics / Caves (Di Tích / Động Phủ Cổ Tu Sĩ — culled!)
      const nearRelic = this.findNearbyReadyRelic();
      for (const rel of getZoneRelicSpots(this.zoneId)) {
        if (!isInViewport(rel.x, rel.y, camX, camY, this.viewW, this.viewH, pad)) continue;
        const resp = this.relicRespawns.get(rel.id) ?? 0;
        const hl = nearRelic?.id === rel.id;
        drawables.push({
          sortY: rel.y,
          draw: (c) => drawWorldRelicSpot(c, rel, resp, this.worldTime, hl),
        });
      }

      // Active Swirling Purple Spatial Rift (Vết Nứt Bí Cảnh — culled!)
      if (
        this.activeRift &&
        isInViewport(this.activeRift.x, this.activeRift.y, camX, camY, this.viewW, this.viewH, pad)
      ) {
        const rf = this.activeRift;
        drawables.push({
          sortY: rf.y,
          draw: (c) => drawSpatialRift(c, rf.x, rf.y, rf.timeLeft, this.worldTime),
        });
      }
    }

    for (let i = 0; !this.inSecretRealm && i < this.map.props.length; i++) {
      const prop = this.map.props[i];
      if (!isInViewport(prop.x, prop.y, camX, camY, this.viewW, this.viewH, pad)) {
        continue;
      }
      if (prop.kind === 'lightning_rod') {
        visibleLightningRods.push({ x: prop.x, y: prop.y - 57 });
      }
      const img = this.sprites.props[prop.kind];
      const bobY =
        prop.kind === 'spirit_ship'
          ? Math.sin(this.worldTime * 2.3) * 3.5
          : prop.kind === 'magnetic_boulder'
            ? Math.sin(this.worldTime * 2.8 + prop.x * 0.019) * 4.5
            : 0;
      const isSwayTree =
        prop.kind === 'peach_tree' ||
        prop.kind === 'spirit_pine' ||
        prop.kind === 'bamboo_cluster' ||
        prop.kind === 'snow_pine' ||
        prop.kind === 'weeping_willow' ||
        prop.kind === 'qi_cactus' ||
        prop.kind === 'purple_thunder_tree' ||
        prop.kind === 'golden_parasol_tree' ||
        prop.kind === 'immortal_peach_tree';

      if (prop.kind === 'dps_stele') {
        nameplates.push({
          id: 'dps_stele',
          x: prop.x,
          y: prop.y - 68,
          width: 112,
          height: 24,
          priority: 3,
          text: 'Thạch Bi Thí Luyện',
          color: '#e0f2fe',
          subText: '✦ Đánh để đo DPS',
          subColor: '#38bdf8',
        });
      }

      drawables.push({
        sortY: prop.y + (prop.sortYOffset ?? 0),
        draw: (c) => {
          if (prop.glowColor && prop.glowRadius) {
            // Fast 3-layer soft additive halo (zero per-frame createRadialGradient allocation!)
            c.save();
            c.globalCompositeOperation = 'lighter';
            c.fillStyle = prop.glowColor;
            c.globalAlpha = 0.09;
            c.beginPath();
            c.arc(prop.x, prop.y - 20 + bobY, prop.glowRadius * 0.72, 0, Math.PI * 2);
            c.fill();
            c.globalAlpha = 0.13;
            c.beginPath();
            c.arc(prop.x, prop.y - 20 + bobY, prop.glowRadius * 0.44, 0, Math.PI * 2);
            c.fill();
            c.globalAlpha = 0.18;
            c.beginPath();
            c.arc(prop.x, prop.y - 20 + bobY, prop.glowRadius * 0.22, 0, Math.PI * 2);
            c.fill();
            c.restore();
          }
          if (isSwayTree) {
            const sway = Math.sin(this.worldTime * 1.8 + prop.x * 0.017 + prop.y * 0.011) * 0.042;
            c.save();
            c.translate(Math.round(prop.x), Math.round(prop.y));
            c.transform(1, 0, sway, 1, 0, 0);
            c.drawImage(img, Math.round(-img.width / 2), Math.round(-img.height + 8));
            c.restore();
          } else {
            const steleShakeX =
              prop.kind === 'dps_stele' && this.dpsSteleShake > 0
                ? Math.sin(this.worldTime * 110) * 3.2
                : 0;
            c.drawImage(
              img,
              Math.round(prop.x - img.width / 2 + steleShakeX),
              Math.round(prop.y - img.height + 8 + bobY)
            );
            if (prop.kind === 'dps_stele' && this.dpsSteleFlash > 0) {
              c.save();
              c.globalCompositeOperation = 'lighter';
              c.fillStyle = 'rgba(224, 242, 254, 0.55)';
              c.fillRect(
                Math.round(prop.x - 14 + steleShakeX),
                Math.round(prop.y - 60),
                28,
                56
              );
              c.restore();
            }
            // Animated water ripples + Koi fish right on top of Hồ Sen!
            if (prop.kind === 'lotus_pond') {
              c.save();
              const r1 = ((this.worldTime * 12) % 24) + 6;
              const a1 = Math.max(0, 1 - r1 / 30) * 0.36;
              c.strokeStyle = `rgba(186, 230, 253, ${a1.toFixed(2)})`;
              c.lineWidth = 1;
              c.beginPath();
              c.ellipse(prop.x - 10, prop.y - 22, r1, r1 * 0.55, 0, 0, Math.PI * 2);
              c.stroke();

              const r2 = (((this.worldTime * 12) + 12) % 24) + 6;
              const a2 = Math.max(0, 1 - r2 / 30) * 0.34;
              c.strokeStyle = `rgba(186, 230, 253, ${a2.toFixed(2)})`;
              c.beginPath();
              c.ellipse(prop.x + 14, prop.y - 16, r2, r2 * 0.52, 0, 0, Math.PI * 2);
              c.stroke();
              c.restore();
              this.wildlife.drawWaterCritters(c, this.worldTime, 'pond', camX, camY, this.viewW, this.viewH);
            }
          }
        },
      });
    }

    // Gatherable Field Resources (Linh Thảo & Mỏ Linh Thạch — strictly culled!)
    const nearbyRes = this.inSecretRealm ? null : this.findNearbyReadyResource();
    for (let i = 0; !this.inSecretRealm && i < this.map.resources.length; i++) {
      const node = this.map.resources[i];
      if (!isInViewport(node.x, node.y, camX, camY, this.viewW, this.viewH, pad)) {
        continue;
      }
      const respawn = this.resourceRespawns.get(node.id) ?? 0;
      const isHighlighted = nearbyRes?.id === node.id;
      drawables.push({
        sortY: node.y,
        draw: (c) =>
          drawResourceNode(
            c,
            node.x,
            node.y,
            node.kind,
            node.accentColor,
            respawn,
            RESOURCE_RESPAWN_SECONDS,
            this.worldTime,
            isHighlighted
          ),
      });
      if (isHighlighted && respawn <= 0) {
        nameplates.push({
          id: `res_${node.id}`,
          x: node.x,
          y: node.y - 30,
          width: node.name.length * 5.2 + 22,
          height: 15,
          priority: 3,
          text: `✦ ${node.name}`,
          color: node.kind === 'spirit_herb_node' ? '#86efac' : '#7dd3fc',
        });
      }
    }

    // Stream Koi rendered on ground water layer (culled via viewport)
    if (!this.inSecretRealm) {
      drawables.push({
        sortY: 0,
        draw: (c) => {
          this.wildlife.drawWaterCritters(c, this.worldTime, 'stream', camX, camY, this.viewW, this.viewH);
        },
      });
    }

    // Grounded Ambient Wildlife (including Zone 5 Linh Hồ Lôi Điện & perched Zone 6 Quạ Đêm)
    for (const cr of this.inSecretRealm ? [] : this.wildlife.critters) {
      if (
        cr.kind === 'koi' ||
        cr.kind === 'butterfly' ||
        cr.kind === 'fire_bird' ||
        cr.kind === 'venom_dragonfly' ||
        cr.kind === 'thunder_eagle' ||
        cr.kind === 'ghost_butterfly' ||
        cr.kind === 'mini_golden_phoenix' ||
        cr.kind === 'golden_crane'
      ) {
        continue;
      }
      if ((cr.kind === 'crane' || cr.kind === 'night_crow') && cr.state === 'fly') continue;
      if (!isInViewport(cr.x, cr.y, camX, camY, this.viewW, this.viewH, pad)) {
        continue;
      }
      drawables.push({
        sortY: cr.y,
        draw: (c) => this.wildlife.drawGroundCritter(c, cr, this.worldTime),
      });
    }

    // NPCs
    for (const npc of this.inSecretRealm ? [] : this.zoneConfig.npcs) {
      if (
        npc.x < camX - pad ||
        npc.x > camX + this.viewW + pad ||
        npc.y < camY - pad ||
        npc.y > camY + this.viewH + pad
      ) {
        continue;
      }
      drawables.push({
        sortY: npc.y,
        draw: (c) => this.drawNpc(c, npc),
      });
      const hasClaimable = npc.role === 'elder' && this.quests.some((q) => q.completed && !q.claimed);
      const badgeColor =
        npc.role === 'boatman'
          ? '#38bdf8'
          : npc.role === 'sect_master'
            ? '#facc15'
            : hasClaimable
              ? '#facc15'
              : '#5eead4';
      const badgeText =
        npc.role === 'boatman'
          ? '✦ Bến Linh Chu'
          : npc.role === 'sect_master'
            ? '✦ Môn Phái & Tẩy Tủy'
            : npc.role === 'elder'
              ? hasClaimable
                ? '★ Nhận Thưởng'
                : '✦ Nhiệm Vụ'
              : '✦ Đan Dược';
      nameplates.push({
        id: `npc_${npc.id}`,
        x: npc.x,
        y: npc.y - 36,
        width: Math.max(npc.name.length, badgeText.length) * 5.2 + 12,
        height: 24,
        priority: 3,
        text: npc.name,
        color: '#ffffff',
        subText: badgeText,
        subColor: badgeColor,
      });
    }

    // Monsters & World Boss
    for (const e of this.enemies) {
      if (!e.alive) continue;
      if (
        e.x < camX - pad ||
        e.x > camX + this.viewW + pad ||
        e.y < camY - pad ||
        e.y > camY + this.viewH + pad
      ) {
        continue;
      }
      drawables.push({
        sortY: e.y,
        draw: (c) => this.drawEnemy(c, e),
      });
      const showHpBar = e.isBoss || e.isElite || e.hp < e.maxHp || e.damagedRevealTimer > 0;
      const by = Math.round(e.y - (e.isBoss ? 68 : 37));
      const nameColor = e.isHeartDemon
        ? '#e879f9'
        : e.isBoss
          ? '#fca5a5'
          : e.isElite
            ? '#fde047'
            : e.archetype === 'ranged'
              ? '#a7f3d0'
              : '#e2e8f0';
      nameplates.push({
        id: `enemy_${e.id}`,
        x: e.x,
        y: showHpBar ? by - 6 : by,
        width: e.name.length * 5.1 + 12,
        height: 15,
        priority: e.isBoss || e.isHeartDemon ? 4 : e.isElite ? 3 : 1,
        text: e.name,
        color: nameColor,
      });
    }

    // 7 Online Cultivators from NetworkManager
    for (const r of this.inSecretRealm ? [] : this.network.getRemotePlayers()) {
      if (r.respawnTimer > 0) continue;
      if (
        r.x < camX - pad ||
        r.x > camX + this.viewW + pad ||
        r.y < camY - pad ||
        r.y > camY + this.viewH + pad
      ) {
        continue;
      }
      drawables.push({
        sortY: r.y,
        draw: (c) => this.drawRemotePlayer(c, r),
      });
      const rRealm = getRealmConfig(r.realmLevel);
      const rHoverY = r.animState === 'meditate' ? -9 + Math.sin(this.worldTime * 3.4) * 2.4 : 0;
      const label = `[${r.realmName ?? rRealm.shortName}] ${r.name}`;
      nameplates.push({
        id: `bot_${r.id}`,
        x: r.x,
        y: r.y - 46 + rHoverY,
        width: label.length * 5.1 + 12,
        height: 15,
        priority: 2,
        text: label,
        color: r.pvpMode === 'pk' ? '#fda4af' : '#7dd3fc',
        chatBubble: r.chatBubble,
      });
    }

    // Active Bagua Formation 4 Corner Flags (Y-sorted with world!)
    if (this.activeFormation) {
      const f = this.activeFormation;
      const flagFade = Math.min(1, f.duration / 0.65);
      for (const corner of f.flagCorners) {
        drawables.push({
          sortY: corner.y,
          draw: (c) => drawFormationFlag(c, corner.x, corner.y, f.mode, this.worldTime, flagFade),
        });
      }
    }

    // Companion Spirit Pet (Tiểu Thanh Long / Cửu Vĩ Linh Hồ)
    drawables.push({
      sortY: this.pet.y,
      draw: (c) => drawCompanionPet(c, this.pet, this.worldTime),
    });

    // Local Player Cultivator
    drawables.push({
      sortY: this.player.y,
      draw: (c) => this.drawLocalPlayer(c),
    });
    const pRealm = getRealmConfig(this.realmLevel);
    const totalPlayerElev = Math.round(this.player.flyHeight + this.ascensionElevation);
    const pHoverY =
      this.player.animState === 'meditate' || this.player.animState === 'tribulation'
        ? -9 - Math.round(this.ascensionElevation) + Math.sin(this.worldTime * 3.4) * 2.4
        : -totalPlayerElev;
    const pLabel = this.hasAscended
      ? `[Tán Tiên] ${this.player.name}`
      : `[${pRealm.shortName}] ${this.player.name}`;
    nameplates.push({
      id: 'local_player',
      x: this.player.x,
      y: this.player.y - 46 + pHoverY,
      width: pLabel.length * 5.2 + 12,
      height: 15,
      priority: 5,
      text: pLabel,
      color: this.hasAscended ? '#fde047' : '#fef08a',
      chatBubble: this.player.chatBubble,
    });

    drawables.sort((a, b) => a.sortY - b.sortY);
    for (let i = 0; i < drawables.length; i++) {
      drawables[i].draw(ctx);
    }

    // 7a. Paired Cột Dẫn Lôi (Lightning Rod) crackling electric arcs connecting nearby rods (strictly culled!)
    if (visibleLightningRods.length >= 2) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const segPhase = Math.floor(this.worldTime * 14);
      for (let i = 0; i < visibleLightningRods.length; i++) {
        const a = visibleLightningRods[i];
        for (let j = i + 1; j < visibleLightningRods.length; j++) {
          const b = visibleLightningRods[j];
          const d = Math.hypot(b.x - a.x, b.y - a.y);
          if (d < 80 || d > 315) continue;
          const pulse = 0.55 + Math.sin(this.worldTime * 11 + i * 2.1 + j) * 0.35;
          const steps = 6;
          const nx = -(b.y - a.y) / d;
          const ny = (b.x - a.x) / d;
          ctx.strokeStyle = `rgba(139, 92, 246, ${(pulse * 0.72).toFixed(2)})`;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          for (let s = 1; s < steps; s++) {
            const t = s / steps;
            const jitter = Math.sin(segPhase * 1.9 + s * 3.7 + i + j) * 8;
            ctx.lineTo(a.x + (b.x - a.x) * t + nx * jitter, a.y + (b.y - a.y) * t + ny * jitter);
          }
          ctx.lineTo(b.x, b.y);
          ctx.stroke();

          ctx.strokeStyle = `rgba(103, 232, 249, ${(pulse * 0.95).toFixed(2)})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // 7b. Sky Ambient Wildlife (Soaring Tiên Hạc, Bướm, Hỏa Tước, Chuồn Chuồn Độc, Lôi Ưng, Quạ Đêm, Bướm U Hỏa — culled!)
    this.wildlife.drawSkyCritters(ctx, this.worldTime, camX, camY, this.viewW, this.viewH);

    // 8. Flying Swords, Thunder Orbs, Talisman Seals, Pet Orbs, Fireballs, Poison Spit & Blade Waves (culled!)
    this.renderProjectiles(ctx, camX, camY);

    // 9. Foreground Additive VFX (Crescent Slashes, Giant Falling Swords, Lightning, Damage Pops)
    this.vfx.renderForegroundEffects(ctx, this.sprites.giantSword);

    // 9a. Heavenly Tribulation Overhead Swirling Thunderclouds (Kiếp Vân) & Golden Ascension Pillar!
    if (this.tribulationSkyIntensity > 0.02) {
      drawTribulationClouds(ctx, this.player.x, this.player.y, this.worldTime, this.tribulationSkyIntensity);
    }
    if (this.ascensionPillarTimer > 0) {
      drawAscensionPillar(
        ctx,
        this.player.x,
        this.player.y,
        this.ascensionPillarTimer / 1.65,
        this.ascensionPillarColor
      );
    }

    // 9b. De-overlapped Clean Dark-Backdrop Nameplates & Chat Bubbles!
    const resolvedY = resolveNameplateOffsets(nameplates);
    for (const np of nameplates) {
      const ny = resolvedY.get(np.id) ?? np.y;
      if (np.subText && np.subColor) {
        this.drawNameTag(ctx, np.x, ny - 11, np.subText, np.subColor);
      }
      this.drawNameTag(ctx, np.x, ny, np.text, np.color);
      if (np.chatBubble) {
        this.drawChatBubble(ctx, np.x, ny - 14, np.chatBubble);
      }
    }

    ctx.restore();

    // 10. Screen-Space Zone Ambient Particles (petals / bamboo / embers / snow / sandstorm / poison_mist / thunder_clouds / ghost_mist!)
    const activeTheme =
      this.phase === 'title' || this.phase === 'sect_select'
        ? this.zoneConfig.defaultAmbient
        : getRegionAt(this.player.x, this.player.y, this.zoneId).ambient;
    this.renderAmbientParticles(ctx, activeTheme);

    // 10b. Very Subtle Zone Color-Grading Tint & Zone 7 Diagonal Golden Sunbeams
    if (this.zoneConfig.zoneTintColor) {
      ctx.save();
      ctx.fillStyle = this.zoneConfig.zoneTintColor;
      ctx.fillRect(0, 0, this.viewW, this.viewH);
      ctx.restore();
    }
    if (this.zoneId === 'dang_tien_dai' && this.tribulationSkyIntensity < 0.35) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const rayFade = (1 - this.tribulationSkyIntensity * 2.5) * 0.085;
      for (let k = 0; k < 3; k++) {
        const bx = this.viewW * (0.18 + k * 0.32) + Math.sin(this.worldTime * 0.4 + k) * 26;
        const grad = ctx.createLinearGradient(bx, 0, bx - 110, this.viewH);
        grad.addColorStop(0, `rgba(254, 240, 138, ${(rayFade * 1.4).toFixed(3)})`);
        grad.addColorStop(0.65, `rgba(250, 204, 21, ${(rayFade * 0.55).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(250, 204, 21, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(bx - 38, 0);
        ctx.lineTo(bx + 42, 0);
        ctx.lineTo(bx - 75, this.viewH);
        ctx.lineTo(bx - 165, this.viewH);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 10c. Zone 5 Occasional Subtle Peripheral Edge Lightning Shimmer (non-blinding!)
    if (this.edgeLightningAlpha > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const edgeW = Math.round(this.viewW * 0.16);
      const grad =
        this.edgeLightningSide === 0
          ? ctx.createLinearGradient(0, 0, edgeW, 0)
          : ctx.createLinearGradient(this.viewW, 0, this.viewW - edgeW, 0);
      grad.addColorStop(0, `rgba(167, 139, 250, ${this.edgeLightningAlpha.toFixed(3)})`);
      grad.addColorStop(0.5, `rgba(56, 189, 248, ${(this.edgeLightningAlpha * 0.45).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(this.edgeLightningSide === 0 ? 0 : this.viewW - edgeW, 0, edgeW, this.viewH);
      ctx.restore();
    }

    // 11. Screen-Space Heavenly Tribulation Dark Sky Veil & Lightning Strike Flash
    if (this.tribulationSkyIntensity > 0.02) {
      ctx.save();
      ctx.fillStyle = `rgba(12, 6, 28, ${(this.tribulationSkyIntensity * 0.42).toFixed(3)})`;
      ctx.fillRect(0, 0, this.viewW, this.viewH);
      ctx.restore();
    }
    if (this.tribulationFlashAlpha > 0.01) {
      ctx.save();
      ctx.fillStyle = `rgba(246, 242, 255, ${(this.tribulationFlashAlpha * 0.55).toFixed(3)})`;
      ctx.fillRect(0, 0, this.viewW, this.viewH);
      ctx.restore();
    }
  }

  private renderAmbientParticles(ctx: CanvasRenderingContext2D, theme: AmbientParticleTheme): void {
    ctx.save();
    for (let i = 0; i < this.ambientParticles.length; i++) {
      const pt = this.ambientParticles[i];
      if (theme === 'petals') {
        const isFirefly = i % 3 === 0;
        ctx.globalAlpha = isFirefly ? 0.45 + Math.sin(pt.phase * 2) * 0.35 : pt.alpha * 0.72;
        ctx.fillStyle = isFirefly ? '#fef08a' : i % 2 === 0 ? '#fbcfe8' : '#f9a8d4';
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), Math.ceil(pt.size), Math.ceil(pt.size * 0.8));
      } else if (theme === 'bamboo') {
        ctx.globalAlpha = pt.alpha * 0.75;
        ctx.fillStyle = i % 2 === 0 ? '#4ade80' : '#86efac';
        ctx.save();
        ctx.translate(Math.round(pt.x), Math.round(pt.y));
        ctx.rotate(-0.65 + Math.sin(pt.phase) * 0.25);
        ctx.fillRect(-3, -1, 6, 2);
        ctx.restore();
      } else if (theme === 'embers') {
        ctx.globalAlpha = pt.alpha * 0.8;
        ctx.fillStyle = i % 2 === 0 ? '#fb7185' : '#facc15';
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 2, 2);
      } else if (theme === 'sandstorm') {
        const isSpark = i % 4 === 0;
        ctx.globalAlpha = isSpark ? 0.85 : pt.alpha * 0.6;
        ctx.fillStyle = isSpark ? (i % 8 === 0 ? '#facc15' : '#fb923c') : '#fdba74';
        if (isSpark) {
          ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 2, 2);
        } else {
          ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 7, 1);
        }
      } else if (theme === 'poison_mist') {
        const isFly = i % 3 === 0;
        ctx.globalAlpha = isFly ? 0.55 + Math.sin(pt.phase * 2.4) * 0.35 : pt.alpha * 0.24;
        ctx.fillStyle = isFly ? '#bef264' : '#22c55e';
        if (isFly) {
          ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 2, 2);
        } else {
          ctx.beginPath();
          ctx.arc(Math.round(pt.x), Math.round(pt.y), 9 + (i % 5) * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (theme === 'thunder_clouds') {
        const isSpark = i % 4 === 0;
        if (isSpark) {
          ctx.globalAlpha = 0.55 + Math.sin(pt.phase * 4.5) * 0.38;
          ctx.fillStyle = i % 8 === 0 ? '#67e8f9' : '#c084fc';
          ctx.fillRect(Math.round(pt.x), Math.round(pt.y), 2, 2);
        } else {
          ctx.globalAlpha = pt.alpha * 0.17;
          ctx.fillStyle = '#c4b5fd';
          ctx.beginPath();
          ctx.ellipse(Math.round(pt.x), Math.round(pt.y), 18 + (i % 4) * 6, 6 + (i % 3) * 2, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (theme === 'ghost_mist') {
        // Translucent white drifting mist + flickering eerie blue Ma Trơi (Quỷ Hỏa) wisps!
        const isWillOWisp = i % 3 === 0;
        if (isWillOWisp) {
          const flick = 0.48 + Math.sin(pt.phase * 3.6 + this.worldTime * 3) * 0.38;
          ctx.globalAlpha = flick;
          ctx.fillStyle = i % 6 === 0 ? '#38bdf8' : '#2dd4bf';
          ctx.beginPath();
          ctx.arc(Math.round(pt.x), Math.round(pt.y), 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#e0f2fe';
          ctx.fillRect(Math.round(pt.x) - 1, Math.round(pt.y) - 1, 2, 2);
        } else {
          ctx.globalAlpha = pt.alpha * 0.16;
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.ellipse(Math.round(pt.x), Math.round(pt.y), 16 + (i % 4) * 5, 7 + (i % 3) * 2, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (theme === 'golden_ascension') {
        // Rising luminous golden light motes ascending from the golden cloud sea!
        const shimmer = 0.55 + Math.sin(pt.phase * 3.5 + this.worldTime * 2.6) * 0.4;
        ctx.globalAlpha = shimmer;
        ctx.fillStyle = i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? '#fef08a' : '#facc15';
        const s = Math.max(2, Math.ceil(pt.size));
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), s, s);
        if (i % 4 === 0) {
          ctx.globalAlpha = shimmer * 0.35;
          ctx.fillRect(Math.round(pt.x) - 1, Math.round(pt.y) + s, s + 2, s * 2);
        }
      } else if (theme === 'celestial_starlight') {
        // Twinkling cosmic starlight motes & translucent lavender-cyan celestial clouds
        const isNebula = i % 5 === 0;
        if (isNebula) {
          ctx.globalAlpha = pt.alpha * 0.14;
          ctx.fillStyle = i % 10 === 0 ? '#c084fc' : '#7dd3fc';
          ctx.beginPath();
          ctx.ellipse(Math.round(pt.x), Math.round(pt.y), 20 + (i % 4) * 5, 7 + (i % 3) * 2, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const tw = 0.45 + Math.sin(pt.phase * 4.2 + this.worldTime * 3.2) * 0.45;
          ctx.globalAlpha = tw;
          ctx.fillStyle = i % 3 === 0 ? '#fef08a' : i % 2 === 0 ? '#7dd3fc' : '#e9d5ff';
          const sx = Math.round(pt.x);
          const sy = Math.round(pt.y);
          ctx.fillRect(sx, sy, 2, 2);
          if (i % 6 === 0) {
            ctx.fillRect(sx - 1, sy, 4, 1);
            ctx.fillRect(sx, sy - 1, 1, 4);
          }
        }
      } else {
        // snow
        ctx.globalAlpha = pt.alpha * 0.88;
        ctx.fillStyle = i % 3 === 0 ? '#bae6fd' : '#ffffff';
        const s = Math.ceil(pt.size);
        ctx.fillRect(Math.round(pt.x), Math.round(pt.y), s, s);
      }
    }
    ctx.restore();
  }

  private renderVisibleTiles(ctx: CanvasRenderingContext2D, camX: number, camY: number): void {
    const startC = Math.max(0, Math.floor(camX / TILE_SIZE));
    const endC = Math.min(this.map.cols - 1, Math.ceil((camX + this.viewW) / TILE_SIZE));
    const startR = Math.max(0, Math.floor(camY / TILE_SIZE));
    const endR = Math.min(this.map.rows - 1, Math.ceil((camY + this.viewH) / TILE_SIZE));
    const waterFrame = Math.floor(this.worldTime * 3) % 2 === 1;
    const cloudFrame = Math.floor(this.worldTime * 2) % 2 === 1;
    const lavaFrame = Math.floor(this.worldTime * 2.6) % 2 === 1;
    const poisonFrame = Math.floor(this.worldTime * 2.2) % 2 === 1;
    const thunderFrame = Math.floor(this.worldTime * 4.2) % 2 === 1;
    const vongXuyenFrame = Math.floor(this.worldTime * 2.4) % 2 === 1;
    const goldCloudFrame = Math.floor(this.worldTime * 1.9) % 2 === 1;
    const starryFrame = Math.floor(this.worldTime * 2.1) % 2 === 1;
    const rainbowFrame = Math.floor(this.worldTime * 3.0) % 2 === 1;

    for (let r = startR; r <= endR; r++) {
      const rowOff = r * this.map.cols;
      const py = r * TILE_SIZE;
      for (let c = startC; c <= endC; c++) {
        const idx = rowOff + c;
        const tileId = this.map.tiles[idx];
        const img =
          tileId === TILE_WATER && waterFrame
            ? this.sprites.waterAlt
            : tileId === TILE_CLOUD_WATER && cloudFrame
              ? this.sprites.cloudWaterAlt
              : tileId === TILE_LAVA && lavaFrame
                ? this.sprites.lavaAlt
                : tileId === TILE_POISON_WATER && poisonFrame
                  ? this.sprites.poisonWaterAlt
                  : tileId === TILE_THUNDER_CRACK && thunderFrame
                    ? this.sprites.thunderCrackAlt
                    : tileId === TILE_VONG_XUYEN && vongXuyenFrame
                      ? this.sprites.vongXuyenAlt
                      : tileId === TILE_GOLD_CLOUD_SEA && goldCloudFrame
                        ? this.sprites.goldCloudAlt
                        : tileId === TILE_STARRY_VOID && starryFrame
                          ? this.sprites.starryVoidAlt
                          : tileId === TILE_RAINBOW_BRIDGE && rainbowFrame
                            ? this.sprites.rainbowBridgeAlt
                            : this.sprites.tiles[tileId] ?? this.sprites.tiles[0];
        const px = c * TILE_SIZE;
        ctx.drawImage(img, px, py);

        // Draw crisp outer bridge balustrades ONLY along true chasm/river edges (never stacked inside the deck!)
        if (tileId === 32 || tileId === 39) {
          const isThunderBridge = tileId === 32;
          const railBase = isThunderBridge ? '#b45309' : '#0f766e';
          const railHi = isThunderBridge ? '#fde047' : '#5eead4';
          const upTile = r > 0 ? this.map.tiles[(r - 1) * this.map.cols + c] : tileId;
          const downTile = r < this.map.rows - 1 ? this.map.tiles[(r + 1) * this.map.cols + c] : tileId;
          const leftTile = c > 0 ? this.map.tiles[rowOff + c - 1] : tileId;
          const rightTile = c < this.map.cols - 1 ? this.map.tiles[rowOff + c + 1] : tileId;
          if (upTile === 31 || upTile === 38) {
            ctx.fillStyle = railBase;
            ctx.fillRect(px, py, TILE_SIZE, 4);
            ctx.fillStyle = railHi;
            ctx.fillRect(px + 4, py + 1, 10, 1);
            ctx.fillRect(px + 18, py + 1, 10, 1);
          }
          if (downTile === 31 || downTile === 38) {
            ctx.fillStyle = railBase;
            ctx.fillRect(px, py + TILE_SIZE - 4, TILE_SIZE, 4);
            ctx.fillStyle = railHi;
            ctx.fillRect(px + 4, py + TILE_SIZE - 2, 10, 1);
            ctx.fillRect(px + 18, py + TILE_SIZE - 2, 10, 1);
          }
          if (leftTile === 31 || leftTile === 38) {
            ctx.fillStyle = railBase;
            ctx.fillRect(px, py, 4, TILE_SIZE);
            ctx.fillStyle = railHi;
            ctx.fillRect(px + 1, py + 4, 1, 10);
          }
          if (rightTile === 31 || rightTile === 38) {
            ctx.fillStyle = railBase;
            ctx.fillRect(px + TILE_SIZE - 4, py, 4, TILE_SIZE);
            ctx.fillStyle = railHi;
            ctx.fillRect(px + TILE_SIZE - 2, py + 4, 1, 10);
          }
        }

        const decalId = this.map.decals[idx];
        if (decalId > 0) {
          const dImg = this.sprites.decals[decalId];
          if (dImg) ctx.drawImage(dImg, px, py);
        }
      }
    }
  }

  private renderBossAltarFormation(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    ctx.translate(this.zoneConfig.bossAltarCenter.x, this.zoneConfig.bossAltarCenter.y);
    ctx.scale(1, 0.72);
    ctx.globalAlpha = 0.42 + Math.sin(this.worldTime * 2.5) * 0.12;
    ctx.strokeStyle = this.zoneConfig.bossAltarColor;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 148, 0, Math.PI * 2);
    ctx.stroke();

    ctx.rotate(this.worldTime * 0.35);
    ctx.strokeStyle = this.zoneConfig.bossAltarAccent;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const px = Math.cos(a) * 130;
      const py = Math.sin(a) * 130;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }

  private renderGroundIndicators(ctx: CanvasRenderingContext2D, camX: number, camY: number): void {
    // Auto-Aim Lock-On Reticle under nearest hostile target
    if (this.phase === 'playing') {
      const locked = this.findNearestHostileEnemy(350);
      if (locked) {
        ctx.save();
        ctx.translate(Math.round(locked.x), Math.round(locked.y));
        ctx.scale(1, 0.65);
        ctx.strokeStyle = '#facc15';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.arc(0, 0, locked.radius + 9 + Math.sin(this.worldTime * 8) * 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Short directional lunge warning indicator for Melee mobs winding up (culled)
    for (const e of this.enemies) {
      if (!e.alive || e.isBoss || e.combatPhase !== 'windup' || e.windupTimer <= 0) continue;
      if (!isInViewport(e.x, e.y, camX, camY, this.viewW, this.viewH, VIEWPORT_CULL_MARGIN)) continue;
      const prog = Math.max(0, Math.min(1, 1 - e.windupTimer / Math.max(0.1, e.windupDuration)));
      ctx.save();
      ctx.translate(Math.round(e.x), Math.round(e.y));
      ctx.rotate(e.attackAngle);
      ctx.fillStyle = `rgba(251, 146, 60, ${0.18 + prog * 0.28})`;
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(54 * (0.45 + prog * 0.55), -16);
      ctx.lineTo(54 * (0.45 + prog * 0.55), 16);
      ctx.lineTo(0, 10);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(253, 186, 116, 0.78)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    // Glowing Red Boss Ground Telegraphs (Circle, Nova, Line, Cone — culled!)
    for (const h of this.bossTelegraphs) {
      if (!isInViewport(h.x, h.y, camX, camY, this.viewW, this.viewH, VIEWPORT_CULL_MARGIN + 120)) continue;
      const progress = Math.max(0, Math.min(1, 1 - h.timer / Math.max(0.1, h.maxTimer)));
      const pulse = 0.72 + Math.sin(this.worldTime * 22) * 0.28;
      ctx.save();

      if (h.shape === 'circle' || h.shape === 'nova') {
        ctx.translate(Math.round(h.x), Math.round(h.y));
        ctx.scale(1, 0.72);
        // Outer red danger zone
        ctx.fillStyle = h.shape === 'nova' ? 'rgba(220, 38, 38, 0.22)' : 'rgba(239, 68, 68, 0.24)';
        ctx.beginPath();
        ctx.arc(0, 0, h.radius, 0, Math.PI * 2);
        ctx.fill();

        // Inner expanding red charge fill (0% -> 100%)
        ctx.fillStyle = `rgba(239, 68, 68, ${0.26 + progress * 0.34})`;
        ctx.beginPath();
        ctx.arc(0, 0, h.radius * progress, 0, Math.PI * 2);
        ctx.fill();

        // Bright outer warning rim + inner expanding pulse ring
        ctx.strokeStyle = `rgba(251, 113, 133, ${pulse})`;
        ctx.lineWidth = h.shape === 'nova' ? 3 : 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, h.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(0, 0, Math.max(4, h.radius * progress), 0, Math.PI * 2);
        ctx.stroke();
      } else if (h.shape === 'line') {
        ctx.translate(Math.round(h.x), Math.round(h.y));
        ctx.rotate(h.angle);
        const halfW = h.width * 0.5;
        // Full danger corridor
        ctx.fillStyle = 'rgba(239, 68, 68, 0.24)';
        ctx.fillRect(0, -halfW, h.length, h.width);
        // Inner sweeping red progress bar
        ctx.fillStyle = `rgba(239, 68, 68, ${0.28 + progress * 0.36})`;
        ctx.fillRect(0, -halfW, h.length * progress, h.width);
        // Glowing red border
        ctx.strokeStyle = `rgba(251, 113, 133, ${pulse})`;
        ctx.lineWidth = 2.2;
        ctx.strokeRect(0, -halfW, h.length, h.width);
        // Leading gold charge bar
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(Math.max(0, h.length * progress - 3), -halfW, 3, h.width);
      } else if (h.shape === 'cone') {
        ctx.translate(Math.round(h.x), Math.round(h.y));
        // Full red cone sector
        ctx.fillStyle = 'rgba(239, 68, 68, 0.24)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, h.length, h.angle - h.width, h.angle + h.width);
        ctx.closePath();
        ctx.fill();

        // Inner expanding red sector
        ctx.fillStyle = `rgba(239, 68, 68, ${0.28 + progress * 0.36})`;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, h.length * progress, h.angle - h.width, h.angle + h.width);
        ctx.closePath();
        ctx.fill();

        // Glowing crimson rim
        ctx.strokeStyle = `rgba(251, 113, 133, ${pulse})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, h.length, h.angle - h.width, h.angle + h.width);
        ctx.closePath();
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  private renderDrops(ctx: CanvasRenderingContext2D, camX: number, camY: number): void {
    for (const d of this.drops) {
      if (!isInViewport(d.x, d.y, camX, camY, this.viewW, this.viewH, VIEWPORT_CULL_MARGIN)) continue;
      const bob = Math.sin(this.worldTime * 6 + d.id) * 2.5;
      const x = Math.round(d.x);
      const y = Math.round(d.y + bob);
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.beginPath();
      ctx.ellipse(x, d.y + 3, 5, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      if (d.kind === 'tuvi') {
        ctx.fillStyle = '#2dd4bf';
        ctx.fillRect(x - 4, y - 4, 8, 8);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x - 2, y - 2, 4, 4);
      } else {
        ctx.translate(x, y);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = '#f59e0b';
        ctx.fillRect(-4, -4, 8, 8);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(-2, -2, 4, 4);
      }
      ctx.restore();
    }
  }

  private drawLocalPlayer(ctx: CanvasRenderingContext2D): void {
    const p = this.player;
    // Nguyên Anh Xuất Khiếu: renders glowing miniature Chibi Spirit flying rapidly!
    if (this.nascentSoulActive) {
      drawNascentSoulSpirit(ctx, p.x, p.y, this.worldTime, Math.max(0, this.nascentSoulTimer / NASCENT_SOUL_DURATION));
      return;
    }

    const appearance = getAppearanceForSect(
      this.sectId,
      this.realmLevel,
      undefined,
      undefined,
      this.cosmetics
    );
    if (this.kimDanGrade && this.realmLevel >= 2) {
      appearance.auraPrimary = KIM_DAN_GRADES[this.kimDanGrade].auraColor;
      appearance.auraSecondary = KIM_DAN_GRADES[this.kimDanGrade].secondaryColor;
    }
    const actionProgress =
      p.animDuration > 0 && p.animTimer > 0
        ? Math.max(0, Math.min(1, 1 - p.animTimer / p.animDuration))
        : 0;

    // 0. Hóa Thần+ Realm Suppression Pressure Aura beneath feet (Uy Áp Cảnh Giới)
    if (hasRealmSuppressionAura(this.realmLevel, this.hasAscended)) {
      drawRealmSuppressionRing(ctx, p.x, p.y, this.worldTime, appearance.auraPrimary);
    }

    // 1. Towering Semi-Transparent Dharma Avatar (Pháp Tướng Thiên Địa) — unlocked at Hóa Thần+ / Tán Tiên!
    if (p.domainTimer > 0 && hasDharmaAvatarUnlocked(this.realmLevel, this.hasAscended)) {
      const dharmaAlpha = Math.min(1, p.domainTimer / 0.55);
      const swingProg = p.dharmaSwingTimer > 0 ? Math.max(0, Math.min(1, 1 - p.dharmaSwingTimer / 0.38)) : 0;
      drawDharmaAvatar(
        ctx,
        p.x,
        p.y - p.flyHeight,
        this.sectId,
        this.worldTime,
        dharmaAlpha,
        p.aimAngle,
        swingProg,
        p.dharmaSwingStep
      );
    }

    // 2. Flying Sect Artifact beneath feet when Ngự Kiếm Phi Hành is active
    if (p.flyHeight > 1) {
      drawFlyingArtifact(ctx, p.x, p.y, p.flyHeight, p.aimAngle, this.sectId, this.worldTime);
    }

    // 3. Cultivator Character (arms, sleeves, hair physics, cloak, realm evolution, meditation intact!)
    this.charRenderer.drawCultivator(ctx, {
      x: p.x,
      y: p.y,
      facing: p.facing,
      animState: p.animState,
      vx: p.vx,
      vy: p.vy,
      time: this.worldTime,
      comboStep: p.comboStep,
      actionProgress,
      aimAngle: p.aimAngle,
      hitFlash: p.hitFlashTimer > 0,
      appearance,
      motion: this.localMotion,
      flyingSwordSprite: this.sprites.flyingSword,
      elevationY: p.flyHeight + this.ascensionElevation,
      hasImmortalHalo: this.hasAscended,
      isAwakened: p.domainTimer > 0,
    });

    // 3b. Vivid multi-vortex fire cyclone column when Đao Tu casts Toàn Phong Hỏa Đao!
    if (p.whirlwindTimer > 0) {
      drawFireCyclone(
        ctx,
        p.x,
        p.y - p.flyHeight,
        this.worldTime,
        Math.min(1, p.whirlwindTimer / 0.25)
      );
    }

    // 4. Defensive Shields & Protective Tribulation Barrier
    if (p.shieldHp > 0 && p.maxShieldHp > 0) {
      drawQiShield(ctx, p.x, p.y - p.flyHeight, this.worldTime, p.shieldHp / p.maxShieldHp);
    }
    if (p.goldenBellTimer > 0) {
      drawGoldenBellShield(ctx, p.x, p.y - p.flyHeight, this.worldTime, p.goldenBellTimer / GOLDEN_BELL_DURATION);
    }
    if (p.animState === 'tribulation') {
      drawTribulationBarrier(ctx, p.x, p.y, this.worldTime, this.tribulationImpactPulse);
    }
    if (this.playerRootTimer > 0) {
      drawSpectralChainRoot(ctx, p.x, p.y - p.flyHeight, this.worldTime, this.playerRootTimer);
    }
  }

  private drawRemotePlayer(ctx: CanvasRenderingContext2D, r: RemotePlayerState): void {
    const appearance = getAppearanceForCultivator(r.robeTheme, r.realmLevel, undefined, r.sectId, r.realmName);
    const motion = this.getOrCreateRemoteMotion(r);
    const aimAngle = r.lastSkillTarget
      ? Math.atan2(r.lastSkillTarget.y - r.y, r.lastSkillTarget.x - r.x)
      : Math.hypot(r.vx, r.vy) > 5
        ? Math.atan2(r.vy, r.vx)
        : Math.PI * 0.5;

    this.charRenderer.drawCultivator(ctx, {
      x: r.x,
      y: r.y,
      facing: r.facing,
      animState: r.animState,
      vx: r.vx,
      vy: r.vy,
      time: this.worldTime + r.x * 0.005,
      comboStep: ((r.lastSkillSeq % 3) as 0 | 1 | 2),
      actionProgress: (this.worldTime * 3.2) % 1,
      aimAngle,
      hitFlash: false,
      appearance,
      motion,
      flyingSwordSprite: this.sprites.flyingSword,
      hasImmortalHalo: Boolean(r.realmName && r.realmName.includes('Tán Tiên')),
    });
  }

  private drawNpc(ctx: CanvasRenderingContext2D, npc: WorldNpc): void {
    const frames = this.sprites.npcs[npc.role];
    const sprite = frames[Math.floor(this.worldTime * 2) % 2];

    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.beginPath();
    ctx.ellipse(npc.x, npc.y + 1, 13, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.drawImage(sprite.normal, Math.round(npc.x - sprite.w / 2), Math.round(npc.y - sprite.h + 5));
  }

  private drawEnemy(ctx: CanvasRenderingContext2D, e: WorldEnemy): void {
    const frames = this.sprites.enemies[e.kind];
    const animRate = e.isBoss ? 3.5 : e.combatPhase === 'move' ? 6.5 : 3.2;
    const sprite = frames[Math.floor(this.worldTime * animRate + e.homeX) % 2];
    const img = e.hitFlashTimer > 0 ? sprite.flash : sprite.normal;

    // Boss resists knockback and shudders sharply in place when struck!
    const shudderX = e.isBoss && e.hitShakeTimer > 0 ? Math.sin(this.worldTime * 95) * 3.2 : 0;

    // Dynamic mob movement & pre-attack posture animations
    let scaleX = 1;
    let scaleY = 1;
    let hopY = 0;
    if (!e.isBoss) {
      if (e.kind === 'ghost_mage') {
        // U Hồn Pháp Sư continuously hovers eerily above the ground!
        hopY = -7 + Math.sin(this.worldTime * 4.2 + e.homeX) * 3.5;
      } else if (e.combatPhase === 'move') {
        hopY = -Math.abs(Math.sin(this.worldTime * 11 + e.homeX)) * 3.2;
      } else if (e.combatPhase === 'windup') {
        // Melee crouch & coil back before pounce!
        scaleX = 1.15;
        scaleY = 0.84;
        hopY = 2;
      } else if (e.combatPhase === 'lunge') {
        // Forward pounce stretch!
        scaleX = 1.2;
        scaleY = 0.88;
        hopY = -4;
      } else if (e.combatPhase === 'charge') {
        // Ranged caster levitation & pulse while charging orb!
        hopY = -3 + Math.sin(this.worldTime * 18) * 1.4;
      }
    } else if (e.bossRoarTimer > 0) {
      const roarPulse = 1 + Math.sin(this.worldTime * 28) * 0.06;
      scaleX = roarPulse;
      scaleY = roarPulse;
    }

    // Ground shadow
    ctx.fillStyle = 'rgba(0,0,0,0.38)';
    ctx.beginPath();
    ctx.ellipse(e.x, e.y + 2, e.radius * 0.9, e.radius * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();

    if (e.isBoss || e.isHeartDemon || e.isElite) {
      ctx.save();
      ctx.translate(Math.round(e.x), Math.round(e.y));
      ctx.scale(1, 0.65);
      ctx.globalCompositeOperation = 'lighter';
      ctx.strokeStyle = e.isHeartDemon
        ? '#d946ef'
        : e.isElite && !e.isBoss
          ? '#facc15'
          : e.bossRoarTimer > 0
            ? '#facc15'
            : this.zoneConfig.bossAltarColor;
      ctx.lineWidth = e.isBoss ? (e.bossRoarTimer > 0 ? 3.5 : 2.5) : 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, (e.isBoss ? 42 : 24) + Math.sin(this.worldTime * 5) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(Math.round(e.x + shudderX), Math.round(e.y + hopY));
    ctx.scale((e.facing === 'left' ? -1 : 1) * scaleX, scaleY);
    ctx.drawImage(img, -img.width / 2, -img.height + 6);
    ctx.restore();

    // Glowing charging energy orb for Ranged mobs during cast windup!
    if (!e.isBoss && e.combatPhase === 'charge' && e.windupTimer > 0) {
      const prog = Math.max(0, Math.min(1, 1 - e.windupTimer / Math.max(0.1, e.windupDuration)));
      const orbX = e.x + Math.cos(e.attackAngle) * 14;
      const orbY = e.y - 12 + Math.sin(e.attackAngle) * 6;
      const orbColor =
        e.kind === 'snow_sprite' || e.kind === 'thunder_golem'
          ? '#38bdf8'
          : e.kind === 'ghost_mage'
            ? '#2dd4bf'
            : e.kind === 'lava_mage'
              ? '#fb923c'
              : e.kind === 'carnivore_flower'
                ? '#4ade80'
                : e.kind === 'bamboo_mage'
                  ? '#34d399'
                  : '#e879f9';
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = orbColor;
      ctx.beginPath();
      ctx.arc(orbX, orbY, 3 + prog * 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(orbX, orbY, 1.5 + prog * 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Melee growl/glint flash above head during crouch windup
    if (!e.isBoss && e.combatPhase === 'windup' && e.windupTimer > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.fillStyle = '#fb923c';
      ctx.fillRect(Math.round(e.x - 1), Math.round(e.y - 30), 2, 7);
      ctx.fillRect(Math.round(e.x - 4), Math.round(e.y - 27), 8, 2);
      ctx.restore();
    }

    if (e.stunTimer > 0) {
      drawSealingChains(ctx, e.x, e.y, e.radius, this.worldTime);
    }
    if (e.talismanSealTimer > 0) {
      drawImmobilizeSealGlyph(ctx, e.x, e.y, e.radius, this.worldTime, e.rootTimer > 0);
    }
    if (e.isFearSuppressed) {
      drawFearIcon(ctx, e.x, e.y, e.radius, this.worldTime);
    }

    // Compact Monster HP bar (shown when Boss, damaged, or recently hit)
    const showHpBar = e.isBoss || e.hp < e.maxHp || e.damagedRevealTimer > 0;
    const bw = e.isBoss ? 72 : 36;
    const by = Math.round(e.y - (e.isBoss ? 68 : 37));
    if (showHpBar) {
      ctx.fillStyle = 'rgba(5, 8, 16, 0.85)';
      ctx.fillRect(Math.round(e.x - bw / 2 - 1), by - 1, bw + 2, 6);
      ctx.fillStyle = e.isBoss ? '#dc2626' : '#f43f5e';
      ctx.fillRect(Math.round(e.x - bw / 2), by, Math.round((e.hp / e.maxHp) * bw), 4);
    }
  }

  private renderProjectiles(ctx: CanvasRenderingContext2D, camX: number, camY: number): void {
    const sword = this.sprites.flyingSword;
    for (const proj of this.projectiles) {
      if (!isInViewport(proj.x, proj.y, camX, camY, this.viewW, this.viewH, VIEWPORT_CULL_MARGIN)) continue;
      const ang = Math.atan2(proj.vy, proj.vx);
      ctx.save();
      ctx.translate(Math.round(proj.x), Math.round(proj.y - 10));
      if (proj.kind === 'flying_sword') {
        ctx.rotate(ang + Math.PI * 0.5);
        ctx.drawImage(sword, -6, -12);
      } else if (proj.kind === 'qi_wave') {
        // Kiếm Tu 3rd-hit fan sword-qi wave: multi-layered jade-cyan edge + razor pure-white inner crescent
        ctx.rotate(ang);
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#14b8a6';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(-7, 0, proj.radius * 0.92, -0.95, 0.95);
        ctx.stroke();

        ctx.strokeStyle = '#67e8f9';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.arc(-5, 0, proj.radius * 0.9, -0.82, 0.82);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.arc(-3, 0, proj.radius * 0.88, -0.68, 0.68);
        ctx.stroke();
      } else if (proj.kind === 'thunder_bolt') {
        // Sharp purple-gold ranged lightning dart
        ctx.rotate(ang);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.lineTo(-4, -3);
        ctx.lineTo(3, 3);
        ctx.lineTo(13, 0);
        ctx.stroke();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-11, 0);
        ctx.lineTo(-3, -2);
        ctx.lineTo(3, 2);
        ctx.lineTo(12, 0);
        ctx.stroke();
      } else if (proj.kind === 'thunder_orb') {
        // Crackling homing purple-gold Thunder Orb
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(168, 85, 247, 0.42)';
        ctx.beginPath();
        ctx.arc(0, 0, proj.radius * 1.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#c084fc';
        ctx.beginPath();
        ctx.arc(0, 0, proj.radius * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(0, 0, proj.radius * 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let k = 0; k < 4; k++) {
          const sa = this.worldTime * 14 + k * (Math.PI * 0.5);
          ctx.moveTo(Math.cos(sa) * 5, Math.sin(sa) * 5);
          ctx.lineTo(Math.cos(sa + 0.35) * (proj.radius + 3), Math.sin(sa + 0.35) * (proj.radius + 3));
        }
        ctx.stroke();
      } else if (proj.kind === 'blade_wave') {
        // Giant piercing blazing crescent blade wave!
        ctx.rotate(ang);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(-8, 0, proj.radius * 0.92, -1.05, 1.05);
        ctx.stroke();
        ctx.strokeStyle = '#fb923c';
        ctx.lineWidth = 5.5;
        ctx.beginPath();
        ctx.arc(-6, 0, proj.radius * 0.9, -0.95, 0.95);
        ctx.stroke();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(-4, 0, proj.radius * 0.88, -0.82, 0.82);
        ctx.stroke();
      } else if (proj.kind === 'ice_shard') {
        ctx.rotate(ang);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(11, 0);
        ctx.lineTo(-2, -4.5);
        ctx.lineTo(-9, 0);
        ctx.lineTo(-2, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.moveTo(7, 0);
        ctx.lineTo(-1, -2);
        ctx.lineTo(-5, 0);
        ctx.lineTo(-1, 2);
        ctx.closePath();
        ctx.fill();
      } else if (proj.kind === 'bamboo_orb') {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(16, 185, 129, 0.45)';
        ctx.beginPath();
        ctx.arc(0, 0, proj.radius * 0.95, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#34d399';
        ctx.beginPath();
        ctx.arc(0, 0, proj.radius * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ecfdf5';
        ctx.beginPath();
        ctx.arc(0, 0, proj.radius * 0.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (proj.kind === 'dharma_sword_qi') {
        // Colossal jade-gold crescent sword qi unleashed by Thanh Liên Kiếm Tiên Pháp Tướng!
        ctx.rotate(ang);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = '#14b8a6';
        ctx.lineWidth = 11;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(-10, 0, proj.radius * 0.96, -1.08, 1.08);
        ctx.stroke();
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(-7, 0, proj.radius * 0.92, -0.95, 0.95);
        ctx.stroke();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(-4, 0, proj.radius * 0.88, -0.8, 0.8);
        ctx.stroke();
      } else if (proj.kind === 'talisman_seal') {
        // Glowing golden Daoist paper talisman with crimson brush rune!
        ctx.rotate(ang + Math.sin(this.worldTime * 22 + proj.id) * 0.14);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
        ctx.fillRect(-10, -7, 20, 14);
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(-7, -4.5, 14, 9);
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(-7, -4.5, 14, 9);
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-4, -1, 8, 2);
        ctx.fillRect(0, -3, 2, 6);
        ctx.fillRect(-4, -3, 2, 2);
      } else if (proj.kind === 'pet_orb') {
        // Companion Pet Spirit Fire / Water Orb!
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = proj.color;
        ctx.beginPath();
        ctx.arc(0, 0, proj.radius * 0.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, proj.radius * 0.42, 0, Math.PI * 2);
        ctx.fill();
      } else if (proj.kind === 'fireball') {
        // Volcanic fireball comet from Dung Nham Pháp Sư & Hỏa Kỳ Lân!
        ctx.rotate(ang);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(239, 68, 68, 0.5)';
        ctx.beginPath();
        ctx.ellipse(-5, 0, proj.radius * 1.35, proj.radius * 0.72, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fb923c';
        ctx.beginPath();
        ctx.arc(2, 0, proj.radius * 0.72, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(3, 0, proj.radius * 0.36, 0, Math.PI * 2);
        ctx.fill();
      } else if (proj.kind === 'poison_spit') {
        // Acidic emerald venom globule from Hoa Ăn Thịt & Cửu U Độc Xà Vương!
        ctx.rotate(ang);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(34, 197, 94, 0.48)';
        ctx.beginPath();
        ctx.ellipse(-3, 0, proj.radius * 1.25, proj.radius * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#4ade80';
        ctx.beginPath();
        ctx.arc(2, 0, proj.radius * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ecfccb';
        ctx.beginPath();
        ctx.arc(3, 0, proj.radius * 0.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (proj.kind === 'thunder_beam') {
        // High-speed straight lightning lance from Lôi Pháp Khôi Lỗi & Lôi Đế Thú!
        ctx.rotate(ang);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = '#8b5cf6';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.lineTo(-6, -3);
        ctx.lineTo(5, 3);
        ctx.lineTo(16, 0);
        ctx.stroke();
        ctx.strokeStyle = '#67e8f9';
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(14, 0, 3, 0, Math.PI * 2);
        ctx.fill();
      } else if (proj.kind === 'ghost_fire') {
        // Eerie curving cyan-jade Quỷ Hỏa orb from U Hồn Pháp Sư!
        ctx.rotate(ang);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(45, 212, 191, 0.48)';
        ctx.beginPath();
        ctx.ellipse(-4, 0, proj.radius * 1.4, proj.radius * 0.72, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(2, 0, proj.radius * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f0fdfa';
        ctx.beginPath();
        ctx.arc(3, 0, proj.radius * 0.32, 0, Math.PI * 2);
        ctx.fill();
      } else if (proj.kind === 'golden_beam') {
        // Radiant golden array beam from Thiên Sứ Cổ Trận & Thái Cổ Kim Long!
        ctx.rotate(ang);
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.lineTo(15, 0);
        ctx.stroke();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(14, 0, 3.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (proj.kind === 'starlight_bolt') {
        // Cosmic violet-cyan-gold starlight dart from Tinh Linh Tinh Hà & Tiên Tôn!
        ctx.rotate(ang);
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = 'rgba(168, 85, 247, 0.48)';
        ctx.beginPath();
        ctx.ellipse(-5, 0, proj.radius * 1.45, proj.radius * 0.68, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(2, 0, proj.radius * 0.62, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(3, 0, proj.radius * 0.34, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.globalCompositeOperation = 'lighter';
        ctx.fillStyle = proj.color;
        ctx.beginPath();
        ctx.arc(0, 0, proj.radius * 0.75, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(0, 0, proj.radius * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  private drawNameTag(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    text: string,
    color: string
  ): void {
    ctx.save();
    ctx.font = '700 8.5px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const textW = ctx.measureText(text).width;
    const padX = 5;
    const boxW = Math.ceil(textW + padX * 2);
    const boxH = 12;
    const rx = Math.round(x - boxW / 2);
    const ry = Math.round(y - boxH / 2 - 2);
    const r = 4;

    // Clean rounded dark semi-transparent pill backdrop
    ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.beginPath();
    ctx.moveTo(rx + r, ry);
    ctx.lineTo(rx + boxW - r, ry);
    ctx.quadraticCurveTo(rx + boxW, ry, rx + boxW, ry + r);
    ctx.lineTo(rx + boxW, ry + boxH - r);
    ctx.quadraticCurveTo(rx + boxW, ry + boxH, rx + boxW - r, ry + boxH);
    ctx.lineTo(rx + r, ry + boxH);
    ctx.quadraticCurveTo(rx, ry + boxH, rx, ry + boxH - r);
    ctx.lineTo(rx, ry + r);
    ctx.quadraticCurveTo(rx, ry, rx + r, ry);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = color;
    ctx.fillText(text, Math.round(x), Math.round(ry + boxH / 2 + 0.5));
    ctx.restore();
  }

  private drawChatBubble(ctx: CanvasRenderingContext2D, x: number, y: number, text: string): void {
    ctx.save();
    ctx.font = '600 8.5px "Be Vietnam Pro", sans-serif';
    const w = Math.min(176, ctx.measureText(text).width + 14);
    const rx = Math.round(x - w / 2);
    const ry = Math.round(y - 16);
    ctx.fillStyle = 'rgba(8, 14, 28, 0.88)';
    ctx.strokeStyle = 'rgba(250, 204, 21, 0.65)';
    ctx.lineWidth = 1;
    ctx.fillRect(rx, ry, w, 15);
    ctx.strokeRect(rx, ry, w, 15);
    ctx.fillStyle = '#fef9c3';
    ctx.textAlign = 'center';
    ctx.fillText(text.slice(0, 34), Math.round(x), ry + 10.5);
    ctx.restore();
  }

  // ---------------------------------------------------------------------------
  // DEDUPLICATED HUD & MINIMAP SNAPSHOT EMISSION
  // ---------------------------------------------------------------------------
  private emitHud(force: boolean): void {
    const p = this.player;
    const sect = getSectConfig(this.sectId);
    const realm = getRealmConfig(this.realmLevel);
    const nextRealm = getNextRealmConfig(this.realmLevel);
    const derived = this.getPlayerDerived();
    const manEff = this.getManualEffects();
    const rootCfg = getSpiritRootConfig(this.spiritRoot);
    const region = getRegionAt(p.x, p.y, this.zoneId);
    const remotes = this.inSecretRealm ? [] : this.network.getRemotePlayers();
    const boss = this.enemies.find((e) => e.isBoss);
    const lockedTarget = this.findNearestHostileEnemy(350);
    const nearDock =
      !this.inSecretRealm &&
      Math.hypot(p.x - this.zoneConfig.dockPosition.x, p.y - this.zoneConfig.dockPosition.y) <= 185;

    const mSwords = getSectSkillMeta(this.sectId, 'swords');
    const mRain = getSectSkillMeta(this.sectId, 'sword_rain');
    const mChain = getSectSkillMeta(this.sectId, 'thunder_chain');
    const mUlt = getSectSkillMeta(this.sectId, 'taiji_domain');

    const mpSwords = Math.max(4, Math.round(SKILL_MP_COSTS.swords * manEff.mpCostMult));
    const mpRain = Math.max(6, Math.round(SKILL_MP_COSTS.sword_rain * manEff.mpCostMult));
    const mpChain = Math.max(5, Math.round(SKILL_MP_COSTS.thunder_chain * manEff.mpCostMult));

    const skills: SkillSlotSnapshot[] = [
      {
        id: 'swords',
        name: mSwords.name,
        shortName: mSwords.shortName,
        cooldown: Number(p.cdSwords.toFixed(1)),
        maxCooldown: SKILL_COOLDOWNS.swords,
        mpCost: mpSwords,
        ready: p.cdSwords <= 0 && p.mp >= mpSwords,
        unlocked: isSkillUnlocked('swords', this.realmLevel),
        unlockRealm: 'Luyện Khí',
      },
      {
        id: 'sword_rain',
        name: mRain.name,
        shortName: mRain.shortName,
        cooldown: Number(p.cdSwordRain.toFixed(1)),
        maxCooldown: SKILL_COOLDOWNS.sword_rain,
        mpCost: mpRain,
        ready: isSkillUnlocked('sword_rain', this.realmLevel) && p.cdSwordRain <= 0 && p.mp >= mpRain,
        unlocked: isSkillUnlocked('sword_rain', this.realmLevel),
        unlockRealm: 'Trúc Cơ',
      },
      {
        id: 'thunder_chain',
        name: mChain.name,
        shortName: mChain.shortName,
        cooldown: Number(p.cdThunder.toFixed(1)),
        maxCooldown: SKILL_COOLDOWNS.thunder_chain,
        mpCost: mpChain,
        ready: p.cdThunder <= 0 && p.mp >= mpChain,
        unlocked: isSkillUnlocked('thunder_chain', this.realmLevel),
        unlockRealm: 'Luyện Khí',
      },
      {
        id: 'taiji_domain',
        name: mUlt.name,
        shortName: mUlt.shortName,
        cooldown: 0,
        maxCooldown: 1,
        mpCost: 0,
        ready: isSkillUnlocked('taiji_domain', this.realmLevel) && p.daoIntent >= 100,
        unlocked: isSkillUnlocked('taiji_domain', this.realmLevel),
        unlockRealm: 'Kim Đan',
        isUltimate: true,
      },
    ];

    const minimapDots: MinimapDot[] = this.inSecretRealm
      ? [
          { x: Math.round(p.x / 8) * 8, y: Math.round(p.y / 8) * 8, kind: 'player' },
          { x: SECRET_REALM_SIZE * 0.5, y: SECRET_REALM_SIZE - 140, kind: 'exit' },
          ...this.secretRealmChests
            .filter((c) => !c.opened)
            .map((c) => ({ x: c.x, y: c.y, kind: 'chest' as const })),
          ...this.enemies
            .filter((e) => e.alive)
            .map((e) => ({ x: Math.round(e.x / 12) * 12, y: Math.round(e.y / 12) * 12, kind: 'boss' as const })),
        ]
      : [
          { x: Math.round(p.x / 16) * 16, y: Math.round(p.y / 16) * 16, kind: 'player' },
          { x: this.zoneConfig.dockPosition.x, y: this.zoneConfig.dockPosition.y, kind: 'dock' },
          ...this.zoneConfig.npcs.map((n) => ({ x: n.x, y: n.y, kind: 'npc' as const })),
          ...getZoneRelicSpots(this.zoneId)
            .filter((r) => (this.relicRespawns.get(r.id) ?? 0) <= 0)
            .map((r) => ({ x: r.x, y: r.y, kind: 'relic' as const })),
          ...(this.activeRift ? [{ x: this.activeRift.x, y: this.activeRift.y, kind: 'rift' as const }] : []),
          ...remotes
            .filter((r) => r.respawnTimer <= 0)
            .map((r) => ({ x: Math.round(r.x / 20) * 20, y: Math.round(r.y / 20) * 20, kind: 'remote' as const })),
          ...this.enemies
            .filter((e) => e.alive)
            .map((e) => ({
              x: Math.round(e.x / 20) * 20,
              y: Math.round(e.y / 20) * 20,
              kind: e.isBoss || e.isHeartDemon ? ('boss' as const) : ('enemy' as const),
            })),
        ];

    const nearbyRelicObj = this.findNearbyReadyRelic();
    const nearSecretChestObj = this.inSecretRealm
      ? this.secretRealmChests.find((c) => !c.opened && Math.hypot(c.x - p.x, c.y - p.y) <= 90) ?? null
      : null;
    const nearSecretExit =
      this.inSecretRealm && Math.hypot(p.x - SECRET_REALM_SIZE * 0.5, p.y - (SECRET_REALM_SIZE - 140)) <= 115;

    const snapshot: HudSnapshot = {
      phase: this.phase,
      hasSavedProgress: this.hasSavedProgress,
      playerName: p.name,
      sectId: this.sectId,
      sectName: sect.name,
      sectShortName: sect.shortName,
      basicAttackLabel: sect.basicAttackShort,
      hp: Math.round(p.hp),
      maxHp: Math.round(p.maxHp),
      shieldHp: Math.round(p.shieldHp),
      maxShieldHp: Math.round(p.maxShieldHp),
      mp: Math.round(p.mp),
      maxMp: Math.round(p.maxMp),
      daoIntent: Math.round(p.daoIntent),
      realmLevel: this.realmLevel,
      realmName: realm.name,
      nextRealmName: nextRealm?.name ?? null,
      tuVi: Math.round(this.tuVi),
      tuViRequired: realm.tuViRequired,
      canBreakthrough: canBreakthrough(this.realmLevel, this.tuVi),
      isMeditating: p.animState === 'meditate',
      isTribulation: p.animState === 'tribulation',
      spiritStones: Math.round(this.spiritStones),
      hpPills: this.hpPills,
      mpPills: this.mpPills,
      combatMode: this.combatMode,
      zoneId: this.zoneId,
      zoneName: this.inSecretRealm ? 'Bí Cảnh Không Gian' : this.zoneConfig.name,
      regionId: region.id,
      regionName: this.inSecretRealm ? 'Đấu Trường Bí Cảnh' : region.name,
      isSafeZone: this.inSecretRealm ? false : region.isSafeZone,
      nearDock,
      playerX: Math.round(p.x / 16) * 16,
      playerY: Math.round(p.y / 16) * 16,
      worldWidth: this.inSecretRealm ? SECRET_REALM_SIZE : this.map.width,
      worldHeight: this.inSecretRealm ? SECRET_REALM_SIZE : this.map.height,
      onlineCount: remotes.length + 1,
      dashCooldown: Number(p.cdDash.toFixed(1)),
      dashMaxCooldown: Number((SKILL_COOLDOWNS.dash * manEff.dashCdMult).toFixed(2)),
      skills,
      domainActive: p.domainTimer > 0,
      domainTimer: Number(p.domainTimer.toFixed(1)),
      dharmaName: getDharmaConfig(this.sectId).name,
      isFlying: p.isFlying,
      formationCooldown: Number(p.cdFormation.toFixed(1)),
      formationMaxCooldown: FORMATION_COOLDOWN,
      activeFormationMode: this.activeFormation?.mode ?? null,
      activeFormationTimer: Number((this.activeFormation?.duration ?? 0).toFixed(1)),
      talismanCooldown: Number(p.cdTalisman.toFixed(1)),
      talismanMaxCooldown: TALISMAN_COOLDOWN,
      goldenBellTimer: Number(p.goldenBellTimer.toFixed(1)),
      petKind: this.petKind,
      petName: getPetConfig(this.petKind).name,
      targetName: lockedTarget?.name ?? null,
      nearbyNpc: this.inSecretRealm ? null : this.findNearbyNpc(),
      activeNpcRole: this.activeNpcRole,
      quests: this.quests.map((q) => ({ ...q })),
      upgrades: getShopUpgrades(this.upgrades, this.spiritStones),
      hpPillCost: HP_PILL_COST,
      mpPillCost: MP_PILL_COST,
      boss: {
        name: boss?.name ?? this.zoneConfig.bossName.split('·')[0].trim(),
        title: this.zoneConfig.bossTitle,
        hp: Math.round(boss?.hp ?? 0),
        maxHp: Math.round(boss?.maxHp ?? 2600),
        alive: Boolean(boss?.alive),
        respawnIn: Math.ceil(boss?.respawnTimer ?? 0),
        playerDamageContribution: Math.round(this.bossDamageByPlayer),
        engaged: Boolean(boss?.alive && Math.hypot(boss.x - p.x, boss.y - p.y) < 420),
      },
      minimapDots,
      chatMessages: this.network.getChatMessages().slice(-8),
      muted: this.audio.isMuted(),
      bannerTitle: this.bannerTitle,
      bannerSubtitle: this.bannerSubtitle,
      bannerTone: this.bannerTone,
      monstersSlain: this.monstersSlain,
      damageBonusPct: Math.round((derived.attackMult - 1) * 100),
      nearbyResource: (() => {
        if (this.inSecretRealm) return null;
        const nr = this.findNearbyReadyResource();
        return nr ? { id: nr.id, kind: nr.kind, name: nr.name } : null;
      })(),
      gatherProgress: this.gatheringNodeId
        ? Number(Math.min(1, this.gatherTimer / RESOURCE_GATHER_DURATION).toFixed(2))
        : 0,
      gatheringName: this.gatheringNodeId
        ? this.map.resources.find((r) => r.id === this.gatheringNodeId)?.name ?? null
        : null,
      inPlazaFormation: !this.inSecretRealm && this.isPlayerInPlazaFormation(),
      inAscensionAltar: !this.inSecretRealm && this.isPlayerInAscensionAltar(),
      nearDescentPortal: !this.inSecretRealm && this.isPlayerNearDescentPortal(),
      isAscending: this.ascensionRitualActive,
      ascensionProgress: this.ascensionRitualActive
        ? Number(Math.min(1, this.ascensionRitualTimer / 3.5).toFixed(2))
        : 0,
      hasAscended: this.hasAscended,
      immortalTitle: this.hasAscended ? 'Tán Tiên' : null,
      dpsMeter: (() => {
        if (this.inSecretRealm || this.dpsSteleHits.length === 0 || this.worldTime - this.dpsLastHitTime > 8.0) {
          return null;
        }
        const stats = computeRollingDps(this.dpsSteleHits, this.worldTime, DPS_WINDOW_SECONDS);
        return {
          active: true,
          currentDps: stats.currentDps,
          peakDps: Math.round(Math.max(this.dpsPeak, stats.currentDps)),
          totalDamage: stats.totalDamage,
          hits: stats.hitCount,
        };
      })(),
      // Pillar 1
      canFly: canUseFlight(this.realmLevel, this.hasAscended),
      hasDharmaAvatar: hasDharmaAvatarUnlocked(this.realmLevel, this.hasAscended),
      kimDanGrade: this.kimDanGrade,
      kimDanGradeName: this.kimDanGrade ? KIM_DAN_GRADES[this.kimDanGrade].name : null,
      breakthroughPills: this.breakthroughPills,
      breakthroughPillCost: BREAKTHROUGH_PILL_COST,
      envResistPills: this.envResistPills,
      envResistPillCost: ENV_RESIST_PILL_COST,
      envResistTimer: Math.ceil(this.envResistTimer),
      qiDeviationTimer: Math.ceil(this.qiDeviationTimer),
      nascentSoulActive: this.nascentSoulActive,
      nascentSoulTimer: Number(this.nascentSoulTimer.toFixed(1)),
      nascentSoulCooldown: Math.ceil(this.nascentSoulCooldown),
      heartDemonActive: this.heartDemonEnemyId !== null,
      // Pillar 2
      nearbyRelic: nearbyRelicObj
        ? { id: nearbyRelicObj.id, name: nearbyRelicObj.name, kind: nearbyRelicObj.kind }
        : null,
      relicProgress: this.exploringRelicId
        ? Number(Math.min(1, this.relicTimer / RELIC_EXPLORE_DURATION).toFixed(2))
        : 0,
      exploringRelicName: this.exploringRelicId
        ? getZoneRelicSpots(this.zoneId).find((r) => r.id === this.exploringRelicId)?.name ?? null
        : null,
      activeRift: this.activeRift
        ? {
            x: Math.round(this.activeRift.x),
            y: Math.round(this.activeRift.y),
            timeLeft: Math.ceil(this.activeRift.timeLeft),
          }
        : null,
      nearRift: Boolean(
        !this.inSecretRealm &&
          this.activeRift &&
          Math.hypot(p.x - this.activeRift.x, p.y - this.activeRift.y) <= 125
      ),
      inSecretRealm: this.inSecretRealm,
      secretRealmElitesLeft: this.inSecretRealm ? this.enemies.filter((e) => e.alive).length : 0,
      secretRealmChestsLeft: this.inSecretRealm ? this.secretRealmChests.filter((c) => !c.opened).length : 0,
      nearSecretChest: nearSecretChestObj ? { id: nearSecretChestObj.id, name: nearSecretChestObj.name } : null,
      nearSecretExit,
      activeEncounter: this.activeEncounter
        ? {
            eventId: this.activeEncounter.id,
            title: this.activeEncounter.title,
            badge: this.activeEncounter.badge,
            description: this.activeEncounter.description,
            choices: this.activeEncounter.choices.map((c) => ({ ...c })),
          }
        : null,
      activeEnvHazard: this.activeEnvHazard
        ? {
            kind: this.activeEnvHazard.kind,
            name: this.activeEnvHazard.name,
            description: this.activeEnvHazard.description,
            vignetteColor: this.activeEnvHazard.vignetteColor,
          }
        : null,
      // Pillar 3
      spiritRoot: this.spiritRoot,
      spiritRootName: rootCfg.name,
      spiritRootRarityLabel: rootCfg.rarityLabel,
      spiritRootColor: rootCfg.color,
      spiritRootDesc: rootCfg.description,
      baseLuck: this.baseLuck,
      totalLuck: this.getTotalLuck(),
      ownedManuals: [...this.ownedManuals],
      equippedManuals: [...this.equippedManuals],
      spiritRootWashCount: this.spiritRootWashCount,
      // Awakening Burst & Cosmetics
      isAwakened: p.domainTimer > 0,
      awakeningBannerTitle: this.awakeningBannerTitle,
      awakeningBannerSubtitle: this.awakeningBannerSubtitle,
      awakeningBannerTone: this.awakeningBannerTone,
      cosmetics: { ...this.cosmetics },
    };

    const hash = JSON.stringify(snapshot);
    if (!force && hash === this.lastHudHash) return;
    this.lastHudHash = hash;
    this.onHudUpdate(snapshot);
  }
}
