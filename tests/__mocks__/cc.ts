/**
 * Jest mock for the Cocos Creator 'cc' module.
 * Mapped via jest.config.js moduleNameMapper ('^cc$').
 */

export class Node {
  active = true;
  getComponent = jest.fn().mockReturnValue(null);
}

export class Component {
  node = new Node();
  schedule = jest.fn();
  unscheduleAllCallbacks = jest.fn();
}

export class SpriteFrame {}

export class Label extends Component {
  string = '';
}

export class Sprite extends Component {
  spriteFrame: SpriteFrame | null = null;
}

export class Button extends Component {
  interactable = true;
}

export class EditBox extends Component {
  string = '';
  maxLength = 0;
}

export const director = {
  loadScene: jest.fn(),
  getScene: jest.fn().mockReturnValue({ userData: {} }),
};

export const _decorator = {
  ccclass: (_name?: string) => (_target: unknown) => {},
  property: (_type?: unknown) => (_target: unknown, _key: string) => {},
};
