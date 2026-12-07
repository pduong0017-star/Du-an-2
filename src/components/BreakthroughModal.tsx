import React, { useState } from 'react';
import { Flame, ShieldAlert, Sparkles, X, Zap } from 'lucide-react';
import {
  BREAKTHROUGH_PILL_COST,
  computeBreakthroughChance,
  getHeartDemonChance,
  REALM_PRIVILEGES,
} from '../game/cultivationDepth';
import type { HudSnapshot } from '../game/types';

interface BreakthroughModalProps {
  hud: HudSnapshot;
  onConfirm: (pillsToUse: number) => void;
  onBuyPill: () => void;
  onClose: () => void;
}

export const BreakthroughModal: React.FC<BreakthroughModalProps> = ({
  hud,
  onConfirm,
  onBuyPill,
  onClose,
}) => {
  const maxSelectable = Math.min(2, hud.breakthroughPills);
  const [pillsUsed, setPillsUsed] = useState<number>(Math.min(1, maxSelectable));
  const effectivePills = Math.min(pillsUsed, maxSelectable);

  const chance = computeBreakthroughChance(hud.realmLevel, effectivePills, hud.totalLuck);
  const heartChance = Math.round(getHeartDemonChance(hud.realmLevel) * 100);
  const nextPrivilege = REALM_PRIVILEGES.find((r) => r.level === hud.realmLevel + 1);
  const canBuyPill = hud.spiritStones >= BREAKTHROUGH_PILL_COST;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 select-none"
      data-testid="breakthrough-modal"
    >
      <div className="relative w-full max-w-[540px] max-h-[92vh] overflow-y-auto rounded-2xl border border-amber-400/50 bg-[#0b1020]/94 p-3.5 text-slate-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-amber-400/20 pb-2">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-amber-300/60 bg-amber-500/20 text-amber-300">
              <Zap className="h-4 w-4" />
            </div>
            <div>
              <div className="text-xs font-extrabold tracking-wide text-amber-200 uppercase">
                Độ Kiếp Đột Phá Cảnh Giới
              </div>
              <div className="text-[11px] text-slate-300">
                {hud.realmName} <span className="text-amber-300">→</span>{' '}
                <span className="font-bold text-yellow-200">{hud.nextRealmName ?? 'Đỉnh Phong'}</span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-testid="btn-close-breakthrough"
            className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-600/70 bg-slate-900/85 text-slate-300 hover:border-amber-300/60 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* 2-Column Compact Landscape Body */}
        <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {/* Left: Success Rate & Pill Selector */}
          <div className="rounded-xl border border-slate-700/70 bg-slate-950/75 p-2.5 flex flex-col justify-between gap-2">
            <div>
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] text-slate-300 font-semibold">Tỷ Lệ Thành Công</span>
                <span
                  data-testid="breakthrough-chance-pct"
                  className={`text-lg font-black tabular-nums ${
                    chance >= 85 ? 'text-emerald-300' : chance >= 65 ? 'text-amber-300' : 'text-rose-300'
                  }`}
                >
                  {chance}%
                </span>
              </div>
              <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-800 border border-slate-700">
                <div
                  className={`h-full transition-all duration-200 ${
                    chance >= 85
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-300'
                      : chance >= 65
                        ? 'bg-gradient-to-r from-amber-500 to-yellow-300'
                        : 'bg-gradient-to-r from-rose-600 to-amber-400'
                  }`}
                  style={{ width: `${chance}%` }}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[10px] text-slate-400">
                <span>Khí Vận hiện tại: <strong className="text-sky-300">{hud.totalLuck}</strong></span>
                <span>Mỗi Đan Phá Cảnh: <strong className="text-amber-300">+25%</strong></span>
              </div>
            </div>

            {/* Pill Selector (0 / 1 / 2) */}
            <div className="rounded-lg border border-amber-400/30 bg-amber-950/25 p-2">
              <div className="flex items-center justify-between text-[10px]">
                <span className="font-bold text-amber-200">Đan Phá Cảnh (Túi: {hud.breakthroughPills})</span>
                <button
                  type="button"
                  disabled={!canBuyPill}
                  onClick={onBuyPill}
                  data-testid="btn-quick-buy-bt-pill"
                  className={`rounded px-1.5 py-0.5 text-[10px] font-bold border ${
                    canBuyPill
                      ? 'border-amber-300/70 bg-amber-500/20 text-amber-100 hover:bg-amber-500/35'
                      : 'border-slate-700 bg-slate-900 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  +Mua ({BREAKTHROUGH_PILL_COST} LT)
                </button>
              </div>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((count) => {
                  const disabled = count > maxSelectable;
                  const active = effectivePills === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      disabled={disabled}
                      onClick={() => setPillsUsed(count)}
                      data-testid={`btn-bt-pill-${count}`}
                      className={`rounded-lg border py-1 text-[11px] font-bold transition ${
                        active
                          ? 'border-amber-300 bg-amber-500/30 text-yellow-100'
                          : disabled
                            ? 'border-slate-800 bg-slate-900/60 text-slate-600 cursor-not-allowed'
                            : 'border-slate-700 bg-slate-900/90 text-slate-300 hover:border-amber-400/50'
                      }`}
                    >
                      {count === 0 ? 'Không dùng' : `${count} Viên (+${count * 25}%)`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Next Realm Privileges & Risk Warnings */}
          <div className="flex flex-col justify-between gap-2">
            {nextPrivilege && (
              <div className="rounded-xl border border-teal-400/30 bg-teal-950/25 p-2.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-teal-200">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  Đặc Quyền {nextPrivilege.name}
                </div>
                <ul className="mt-1 space-y-0.5 text-[10px] leading-snug text-slate-200">
                  {nextPrivilege.perks.map((perk, idx) => (
                    <li key={idx} className="flex items-start gap-1">
                      <span className="text-teal-300">✦</span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-xl border border-rose-400/30 bg-rose-950/25 p-2 text-[10px] leading-snug text-rose-100/90 space-y-1">
              <div className="flex items-center gap-1 font-bold text-rose-200">
                <ShieldAlert className="h-3.5 w-3.5 text-rose-300 shrink-0" />
                Rủi Ro Độ Kiếp
              </div>
              <p>
                • Nếu thất bại: <strong>Tẩu Hỏa Nhập Ma</strong> (-15% Tu Vi, khói tím, Tọa Thiền để hóa giải).
              </p>
              {heartChance > 0 && (
                <p className="text-violet-200">
                  • <strong>Tâm Ma Kiếp ({heartChance}%)</strong>: Có thể triệu hồi Ảnh Phân Thân Tâm Ma — đánh bại sẽ đột phá <strong>100%</strong> & nâng phẩm Kim Đan!
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="mt-3 flex items-center justify-end gap-2 border-t border-slate-700/60 pt-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-600/80 bg-slate-900/90 px-3.5 py-1.5 text-xs font-bold text-slate-300 hover:text-white"
          >
            Chưa Vội
          </button>
          <button
            type="button"
            onClick={() => {
              onConfirm(effectivePills);
              onClose();
            }}
            data-testid="btn-confirm-breakthrough"
            className="flex items-center gap-1.5 rounded-xl border border-yellow-300 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 px-4 py-1.5 text-xs font-black text-slate-950 shadow-lg hover:brightness-110 active:scale-95"
          >
            <Flame className="h-3.5 w-3.5" />
            Độ Kiếp Đột Phá ({chance}%)
          </button>
        </div>
      </div>
    </div>
  );
};
