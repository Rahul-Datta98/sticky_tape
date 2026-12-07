import test from 'node:test';
import assert from 'node:assert/strict';
import {
  wrapIndex,
  shortestCircularDelta,
  computePinProgress,
  computeParabolicArc,
  computeOrbitSlotPosition,
  computeRollingDegrees,
  computePullResistance,
  remapClamped,
  filterNewsStories,
  validateContactForm,
} from './sliderMath';
import { NEWS_ARTICLES } from '../data/tapes';

test('wrapIndex wraps positive, negative, and zero values cleanly', () => {
  assert.equal(wrapIndex(0, 6), 0);
  assert.equal(wrapIndex(6, 6), 0);
  assert.equal(wrapIndex(-1, 6), 5);
  assert.equal(wrapIndex(-7, 6), 5);
  assert.equal(wrapIndex(14, 6), 2);
});

test('shortestCircularDelta picks shortest direction around 6-item tape wheel', () => {
  assert.equal(shortestCircularDelta(0, 1, 6), 1);
  assert.equal(shortestCircularDelta(0, 5, 6), -1);
  assert.equal(shortestCircularDelta(5, 0, 6), 1);
  assert.equal(shortestCircularDelta(2, 4, 6), 2);
  assert.equal(shortestCircularDelta(1, 5, 6), -2);
});

test('computePinProgress clamps between 0 and 1 across scroll range', () => {
  assert.equal(computePinProgress(200, 3600, 900), 0);
  assert.equal(computePinProgress(0, 3600, 900), 0);
  assert.equal(computePinProgress(-1350, 3600, 900), 0.5);
  assert.equal(computePinProgress(-2700, 3600, 900), 1);
  assert.equal(computePinProgress(-4000, 3600, 900), 1);
});

test('computeParabolicArc mirrors edge tilt and peaks vertical drop at center', () => {
  const left = computeParabolicArc(0, 5, 24, 7);
  const mid = computeParabolicArc(2, 5, 24, 7);
  const right = computeParabolicArc(4, 5, 24, 7);

  assert.equal(left.dy, 0);
  assert.equal(mid.dy, 24);
  assert.equal(right.dy, 0);
  assert.equal(left.rotateDeg, 7);
  assert.equal(mid.rotateDeg, 0);
  assert.equal(right.rotateDeg, -7);
});

test('computeOrbitSlotPosition places active slot at leftmost ring apex and symmetrically spaces neighbors', () => {
  const active = computeOrbitSlotPosition(0, 260, 28);
  const next = computeOrbitSlotPosition(1, 260, 28);
  const prev = computeOrbitSlotPosition(-1, 260, 28);

  assert.ok(Math.abs(active.x + 260) < 0.001);
  assert.ok(Math.abs(active.y) < 0.001);
  assert.ok(Math.abs(next.x - prev.x) < 0.001);
  assert.ok(Math.abs(next.y + prev.y) < 0.001);
});

test('computeRollingDegrees matches arc length divided by radius', () => {
  const circumference = 2 * Math.PI * 100;
  assert.ok(Math.abs(computeRollingDegrees(circumference, 100) - 360) < 0.001);
  assert.equal(computeRollingDegrees(100, 0), 0);
});

test('computePullResistance increases monotonically and asymptotically caps below maxPull', () => {
  assert.equal(computePullResistance(-10, 100), 0);
  assert.equal(computePullResistance(0, 100), 0);
  const p40 = computePullResistance(40, 100);
  const p120 = computePullResistance(120, 100);
  assert.ok(p40 > 0 && p40 < p120 && p120 < 100);
});

test('remapClamped maps values into [0, 1]', () => {
  assert.equal(remapClamped(0.2, 0.2, 0.8), 0);
  assert.ok(Math.abs(remapClamped(0.5, 0.2, 0.8) - 0.5) < 0.0001);
  assert.equal(remapClamped(1.2, 0.2, 0.8), 1);
});

test('filterNewsStories filters ALL, EVENT, and NEWS accurately', () => {
  assert.equal(filterNewsStories(NEWS_ARTICLES, 'ALL').length, 2);
  assert.equal(filterNewsStories(NEWS_ARTICLES, 'EVENT').length, 1);
  assert.equal(filterNewsStories(NEWS_ARTICLES, 'NEWS').length, 1);
  assert.equal(filterNewsStories(NEWS_ARTICLES, 'EVENT')[0].category, 'EVENT');
});

test('validateContactForm rejects empty/invalid inputs and accepts complete inquiry', () => {
  const empty = validateContactForm({ name: '', email: 'bad', subject: 'Hi', message: 'short' });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const ok = validateContactForm({
    name: 'Aisha',
    email: 'aisha@example.com',
    subject: 'Wholesale',
    message: 'We would love to stock SweetTape rolls in our Kuala Lumpur shop.',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});
