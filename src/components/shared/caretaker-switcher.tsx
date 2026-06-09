'use client';

import { ChevronDown } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { caretakers } from '@/data/caretakers';
import { useAppStore } from '@/store/app-store';
import { getCaretaker } from '@/lib/utils';

export function CaretakerSwitcher() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const activeCaretaker = useAppStore((s) => s.activeCaretaker);
  const setActiveCaretaker = useAppStore((s) => s.setActiveCaretaker);
  const current = getCaretaker(activeCaretaker);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div ref={ref} className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 cursor-pointer"
        style={{
          backgroundColor: 'var(--color-brand-accent-light)',
          color: 'var(--color-text-primary)',
          fontSize: '13px',
          fontWeight: 500,
          padding: '6px 12px',
          borderRadius: 'var(--radius-pill)',
          border: '1px solid var(--color-brand-accent)',
          transition: 'all 0.2s ease',
        }}
      >
        {current?.firstName ?? 'Select'}
        <ChevronDown
          size={14}
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform 0.2s ease',
          }}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2"
          style={{
            backgroundColor: 'var(--color-bg-primary)',
            borderRadius: 'var(--radius-card)',
            boxShadow: 'var(--shadow-card-elevated)',
            border: '1px solid var(--color-divider)',
            overflow: 'hidden',
            zIndex: 30,
            minWidth: '180px',
          }}
        >
          {caretakers.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setActiveCaretaker(c.id);
                setOpen(false);
              }}
              className="w-full text-left cursor-pointer block"
              style={{
                padding: '10px 16px',
                fontSize: '14px',
                fontWeight: c.id === activeCaretaker ? 600 : 400,
                color:
                  c.id === activeCaretaker
                    ? 'var(--color-brand-accent)'
                    : 'var(--color-text-primary)',
                backgroundColor:
                  c.id === activeCaretaker
                    ? 'var(--color-brand-accent-light)'
                    : 'transparent',
                border: 'none',
                borderBottom: '1px solid var(--color-divider)',
                transition: 'background-color 0.15s ease',
              }}
              onMouseEnter={(e) => {
                if (c.id !== activeCaretaker) {
                  e.currentTarget.style.backgroundColor = 'var(--color-bg-secondary)';
                }
              }}
              onMouseLeave={(e) => {
                if (c.id !== activeCaretaker) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }
              }}
            >
              <span>{c.name}</span>
              <span
                style={{
                  fontSize: '12px',
                  color: 'var(--color-text-tertiary)',
                  marginLeft: '8px',
                }}
              >
                {c.propertyIds.length === 1
                  ? '1 property'
                  : `${c.propertyIds.length} properties`}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
