import React from 'react';
import { CheckCircle2, Flame, Gem, ScrollText, Shield, Sparkles, Swords, X, Zap } from 'lucide-react';
import {
  COSMETIC_AURA_OPTIONS,
  COSMETIC_BACK_OPTIONS,
  COSMETIC_ROBE_OPTIONS,
} from '../game/characterRenderer';
import { PET_CONFIGS } from '../game/cultivationSystems';
import { DEFAULT_COSMETIC_CONFIG, SECT_CONFIGS, SECT_LIST } from '../game/rules';
import type { CosmeticConfig, HudSnapshot, PetKind, SectId, UpgradeId } from '../game/types';
import { SectPreviewCanvas } from './SectSelectModal';

interface NpcModalProps {
  hud: HudSnapshot;
  onClose: () => void;
  onClaimQuest: (questId: string) => void;
  onBuyUpgrade: (id: UpgradeId) => void;
  onBuyPill: (kind: 'hp' | 'mp') => void;
  onBuyBreakthroughPill: () => void;
  onBuyEnvResistPill: () => void;
  onWashSpiritRoot: () => void;
  onEnlightenTuVi: () => void;
  onSwitchSect: (sectId: SectId) => void;
  onSwitchPet: (petKind: PetKind) => void;
  onUpdateCosmetics: (patch: Partial<CosmeticConfig>) => void;
}

function UpgradeGlyph({ id }: { id: UpgradeId }) {
  if (id === 'flying_sword') return <Swords className="w-4 h-4 text-amber-300" />;
  if (id === 'qi_meridian') return <Sparkles className="w-4 h-4 text-teal-300" />;
  return <Shield className="w-4 h-4 text-rose-300" />;
}

export const NpcModal: React.FC<NpcModalProps> = ({
  hud,
  onClose,
  onClaimQuest,
  onBuyUpgrade,
  onBuyPill,
  onBuyBreakthroughPill,
  onBuyEnvResistPill,
  onWashSpiritRoot,
  onEnlightenTuVi,
  onSwitchSect,
  onSwitchPet,
  onUpdateCosmetics,
}) => {
  const isElder = hud.activeNpcRole === 'elder';
  const isSectMaster = hud.activeNpcRole === 'sect_master';
  const washCost = hud.spiritRootWashCount === 0 ? 0 : 20;
  const enlightenCost = 15;

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-testid="npc-modal"
      className="fixed inset-0 z-40 flex items-center justify-center p-2.5 sm:p-3 bg-[#03060f]/82"
    >
      <div
        className={`w-full ${
          isSectMaster ? 'max-w-[700px]' : 'max-w-[500px]'
        } max-h-[90dvh] flex flex-col rounded-xl bg-[#091224]/96 border border-amber-400/50 overflow-hidden`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2 bg-[#0e1b33] border-b border-amber-400/25">
          <div className="min-w-0">
            <h2 className="font-display text-sm sm:text-lg font-bold text-amber-200 truncate">
              {isSectMaster
                ? 'Chưởng Môn Truyền Công · Đổi Phái & Tẩy Tủy'
                : isElder
                  ? 'Trưởng Lão Thanh Vân · Nhiệm Vụ'
                  : 'Linh Dược Tiên Cô · Thương Hội'}
            </h2>
            <p className="text-[10px] text-teal-200/80 truncate">
              {isSectMaster
                ? `Môn phái: ${hud.sectName} · Linh Căn: ${hud.spiritRootName} · Linh Thạch: ${hud.spiritStones}`
                : isElder
                  ? 'Hoàn thành nhiệm vụ tông môn để nhận Tu Vi và Linh Thạch'
                  : `Linh Thạch hiện có: ${hud.spiritStones} · Sát thương +${hud.damageBonusPct}%`}
            </p>
          </div>
          <button
            type="button"
            data-testid="btn-close-npc"
            aria-label="Đóng"
            onClick={onClose}
            className="touch-btn flex items-center justify-center w-9 h-9 rounded-lg bg-[#162540] border border-slate-600 text-slate-200 shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-2.5 sm:p-3 space-y-2">
          {isSectMaster ? (
            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-2">
                {SECT_LIST.map((sectId) => {
                  const sect = SECT_CONFIGS[sectId];
                  const isCurrent = hud.sectId === sect.id;
                  return (
                    <div
                      key={sect.id}
                      className={`flex flex-col justify-between rounded-lg border-2 p-2 ${
                        isCurrent
                          ? 'border-amber-300 bg-[#132238]'
                          : 'border-slate-700/80 bg-[#0d172a]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1 mb-0.5">
                          {sect.id === 'thunder' ? (
                            <Zap className="w-3.5 h-3.5 text-violet-300 shrink-0" />
                          ) : sect.id === 'blade' ? (
                            <Flame className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                          ) : (
                            <Swords className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                          )}
                          <span className="font-display text-xs font-extrabold text-amber-100 truncate">
                            {sect.name}
                          </span>
                        </div>
                        <div className="text-[9px] text-teal-200/85 mb-1 truncate">
                          {sect.shortName} · {sect.archetypeTag}
                        </div>
                        <div className="rounded bg-[#050b16]/85 border border-slate-800 py-0.5 mb-1">
                          <SectPreviewCanvas sectId={sect.id} size={68} />
                        </div>
                        <p className="text-[9px] text-slate-300/90 leading-snug line-clamp-2">
                          {sect.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        data-testid={`btn-switch-sect-${sect.id}`}
                        disabled={isCurrent}
                        onClick={() => onSwitchSect(sect.id)}
                        className={`touch-btn mt-2 w-full min-h-[32px] px-2 py-1 rounded-md border text-[10px] font-bold ${
                          isCurrent
                            ? 'bg-emerald-950/75 border-emerald-500/50 text-emerald-300'
                            : 'bg-amber-500/20 border-amber-300 text-amber-100'
                        }`}
                      >
                        {isCurrent ? 'Đang Tu Luyện' : 'Đổi Phái Miễn Phí'}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Đổi Ngoại Hình / Phụ Kiện Lưng (Test Nhanh Dải Lụa Tiên / Cánh Linh Khí / Hào Quang) */}
              <div
                data-testid="chuong-mon-cosmetics"
                className="rounded-lg border border-amber-300/55 bg-[#0c162c] p-2.5"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="min-w-0">
                    <div className="font-display text-xs sm:text-sm font-extrabold text-amber-200 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span>Đổi Ngoại Hình / Phụ Kiện Lưng (Test Nhanh)</span>
                    </div>
                    <p className="text-[9.5px] text-slate-300/85">
                      Thử ngay Dải Lụa Tiên Khí, Cánh Linh Khí & Hào Quang Cổ Văn ở mọi cảnh giới
                    </p>
                  </div>
                  <button
                    type="button"
                    data-testid="btn-cosmetic-reset"
                    onClick={() => onUpdateCosmetics({ ...DEFAULT_COSMETIC_CONFIG })}
                    className="touch-btn px-2 py-1 rounded border border-slate-600 bg-[#14233d] text-[9.5px] font-bold text-slate-200 shrink-0"
                  >
                    Theo Cảnh Giới
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 items-stretch">
                  {/* Live animated character preview with active cosmetics */}
                  <div className="sm:w-[116px] shrink-0 rounded-md bg-[#050b16] border border-amber-400/35 p-1.5 flex flex-col items-center justify-center">
                    <SectPreviewCanvas
                      sectId={hud.sectId}
                      size={88}
                      realmLevel={hud.realmLevel}
                      cosmetics={hud.cosmetics}
                      hasAscended={hud.hasAscended}
                    />
                    <span className="mt-1 text-[9px] font-bold text-amber-200 truncate max-w-full">
                      {hud.realmName}
                    </span>
                  </div>

                  {/* Cosmetic category selectors */}
                  <div className="flex-1 space-y-1.5 min-w-0">
                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-teal-300 mb-1">
                        Phụ Kiện Lưng
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {COSMETIC_BACK_OPTIONS.map((opt) => {
                          const active = hud.cosmetics.backAccessory === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              data-testid={`btn-cosmetic-back-${opt.id}`}
                              onClick={() => onUpdateCosmetics({ backAccessory: opt.id })}
                              className={`touch-btn px-2 py-1 rounded border text-[9.5px] font-bold ${
                                active
                                  ? 'bg-amber-400/25 border-amber-300 text-amber-100'
                                  : 'bg-[#101c33] border-slate-700 text-slate-300'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-violet-300 mb-1">
                        Vòng Hào Quang
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {COSMETIC_AURA_OPTIONS.map((opt) => {
                          const active = hud.cosmetics.auraStyle === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              data-testid={`btn-cosmetic-aura-${opt.id}`}
                              onClick={() => onUpdateCosmetics({ auraStyle: opt.id })}
                              className={`touch-btn px-2 py-1 rounded border text-[9.5px] font-bold ${
                                active
                                  ? 'bg-violet-500/30 border-violet-300 text-violet-100'
                                  : 'bg-[#101c33] border-slate-700 text-slate-300'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <div className="text-[9px] font-bold uppercase tracking-wider text-amber-300 mb-1">
                        Kiểu Trang Phục
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {COSMETIC_ROBE_OPTIONS.map((opt) => {
                          const active = hud.cosmetics.robeStyle === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              data-testid={`btn-cosmetic-robe-${opt.id}`}
                              onClick={() => onUpdateCosmetics({ robeStyle: opt.id })}
                              className={`touch-btn px-2 py-1 rounded border text-[9.5px] font-bold ${
                                active
                                  ? 'bg-teal-500/30 border-teal-300 text-teal-100'
                                  : 'bg-[#101c33] border-slate-700 text-slate-300'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tẩy Tủy / Đổi Linh Căn + Bế Quan Lĩnh Ngộ */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="rounded-lg border border-amber-400/40 bg-[#12192e] p-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-xs font-bold text-amber-200">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      <span className="truncate">Tẩy Tủy · Đổi Linh Căn</span>
                    </div>
                    <div className="text-[10px] mt-0.5 truncate">
                      <span className="font-bold" style={{ color: hud.spiritRootColor }}>
                        {hud.spiritRootName}
                      </span>{' '}
                      <span className="text-slate-400">({hud.spiritRootRarityLabel})</span>
                    </div>
                    <div className="text-[9px] text-sky-300">
                      Khí Vận hiện tại: <strong>{hud.totalLuck}</strong> · Có thể ra Biến Dị Hiếm
                    </div>
                  </div>
                  <button
                    type="button"
                    data-testid="btn-wash-spirit-root"
                    disabled={washCost > 0 && hud.spiritStones < washCost}
                    onClick={onWashSpiritRoot}
                    className={`touch-btn px-2.5 py-1.5 rounded-md border text-[10px] font-bold shrink-0 ${
                      washCost === 0 || hud.spiritStones >= washCost
                        ? 'bg-amber-500/25 border-amber-300 text-amber-100'
                        : 'bg-slate-900 border-slate-700 text-slate-500'
                    }`}
                  >
                    {washCost === 0 ? 'Tẩy Miễn Phí' : `Tẩy Tủy (${washCost} LT)`}
                  </button>
                </div>

                <div className="rounded-lg border border-teal-400/40 bg-[#0b1c29] p-2 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-xs font-bold text-teal-200">
                      <Zap className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                      <span className="truncate">Bế Quan Lĩnh Ngộ</span>
                    </div>
                    <div className="text-[10px] text-slate-300 mt-0.5">
                      Nghe Chưởng Môn giảng đạo, nhận ngay <strong className="text-teal-200">+140 Tu Vi</strong>
                    </div>
                    <div className="text-[9px] text-slate-400">
                      Tu Vi: {hud.tuVi}/{hud.tuViRequired || 'Đỉnh'}
                    </div>
                  </div>
                  <button
                    type="button"
                    data-testid="btn-enlighten-tuvi"
                    disabled={hud.spiritStones < enlightenCost}
                    onClick={onEnlightenTuVi}
                    className={`touch-btn px-2.5 py-1.5 rounded-md border text-[10px] font-bold shrink-0 ${
                      hud.spiritStones >= enlightenCost
                        ? 'bg-teal-500/25 border-teal-300 text-teal-100'
                        : 'bg-slate-900 border-slate-700 text-slate-500'
                    }`}
                  >
                    Lĩnh Ngộ ({enlightenCost} LT)
                  </button>
                </div>
              </div>

              {/* Companion Spirit Pet Switcher */}
              <div className="rounded-lg border border-cyan-400/35 bg-[#0b172b] p-2">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-display text-xs font-bold text-cyan-200 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    Linh Thú Đồng Hành (Chiến Sủng · Đổi Miễn Phí)
                  </span>
                  <span className="text-[9px] text-slate-300">Tự nhặt Linh Thạch & bắn cầu hỗ trợ</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(['azure_dragon', 'nine_tail_fox'] as const).map((pk) => {
                    const cfg = PET_CONFIGS[pk];
                    const active = hud.petKind === pk;
                    return (
                      <div
                        key={pk}
                        className={`flex items-center justify-between gap-2 rounded-md border p-2 ${
                          active
                            ? 'border-amber-300 bg-[#15253e]'
                            : 'border-slate-700/80 bg-[#0d182b]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-amber-100 truncate">{cfg.name}</div>
                          <div className="text-[9px] text-teal-200/85 truncate">{cfg.title}</div>
                          <div className="text-[8.5px] text-slate-300/85 line-clamp-1">{cfg.description}</div>
                        </div>
                        <button
                          type="button"
                          data-testid={`btn-npc-pet-${pk}`}
                          disabled={active}
                          onClick={() => onSwitchPet(pk)}
                          className={`touch-btn px-2.5 py-1.5 rounded border text-[10px] font-bold shrink-0 ${
                            active
                              ? 'bg-emerald-950/75 border-emerald-500/50 text-emerald-300'
                              : 'bg-cyan-500/20 border-cyan-300 text-cyan-100'
                          }`}
                        >
                          {active ? 'Đang Đồng Hành' : 'Triệu Hồi'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : isElder ? (
            hud.quests.map((q) => (
              <div
                key={q.id}
                data-testid={`quest-${q.id}`}
                className="flex items-center justify-between gap-2.5 p-2.5 rounded-lg bg-[#0d182d] border border-slate-700/80"
              >
                <div className="flex items-start gap-2 min-w-0">
                  <ScrollText className="w-4 h-4 text-amber-300 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-slate-100">{q.title}</div>
                    <p className="text-[10px] text-slate-300/85">{q.description}</p>
                    <div className="mt-1 flex items-center gap-2 text-[10px] font-mono">
                      <span className="text-teal-300">
                        Tiến độ: {Math.floor(q.current)}/{q.target}
                      </span>
                      <span className="text-amber-300">
                        Thưởng: +{q.rewardTuVi} Tu Vi · +{q.rewardStones} Linh Thạch
                      </span>
                    </div>
                  </div>
                </div>

                {q.claimed ? (
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Đã nhận
                  </span>
                ) : q.completed ? (
                  <button
                    type="button"
                    data-testid={`btn-claim-${q.id}`}
                    onClick={() => onClaimQuest(q.id)}
                    className="touch-btn px-3 py-1.5 rounded-lg bg-amber-500/25 border border-amber-300 text-amber-100 text-xs font-bold shrink-0"
                  >
                    Nhận Thưởng
                  </button>
                ) : (
                  <span className="px-2 py-1 rounded bg-slate-900 border border-slate-700 text-slate-400 text-[10px] font-semibold shrink-0">
                    Đang làm
                  </span>
                )}
              </div>
            ))
          ) : (
            <>
              {/* Pills Section (4 Alchemy Pills: Hồi Xuân, Tụ Linh, Đan Phá Cảnh, Đan Kháng Môi Trường) */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  data-testid="btn-buy-hp-pill"
                  disabled={hud.spiritStones < hud.hpPillCost}
                  onClick={() => onBuyPill('hp')}
                  className={`touch-btn p-2.5 rounded-lg border text-left ${
                    hud.spiritStones >= hud.hpPillCost
                      ? 'bg-[#0b1f22] border-emerald-400/60 text-emerald-100'
                      : 'bg-slate-900/80 border-slate-700 text-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1">
                      <Flame className="w-3.5 h-3.5 text-emerald-400" />
                      Hồi Xuân Đan
                    </span>
                    <span className="font-mono text-amber-300 flex items-center gap-0.5">
                      <Gem className="w-3 h-3" />
                      {hud.hpPillCost}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-300/80 mt-0.5">
                    Hồi 55% HP · Đang có x{hud.hpPills}
                  </div>
                </button>

                <button
                  type="button"
                  data-testid="btn-buy-mp-pill"
                  disabled={hud.spiritStones < hud.mpPillCost}
                  onClick={() => onBuyPill('mp')}
                  className={`touch-btn p-2.5 rounded-lg border text-left ${
                    hud.spiritStones >= hud.mpPillCost
                      ? 'bg-[#0b182e] border-sky-400/60 text-sky-100'
                      : 'bg-slate-900/80 border-slate-700 text-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-sky-300" />
                      Tụ Linh Đan
                    </span>
                    <span className="font-mono text-amber-300 flex items-center gap-0.5">
                      <Gem className="w-3 h-3" />
                      {hud.mpPillCost}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-300/80 mt-0.5">
                    Hồi 65% MP · Đang có x{hud.mpPills}
                  </div>
                </button>

                <button
                  type="button"
                  data-testid="btn-buy-breakthrough-pill"
                  disabled={hud.spiritStones < hud.breakthroughPillCost}
                  onClick={onBuyBreakthroughPill}
                  className={`touch-btn p-2.5 rounded-lg border text-left ${
                    hud.spiritStones >= hud.breakthroughPillCost
                      ? 'bg-[#261a08] border-amber-400/70 text-amber-100'
                      : 'bg-slate-900/80 border-slate-700 text-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-amber-300" />
                      Đan Phá Cảnh
                    </span>
                    <span className="font-mono text-amber-300 flex items-center gap-0.5">
                      <Gem className="w-3 h-3" />
                      {hud.breakthroughPillCost}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-300/80 mt-0.5">
                    +25% tỷ lệ Đột Phá · Có x{hud.breakthroughPills}
                  </div>
                </button>

                <button
                  type="button"
                  data-testid="btn-buy-env-pill"
                  disabled={hud.spiritStones < hud.envResistPillCost}
                  onClick={onBuyEnvResistPill}
                  className={`touch-btn p-2.5 rounded-lg border text-left ${
                    hud.spiritStones >= hud.envResistPillCost
                      ? 'bg-[#0b232c] border-cyan-400/70 text-cyan-100'
                      : 'bg-slate-900/80 border-slate-700 text-slate-500'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5 text-cyan-300" />
                      Đan Kháng Môi Trường
                    </span>
                    <span className="font-mono text-amber-300 flex items-center gap-0.5">
                      <Gem className="w-3 h-3" />
                      {hud.envResistPillCost}
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-300/80 mt-0.5">
                    90s miễn Tuyệt Địa · Có x{hud.envResistPills}
                  </div>
                </button>
              </div>

              {/* Permanent Cultivation Upgrades */}
              {hud.upgrades.map((u) => {
                const isMax = u.level >= u.maxLevel;
                return (
                  <div
                    key={u.id}
                    className="flex items-center justify-between gap-2.5 p-2.5 rounded-lg bg-[#0d182d] border border-slate-700/80"
                  >
                    <div className="flex items-start gap-2 min-w-0">
                      <div className="w-8 h-8 rounded-md bg-[#070f1e] border border-amber-400/30 flex items-center justify-center shrink-0">
                        <UpgradeGlyph id={u.id} />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs sm:text-sm font-bold text-slate-100">{u.name}</span>
                          <span className="font-mono text-[10px] text-teal-300">
                            Tầng {u.level}/{u.maxLevel}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-300/80">{u.description}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      data-testid={`btn-upgrade-${u.id}`}
                      disabled={isMax || !u.canAfford}
                      onClick={() => onBuyUpgrade(u.id)}
                      className={`touch-btn min-h-[36px] px-3 py-1 rounded-lg text-xs font-bold border shrink-0 ${
                        isMax
                          ? 'bg-slate-800 border-slate-700 text-slate-400'
                          : u.canAfford
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                            : 'bg-slate-900 border-slate-700 text-slate-500'
                      }`}
                    >
                      {isMax ? (
                        'Đỉnh'
                      ) : (
                        <span className="flex items-center gap-1 font-mono">
                          <Gem className="w-3 h-3 text-amber-300" />
                          {u.cost}
                        </span>
                      )}
                    </button>
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
