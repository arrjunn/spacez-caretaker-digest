'use client';

import { MapPin } from 'lucide-react';

interface PropertyChipProps {
  name: string;
  location: string;
  isActive?: boolean;
  onClick?: () => void;
}

export function PropertyChip({ name, location, isActive, onClick }: PropertyChipProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 cursor-pointer"
      style={{
        backgroundColor: isActive
          ? 'var(--color-brand-accent-light)'
          : 'var(--color-bg-secondary)',
        border: isActive
          ? '1px solid var(--color-brand-accent)'
          : '1px solid var(--color-divider)',
        borderRadius: 'var(--radius-pill)',
        padding: '8px 14px',
        transition: 'all 0.2s ease',
      }}
    >
      <MapPin
        size={14}
        style={{
          color: isActive
            ? 'var(--color-brand-accent)'
            : 'var(--color-text-tertiary)',
        }}
      />
      <div className="text-left">
        <p
          style={{
            fontSize: '13px',
            fontWeight: 500,
            color: 'var(--color-text-primary)',
            margin: 0,
          }}
        >
          {name}
        </p>
        <p
          style={{
            fontSize: '11px',
            color: 'var(--color-text-tertiary)',
            margin: 0,
          }}
        >
          {location}
        </p>
      </div>
    </button>
  );
}
