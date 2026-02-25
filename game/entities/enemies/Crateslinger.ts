import Phaser from "phaser";
import { IMAGE_KEYS } from "../../constants";
import type Player from "../Player";

export default class Crateslinger extends Phaser.Physics.Arcade.Sprite {
  private player!: Player;
  private shootCooldown = 0;
  private shootInterval = 2500;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, IMAGE_KEYS.CRATESLINGER);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setSize(48, 58);
    this.setOffset(8, 6);
    this.setDepth(8);
    this.setImmovable(true);
    this.setVelocity(0, 0);
  }

  setPlayer(player: Player): void {
    this.player = player;
  }

  tryShoot(projectiles: Phaser.Physics.Arcade.Group): boolean {
    if (!this.player || this.scene.time.now < this.shootCooldown) return false;
    this.shootCooldown = this.scene.time.now + this.shootInterval;
    const dir = this.player.x > this.x ? 1 : -1;
    const proj = this.scene.physics.add.sprite(this.x + dir * 30, this.y, IMAGE_KEYS.PLATFORM);
    proj.setDisplaySize(24, 24);
    proj.setVelocity(200 * dir, -180);
    proj.setDepth(9);
    proj.setData("damage", true);
    projectiles.add(proj);
    this.scene.time.delayedCall(1500, () => proj.destroy());
    return true;
  }
}
