import Phaser from "phaser";
import { IMAGE_KEYS, REGISTRY_KEYS } from "../../constants";
import type Player from "../Player";

export default class Hoarder extends Phaser.Physics.Arcade.Sprite {
  private player!: Player;
  private speed = 80;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, IMAGE_KEYS.HOARDER);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);
    this.setSize(48, 58);
    this.setOffset(8, 6);
    this.setDepth(8);
  }

  setPlayer(player: Player): void {
    this.player = player;
  }

  update(): void {
    if (!this.player || !this.body) return;
    const dx = this.player.x - this.x;
    if (Math.abs(dx) < 20) return;
    this.setVelocityX(dx > 0 ? this.speed : -this.speed);
    this.setFlipX(dx < 0);
  }
}
