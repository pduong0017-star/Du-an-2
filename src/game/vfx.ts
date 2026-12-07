import type { CharacterRenderer } from './characterRenderer';

export type DustBiome = 'earth' | 'snow' | 'stone' | 'altar';
export type SlashStyle = 'left' | 'right' | 'spin360';
export type SlashVariant = 'default' | 'sword' | 'blade';
export type GroundDecalKind = 'sword_crack' | 'electric_patch' | 'lava_fissure';

interface Particle {
  active: boolean;
  x: number;
  y: number;
  z: number; // height off ground for 2.5D feel
  vx: number;
  vy: number;
  vz: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  additive: boolean;
}

interface CrescentSlash {
  x: number;
  y: number;
  angle: number;
  radius: number;
  color: string;
  secondary: string;
  life: number;
  maxLife: number;
  style: SlashStyle;
  variant: SlashVariant;
  thicknessScale: number;
}

interface GroundRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  life: number;
  maxLife: number;
  fillAlpha?: number;
}

interface GroundDecal {
  kind: GroundDecalKind;
  x: number;
  y: number;
  radius: number;
  life: number;
  maxLife: number;
  seed: number;
}

interface SkySealEffect {
  x: number;
  y: number;
  radius: number;
  color: string;
  life: number;
  maxLife: number;
}

interface PoseAfterimage {
  x: number;
  y: number;
  leanRad: number;
  scaleX: number;
  scaleY: number;
  color: string;
  life: number;
  maxLife: number;
  awakened?: boolean;
}

interface LightningStrike {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  life: number;
  maxLife: number;
  seed: number;
  thick: boolean;
  branching: boolean;
}

interface FallingGiantSword {
  x: number;
  y: number;
  z: number;
  vz: number;
  color: string;
  damage: number;
  fromPlayer: boolean;
  impacted: boolean;
  life: number;
}

interface FloatingNumber {
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  text: string;
  color: string;
  strokeColor: string;
  size: number;
  crit: boolean;
  life: number;
  maxLife: number;
}

export interface SwordRainZone {
  x: number;
  y: number;
  radius: number;
  duration: number;
  maxDuration: number;
  spawnTick: number;
  damagePerSword: number;
  fromPlayer: boolean;
  color: string;
}

interface IcePillarEffect {
  x: number;
  y: number;
  life: number;
  maxLife: number;
}

interface BreathWaveEffect {
  x: number;
  y: number;
  angle: number;
  length: number;
  width: number;
  shape: 'line' | 'cone';
  isFrost: boolean;
  life: number;
  maxLife: number;
}

const MAX_PARTICLES = 380;

const DUST_PALETTE: Record<DustBiome, [string, string]> = {
  earth: ['rgba(214, 196, 156, 0.72)', 'rgba(168, 152, 120, 0.58)'],
  stone: ['rgba(216, 224, 234, 0.62)', 'rgba(168, 180, 196, 0.5)'],
  altar: ['rgba(180, 160, 175, 0.62)', 'rgba(244, 114, 148, 0.42)'],
  snow: ['rgba(240, 249, 255, 0.88)', 'rgba(186, 230, 253, 0.72)'],
};

export class TopDownVfx {
  private particles: Particle[] = [];
  private slashes: CrescentSlash[] = [];
  private rings: GroundRing[] = [];
  private decals: GroundDecal[] = [];
  private skySeals: SkySealEffect[] = [];
  private afterimages: PoseAfterimage[] = [];
  private lightnings: LightningStrike[] = [];
  private texts: FloatingNumber[] = [];
  private icePillars: IcePillarEffect[] = [];
  private breathWaves: BreathWaveEffect[] = [];
  public swordZones: SwordRainZone[] = [];
  public fallingSwords: FallingGiantSword[] = [];

  constructor() {
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.particles.push({
        active: false,
        x: 0,
        y: 0,
        z: 0,
        vx: 0,
        vy: 0,
        vz: 0,
        size: 3,
        color: '#5eead4',
        life: 0,
        maxLife: 0.4,
        additive: true,
      });
    }
  }

  public clear(): void {
    for (let i = 0; i < MAX_PARTICLES; i++) this.particles[i].active = false;
    this.slashes = [];
    this.rings = [];
    this.decals = [];
    this.skySeals = [];
    this.afterimages = [];
    this.lightnings = [];
    this.texts = [];
    this.icePillars = [];
    this.breathWaves = [];
    this.swordZones = [];
    this.fallingSwords = [];
  }

  public spawnParticle(
    x: number,
    y: number,
    vx: number,
    vy: number,
    size: number,
    color: string,
    life: number,
    additive = true,
    z = 8,
    vz = 0
  ): void {
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active) {
        p.active = true;
        p.x = x;
        p.y = y;
        p.z = z;
        p.vx = vx;
        p.vy = vy;
        p.vz = vz;
        p.size = size;
        p.color = color;
        p.life = life;
        p.maxLife = life;
        p.additive = additive;
        return;
      }
    }
  }

  public burst(
    x: number,
    y: number,
    count: number,
    colors: string[],
    minSpeed: number,
    maxSpeed: number,
    size = 3,
    additive = true
  ): void {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = minSpeed + Math.random() * (maxSpeed - minSpeed);
      const c = colors[i % colors.length];
      this.spawnParticle(
        x,
        y,
        Math.cos(ang) * spd,
        Math.sin(ang) * spd * 0.78,
        size,
        c,
        0.24 + Math.random() * 0.28,
        additive,
        10,
        35 + Math.random() * 65
      );
    }
  }

  /** Biome-aware footstep dust (earth/stone in Zone 1, powdery white-blue snow in Zone 2!) */
  public addDust(x: number, y: number, biome: DustBiome = 'earth'): void {
    const [c1, c2] = DUST_PALETTE[biome];
    for (let i = 0; i < 2; i++) {
      this.spawnParticle(
        x + (Math.random() - 0.5) * 12,
        y + (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 24,
        -4 - Math.random() * 14,
        biome === 'snow' ? 3.5 : 3,
        i === 0 ? c1 : c2,
        biome === 'snow' ? 0.34 : 0.28,
        false,
        2,
        12 + Math.random() * 10
      );
    }
  }

  public addSlash(
    x: number,
    y: number,
    angle: number,
    radius: number,
    color: string,
    secondary: string,
    style: SlashStyle = 'left',
    variant: SlashVariant = 'default',
    thicknessScale = 1
  ): void {
    const duration = style === 'spin360' ? 0.28 : variant === 'blade' ? 0.22 : 0.2;
    this.slashes.push({
      x,
      y,
      angle,
      radius,
      color,
      secondary,
      life: duration,
      maxLife: duration,
      style,
      variant,
      thicknessScale,
    });
  }

  public addRing(
    x: number,
    y: number,
    maxRadius: number,
    color: string,
    life = 0.38,
    fillAlpha = 0
  ): void {
    this.rings.push({
      x,
      y,
      radius: 8,
      maxRadius,
      color,
      life,
      maxLife: life,
      fillAlpha,
    });
  }

  /** Persistent short-lived ground impact decal (sword crack, crackling static field, molten lava fissure) */
  public addGroundDecal(
    kind: GroundDecalKind,
    x: number,
    y: number,
    radius: number,
    life = 1.0
  ): void {
    if (this.decals.length >= 26) {
      this.decals.shift();
    }
    this.decals.push({
      kind,
      x,
      y,
      radius,
      life,
      maxLife: life,
      seed: Math.random() * 100,
    });
  }

  /** Overhead glowing Daoist sky seal (e.g., Cửu Thiên Thần Lôi sky sigil ring!) */
  public addSkySeal(
    x: number,
    y: number,
    radius: number,
    color = '#c084fc',
    life = 0.68
  ): void {
    this.skySeals.push({
      x,
      y,
      radius,
      color,
      life,
      maxLife: life,
    });
  }

  public addPoseAfterimage(
    x: number,
    y: number,
    leanRad: number,
    scaleX: number,
    scaleY: number,
    color: string,
    life = 0.24,
    awakened = false
  ): void {
    this.afterimages.push({
      x,
      y,
      leanRad,
      scaleX,
      scaleY,
      color,
      life,
      maxLife: life,
      awakened,
    });
  }

  public addLightning(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    color: string,
    thick = false,
    life = 0.34,
    branching = true
  ): void {
    this.lightnings.push({
      x1,
      y1,
      x2,
      y2,
      color,
      life,
      maxLife: life,
      seed: Math.random() * 100,
      thick,
      branching,
    });
  }

  /** Crystalline ice pillar slamming from above (Băng Phượng Skill 1: Mưa Băng Trụ!) */
  public addIcePillar(x: number, y: number, life = 0.55): void {
    this.icePillars.push({ x, y, life, maxLife: life });
  }

  /** Sweeping Blood Flame or Frost Breath torrent (Boss Skill 2!) */
  public addBreathWave(
    x: number,
    y: number,
    angle: number,
    length: number,
    width: number,
    shape: 'line' | 'cone',
    isFrost: boolean,
    life = 0.45
  ): void {
    this.breathWaves.push({ x, y, angle, length, width, shape, isFrost, life, maxLife: life });
  }

  public addSwordRainZone(
    x: number,
    y: number,
    radius: number,
    damagePerSword: number,
    fromPlayer: boolean,
    color = '#38bdf8'
  ): void {
    this.swordZones.push({
      x,
      y,
      radius,
      duration: 2.25,
      maxDuration: 2.25,
      // Brief spin-up window so the 2-tier counter-rotating Daoist formation flashes clearly before sword rain hits
      spawnTick: 0.22,
      damagePerSword,
      fromPlayer,
      color,
    });
  }

  public spawnFallingSword(
    x: number,
    y: number,
    damage: number,
    fromPlayer: boolean,
    color: string
  ): void {
    this.fallingSwords.push({
      x,
      y,
      z: 210,
      vz: -680,
      color,
      damage,
      fromPlayer,
      impacted: false,
      life: 0.55,
    });
  }

  /** General floating status / pickup text */
  public addText(x: number, y: number, text: string, color: string, size = 12): void {
    this.texts.push({
      x: x + (Math.random() - 0.5) * 14,
      y,
      vx: (Math.random() - 0.5) * 12,
      vy: -38,
      gravity: 22,
      text,
      color,
      strokeColor: 'rgba(5, 8, 16, 0.94)',
      size,
      crit: false,
      life: 0.82,
      maxLife: 0.82,
    });
  }

  /** Juicy bouncing combat damage numbers (distinguishes Normal vs Critical hits!) */
  public addDamageNumber(x: number, y: number, amount: number, crit: boolean): void {
    const spreadVx = (Math.random() - 0.5) * (crit ? 42 : 26);
    this.texts.push({
      x: x + (Math.random() - 0.5) * 12,
      y: y - (crit ? 6 : 0),
      vx: spreadVx,
      vy: crit ? -96 : -66,
      gravity: crit ? 155 : 110,
      text: crit ? `✦ ${amount}!` : `${amount}`,
      color: crit ? '#fb923c' : '#e6fffa',
      strokeColor: crit ? 'rgba(67, 20, 7, 0.96)' : 'rgba(5, 10, 20, 0.95)',
      size: crit ? 18 : 13,
      crit,
      life: crit ? 0.94 : 0.72,
      maxLife: crit ? 0.94 : 0.72,
    });
  }

  public update(dt: number): void {
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vz -= 210 * dt;
      p.z = Math.max(0, p.z + p.vz * dt);
      p.vx *= 0.94;
      p.vy *= 0.94;
    }

    for (let i = this.slashes.length - 1; i >= 0; i--) {
      this.slashes[i].life -= dt;
      if (this.slashes[i].life <= 0) this.slashes.splice(i, 1);
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      const t = 1 - Math.max(0, r.life / r.maxLife);
      r.radius = r.maxRadius * (1 - Math.pow(1 - t, 3));
      if (r.life <= 0) this.rings.splice(i, 1);
    }

    for (let i = this.decals.length - 1; i >= 0; i--) {
      this.decals[i].life -= dt;
      if (this.decals[i].life <= 0) this.decals.splice(i, 1);
    }

    for (let i = this.skySeals.length - 1; i >= 0; i--) {
      this.skySeals[i].life -= dt;
      if (this.skySeals[i].life <= 0) this.skySeals.splice(i, 1);
    }

    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      this.afterimages[i].life -= dt;
      if (this.afterimages[i].life <= 0) this.afterimages.splice(i, 1);
    }

    for (let i = this.lightnings.length - 1; i >= 0; i--) {
      this.lightnings[i].life -= dt;
      if (this.lightnings[i].life <= 0) this.lightnings.splice(i, 1);
    }

    for (let i = this.icePillars.length - 1; i >= 0; i--) {
      this.icePillars[i].life -= dt;
      if (this.icePillars[i].life <= 0) this.icePillars.splice(i, 1);
    }

    for (let i = this.breathWaves.length - 1; i >= 0; i--) {
      this.breathWaves[i].life -= dt;
      if (this.breathWaves[i].life <= 0) this.breathWaves.splice(i, 1);
    }

    for (let i = this.texts.length - 1; i >= 0; i--) {
      const t = this.texts[i];
      t.life -= dt;
      t.x += t.vx * dt;
      t.y += t.vy * dt;
      t.vy += t.gravity * dt;
      t.vx *= 0.94;
      if (t.life <= 0) this.texts.splice(i, 1);
    }
  }

  /** Drawn directly onto the ground BEFORE Y-sorted characters */
  public renderGroundEffects(
    ctx: CanvasRenderingContext2D,
    time: number,
    charRenderer?: CharacterRenderer
  ): void {
    // 1. Active Vạn Kiếm Quy Tông 2-tier counter-rotating Daoist formation circles
    for (let i = 0; i < this.swordZones.length; i++) {
      const z = this.swordZones[i];
      const elapsed = z.maxDuration - z.duration;
      const introScale = Math.min(1, 0.45 + elapsed * 3.2);
      const alpha = Math.min(1, z.duration / 0.45);
      const rad = z.radius * introScale;
      ctx.save();
      ctx.translate(Math.round(z.x), Math.round(z.y));
      ctx.scale(1, 0.72);
      ctx.globalCompositeOperation = 'lighter';

      // Soft luminous floor wash
      ctx.fillStyle = z.color;
      ctx.globalAlpha = 0.14 * alpha;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.fill();

      // Tier 1 (Outer): Clockwise-rotating double ring + 8 sword-rune ticks
      ctx.save();
      ctx.rotate(time * 2.1);
      ctx.globalAlpha = 0.85 * alpha;
      ctx.strokeStyle = z.color;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, 0, rad * 0.9, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.8;
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * rad * 0.84, Math.sin(a) * rad * 0.84);
        ctx.lineTo(Math.cos(a) * rad * 1.03, Math.sin(a) * rad * 1.03);
        ctx.stroke();
      }
      ctx.restore();

      // Tier 2 (Inner): Counter-clockwise rotating dual hexagram star
      ctx.save();
      ctx.rotate(-time * 3.15);
      ctx.globalAlpha = 0.88 * alpha;
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const px = Math.cos(a) * rad * 0.72;
        const py = Math.sin(a) * rad * 0.72;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();

      // Crossed inner triangle + core ring
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2;
        const px = Math.cos(a) * rad * 0.68;
        const py = Math.sin(a) * rad * 0.68;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, rad * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }

    // 1b. Persistent combat ground decals (sword cracks, static electric patches, molten lava fissures)
    for (let i = 0; i < this.decals.length; i++) {
      const d = this.decals[i];
      const ratio = Math.max(0, d.life / d.maxLife);
      ctx.save();
      ctx.translate(Math.round(d.x), Math.round(d.y));
      ctx.scale(1, 0.72);

      if (d.kind === 'sword_crack') {
        // Luminous cyan-white fracture lines from Vạn Kiếm Quy Tông sword impacts
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = ratio * 0.9;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.4;
        for (let b = 0; b < 5; b++) {
          const ang = d.seed + (b / 5) * Math.PI * 2;
          const len = d.radius * (0.65 + ((b * 19 + Math.floor(d.seed)) % 10) * 0.04);
          const mx = Math.cos(ang + 0.14) * len * 0.52;
          const my = Math.sin(ang + 0.14) * len * 0.52;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(mx, my);
          ctx.lineTo(Math.cos(ang) * len, Math.sin(ang) * len);
          ctx.stroke();
        }
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(0, 0, d.radius * 0.28, 0, Math.PI * 2);
        ctx.stroke();
      } else if (d.kind === 'electric_patch') {
        // Crackling 1s residual lightning patch on the ground for Lôi Tu
        ctx.globalCompositeOperation = 'lighter';
        const flicker = Math.floor(time * 16 + d.seed);
        ctx.globalAlpha = ratio * 0.35;
        ctx.fillStyle = '#7c3aed';
        ctx.beginPath();
        ctx.arc(0, 0, d.radius * 0.85, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = ratio * 0.92;
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, d.radius * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        // 4 live crackling mini-arcs jumping inside the ground patch
        for (let b = 0; b < 4; b++) {
          const a1 = ((flicker * 1.3 + b * 1.57) % (Math.PI * 2));
          const a2 = a1 + 1.15;
          const r1 = d.radius * 0.72;
          const x1 = Math.cos(a1) * r1;
          const y1 = Math.sin(a1) * r1;
          const x2 = Math.cos(a2) * r1;
          const y2 = Math.sin(a2) * r1;
          const mx = (x1 + x2) * 0.5 + Math.sin(flicker * 7 + b * 3) * 8;
          const my = (y1 + y2) * 0.5 + Math.cos(flicker * 5 + b * 2) * 6;
          ctx.strokeStyle = '#c084fc';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(mx, my);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
      } else if (d.kind === 'lava_fissure') {
        // Molten crimson-orange-gold ground fissure for Đao Tu 3rd-hit ground slam!
        ctx.globalAlpha = ratio * 0.72;
        ctx.fillStyle = '#2a0a06';
        ctx.beginPath();
        ctx.ellipse(0, 0, d.radius * 0.88, d.radius * 0.54, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = ratio * 0.95;
        // Jagged molten fissures radiating outward
        for (let b = 0; b < 6; b++) {
          const ang = d.seed + (b / 6) * Math.PI * 2;
          const len = d.radius * (0.72 + (b % 2) * 0.28);
          const x1 = Math.cos(ang + 0.16) * len * 0.45;
          const y1 = Math.sin(ang + 0.16) * len * 0.45;
          const x2 = Math.cos(ang - 0.1) * len * 0.78;
          const y2 = Math.sin(ang - 0.1) * len * 0.78;
          const x3 = Math.cos(ang) * len;
          const y3 = Math.sin(ang) * len;

          ctx.strokeStyle = '#dc2626';
          ctx.lineWidth = 5.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.lineTo(x3, y3);
          ctx.stroke();

          ctx.strokeStyle = '#f97316';
          ctx.lineWidth = 2.8;
          ctx.stroke();

          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }

        // Incandescent crater center
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        ctx.arc(0, 0, d.radius * 0.18, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 2. Shockwave rings
    for (let i = 0; i < this.rings.length; i++) {
      const r = this.rings[i];
      const alpha = Math.max(0, r.life / r.maxLife);
      ctx.save();
      ctx.translate(Math.round(r.x), Math.round(r.y));
      ctx.scale(1, 0.72);
      ctx.globalCompositeOperation = 'lighter';
      if (r.fillAlpha && r.fillAlpha > 0) {
        ctx.globalAlpha = alpha * r.fillAlpha;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(0, 0, r.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = alpha * 0.9;
      ctx.strokeStyle = r.color;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(0, 0, r.radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 3. Qi-tinted Thuấn Bộ (Dash) & Awakened movement pose afterimages
    if (charRenderer) {
      for (let i = 0; i < this.afterimages.length; i++) {
        const a = this.afterimages[i];
        const ratio = Math.max(0, a.life / a.maxLife);
        charRenderer.drawDashSilhouette(
          ctx,
          a.x,
          a.y,
          a.leanRad,
          a.scaleX,
          a.scaleY,
          a.color,
          ratio * (a.awakened ? 0.76 : 0.56),
          Boolean(a.awakened)
        );
      }
    }
  }

  /** Drawn AFTER Y-sorted characters (glowing 3-combo slashes, giant swords, lightning, sky seals, bouncing damage numbers) */
  public renderForegroundEffects(
    ctx: CanvasRenderingContext2D,
    giantSwordSprite: HTMLCanvasElement
  ): void {
    // 1. Upgraded 3-Sect Multi-Layer Crescent Slash Arcs (zero shadowBlur, pure additive geometry!)
    for (let i = 0; i < this.slashes.length; i++) {
      const s = this.slashes[i];
      const t = 1 - s.life / s.maxLife;
      const alpha = Math.max(0, 1 - t * 0.92);
      const thick = s.thicknessScale || 1;
      ctx.save();
      ctx.translate(Math.round(s.x), Math.round(s.y - 12));
      ctx.rotate(s.angle);
      if (s.style === 'right') ctx.scale(1, -1);
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';

      if (s.style === 'spin360') {
        ctx.rotate(t * 2.4);
        const outerR = s.radius * (0.92 + t * 0.16);
        const bladeMult = s.variant === 'blade' ? 1.45 : 1.15;

        // Outer aura sweep
        ctx.globalAlpha = alpha * 0.65;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 14 * bladeMult * thick * (1 - t * 0.42);
        ctx.beginPath();
        ctx.arc(0, 0, outerR, -Math.PI * 0.88, Math.PI * 0.96);
        ctx.stroke();

        // Mid luminous ribbon
        ctx.globalAlpha = alpha * 0.92;
        ctx.strokeStyle = s.secondary;
        ctx.lineWidth = 7.5 * bladeMult * thick * (1 - t * 0.35);
        ctx.beginPath();
        ctx.arc(0, 0, outerR * 0.94, -Math.PI * 0.78, Math.PI * 0.88);
        ctx.stroke();

        // Razor incandescent pure-white inner edge
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = s.variant === 'blade' ? '#fef08a' : '#ffffff';
        ctx.lineWidth = 3.2 * thick * (1 - t * 0.3);
        ctx.beginPath();
        ctx.arc(0, 0, outerR * 0.88, -Math.PI * 0.68, Math.PI * 0.78);
        ctx.stroke();
      } else if (s.variant === 'sword') {
        // Kiếm Tu: Crisp multi-layered crescent sword-qi (jade-cyan halo + bright cyan + pure-white razor core)
        const sweepStart = -1.24 + t * 0.48;
        const sweepEnd = 1.24;

        ctx.globalAlpha = alpha * 0.58;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 13.5 * thick * (1 - t * 0.5);
        ctx.beginPath();
        ctx.arc(0, 0, s.radius, sweepStart, sweepEnd);
        ctx.stroke();

        ctx.globalAlpha = alpha * 0.88;
        ctx.strokeStyle = s.secondary;
        ctx.lineWidth = 6.5 * thick * (1 - t * 0.42);
        ctx.beginPath();
        ctx.arc(0, 0, s.radius * 0.96, sweepStart + 0.08, sweepEnd - 0.04);
        ctx.stroke();

        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 3.2 * thick * (1 - t * 0.32);
        ctx.beginPath();
        ctx.arc(0, 0, s.radius * 0.93, sweepStart + 0.16, sweepEnd - 0.02);
        ctx.stroke();

        // Crisp leading sword-tip glint star
        const tipX = Math.cos(sweepEnd - 0.04) * s.radius * 0.94;
        const tipY = Math.sin(sweepEnd - 0.04) * s.radius * 0.94;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(tipX, tipY, 3.2 * thick * (1 - t * 0.4), 0, Math.PI * 2);
        ctx.fill();
      } else if (s.variant === 'blade') {
        // Đao Tu: Heavy, thick fiery crimson-orange-gold great-blade cleave with flying spark streaks
        const sweepStart = -1.28 + t * 0.42;
        const sweepEnd = 1.22;

        ctx.globalAlpha = alpha * 0.72;
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 18 * thick * (1 - t * 0.42);
        ctx.beginPath();
        ctx.arc(0, 0, s.radius, sweepStart, sweepEnd);
        ctx.stroke();

        ctx.globalAlpha = alpha * 0.92;
        ctx.strokeStyle = '#f97316';
        ctx.lineWidth = 10.5 * thick * (1 - t * 0.36);
        ctx.beginPath();
        ctx.arc(0, 0, s.radius * 0.95, sweepStart + 0.06, sweepEnd - 0.03);
        ctx.stroke();

        ctx.globalAlpha = alpha;
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 4.6 * thick * (1 - t * 0.28);
        ctx.beginPath();
        ctx.arc(0, 0, s.radius * 0.91, sweepStart + 0.14, sweepEnd - 0.02);
        ctx.stroke();

        // 3 fiery directional ember streaks peeling off the outer edge
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 2.0;
        for (let e = 0; e < 3; e++) {
          const ea = sweepStart + 0.35 + e * 0.62;
          if (ea > sweepEnd) continue;
          const rx = Math.cos(ea) * (s.radius + 5 + t * 14);
          const ry = Math.sin(ea) * (s.radius + 5 + t * 14);
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - Math.sin(ea) * 10, ry + Math.cos(ea) * 10);
          ctx.stroke();
        }
      } else {
        const sweepStart = -1.15 + t * 0.45;
        const sweepEnd = 1.15;
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 10 * thick * (1 - t * 0.55);
        ctx.beginPath();
        ctx.arc(0, 0, s.radius, sweepStart, sweepEnd);
        ctx.stroke();

        ctx.strokeStyle = s.secondary;
        ctx.lineWidth = 4 * thick * (1 - t * 0.4);
        ctx.beginPath();
        ctx.arc(0, 0, s.radius * 0.91, sweepStart + 0.12, sweepEnd - 0.08);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. Falling Giant Swords (Vạn Kiếm Quy Tông!)
    for (let i = 0; i < this.fallingSwords.length; i++) {
      const fs = this.fallingSwords[i];
      const alpha = fs.impacted ? Math.max(0, fs.life / 0.55) : 1;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = 'rgba(0,0,0,0.35)';
      ctx.beginPath();
      ctx.ellipse(fs.x, fs.y, 12, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      if (!fs.impacted) {
        // Vertical jade-white descent streak
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = fs.color;
        ctx.globalAlpha = 0.55;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(fs.x, fs.y - fs.z - 22);
        ctx.lineTo(fs.x, fs.y - fs.z - 68);
        ctx.stroke();
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = alpha;
      }
      ctx.translate(Math.round(fs.x), Math.round(fs.y - fs.z));
      ctx.rotate(Math.PI);
      ctx.drawImage(giantSwordSprite, -giantSwordSprite.width / 2, -giantSwordSprite.height + 6);
      ctx.restore();
    }

    // 2b. Overhead Sky Seals (Cửu Thiên Thần Lôi runic ring in the clouds!)
    for (let i = 0; i < this.skySeals.length; i++) {
      const seal = this.skySeals[i];
      const ratio = Math.max(0, seal.life / seal.maxLife);
      const t = 1 - ratio;
      ctx.save();
      ctx.translate(Math.round(seal.x), Math.round(seal.y));
      ctx.scale(1, 0.46);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.min(1, ratio * 1.6);

      const r = seal.radius * (0.75 + Math.min(0.28, t * 1.1));
      ctx.strokeStyle = seal.color;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.rotate(t * 4.5);
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const px = Math.cos(a) * r * 0.84;
        const py = Math.sin(a) * r * 0.84;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 3. Sharp Branching Lightning Bolts (Lôi Tu & Cửu Thiên Thần Lôi & Thiên Kiếp!)
    for (let i = 0; i < this.lightnings.length; i++) {
      const l = this.lightnings[i];
      const ratio = Math.max(0, l.life / l.maxLife);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineJoin = 'miter';
      const segs = l.thick ? 11 : 8;
      const dx = l.x2 - l.x1;
      const dy = l.y2 - l.y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;

      const pts: Array<{ x: number; y: number }> = [];
      for (let s = 0; s <= segs; s++) {
        const p = s / segs;
        const jitter =
          s === 0 || s === segs
            ? 0
            : Math.sin(l.seed * 17 + s * 6.4) * (l.thick ? 24 : 13);
        pts.push({
          x: l.x1 + dx * p + nx * jitter,
          y: l.y1 + dy * p + ny * jitter,
        });
      }

      // Luminous column wash for massive sky-strike lightning
      if (l.thick) {
        ctx.globalAlpha = ratio * 0.28;
        ctx.fillStyle = l.color;
        ctx.fillRect(l.x2 - 24, Math.min(l.y1, l.y2), 48, Math.abs(l.y2 - l.y1));
      }

      // Outer violet-electric edge
      ctx.globalAlpha = Math.min(1, ratio * 1.5);
      ctx.strokeStyle = l.color;
      ctx.lineWidth = (l.thick ? 10 : 5.5) * ratio + 2.2;
      ctx.beginPath();
      for (let idx = 0; idx < pts.length; idx++) {
        if (idx === 0) ctx.moveTo(pts[idx].x, pts[idx].y);
        else ctx.lineTo(pts[idx].x, pts[idx].y);
      }
      ctx.stroke();

      // Secondary electric-blue inner rim
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = (l.thick ? 5.6 : 3.2) * ratio + 1.2;
      ctx.stroke();

      // Razor pure-white plasma core
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = (l.thick ? 3.2 : 1.8) * ratio + 0.8;
      ctx.stroke();

      // Crisp deterministic branching offshoot forks!
      if (l.branching) {
        const forkCount = l.thick ? 4 : 2;
        for (let f = 0; f < forkCount; f++) {
          const anchorIdx = Math.min(
            pts.length - 2,
            Math.max(1, Math.floor(((f + 1) / (forkCount + 1)) * pts.length))
          );
          const anchor = pts[anchorIdx];
          const side = f % 2 === 0 ? 1 : -1;
          const forkLen = (l.thick ? 34 : 22) + ((f * 13) % 14);
          const fx1 = anchor.x + (nx * side * 0.72 + (dx / len) * 0.65) * forkLen * 0.55;
          const fy1 = anchor.y + (ny * side * 0.72 + (dy / len) * 0.65) * forkLen * 0.55;
          const fx2 = fx1 + (nx * side * 0.9 + (dx / len) * 0.35) * forkLen * 0.52;
          const fy2 = fy1 + (ny * side * 0.9 + (dy / len) * 0.35) * forkLen * 0.52;

          ctx.strokeStyle = l.color;
          ctx.lineWidth = (l.thick ? 4.2 : 2.6) * ratio + 0.8;
          ctx.beginPath();
          ctx.moveTo(anchor.x, anchor.y);
          ctx.lineTo(fx1, fy1);
          ctx.lineTo(fx2, fy2);
          ctx.stroke();

          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = (l.thick ? 1.8 : 1.1) * ratio + 0.4;
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // 3b. Boss Mưa Băng Trụ (Giant crystalline ice pillars!)
    for (let i = 0; i < this.icePillars.length; i++) {
      const ip = this.icePillars[i];
      const elapsed = 1 - ip.life / ip.maxLife;
      const dropY = elapsed < 0.22 ? (1 - elapsed / 0.22) * -170 : 0;
      const alpha = Math.min(1, (ip.life / ip.maxLife) * 1.8);
      ctx.save();
      ctx.translate(Math.round(ip.x), Math.round(ip.y + dropY));
      ctx.globalAlpha = alpha;
      // Outer dark ice crystal silhouette
      ctx.fillStyle = '#0369a1';
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.lineTo(-14, -14);
      ctx.lineTo(-10, -72);
      ctx.lineTo(0, -86);
      ctx.lineTo(10, -72);
      ctx.lineTo(14, -14);
      ctx.closePath();
      ctx.fill();
      // Luminous frost core
      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(-7, -68, 14, 58);
      ctx.fillStyle = '#f0f9ff';
      ctx.fillRect(-3, -76, 6, 64);
      ctx.restore();
    }

    // 3c. Boss Sweeping Blood Flame / Frost Breath Waves!
    for (let i = 0; i < this.breathWaves.length; i++) {
      const bw = this.breathWaves[i];
      const elapsed = 1 - bw.life / bw.maxLife;
      const alpha = Math.max(0, 1 - elapsed * 0.95);
      const reach = bw.length * Math.min(1, elapsed * 3.5 + 0.35);
      ctx.save();
      ctx.translate(Math.round(bw.x), Math.round(bw.y - 10));
      ctx.rotate(bw.angle);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = alpha * 0.85;

      const grad = ctx.createLinearGradient(0, 0, reach, 0);
      if (bw.isFrost) {
        grad.addColorStop(0, '#f0f9ff');
        grad.addColorStop(0.45, '#38bdf8');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      } else {
        grad.addColorStop(0, '#fef08a');
        grad.addColorStop(0.4, '#ef4444');
        grad.addColorStop(1, 'rgba(185, 28, 28, 0)');
      }
      ctx.fillStyle = grad;

      if (bw.shape === 'line') {
        ctx.fillRect(0, -bw.width * 0.5, reach, bw.width);
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = alpha * 0.55;
        ctx.fillRect(0, -bw.width * 0.18, reach * 0.85, bw.width * 0.36);
      } else {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, reach, -bw.width, bw.width);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = alpha * 0.42;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, reach * 0.72, -bw.width * 0.45, bw.width * 0.45);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // 4. Particles (biome footstep dust & luminous Qi sparks)
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.particles[i];
      if (!p.active) continue;
      ctx.save();
      if (p.additive) ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x - p.size / 2), Math.round(p.y - p.z - p.size / 2), p.size, p.size);
      ctx.restore();
    }

    // 5. Bouncing Floating Damage & Status Numbers (Pop scale on Crits!)
    for (let i = 0; i < this.texts.length; i++) {
      const t = this.texts[i];
      const elapsed = 1 - t.life / t.maxLife;
      const alpha = Math.min(1, (t.life / t.maxLife) * 1.65);

      // Juicy elastic pop scale: crits jump up to 1.42x then settle crisply to 1.0x
      let popScale = 1;
      if (t.crit) {
        if (elapsed < 0.16) {
          popScale = 0.85 + (elapsed / 0.16) * 0.58;
        } else if (elapsed < 0.34) {
          popScale = 1.43 - ((elapsed - 0.16) / 0.18) * 0.43;
        }
      } else if (elapsed < 0.14) {
        popScale = 0.9 + (elapsed / 0.14) * 0.2;
      }

      ctx.save();
      ctx.translate(Math.round(t.x), Math.round(t.y));
      if (popScale !== 1) ctx.scale(popScale, popScale);
      ctx.globalAlpha = alpha;
      ctx.font = `${t.crit ? 900 : 800} ${t.size}px "Be Vietnam Pro", sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = t.crit ? 4 : 3;
      ctx.strokeStyle = t.strokeColor;
      ctx.strokeText(t.text, 0, 0);
      ctx.fillStyle = t.crit ? '#fde047' : t.color;
      ctx.fillText(t.text, 0, 0);
      if (t.crit) {
        // Warm amber-orange inner glow highlight for Crits
        ctx.fillStyle = t.color;
        ctx.globalAlpha = alpha * 0.55;
        ctx.fillText(t.text, 0, 1);
      }
      ctx.restore();
    }
  }
}

/**
 * Đao Tu Skill 2: "Toàn Phong Hỏa Đao" — Vivid multi-vortex fire cyclone column around the blade master!
 */
export function drawFireCyclone(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  intensity = 1
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.globalCompositeOperation = 'lighter';

  // Scorch heat ring at feet
  ctx.save();
  ctx.scale(1, 0.56);
  ctx.globalAlpha = 0.58 * intensity;
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 0, 44 + Math.sin(time * 14) * 3, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 4 stacked rising fiery spiral vortex ribbons tapering upward
  const tiers = 4;
  for (let i = 0; i < tiers; i++) {
    const h = -6 - i * 14;
    const rad = 28 + i * 7 + Math.sin(time * 12 + i * 1.4) * 3;
    const spin = time * (11.5 - i * 1.2) * (i % 2 === 0 ? 1 : -1) + i * 1.3;
    ctx.save();
    ctx.translate(0, h);
    ctx.scale(1, 0.42);
    ctx.rotate(spin);

    // Outer crimson fire ribbon
    ctx.globalAlpha = (0.72 - i * 0.08) * intensity;
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 8 - i * 0.9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 1.45);
    ctx.stroke();

    // Inner bright orange-gold flame tongue
    ctx.globalAlpha = (0.9 - i * 0.08) * intensity;
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 4.4 - i * 0.5;
    ctx.beginPath();
    ctx.arc(0, 0, rad * 0.92, 0.15, Math.PI * 1.3);
    ctx.stroke();

    // Incandescent yellow-white core arc
    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.arc(0, 0, rad * 0.86, 0.35, Math.PI * 1.05);
    ctx.stroke();
    ctx.restore();
  }

  // Rising spiraling fire sparks around the column
  for (let s = 0; s < 6; s++) {
    const phase = (time * 3.2 + s * 0.37) % 1;
    const ang = time * 9.5 + s * 1.05;
    const sr = 24 + phase * 22;
    const sx = Math.cos(ang) * sr;
    const sy = -phase * 58 + Math.sin(ang) * sr * 0.35;
    ctx.globalAlpha = (1 - phase) * 0.95 * intensity;
    ctx.fillStyle = s % 2 === 0 ? '#fef08a' : '#fb923c';
    ctx.fillRect(Math.round(sx - 2), Math.round(sy - 2), 4, 4);
  }

  ctx.restore();
}

/**
 * Draws the Ultimate "Mở Kiếm Vực — Thái Cực Trận" directly on the top-down ground
 * with glowing additive Taiji Yin-Yang + rotating 8 Bagua Trigrams!
 */
export function drawTaijiGroundDomain(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  time: number,
  intensity: number
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(1, 0.74);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = intensity * 0.85;

  const grad = ctx.createRadialGradient(0, 0, 12, 0, 0, radius);
  grad.addColorStop(0, 'rgba(250, 204, 21, 0.34)');
  grad.addColorStop(0.55, 'rgba(94, 234, 212, 0.2)');
  grad.addColorStop(1, 'rgba(14, 165, 233, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.rotate(time * 0.85);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#5eead4';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.82, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 8; i++) {
    ctx.save();
    ctx.rotate((i / 8) * Math.PI * 2);
    const ty = -radius * 0.91;
    ctx.fillStyle = '#fef08a';
    for (let bar = 0; bar < 3; bar++) {
      const broken = ((i >> bar) & 1) === 1;
      const by = ty + bar * 5;
      if (broken) {
        ctx.fillRect(-10, by, 8, 2.5);
        ctx.fillRect(2, by, 8, 2.5);
      } else {
        ctx.fillRect(-10, by, 20, 2.5);
      }
    }
    ctx.restore();
  }
  ctx.restore();

  ctx.save();
  ctx.rotate(-time * 1.3);
  const r = radius * 0.44;
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(0, -r / 2, r / 2, -Math.PI / 2, Math.PI / 2, false);
  ctx.arc(0, r / 2, r / 2, -Math.PI / 2, Math.PI / 2, true);
  ctx.stroke();

  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(0, -r / 2, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5eead4';
  ctx.beginPath();
  ctx.arc(0, r / 2, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

/** Draws glowing golden sealing chains around a stunned/rooted enemy */
export function drawSealingChains(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  time: number
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y - 12));
  ctx.globalCompositeOperation = 'lighter';
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 4, radius + 6, radius * 0.65, 0, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + time * 1.6;
    const cx = Math.cos(a) * (radius + 6);
    const cy = Math.sin(a) * (radius * 0.65) + 4;
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(cx - 2, cy - 2, 4, 4);
  }
  ctx.restore();
}

/**
 * Lôi Tu Ultimate: "Lôi Trì Lãnh Địa" — blazing violet-gold thunder pool formation on the ground!
 */
export function drawThunderDomain(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  time: number,
  intensity: number
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(1, 0.74);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = intensity * 0.88;

  const grad = ctx.createRadialGradient(0, 0, 14, 0, 0, radius);
  grad.addColorStop(0, 'rgba(192, 132, 252, 0.42)');
  grad.addColorStop(0.55, 'rgba(124, 58, 237, 0.25)');
  grad.addColorStop(1, 'rgba(88, 28, 135, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  // Outer electric thunder ring & rotating 8-point lightning star
  ctx.save();
  ctx.rotate(time * 1.15);
  ctx.strokeStyle = '#c084fc';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const r = i % 2 === 0 ? radius * 0.92 : radius * 0.56;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  // Crackling radial lightning veins across the ground pool
  ctx.strokeStyle = '#e9d5ff';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.floor(time * 8) * 0.4;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(
      Math.cos(a + 0.14) * radius * 0.48,
      Math.sin(a + 0.14) * radius * 0.48
    );
    ctx.lineTo(Math.cos(a) * radius * 0.9, Math.sin(a) * radius * 0.9);
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Đao Tu Ultimate: "Huyết Ma Lãnh Địa" — crimson hellfire blood-blade formation on the ground!
 */
export function drawBloodBladeDomain(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  time: number,
  intensity: number
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(1, 0.74);
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = intensity * 0.88;

  const grad = ctx.createRadialGradient(0, 0, 12, 0, 0, radius);
  grad.addColorStop(0, 'rgba(251, 146, 60, 0.42)');
  grad.addColorStop(0.55, 'rgba(220, 38, 38, 0.28)');
  grad.addColorStop(1, 'rgba(127, 29, 29, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  // Spinning crimson blade-tooth outer circle
  ctx.save();
  ctx.rotate(-time * 1.1);
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#fb923c';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.76, a, a + 0.55);
    ctx.stroke();
  }
  ctx.restore();

  // Inner fiery pentagram rune
  ctx.save();
  ctx.rotate(time * 0.7);
  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = ((i * 2) % 5) * ((Math.PI * 2) / 5);
    const px = Math.cos(a) * radius * 0.52;
    const py = Math.sin(a) * radius * 0.52;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

/**
 * Đao Tu Skill 3 (Bá Thể Xung Phong) protective Qi Shield dome around cultivator!
 */
export function drawQiShield(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  ratio: number
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y - 14));
  ctx.globalCompositeOperation = 'lighter';
  const pulse = 22 + Math.sin(time * 9) * 1.6;
  ctx.fillStyle = 'rgba(251, 146, 60, 0.16)';
  ctx.beginPath();
  ctx.arc(0, 0, pulse, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#fb923c';
  ctx.globalAlpha = 0.55 + ratio * 0.35;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, pulse, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#fef08a';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 0, pulse - 3, time * 2, time * 2 + Math.PI * 1.15);
  ctx.stroke();
  ctx.restore();
}
