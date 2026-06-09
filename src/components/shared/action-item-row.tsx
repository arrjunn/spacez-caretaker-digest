'use client';

import { Wrench, Info, ThumbsUp, Shield } from 'lucide-react';
import { AttributionType, ActionOwner } from '@/types';
import { attributionConfig } from '@/lib/utils';

interface ActionItemRowProps {
  text: string;
  owner: ActionOwner;
  type: AttributionType;
}

const iconMap: Record<string, typeof Wrench> = {
  fix: Wrench,
  context: Info,
  wins: ThumbsUp,
  noise: Shield,
};

export function ActionItemRow({ text, owner, type }: ActionItemRowProps) {
  const config = attributionConfig[type];
  const Icon = iconMap[type] ?? Info;

  if (owner === 'none') return null;

  return (
    <div
      className="flex items-start gap-3 py-3"
      style={{ borderBottom: '1px solid var(--color-divider)' }}
    >
      <div className="mt-0.5 shrink-0">
        <Icon size={20} style={{ color: config.color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p
          style={{
            fontSize: '15px',
            fontWeight: 400,
            color: 'var(--color-text-primary)',
            margin: 0,
            lineHeight: '1.5',
          }}
        >
          {text}
        </p>
      </div>
      <span
        className="shrink-0 rounded-full"
        style={{
          fontSize: '11px',
          fontWeight: 600,
          padding: '3px 10px',
          backgroundColor: owner === 'you handle' ? config.bgColor : '#EBF0F5',
          color: owner === 'you handle' ? config.textColor : '#4A6580',
          border: `1px solid ${owner === 'you handle' ? config.borderColor : '#A8BDD0'}`,
          textTransform: 'uppercase',
          letterSpacing: '0.3px',
          whiteSpace: 'nowrap',
          marginTop: '2px',
        }}
      >
        {owner}
      </span>
    </div>
  );
}
