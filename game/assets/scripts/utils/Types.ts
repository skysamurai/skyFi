// Core type definitions for SkyFi
// Filled during development as data shapes are confirmed

export interface PlayerData {
  balance: number;
  name: string;
  gender: GenderType;
  ship: ShipState | null;
  currentPlanet: string;
  modules: ModuleState[];
  cargo: CargoItem[];
  stations: StationState[];
  reputation: Record<string, number>;
  licenseLevel: LicenseLevel;
  stats: PlayerStats;
}

export interface ShipState {
  id: string;
  name: string;
  fuelLevel: number;
  tankVolume: number;
  speed: number;
  fuelConsumption: number;
  tractionSlots: number;
  usedSlots: number;
  autopilot: 'none' | 'basic' | 'pro';
  hullIntegrity: number;
}

export interface ModuleState {
  id: string;
  type: ModuleType;
  slots: number;
}

export interface CargoItem {
  resourceId: string;
  quantity: number;
  insured: boolean;
}

export interface StationState {
  id: string;
  planetId: string;
  level: number;
  ownerId: string;
}

export interface PlayerStats {
  contractsCompleted: number;
  totalTradeVolume: number;
  totalDistance: number;
  pirateEncounters: number;
}

export interface PlanetConfig {
  id: string;
  name: string;
  x: number;
  y: number;
  resource: string;
  requiredModules: ModuleType[];
  fuelPrice: number;
  tradeMultiplier: number;
}

// Ship class grouping
export type ShipClass = 'scavenger' | 'courier' | 'trader' | 'veteran' | 'flagship';

// Ship condition on the market lot
export type ShipCondition = 'new' | 'used' | 'incomplete';

// Per-system damage (all values 0.0–1.0, where 1.0 = fully functional)
export interface ShipDamage {
  engine: number;
  fuelSystem: number;
  cargoHold: number;
  asteroidShield: boolean;
  weapons: boolean;
  autopilotUnit: boolean;
  armor: number;
}

// A market lot = ship config + condition + current damage + price
export interface ShipLot {
  config: ShipConfig;
  condition: ShipCondition;
  damage: ShipDamage;
  price: number;
}

export interface ShipConfig {
  id: string;
  name: string;
  shipClass: ShipClass;
  basePrice: number;
  speed: number;
  tankVolume: number;
  fuelConsumption: number;
  tractionSlots: number;
  autopilot: boolean;
  armor: number;
  cargoSlots: number;
  hasAsteroidShield: boolean;
  hasWeapons: boolean;
}

// Market hop costs: index 0 = first hop (free), 1 = second, 2+ = 10_000
export const MARKET_HOP_COSTS = [0, 5_000, 10_000] as const;

export const SHIP_PRICE_MIN = 500_000;
export const SHIP_PRICE_MAX = 10_000_000;

export type ModuleType =
  | 'fuel_tank'
  | 'fuel_boost'
  | 'cargo_shield'
  | 'heat_protection'
  | 'boosters'
  | 'medical_bay'
  | 'hazard_detector'
  | 'autopilot'
  | 'docking'
  | 'resource_scanner'
  | 'shield_generator';

export type LicenseLevel = 'basic' | 'advanced' | 'special';

export type GenderType = 'male' | 'female';

export interface ValidationResult {
  valid: boolean;
  reason?: 'empty' | 'too_short' | 'too_long' | 'invalid_chars';
}

export interface OnboardingState {
  balance: number;
}

export interface OnboardingScreenConfig {
  bgPath: string;
  text: string;
}

export const MAX_TRACTION_SLOTS = 10;
export const SPEED_PENALTY_PER_SLOT = 0.05;      // -5% per slot
export const FUEL_PENALTY_PER_SLOT = 0.08;        // +8% per slot
export const MIN_TRAVEL_TIME_SECONDS = 30;
export const DISTANCE_MULTIPLIER = 1000;
export const BALANCE_MIN = 800_000;
export const BALANCE_MAX = 2_000_000;
