import Phaser from "phaser";
import type { Types } from "phaser";
import { GAME } from "./constants";

export function getGameConfig(
  parent: string | HTMLElement,
  scenes: (typeof Phaser.Scene)[]
): Types.Core.GameConfig {
  return {
    type: Phaser.AUTO,
    parent,
    width: GAME.WIDTH,
    height: GAME.HEIGHT,
    backgroundColor: "#2d2d2d",
    pixelArt: true,
    roundPixels: true,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
      width: GAME.WIDTH,
      height: GAME.HEIGHT,
    },
    physics: {
      default: "arcade",
      arcade: {
        gravity: { x: 0, y: GAME.GRAVITY },
        debug: false,
      },
    },
    scene: scenes,
    input: {
      keyboard: true,
    },
  };
}
