'use client';

import { motion } from 'framer-motion';
import { AttributionType } from '@/types';
import { attributionConfig } from '@/lib/utils';

interface AttributionTagProps {
  type: AttributionType;
}

export function AttributionTag({ type }: AttributionTagProps) {
  const config = attributionConfig[type];

  return (
    <motion.span
      initial={{ scale: 0.85, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="inline-block rounded-full"
      style={{
        backgroundColor: config.bgColor,
        color: config.textColor,
        border: `1px solid ${config.borderColor}`,
        fontSize: '12px',
        fontWeight: 500,
        letterSpacing: '0.4px',
        padding: '4px 12px',
        textTransform: 'uppercase',
        lineHeight: '1.4',
      }}
    >
      {config.label}
    </motion.span>
  );
}
