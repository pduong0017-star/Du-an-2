import React from 'react';
import { BookOpen, Check, Compass, Shield, Sparkles, X } from 'lucide-react';
import {
  KIM_DAN_GRADES,
  MANUAL_CATALOG,
  MAX_EQUIPPED_MANUALS,
  QUALITY_META,
  REALM_PRIVILEGES,
} from '../game/cultivationDepth';
import type { HudSnapshot, ManualId } from '../game/types';

interface CultivationManualModalProps {
  hud: HudSnapshot;
  onToggleEquip: (id: ManualId) => void;
  onUseEnvPill: () => void;
  onClose: () => void;
}

export const CultivationManualModal: React.FC<CultivationManualModalProps> = ({
  hud,
  onToggleEquip,
  onUseEnvPill,
  onClose,
}) => {
  const sortedOwned = [...hud.ownedManuals].sort(
    (a, b) =>
      QUALITY_META[MANUAL_CATALOG[b].quality].order -
      QUALITY_META[MANUAL_CATALOG[a].quality].order
  );

  const kimDanCfg = hud.kimDanGrade ? KIM_DAN_GRADES[hud.kimDanGrade] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-2.5 select-none"
      data-testid="cultivation-manual-modal"
    >
      <div className="relative flex w-full max-w-[760px] max-h-[90vh] flex-col overflow-hidden rounded-2xl border border-teal-400/45 bg-[#090e1b]/95 text-slate-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-teal-400/20 px-3.5 py-2">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-teal-300/60 bg-teal-500/20 text-teal-200">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-extrabold tracking-wide text-amber-200 uppercase">
                Công Pháp · Linh Căn · Cảnh Giới
              </div>
              <div className="text-[10px] text-slate-300">
                {hud.playerName} · {hud.sectName} · Sát thương +{hud.damageBonusPct}%
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-testid="btn-close-manuals"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-600/70 bg-slate-900/90 text-slate-300 hover:border-amber-300/60 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body: 2 Compact Landscape Columns */}
        <div className="grid flex-1 grid-cols-1 md:grid-cols-12 gap-2.5 overflow-y-auto p-3">
          {/* LEFT COLUMN (5 cols): Linh Căn, Khí Vận, Kim Đan, Đặc Quyền Cảnh Giới */}
          <div className="md:col-span-5 flex flex-col gap-2">
            {/* Spirit Root + Luck Card */}
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/75 p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Linh Căn & Khí Vận
                </span>
                <span
                  className="rounded border px-1.5 py-0.5 text-[9px] font-bold"
                  style={{
                    borderColor: `${hud.spiritRootColor}88`,
                    color: hud.spiritRootColor,
                    backgroundColor: 'rgba(15, 23, 42, 0.85)',
                  }}
                >
                  {hud.spiritRootRarityLabel}
                </span>
              </div>
              <div className="mt-1 flex items-center justify-between">
                <div className="text-sm font-black" style={{ color: hud.spiritRootColor }}>
                  {hud.spiritRootName}
                </div>
                <div className="flex items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-950/50 px-2 py-0.5 text-[11px] font-bold text-sky-200">
                  <Compass className="h-3 w-3 text-amber-300" />
                  Khí Vận: <span className="text-yellow-200">{hud.totalLuck}</span>/100
                </div>
              </div>
              <p className="mt-1 text-[10px] leading-snug text-slate-300">{hud.spiritRootDesc}</p>
              <div className="mt-1.5 text-[9px] text-slate-400">
                ✦ Gặp Chưởng Môn Truyền Công tại Quảng Trường để <strong>Tẩy Tủy / Đổi Linh Căn</strong>.
              </div>
            </div>

            {/* Kim Đan & Pills Micro-Strip */}
            <div className="grid grid-cols-2 gap-1.5">
              <div className="rounded-xl border border-amber-400/30 bg-amber-950/20 p-2">
                <div className="text-[9px] font-bold uppercase text-amber-300/80">Phẩm Kim Đan</div>
                <div className="mt-0.5 text-[11px] font-extrabold text-yellow-200 truncate">
                  {kimDanCfg ? kimDanCfg.shortName : 'Chưa Kết Đan'}
                </div>
                <div className="text-[9px] text-slate-400">
                  {kimDanCfg ? `+${Math.round(kimDanCfg.statBonusMult * 100)}% Toàn chỉ số` : 'Đạt Kim Đan Kỳ'}
                </div>
              </div>
              <div className="rounded-xl border border-teal-400/30 bg-teal-950/20 p-2 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[9px] text-teal-200">
                  <span>Đan Phá Cảnh: <strong className="text-amber-300">{hud.breakthroughPills}</strong></span>
                </div>
                <div className="flex items-center justify-between text-[9px] text-teal-200 mt-0.5">
                  <span>Đan Kháng: <strong className="text-emerald-300">{hud.envResistPills}</strong></span>
                  {hud.envResistPills > 0 && (
                    <button
                      type="button"
                      onClick={onUseEnvPill}
                      className="rounded border border-emerald-400/60 bg-emerald-500/20 px-1.5 py-0.2 text-[9px] font-bold text-emerald-100 hover:bg-emerald-500/35"
                    >
                      Dùng
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* 5-Tier Realm Privileges Checklist */}
            <div className="rounded-xl border border-slate-700/80 bg-slate-950/75 p-2.5">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-amber-200">
                <span className="flex items-center gap-1">
                  <Sparkles className="h-3 w-3" /> Đặc Quyền Cảnh Giới
                </span>
                {hud.realmLevel >= 3 && (
                  <span className="text-[9px] font-semibold text-violet-300">
                    Nguyên Anh: {hud.nascentSoulCooldown > 0 ? `Hồi ${hud.nascentSoulCooldown}s` : 'Sẵn sàng'}
                  </span>
                )}
              </div>
              <div className="mt-1.5 space-y-1">
                {REALM_PRIVILEGES.map((rp) => {
                  const unlocked = hud.realmLevel >= rp.level || hud.hasAscended;
                  const current = hud.realmLevel === rp.level && !hud.hasAscended;
                  return (
                    <div
                      key={rp.level}
                      className={`rounded-lg border px-2 py-1 text-[10px] ${
                        current
                          ? 'border-amber-300/75 bg-amber-500/15 text-amber-100'
                          : unlocked
                            ? 'border-emerald-500/35 bg-emerald-950/20 text-slate-200'
                            : 'border-slate-800 bg-slate-900/60 text-slate-500'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span>
                          {unlocked ? '✓ ' : '🔒 '}
                          {rp.shortName} · {rp.headline}
                        </span>
                      </div>
                      <div className="text-[9px] opacity-85 leading-tight mt-0.5">{rp.perks[0]}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): 3 Equip Slots + Owned Ngọc Giản Bí Kíp */}
          <div className="md:col-span-7 flex flex-col gap-2">
            {/* 3 Active Manual Equip Slots */}
            <div className="rounded-xl border border-amber-400/35 bg-amber-950/15 p-2.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-200">
                  Ô Vận Chuyển Tâm Pháp ({hud.equippedManuals.length}/{MAX_EQUIPPED_MANUALS})
                </span>
                <span className="text-[9px] text-slate-400">Chạm vào Bí Kíp bên dưới để Lắp / Tháo</span>
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((slotIdx) => {
                  const id = hud.equippedManuals[slotIdx];
                  const manual = id ? MANUAL_CATALOG[id] : null;
                  if (!manual) {
                    return (
                      <div
                        key={slotIdx}
                        className="flex h-14 flex-col items-center justify-center rounded-lg border border-dashed border-slate-700 bg-slate-950/60 text-[10px] text-slate-500"
                      >
                        Ô Bí Kíp {slotIdx + 1}
                      </div>
                    );
                  }
                  return (
                    <button
                      key={slotIdx}
                      type="button"
                      onClick={() => onToggleEquip(manual.id)}
                      data-testid={`equipped-slot-${slotIdx}`}
                      className="flex h-14 flex-col justify-between rounded-lg border border-amber-300/65 bg-slate-900/95 p-1.5 text-left hover:border-rose-400"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className="text-[10px] font-extrabold truncate"
                          style={{ color: manual.color }}
                        >
                          {manual.name}
                        </span>
                      </div>
                      <div className="text-[9px] text-slate-300 truncate">{manual.shortEffect}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Owned Manuals List */}
            <div className="flex-1 rounded-xl border border-slate-700/80 bg-slate-950/75 p-2.5">
              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-300">
                <span className="flex items-center gap-1">
                  <Shield className="h-3 w-3 text-teal-300" />
                  Túi Ngọc Giản Bí Kíp ({hud.ownedManuals.length}/12)
                </span>
                <span className="text-[9px] text-slate-400">Nhặt từ Di Tích, Kỳ Ngộ, Bí Cảnh & Boss</span>
              </div>
              <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-[215px] overflow-y-auto pr-0.5">
                {sortedOwned.map((id) => {
                  const m = MANUAL_CATALOG[id];
                  const isEquipped = hud.equippedManuals.includes(id);
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onToggleEquip(id)}
                      data-testid={`manual-item-${id}`}
                      className={`rounded-lg border p-2 text-left transition ${
                        isEquipped
                          ? 'border-amber-300/80 bg-amber-500/15'
                          : 'border-slate-700/80 bg-slate-900/80 hover:border-teal-400/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-extrabold truncate" style={{ color: m.color }}>
                          {m.name}
                        </span>
                        <span className={`shrink-0 rounded border px-1 py-0.2 text-[8px] font-bold ${m.badgeClass}`}>
                          {m.qualityLabel}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[10px] font-semibold text-teal-200">{m.shortEffect}</div>
                      <div className="mt-0.5 flex items-center justify-between text-[9px] text-slate-400">
                        <span className="truncate">{m.description}</span>
                        {isEquipped && (
                          <span className="ml-1 flex shrink-0 items-center gap-0.5 font-bold text-amber-300">
                            <Check className="h-2.5 w-2.5" /> Đang dùng
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
