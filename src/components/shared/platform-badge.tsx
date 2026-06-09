'use client';

import { platformConfig } from '@/lib/utils';

interface PlatformBadgeProps {
  platform: string;
  size?: 'small' | 'default';
}

export function PlatformBadge({ platform, size = 'default' }: PlatformBadgeProps) {
  const config = platformConfig[platform] ?? { color: '#9B958E', bgColor: '#F0EDE8' };
  const isSmall = size === 'small';

  return (
    <span
      className="inline-flex items-center rounded-full"
      style={{
        backgroundColor: config.bgColor,
        color: config.color,
        border: `1px solid ${config.color}20`,
        fontSize: isSmall ? '10px' : '11px',
        fontWeight: 600,
        padding: isSmall ? '2px 6px' : '3px 8px',
        letterSpacing: '0.2px',
        whiteSpace: 'nowrap',
        lineHeight: '1.4',
      }}
    >
      {platform}
    </span>
  );
}
