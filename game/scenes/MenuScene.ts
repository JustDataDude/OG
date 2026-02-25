import Phaser from "phaser";
import { SCENE_KEYS } from "../constants";
import { LEVEL_DEFS } from "../data/levelDefs";

const FONT = '"Courier New", Courier, monospace';

export default class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: SCENE_KEYS.MENU });
  }

  create(): void {
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height / 2, width, height, 0x000000);

    this.add
      .text(width / 2, 60, "OG SAVES THE DAY", {
        fontSize: "36px",
        color: "#fff",
        fontStyle: "bold",
        fontFamily: FONT,
      })
      .setOrigin(0.5);

    const startBtn = this.add
      .rectangle(width / 2, 135, 240, 55, 0x3498db)
      .setInteractive({ useHandCursor: true });
    this.add
      .text(width / 2, 135, "START MISSION", {
        fontSize: "20px",
        color: "#fff",
        fontFamily: FONT,
      })
      .setOrigin(0.5);
    startBtn.on("pointerdown", () => {
      if (!this.scale.isFullscreen && (this.sys.game.device as { os?: { android?: boolean } })?.os?.android) {
        this.scale.startFullscreen();
      }
      this.scene.start(SCENE_KEYS.LEVEL, { levelIndex: 0 });
    });

    const helpBtn = this.add
      .rectangle(width / 2, 200, 240, 55, 0x2ecc71)
      .setInteractive({ useHandCursor: true });
    this.add
      .text(width / 2, 200, "HOW TO PLAY", {
        fontSize: "20px",
        color: "#fff",
        fontFamily: FONT,
      })
      .setOrigin(0.5);
    helpBtn.on("pointerdown", () => this.showHowToPlay());

    this.add
      .text(width / 2, height - 90, "DEBUG: LEVEL SELECT", {
        fontSize: "12px",
        color: "#f1c40f",
        fontStyle: "bold",
        fontFamily: FONT,
      })
      .setOrigin(0.5);

    const levelBtnWidth = 90;
    const levelBtnHeight = 30;
    const spacing = 10;
    const startX = (width - (levelBtnWidth + spacing) * 5 + spacing) / 2 + levelBtnWidth / 2;
    LEVEL_DEFS.forEach((_level, i) => {
      const lx = startX + i * (levelBtnWidth + spacing);
      const ly = height - 50;
      const lbtn = this.add
        .rectangle(lx, ly, levelBtnWidth, levelBtnHeight, 0x2c3e50)
        .setInteractive({ useHandCursor: true })
        .setStrokeStyle(2, 0x3498db);
      this.add
        .text(lx, ly, `LVL ${i + 1}`, {
          fontSize: "12px",
          color: "#fff",
          fontFamily: FONT,
        })
        .setOrigin(0.5);
      lbtn.on("pointerdown", () => {
        this.scene.start(SCENE_KEYS.LEVEL, { levelIndex: i });
      });
    });
  }

  private showHowToPlay(): void {
    const { width, height } = this.scale;
    const overlay = this.add.container(0, 0).setDepth(100);
    const bg = this.add
      .rectangle(width / 2, height / 2, width, height, 0x000000, 0.95)
      .setInteractive();
    const frame = this.add
      .rectangle(width / 2, height / 2, 540, 280, 0x2c3e50)
      .setStrokeStyle(4, 0x3498db);
    const title = this.add
      .text(width / 2, 75, "MISSION BRIEFING", {
        fontSize: "24px",
        color: "#f1c40f",
        fontStyle: "bold",
        fontFamily: FONT,
      })
      .setOrigin(0.5);

    const desktopText = [
      "DESKTOP CONTROLS",
      "----------------",
      "• Move : A / D Keys",
      "• Jump : SPACE / UP / W",
      "• Toss : SHIFT KEY",
      "• Aura : E KEY",
    ].join("\n");
    const mobileText = [
      "MOBILE CONTROLS",
      "---------------",
      "• L/R : Move",
      "• Jump : Jump Btn",
      "• T Btn: Toss Toy",
      "• A Btn: Activate Aura",
    ].join("\n");
    const textStyle = {
      fontSize: "13px",
      color: "#fff",
      lineSpacing: 10,
      fontFamily: FONT,
    };
    overlay.add([
      bg,
      frame,
      title,
      this.add.text(width / 2 - 240, 110, desktopText, textStyle),
      this.add.text(width / 2 + 25, 110, mobileText, textStyle),
    ]);
    overlay.add(
      this.add
        .text(width / 2, 260, "GOAL: Collect Gifts & Reach the Drop-Off!", {
          fontSize: "14px",
          color: "#f1c40f",
          fontStyle: "bold",
          fontFamily: FONT,
        })
        .setOrigin(0.5)
    );
    overlay.add(
      this.add
        .text(width / 2, 315, "[ TAP ANYWHERE TO RETURN ]", {
          fontSize: "11px",
          color: "#666",
          fontFamily: FONT,
        })
        .setOrigin(0.5)
    );
    bg.on("pointerdown", () => overlay.destroy());
  }
}
