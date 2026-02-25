import Phaser from "phaser";
import { AUDIO_KEYS, REGISTRY_KEYS } from "./constants";

export function playSfx(scene: Phaser.Scene, key: string): void {
  if (scene.registry.get(REGISTRY_KEYS.MUTE)) return;
  try {
    scene.sound.play(key);
  } catch {
    // No audio loaded yet
  }
}

export function playMusic(scene: Phaser.Scene, key: string, loop = true): void {
  if (scene.registry.get(REGISTRY_KEYS.MUTE)) return;
  try {
    if (!scene.sound.get(key)) {
      scene.sound.add(key, { loop });
    }
    scene.sound.play(key);
  } catch {
    // No audio loaded yet
  }
}

export function stopMusic(scene: Phaser.Scene, key: string): void {
  try {
    scene.sound.stopByKey(key);
  } catch {
    // ignore
  }
}
