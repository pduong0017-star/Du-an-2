import React from 'react';
import { Compass, Shield, Skull } from 'lucide-react';
import type { HudSnapshot } from '../game/types';

interface MinimapProps {
  hud: HudSnapshot;
  onToggleCombatMode: () => void;
  onOpenWorldMap: () => void;
}

export const Minimap: React.FC<MinimapProps> = ({
  hud,
  onToggleCombatMode,
  onOpenWorldMap,
}) => {
  const isPk = hud.combatMode === 'pk';
  const isIceZone = hud.zoneId === 'huyen_bang_coc';
  const isFireZone = hud.zoneId === 'xich_hoa_hoang_mac';
  const isPoisonZone = hud.zoneId === 'van_doc_dam_lay';
  const isThunderZone = hud.zoneId === 'loi_minh_son_mach';
  const isGhostZone = hud.zoneId === 'u_minh_co_thanh';
  const isAscensionZone = hud.zoneId === 'dang_tien_dai';
  const isImmortalZone = hud.zoneId === 'nam_thien_tien_vuc';

  const bgClass = hud.inSecretRealm
    ? 'bg-[#170b2c]/96'
    : isIceZone
      ? 'bg-[#2a4d6c]/92'
      : isFireZone
        ? 'bg-[#5c2714]/92'
        : isPoisonZone
          ? 'bg-[#16291e]/92'
          : isThunderZone
            ? 'bg-[#211838]/92'
            : isGhostZone
              ? 'bg-[#121e28]/92'
              : isAscensionZone
                ? 'bg-[#453112]/94'
                : isImmortalZone
                  ? 'bg-[#0e1435]/95'
                  : 'bg-[#1e4632]/92';

  return (
    <div className="pointer-events-auto flex flex-col items-end gap-1 select-none">
      {/* Compact Square Top-Right Minimap */}
      <div
        data-testid="minimap"
        className={`relative w-[104px] h-[74px] sm:w-[122px] sm:h-[86px] rounded-md overflow-hidden border ${
          hud.inSecretRealm ? 'border-fuchsia-400/80' : 'border-amber-400/55'
        } ${bgClass}`}
      >
        {/* Static World Region Landmarks per Zone */}
        {hud.inSecretRealm ? (
          <>
            <div className="absolute inset-2 rounded border border-violet-400/45 bg-violet-950/35" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-fuchsia-300/45 bg-fuchsia-500/15" />
          </>
        ) : isIceZone ? (
          <>
            {/* West Cloud-Sea & Tuyết Cảng Pier */}
            <div className="absolute inset-y-0 left-0 w-[14%] bg-sky-200/45 border-r border-sky-200/50" />
            <div
              className="absolute bg-slate-300/80"
              style={{ left: '10%', top: '50%', width: '16%', height: '8%' }}
            />
            {/* North Hàn Băng Tế Đàn */}
            <div
              className="absolute rounded-full bg-[#15304d] border border-sky-300/65"
              style={{ left: '38%', top: '8%', width: '32%', height: '28%' }}
            />
            {/* Frozen Stream in East */}
            <div
              className="absolute top-2 bottom-2 w-[3px] bg-cyan-200/80"
              style={{ left: '68%' }}
            />
            {/* Snow Paths */}
            <div
              className="absolute bg-slate-100/55"
              style={{ left: '24%', top: '52%', width: '62%', height: '4%' }}
            />
            <div
              className="absolute bg-slate-100/55"
              style={{ left: '52%', top: '28%', width: '4%', height: '26%' }}
            />
          </>
        ) : isFireZone ? (
          <>
            {/* West Cloud-Sea & Xích Cảng Pier */}
            <div className="absolute inset-y-0 left-0 w-[12%] bg-amber-500/40 border-r border-orange-300/45" />
            <div
              className="absolute bg-stone-500/85"
              style={{ left: '8%', top: '50%', width: '22%', height: '6%' }}
            />
            {/* Glowing Lava River across central desert */}
            <div
              className="absolute top-2 bottom-2 w-[5px] bg-orange-400/90"
              style={{ left: '61%' }}
            />
            {/* North Hỏa Kỳ Lân Volcanic Altar */}
            <div
              className="absolute rounded-full bg-[#38100a] border border-orange-400/75"
              style={{ left: '34%', top: '7%', width: '30%', height: '26%' }}
            />
            {/* Central Hỏa Thần Điện Plaza */}
            <div
              className="absolute rounded-md bg-[#7c2d12]/90 border border-amber-300/60"
              style={{ left: '26%', top: '44%', width: '24%', height: '22%' }}
            />
            {/* Desert Stone Roads & Bridges */}
            <div
              className="absolute bg-amber-200/50"
              style={{ left: '48%', top: '52%', width: '40%', height: '4%' }}
            />
            <div
              className="absolute bg-amber-200/50"
              style={{ left: '46%', top: '28%', width: '4%', height: '24%' }}
            />
          </>
        ) : isPoisonZone ? (
          <>
            {/* West Misty Pier */}
            <div className="absolute inset-y-0 left-0 w-[12%] bg-emerald-900/70 border-r border-emerald-400/40" />
            <div
              className="absolute bg-amber-800/85"
              style={{ left: '8%', top: '50%', width: '22%', height: '6%' }}
            />
            {/* Emerald Bubbling Poison Lakes */}
            <div
              className="absolute rounded-full bg-emerald-400/55 border border-lime-300/60"
              style={{ left: '56%', top: '38%', width: '24%', height: '26%' }}
            />
            <div
              className="absolute rounded-full bg-emerald-400/45 border border-lime-300/50"
              style={{ left: '34%', top: '68%', width: '22%', height: '18%' }}
            />
            {/* North Cửu U Độc Đàn */}
            <div
              className="absolute rounded-full bg-[#132a1d] border border-lime-400/70"
              style={{ left: '35%', top: '7%', width: '30%', height: '26%' }}
            />
            {/* Central Vạn Độc Môn Stilt Outpost */}
            <div
              className="absolute rounded-md bg-[#2a3b2c]/90 border border-emerald-300/55"
              style={{ left: '24%', top: '42%', width: '22%', height: '22%' }}
            />
            {/* Plank Bridges */}
            <div
              className="absolute bg-amber-700/80"
              style={{ left: '44%', top: '50%', width: '42%', height: '4%' }}
            />
          </>
        ) : isThunderZone ? (
          <>
            {/* West Cloud-Sea & Lôi Cảng Pier */}
            <div className="absolute inset-y-0 left-0 w-[12%] bg-violet-900/65 border-r border-violet-400/50" />
            <div
              className="absolute bg-amber-400/75"
              style={{ left: '8%', top: '52%', width: '20%', height: '5%' }}
            />
            {/* Misty Mountain Chasms */}
            <div
              className="absolute top-2 bottom-2 w-[4px] bg-[#0d091c]"
              style={{ left: '46%' }}
            />
            <div
              className="absolute left-[22%] right-[16%] h-[4px] bg-[#0d091c]"
              style={{ top: '34%' }}
            />
            {/* North Lôi Đế Đàn */}
            <div
              className="absolute rounded-full bg-[#1a1033] border border-violet-400/80"
              style={{ left: '37%', top: '7%', width: '28%', height: '24%' }}
            />
            {/* Central Lôi Thần Điện */}
            <div
              className="absolute rounded-md bg-[#3b1d6e]/90 border border-amber-300/70"
              style={{ left: '22%', top: '44%', width: '20%', height: '20%' }}
            />
            {/* Suspension Stone Bridges */}
            <div
              className="absolute bg-amber-300/70"
              style={{ left: '42%', top: '52%', width: '44%', height: '4%' }}
            />
            <div
              className="absolute bg-amber-300/70"
              style={{ left: '51%', top: '28%', width: '4%', height: '24%' }}
            />
          </>
        ) : isGhostZone ? (
          <>
            {/* West Cloud-Sea & U Minh Cảng Pier */}
            <div className="absolute inset-y-0 left-0 w-[12%] bg-teal-950/75 border-r border-teal-400/45" />
            <div
              className="absolute bg-slate-400/75"
              style={{ left: '8%', top: '52%', width: '20%', height: '5%' }}
            />
            {/* Glowing Emerald-Violet Sông Vong Xuyên */}
            <div
              className="absolute top-2 bottom-2 w-[5px] bg-teal-400/80"
              style={{ left: '47%' }}
            />
            {/* North Diêm La Đàn */}
            <div
              className="absolute rounded-full bg-[#0d1924] border border-emerald-400/75"
              style={{ left: '37%', top: '7%', width: '28%', height: '24%' }}
            />
            {/* Central Diêm La Cổ Điện */}
            <div
              className="absolute rounded-md bg-[#162736]/92 border border-teal-300/65"
              style={{ left: '22%', top: '44%', width: '20%', height: '20%' }}
            />
            {/* Cầu Nại Hà & Ancient City Roads */}
            <div
              className="absolute bg-teal-200/55"
              style={{ left: '42%', top: '52%', width: '44%', height: '4%' }}
            />
            <div
              className="absolute bg-teal-200/55"
              style={{ left: '51%', top: '28%', width: '4%', height: '24%' }}
            />
          </>
        ) : isAscensionZone ? (
          <>
            {/* Golden Cloud Sea Border Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-amber-300/15 via-transparent to-amber-200/20" />
            {/* South Bến Linh Chu Platform */}
            <div
              className="absolute rounded bg-[#f5efe0]/80 border border-amber-300/75"
              style={{ left: '34%', top: '76%', width: '32%', height: '14%' }}
            />
            {/* Central Ngô Đồng Wings */}
            <div
              className="absolute rounded bg-[#f1e7cf]/78 border border-amber-400/60"
              style={{ left: '16%', top: '44%', width: '68%', height: '22%' }}
            />
            {/* Wide Bậc Thang Đăng Tiên Spine */}
            <div
              className="absolute bg-amber-200/90"
              style={{ left: '45%', top: '24%', width: '10%', height: '58%' }}
            />
            {/* Kim Long Đài Boss Platform */}
            <div
              className="absolute rounded-full bg-[#e6d5ad]/85 border border-rose-400/75"
              style={{ left: '36%', top: '25%', width: '28%', height: '18%' }}
            />
            {/* North Đăng Tiên Cổ Trận (Glowing Golden Circle) */}
            <div
              className="absolute rounded-full bg-amber-300/35 border-2 border-yellow-200"
              style={{ left: '39%', top: '5%', width: '22%', height: '18%' }}
            />
          </>
        ) : isImmortalZone ? (
          <>
            {/* Rainbow Bridges linking the 7 Floating Tiên Đảo */}
            <div
              className="absolute bg-gradient-to-r from-cyan-300 via-amber-200 to-fuchsia-300 opacity-85"
              style={{ left: '22%', top: '50%', width: '56%', height: '3.5%' }}
            />
            <div
              className="absolute bg-gradient-to-b from-amber-200 via-cyan-300 to-fuchsia-300 opacity-85"
              style={{ left: '48.5%', top: '18%', width: '3.5%', height: '62%' }}
            />
            {/* 7 Floating Jade & White-Gold Islands */}
            {/* South Arrival Dock Island */}
            <div
              className="absolute rounded-full bg-emerald-200/80 border border-amber-200"
              style={{ left: '39%', top: '77%', width: '22%', height: '14%' }}
            />
            {/* Central Nam Thiên Môn Island */}
            <div
              className="absolute rounded-full bg-amber-100/85 border border-amber-300"
              style={{ left: '37%', top: '41%', width: '26%', height: '20%' }}
            />
            {/* West Ao Sen Vàng Island */}
            <div
              className="absolute rounded-full bg-teal-300/80 border border-amber-200"
              style={{ left: '12%', top: '42%', width: '18%', height: '18%' }}
            />
            {/* East Tiên Cung Lưu Ly Island */}
            <div
              className="absolute rounded-full bg-sky-200/80 border border-amber-200"
              style={{ left: '70%', top: '42%', width: '18%', height: '18%' }}
            />
            {/* NW Cổng Hạ Phàm Island */}
            <div
              className="absolute rounded-full bg-cyan-300/75 border border-sky-200"
              style={{ left: '16%', top: '14%', width: '17%', height: '15%' }}
            />
            {/* NE Vườn Bàn Đào Tiên Island */}
            <div
              className="absolute rounded-full bg-pink-200/80 border border-amber-200"
              style={{ left: '67%', top: '14%', width: '17%', height: '15%' }}
            />
            {/* North Tinh Tú Đạo Đàn (Boss Island) */}
            <div
              className="absolute rounded-full bg-fuchsia-300/55 border border-amber-300"
              style={{ left: '38%', top: '7%', width: '24%', height: '18%' }}
            />
          </>
        ) : (
          <>
            {/* West Cloud-Sea & Bến Linh Chu Pier */}
            <div className="absolute inset-y-0 left-0 w-[12%] bg-sky-400/55 border-r border-sky-200/45" />
            <div
              className="absolute bg-[#b4a792]/85"
              style={{ left: '8%', top: '54%', width: '28%', height: '5%' }}
            />
            {/* North Cổ Kiếm Đàn (Dark Altar) */}
            <div
              className="absolute rounded-full bg-[#2a1d35] border border-rose-500/45"
              style={{ left: '32%', top: '7%', width: '28%', height: '26%' }}
            />
            {/* Central Thanh Vân Trấn (Safe Plaza) */}
            <div
              className="absolute rounded-md bg-[#64748b]/85 border border-amber-300/55"
              style={{ left: '34%', top: '44%', width: '24%', height: '24%' }}
            />
            {/* East Bamboo Stream */}
            <div
              className="absolute top-2 bottom-2 w-[3px] bg-sky-400/75"
              style={{ left: '75%' }}
            />
            {/* Stone Roads */}
            <div
              className="absolute bg-[#a39987]/70"
              style={{ left: '44%', top: '28%', width: '3.5%', height: '20%' }}
            />
            <div
              className="absolute bg-[#a39987]/70"
              style={{ left: '56%', top: '55%', width: '32%', height: '4%' }}
            />
          </>
        )}

        {/* Live Entity Dots */}
        {hud.minimapDots.map((dot, idx) => {
          const leftPct = Math.max(3, Math.min(97, (dot.x / hud.worldWidth) * 100));
          const topPct = Math.max(3, Math.min(97, (dot.y / hud.worldHeight) * 100));
          if (dot.kind === 'player') {
            return (
              <span
                key={`p_${idx}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white border border-teal-400 z-20"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              />
            );
          }
          if (dot.kind === 'dock') {
            return (
              <span
                key={`d_${idx}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-cyan-300 border border-amber-200 z-10"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              />
            );
          }
          if (dot.kind === 'boss') {
            return (
              <span
                key={`b_${idx}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rotate-45 bg-rose-500 border border-amber-200 z-10"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              />
            );
          }
          if (dot.kind === 'remote') {
            return (
              <span
                key={`r_${idx}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-sky-400 z-10"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              />
            );
          }
          if (dot.kind === 'rift') {
            return (
              <span
                key={`rf_${idx}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-fuchsia-400 border border-white animate-pulse z-20"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              />
            );
          }
          if (dot.kind === 'relic') {
            return (
              <span
                key={`rl_${idx}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 rotate-45 bg-amber-300 border border-yellow-100 z-10"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              />
            );
          }
          if (dot.kind === 'chest') {
            return (
              <span
                key={`ch_${idx}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-[2px] bg-amber-400 border border-yellow-100 z-10"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              />
            );
          }
          if (dot.kind === 'exit') {
            return (
              <span
                key={`ex_${idx}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-cyan-300 border border-white z-20"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              />
            );
          }
          if (dot.kind === 'npc') {
            return (
              <span
                key={`n_${idx}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-sm bg-amber-300"
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              />
            );
          }
          return (
            <span
              key={`e_${idx}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-rose-500/90"
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
            />
          );
        })}

        {/* Region micro-label inside minimap */}
        <div className="absolute inset-x-0 bottom-0 px-1 py-[1px] bg-[#040914]/84 text-[8px] font-bold text-teal-200 truncate text-center">
          {hud.inSecretRealm ? 'Bí Cảnh Cổ Tu' : hud.regionName.split('·')[0].trim()}
        </div>
      </div>

      {/* World Map Button (Open Bản Đồ Thế Giới anytime) */}
      <button
        type="button"
        data-testid="btn-open-world-map"
        onClick={onOpenWorldMap}
        className="touch-btn flex items-center justify-center gap-1 w-[104px] sm:w-[122px] min-h-[26px] px-2 py-0.5 rounded-md border bg-[#1b160d]/92 border-amber-400/75 text-amber-200 text-[10px] font-bold hover:bg-[#2a2113]"
      >
        <Compass className="w-3 h-3 text-amber-300 shrink-0" />
        <span>Bản Đồ Thế Giới</span>
      </button>

      {/* Hòa Bình / Đồ Sát (PvP) Toggle */}
      <button
        type="button"
        data-testid="btn-pvp-toggle"
        onClick={onToggleCombatMode}
        className={`touch-btn flex items-center justify-center gap-1 w-[104px] sm:w-[122px] min-h-[26px] px-2 py-0.5 rounded-md border text-[10px] font-bold ${
          isPk
            ? 'bg-rose-950/90 border-rose-400 text-rose-200'
            : 'bg-[#081524]/88 border-teal-400/55 text-teal-200'
        }`}
      >
        {isPk ? <Skull className="w-3 h-3 shrink-0" /> : <Shield className="w-3 h-3 shrink-0" />}
        <span>{isPk ? 'Đồ Sát (PvP)' : 'Hòa Bình'}</span>
      </button>
    </div>
  );
};
