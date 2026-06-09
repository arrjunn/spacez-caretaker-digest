import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Review, Caretaker, AttributionType } from '@/types';
import { reviews } from '@/data/reviews';
import { caretakers } from '@/data/caretakers';
import { properties } from '@/data/properties';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getDigestForCaretaker(caretakerId: string, weekOf: string): Review[] {
  return reviews.filter(
    (r) => r.caretakerId === caretakerId && r.weekOf === weekOf
  );
}

/** Returns actionable reviews only (excludes noise) */
export function getActionableReviews(caretakerId: string): Review[] {
  return reviews.filter(
    (r) => r.caretakerId === caretakerId && r.attributionType !== 'noise'
  );
}

/** Returns filtered/noise reviews */
export function getFilteredReviews(caretakerId: string): Review[] {
  return reviews.filter(
    (r) => r.caretakerId === caretakerId && r.attributionType === 'noise'
  );
}

/** Returns recurring issues */
export function getRecurringIssues(caretakerId: string): Review[] {
  return reviews.filter(
    (r) => r.caretakerId === caretakerId && r.isRecurring
  );
}

export function getReviewsByType(caretakerId: string, type: AttributionType): Review[] {
  return reviews.filter(
    (r) => r.caretakerId === caretakerId && r.attributionType === type
  );
}

export function getCaretaker(id: string): Caretaker | undefined {
  return caretakers.find((c) => c.id === id);
}

export function getPropertyName(propertyId: string): string {
  return properties.find((p) => p.id === propertyId)?.name ?? 'Unknown Property';
}

export function getPropertyLocation(propertyId: string): string {
  return properties.find((p) => p.id === propertyId)?.location ?? '';
}

export function getPropertiesForCaretaker(caretakerId: string) {
  return properties.filter((p) => p.caretakerId === caretakerId);
}

export function formatRating(review: Review): string {
  if (review.platform === 'Booking.com') {
    return `${review.rawRating}/10`;
  }
  return `${review.rawRating}/5`;
}

/** Shows the normalized equivalent on the other scale */
export function formatNormalizedEquivalent(review: Review): string {
  if (review.platform === 'Booking.com') {
    // Booking uses /10, show /5 equivalent
    const equiv = (review.rawRating / 10) * 5;
    return `= ${equiv.toFixed(1)}/5`;
  }
  // Airbnb/Google use /5, show /10 equivalent
  const equiv = (review.rawRating / 5) * 10;
  return `= ${equiv.toFixed(0)}/10`;
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'Good morning';
  if (hour >= 12 && hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/** Platform colors */
export const platformConfig: Record<string, { color: string; bgColor: string }> = {
  'Airbnb': { color: '#E0565B', bgColor: '#FFF0F0' },
  'Booking.com': { color: '#003B95', bgColor: '#EDF2FF' },
  'Google': { color: '#34A853', bgColor: '#EEFBF2' },
};

export const attributionConfig = {
  wins: {
    label: 'YOURS TO OWN',
    color: '#3D7A5C',
    bgColor: '#E8F2EC',
    borderColor: '#A8CFBC',
    textColor: '#3D7A5C',
  },
  fix: {
    label: 'YOURS TO FIX',
    color: '#B8781A',
    bgColor: '#FDF3E3',
    borderColor: '#E8C27A',
    textColor: '#B8781A',
  },
  context: {
    label: 'NOT YOUR FAULT',
    color: '#4A6580',
    bgColor: '#EBF0F5',
    borderColor: '#A8BDD0',
    textColor: '#4A6580',
  },
  noise: {
    label: 'FILTERED',
    color: '#9B958E',
    bgColor: '#F0EDE8',
    borderColor: '#DDD8D0',
    textColor: '#9B958E',
  },
} as const;

/** AI confidence label mapping */
export const confidenceLabels = {
  'high': { label: 'High Confidence', color: '#3D7A5C' },
  'medium': { label: 'Moderate Confidence', color: '#B8781A' },
  'needs-review': { label: 'Needs Review', color: '#E0565B' },
} as const;

/** Week-over-week trend */
export function getScoreTrend(caretaker: Caretaker): { direction: 'up' | 'down' | 'stable'; delta: number } {
  if (!caretaker.previousScore) return { direction: 'stable', delta: 0 };
  const delta = caretaker.hospitalityScore - caretaker.previousScore;
  if (delta > 0.2) return { direction: 'up', delta };
  if (delta < -0.2) return { direction: 'down', delta };
  return { direction: 'stable', delta };
}
