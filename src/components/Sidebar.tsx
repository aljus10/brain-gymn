import React, { useRef, useState } from 'react';
import {
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  Database,
  Download,
  FlaskConical,
  Gauge,
  Grid2x2,
  Hash,
  HeartPulse,
  Layers,
  Link2,
  MapPin,
  PenTool,
  RotateCcw,
  Share2,
  Smartphone,
  Upload,
  UserCheck,
  WifiOff,
  X,
} from 'lucide-react';
import type { RouteId } from '../types/atlas';
import { useAtlas, todayISO } from '../store/useAtlasStore';
import { CURATED_BOOK_SUMMARIES } from '../data/bookVault';

interface SidebarProps {
  activeRoute: RouteId;
  onSelectRoute: (route: RouteId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  canInstall: boolean;
  isInstalled: boolean;
  isOnline: boolean;
  onInstallApp: () => void;
}

interface NavEntry {
  id: RouteId;
  label: string;
  tag: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; absoluteStrokeWidth?: boolean; className?: string }>;
}

export function Sidebar({
  activeRoute,
  onSelectRoute,
  mobileOpen,
  onCloseMobile,
  canInstall,
  isInstalled,
  isOnline,
  onInstallApp,
}: SidebarProps) {
  const { state, saveStatus, exportBackupJSON, importBackupJSON, resetAllData } = useAtlas();
  const [backupOpen, setBackupOpen] = useState(false);
  const [importNotice, setImportNotice] = useState<{ kind: 'ok' | 'err'; msg: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const today = todayISO();
  const todayLog = state.habitLogs[today];
  const keysDone = todayLog?.keysCompleted.length ?? 0;
  const latestWpm = state.speedSessions[0]?.wpm;
  const animalTag = state.brainAnimal ? state.brainAnimal.dominant : 'QUIZ';
  const totalBooks = CURATED_BOOK_SUMMARIES.length + (state.customBookSummaries?.length ?? 0);
  const digestedBooks = state.digestedBookIds?.length ?? 0;
  const canWebShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const groups: { heading: string; items: NavEntry[] }[] = [
    {
      heading: 'Refresher Spine',
      items: [
        { id: 'refresher', label: '30-Day Refresher', tag: `D${String(state.activeDay).padStart(2, '0')}`, icon: Compass },
        { id: 'book-vault', label: 'Book Staircase', tag: `${digestedBooks}/${totalBooks}`, icon: Layers },
        { id: 'habits', label: '10 Keys & Habits', tag: `${keysDone}/10`, icon: HeartPulse },
        { id: 'brain-code', label: 'Brain C.O.D.E.', tag: animalTag, icon: Brain },
      ],
    },
    {
      heading: 'Story Campaigns',
      items: [
        { id: 'story-periodic', label: 'Periodic Table', tag: `${state.periodicMastered.length}/118`, icon: FlaskConical },
        { id: 'story-math', label: 'Multiplication', tag: '12x', icon: Grid2x2 },
        { id: 'story-custom', label: 'Custom Stories', tag: `${state.customStories.length}`, icon: PenTool },
      ],
    },
    {
      heading: 'Spatial Gyms',
      items: [
        { id: 'memory-palace', label: 'Memory Palace', tag: 'LOCI', icon: MapPin },
        { id: 'body-sun', label: 'Body & Sun Pegs', tag: '10+10', icon: UserCheck },
        { id: 'chain-theater', label: 'Chain Theater', tag: '10W', icon: Link2 },
        { id: 'names-faces', label: 'Names BE SUAVE', tag: `${state.people.length}`, icon: BookOpen },
        { id: 'vocab-numbers', label: 'Vocab & Major 0–9', tag: '0–9', icon: Hash },
        { id: 'speed-reading', label: 'Speed Reading', tag: latestWpm ? `${latestWpm}W` : 'WPM', icon: Gauge },
      ],
    },
  ];

  const handleExport = () => {
    const json = exportBackupJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `memory-atlas-backup-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setImportNotice({ kind: 'ok', msg: 'JSON backup downloaded.' });
  };

  const handleShareBackup = async () => {
    const json = exportBackupJSON();
    const file = new File([json], `memory-atlas-backup-${today}.json`, { type: 'application/json' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: `Memory Atlas Backup (${today})`,
          files: [file],
        });
        setImportNotice({ kind: 'ok', msg: 'Backup shared from device.' });
        return;
      }
      await navigator.share({
        title: `Memory Atlas Backup (${today})`,
        text: json,
      });
      setImportNotice({ kind: 'ok', msg: 'Backup text shared.' });
    } catch {
      // User cancelled native share sheet
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const res = importBackupJSON(String(reader.result || ''));
      if (res.ok) {
        setImportNotice({ kind: 'ok', msg: 'Backup restored cleanly into IndexedDB.' });
      } else {
        setImportNotice({ kind: 'err', msg: res.error || 'Could not restore backup.' });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const railContent = (
    <div className="flex h-full flex-col justify-between bg-[#14243E] text-[#E4ECF7] select-none">
      <div className="rail-scroll flex-1 overflow-y-auto px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-4">
        <div className="flex items-center justify-between px-2">
          <div>
            <div className="font-display text-[19px] font-extrabold tracking-[0.02em] text-white">
              MEMORY ATLAS
            </div>
            <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-[#8FB1E0]">
              <span>SUPERBRAIN · 30-DAY</span>
              {!isOnline && (
                <span className="inline-flex items-center gap-1 rounded bg-[#10203A] px-1.5 py-0.5 text-[10px] font-bold text-[#FF9B80]">
                  <WifiOff size={10} strokeWidth={2.2} absoluteStrokeWidth />
                  OFFLINE
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="atlas-press flex h-10 w-10 items-center justify-center rounded-md text-[#A9C2E6] hover:bg-[#1C3154] hover:text-white lg:hidden"
          >
            <X size={20} strokeWidth={2} absoluteStrokeWidth />
          </button>
        </div>

        {/* One-tap Android / Chrome PWA Install Prompt inside drawer when available */}
        {canInstall && (
          <div className="mt-4 rounded-[8px] border border-[#345894] bg-[#10203A] p-3">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[12.5px] font-bold text-white">Install on Phone</div>
                <div className="text-[11px] text-[#9EB9DF]">Launch full-screen offline like an app</div>
              </div>
              <button
                type="button"
                onClick={onInstallApp}
                className="atlas-press inline-flex shrink-0 items-center gap-1.5 rounded-[7px] bg-[#D94826] px-3 py-2 text-[12px] font-bold text-white hover:bg-[#B83A1C]"
              >
                <Smartphone size={14} strokeWidth={2.2} absoluteStrokeWidth />
                Install
              </button>
            </div>
          </div>
        )}

        <nav aria-label="Primary workspace navigation" className="mt-5 space-y-5">
          {groups.map((group) => (
            <div key={group.heading}>
              <div className="mb-1.5 px-2.5 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#84A4D1] uppercase">
                {group.heading}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeRoute === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectRoute(item.id);
                        onCloseMobile();
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`atlas-press flex min-h-[44px] w-full items-center justify-between rounded-[7px] py-2.5 ps-2.5 pe-3 text-left text-[14px] lg:min-h-0 lg:text-[13.5px] ${
                        isActive
                          ? 'bg-[#1D5FD6] font-bold text-white'
                          : 'font-medium text-[#CDDDF2] hover:bg-[#1C3154] hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Icon
                          size={16}
                          strokeWidth={isActive ? 2.2 : 1.6}
                          absoluteStrokeWidth
                          className={isActive ? 'text-white' : 'text-[#8EB0DF]'}
                        />
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span
                        className={`tabular font-mono text-[11px] ${
                          isActive ? 'text-[#DCE9FF]' : 'text-[#89A9D6]'
                        }`}
                      >
                        {item.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-[#243B63] px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
        <button
          type="button"
          onClick={() => setBackupOpen((v) => !v)}
          className="atlas-press flex min-h-[44px] w-full items-center justify-between rounded-[7px] bg-[#10203A] px-3 py-2.5 text-left hover:bg-[#192F54] lg:min-h-0"
        >
          <span className="flex items-center gap-2 font-mono text-[11px] font-semibold text-[#A9C2E6]">
            <Database size={14} strokeWidth={1.8} absoluteStrokeWidth className="text-[#4E9AF1]" />
            {saveStatus === 'saving'
              ? 'SAVING LOCAL...'
              : saveStatus === 'error'
                ? 'STORAGE ERROR'
                : isInstalled
                  ? 'APP · OFFLINE SYNCED'
                  : 'INDEXEDDB · SYNCED'}
          </span>
          <span className="font-mono text-[10px] font-bold text-[#7DA2D9]">BACKUP</span>
        </button>

        {backupOpen && (
          <div className="mt-2.5 space-y-2 rounded-[8px] border border-[#284573] bg-[#0D1A30] p-3 text-[12px]">
            <div className="font-semibold text-white">Local Data Backup</div>
            <p className="leading-relaxed text-[#A9C2E6]">
              Progress stays privately on this device. Export JSON to move between phone and PC.
            </p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={handleExport}
                className="atlas-press flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-md bg-[#1D5FD6] px-2.5 py-1.5 font-semibold text-white hover:bg-[#174EB3]"
              >
                <Download size={13} strokeWidth={2} absoluteStrokeWidth />
                Export
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="atlas-press flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-md border border-[#345487] bg-[#14243E] px-2.5 py-1.5 font-semibold text-[#E4ECF7] hover:bg-[#1C3154]"
              >
                <Upload size={13} strokeWidth={2} absoluteStrokeWidth />
                Import
              </button>
              <input ref={fileInputRef} type="file" accept="application/json" onChange={handleImportFile} className="hidden" />
            </div>

            {canWebShare && (
              <button
                type="button"
                onClick={handleShareBackup}
                className="atlas-press flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-md border border-[#345487] bg-[#14243E] px-2.5 py-1.5 font-semibold text-[#DCE9FF] hover:bg-[#1C3154]"
              >
                <Share2 size={13} strokeWidth={2} absoluteStrokeWidth />
                Share Backup to Phone / Drive
              </button>
            )}

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="atlas-press flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-md border border-[#3E303D] bg-[#211A28] px-2.5 py-1.5 font-medium text-[#F4B4A4] hover:bg-[#2E2133]"
              >
                <RotateCcw size={13} strokeWidth={1.8} absoluteStrokeWidth />
                Reset Workspace
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetAllData();
                    setConfirmReset(false);
                    setImportNotice({ kind: 'ok', msg: 'Workspace reset to Day 1 defaults.' });
                  }}
                  className="atlas-press min-h-[38px] flex-1 rounded-md bg-[#D94826] px-2 py-1.5 font-bold text-white hover:bg-[#B83A1C]"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="atlas-press min-h-[38px] rounded-md border border-[#345487] px-2.5 py-1.5 text-[#CDDDF2]"
                >
                  Cancel
                </button>
              </div>
            )}

            {importNotice && (
              <div
                className={`flex items-center gap-1.5 rounded px-2 py-1.5 text-[11px] font-medium ${
                  importNotice.kind === 'ok' ? 'bg-[#12382D] text-[#7BE0B5]' : 'bg-[#3C1B1A] text-[#F9B4A7]'
                }`}
              >
                <CheckCircle2 size={13} strokeWidth={2} absoluteStrokeWidth />
                <span>{importNotice.msg}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Rail */}
      <aside className="hidden h-dvh w-[260px] shrink-0 lg:sticky lg:top-0 lg:block">{railContent}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Workspace navigation">
          <div
            className="fixed inset-0 bg-[#0B1424]/65"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="overlay-scroll relative z-10 h-full w-[292px] max-w-[86vw]">{railContent}</div>
        </div>
      )}
    </>
  );
}
