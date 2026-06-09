'use client';

export function SpacezLogo({ size = 'default' }: { size?: 'default' | 'small' }) {
  const iconSize = size === 'small' ? 16 : 20;
  const fontSize = size === 'small' ? '14px' : '17px';
  const gap = size === 'small' ? '6px' : '8px';

  return (
    <div className="flex items-center" style={{ gap }}>
      {/* house/roof icon matching Spacez brand */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* roof lines */}
        <path
          d="M3 11L12 3L21 11"
          stroke="var(--color-brand-accent)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* house body */}
        <path
          d="M5 10V19C5 19.5523 5.44772 20 6 20H18C18.5523 20 19 19.5523 19 19V10"
          stroke="var(--color-brand-accent)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* door */}
        <path
          d="M10 20V15C10 14.4477 10.4477 14 11 14H13C13.5523 14 14 14.4477 14 15V20"
          stroke="var(--color-brand-accent)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      {/* brand text — serif, all caps, wide letter-spacing */}
      <span
        style={{
          fontFamily: "'Georgia', 'Times New Roman', 'Playfair Display', serif",
          fontSize,
          fontWeight: 400,
          color: 'var(--color-brand-accent)',
          letterSpacing: '3.5px',
          textTransform: 'uppercase',
        }}
      >
        Spacez
      </span>
    </div>
  );
}
