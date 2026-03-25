import { _decorator, Component, director } from 'cc';
import SaveManager from './SaveManager';
import { SceneData } from '../utils/SceneData';

const { ccclass } = _decorator;

@ccclass('BootController')
export default class BootController extends Component {
  start(): void {
    const sm = SaveManager.getInstance();

    if (sm.hasPlayerData()) {
      director.loadScene('MainMenu');
    } else if (sm.hasPartialPlayerData()) {
      // Partial save (crash mid character creation) — re-enter with balance: 0,
      // CharacterCreationController will re-roll a fresh balance.
      SceneData.balance = 0;
      director.loadScene('CharacterCreation');
    } else {
      director.loadScene('Onboarding');
    }
  }
}
