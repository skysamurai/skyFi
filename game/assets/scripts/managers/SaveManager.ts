import { PlayerData } from '../utils/Types';

export default class SaveManager {
  private static _instance: SaveManager | null = null;
  private readonly STORAGE_KEY = 'skyfi_player';
  private readonly storage: Storage;

  private constructor(storage: Storage = localStorage) {
    this.storage = storage;
  }

  static getInstance(): SaveManager {
    if (!SaveManager._instance) {
      SaveManager._instance = new SaveManager();
    }
    return SaveManager._instance;
  }

  hasPlayerData(): boolean {
    try {
      const raw = this.storage.getItem(this.STORAGE_KEY);
      if (raw === null) return false;
      const result = JSON.parse(raw);
      return !!(result.name && result.gender);
    } catch {
      return false;
    }
  }

  hasPartialPlayerData(): boolean {
    try {
      const raw = this.storage.getItem(this.STORAGE_KEY);
      if (raw === null) return false;
      const result = JSON.parse(raw);
      const hasName = !!result.name;
      const hasGender = !!result.gender;
      // Partial: key exists, parses, but name OR gender is missing/falsy
      return !(hasName && hasGender) && (hasName || hasGender);
    } catch {
      return false;
    }
  }

  savePlayerData(data: PlayerData): void {
    try {
      this.storage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('SaveManager: failed to save player data', e);
    }
  }

  loadPlayerData(): PlayerData | null {
    try {
      const raw = this.storage.getItem(this.STORAGE_KEY);
      if (raw === null) return null;
      return JSON.parse(raw) as PlayerData;
    } catch {
      return null;
    }
  }

  clearPlayerData(): void {
    this.storage.removeItem(this.STORAGE_KEY);
  }
}
