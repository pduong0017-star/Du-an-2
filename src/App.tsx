import { useCallback, useEffect, useRef, useState } from 'react';
import { Feather, Lock, Sparkles, Zap } from 'lucide-react';
import { ActionButtons } from './components/ActionButtons';
import { BreakthroughModal } from './components/BreakthroughModal';
import { CultivationManualModal } from './components/CultivationManualModal';
import { EncounterModal } from './components/EncounterModal';
import { GameHud } from './components/GameHud';
import { GameModals } from './components/GameModals';
import { LinhChuTransition } from './components/LinhChuTransition';
import { NpcModal } from './components/NpcModal';
import { SectSelectModal } from './components/SectSelectModal';
import { TitleScreen } from './components/TitleScreen';
import { VirtualJoystick } from './components/VirtualJoystick';
import { WorldMapModal } from './components/WorldMapModal';
import { TopDownXianxiaEngine } from './game/engine';
import { shouldApplyLandscapeRotation } from './game/rules';
import type {
  CosmeticConfig,
  HudSnapshot,
  ManualId,
  PetKind,
  PlayableZoneId,
  SectId,
  SkillId,
  UpgradeId,
} from './game/types';
import { getZoneConfig } from './game/zoneConfig';

const LANDSCAPE_PREF_KEY = 'kiem_dao_force_landscape_v1';

interface TravelOverlayState {
  targetZone: PlayableZoneId;
  targetName: string;
  targetTier: string;
}

function readInitialForceLandscape(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const saved = window.localStorage.getItem(LANDSCAPE_PREF_KEY);
    if (saved === '0') return false;
  } catch {
    // ignore storage errors
  }
  return true;
}

function readViewportSize(): { width: number; height: number } {
  if (typeof window === 'undefined') return { width: 844, height: 390 };
  const vv = window.visualViewport;
  return {
    width: Math.round(vv?.width ?? window.innerWidth),
    height: Math.round(vv?.height ?? window.innerHeight),
  };
}

async function tryLockHardwareLandscape(): Promise<void> {
  try {
    const orientation = screen.orientation as ScreenOrientation & {
      lock?: (orientation: string) => Promise<void>;
    };
    if (orientation?.lock) {
      await orientation.lock('landscape');
    }
  } catch {
    // Fallback CSS landscape rotation handles browsers/iFrames where lock() is restricted
  }
}

export default function App() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<TopDownXianxiaEngine | null>(null);
  const travelTimersRef = useRef<number[]>([]);
  const [hud, setHud] = useState<HudSnapshot | null>(null);
  const [forceLandscape, setForceLandscape] = useState<boolean>(readInitialForceLandscape);
  const [viewport, setViewport] = useState(readViewportSize);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [travelState, setTravelState] = useState<TravelOverlayState | null>(null);
  const [ascensionConfirmOpen, setAscensionConfirmOpen] = useState<boolean>(false);
  const [showBreakthroughModal, setShowBreakthroughModal] = useState<boolean>(false);
  const [showManualModal, setShowManualModal] = useState<boolean>(false);

  useEffect(() => {
    if (hud && hud.phase !== 'playing') {
      setShowBreakthroughModal(false);
      setShowManualModal(false);
    }
  }, [hud?.phase]);

  useEffect(() => {
    const updateViewport = () => setViewport(readViewportSize());
    window.addEventListener('resize', updateViewport);
    window.addEventListener('orientationchange', updateViewport);
    window.visualViewport?.addEventListener('resize', updateViewport);

    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
      updateViewport();
    };
    document.addEventListener('fullscreenchange', onFsChange);

    return () => {
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('orientationchange', updateViewport);
      window.visualViewport?.removeEventListener('resize', updateViewport);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const engine = new TopDownXianxiaEngine(container, (snapshot) => {
      setHud(snapshot);
    });
    engineRef.current = engine;

    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      engine.startGame(false);
    }

    return () => {
      for (const timerId of travelTimersRef.current) {
        window.clearTimeout(timerId);
      }
      travelTimersRef.current = [];
      engine.destroy();
      engineRef.current = null;
    };
  }, []);

  const isRotated = shouldApplyLandscapeRotation(viewport.width, viewport.height, forceLandscape);

  const handleToggleLandscape = useCallback(() => {
    setForceLandscape((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(LANDSCAPE_PREF_KEY, next ? '1' : '0');
      } catch {
        // ignore
      }
      if (next) {
        void tryLockHardwareLandscape();
      } else {
        try {
          screen.orientation?.unlock?.();
        } catch {
          // ignore
        }
      }
      return next;
    });
  }, []);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        setForceLandscape(true);
        try {
          window.localStorage.setItem(LANDSCAPE_PREF_KEY, '1');
        } catch {
          // ignore
        }
        if (document.documentElement.requestFullscreen) {
          await document.documentElement.requestFullscreen();
        }
        await tryLockHardwareLandscape();
      }
    } catch {
      // If fullscreen is blocked by iframe policy, keep CSS landscape rotation active
      setForceLandscape(true);
    }
  }, []);

  const handleDepartZone = useCallback((targetZone: PlayableZoneId) => {
    const cfg = getZoneConfig(targetZone);
    for (const timerId of travelTimersRef.current) {
      window.clearTimeout(timerId);
    }
    travelTimersRef.current = [];

    engineRef.current?.closeWorldMap();
    setTravelState({
      targetZone,
      targetName: cfg.name,
      targetTier: cfg.realmTier,
    });

    const swapTimer = window.setTimeout(() => {
      engineRef.current?.travelToZone(targetZone, true);
    }, 740);
    const finishTimer = window.setTimeout(() => {
      setTravelState(null);
      travelTimersRef.current = [];
    }, 1560);

    travelTimersRef.current = [swapTimer, finishTimer];
  }, []);

  const handleStart = (fresh: boolean) => {
    if (forceLandscape && viewport.height > viewport.width) {
      void tryLockHardwareLandscape();
    }
    engineRef.current?.startGame(fresh);
  };
  const handleStartWithSect = (sectId: SectId) => {
    if (forceLandscape && viewport.height > viewport.width) {
      void tryLockHardwareLandscape();
    }
    engineRef.current?.startWithSect(sectId);
  };
  const handleSwitchSect = (sectId: SectId) => engineRef.current?.switchSect(sectId);
  const handleSwitchPet = (petKind: PetKind) => engineRef.current?.switchPet(petKind);
  const handleUpdateCosmetics = (patch: Partial<CosmeticConfig>) =>
    engineRef.current?.updateCosmetics(patch);
  const handleRevive = () => engineRef.current?.reviveAtTown();
  const handlePause = () => engineRef.current?.pauseGame();
  const handleResume = () => engineRef.current?.resumeGame();
  const handleReturnToTitle = () => engineRef.current?.returnToTitle();
  const handleToggleMute = () => engineRef.current?.toggleMute();
  const handleToggleCombatMode = () => engineRef.current?.toggleCombatMode();
  const handleJoystick = (dx: number, dy: number) => engineRef.current?.setJoystick(dx, dy);
  const handleAttack = () => engineRef.current?.triggerAttack();
  const handleDash = () => engineRef.current?.triggerDash();
  const handleSkill = (id: SkillId) => engineRef.current?.triggerSkill(id);
  const handleToggleFlight = () => engineRef.current?.toggleFlight();
  const handleTriggerFormation = () => engineRef.current?.triggerFormation();
  const handleTriggerTalisman = () => engineRef.current?.triggerTalisman();
  const handleStartGather = () => engineRef.current?.startGathering();
  const handleMeditate = () => engineRef.current?.toggleMeditate();
  const handleOpenBreakthrough = () => setShowBreakthroughModal(true);
  const handleConfirmBreakthrough = (pillsToUse: number) => {
    setShowBreakthroughModal(false);
    engineRef.current?.triggerBreakthrough(pillsToUse);
  };
  const handleBuyBreakthroughPill = () => engineRef.current?.buyBreakthroughPill();
  const handleBuyEnvResistPill = () => engineRef.current?.buyEnvResistPill();
  const handleUseEnvResistPill = () => engineRef.current?.useEnvResistPill();
  const handleWashSpiritRoot = () => engineRef.current?.washSpiritRoot();
  const handleEnlightenTuVi = () => engineRef.current?.enlightenQuickTuVi();
  const handleToggleEquipManual = (id: ManualId) => engineRef.current?.toggleEquipManual(id);
  const handleExploreRelic = () => engineRef.current?.startExploreRelic();
  const handleChooseEncounter = (choiceId: string) =>
    engineRef.current?.chooseEncounterOption(choiceId);
  const handleEnterSecretRealm = () => engineRef.current?.enterSecretRealm();
  const handleOpenSecretChest = () => engineRef.current?.openSecretChest();
  const handleExitSecretRealm = () => engineRef.current?.exitSecretRealm();
  const handleInteractNpc = () => engineRef.current?.interactNearbyNpc();
  const handleOpenShop = () => engineRef.current?.openMerchantShop();
  const handleOpenManuals = () => setShowManualModal(true);
  const handleOpenWorldMap = () => engineRef.current?.openWorldMap();
  const handleCloseWorldMap = () => engineRef.current?.closeWorldMap();
  const handleClaimQuest = (questId: string) => engineRef.current?.claimQuest(questId);
  const handleBuyUpgrade = (id: UpgradeId) => engineRef.current?.buyUpgrade(id);
  const handleBuyPill = (kind: 'hp' | 'mp') => engineRef.current?.buyPill(kind);
  const handleUsePill = (kind: 'hp' | 'mp') => engineRef.current?.usePill(kind);
  const handleSendChat = (text: string) => engineRef.current?.sendWorldChat(text);
  const handleAscendRitual = () => {
    if (!hud) return;
    if (hud.realmLevel < 4 && !hud.hasAscended) {
      setAscensionConfirmOpen(true);
      return;
    }
    engineRef.current?.triggerAscensionRitual();
  };
  const handleConfirmAscendNow = () => {
    setAscensionConfirmOpen(false);
    engineRef.current?.triggerAscensionRitual();
  };

  const stageStyle: React.CSSProperties | undefined = isRotated
    ? {
        position: 'fixed',
        top: '50%',
        left: '50%',
        width: `${viewport.height}px`,
        height: `${viewport.width}px`,
        transform: 'translate(-50%, -50%) rotate(90deg)',
        transformOrigin: 'center center',
      }
    : undefined;

  return (
    <div className="fixed inset-0 w-screen h-dvh overflow-hidden bg-[#060911]">
      <main
        data-landscape-rotated={isRotated ? 'true' : 'false'}
        className={
          isRotated
            ? 'overflow-hidden bg-[#163022] select-none touch-none'
            : 'fixed inset-0 w-screen h-dvh overflow-hidden bg-[#163022] select-none touch-none'
        }
        style={stageStyle}
        onContextMenu={(e) => e.preventDefault()}
      >
        {/* Fullscreen Landscape Top-Down 2.5D Pixel World Canvas */}
        <div ref={containerRef} className="w-full h-full" />

        {/* Title Screen */}
        {hud && hud.phase === 'title' && (
          <TitleScreen
            hud={hud}
            forceLandscape={forceLandscape}
            isFullscreen={isFullscreen}
            onStart={handleStart}
            onToggleMute={handleToggleMute}
            onToggleLandscape={handleToggleLandscape}
            onToggleFullscreen={handleToggleFullscreen}
          />
        )}

        {/* Sect Selection Modal (Kiếm Tu / Lôi Tu / Đao Tu) */}
        {hud && hud.phase === 'sect_select' && (
          <SectSelectModal
            initialSect={hud.sectId}
            onConfirm={handleStartWithSect}
            onBack={handleReturnToTitle}
          />
        )}

        {/* Landscape MMORPG HUD (Top-Left Vitals+Chat, Top-Center Boss, Top-Right Minimap+WorldMap+PvP) */}
        {hud && hud.phase !== 'title' && hud.phase !== 'sect_select' && (
          <GameHud
            hud={hud}
            forceLandscape={forceLandscape}
            isFullscreen={isFullscreen}
            onToggleCombatMode={handleToggleCombatMode}
            onSendChat={handleSendChat}
            onUsePill={handleUsePill}
            onUseEnvPill={handleUseEnvResistPill}
            onSwitchPet={handleSwitchPet}
            onOpenShop={handleOpenShop}
            onOpenManuals={handleOpenManuals}
            onOpenWorldMap={handleOpenWorldMap}
            onToggleLandscape={handleToggleLandscape}
            onToggleFullscreen={handleToggleFullscreen}
            onToggleMute={handleToggleMute}
            onPause={handlePause}
          />
        )}

        {/* Bottom Multi-Touch Landscape Controls (Left: 8-Dir Joystick + Ngự Kiếm, Right: Skill Arc) */}
        {hud && hud.phase === 'playing' && !travelState && !hud.isAscending && (
          <div
            data-testid="touch-controls"
            className="pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between px-4 pb-3 sm:px-6 sm:pb-4"
            style={{
              paddingLeft: isRotated ? '1rem' : 'max(1rem, env(safe-area-inset-left))',
              paddingRight: isRotated ? '1rem' : 'max(1rem, env(safe-area-inset-right))',
              paddingBottom: isRotated ? '0.75rem' : 'max(0.75rem, env(safe-area-inset-bottom))',
            }}
          >
            <div className="pointer-events-none flex items-end gap-2.5">
              <VirtualJoystick onChange={handleJoystick} rotatedLandscape={isRotated} />
              <button
                type="button"
                data-testid="btn-flight"
                aria-label="Ngự Kiếm Phi Hành"
                aria-pressed={hud.isFlying}
                onPointerDown={(e) => {
                  e.preventDefault();
                  handleToggleFlight();
                }}
                className={`touch-btn pointer-events-auto mb-1 flex flex-col items-center justify-center rounded-full w-[46px] h-[46px] sm:w-[52px] sm:h-[52px] border-2 ${
                  !hud.canFly
                    ? 'bg-[#080d18]/74 border-slate-600/80 text-slate-400'
                    : hud.isFlying
                      ? hud.sectId === 'thunder'
                        ? 'bg-violet-500/32 border-violet-300 text-violet-100 ring-2 ring-violet-400/50'
                        : hud.sectId === 'blade'
                          ? 'bg-rose-500/32 border-orange-300 text-amber-100 ring-2 ring-rose-400/50'
                          : 'bg-teal-500/32 border-teal-300 text-teal-100 ring-2 ring-teal-300/50'
                      : 'bg-[#081322]/78 border-amber-400/55 text-amber-200'
                }`}
              >
                {!hud.canFly ? (
                  <>
                    <Lock className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[7px] font-bold leading-none mt-0.5 whitespace-nowrap">
                      Trúc Cơ
                    </span>
                  </>
                ) : (
                  <>
                    <Feather className="w-4 h-4" />
                    <span className="text-[7.5px] font-bold leading-none mt-0.5 whitespace-nowrap">
                      {hud.isFlying ? 'Hạ Cánh' : 'Ngự Kiếm'}
                    </span>
                  </>
                )}
              </button>
            </div>
            <ActionButtons
              hud={hud}
              onAttack={handleAttack}
              onDash={handleDash}
              onSkill={handleSkill}
              onMeditate={handleMeditate}
              onBreakthrough={handleOpenBreakthrough}
              onInteractNpc={handleInteractNpc}
              onOpenWorldMap={handleOpenWorldMap}
              onTriggerFormation={handleTriggerFormation}
              onTriggerTalisman={handleTriggerTalisman}
              onStartGather={handleStartGather}
              onAscendRitual={handleAscendRitual}
              onExploreRelic={handleExploreRelic}
              onEnterSecretRealm={handleEnterSecretRealm}
              onOpenSecretChest={handleOpenSecretChest}
              onExitSecretRealm={handleExitSecretRealm}
            />
          </div>
        )}

        {/* NPC Dialog (Trưởng Lão Quests / Linh Dược Tiên Cô Shop / Chưởng Môn Truyền Công) */}
        {hud && hud.phase === 'npc' && (
          <NpcModal
            hud={hud}
            onClose={handleResume}
            onClaimQuest={handleClaimQuest}
            onBuyUpgrade={handleBuyUpgrade}
            onBuyPill={handleBuyPill}
            onBuyBreakthroughPill={handleBuyBreakthroughPill}
            onBuyEnvResistPill={handleBuyEnvResistPill}
            onWashSpiritRoot={handleWashSpiritRoot}
            onEnlightenTuVi={handleEnlightenTuVi}
            onSwitchSect={handleSwitchSect}
            onSwitchPet={handleSwitchPet}
            onUpdateCosmetics={handleUpdateCosmetics}
          />
        )}

        {/* Risky Breakthrough Confirmation Modal (Đan Phá Cảnh + Success Chance + Tâm Ma Warning) */}
        {hud && hud.phase === 'playing' && showBreakthroughModal && (
          <BreakthroughModal
            hud={hud}
            onConfirm={handleConfirmBreakthrough}
            onBuyPill={handleBuyBreakthroughPill}
            onClose={() => setShowBreakthroughModal(false)}
          />
        )}

        {/* Cultivation Manuals, Spirit Root, Luck & Realm Privileges Modal */}
        {hud && hud.phase === 'playing' && showManualModal && (
          <CultivationManualModal
            hud={hud}
            onToggleEquip={handleToggleEquipManual}
            onUseEnvPill={handleUseEnvResistPill}
            onClose={() => setShowManualModal(false)}
          />
        )}

        {/* Kỳ Ngộ Random Encounter 3-Choice Modal */}
        {hud && hud.phase === 'playing' && hud.activeEncounter && (
          <EncounterModal hud={hud} onChoose={handleChooseEncounter} />
        )}

        {/* World Map Modal (Hạ Giới 7 Khu Vực & Tiên Giới) */}
        {hud && hud.phase === 'world_map' && (
          <WorldMapModal
            hud={hud}
            onClose={handleCloseWorldMap}
            onDepartZone={handleDepartZone}
          />
        )}

        {/* Pause & Defeat Modals */}
        {hud && (hud.phase === 'paused' || hud.phase === 'gameover') && (
          <GameModals
            hud={hud}
            onResume={handleResume}
            onRevive={handleRevive}
            onRestartFresh={() => handleStart(true)}
            onReturnToTitle={handleReturnToTitle}
          />
        )}

        {/* Gentle Ascension Confirm Dialog (when below Đại Thừa, still lets player ascend immediately) */}
        {ascensionConfirmOpen && hud && !hud.isAscending && (
          <div
            data-testid="ascension-confirm-modal"
            className="fixed inset-0 z-45 flex items-center justify-center bg-[#040712]/80 p-3 select-none"
            onClick={(e) => {
              if (e.target === e.currentTarget) setAscensionConfirmOpen(false);
            }}
          >
            <div className="w-full max-w-[400px] rounded-xl border-2 border-amber-400/80 bg-gradient-to-b from-[#23180a] via-[#171109] to-[#110c07] p-4 text-center shadow-2xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-300/60 text-[10px] font-bold text-amber-200 uppercase tracking-wider mb-2">
                <Sparkles className="w-3 h-3 text-amber-300" />
                <span>Đăng Tiên Cổ Trận · Nghi Thức Phi Thăng</span>
              </div>
              <h3 className="font-display text-base sm:text-lg font-extrabold text-amber-100">
                Khởi Động Cửu Trọng Thiên Kiếp?
              </h3>
              <p className="text-xs text-amber-100/85 leading-relaxed mt-1.5">
                Cảnh giới hiện tại của đạo hữu là <strong className="text-amber-300">{hud.realmName}</strong> (khuyến nghị Đại Thừa). Đạo hữu vẫn có thể dẫn động Cổ Trận để <strong className="text-yellow-200">Phi Thăng Tiên Giới ngay</strong> mà không bị giới hạn!
              </p>
              <div className="flex items-center justify-center gap-2.5 mt-4">
                <button
                  type="button"
                  data-testid="btn-cancel-ascend"
                  onClick={() => setAscensionConfirmOpen(false)}
                  className="touch-btn px-4 py-2 rounded-lg bg-[#251d14] border border-amber-500/40 text-xs font-bold text-amber-200/85 hover:bg-[#31261a]"
                >
                  Để Sau
                </button>
                <button
                  type="button"
                  data-testid="btn-confirm-ascend-now"
                  onClick={handleConfirmAscendNow}
                  className="touch-btn flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-400 text-[#1b1104] font-display text-xs sm:text-sm font-extrabold shadow-lg active:scale-96"
                >
                  <Zap className="w-4 h-4 shrink-0" />
                  <span>Phi Thăng Ngay</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 3.5s Ascension Ritual Cinematic Typography Overlay */}
        {hud?.isAscending && (
          <div
            data-testid="ascension-cinematic"
            className="pointer-events-none fixed inset-0 z-45 flex flex-col items-center justify-between py-6 sm:py-10 px-4 select-none"
          >
            <div className="mt-2 sm:mt-4 text-center">
              {hud.ascensionProgress < 0.48 ? (
                <div className="px-4 py-2 rounded-xl bg-[#090612]/88 border-2 border-violet-400/80 shadow-2xl">
                  <div className="font-display text-sm sm:text-lg font-extrabold tracking-widest text-amber-200 uppercase">
                    ⚡ CỬU TRỌNG THIÊN KIẾP GIÁNG LÂM ⚡
                  </div>
                  <div className="text-[10px] sm:text-xs text-violet-200/90 mt-0.5">
                    Lôi Kiếp vàng tím giáng xuống Đăng Tiên Cổ Trận — Vượt kiếp thành tiên!
                  </div>
                </div>
              ) : hud.ascensionProgress < 0.7 ? (
                <div className="px-4 py-2 rounded-xl bg-[#1f1404]/90 border-2 border-amber-300 shadow-2xl">
                  <div className="font-display text-sm sm:text-lg font-extrabold tracking-widest text-yellow-200 uppercase">
                    ✦ PHÁ VỠ THIÊN KIẾP · TIẾP DẪN TIÊN QUANG ✦
                  </div>
                  <div className="text-[10px] sm:text-xs text-amber-100/95 mt-0.5">
                    Cột Ánh Sáng Tiên Giới chiếu rọi — Hút nguyên thần phi thăng!
                  </div>
                </div>
              ) : (
                <div className="px-5 py-3 sm:px-7 sm:py-4 rounded-2xl bg-[#181004]/92 border-2 border-yellow-200 shadow-[0_0_40px_rgba(253,224,71,0.55)]">
                  <div className="text-[10px] sm:text-xs font-bold tracking-[0.25em] text-amber-300 uppercase mb-1">
                    ✦ ĐĂNG TIÊN THÀNH ĐẠO · TÁN TIÊN GIÁNG THẾ ✦
                  </div>
                  <div
                    data-testid="ascension-success-headline"
                    className="font-display text-base sm:text-2xl font-extrabold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-yellow-100 via-amber-300 to-cyan-200 drop-shadow"
                  >
                    PHI THĂNG THÀNH CÔNG — BƯỚC VÀO TIÊN GIỚI
                  </div>
                  <div className="text-[10px] sm:text-xs text-sky-100/95 mt-1">
                    Nhận hào quang Tán Tiên · Mở khóa Nam Thiên Tiên Vực
                  </div>
                </div>
              )}
            </div>
            <div />
          </div>
        )}

        {/* 1.5s Linh Chu / Tiên Chu Cloud-Sea Travel Cutscene */}
        {travelState && (
          <LinhChuTransition
            targetZone={travelState.targetZone}
            targetName={travelState.targetName}
            targetTier={travelState.targetTier}
          />
        )}
      </main>
    </div>
  );
}
