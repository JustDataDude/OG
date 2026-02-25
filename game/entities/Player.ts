import Phaser from "phaser";
import { GAME, IMAGE_KEYS, REGISTRY_KEYS } from "../constants";

export default class Player extends Phaser.Physics.Arcade.Sprite {
  private invulnUntil = 0;
  private wholesome = 0;
  private toys = 0;
  private auraActiveUntil = 0;
  private toyTossUnlocked = false;
  private levelIndex = 0;
  private lastGroundedTime = 0;
  private jumpBufferTime = 0;
  private canDoubleJump = false;

  constructor(
    scene: Phaser.Scene,
    x: number,
    y: number
  ) {
    super(scene, x, y, IMAGE_KEYS.OG);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setCollideWorldBounds(true);
    this.setDragX(GAME.DRAG);
    this.setMaxVelocity(GAME.MAX_SPEED, GAME.MAX_FALL_SPEED);
    this.setSize(22, 42);
    this.setOffset(5, 4);
    this.setDepth(10);
  }

  setLevelIndex(index: number): void {
    this.levelIndex = index;
    this.toyTossUnlocked = this.levelIndex >= 2;
  }

  getToys(): number {
    return this.toys;
  }

  getWholesome(): number {
    return this.wholesome;
  }

  addToys(count: number): void {
    this.toys += count;
    this.wholesome = Math.min(100, this.wholesome + count * GAME.WHOLESOME_PER_TOY);
    this.scene.registry.set(REGISTRY_KEYS.TOYS, this.toys);
    this.scene.registry.set(REGISTRY_KEYS.WHOLESOME, this.wholesome);
  }

  loseToys(count: number): number {
    const lost = Math.min(this.toys, count);
    this.toys -= lost;
    this.scene.registry.set(REGISTRY_KEYS.TOYS, this.toys);
    return lost;
  }

  setToys(count: number): void {
    this.toys = count;
    this.scene.registry.set(REGISTRY_KEYS.TOYS, this.toys);
  }

  isInvuln(): boolean {
    return this.scene.time.now < this.invulnUntil;
  }

  isAuraActive(): boolean {
    return this.scene.time.now < this.auraActiveUntil;
  }

  canUseAura(): boolean {
    return this.wholesome >= 100 && this.scene.time.now >= this.auraActiveUntil;
  }

  useAura(): boolean {
    if (!this.canUseAura()) return false;
    this.wholesome = 0;
    this.scene.registry.set(REGISTRY_KEYS.WHOLESOME, 0);
    this.auraActiveUntil = this.scene.time.now + GAME.AURA_DURATION_MS;
    return true;
  }

  takeDamage(knockbackX: number): boolean {
    if (this.isInvuln() || this.isAuraActive()) return false;
    const health = this.scene.registry.get(REGISTRY_KEYS.HEALTH) as number;
    this.scene.registry.set(REGISTRY_KEYS.HEALTH, health - 1);
    this.invulnUntil = this.scene.time.now + GAME.INVULN_DURATION_MS;
    this.setTint(0xff0000);
    this.scene.time.delayedCall(200, () => this.clearTint());
    this.setVelocity(knockbackX, -200);
    return true;
  }

  getHit(knockbackX: number): void {
    this.takeDamage(knockbackX);
  }

  canToss(): boolean {
    return this.toyTossUnlocked && this.toys > 0;
  }

  tossToy(): boolean {
    if (!this.canToss()) return false;
    this.toys--;
    this.scene.registry.set(REGISTRY_KEYS.TOYS, this.toys);
    return true;
  }

  moveLeft(): void {
    if (!this.scene?.registry) return;
    if (this.scene.registry.get(REGISTRY_KEYS.INPUT_PAUSED)) return;
    const isGrounded = this.body?.blocked?.down ?? false;
    const accel = isGrounded ? GAME.ACCEL : GAME.ACCEL * GAME.AIR_CONTROL;
    if (this.body!.velocity.x > 10) {
      this.setAccelerationX(-GAME.TURN_ACCEL);
    } else {
      this.setAccelerationX(-accel);
    }
    this.setFlipX(true);
  }

  moveRight(): void {
    if (!this.scene?.registry) return;
    if (this.scene.registry.get(REGISTRY_KEYS.INPUT_PAUSED)) return;
    const isGrounded = this.body?.blocked?.down ?? false;
    const accel = isGrounded ? GAME.ACCEL : GAME.ACCEL * GAME.AIR_CONTROL;
    if (this.body!.velocity.x < -10) {
      this.setAccelerationX(GAME.TURN_ACCEL);
    } else {
      this.setAccelerationX(accel);
    }
    this.setFlipX(false);
  }

  stopMove(): void {
    if (!this.body) return;
    this.setAccelerationX(0);
  }

  /** Call on jump input (key/button down). Buffers jump for coyote/double jump. */
  jump(): void {
    if (!this.scene?.registry) return;
    if (this.scene.registry.get(REGISTRY_KEYS.INPUT_PAUSED)) return;
    this.jumpBufferTime = this.scene.time.now;
  }

  /**
   * Run every frame. Applies variable gravity, resolves jump buffer (coyote + double jump).
   */
  update(time: number, jumpHeld: boolean): void {
    const body = this.body as Phaser.Physics.Arcade.Body;
    if (!body) return;

    const isGrounded = body.blocked.down;
    if (isGrounded) {
      this.lastGroundedTime = time;
      this.canDoubleJump = true;
    }

    // Variable gravity (match HTML; body gravity is additive to world)
    if (body.velocity.y > 0) {
      body.setGravityY(GAME.GRAVITY * (GAME.FALL_MULTIPLIER - 1));
    } else if (body.velocity.y < 0 && !jumpHeld) {
      body.setGravityY(GAME.GRAVITY * (GAME.LOW_JUMP_MULTIPLIER - 1));
    } else if (body.velocity.y < 0 && jumpHeld) {
      body.setGravityY(-GAME.GRAVITY);
    } else {
      body.setGravityY(0);
    }

    // Jump buffer: coyote or double jump
    const canCoyote = time - this.lastGroundedTime < GAME.COYOTE_TIME_MS;
    const hasBuffer = time - this.jumpBufferTime < GAME.JUMP_BUFFER_MS;
    if (hasBuffer && this.jumpBufferTime > 0) {
      if (canCoyote) {
        this.setVelocityY(GAME.JUMP_FORCE);
        this.jumpBufferTime = 0;
        this.lastGroundedTime = 0;
      } else if (this.canDoubleJump) {
        this.setVelocityY(GAME.DOUBLE_JUMP_FORCE);
        this.canDoubleJump = false;
        this.jumpBufferTime = 0;
      }
    }

    // Invuln blink
    if (time < this.invulnUntil && Math.floor(time / 100) % 2 === 0) {
      this.setAlpha(0.5);
    } else {
      this.setAlpha(1);
    }
  }
}
