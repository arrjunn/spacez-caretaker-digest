'use client';

import { motion } from 'framer-motion';
import { ChevronRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { Review } from '@/types';
import { AttributionTag } from './attribution-tag';
import { PlatformBadge } from './platform-badge';
import { attributionConfig, formatRating, formatNormalizedEquivalent } from '@/lib/utils';

interface ReviewCardProps {
  review: Review;
  onClick: () => void;
}

export function ReviewCard({ review, onClick }: ReviewCardProps) {
  const config = attributionConfig[review.attributionType];
  const isNoise = review.attributionType === 'noise';
  const excerpt =
    review.reviewText.length > 120
      ? review.reviewText.slice(0, 120) + '...'
      : review.reviewText;

  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.1 }}
      className="w-full text-left cursor-pointer block"
      style={{
        backgroundColor: isNoise ? 'var(--color-bg-tertiary)' : 'var(--color-bg-secondary)',
        borderRadius: 'var(--radius-card)',
        padding: '16px',
        boxShadow: isNoise ? 'none' : 'var(--shadow-card)',
        borderLeft: `3px solid ${config.color}`,
        position: 'relative',
        opacity: isNoise ? 0.7 : 1,
      }}
    >
      {/* top row */}
      <div className="flex items-center justify-between mb-2 gap-2">
        <AttributionTag type={review.attributionType} />
        <div className="flex items-center gap-1.5">
          <PlatformBadge platform={review.platform} size="small" />
          <span
            style={{
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--color-text-secondary)',
            }}
          >
            {formatRating(review)}
          </span>
          <span
            style={{
              fontSize: '10px',
              color: 'var(--color-text-tertiary)',
            }}
          >
            {formatNormalizedEquivalent(review)}
          </span>
        </div>
      </div>

      {/* guest info */}
      <div className="mb-2">
        <div className="flex items-center gap-2">
          <p
            style={{
              fontSize: '17px',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              margin: 0,
            }}
          >
            {review.guestName}
          </p>
          {review.hostResponded && (
            <CheckCircle2
              size={14}
              style={{ color: 'var(--color-wins-green)', flexShrink: 0 }}
            />
          )}
        </div>
        <p
          style={{
            fontSize: '12px',
            color: 'var(--color-text-secondary)',
            margin: '2px 0 0',
          }}
        >
          {review.stayDate} · {review.nightCount}N · {review.guestCount} guests
        </p>
      </div>

      {/* review excerpt */}
      <p
        style={{
          fontSize: '14px',
          fontStyle: 'italic',
          color: 'var(--color-text-primary)',
          margin: '0 0 4px',
          lineHeight: '1.5',
        }}
      >
        &ldquo;{excerpt}&rdquo;
      </p>

      {/* chevron */}
      <div className="absolute" style={{ bottom: '16px', right: '16px' }}>
        <ChevronRight
          size={16}
          style={{ color: 'var(--color-text-tertiary)' }}
        />
      </div>

      {/* badges row */}
      <div className="flex gap-1.5 mt-2 flex-wrap">
        {review.isRecurring && (
          <span
            className="inline-flex items-center gap-1 rounded-full"
            style={{
              fontSize: '10px',
              fontWeight: 600,
              padding: '2px 8px',
              backgroundColor: '#FDF3E3',
              color: '#B8781A',
              border: '1px solid #E8C27A',
              textTransform: 'uppercase',
              letterSpacing: '0.3px',
            }}
          >
            <RotateCcw size={9} />
            {review.recurringStreak
              ? `${review.recurringStreak}× Recurring`
              : 'Recurring'}
          </span>
        )}
        {review.isCrossProperty && (
          <span
            className="rounded-full"
            style={{
              fontSize: '10px',
              fontWeight: 600,
              padding: '2px 8px',
              backgroundColor: '#F0E8D8',
              color: '#B8781A',
              border: '1px solid #E8C27A',
              textTransform: 'uppercase',
              letterSpacing: '0.3px',
            }}
          >
            Cross-Property
          </span>
        )}
        {isNoise && review.filterReason && (
          <span
            className="rounded-full"
            style={{
              fontSize: '10px',
              fontWeight: 600,
              padding: '2px 8px',
              backgroundColor: 'var(--color-bg-tertiary)',
              color: 'var(--color-text-tertiary)',
              border: '1px solid var(--color-divider)',
              textTransform: 'uppercase',
              letterSpacing: '0.3px',
            }}
          >
            AI Filtered
          </span>
        )}
        {!review.hostResponded && !isNoise && (
          <span
            className="rounded-full"
            style={{
              fontSize: '10px',
              fontWeight: 500,
              padding: '2px 8px',
              backgroundColor: 'transparent',
              color: 'var(--color-text-tertiary)',
              border: '1px solid var(--color-divider)',
              letterSpacing: '0.2px',
            }}
          >
            No response yet
          </span>
        )}
      </div>
    </motion.button>
  );
}
