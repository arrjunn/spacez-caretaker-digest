'use client';

import { motion } from 'framer-motion';

interface HospitalityRingProps {
  score: number; // 0–10
  size?: number;
}

export function HospitalityRing({ score, size = 120 }: HospitalityRingProps) {
  const strokeWidth = 4;
  const radius = (size - strokeWidth * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;
  const progress = score / 10;

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: 'rotate(-90deg)' }}
      >
        {/* background track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="var(--color-divider)"
          strokeWidth={strokeWidth}
        />
        {/* animated progress arc */}
        <motion.circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="var(--color-brand-accent)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference * (1 - progress) }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      {/* center text */}
      <div
        className="absolute flex flex-col items-center justify-center"
        style={{ top: 0, left: 0, width: size, height: size }}
      >
        <span
          style={{
            fontSize: '28px',
            fontWeight: 600,
            color: 'var(--color-text-primary)',
            lineHeight: 1,
          }}
        >
          {score.toFixed(1)}
        </span>
        <span
          style={{
            fontSize: '14px',
            color: 'var(--color-text-secondary)',
            marginTop: '2px',
          }}
        >
          /10
        </span>
      </div>
    </div>
  );
}
