import { _decorator, Component, Label, Sprite, SpriteFrame, Button, EditBox, director } from 'cc';
import { GenderType, PlayerData } from '../utils/Types';
import { validateName } from '../utils/NameValidator';
import { SceneData } from '../utils/SceneData';
import { generateStartingBalance } from '../utils/GameMath';
import SaveManager from '../managers/SaveManager';

const { ccclass, property } = _decorator;

// Strips emoji and other non-standard Unicode ranges from name input.
const EMOJI_REGEX = /[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{1F300}-\u{1F9FF}]/gu;

@ccclass('CharacterCreationController')
export default class CharacterCreationController extends Component {
  // Gender selection buttons
  @property(Button) genderMale: Button = null!;
  @property(Button) genderFemale: Button = null!;
  // Silhouette sprite — swapped on gender selection
  @property(Sprite) silhouette: Sprite = null!;
  // SpriteFrame assets to assign in the Cocos Editor
  @property(SpriteFrame) maleSilhouetteFrame: SpriteFrame = null!;
  @property(SpriteFrame) femaleSilhouetteFrame: SpriteFrame = null!;
  // Name input field (maxLength=20 set in editor)
  @property(EditBox) nameInput: EditBox = null!;
  // Inline hint (active=false by default, shown on invalid confirm attempt)
  @property(Label) hintLabel: Label = null!;
  // Confirm button (interactable=false by default — visual indicator only)
  @property(Button) confirmButton: Button = null!;
  // Transparent touch area over the confirm button — always interactable
  @property(Button) confirmTouchArea: Button = null!;
  // Shows the starting balance
  @property(Label) balanceLabel: Label = null!;

  private _selectedGender: GenderType | null = null;
  private _balance = 0;

  onLoad(): void {
    this._balance = SceneData.balance || generateStartingBalance();
    SceneData.balance = 0; // reset after reading to avoid stale value

    this.balanceLabel.string = this._balance.toLocaleString('ru-RU');
    this.hintLabel.node.active = false;
    this.confirmButton.interactable = false;
  }

  /**
   * Called by GenderMale/GenderFemale button tap via Cocos click event.
   * customEventData in the editor must be set to 'male' or 'female'.
   * CC3 button events pass (event, customEventData) — gender arrives as second arg.
   */
  onGenderSelect(_evt: unknown, gender: GenderType): void {
    this._selectedGender = gender;
    this._updateSilhouette(gender);
    this.hintLabel.node.active = false;
    this._updateConfirmState();
  }

  /**
   * Called by EditBox text-changed event.
   * Strips emoji and updates confirm state.
   */
  onNameChanged(): void {
    const stripped = this.nameInput.string.replace(EMOJI_REGEX, '');
    if (stripped !== this.nameInput.string) {
      this.nameInput.string = stripped;
    }
    this._updateConfirmState();
  }

  /**
   * Called by the transparent touch area node (always active).
   * If form is valid → confirm; otherwise show hint.
   */
  onConfirmAttempt(): void {
    if (this._isFormValid()) {
      this.onConfirm();
    } else {
      this.hintLabel.string = 'Выбери пол и введи имя (2–20 символов)';
      this.hintLabel.node.active = true;
    }
  }

  /** Saves player data and navigates to MainMenu. */
  onConfirm(): void {
    if (!this._isFormValid()) return;

    const name = this.nameInput.string.trim();
    const gender = this._selectedGender!;

    const playerData: PlayerData = {
      name,
      gender,
      balance: this._balance,
      ship: null,
      cargo: [],
      modules: [],
      stations: [],
      reputation: {},
      licenseLevel: 'basic',
      stats: {
        contractsCompleted: 0,
        totalTradeVolume: 0,
        totalDistance: 0,
        pirateEncounters: 0,
      },
    };

    SaveManager.getInstance().savePlayerData(playerData);
    director.loadScene('MainMenu');
  }

  private _updateConfirmState(): void {
    this.confirmButton.interactable = this._isFormValid();
  }

  private _isFormValid(): boolean {
    if (!this._selectedGender) return false;
    return validateName(this.nameInput.string).valid;
  }

  private _updateSilhouette(gender: GenderType): void {
    this.silhouette.spriteFrame =
      gender === 'male' ? this.maleSilhouetteFrame : this.femaleSilhouetteFrame;
  }
}
