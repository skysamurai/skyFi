import { ShipLot } from './Types';

/**
 * Static transfer object for ShipMarket scene session state.
 * Stores generated lots and hop count between controller interactions.
 * Clear after leaving the market scene to avoid stale data.
 */
export class MarketSessionData {
  static lots: ShipLot[] = [];
  static hopCount: number = 0;
  static currentPlanetId: string = 'earth';

  static clear(): void {
    MarketSessionData.lots = [];
    MarketSessionData.hopCount = 0;
    MarketSessionData.currentPlanetId = 'earth';
  }
}
