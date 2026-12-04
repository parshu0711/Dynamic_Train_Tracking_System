import { WEATHER_CONDITIONS } from '../data/railwayData';

const CACHE_KEY = 'train_junction_prefetch_v1';

/**
 * Prefetch and cache 6-7 day segment speeds + anchor point in localStorage
 * so offline fallback works immediately when signal drops.
 */
export function saveTrainPrefetchCache(train) {
  try {
    const existing = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
    existing[train.number] = {
      number: train.number,
      name: train.name,
      anchorStationCode: train.currentStationCode,
      anchorStationName: train.currentStationName,
      anchorDistanceKm: train.distanceCoveredKm,
      anchorDelayMins: train.delayMins,
      anchorSavedAt: Date.now(),
      avg7DaySpeedKmph: train.avg7DaySpeedKmph,
      segmentSpeeds7d: train.segmentSpeeds7d,
      leadingTrain: train.leadingTrain,
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(existing));
    return existing[train.number];
  } catch {
    return null;
  }
}

export function loadTrainPrefetchCache(trainNumber) {
  try {
    const existing = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}');
    return existing[trainNumber] || null;
  } catch {
    return null;
  }
}

/**
 * Lightweight ML Delay & Station-Crossing Estimator (Slide 17):
 * Combines anchor delay, leading-train delay propagation, 6-7d speed,
 * and condition tags (fog, rain, signal hold) for entry -> exit stations.
 */
export function computeMLEstimate({
  train,
  entryCode,
  exitCode,
  conditionId = 'clear',
  offlineSecondsElapsed = 0,
}) {
  const condition =
    WEATHER_CONDITIONS.find((c) => c.id === conditionId) || WEATHER_CONDITIONS[0];

  const route = train.route || [];
  const entryStop = route.find((s) => s.code === entryCode) || route[0];
  const exitStop = route.find((s) => s.code === exitCode) || route[route.length - 1];

  const segmentDistKm = Math.max(
    15,
    Math.abs((exitStop?.dist ?? train.totalDistanceKm) - (entryStop?.dist ?? 0))
  );

  // Leading-train delay impact: ~45% of front train's delay propagates on shared track
  const leadingDelayImpact = Math.round((train.leadingTrain?.delayMins || 0) * 0.45);
  const mlPredictedDelay = Math.round(
    train.delayMins + leadingDelayImpact + condition.extraMins
  );

  // Effective speed adjusted by condition factor & 6-7 day history
  const baseSpeed = train.avg7DaySpeedKmph || train.speedKmph;
  const effectiveSpeedKmph = Math.max(
    55,
    Math.round(baseSpeed / condition.delayFactor)
  );

  // Offline smooth propagation: Distance = Speed * Time Passed
  // (Accelerated slightly in UI demo so user can watch smooth movement)
  const propagatedKm = (effectiveSpeedKmph / 3600) * offlineSecondsElapsed * 12;
  const estimatedDistanceKm = Math.min(
    train.totalDistanceKm,
    Math.round((train.distanceCoveredKm + propagatedKm) * 10) / 10
  );

  const remainingToExitKm = Math.max(
    0,
    Math.round((exitStop?.dist ?? train.totalDistanceKm) - estimatedDistanceKm)
  );

  const remainingMinutes = Math.max(
    0,
    Math.round((remainingToExitKm / effectiveSpeedKmph) * 60 + mlPredictedDelay)
  );

  const crossingConfidencePct =
    conditionId === 'clear' ? 94 : conditionId === 'rain' ? 87 : 81;

  return {
    entryStop,
    exitStop,
    segmentDistKm,
    leadingDelayImpact,
    mlPredictedDelay,
    effectiveSpeedKmph,
    estimatedDistanceKm,
    remainingToExitKm,
    remainingMinutes,
    crossingConfidencePct,
    conditionLabel: condition.label,
  };
}

/**
 * Determine active method in the 4-Method Unified Tracking Engine (Slide 12)
 */
export function resolveTrackingMethod(networkMode) {
  switch (networkMode) {
    case 'strong':
      return {
        step: 1,
        badge: 'METHOD 1 • LIVE API + PREFETCH',
        description:
          'Online feed active. Prefetching 6–7d segment speeds, anchor point & leading-train delay.',
        tone: 'ontime',
      };
    case 'weak':
      return {
        step: 2,
        badge: 'METHOD 2 • PEER PINGS + GPS',
        description:
          'Spotty 4G/5G detected. Merging multi-carrier passenger pings & onboard GPS.',
        tone: 'delay',
      };
    case 'offline':
      return {
        step: 3,
        badge: 'METHOD 3 & 4 • SPEED + ML + SMS RESCUE',
        description:
          'No internet! Running Anchor + Smooth Speed + ML ETA & 1-tap SMS fallback.',
        tone: 'dark',
      };
    default:
      return {
        step: 1,
        badge: 'METHOD 1 • LIVE API + PREFETCH',
        description: 'Online feed active.',
        tone: 'ontime',
      };
  }
}

export function buildSmsPayload(train, stationCode) {
  const code = stationCode || train.currentStationCode;
  return `TRACK ${train.number} ${code}`;
}
