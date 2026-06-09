'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Star, MessageSquare } from 'lucide-react';
import { useAppStore } from '@/store/app-store';
import {
  getCaretaker,
  getPropertiesForCaretaker,
  formatRating,
} from '@/lib/utils';
import { reviews } from '@/data/reviews';
import { TopAppBar } from '@/components/shared/top-app-bar';
import { SectionHeader } from '@/components/shared/section-header';
import { ReviewCard } from '@/components/shared/review-card';

export function PropertiesScreen() {
  const activeCaretaker = useAppStore((s) => s.activeCaretaker);
  const setActiveScreen = useAppStore((s) => s.setActiveScreen);
  const openReviewDetail = useAppStore((s) => s.openReviewDetail);
  const caretaker = getCaretaker(activeCaretaker);
  const properties = getPropertiesForCaretaker(activeCaretaker);
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);

  if (!caretaker) return null;

  const activeProperty = selectedProperty || properties[0]?.id;
  const propertyReviews = reviews.filter(
    (r) =>
      r.caretakerId === activeCaretaker &&
      r.propertyId === activeProperty &&
      r.weekOf === 'June 2–8, 2026'
  );

  const currentProperty = properties.find((p) => p.id === activeProperty);

  return (
    <motion.div
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col h-full"
    >
      <TopAppBar
        title="Your Properties"
        showBack
        onBack={() => setActiveScreen('home')}
      />

      <div className="screen-scroll" style={{ padding: '0 var(--spacing-screen-h)' }}>
        {/* property selector */}
        <div className="flex gap-2 overflow-x-auto" style={{ padding: '16px 0', scrollbarWidth: 'none' }}>
          {properties.map((property) => {
            const isActive = property.id === activeProperty;
            const reviewCount = reviews.filter(
              (r) =>
                r.caretakerId === activeCaretaker &&
                r.propertyId === property.id &&
                r.weekOf === 'June 2–8, 2026'
            ).length;

            return (
              <button
                key={property.id}
                onClick={() => setSelectedProperty(property.id)}
                className="shrink-0 flex items-center gap-2 cursor-pointer"
                style={{
                  padding: '10px 16px',
                  borderRadius: 'var(--radius-card)',
                  backgroundColor: isActive
                    ? 'var(--color-brand-accent-light)'
                    : 'var(--color-bg-secondary)',
                  border: isActive
                    ? '1.5px solid var(--color-brand-accent)'
                    : '1px solid var(--color-divider)',
                  transition: 'all 0.2s ease',
                }}
              >
                <MapPin
                  size={16}
                  style={{
                    color: isActive
                      ? 'var(--color-brand-accent)'
                      : 'var(--color-text-tertiary)',
                  }}
                />
                <div className="text-left">
                  <p
                    style={{
                      fontSize: '14px',
                      fontWeight: isActive ? 600 : 400,
                      color: 'var(--color-text-primary)',
                      margin: 0,
                    }}
                  >
                    {property.name}
                  </p>
                  <p
                    style={{
                      fontSize: '11px',
                      color: 'var(--color-text-tertiary)',
                      margin: 0,
                    }}
                  >
                    {property.location} · {reviewCount} reviews
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* property detail card */}
        {currentProperty && (
          <div
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              borderRadius: 'var(--radius-card)',
              padding: '20px',
              boxShadow: 'var(--shadow-card)',
              marginBottom: '16px',
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <MapPin size={16} style={{ color: 'var(--color-brand-accent)' }} />
              <h3
                style={{
                  fontSize: '18px',
                  fontWeight: 600,
                  color: 'var(--color-text-primary)',
                  margin: 0,
                }}
              >
                {currentProperty.name}
              </h3>
            </div>
            <p
              style={{
                fontSize: '13px',
                color: 'var(--color-text-secondary)',
                margin: '0 0 12px',
                paddingLeft: '24px',
              }}
            >
              {currentProperty.location}
            </p>

            {/* quick stats */}
            <div className="flex gap-4" style={{ paddingLeft: '24px' }}>
              <div className="flex items-center gap-1.5">
                <MessageSquare size={14} style={{ color: 'var(--color-text-tertiary)' }} />
                <span
                  style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}
                >
                  {propertyReviews.length} reviews
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <Star size={14} style={{ color: 'var(--color-brand-accent)' }} />
                <span
                  style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}
                >
                  {propertyReviews.length > 0
                    ? (
                        propertyReviews.reduce(
                          (sum, r) => sum + r.normalizedRating,
                          0
                        ) / propertyReviews.length * 10
                      ).toFixed(1)
                    : '–'}{' '}
                  avg
                </span>
              </div>
            </div>
          </div>
        )}

        {/* reviews for this property */}
        <SectionHeader title="Reviews" count={propertyReviews.length} />
        <div className="flex flex-col gap-3" style={{ paddingBottom: '16px' }}>
          {propertyReviews.map((review) => (
            <ReviewCard
              key={review.id}
              review={review}
              onClick={() => openReviewDetail(review.id)}
            />
          ))}
          {propertyReviews.length === 0 && (
            <p
              style={{
                fontSize: '14px',
                color: 'var(--color-text-tertiary)',
                textAlign: 'center',
                padding: '32px 0',
              }}
            >
              No reviews for this property this week.
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
