import type { NewsArticle } from '../data/tapes';

/**
 * Wraps any integer index cleanly into [0, length - 1].
 */
export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

/**
 * Computes the shortest signed step delta from currentIndex to targetIndex on a circular wheel.
 */
export function shortestCircularDelta(
  currentIndex: number,
  targetIndex: number,
  length: number
): number {
  if (length <= 1) return 0;
  const cur = wrapIndex(currentIndex, length);
  const tgt = wrapIndex(targetIndex, length);
  let delta = tgt - cur;
  if (delta > length / 2) delta -= length;
  if (delta < -length / 2) delta += length;
  return delta;
}

/**
 * Computes normalized [0, 1] scroll progress inside a pinned tall section.
 */
export function computePinProgress(
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number
): number {
  const scrollableDistance = sectionHeight - viewportHeight;
  if (scrollableDistance <= 0) return 0;
  const raw = -sectionTop / scrollableDistance;
  return Math.max(0, Math.min(1, raw));
}

/**
 * Clamps a numeric value between min and max.
 */
export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

/**
 * Maps a value from [inMin, inMax] linearly into [0, 1] with clamping.
 */
export function remapClamped(value: number, inMin: number, inMax: number): number {
  if (inMax === inMin) return 0;
  return clamp01((value - inMin) / (inMax - inMin));
}

/**
 * Exact SweetTape parabolic arch letter offset (`warped-text`):
 * u = 2*i/(n-1) - 1, drop = arcDrop * (1 - u^2), tilt = -arcTilt * u.
 */
export function computeParabolicArc(
  index: number,
  totalLetters: number,
  arcDrop: number,
  arcTiltDeg: number
): { u: number; dy: number; rotateDeg: number } {
  if (totalLetters <= 1) {
    return { u: 0, dy: arcDrop, rotateDeg: 0 };
  }
  const u = (2 * index) / (totalLetters - 1) - 1;
  const dy = arcDrop * (1 - u * u);
  const rotateDeg = -arcTiltDeg * u || 0;
  return { u, dy, rotateDeg };
}

/**
 * Computes circular orbit (x, y) coordinates on the right-edge "ROLL IT!" dashed ring.
 * Slot 0 sits at the leftmost apex of the circle (180 degrees / -R on X, 0 on Y).
 */
export function computeOrbitSlotPosition(
  slotOffset: number,
  radius: number,
  stepDeg = 28
): { x: number; y: number; angleDeg: number } {
  const angleDeg = 180 + slotOffset * stepDeg;
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: Math.cos(rad) * radius,
    y: Math.sin(rad) * radius,
    angleDeg,
  };
}

/**
 * Computes physical rolling rotation in degrees for a circular tape roll traveling along a floor.
 * rotation = (travelPx / radiusPx) * (180 / PI)
 */
export function computeRollingDegrees(travelPx: number, radiusPx: number): number {
  if (radiusPx <= 0) return 0;
  return (travelPx / radiusPx) * (180 / Math.PI);
}

/**
 * Computes elastic rubbery pull distance for the hanging "PULL ME" tape tab.
 */
export function computePullResistance(rawDragPx: number, maxPullPx = 110): number {
  if (rawDragPx <= 0) return 0;
  return maxPullPx * (1 - Math.exp(-rawDragPx / (maxPullPx * 0.85)));
}

/**
 * Filters news articles by category tab.
 */
export function filterNewsStories(
  articles: NewsArticle[],
  category: 'ALL' | 'EVENT' | 'NEWS'
): NewsArticle[] {
  if (category === 'ALL') return articles;
  return articles.filter((item) => item.category === category);
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

/**
 * Validates the SweetTape contact inquiry form.
 */
export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (trimmedMessage.length < 10) {
    errors.message = 'Tell us a bit more — at least 10 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
