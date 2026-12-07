import React from 'react';
import { Compass, Sparkles } from 'lucide-react';
import type { HudSnapshot } from '../game/types';

interface EncounterModalProps {
  hud: HudSnapshot;
  onChoose: (choiceId: string) => void;
}

export const EncounterModal: React.FC<EncounterModalProps> = ({ hud, onChoose }) => {
  const ev = hud.activeEncounter;
  if (!ev) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 select-none"
      data-testid="encounter-modal"
    >
      <div className="w-full max-w-[540px] max-h-[92vh] overflow-y-auto rounded-2xl border border-violet-400/60 bg-[#0c0d1f]/95 p-3.5 text-slate-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-violet-400/25 pb-2">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-violet-300/60 bg-violet-500/25 text-amber-200">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-violet-300">
                {ev.badge}
              </div>
              <div className="text-sm font-black text-amber-200">{ev.title}</div>
            </div>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-sky-400/40 bg-sky-950/60 px-2 py-0.5 text-[10px] font-bold text-sky-200">
            <Compass className="h-3 w-3 text-amber-300" />
            Khí Vận: <span className="text-yellow-200">{hud.totalLuck}</span>
          </div>
        </div>

        {/* Narrative */}
        <p className="mt-2.5 rounded-xl border border-slate-700/70 bg-slate-950/75 p-2.5 text-xs leading-relaxed text-slate-200">
          {ev.description}
        </p>

        {/* 3 Choices */}
        <div className="mt-2.5 space-y-1.5">
          {ev.choices.map((ch) => {
            const toneClasses =
              ch.tone === 'righteous'
                ? 'border-emerald-400/50 bg-emerald-950/35 hover:border-emerald-300 hover:bg-emerald-900/45'
                : ch.tone === 'bold'
                  ? 'border-amber-400/55 bg-amber-950/35 hover:border-amber-300 hover:bg-amber-900/45'
                  : 'border-sky-400/45 bg-slate-900/85 hover:border-sky-300 hover:bg-slate-800/90';
            const tagColor =
              ch.tone === 'righteous'
                ? 'text-emerald-300'
                : ch.tone === 'bold'
                  ? 'text-amber-300'
                  : 'text-sky-300';

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onChoose(ch.id)}
                data-testid={`encounter-choice-${ch.id}`}
                className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition active:scale-[0.99] ${toneClasses}`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-white">{ch.label}</div>
                  <div className="text-[10px] text-slate-300/90">{ch.riskHint}</div>
                </div>
                <span className={`shrink-0 text-[10px] font-black uppercase tracking-wide ${tagColor}`}>
                  {ch.styleTag} →
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
