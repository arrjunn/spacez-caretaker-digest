'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, RotateCcw, Filter, Shield, Layers } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import {
  getCaretaker,
  getDigestForCaretaker,
  getPropertiesForCaretaker,
  getRecurringIssues,
  getFilteredReviews,
  getPropertyName,
} from '@/lib/utils';
import { reviews as allReviews } from '@/data/reviews';
import { TopAppBar } from '@/components/shared/top-app-bar';
import { ReviewCard } from '@/components/shared/review-card';
import { SectionHeader } from '@/components/shared/section-header';
import { AttributionType } from '@/types';

type FilterTab = 'all' | AttributionType;

const filterTabs: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'wins', label: 'Yours to Own' },
  { id: 'fix', label: 'Yours to Fix' },
  { id: 'context', label: 'Not Your Fault' },
  { id: 'noise', label: 'Filtered' },
];

const filterColors: Record<FilterTab, { active: string; activeBg: string }> = {
  all: { active: 'var(--color-brand-accent)', activeBg: 'var(--color-brand-accent-light)' },
  wins: { active: '#3D7A5C', activeBg: '#E8F2EC' },
  fix: { active: '#B8781A', activeBg: '#FDF3E3' },
  context: { active: '#4A6580', activeBg: '#EBF0F5' },
  noise: { active: '#9B958E', activeBg: '#F0EDE8' },
};

export function DigestScreen() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');
  const activeCaretaker = useAppStore((s) => s.activeCaretaker);
  const setActiveScreen = useAppStore((s) => s.setActiveScreen);
  const openReviewDetail = useAppStore((s) => s.openReviewDetail);
  const caretaker = getCaretaker(activeCaretaker);
  const digest = getDigestForCaretaker(activeCaretaker, 'June 2–8, 2026');
  const properties = getPropertiesForCaretaker(activeCaretaker);
  const recurringIssues = getRecurringIssues(activeCaretaker);
  const filteredNoise = getFilteredReviews(activeCaretaker);

  if (!caretaker) return null;

  const filtered =
    activeFilter === 'all'
      ? digest
      : digest.filter((r) => r.attributionType === activeFilter);

  // sort: fix first, then context, then wins, then noise
  const sorted = [...filtered].sort((a, b) => {
    const order: Record<string, number> = { fix: 0, context: 1, wins: 2, noise: 3 };
    return (order[a.attributionType] ?? 4) - (order[b.attributionType] ?? 4);
  });

  const hasCrossProperty = digest.some((r) => r.isCrossProperty);

  // Property comparison for multi-property caretakers (Lokesh)
  const showPropertyComparison = properties.length > 1;
  const propertyStats = properties.map((prop) => {
    const propReviews = allReviews.filter(
      (r) => r.propertyId === prop.id && r.caretakerId === activeCaretaker && r.attributionType !== 'noise'
    );
    const avgRating =
      propReviews.length > 0
        ? propReviews.reduce((sum, r) => sum + r.normalizedRating, 0) / propReviews.length
        : 0;
    const sharedIssues = propReviews.filter((r) => r.isCrossProperty);
    return { property: prop, reviewCount: propReviews.length, avgRating, sharedIssues: sharedIssues.length };
  });

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col h-full"
    >
      <TopAppBar
        title="Weekly Digest"
        showBack
        onBack={() => setActiveScreen('home')}
      />

      <div className="screen-scroll" style={{ padding: '0 var(--spacing-screen-h)' }}>
        {/* Recurring issue tracker */}
        {recurringIssues.length > 0 && (
          <div
            style={{
              background: 'linear-gradient(135deg, #FDF3E3 0%, #FCEBD0 100%)',
              border: '1px solid #E8C27A',
              borderRadius: 'var(--radius-card)',
              padding: '16px',
              margin: '16px 0 0',
            }}
          >
            <div className="flex items-center gap-2 mb-3">
              <RotateCcw size={16} style={{ color: '#B8781A' }} />
              <h4
                style={{
                  fontSize: '14px',
                  fontWeight: 600,
                  color: '#B8781A',
                  margin: 0,
                }}
              >
                Recurring Patterns ({recurringIssues.length})
              </h4>
            </div>
            {recurringIssues.slice(0, 3).map((issue) => (
              <button
                key={issue.id}
                onClick={() => openReviewDetail(issue.id)}
                className="w-full text-left cursor-pointer flex items-start gap-2"
                style={{
                  padding: '8px 0',
                  background: 'none',
                  border: 'none',
                  borderBottom: '1px solid rgba(232, 194, 122, 0.4)',
                }}
              >
                <span
                  className="shrink-0 inline-flex items-center justify-center rounded-full"
                  style={{
                    width: '22px',
                    height: '22px',
                    backgroundColor: '#B8781A',
                    color: 'white',
                    fontSize: '10px',
                    fontWeight: 700,
                    marginTop: '1px',
                  }}
                >
                  {issue.recurringStreak ?? '!'}×
                </span>
                <div>
                  <p
                    style={{
                      fontSize: '13px',
                      fontWeight: 500,
                      color: 'var(--color-text-primary)',
                      margin: '0 0 2px',
                    }}
                  >
                    {issue.actionText.length > 80
                      ? issue.actionText.slice(0, 80) + '...'
                      : issue.actionText}
                  </p>
                  <p
                    style={{
                      fontSize: '11px',
                      color: 'var(--color-text-tertiary)',
                      margin: 0,
                    }}
                  >
                    {getPropertyName(issue.propertyId)} · {issue.platform}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* cross-property insight banner */}
        {hasCrossProperty && (
          <div
            style={{
              backgroundColor: 'var(--color-brand-accent-light)',
              border: '1px solid var(--color-brand-accent)',
              borderRadius: 'var(--radius-card)',
              padding: '14px 16px',
              margin: '12px 0',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
            }}
          >
            <Layers
              size={18}
              style={{ color: '#B8781A', marginTop: '1px', flexShrink: 0 }}
            />
            <div>
              <p
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#B8781A',
                  margin: '0 0 4px',
                }}
              >
                Cross-Property Pattern Detected
              </p>
              <p
                style={{
                  fontSize: '13px',
                  color: 'var(--color-text-secondary)',
                  margin: 0,
                  lineHeight: '1.4',
                }}
              >
                Check-in delays appear at both{' '}
                {properties.map((p) => p.name).join(' and ')}. This pattern follows
                you, not the property.
              </p>
            </div>
          </div>
        )}

        {/* property comparison card (multi-property caretakers) */}
        {showPropertyComparison && (
          <div
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: 'var(--radius-card)',
              padding: '16px',
              boxShadow: 'var(--shadow-card)',
              marginBottom: '12px',
            }}
          >
            <h4
              style={{
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--color-text-tertiary)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                margin: '0 0 12px',
              }}
            >
              Property Comparison
            </h4>
            <div className="flex gap-3">
              {propertyStats.map((stat) => (
                <div
                  key={stat.property.id}
                  className="flex-1"
                  style={{
                    backgroundColor: 'var(--color-bg-primary)',
                    borderRadius: '10px',
                    padding: '12px',
                    textAlign: 'center',
                  }}
                >
                  <p
                    style={{
                      fontSize: '13px',
                      fontWeight: 600,
                      color: 'var(--color-text-primary)',
                      margin: '0 0 4px',
                    }}
                  >
                    {stat.property.name}
                  </p>
                  <p
                    style={{
                      fontSize: '24px',
                      fontWeight: 700,
                      color: stat.avgRating >= 0.8
                        ? 'var(--color-wins-green)'
                        : stat.avgRating >= 0.6
                        ? 'var(--color-brand-accent)'
                        : '#B8781A',
                      margin: '0 0 2px',
                    }}
                  >
                    {(stat.avgRating * 10).toFixed(1)}
                  </p>
                  <p
                    style={{
                      fontSize: '11px',
                      color: 'var(--color-text-tertiary)',
                      margin: 0,
                    }}
                  >
                    {stat.reviewCount} reviews
                    {stat.sharedIssues > 0 && (
                      <span style={{ color: '#B8781A' }}> · {stat.sharedIssues} shared</span>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* noise filter indicator */}
        {filteredNoise.length > 0 && activeFilter === 'all' && (
          <div
            className="flex items-center gap-2"
            style={{
              padding: '8px 12px',
              backgroundColor: 'var(--color-bg-tertiary)',
              borderRadius: 'var(--radius-pill)',
              marginBottom: '8px',
            }}
          >
            <Filter size={13} style={{ color: 'var(--color-text-tertiary)' }} />
            <span
              style={{
                fontSize: '12px',
                color: 'var(--color-text-tertiary)',
              }}
            >
              {filteredNoise.length} review{filteredNoise.length > 1 ? 's' : ''} filtered by AI (no actionable content)
            </span>
            <button
              onClick={() => setActiveFilter('noise')}
              className="cursor-pointer"
              style={{
                background: 'none',
                border: 'none',
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--color-text-secondary)',
                padding: 0,
                marginLeft: 'auto',
              }}
            >
              View →
            </button>
          </div>
        )}

        {/* filter tabs */}
        <div
          className="flex gap-2 overflow-x-auto"
          style={{
            padding: '12px 0',
            scrollbarWidth: 'none',
          }}
        >
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            const colors = filterColors[tab.id];
            const count =
              tab.id === 'all'
                ? digest.length
                : digest.filter((r) => r.attributionType === tab.id).length;

            if (count === 0 && tab.id !== 'all') return null;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className="shrink-0 cursor-pointer"
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-pill)',
                  fontSize: '13px',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? colors.active : 'var(--color-text-secondary)',
                  backgroundColor: isActive ? colors.activeBg : 'var(--color-bg-secondary)',
                  border: isActive
                    ? `1px solid ${colors.active}`
                    : '1px solid var(--color-divider)',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>

        {/* review list */}
        <SectionHeader
          title={activeFilter === 'all' ? 'All Reviews' : filterTabs.find((t) => t.id === activeFilter)?.label ?? ''}
          count={sorted.length}
        />
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-3"
            style={{ paddingBottom: '8px' }}
          >
            {sorted.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                onClick={() => openReviewDetail(review.id)}
              />
            ))}
            {sorted.length === 0 && (
              <p
                style={{
                  fontSize: '14px',
                  color: 'var(--color-text-tertiary)',
                  textAlign: 'center',
                  padding: '32px 0',
                }}
              >
                No reviews in this category this week.
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* coaching tone footer */}
        <div
          style={{
            padding: '16px',
            backgroundColor: 'var(--color-bg-secondary)',
            borderRadius: 'var(--radius-card)',
            marginBottom: '16px',
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontSize: '13px',
              color: 'var(--color-text-secondary)',
              margin: 0,
              lineHeight: '1.5',
              fontStyle: 'italic',
            }}
          >
            &ldquo;This digest is generated to help you grow — not to judge. If something feels unfair, flag it to your manager.&rdquo;
          </p>
          <p
            style={{
              fontSize: '11px',
              color: 'var(--color-text-tertiary)',
              margin: '8px 0 0',
            }}
          >
            Spacez AI Coaching · Week of June 2–8, 2026
          </p>
        </div>
      </div>
    </motion.div>
  );
}
