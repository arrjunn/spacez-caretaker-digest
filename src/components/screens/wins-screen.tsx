'use client';

import { motion } from 'framer-motion';
import { Sparkles, Star, Share2 } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { getCaretaker, getReviewsByType, getPropertyName, formatRating } from '@/lib/utils';
import { TopAppBar } from '@/components/shared/top-app-bar';
import { SectionHeader } from '@/components/shared/section-header';
import { PlatformBadge } from '@/components/shared/platform-badge';
import { useState } from 'react';

export function WinsScreen() {
  const activeCaretaker = useAppStore((s) => s.activeCaretaker);
  const setActiveScreen = useAppStore((s) => s.setActiveScreen);
  const openReviewDetail = useAppStore((s) => s.openReviewDetail);
  const caretaker = getCaretaker(activeCaretaker);
  const wins = getReviewsByType(activeCaretaker, 'wins');
  const [showShareToast, setShowShareToast] = useState(false);

  if (!caretaker) return null;

  const handleShare = () => {
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 2500);
  };

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col h-full"
    >
      <TopAppBar
        title="Your Wins"
        showBack
        onBack={() => setActiveScreen('home')}
        rightElement={
          <button
            onClick={handleShare}
            className="flex items-center justify-center cursor-pointer"
            style={{
              background: 'none',
              border: 'none',
              padding: '8px',
              borderRadius: '50%',
              transition: 'background-color 0.15s ease',
              color: 'rgba(255,255,255,0.7)',
            }}
          >
            <Share2 size={18} />
          </button>
        }
      />

      <div className="screen-scroll" style={{ padding: '0 var(--spacing-screen-h)' }}>
        {/* celebration header */}
        <div
          className="flex flex-col items-center"
          style={{ padding: '24px 0 16px', textAlign: 'center' }}
        >
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.1 }}
          >
            <div
              className="flex items-center justify-center"
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-wins-green-light)',
                marginBottom: '12px',
              }}
            >
              <Sparkles size={28} style={{ color: 'var(--color-wins-green)' }} />
            </div>
          </motion.div>
          <h2
            style={{
              fontSize: '22px',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              margin: '0 0 6px',
            }}
          >
            {wins.length} {wins.length === 1 ? 'Win' : 'Wins'} This Week
          </h2>
          <p
            style={{
              fontSize: '14px',
              color: 'var(--color-text-secondary)',
              margin: 0,
              lineHeight: '1.5',
              maxWidth: '280px',
            }}
          >
            {wins.length > 0
              ? 'These are the moments where your guests noticed your effort. Own them.'
              : 'No specific wins flagged this week, but keep doing great work.'}
          </p>
        </div>

        {wins.length > 0 && (
          <>
            <SectionHeader title="Guest Voices" count={wins.length} />

            {/* guest quotes — tappable cards */}
            <div className="flex flex-col gap-3" style={{ marginBottom: '20px' }}>
              {wins.map((review, i) => (
                <motion.button
                  key={review.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openReviewDetail(review.id)}
                  className="w-full text-left cursor-pointer"
                  style={{
                    backgroundColor: 'var(--color-bg-secondary)',
                    borderRadius: 'var(--radius-card)',
                    padding: '16px',
                    boxShadow: 'var(--shadow-card)',
                    border: 'none',
                    borderLeft: '3px solid var(--color-wins-green)',
                    position: 'relative',
                  }}
                >
                  {/* platform + rating row */}
                  <div className="flex items-center justify-between mb-3">
                    <PlatformBadge platform={review.platform} size="small" />
                    <div className="flex items-center gap-1">
                      <Star
                        size={13}
                        style={{ color: 'var(--color-brand-accent)' }}
                        fill="var(--color-brand-accent)"
                      />
                      <span
                        style={{
                          fontSize: '13px',
                          fontWeight: 600,
                          color: 'var(--color-text-primary)',
                        }}
                      >
                        {formatRating(review)}
                      </span>
                    </div>
                  </div>

                  {/* quote */}
                  <p
                    style={{
                      fontSize: '15px',
                      fontStyle: 'italic',
                      color: 'var(--color-text-primary)',
                      margin: '0 0 10px',
                      lineHeight: '1.5',
                    }}
                  >
                    &ldquo;
                    {review.reviewText.length > 160
                      ? review.reviewText.slice(0, 160) + '...'
                      : review.reviewText}
                    &rdquo;
                  </p>

                  {/* guest info */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p
                        style={{
                          fontSize: '13px',
                          fontWeight: 600,
                          color: 'var(--color-text-primary)',
                          margin: '0 0 1px',
                        }}
                      >
                        {review.guestName}
                      </p>
                      <p
                        style={{
                          fontSize: '12px',
                          color: 'var(--color-text-secondary)',
                          margin: 0,
                        }}
                      >
                        {getPropertyName(review.propertyId)} · {review.stayDate}
                      </p>
                    </div>
                    <span
                      style={{
                        fontSize: '11px',
                        color: 'var(--color-wins-green)',
                        fontWeight: 500,
                      }}
                    >
                      Tap to read →
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* keep doing section */}
            <SectionHeader title="Keep Doing" />
            <div
              style={{
                backgroundColor: 'var(--color-bg-secondary)',
                borderRadius: 'var(--radius-card)',
                padding: '16px',
                boxShadow: 'var(--shadow-card)',
                marginBottom: '16px',
              }}
            >
              {wins.map((review, i) => (
                <div
                  key={review.id}
                  className="flex items-start gap-3"
                  style={{
                    padding: '10px 0',
                    borderBottom:
                      i < wins.length - 1
                        ? '1px solid var(--color-divider)'
                        : 'none',
                  }}
                >
                  <Star
                    size={16}
                    style={{
                      color: 'var(--color-wins-green)',
                      marginTop: '2px',
                      flexShrink: 0,
                    }}
                  />
                  <p
                    style={{
                      fontSize: '14px',
                      color: 'var(--color-text-primary)',
                      margin: 0,
                      lineHeight: '1.5',
                    }}
                  >
                    {review.actionText}
                  </p>
                </div>
              ))}
            </div>

            {/* share button */}
            <button
              onClick={handleShare}
              className="w-full flex items-center justify-center gap-2 cursor-pointer"
              style={{
                backgroundColor: 'var(--color-wins-green)',
                color: 'white',
                fontSize: '14px',
                fontWeight: 600,
                padding: '13px',
                borderRadius: 'var(--radius-button)',
                border: 'none',
                marginBottom: '16px',
                transition: 'opacity 0.15s ease',
              }}
            >
              <Share2 size={16} />
              Share Wins with Manager
            </button>

            {/* coaching footer */}
            <p
              style={{
                fontSize: '12px',
                color: 'var(--color-text-tertiary)',
                textAlign: 'center',
                lineHeight: '1.5',
                margin: '0 0 8px',
                padding: '0 12px',
              }}
            >
              These wins are generated from guest reviews across {new Set(wins.map(r => r.platform)).size} platforms. Keep doing what guests love.
            </p>
          </>
        )}
      </div>

      {/* share toast */}
      {showShareToast && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 20, opacity: 0 }}
          style={{
            position: 'absolute',
            bottom: '24px',
            left: '20px',
            right: '20px',
            backgroundColor: 'var(--color-brand-dark)',
            color: 'rgba(255,255,255,0.9)',
            padding: '14px 16px',
            borderRadius: 'var(--radius-card)',
            fontSize: '14px',
            fontWeight: 500,
            textAlign: 'center',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            zIndex: 100,
          }}
        >
          ✓ Wins shared with your manager
        </motion.div>
      )}
    </motion.div>
  );
}
