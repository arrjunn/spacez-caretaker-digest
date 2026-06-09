'use client';

interface GuestQuoteBlockProps {
  quote: string;
  guestName: string;
  property: string;
  date: string;
}

export function GuestQuoteBlock({
  quote,
  guestName,
  property,
  date,
}: GuestQuoteBlockProps) {
  return (
    <div
      className="flex gap-3"
      style={{ padding: '12px 0' }}
    >
      <div
        className="shrink-0"
        style={{
          width: '3px',
          borderRadius: '2px',
          backgroundColor: 'var(--color-wins-green)',
        }}
      />
      <div className="flex-1">
        <p
          style={{
            fontSize: '15px',
            fontWeight: 400,
            fontStyle: 'italic',
            color: 'var(--color-text-primary)',
            margin: '0 0 8px',
            lineHeight: '1.55',
          }}
        >
          &ldquo;{quote}&rdquo;
        </p>
        <p
          style={{
            fontSize: '12px',
            fontWeight: 500,
            color: 'var(--color-text-secondary)',
            margin: 0,
          }}
        >
          {guestName} · {property} · {date}
        </p>
      </div>
    </div>
  );
}
