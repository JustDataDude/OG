import Phaser from "phaser";
import { GAME, IMAGE_KEYS, REGISTRY_KEYS, SCENE_KEYS } from "../constants";

const BTN_SIZE = 56;
const BOTTOM_PAD = 24;
const SAFE_BOTTOM = 40;

export default class UIScene extends Phaser.Scene {
  private hearts: Phaser.GameObjects.Image[] = [];
  private toyText!: Phaser.GameObjects.Text;
  private wholesomeText!: Phaser.GameObjects.Text;
  private rotateOverlay!: Phaser.GameObjects.Container;
  private fullscreenBtn!: Phaser.GameObjects.Text;
  private muteBtn!: Phaser.GameObjects.Text;
  private btnLeft!: Phaser.GameObjects.Rectangle;
  private btnRight!: Phaser.GameObjects.Rectangle;
  private btnJump!: Phaser.GameObjects.Rectangle;
  private btnToss!: Phaser.GameObjects.Rectangle;
  private btnAura!: Phaser.GameObjects.Rectangle;

  constructor() {
    super({ key: SCENE_KEYS.UI });
  }

  create(): void {
    const pad = 16;
    const heartY = 24;
    for (let i = 0; i < 3; i++) {
      const heart = this.add.image(pad + i * 28, heartY, IMAGE_KEYS.HEART).setScrollFactor(0).setDepth(1000);
      this.hearts.push(heart);
    }
    this.toyText = this.add.text(pad, 52, "Toys: 0", { fontSize: "16px", color: "#fff" }).setScrollFactor(0).setDepth(1000);
    this.wholesomeText = this.add.text(pad, 72, "Wholesome: 0", { fontSize: "14px", color: "#00cec9" }).setScrollFactor(0).setDepth(1000);

    this.rotateOverlay = this.add.container(0, 0).setVisible(false).setDepth(2000);
    const bg = this.add.rectangle(400, 225, 800, 450, 0x000000, 0.8).setScrollFactor(0);
    const rotText = this.add.text(400, 225, "Rotate Device", { fontSize: "28px", color: "#fff" }).setOrigin(0.5).setScrollFactor(0);
    this.rotateOverlay.add([bg, rotText]);

    this.fullscreenBtn = this.add.text(750, 24, "[]", { fontSize: "20px", color: "#fff" }).setOrigin(1, 0).setScrollFactor(0).setDepth(1000).setInteractive({ useHandCursor: true });
    this.fullscreenBtn.on("pointerdown", () => {
      if (this.scale.isFullscreen) document.exitFullscreen?.();
      else this.scale.startFullscreen();
    });
    this.muteBtn = this.add.text(750, 52, "Mute", { fontSize: "16px", color: "#fff" }).setOrigin(1, 0).setScrollFactor(0).setDepth(1000).setInteractive({ useHandCursor: true });
    this.muteBtn.on("pointerdown", () => {
      const m = !this.registry.get(REGISTRY_KEYS.MUTE);
      this.registry.set(REGISTRY_KEYS.MUTE, m);
      this.muteBtn.setText(m ? "Unmute" : "Mute");
    });

    const levelScene = this.scene.get(SCENE_KEYS.LEVEL);
    const y = GAME.HEIGHT - BOTTOM_PAD - BTN_SIZE - SAFE_BOTTOM;
    const makeBtn = (x: number, label: string) => {
      const r = this.add.rectangle(x, y, BTN_SIZE, BTN_SIZE, 0x333333, 0.8).setStrokeStyle(2, 0xffffff).setScrollFactor(0).setDepth(1000).setInteractive({ useHandCursor: true });
      const t = this.add.text(x, y, label, { fontSize: "14px", color: "#fff" }).setOrigin(0.5).setScrollFactor(0).setDepth(1001);
      return { r, t };
    };
    const left = makeBtn(80, "L");
    this.btnLeft = left.r;
    this.btnLeft.on("pointerdown", () => levelScene.events.emit("moveLeft"));
    this.btnLeft.on("pointerup", () => levelScene.events.emit("moveStop"));
    this.btnLeft.on("pointerout", () => levelScene.events.emit("moveStop"));
    const right = makeBtn(160, "R");
    this.btnRight = right.r;
    this.btnRight.on("pointerdown", () => levelScene.events.emit("moveRight"));
    this.btnRight.on("pointerup", () => levelScene.events.emit("moveStop"));
    this.btnRight.on("pointerout", () => levelScene.events.emit("moveStop"));
    const jump = makeBtn(this.scale.width - 180, "Jump");
    this.btnJump = jump.r;
    this.btnJump.on("pointerdown", () => levelScene.events.emit("jump"));
    const toss = makeBtn(this.scale.width - 100, "Toss");
    this.btnToss = toss.r;
    this.btnToss.on("pointerdown", () => levelScene.events.emit("toss"));
    const aura = makeBtn(this.scale.width - 260, "Aura");
    this.btnAura = aura.r;
    this.btnAura.on("pointerdown", () => levelScene.events.emit("aura"));

    this.scale.on("resize", this.checkPortrait, this);
    this.checkPortrait();
  }

  private checkPortrait(): void {
    const portrait = this.scale.width < this.scale.height;
    this.rotateOverlay.setVisible(portrait);
    this.registry.set(REGISTRY_KEYS.INPUT_PAUSED, portrait);
  }

  update(): void {
    const health = this.registry.get(REGISTRY_KEYS.HEALTH) as number;
    for (let i = 0; i < 3; i++) {
      this.hearts[i].setTexture(i < health ? IMAGE_KEYS.HEART : IMAGE_KEYS.HEART_EMPTY);
    }
    this.toyText.setText("Toys: " + (this.registry.get(REGISTRY_KEYS.TOYS) ?? 0));
    this.wholesomeText.setText("Wholesome: " + (this.registry.get(REGISTRY_KEYS.WHOLESOME) ?? 0));
    const levelIndex = this.registry.get(REGISTRY_KEYS.LEVEL_INDEX) as number;
    this.btnToss.setVisible(levelIndex >= 2);
  }
}
