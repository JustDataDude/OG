import Phaser from "phaser";
import { IMAGE_KEYS } from "../../constants";

export default class Taxman extends Phaser.Physics.Arcade.Sprite {
  private taxCooldown = 0;
  private taxInterval = 2000;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, IMAGE_KEYS.TAXMAN);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setSize(48, 58);
    this.setOffset(8, 6);
    this.setDepth(8);
    this.setImmovable(true);
    this.setVelocity(0, 0);
  }

  canTax(): boolean {
    return this.scene.time.now >= this.taxCooldown;
  }

  triggerTax(): void {
    this.taxCooldown = this.scene.time.now + this.taxInterval;
  }
}
