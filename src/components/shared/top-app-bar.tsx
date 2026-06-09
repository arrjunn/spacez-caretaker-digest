'use client';

import { ArrowLeft } from 'lucide-react';
import { ReactNode } from 'react';

interface TopAppBarProps {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightElement?: ReactNode;
}

export function TopAppBar({ title, showBack, onBack, rightElement }: TopAppBarProps) {
  return (
    <div
      className="flex items-center justify-between shrink-0"
      style={{
        height: '60px',
        backgroundColor: 'var(--color-brand-dark)',
        padding: '0 var(--spacing-screen-h)',
      }}
    >
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={onBack}
            className="flex items-center justify-center cursor-pointer"
            style={{
              background: 'none',
              border: 'none',
              padding: '4px',
              color: 'var(--color-brand-accent)',
            }}
          >
            <ArrowLeft size={22} />
          </button>
        )}
        {title && (
          <span
            style={{
              fontSize: '17px',
              fontWeight: 600,
              color: 'rgba(255,255,255,0.92)',
            }}
          >
            {title}
          </span>
        )}
      </div>
      {rightElement && <div>{rightElement}</div>}
    </div>
  );
}
