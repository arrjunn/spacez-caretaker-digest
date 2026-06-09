'use client';

import { motion } from 'framer-motion';
import { Bell, ChevronRight, TrendingUp, TrendingDown, AlertTriangle, Shield, Eye, RotateCcw, Filter, ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import { getCaretaker, getGreeting, getDigestForCaretaker, attributionConfig, getScoreTrend, getRecurringIssues, getFilteredReviews } from '@/lib/utils';
import { HospitalityRing } from '@/components/shared/hospitality-ring';
import { CaretakerSwitcher } from '@/components/shared/caretaker-switcher';
import { SectionHeader } from '@/components/shared/section-header';
import { ActionItemRow } from '@/components/shared/action-item-row';
import { SpacezLogo } from '@/components/shared/spacez-logo';

export function HomeScreen() {
  const activeCaretaker = useAppStore((s) => s.activeCaretaker);
  const setActiveScreen = useAppStore((s) => s.setActiveScreen);
  const toggleNotifications = useAppStore((s) => s.toggleNotifications);
  const caretaker = getCaretaker(activeCaretaker);
  const digest = getDigestForCaretaker(activeCaretaker, 'June 2–8, 2026');
  const fixItems = digest.filter((r) => r.attributionType === 'fix');
  const contextItems = digest.filter((r) => r.attributionType === 'context');
  const urgentItems = [...fixItems, ...contextItems.filter((r) => r.isRecurring)];
  const recurringIssues = getRecurringIssues(activeCaretaker);
  const filteredNoise = getFilteredReviews(activeCaretaker);

  if (!caretaker) return null;

  const greeting = getGreeting();
  const trend = getScoreTrend(caretaker);

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col h-full"
    >
      {/* top bar */}
      <div
        className="flex items-center justify-between shrink-0"
        style={{
          height: '60px',
          backgroundColor: 'var(--color-brand-dark)',
          padding: '0 var(--spacing-screen-h)',
        }}
      >
        <SpacezLogo />
        <button
          onClick={toggleNotifications}
          className="flex items-center justify-center cursor-pointer relative"
          style={{
            background: 'none',
            border: 'none',
            padding: '8px',
            borderRadius: '50%',
            transition: 'background-color 0.15s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
        >
          <Bell size={22} style={{ color: 'rgba(255,255,255,0.7)' }} />
          <span
            style={{
              position: 'absolute',
              top: '7px',
              right: '7px',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-brand-accent)',
              border: '2px solid var(--color-brand-dark)',
            }}
          />
        </button>
      </div>

      {/* scrollable content */}
      <div className="screen-scroll" style={{ padding: '0 var(--spacing-screen-h)' }}>
        {/* caretaker switcher */}
        <div className="flex justify-end" style={{ padding: '12px 0 4px' }}>
          <CaretakerSwitcher />
        </div>

        {/* greeting block */}
        <div
          style={{
            backgroundColor: 'var(--color-bg-secondary)',
            borderRadius: 'var(--radius-card)',
            padding: '20px',
            boxShadow: 'var(--shadow-card)',
            marginBottom: '24px',
          }}
        >
          <h1
            style={{
              fontSize: '28px',
              fontWeight: 600,
              color: 'var(--color-text-primary)',
              margin: '0 0 4px',
            }}
          >
            {greeting}, {caretaker.firstName}
          </h1>
          <p
            style={{
              fontSize: '15px',
              fontWeight: 400,
              color: 'var(--color-text-secondary)',
              margin: '0 0 4px',
            }}
          >
            Your digest for June 2–8 is ready.
          </p>
          <p
            style={{
              fontSize: '12px',
              fontWeight: 400,
              color: 'var(--color-text-tertiary)',
              margin: 0,
            }}
          >
            June 2 – 8, 2026 · {caretaker.totalReviewsThisWeek} reviews analyzed
          </p>
        </div>

        {/* hospitality ring with trend */}
        <div className="flex flex-col items-center" style={{ marginBottom: '16px' }}>
          <HospitalityRing score={caretaker.hospitalityScore} size={140} />
          {/* week-over-week trend */}
          <div
            className="flex items-center justify-center gap-1.5"
            style={{ marginTop: '10px' }}
          >
            {trend.direction === 'up' && (
              <>
                <ArrowUpRight size={16} style={{ color: 'var(--color-wins-green)' }} />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-wins-green)' }}>
                  +{trend.delta.toFixed(1)} from last week
                </span>
              </>
            )}
            {trend.direction === 'down' && (
              <>
                <ArrowDownRight size={16} style={{ color: '#B8781A' }} />
                <span style={{ fontSize: '13px', fontWeight: 600, color: '#B8781A' }}>
                  {trend.delta.toFixed(1)} from last week
                </span>
              </>
            )}
            {trend.direction === 'stable' && (
              <>
                <Minus size={16} style={{ color: 'var(--color-text-tertiary)' }} />
                <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--color-text-tertiary)' }}>
                  Stable from last week
                </span>
              </>
            )}
          </div>
          <p
            style={{
              fontSize: '14px',
              fontWeight: 400,
              color: 'var(--color-text-secondary)',
              margin: '8px 0 0',
              textAlign: 'center',
              maxWidth: '300px',
              lineHeight: '1.5',
            }}
          >
            {caretaker.aiSummary}
          </p>
        </div>

        {/* score breakdown */}
        <div
          className="flex justify-center gap-4"
          style={{ marginBottom: '20px', padding: '12px 0' }}
        >
          <ScoreChip
            label="Wins"
            count={caretaker.winsCount}
            color={attributionConfig.wins.color}
            bgColor={attributionConfig.wins.bgColor}
            icon={<TrendingUp size={16} />}
            onClick={() => setActiveScreen('wins')}
          />
          <ScoreChip
            label="To Fix"
            count={caretaker.fixCount}
            color={attributionConfig.fix.color}
            bgColor={attributionConfig.fix.bgColor}
            icon={<AlertTriangle size={16} />}
            onClick={() => setActiveScreen('digest')}
          />
          <ScoreChip
            label="Context"
            count={caretaker.contextCount}
            color={attributionConfig.context.color}
            bgColor={attributionConfig.context.bgColor}
            icon={<Shield size={16} />}
            onClick={() => setActiveScreen('digest')}
          />
        </div>

        {/* recurring issues summary */}
        {recurringIssues.length > 0 && (
          <button
            onClick={() => setActiveScreen('digest')}
            className="w-full text-left cursor-pointer"
            style={{
              background: 'linear-gradient(135deg, #FDF3E3 0%, #FCEBD0 100%)',
              border: '1px solid #E8C27A',
              borderRadius: 'var(--radius-card)',
              padding: '14px 16px',
              marginBottom: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <RotateCcw size={18} style={{ color: '#B8781A', flexShrink: 0 }} />
            <div className="flex-1">
              <p
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#B8781A',
                  margin: 0,
                }}
              >
                {recurringIssues.length} Recurring Pattern{recurringIssues.length > 1 ? 's' : ''} Detected
              </p>
              <p
                style={{
                  fontSize: '12px',
                  color: 'var(--color-text-secondary)',
                  margin: '2px 0 0',
                }}
              >
                Issues that have appeared multiple weeks — tap to view
              </p>
            </div>
            <ChevronRight size={16} style={{ color: '#B8781A', flexShrink: 0 }} />
          </button>
        )}

        {/* AI filtering notice */}
        {filteredNoise.length > 0 && (
          <div
            className="flex items-center gap-2"
            style={{
              padding: '10px 12px',
              backgroundColor: 'var(--color-bg-tertiary)',
              borderRadius: 'var(--radius-pill)',
              marginBottom: '16px',
            }}
          >
            <Filter size={13} style={{ color: 'var(--color-text-tertiary)' }} />
            <span
              style={{
                fontSize: '12px',
                color: 'var(--color-text-tertiary)',
                flex: 1,
              }}
            >
              {filteredNoise.length} review{filteredNoise.length > 1 ? 's' : ''} filtered — no coaching signal
            </span>
          </div>
        )}

        {/* action items */}
        {urgentItems.length > 0 && (
          <div style={{ marginBottom: '16px' }}>
            <SectionHeader title="Priority Actions" count={urgentItems.length} />
            {urgentItems.slice(0, 3).map((review) => (
              <ActionItemRow
                key={review.id}
                text={review.actionText}
                owner={review.actionOwner}
                type={review.attributionType}
              />
            ))}
          </div>
        )}

        {/* CTA */}
        <button
          onClick={() => setActiveScreen('digest')}
          className="w-full flex items-center justify-center gap-2 cursor-pointer"
          style={{
            backgroundColor: 'var(--color-brand-dark)',
            color: 'var(--color-brand-accent)',
            fontSize: '15px',
            fontWeight: 600,
            padding: '14px 24px',
            borderRadius: 'var(--radius-button)',
            border: 'none',
            marginBottom: '12px',
            transition: 'all 0.2s ease',
          }}
        >
          <Eye size={18} />
          View Full Digest
          <ChevronRight size={18} />
        </button>

        {/* quick links */}
        <div className="flex gap-2" style={{ marginBottom: '16px' }}>
          <button
            onClick={() => setActiveScreen('wins')}
            className="flex-1 flex items-center justify-center gap-1.5 cursor-pointer"
            style={{
              padding: '10px',
              borderRadius: 'var(--radius-button)',
              backgroundColor: 'var(--color-wins-green-light)',
              border: '1px solid var(--color-wins-green-border)',
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--color-wins-green)',
              transition: 'all 0.15s ease',
            }}
          >
            <TrendingUp size={14} />
            See Wins
          </button>
          <button
            onClick={() => setActiveScreen('properties')}
            className="flex-1 flex items-center justify-center gap-1.5 cursor-pointer"
            style={{
              padding: '10px',
              borderRadius: 'var(--radius-button)',
              backgroundColor: 'var(--color-bg-secondary)',
              border: '1px solid var(--color-divider)',
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--color-text-secondary)',
              transition: 'all 0.15s ease',
            }}
          >
            <Eye size={14} />
            View Villas
          </button>
        </div>

        {/* reviews source */}
        <p
          style={{
            fontSize: '12px',
            color: 'var(--color-text-tertiary)',
            textAlign: 'center',
            margin: '0 0 8px',
          }}
        >
          Based on {caretaker.totalReviewsThisWeek} reviews from Airbnb, Booking.com & Google
        </p>
      </div>
    </motion.div>
  );
}

function ScoreChip({
  label,
  count,
  color,
  bgColor,
  icon,
  onClick,
}: {
  label: string;
  count: number;
  color: string;
  bgColor: string;
  icon: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1.5 cursor-pointer"
      style={{
        background: 'none',
        border: 'none',
        padding: '8px 12px',
        borderRadius: 'var(--radius-card)',
        transition: 'background-color 0.15s ease',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = bgColor)}
      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
    >
      <div
        className="flex items-center justify-center"
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '50%',
          backgroundColor: bgColor,
          color: color,
        }}
      >
        {icon}
      </div>
      <span
        style={{
          fontSize: '20px',
          fontWeight: 700,
          color: color,
        }}
      >
        {count}
      </span>
      <span
        style={{
          fontSize: '11px',
          fontWeight: 500,
          color: 'var(--color-text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        }}
      >
        {label}
      </span>
    </button>
  );
}
