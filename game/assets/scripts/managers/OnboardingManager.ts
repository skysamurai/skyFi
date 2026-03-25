import { _decorator, Component, Label, Sprite, Button, Node, director } from 'cc';
import { generateStartingBalance } from '../utils/GameMath';
import { SceneData } from '../utils/SceneData';

const { ccclass, property } = _decorator;

// Interval between characters in the typewriter effect (seconds).
const TYPEWRITER_INTERVAL = 0.03;

// Screen texts for the 4-screen visual novel.
// Background images are wired in the Cocos Editor via screenNodes.
const SCREEN_TEXTS = [
  // Screen 1: House exterior
  'Наш дом стоял на краю колонии. Маленький, но свой — пока он не перестал быть нашим.',
  // Screen 2: Father's room
  'Отец работал картографом. Его карты висели на каждой стене. Он говорил: «Пространство не пустое — оно просто ждёт.»',
  // Screen 3: Sale notification (balance shown here)
  'Уведомление о продаже пришло ночью. Долг за станцию. Счётчик: 72 часа. Стартовый капитал:',
  // Screen 4: Exit to space
  'Я смотрел на звёзды из иллюминатора грузового шаттла. Где-то там — место, которое станет моим.',
];

@ccclass('OnboardingManager')
export default class OnboardingManager extends Component {
  // Text display
  @property(Label) textLabel: Label = null!;
  // Shows the rolled starting balance on screen 3
  @property(Label) balanceLabel: Label = null!;
  // Skip button — always visible
  @property(Button) skipButton: Button = null!;
  // Advance button — hidden during typewriter, shown when text is complete
  @property(Button) advanceButton: Button = null!;
  // Background sprite — swapped per screen (4 frames expected)
  @property(Sprite) background: Sprite = null!;
  // Root nodes for each screen (show/hide to switch screens)
  @property([Node]) screenNodes: Node[] = [];

  // Starting balance rolled on screen 3 or on skip. Public for unit testing.
  _rolledBalance = 0;

  private _currentScreen = 0;
  private _charIndex = 0;
  private _typewriterDone = false;

  start(): void {
    this._showScreen(0);
  }

  /**
   * Rolls starting balance once. Safe to call multiple times — re-rolls only
   * if balance has not been set yet. Public for unit testing.
   */
  _ensureBalance(): void {
    if (this._rolledBalance === 0) {
      this._rolledBalance = generateStartingBalance();
    }
  }

  /** Called by AdvanceButton tap. Fast-forwards typewriter or advances screen. */
  onAdvanceTap(): void {
    if (!this._typewriterDone) {
      // Fast-forward: complete text immediately
      this.unscheduleAllCallbacks();
      this.textLabel.string = SCREEN_TEXTS[this._currentScreen];
      this._typewriterDone = true;
      this._onTypewriterComplete();
    } else if (this._currentScreen < SCREEN_TEXTS.length - 1) {
      // Go to next screen
      this._showScreen(this._currentScreen + 1);
    } else {
      // Last screen: navigate to CharacterCreation
      this.onSkip();
    }
  }

  /** Called by SkipButton tap. Rolls balance if needed, transitions to CharacterCreation. */
  onSkip(): void {
    this._ensureBalance();
    SceneData.balance = this._rolledBalance;
    director.loadScene('CharacterCreation');
  }

  private _showScreen(index: number): void {
    this._currentScreen = index;
    this._typewriterDone = false;

    // Show/hide screen root nodes
    this.screenNodes.forEach((n, i) => {
      n.active = i === index;
    });

    // Hide advance/balance until typewriter completes
    this.advanceButton.node.active = false;
    this.balanceLabel.node.active = false;

    // Roll balance entering screen 3 (0-indexed: 2)
    if (index === 2) {
      this._ensureBalance();
    }

    this._startTypewriter(SCREEN_TEXTS[index]);
  }

  private _startTypewriter(text: string): void {
    this.textLabel.string = '';
    this._charIndex = 0;

    this.schedule(() => {
      // Guard against stale callbacks fired after fast-forward
      if (this._typewriterDone) return;
      this.textLabel.string += text[this._charIndex];
      this._charIndex++;
      if (this._charIndex >= text.length) {
        this.unscheduleAllCallbacks();
        this._typewriterDone = true;
        this._onTypewriterComplete();
      }
    }, TYPEWRITER_INTERVAL);
  }

  private _onTypewriterComplete(): void {
    // Show advance button when text is done (last screen only shows the final button)
    this.advanceButton.node.active = true;

    // Show balance label on screen 3
    if (this._currentScreen === 2) {
      this.balanceLabel.node.active = true;
      this.balanceLabel.string = this._rolledBalance.toLocaleString('ru-RU');
    }
  }
}
