import Phaser from "phaser";
import { IMAGE_KEYS, REGISTRY_KEYS, SCENE_KEYS } from "../constants";
import { LEVEL_DEFS, type LevelDef, type EnemyType } from "../data/levelDefs";
import Player from "../entities/Player";
import Hoarder from "../entities/enemies/Hoarder";
import Buzzer from "../entities/enemies/Buzzer";
import Taxman from "../entities/enemies/Taxman";
import Crateslinger from "../entities/enemies/Crateslinger";
import BossCaptainGreed from "../entities/BossCaptainGreed";

export default class LevelScene extends Phaser.Scene {
  private player!: Player;
  private platforms!: Phaser.Physics.Arcade.StaticGroup;
  private toys!: Phaser.Physics.Arcade.Group;
  private enemies!: Phaser.Physics.Arcade.Group;
  private toyProjectiles!: Phaser.Physics.Arcade.Group;
  private enemyProjectiles!: Phaser.Physics.Arcade.Group;
  private boss: BossCaptainGreed | null = null;
  private bossDefeated = false;
  private dropOffZone!: Phaser.GameObjects.Rectangle;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private levelIndex = 0;
  private levelDef!: LevelDef;
  private dropOffText!: Phaser.GameObjects.Text;
  private donationText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: SCENE_KEYS.LEVEL });
  }

  init(data: { levelIndex?: number }): void {
    this.levelIndex = data.levelIndex ?? 0;
    this.levelDef = LEVEL_DEFS[this.levelIndex];
    this.registry.set(REGISTRY_KEYS.LEVEL_INDEX, this.levelIndex);
    this.registry.set(REGISTRY_KEYS.TOY_TOSS_UNLOCKED, this.levelIndex >= 2);
  }

  create(): void {
    this.registry.set(REGISTRY_KEYS.TOYS, 0);
    this.registry.set(REGISTRY_KEYS.WHOLESOME, 0);
    if (this.levelIndex === 0) {
      this.registry.set(REGISTRY_KEYS.HEALTH, 3);
    }

    this.platforms = this.physics.add.staticGroup();
    for (const p of this.levelDef.platforms) {
      const plat = this.platforms.create(p.x + p.width / 2, p.y + p.height / 2, IMAGE_KEYS.PLATFORM);
      plat.setDisplaySize(p.width, p.height);
      plat.refreshBody();
    }

    this.player = new Player(
      this,
      this.levelDef.playerStart.x,
      this.levelDef.playerStart.y
    );
    this.player.setLevelIndex(this.levelIndex);
    this.physics.add.collider(this.player, this.platforms);

    this.toys = this.physics.add.group();
    for (const pos of this.levelDef.toyPositions) {
      const toy = this.toys.create(pos.x, pos.y, IMAGE_KEYS.TOY);
      toy.setDisplaySize(32, 32);
      toy.setDepth(5);
    }
    this.physics.add.overlap(
      this.player,
      this.toys,
      (_p, t) => {
        const toy = t as Phaser.Physics.Arcade.Sprite;
        this.player.addToys(1);
        toy.destroy();
      },
      undefined,
      this
    );

    this.enemies = this.physics.add.group();
    this.toyProjectiles = this.physics.add.group();
    this.enemyProjectiles = this.physics.add.group();
    for (const e of this.levelDef.enemies) {
      const enemy = this.spawnEnemy(e.type, e.x, e.y);
      if (enemy) this.enemies.add(enemy);
    }
    this.physics.add.collider(this.enemies, this.platforms);
    this.physics.add.overlap(this.player, this.enemies, this.onPlayerHitEnemy as (a: unknown, b: unknown) => void, undefined, this);
    this.physics.add.overlap(this.toyProjectiles, this.enemies, this.onTossHitEnemy as (a: unknown, b: unknown) => void, undefined, this);
    this.physics.add.collider(this.enemyProjectiles, this.platforms, (_: unknown, p: unknown) => (p as Phaser.GameObjects.GameObject).destroy());
    this.physics.add.overlap(this.player, this.enemyProjectiles, this.onProjectileHitPlayer as (a: unknown, b: unknown) => void, undefined, this);

    if (this.levelDef.boss) {
      this.boss = null;
      this.bossDefeated = false;
    }

    const drop = this.levelDef.dropOff;
    this.dropOffZone = this.add.rectangle(
      drop.x + drop.width / 2,
      drop.y + drop.height / 2,
      drop.width,
      drop.height
    ).setStrokeStyle(2, 0x00cec9).setDepth(1);
    this.physics.add.existing(this.dropOffZone, true);
    const body = (this.dropOffZone as Phaser.GameObjects.GameObject & { body: Phaser.Physics.Arcade.StaticBody }).body;
    body.setSize(drop.width, drop.height);
    this.physics.add.overlap(
      this.player,
      this.dropOffZone as Phaser.Types.Physics.Arcade.GameObjectWithBody,
      this.tryDonate,
      undefined,
      this
    );

    this.dropOffText = this.add.text(400, 200, "", {
      fontSize: "20px",
      color: "#fff",
    }).setOrigin(0.5).setDepth(100).setVisible(false);
    this.donationText = this.add.text(400, 200, "", {
      fontSize: "24px",
      color: "#00ff00",
    }).setOrigin(0.5).setDepth(100).setVisible(false);

    this.physics.world.setBounds(0, 0, this.levelDef.length, this.scale.height);
    this.cameras.main.setBounds(0, 0, this.levelDef.length, this.scale.height);
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

    this.cursors = this.input.keyboard!.createCursorKeys();

    this.input.keyboard!.on("keydown-SPACE", this.doJump, this);
    this.input.keyboard!.on("keydown-UP", this.doJump, this);
    this.input.keyboard!.on("keydown-W", this.doJump, this);
    this.input.keyboard!.on("keydown-W", this.doJump, this);

    this.events.off("moveLeft");
    this.events.off("moveRight");
    this.events.off("moveStop");
    this.events.off("jump");
    this.events.off("toss");
    this.events.off("aura");
    this.events.on("moveLeft", this.player.moveLeft, this.player);
    this.events.on("moveRight", this.player.moveRight, this.player);
    this.events.on("moveStop", this.player.stopMove, this.player);
    this.events.on("jump", this.player.jump, this.player);
    this.events.on("toss", this.doToss, this);
    this.events.on("aura", () => this.player.useAura(), this);

    this.scene.launch(SCENE_KEYS.UI);
  }

  addSummonedEnemy(type: EnemyType, x: number, y: number): void {
    const e = this.spawnEnemy(type, x, y);
    if (e) this.enemies.add(e);
  }

  private spawnEnemy(type: EnemyType, x: number, y: number): Phaser.Physics.Arcade.Sprite & { setData: (k: string, v: string) => void } | null {
    let enemy: Phaser.Physics.Arcade.Sprite | null = null;
    switch (type) {
      case "hoarder": {
        const h = new Hoarder(this, x, y);
        h.setPlayer(this.player);
        enemy = h;
        break;
      }
      case "buzzer": {
        const b = new Buzzer(this, x, y);
        b.setPlayer(this.player);
        enemy = b;
        break;
      }
      case "taxman":
        enemy = new Taxman(this, x, y);
        break;
      case "crateslinger": {
        const c = new Crateslinger(this, x, y);
        c.setPlayer(this.player);
        enemy = c;
        break;
      }
    }
    if (enemy) (enemy as Phaser.GameObjects.GameObject).setData("type", type);
    return enemy as (Phaser.Physics.Arcade.Sprite & { setData: (k: string, v: string) => void }) | null;
  }

  private onPlayerHitEnemy(
    _p: Phaser.GameObjects.GameObject | Phaser.Types.Physics.Arcade.GameObjectWithBody,
    e: Phaser.GameObjects.GameObject | Phaser.Types.Physics.Arcade.GameObjectWithBody
  ): void {
    const enemy = e as Phaser.Physics.Arcade.Sprite & { triggerTax?: () => void; canTax?: () => boolean };
    const type = (enemy as Phaser.GameObjects.GameObject).getData?.("type") as string | undefined;
    // Stomp: landing on enemy (except taxman/boss) destroys it and bounces
    if (
      (this.player.body?.velocity?.y ?? 0) > 0 &&
      this.player.y < enemy.y - 10 &&
      type !== "taxman" &&
      type !== "boss"
    ) {
      enemy.destroy();
      this.player.setVelocityY(-250);
      return;
    }
    if (this.player.isInvuln() || this.player.isAuraActive()) return;
    const knockback = (this.player.x < enemy.x) ? -280 : 280;
    if (type === "taxman") {
      const taxman = enemy as unknown as Taxman;
      if (taxman.canTax?.()) {
        this.player.loseToys(5);
        taxman.triggerTax?.();
        this.player.getHit(knockback);
      }
      return;
    }
    if (type === "hoarder") {
      this.player.loseToys(2);
      this.player.getHit(knockback);
      return;
    }
    if (type === "buzzer") {
      this.player.setVelocityY(-280);
      this.player.getHit(knockback * 1.2);
      return;
    }
    this.player.getHit(knockback);
  }

  private onTossHitEnemy(proj: Phaser.GameObjects.GameObject, e: Phaser.GameObjects.GameObject): void {
    e.destroy();
    proj.destroy();
  }

  private onProjectileHitPlayer(_p: Phaser.GameObjects.GameObject, proj: Phaser.GameObjects.GameObject): void {
    if (this.player.isInvuln() || this.player.isAuraActive()) return;
    this.player.getHit(this.player.x < (proj as Phaser.Physics.Arcade.Sprite).x ? -150 : 150);
    proj.destroy();
  }

  private doJump(): void {
    this.player.jump();
  }

  private doToss(): void {
    if (!this.player.tossToy()) return;
    const dir = this.player.flipX ? -1 : 1;
    const proj = this.physics.add.sprite(this.player.x + dir * 30, this.player.y, IMAGE_KEYS.TOY);
    proj.setVelocityX(400 * dir);
    proj.setDepth(9);
    proj.setData("toss", true);
    this.toyProjectiles.add(proj);
    this.time.delayedCall(800, () => proj.destroy());
  }

  private onPlayerHitBoss(_p: unknown, b: unknown): void {
    if (this.boss && (this.player.isInvuln() || this.player.isAuraActive())) return;
    this.player.getHit(this.player.x < (b as Phaser.GameObjects.GameObject & { x: number }).x ? -250 : 250);
  }

  private onTossHitBoss(proj: Phaser.GameObjects.GameObject, _b: unknown): void {
    if (!this.boss || !this.boss.isVulnerable()) return;
    if (this.boss.takeDamage()) {
      this.boss.destroy();
      this.boss = null;
      this.bossDefeated = true;
    }
    proj.destroy();
  }

  private tryDonate(): void {
    if (this.levelDef.boss && !this.bossDefeated) return;
    const toys = this.registry.get(REGISTRY_KEYS.TOYS) as number;
    const goal = this.levelDef.toyGoal;
    if (toys < goal) {
      this.dropOffText.setText(`Need ${goal - toys} more toys!`).setPosition(this.cameras.main.scrollX + this.cameras.main.width / 2, 200).setVisible(true);
      this.time.delayedCall(2000, () => this.dropOffText.setVisible(false));
      return;
    }
    this.donationText.setText(this.levelDef.boss ? "Community wins. Greed loses." : "Donation delivered!").setPosition(this.cameras.main.scrollX + this.cameras.main.width / 2, 200).setVisible(true);
    this.time.delayedCall(1500, () => {
      this.donationText.setVisible(false);
      if (this.levelIndex >= LEVEL_DEFS.length - 1) {
        this.scene.start(SCENE_KEYS.LEVEL, { levelIndex: 0 });
        this.registry.set(REGISTRY_KEYS.HEALTH, 3);
      } else {
        this.scene.restart({ levelIndex: this.levelIndex + 1 });
      }
    });
  }

  update(): void {
    const health = this.registry.get(REGISTRY_KEYS.HEALTH) as number;
    if (health <= 0) {
      this.registry.set(REGISTRY_KEYS.HEALTH, 3);
      this.scene.restart({ levelIndex: this.levelIndex });
      return;
    }
    const jumpHeld =
      this.cursors.up.isDown ||
      this.cursors.space.isDown ||
      this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.W).isDown;
    this.player.update(this.time.now, jumpHeld);
    this.enemies.getChildren().forEach((c) => {
      const child = c as Phaser.Physics.Arcade.Sprite & { update?: () => void; tryShoot?: (g: Phaser.Physics.Arcade.Group) => boolean };
      child.update?.();
      if (child.getData?.("type") === "crateslinger") {
        (child as unknown as Crateslinger).tryShoot?.(this.enemyProjectiles);
      }
    });
    const bossSpawnX = this.levelDef.length - 400;
    if (this.levelDef.boss && !this.boss && !this.bossDefeated && this.player.x > bossSpawnX) {
      this.boss = new BossCaptainGreed(this, this.levelDef.length - 200, 320);
      this.boss.setPlayer(this.player);
      this.physics.add.collider(this.boss, this.platforms);
      this.physics.add.overlap(this.player, this.boss, this.onPlayerHitBoss as (a: unknown, b: unknown) => void, undefined, this);
      this.physics.add.overlap(this.toyProjectiles, this.boss, this.onTossHitBoss as (a: unknown, b: unknown) => void, undefined, this);
      const arenaW = 600;
      this.cameras.main.setBounds(this.levelDef.length - arenaW, 0, arenaW, this.scale.height);
    }
    if (this.boss) {
      this.boss.update(this.toyProjectiles, this.enemies);
    }
    if (this.registry.get(REGISTRY_KEYS.INPUT_PAUSED)) return;
    if (this.cursors.left.isDown || this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.A).isDown) {
      this.player.moveLeft();
    } else if (this.cursors.right.isDown || this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.D).isDown) {
      this.player.moveRight();
    } else {
      this.player.stopMove();
    }
    if (this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT).isDown) {
      this.doToss();
    }
    if (this.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.E).isDown && this.player.canUseAura()) {
      this.player.useAura();
    }
  }
}
