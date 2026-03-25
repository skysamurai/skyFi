import {
  BALANCE_MAX,
  BALANCE_MIN,
  DISTANCE_MULTIPLIER,
  FUEL_PENALTY_PER_SLOT,
  MIN_TRAVEL_TIME_SECONDS,
  SPEED_PENALTY_PER_SLOT,
} from './Types';

/**
 * Euclidean distance between two planets × DISTANCE_MULTIPLIER
 */
export function calculateDistance(
  x1: number, y1: number,
  x2: number, y2: number
): number {
  return Math.round(Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2)) * DISTANCE_MULTIPLIER;
}

/**
 * Effective speed after applying traction slot penalty
 */
export function effectiveSpeed(baseSpeed: number, usedSlots: number): number {
  const penalty = usedSlots * SPEED_PENALTY_PER_SLOT;
  return baseSpeed * (1 - penalty);
}

/**
 * Effective fuel consumption after applying traction slot penalty
 */
export function effectiveFuelConsumption(baseFuelConsumption: number, usedSlots: number): number {
  const penalty = usedSlots * FUEL_PENALTY_PER_SLOT;
  return baseFuelConsumption * (1 + penalty);
}

/**
 * Travel time in seconds (minimum MIN_TRAVEL_TIME_SECONDS)
 */
export function calculateTravelTime(distance: number, speed: number): number {
  if (speed <= 0) throw new Error('Speed must be greater than 0');
  return Math.max(MIN_TRAVEL_TIME_SECONDS, distance / speed);
}

/**
 * Fuel required for a given distance
 */
export function calculateFuelRequired(distance: number, fuelConsumption: number): number {
  return (distance / DISTANCE_MULTIPLIER) * fuelConsumption;
}

/**
 * Random starting balance in [BALANCE_MIN, BALANCE_MAX] (inclusive)
 */
export function generateStartingBalance(): number {
  const raw = Math.floor(Math.random() * (BALANCE_MAX - BALANCE_MIN + 1)) + BALANCE_MIN;
  return Math.round(raw / 1000) * 1000;
}
