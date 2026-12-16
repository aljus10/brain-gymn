import { useCallback, useEffect, useState } from 'react';
import { Menu, Smartphone, WifiOff } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { AtlasProvider, useAtlas } from './store/useAtlasStore';
import { Sidebar } from './components/Sidebar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { usePwaInstall } from './hooks/usePwaInstall';
import { RefresherView } from './views/RefresherView';
import { BookVaultView } from './views/BookVaultView';
import { HabitsView } from './views/HabitsView';
import { BrainCodeView } from './views/BrainCodeView';
import { PeriodicTableStoryView } from './views/PeriodicTableStoryView';
import { MultiplicationStoryView } from './views/MultiplicationStoryView';
import { CustomStoriesView } from './views/CustomStoriesView';
import { MemoryPalaceView } from './views/MemoryPalaceView';
import { BodySunView } from './views/BodySunView';
import { ChainTheaterView } from './views/ChainTheaterView';
import { NamesFacesView } from './views/NamesFacesView';
import { VocabNumbersView } from './views/VocabNumbersView';
import { SpeedReadingView } from './views/SpeedReadingView';
import type { RouteId } from './types/atlas';

const VALID_ROUTES: RouteId[] = [
  'refresher',
  'book-vault',
  'habits',
  'brain-code',
  'story-periodic',
  'story-math',
  'story-custom',
  'memory-palace',
  'body-sun',
  'chain-theater',
  'names-faces',
  'vocab-numbers',
  'speed-reading',
];

const ROUTE_SHORT_TITLE: Record<RouteId, string> = {
  refresher: 'MEMORY ATLAS',
  'book-vault': 'BOOK STAIRCASE',
  habits: '10 KEYS & HABITS',
  'brain-code': 'BRAIN C.O.D.E.',
  'story-periodic': 'PERIODIC STORIES',
  'story-math': 'MATH PEGS',
  'story-custom': 'CUSTOM STORIES',
  'memory-palace': 'MEMORY PALACE',
  'body-sun': 'BODY & SUN PEGS',
  'chain-theater': 'CHAIN THEATER',
  'names-faces': 'NAMES · BE SUAVE',
  'vocab-numbers': 'MAJOR 0–9 & VOCAB',
  'speed-reading': 'SPEED READING',
};

function readInitialRoute(): RouteId {
  if (typeof window === 'undefined') return 'refresher';
  const param = new URLSearchParams(window.location.search).get('view') as RouteId | null;
  if (param && VALID_ROUTES.includes(param)) return param;
  return 'refresher';
}

function AtlasWorkspace() {
  const { state } = useAtlas();
  const [route, setRouteState] = useState<RouteId>(() => readInitialRoute());
  const [lastStoryRoute, setLastStoryRoute] = useState<RouteId>('story-periodic');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const { canInstall, isInstalled, isOnline, promptInstall } = usePwaInstall();

  const setRoute = useCallback((next: RouteId) => {
    setRouteState(next);
    if (next === 'story-periodic' || next === 'story-math' || next === 'story-custom') {
      setLastStoryRoute(next);
    }
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (next === 'refresher') url.searchParams.delete('view');
      else url.searchParams.set('view', next);
      window.history.replaceState(null, '', url.toString());
    }
  }, []);

  // Close mobile drawer on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileNavOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileNavOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileNavOpen]);

  // Scroll to top cleanly when switching workspace views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route]);

  const renderView = () => {
    switch (route) {
      case 'refresher':
        return <RefresherView onNavigate={setRoute} />;
      case 'book-vault':
        return <BookVaultView onNavigate={setRoute} />;
      case 'habits':
        return <HabitsView />;
      case 'brain-code':
        return <BrainCodeView />;
      case 'story-periodic':
        return <PeriodicTableStoryView />;
      case 'story-math':
        return <MultiplicationStoryView />;
      case 'story-custom':
        return <CustomStoriesView />;
      case 'memory-palace':
        return <MemoryPalaceView />;
      case 'body-sun':
        return <BodySunView />;
      case 'chain-theater':
        return <ChainTheaterView />;
      case 'names-faces':
        return <NamesFacesView />;
      case 'vocab-numbers':
        return <VocabNumbersView />;
      case 'speed-reading':
        return <SpeedReadingView />;
      default:
        return <RefresherView onNavigate={setRoute} />;
    }
  };

  return (
    <div className="vellum-canvas flex min-h-dvh w-full">
      <Sidebar
        activeRoute={route}
        onSelectRoute={setRoute}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        canInstall={canInstall}
        isInstalled={isInstalled}
        isOnline={isOnline}
        onInstallApp={promptInstall}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Compact Safe-Area Mobile Top Header */}
        <div className="safe-top sticky top-0 z-30 border-b border-[#243B63] bg-[#14243E] text-white lg:hidden">
          <div className="flex min-h-[52px] items-center justify-between gap-2 px-3 py-2">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open workspace navigation"
              className="atlas-press inline-flex min-h-[40px] items-center gap-2 rounded-md px-2 py-1 text-[13.5px] font-extrabold tracking-[0.02em] hover:bg-[#1C3154]"
            >
              <Menu size={19} strokeWidth={2} absoluteStrokeWidth className="shrink-0 text-[#95BDFB]" />
              <span className="truncate font-display">{ROUTE_SHORT_TITLE[route]}</span>
            </button>

            <div className="flex shrink-0 items-center gap-1.5">
              {!isOnline && (
                <span
                  title="Running offline from local cache"
                  className="inline-flex items-center gap-1 rounded-[5px] bg-[#10203A] px-2 py-1 font-mono text-[10px] font-bold text-[#FF9B80]"
                >
                  <WifiOff size={11} strokeWidth={2.2} absoluteStrokeWidth />
                  OFFLINE
                </span>
              )}

              {canInstall && (
                <button
                  type="button"
                  onClick={promptInstall}
                  className="atlas-press inline-flex min-h-[34px] items-center gap-1 rounded-[6px] bg-[#D94826] px-2.5 py-1 font-mono text-[11px] font-bold text-white hover:bg-[#B83A1C]"
                >
                  <Smartphone size={12} strokeWidth={2.2} absoluteStrokeWidth />
                  INSTALL
                </button>
              )}

              <button
                type="button"
                onClick={() => setRoute('refresher')}
                aria-label={`Jump to Day ${state.activeDay} of 30`}
                className="atlas-press tabular inline-flex min-h-[34px] items-center rounded-[6px] border border-[#2C4E86] bg-[#10203A] px-2.5 py-1 font-mono text-[11px] font-bold text-[#95BDFB] hover:bg-[#1C3154]"
              >
                D{String(state.activeDay).padStart(2, '0')}/30
              </button>
            </div>
          </div>
        </div>

        <main className="mx-auto w-full max-w-[1320px] flex-1 px-3 pt-3 pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:px-6 sm:py-5 lg:px-7 lg:pb-7">
          {renderView()}
        </main>
      </div>

      {/* Thumb-Zone Mobile Bottom Dock */}
      <MobileBottomNav
        activeRoute={route}
        lastStoryRoute={lastStoryRoute}
        onSelectRoute={setRoute}
        onOpenAllTools={() => setMobileNavOpen(true)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AtlasProvider>
        <AtlasWorkspace />
      </AtlasProvider>
    </MotionConfig>
  );
}
