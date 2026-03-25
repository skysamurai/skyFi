/**
 * Minimal Cocos Creator 3.x type declarations for TypeScript compilation.
 * Used by scripts that import from 'cc'. The actual Cocos runtime is provided
 * by Cocos Creator at build/preview time; this file only exists so tsc can
 * compile our source tree outside of Cocos Creator.
 */
declare module 'cc' {
  export class Node {
    active: boolean;
    getComponent<T>(type: { new(): T }): T | null;
  }

  export class Component {
    node: Node;
    schedule(callback: () => void, interval: number): void;
    unscheduleAllCallbacks(): void;
  }

  export class Label extends Component {
    string: string;
  }

  export class SpriteFrame {}

  export class Sprite extends Component {
    spriteFrame: SpriteFrame | null;
  }

  export class Button extends Component {
    interactable: boolean;
  }

  export class EditBox extends Component {
    string: string;
    maxLength: number;
  }

  export const director: {
    loadScene(
      name: string,
      onLaunched?: (() => void) | null,
      userData?: Record<string, unknown>
    ): void;
    getScene(): { userData: Record<string, unknown> } | null;
  };

  export const _decorator: {
    ccclass(name?: string): (target: unknown) => void;
    property(type?: unknown): (target: unknown, key: string) => void;
  };
}
