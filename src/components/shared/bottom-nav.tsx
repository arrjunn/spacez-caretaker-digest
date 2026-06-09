'use client';

import { Home, FileText, Award, Building2 } from 'lucide-react';
import { ScreenId } from '@/types';

interface BottomNavProps {
  activeTab: ScreenId;
  onTabChange: (tab: ScreenId) => void;
}

const tabs: { id: ScreenId; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'digest', label: 'Digest', icon: FileText },
  { id: 'wins', label: 'Wins', icon: Award },
  { id: 'properties', label: 'Villas', icon: Building2 },
];

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav
      className="flex items-center justify-around shrink-0"
      style={{
        height: '72px',
        backgroundColor: 'var(--color-brand-dark)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex flex-col items-center justify-center gap-1 flex-1 h-full cursor-pointer"
            style={{
              background: 'none',
              border: 'none',
              padding: 0,
              color: isActive
                ? 'var(--color-brand-accent)'
                : 'var(--color-text-tertiary)',
              transition: 'color 0.2s ease',
            }}
          >
            <Icon
              size={22}
              strokeWidth={isActive ? 2.2 : 1.6}
            />
            <span
              style={{
                fontSize: '11px',
                fontWeight: isActive ? 600 : 400,
                letterSpacing: '0.2px',
              }}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
