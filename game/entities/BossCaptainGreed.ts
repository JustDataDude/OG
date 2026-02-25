import Phaser from "phaser";
import { GAME, IMAGE_KEYS, REGISTRY_KEYS } from "../constants";
import type Player from "./Player";

export default class BossCaptainGreed extends Phaser.Physics.Arcade.Sprite {
  private player!: Player;
  private hp = GAME.BOSS_HP;
  private lastSlam = 0;
  private lastVacuum = 0;
  private lastSummon = 0;
  private vulnerableUntil = 0;
  private slamInterval = 4000;
  private vacuumInterval = 5000;
  private summonInterval = 8000;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, IMAGE_KEYS.CAPTAIN_GREED);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);
    this.setSize(80, 90);
    this.setOffset(8, 6);
    this.setDepth(12);
  }

  setPlayer(player: Player): void {
    this.player = player;
  }

  isVulnerable(): boolean {
    return this.scene.time.now < this.vulnerableUntil;
  }

  takeDamage(): boolean {
    if (!this.isVulnerable()) return false;
    this.hp--;
    this.setTint(0xff6666);
    this.scene.time.delayedCall(150, () => this.clearTint());
    return this.hp <= 0;
  }

  update(projectiles: Phaser.Physics.Arcade.Group, enemies: Phaser.Physics.Arcade.Group): void {
    if (!this.player || !this.body) return;
    const t = this.scene.time.now;
    if (t >= this.lastSlam + this.slamInterval) {
      this.lastSlam = t;
      this.doSlam();
    }
    if (t >= this.lastVacuum + this.vacuumInterval) {
      this.lastVacuum = t;
      this.doVacuum();
    }
    if (t >= this.lastSummon + this.summonInterval) {
      this.lastSummon = t;
      this.doSummon(enemies);
    }
  }

  private doSlam(): void {
    const proj = this.scene.physics.add.sprite(this.x, this.y + 40, IMAGE_KEYS.PLATFORM);
    proj.setDisplaySize(200, 16);
    proj.setVelocityX(this.player.x > this.x ? 250 : -250);
    proj.setDepth(9);
    proj.setData("slam", true);
    this.scene.time.delayedCall(1200, () => {
      proj.destroy();
      this.vulnerableUntil = this.scene.time.now + 800;
    });
  }

  private doVacuum(): void {
    const dist = Phaser.Math.Distance.Between(this.x, this.y, this.player.x, this.player.y);
    const hadToys = this.player.getToys() > 0;
    if (dist < 150 && hadToys) {
      const steal = Math.min(6, this.player.getToys());
      this.player.loseToys(steal);
    }
    const failed = dist >= 150 || !hadToys;
    if (failed) this.vulnerableUntil = this.scene.time.now + 1000;
  }

  private doSummon(_enemies: Phaser.Physics.Arcade.Group): void {
    const levelScene = this.scene as unknown as { addSummonedEnemy: (type: "hoarder" | "buzzer", x: number, y: number) => void };
    levelScene.addSummonedEnemy?.("hoarder", this.x - 60, this.y);
    levelScene.addSummonedEnemy?.("buzzer", this.x + 60, this.y);
  }
}
