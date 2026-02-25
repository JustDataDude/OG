import Phaser from "phaser";
import { getGameConfig } from "./config";
import BootScene from "./scenes/BootScene";
import MenuScene from "./scenes/MenuScene";
import LevelScene from "./scenes/LevelScene";
import UIScene from "./scenes/UIScene";

export function createGame(parent: string | HTMLElement): Phaser.Game {
  const config = getGameConfig(parent, [BootScene, MenuScene, LevelScene, UIScene]);
  return new Phaser.Game(config);
}
