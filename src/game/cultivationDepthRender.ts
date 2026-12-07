import type { SecretRealmChest, WorldRelicSpot } from './cultivationDepth';
import { SECRET_REALM_SIZE } from './cultivationDepth';

/**
 * Draws the subtle Hóa Thần+ Realm Suppression Pressure Ring (Uy Áp Cảnh Giới) under the cultivator's feet.
 */
export function drawRealmSuppressionRing(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  color: string
): void {
  const pulse = 0.65 + Math.sin(time * 2.6) * 0.2;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(1, 0.7);
  ctx.globalCompositeOperation = 'lighter';

  const grad = ctx.createRadialGradient(0, 0, 26, 0, 0, 145);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(0.75, 'rgba(250, 204, 21, 0.08)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, 145, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(time * 0.35);
  ctx.strokeStyle = color;
  ctx.globalAlpha = 0.22 * pulse;
  ctx.lineWidth = 1.6;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.arc(0, 0, 132, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

/**
 * Draws a trembling Fear / Suppression icon above weak monsters affected by Uy Áp Cảnh Giới.
 */
export function drawFearIcon(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  time: number
): void {
  const jitterX = Math.sin(time * 36) * 2.2;
  const rx = Math.round(x + jitterX);
  const ry = Math.round(y - radius - 26);

  ctx.save();
  ctx.translate(rx, ry);
  // Dark crisp badge backing
  ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
  ctx.beginPath();
  ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // Sweat drop & trembling exclamation
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(-1.5, -5.5, 3, 6.5);
  ctx.fillRect(-1.5, 2.8, 3, 2.5);
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(7, -6, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draws the glowing Miniature Spirit Chibi (Nguyên Anh Tiểu Nhân) flying rapidly during Nguyên Anh Xuất Khiếu!
 */
export function drawNascentSoulSpirit(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number,
  remainingRatio: number
): void {
  const hover = Math.sin(time * 12) * 3.5;
  const rx = Math.round(x);
  const ry = Math.round(y - 16 + hover);

  ctx.save();
  ctx.translate(rx, ry);

  // Ethereal radiant halo
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const grad = ctx.createRadialGradient(0, 0, 3, 0, 0, 28);
  grad.addColorStop(0, 'rgba(254, 240, 138, 0.92)');
  grad.addColorStop(0.45, 'rgba(192, 132, 252, 0.55)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.fill();

  // Orbiting soul protection ring
  ctx.rotate(time * 5);
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(0, 0, 16, 0, Math.PI * 1.45);
  ctx.stroke();
  ctx.restore();

  // Tiny luminous golden-violet chibi spirit sitting in lotus pose!
  ctx.fillStyle = '#fef08a';
  ctx.beginPath();
  ctx.arc(0, -6, 6, 0, Math.PI * 2); // head
  ctx.fill();
  ctx.fillStyle = '#e9d5ff';
  ctx.beginPath();
  ctx.ellipse(0, 3, 6.5, 5.5, 0, 0, Math.PI * 2); // lotus body
  ctx.fill();
  ctx.strokeStyle = '#c084fc';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Topknot & bright spirit eyes
  ctx.fillStyle = '#facc15';
  ctx.fillRect(-2, -13.5, 4, 3);
  ctx.fillStyle = '#3b0764';
  ctx.fillRect(-2.5, -7, 1.8, 1.8);
  ctx.fillRect(1, -7, 1.8, 1.8);

  // Rebirth countdown arc
  ctx.strokeStyle = '#5eead4';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, 21, -Math.PI * 0.5, -Math.PI * 0.5 + remainingRatio * Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

/**
 * Draws a Hidden Ancient Relic / Cave Array (Di Tích / Động Phủ Cổ Tu Sĩ) on the world map.
 */
export function drawWorldRelicSpot(
  ctx: CanvasRenderingContext2D,
  relic: WorldRelicSpot,
  respawnTimer: number,
  time: number,
  highlighted: boolean
): void {
  const rx = Math.round(relic.x);
  const ry = Math.round(relic.y);
  const ready = respawnTimer <= 0;

  ctx.save();
  ctx.translate(rx, ry);

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 30, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  if (!ready) {
    // Dim sealed stone circle
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.ellipse(0, 2, 24, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
    return;
  }

  const pulse = 0.72 + Math.sin(time * 3.8 + rx * 0.01) * 0.25;

  // Radiant golden-violet floor rune ring
  ctx.save();
  ctx.scale(1, 0.65);
  ctx.globalCompositeOperation = 'lighter';
  const grad = ctx.createRadialGradient(0, 0, 6, 0, 0, highlighted ? 48 : 38);
  grad.addColorStop(0, 'rgba(250, 204, 21, 0.55)');
  grad.addColorStop(0.55, 'rgba(168, 85, 247, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, highlighted ? 48 : 38, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(time * 0.75);
  ctx.strokeStyle = highlighted ? '#fef08a' : '#facc15';
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.8 * pulse;
  ctx.beginPath();
  ctx.arc(0, 0, 27, 0, Math.PI * 2);
  ctx.stroke();

  // Inner hexagram
  ctx.strokeStyle = '#c084fc';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const px = Math.cos(a) * 20;
    const py = Math.sin(a) * 20;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.stroke();
  ctx.restore();

  if (relic.kind === 'hidden_cave') {
    // Ancient glowing cliff archway stone door
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-20, -34, 40, 36);
    ctx.fillStyle = '#334155';
    ctx.fillRect(-18, -32, 36, 33);
    ctx.fillStyle = '#1e1b4b';
    ctx.beginPath();
    ctx.arc(0, -14, 12, Math.PI, 0);
    ctx.lineTo(12, 1);
    ctx.lineTo(-12, 1);
    ctx.closePath();
    ctx.fill();
    // Glowing golden inner seal
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = `rgba(250, 204, 21, ${(0.55 * pulse).toFixed(2)})`;
    ctx.fillRect(-6, -20, 12, 18);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(-14, -34, 28, 3);
    ctx.restore();
  } else {
    // Floating carved rune obelisk atop the Cổ Trận
    const bob = Math.sin(time * 4) * 3;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-7, -34 + bob, 14, 26);
    ctx.fillStyle = '#475569';
    ctx.fillRect(-5, -32 + bob, 10, 22);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-2, -28 + bob, 4, 4);
    ctx.fillRect(-2, -21 + bob, 4, 4);
    ctx.fillRect(-2, -14 + bob, 4, 4);
  }

  // Subtle name tag when close or highlighted
  if (highlighted) {
    ctx.font = 'bold 10px system-ui, sans-serif';
    const tw = ctx.measureText(relic.name).width;
    ctx.fillStyle = 'rgba(10, 12, 26, 0.85)';
    ctx.fillRect(-tw * 0.5 - 6, -54, tw + 12, 15);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1;
    ctx.strokeRect(-tw * 0.5 - 6, -54, tw + 12, 15);
    ctx.fillStyle = '#fef08a';
    ctx.textAlign = 'center';
    ctx.fillText(relic.name, 0, -43);
  }

  ctx.restore();
}

/**
 * Draws a Swirling Purple Spatial Rift (Vết Nứt Bí Cảnh) on the overworld map!
 */
export function drawSpatialRift(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  timeLeft: number,
  time: number
): void {
  const rx = Math.round(x);
  const ry = Math.round(y);
  const fade = Math.min(1, timeLeft / 4);

  ctx.save();
  ctx.translate(rx, ry);
  ctx.globalAlpha = fade;

  // Ground shadow vortex
  ctx.fillStyle = 'rgba(24, 9, 48, 0.65)';
  ctx.beginPath();
  ctx.ellipse(0, 6, 36, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Swirling cosmic tear
  ctx.save();
  ctx.translate(0, -24);
  ctx.globalCompositeOperation = 'lighter';

  const grad = ctx.createRadialGradient(0, 0, 4, 0, 0, 46);
  grad.addColorStop(0, '#f5d0fe');
  grad.addColorStop(0.35, 'rgba(168, 85, 247, 0.78)');
  grad.addColorStop(0.75, 'rgba(99, 102, 241, 0.35)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(0, 0, 32, 46, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rotating spatial fracture rings
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.rotate(time * (1.8 + i * 0.7) * (i % 2 === 0 ? 1 : -1));
    ctx.strokeStyle = i === 0 ? '#fde047' : i === 1 ? '#e879f9' : '#818cf8';
    ctx.lineWidth = 2.2 - i * 0.4;
    ctx.beginPath();
    ctx.ellipse(0, 0, 14 + i * 7, 26 + i * 6, 0, 0, Math.PI * 1.6);
    ctx.stroke();
    ctx.restore();
  }

  // Dark void slit core
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = '#090314';
  ctx.beginPath();
  ctx.ellipse(0, 0, 8 + Math.sin(time * 9) * 1.5, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#f0abfc';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.restore();

  // Countdown label above rift
  const label = `Vết Nứt Bí Cảnh (${Math.ceil(timeLeft)}s)`;
  ctx.font = 'bold 10px system-ui, sans-serif';
  const tw = ctx.measureText(label).width;
  ctx.fillStyle = 'rgba(20, 8, 42, 0.9)';
  ctx.fillRect(-tw * 0.5 - 6, -80, tw + 12, 16);
  ctx.strokeStyle = '#d946ef';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(-tw * 0.5 - 6, -80, tw + 12, 16);
  ctx.fillStyle = '#f5d0fe';
  ctx.textAlign = 'center';
  ctx.fillText(label, 0, -68.5);

  ctx.restore();
}

/**
 * Draws the 1400x1400 Secret Realm Arena (Đấu Trường Bí Cảnh Không Gian).
 */
export function drawSecretRealmArenaFloor(
  ctx: CanvasRenderingContext2D,
  camX: number,
  camY: number,
  viewW: number,
  viewH: number,
  time: number
): void {
  const S = SECRET_REALM_SIZE;
  // Deep cosmic obsidian backdrop
  ctx.fillStyle = '#090518';
  ctx.fillRect(camX - 40, camY - 40, viewW + 80, viewH + 80);

  // Inner carved astral platform
  const pad = 80;
  ctx.fillStyle = '#140c2c';
  ctx.fillRect(pad, pad, S - pad * 2, S - pad * 2);

  // Subtle carved grid tiles inside viewport only (60 FPS viewport culling!)
  const tile = 64;
  const startX = Math.max(pad, Math.floor(camX / tile) * tile);
  const endX = Math.min(S - pad, camX + viewW + tile);
  const startY = Math.max(pad, Math.floor(camY / tile) * tile);
  const endY = Math.min(S - pad, camY + viewH + tile);

  ctx.strokeStyle = 'rgba(139, 92, 246, 0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = startX; x <= endX; x += tile) {
    ctx.moveTo(x, startY);
    ctx.lineTo(x, endY);
  }
  for (let y = startY; y <= endY; y += tile) {
    ctx.moveTo(startX, y);
    ctx.lineTo(endX, y);
  }
  ctx.stroke();

  // Glowing golden-violet border runes
  ctx.strokeStyle = '#a855f7';
  ctx.lineWidth = 4;
  ctx.strokeRect(pad, pad, S - pad * 2, S - pad * 2);
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(pad + 10, pad + 10, S - (pad + 10) * 2, S - (pad + 10) * 2);

  // Center astral formation ring
  ctx.save();
  ctx.translate(S * 0.5, S * 0.5);
  ctx.globalCompositeOperation = 'lighter';
  ctx.rotate(time * 0.2);
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, 220, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(250, 204, 21, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(0, 0, 140, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/**
 * Draws a Treasure Chest or Rare Herb inside the 1400x1400 Secret Realm Arena.
 */
export function drawSecretRealmChest(
  ctx: CanvasRenderingContext2D,
  chest: SecretRealmChest,
  time: number,
  highlighted: boolean
): void {
  const rx = Math.round(chest.x);
  const ry = Math.round(chest.y);
  ctx.save();
  ctx.translate(rx, ry);

  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.beginPath();
  ctx.ellipse(0, 4, 18, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  if (chest.opened) {
    ctx.fillStyle = '#334155';
    ctx.fillRect(-13, -10, 26, 12);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(-11, -8, 22, 8);
    ctx.restore();
    return;
  }

  // Radiant golden treasure halo
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const grad = ctx.createRadialGradient(0, -6, 2, 0, -6, highlighted ? 36 : 26);
  grad.addColorStop(0, chest.kind === 'rare_herb' ? 'rgba(52, 211, 153, 0.65)' : 'rgba(250, 204, 21, 0.7)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, -6, highlighted ? 36 : 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (chest.kind === 'rare_herb') {
    const sway = Math.sin(time * 5 + rx) * 2;
    ctx.fillStyle = '#10b981';
    ctx.fillRect(-2, -16, 4, 16);
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.ellipse(-6 + sway, -14, 6, 3, -0.4, 0, Math.PI * 2);
    ctx.ellipse(6 + sway, -12, 6, 3, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(sway * 0.5, -20, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Ornate Gold-Trimmed Ancient Treasure Chest
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-15, -18, 30, 20);
    ctx.fillStyle = '#92400e';
    ctx.fillRect(-13, -16, 26, 16);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-13, -16, 26, 4);
    ctx.fillRect(-13, -8, 26, 2);
    ctx.fillRect(-3, -11, 6, 6);
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(-1.5, -9.5, 3, 3);
  }

  ctx.restore();
}

/**
 * Draws the Southern Exit Portal inside the 1400x1400 Secret Realm Arena.
 */
export function drawSecretRealmExitPortal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  cleared: boolean,
  time: number
): void {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  ctx.save();
  ctx.scale(1, 0.65);
  ctx.globalCompositeOperation = 'lighter';
  const grad = ctx.createRadialGradient(0, 0, 8, 0, 0, 48);
  grad.addColorStop(0, cleared ? 'rgba(45, 212, 191, 0.85)' : 'rgba(125, 211, 252, 0.55)');
  grad.addColorStop(0.6, 'rgba(250, 204, 21, 0.25)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, 48, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(-time * 1.4);
  ctx.strokeStyle = cleared ? '#5eead4' : '#7dd3fc';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, Math.PI * 1.6);
  ctx.stroke();
  ctx.restore();

  const label = cleared ? 'Cổng Thoát Bí Cảnh (Đã Dọn!)' : 'Cổng Thoát Bí Cảnh';
  ctx.font = 'bold 10px system-ui, sans-serif';
  const tw = ctx.measureText(label).width;
  ctx.fillStyle = 'rgba(6, 20, 34, 0.9)';
  ctx.fillRect(-tw * 0.5 - 6, -42, tw + 12, 16);
  ctx.strokeStyle = '#5eead4';
  ctx.lineWidth = 1;
  ctx.strokeRect(-tw * 0.5 - 6, -42, tw + 12, 16);
  ctx.fillStyle = '#ccfbf1';
  ctx.textAlign = 'center';
  ctx.fillText(label, 0, -30.5);

  ctx.restore();
}
