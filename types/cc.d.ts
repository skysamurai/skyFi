/**
 * Minimal Cocos Creator 3.x type declarations for TypeScript compilation.
 * Used by scripts that import from 'cc'. The actual Cocos runtime is provided
 * by Cocos Creator at build/preview time; this file only exists so tsc can
 * compile our source tree outside of Cocos Creator.
 */
declare module 'cc' {
  export class Color {
    constructor(r: number, g: number, b: number, a?: number);
  }

  export class Vec3 {
    constructor(x?: number, y?: number, z?: number);
    x: number;
    y: number;
    z: number;
  }

  export class Node {
    active: boolean;
    position: Vec3;
    getComponent<T>(type: { new(): T }): T | null;
    getChildByName(name: string): Node | null;
    setPosition(x: number, y: number, z: number): void;
    setPosition(pos: Vec3): void;
  }

  export interface TweenAction<T> {
    to(duration: number, props: Partial<T>): TweenAction<T>;
    call(callback: () => void): TweenAction<T>;
    start(): TweenAction<T>;
  }

  export function tween<T extends object>(target: T): TweenAction<T>;

  export class Component {
    node: Node;
    isValid: boolean;
    schedule(callback: () => void, interval: number): void;
    unscheduleAllCallbacks(): void;
  }

  export class Label extends Component {
    string: string;
    color: Color;
  }

  export class Texture2D {}

  export class SpriteFrame {
    texture: Texture2D;
  }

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

  export class JsonAsset {
    json: unknown;
  }

  export class EventTouch {
    target: Node;
  }

  export const resources: {
    load(path: string, type: unknown, callback: (err: Error | null, asset: unknown) => void): void;
  };

  export const director: {
    loadScene(name: string, onLaunched?: (() => void) | null): void;
  };

  export const _decorator: {
    ccclass(name?: string): (target: unknown) => void;
    property(type?: unknown): (target: unknown, key: string) => void;
  };
}
