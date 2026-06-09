export type AttributionType = 'wins' | 'fix' | 'context' | 'noise';
export type Platform = 'Airbnb' | 'Booking.com' | 'Google';
export type ActionOwner = 'you handle' | 'flag to ops' | 'none';
export type ScreenId = 'home' | 'digest' | 'wins' | 'properties';
export type AIConfidence = 'high' | 'medium' | 'needs-review';

export interface Review {
  id: string;
  propertyId: string;
  caretakerId: string;
  platform: Platform;
  rawRating: number;
  ratingScale: number; // 5 for Airbnb/Google, 10 for Booking.com
  normalizedRating: number; // 0–1 scale
  guestName: string;
  stayDate: string;
  nightCount: number;
  guestCount: number;
  reviewText: string;
  attributionType: AttributionType;
  attributionReason: string;
  actionText: string;
  actionOwner: ActionOwner;
  isRecurring: boolean;
  isCrossProperty: boolean;
  weekOf: string;
  hostResponded: boolean;
  recurringStreak?: number; // e.g., 3 = "3rd time"
  aiConfidence: AIConfidence;
  isFiltered?: boolean; // true for noise reviews
  filterReason?: string; // why it was filtered
}

export interface Caretaker {
  id: string;
  name: string;
  firstName: string;
  propertyIds: string[];
  hospitalityScore: number;
  previousScore?: number; // for week-over-week trend
  totalReviewsThisWeek: number;
  winsCount: number;
  fixCount: number;
  contextCount: number;
  noiseCount: number;
  avatarInitials: string;
  aiSummary: string;
}

export interface Property {
  id: string;
  name: string;
  location: string;
  caretakerId: string;
}
