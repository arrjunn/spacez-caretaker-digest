'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, RotateCcw, Layers, CheckCircle2, AlertCircle, Shield } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { reviews } from '@/data/reviews';
import {
  attributionConfig,
  formatRating,
  formatNormalizedEquivalent,
  getPropertyName,
  getPropertyLocation,
  confidenceLabels,
} from '@/lib/utils';
import { AttributionTag } from '@/components/shared/attribution-tag';
import { PlatformBadge } from '@/components/shared/platform-badge';
import { ActionItemRow } from '@/components/shared/action-item-row';

export function ReviewDetailPanel() {
  const reviewDetailId = useAppStore((s) => s.reviewDetailId);
  const closeReviewDetail = useAppStore((s) => s.closeReviewDetail);
  const review = reviews.find((r) => r.id === reviewDetailId);
  const isOpen = !!review;

  return (
    <AnimatePresence>
      {isOpen && review && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="sheet-overlay"
            onClick={closeReviewDetail}
          />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="sheet-content"
          >
            {/* handle bar */}
            <div className="flex justify-center" style={{ padding: '12px 0 4px' }}>
              <div
                style={{
                  width: '36px',
                  height: '4px',
                  borderRadius: '2px',
                  backgroundColor: 'var(--color-divider)',
                }}
              />
            </div>

            {/* close button */}
            <div
              className="flex justify-end"
              style={{ padding: '0 var(--spacing-screen-h)' }}
            >
              <button
                onClick={closeReviewDetail}
                className="flex items-center justify-center cursor-pointer"
                style={{
                  background: 'var(--color-bg-tertiary)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                }}
              >
                <X size={16} style={{ color: 'var(--color-text-secondary)' }} />
              </button>
            </div>

            <div style={{ padding: '8px var(--spacing-screen-h) 32px' }}>
              {/* attribution + platform + rating */}
              <div className="flex items-center justify-between mb-4 gap-2 flex-wrap">
                <AttributionTag type={review.attributionType} />
                <div className="flex items-center gap-2">
                  <PlatformBadge platform={review.platform} />
                  <div className="flex items-center gap-1">
                    <Star
                      size={14}
                      style={{ color: 'var(--color-brand-accent)' }}
                      fill="var(--color-brand-accent)"
                    />
                    <span
                      style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      {formatRating(review)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Rating normalization visual */}
              <div
                className="flex items-center gap-3"
                style={{
                  backgroundColor: 'var(--color-bg-secondary)',
                  borderRadius: 'var(--radius-card)',
                  padding: '10px 14px',
                  marginBottom: '16px',
                }}
              >
                <div
                  style={{
                    flex: 1,
                    height: '6px',
                    borderRadius: '3px',
                    backgroundColor: 'var(--color-divider)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${review.normalizedRating * 100}%`,
                      height: '100%',
                      borderRadius: '3px',
                      backgroundColor: review.normalizedRating >= 0.8
                        ? 'var(--color-wins-green)'
                        : review.normalizedRating >= 0.6
                        ? 'var(--color-brand-accent)'
                        : '#B8781A',
                      transition: 'width 0.6s ease',
                    }}
                  />
                </div>
                <span
                  style={{
                    fontSize: '12px',
                    color: 'var(--color-text-secondary)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {formatRating(review)} {formatNormalizedEquivalent(review)}
                </span>
              </div>

              {/* guest info */}
              <div className="flex items-center gap-2 mb-1">
                <h3
                  style={{
                    fontSize: '20px',
                    fontWeight: 600,
                    color: 'var(--color-text-primary)',
                    margin: 0,
                  }}
                >
                  {review.guestName}
                </h3>
                {review.hostResponded ? (
                  <span
                    className="inline-flex items-center gap-1 rounded-full"
                    style={{
                      fontSize: '10px',
                      fontWeight: 600,
                      padding: '2px 8px',
                      backgroundColor: 'var(--color-wins-green-light)',
                      color: 'var(--color-wins-green)',
                      border: '1px solid var(--color-wins-green-border)',
                    }}
                  >
                    <CheckCircle2 size={10} /> Responded
                  </span>
                ) : (
                  <span
                    className="inline-flex items-center gap-1 rounded-full"
                    style={{
                      fontSize: '10px',
                      fontWeight: 500,
                      padding: '2px 8px',
                      backgroundColor: 'var(--color-bg-tertiary)',
                      color: 'var(--color-text-tertiary)',
                      border: '1px solid var(--color-divider)',
                    }}
                  >
                    No response
                  </span>
                )}
              </div>
              <p
                style={{
                  fontSize: '13px',
                  color: 'var(--color-text-secondary)',
                  margin: '0 0 4px',
                }}
              >
                {review.stayDate} · {review.nightCount} nights · {review.guestCount} guests
              </p>
              <p
                style={{
                  fontSize: '13px',
                  color: 'var(--color-text-tertiary)',
                  margin: '0 0 16px',
                }}
              >
                {getPropertyName(review.propertyId)} · {getPropertyLocation(review.propertyId)}
              </p>

              {/* full review text */}
              <div
                style={{
                  backgroundColor: 'var(--color-bg-secondary)',
                  borderRadius: 'var(--radius-card)',
                  padding: '16px',
                  marginBottom: '16px',
                }}
              >
                <p
                  style={{
                    fontSize: '15px',
                    fontStyle: 'italic',
                    color: 'var(--color-text-primary)',
                    margin: 0,
                    lineHeight: '1.6',
                  }}
                >
                  &ldquo;{review.reviewText}&rdquo;
                </p>
              </div>

              {/* badges */}
              {(review.isRecurring || review.isCrossProperty || review.isFiltered) && (
                <div className="flex gap-2 flex-wrap" style={{ marginBottom: '16px' }}>
                  {review.isRecurring && (
                    <div
                      className="flex items-center gap-1.5 rounded-full"
                      style={{
                        padding: '5px 12px',
                        backgroundColor: '#FDF3E3',
                        border: '1px solid #E8C27A',
                      }}
                    >
                      <RotateCcw size={12} style={{ color: '#B8781A' }} />
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#B8781A',
                          textTransform: 'uppercase',
                          letterSpacing: '0.3px',
                        }}
                      >
                        {review.recurringStreak ? `${review.recurringStreak}× Recurring` : 'Recurring'}
                      </span>
                    </div>
                  )}
                  {review.isCrossProperty && (
                    <div
                      className="flex items-center gap-1.5 rounded-full"
                      style={{
                        padding: '5px 12px',
                        backgroundColor: 'var(--color-brand-accent-light)',
                        border: '1px solid var(--color-brand-accent)',
                      }}
                    >
                      <Layers size={12} style={{ color: 'var(--color-brand-accent)' }} />
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          color: '#B8781A',
                          textTransform: 'uppercase',
                          letterSpacing: '0.3px',
                        }}
                      >
                        Cross-Property
                      </span>
                    </div>
                  )}
                  {review.isFiltered && (
                    <div
                      className="flex items-center gap-1.5 rounded-full"
                      style={{
                        padding: '5px 12px',
                        backgroundColor: 'var(--color-bg-tertiary)',
                        border: '1px solid var(--color-divider)',
                      }}
                    >
                      <Shield size={12} style={{ color: 'var(--color-text-tertiary)' }} />
                      <span
                        style={{
                          fontSize: '12px',
                          fontWeight: 600,
                          color: 'var(--color-text-tertiary)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.3px',
                        }}
                      >
                        AI Filtered
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* filter reason (noise only) */}
              {review.isFiltered && review.filterReason && (
                <div
                  style={{
                    backgroundColor: 'var(--color-bg-tertiary)',
                    borderRadius: 'var(--radius-card)',
                    padding: '12px 14px',
                    marginBottom: '16px',
                    borderLeft: '3px solid var(--color-text-tertiary)',
                  }}
                >
                  <p
                    style={{
                      fontSize: '12px',
                      fontWeight: 600,
                      color: 'var(--color-text-tertiary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      margin: '0 0 4px',
                    }}
                  >
                    Why was this filtered?
                  </p>
                  <p
                    style={{
                      fontSize: '13px',
                      color: 'var(--color-text-secondary)',
                      margin: 0,
                      lineHeight: '1.4',
                    }}
                  >
                    {review.filterReason}
                  </p>
                </div>
              )}

              {/* AI attribution reason + confidence */}
              <div style={{ marginBottom: '16px' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                  <h4
                    style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--color-text-tertiary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      margin: 0,
                    }}
                  >
                    Why this attribution?
                  </h4>
                  {/* AI confidence indicator */}
                  <span
                    className="inline-flex items-center gap-1 rounded-full"
                    style={{
                      fontSize: '10px',
                      fontWeight: 600,
                      padding: '2px 8px',
                      backgroundColor: `${confidenceLabels[review.aiConfidence].color}15`,
                      color: confidenceLabels[review.aiConfidence].color,
                      border: `1px solid ${confidenceLabels[review.aiConfidence].color}30`,
                    }}
                  >
                    <AlertCircle size={10} />
                    {confidenceLabels[review.aiConfidence].label}
                  </span>
                </div>
                <div
                  style={{
                    borderLeft: `3px solid ${attributionConfig[review.attributionType].color}`,
                    paddingLeft: '12px',
                  }}
                >
                  <p
                    style={{
                      fontSize: '14px',
                      color: 'var(--color-text-secondary)',
                      margin: 0,
                      lineHeight: '1.5',
                    }}
                  >
                    {review.attributionReason}
                  </p>
                </div>
              </div>

              {/* "Not Your Fault" explainer for context reviews */}
              {review.attributionType === 'context' && (
                <div
                  style={{
                    backgroundColor: '#EBF0F5',
                    borderRadius: 'var(--radius-card)',
                    padding: '14px 16px',
                    marginBottom: '16px',
                    border: '1px solid #A8BDD0',
                  }}
                >
                  <div className="flex items-start gap-2">
                    <Shield size={16} style={{ color: '#4A6580', marginTop: '1px', flexShrink: 0 }} />
                    <div>
                      <p
                        style={{
                          fontSize: '13px',
                          fontWeight: 600,
                          color: '#4A6580',
                          margin: '0 0 4px',
                        }}
                      >
                        This is not counted against you
                      </p>
                      <p
                        style={{
                          fontSize: '13px',
                          color: 'var(--color-text-secondary)',
                          margin: 0,
                          lineHeight: '1.4',
                        }}
                      >
                        This feedback relates to property infrastructure, vendor performance, or listing accuracy. Your ops team has been notified. Your hospitality score is not impacted by this review.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* action item */}
              {review.actionOwner !== 'none' && (
                <>
                  <h4
                    style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--color-text-tertiary)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      margin: '0 0 4px',
                    }}
                  >
                    What to do
                  </h4>
                  <ActionItemRow
                    text={review.actionText}
                    owner={review.actionOwner}
                    type={review.attributionType}
                  />
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
