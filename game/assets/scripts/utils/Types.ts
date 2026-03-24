// Core type definitions for SkyFi
// Filled during development as data shapes are confirmed

export interface PlayerData {
  balance: number;
  ship: ShipState;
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

export interface ShipConfig {
  id: string;
  name: string;
  price: number;
  tankVolume: number;
  speed: number;
  fuelConsumption: number;
  tractionSlots: number;
  autopilot: 'none' | 'basic' | 'pro';
}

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

export const MAX_TRACTION_SLOTS = 10;
export const SPEED_PENALTY_PER_SLOT = 0.05;      // -5% per slot
export const FUEL_PENALTY_PER_SLOT = 0.08;        // +8% per slot
export const MIN_TRAVEL_TIME_SECONDS = 30;
export const DISTANCE_MULTIPLIER = 1000;
