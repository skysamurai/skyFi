import { _decorator, Component, director } from 'cc';
import SaveManager from './SaveManager';

const { ccclass } = _decorator;

@ccclass('BootController')
export default class BootController extends Component {
  start(): void {
    const sm = SaveManager.getInstance();

    if (sm.hasPlayerData()) {
      director.loadScene('MainMenu', null);
    } else if (sm.hasPartialPlayerData()) {
      // Partial save (crash mid character creation) — re-enter with balance: 0,
      // CharacterCreationController will re-roll a fresh balance.
      director.loadScene('CharacterCreation', null, { balance: 0 });
    } else {
      director.loadScene('Onboarding', null);
    }
  }
}
