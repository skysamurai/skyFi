/**
 * Static transfer object for passing data between scenes.
 * Cocos Creator 3.8.x director.loadScene() does not support userData argument —
 * this class is the standard pattern for inter-scene data transfer.
 *
 * Write before loadScene(), read in onLoad() of the next scene.
 * Reset after reading to avoid stale values on future transitions.
 */
export class SceneData {
  /** Starting balance passed from Onboarding or BootController to CharacterCreation. */
  static balance: number = 0;
}
