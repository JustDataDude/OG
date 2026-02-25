import Phaser from "phaser";
import { ASSET_PATHS, IMAGE_KEYS, SCENE_KEYS, REGISTRY_KEYS } from "../constants";

export default class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.BOOT });
  }

  preload(): void {
    // MVP: no external assets; placeholders generated in create().
    // To use real art: this.load.image(IMAGE_KEYS.OG, ASSET_PATHS[IMAGE_KEYS.OG]); etc.
  }

  create(): void {
    // Placeholder textures so game runs without image files
    const createPlaceholder = (key: string, w: number, h: number, color: number) => {
      const g = this.add.graphics();
      g.fillStyle(color, 1);
      g.fillRect(0, 0, w, h);
      g.generateTexture(key, w, h);
      g.destroy();
    };
    createPlaceholder(IMAGE_KEYS.OG, 64, 64, 0xff9f43);
    createPlaceholder(IMAGE_KEYS.HOARDER, 64, 64, 0x8b4513);
    createPlaceholder(IMAGE_KEYS.BUZZER, 64, 64, 0x2e8b57);
    createPlaceholder(IMAGE_KEYS.TAXMAN, 64, 64, 0x4169e1);
    createPlaceholder(IMAGE_KEYS.CRATESLINGER, 64, 64, 0xcd853f);
    createPlaceholder(IMAGE_KEYS.CAPTAIN_GREED, 96, 96, 0x8b0000);
    createPlaceholder(IMAGE_KEYS.TOY, 32, 32, 0x00cec9);
    createPlaceholder(IMAGE_KEYS.PLATFORM, 128, 32, 0x4a5568);
    createPlaceholder(IMAGE_KEYS.HEART, 24, 24, 0xff7675);
    createPlaceholder(IMAGE_KEYS.HEART_EMPTY, 24, 24, 0x555555);
    createPlaceholder(IMAGE_KEYS.TOY_ICON, 24, 24, 0x00b894);
    // Registry defaults
    this.registry.set(REGISTRY_KEYS.HEALTH, 3);
    this.registry.set(REGISTRY_KEYS.TOYS, 0);
    this.registry.set(REGISTRY_KEYS.WHOLESOME, 0);
    this.registry.set(REGISTRY_KEYS.LEVEL_INDEX, 0);
    this.registry.set(REGISTRY_KEYS.TOY_TOSS_UNLOCKED, false);
    this.registry.set(REGISTRY_KEYS.MUTE, false);
    this.registry.set(REGISTRY_KEYS.INPUT_PAUSED, false);

    this.scene.start(SCENE_KEYS.MENU);
  }
}
