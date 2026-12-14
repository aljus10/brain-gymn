import { Compass, HeartPulse, LayoutGrid, MapPin, Sparkles } from 'lucide-react';
import type { RouteId } from '../types/atlas';

interface MobileBottomNavProps {
  activeRoute: RouteId;
  lastStoryRoute: RouteId;
  todayKeysDone: number;
  onSelectRoute: (route: RouteId) => void;
  onOpenAllTools: () => void;
}

const STORY_ROUTES: RouteId[] = ['story-periodic', 'story-math', 'story-custom'];
const SECONDARY_ROUTES: RouteId[] = ['brain-code', 'body-sun', 'chain-theater', 'names-faces', 'vocab-numbers', 'speed-reading'];

export function MobileBottomNav({
  activeRoute,
  lastStoryRoute,
  todayKeysDone,
  onSelectRoute,
  onOpenAllTools,
}: MobileBottomNavProps) {
  const isStoryActive = STORY_ROUTES.includes(activeRoute);
  const isGymDrawerRoute = SECONDARY_ROUTES.includes(activeRoute);

  const items = [
    {
      id: 'today',
      label: 'Today',
      active: activeRoute === 'refresher',
      icon: Compass,
      onClick: () => onSelectRoute('refresher'),
    },
    {
      id: 'stories',
      label: 'Stories',
      active: isStoryActive,
      icon: Sparkles,
      onClick: () => onSelectRoute(lastStoryRoute),
    },
    {
      id: 'palace',
      label: 'Palace',
      active: activeRoute === 'memory-palace',
      icon: MapPin,
      onClick: () => onSelectRoute('memory-palace'),
    },
    {
      id: 'habits',
      label: todayKeysDone > 0 ? `Keys ${todayKeysDone}` : '10 Keys',
      active: activeRoute === 'habits',
      icon: HeartPulse,
      onClick: () => onSelectRoute('habits'),
    },
    {
      id: 'all',
      label: 'Gyms',
      active: isGymDrawerRoute,
      icon: LayoutGrid,
      onClick: onOpenAllTools,
    },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-[#284573] bg-[#14243E] lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              aria-current={item.active ? 'page' : undefined}
              className={`atlas-press relative flex min-h-[56px] flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] ${
                item.active ? 'font-bold text-white' : 'font-medium text-[#9EB9DF]'
              }`}
            >
              {item.active && (
                <span
                  aria-hidden="true"
                  className="absolute top-0 right-3 left-3 h-[2.5px] rounded-b-full bg-[#1D5FD6]"
                />
              )}
              <Icon
                size={19}
                strokeWidth={item.active ? 2.2 : 1.7}
                absoluteStrokeWidth
                className={item.active ? 'text-[#73AEFF]' : 'text-[#8EB0DF]'}
              />
              <span className="tabular truncate leading-none">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
