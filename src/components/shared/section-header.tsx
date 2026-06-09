'use client';

import { ReactNode } from 'react';

interface SectionHeaderProps {
  title: string;
  count?: number;
  rightElement?: ReactNode;
}

export function SectionHeader({ title, count, rightElement }: SectionHeaderProps) {
  return (
    <div
      className="flex items-center justify-between"
      style={{ padding: '16px 0 8px' }}
    >
      <div className="flex items-center gap-2">
        <h3
          style={{
            fontSize: '15px',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            margin: 0,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}
        >
          {title}
        </h3>
        {count !== undefined && (
          <span
            className="rounded-full"
            style={{
              fontSize: '11px',
              fontWeight: 600,
              padding: '2px 8px',
              backgroundColor: 'var(--color-bg-tertiary)',
              color: 'var(--color-text-secondary)',
            }}
          >
            {count}
          </span>
        )}
      </div>
      {rightElement}
    </div>
  );
}
