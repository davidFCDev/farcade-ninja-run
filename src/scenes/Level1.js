// You can write more code here

/* START OF COMPILED CODE */

import BaseLevel from "./BaseLevel.js";

class Level1 extends BaseLevel {
  constructor() {
    super("Level1");

    /* START-USER-CTR-CODE */
    // Write your code here.
    /* END-USER-CTR-CODE */
  }

  /** @returns {void} */
  editorCreate() {
    // level1
    const level1 = this.add.tilemap("level1");
    level1.addTilesetImage("Idle", "Idle");
    level1.addTilesetImage("Yellow", "Yellow");
    level1.addTilesetImage("Yellow", "Yellow");
    level1.addTilesetImage("Terrain (16x16)", "Terrain (16x16)");

    // level
    const level = this.add.tilemap("level1");
    level.addTilesetImage("Idle", "Idle");
    level.addTilesetImage("Yellow", "Yellow");
    level.addTilesetImage("Yellow", "Yellow");
    level.addTilesetImage("Terrain (16x16)", "Terrain (16x16)");

    // fondo_1 (alineado al origen, sin offset vertical)
    level1.createLayer("Fondo", ["Yellow"], 0, 0);

    // superficies_1
    this.superficiesLayer = level.createLayer(
      "Superficies",
      ["Terrain (16x16)", "Idle"],
      0,
      0
    );

    // sprite_1
    this.sprite_1 = this.add.sprite(192, 224, "Run (32x32)", 0);
    this.sprite_1.play("player_run");

    // sprite_2
    const sprite_2 = this.add.sprite(400, 224, "Bananas", 0);
    sprite_2.play("banana");

    // sprite
    const sprite = this.add.sprite(368, 224, "Bananas", 0);
    sprite.play("banana");

    // sprite_4
    const sprite_4 = this.add.sprite(576, 224, "Bananas", 0);
    sprite_4.play("banana");

    // sprite_5
    const sprite_5 = this.add.sprite(608, 224, "Bananas", 0);
    sprite_5.play("banana");

    // sprite_6
    const sprite_6 = this.add.sprite(640, 224, "Bananas", 0);
    sprite_6.play("banana");

    // sprite_7
    const sprite_7 = this.add.sprite(960, 64, "Bananas", 0);
    sprite_7.play("banana");

    // sprite_8
    const sprite_8 = this.add.sprite(1008, 64, "Bananas", 0);
    sprite_8.play("banana");

    // sprite_9
    const sprite_9 = this.add.sprite(1216, 64, "Bananas", 0);
    sprite_9.play("banana");

    // sprite_10
    const sprite_10 = this.add.sprite(1264, 64, "Bananas", 0);
    sprite_10.play("banana");

    // sprite_13
    const sprite_13 = this.add.sprite(720, 160, "Strawberry", 0);
    sprite_13.play("strawberry");

    // sprite_14
    const sprite_14 = this.add.sprite(896, 128, "Strawberry", 0);
    sprite_14.play("strawberry");

    // sprite_15
    const sprite_15 = this.add.sprite(1056, 128, "Strawberry", 0);
    sprite_15.play("strawberry");

    // sprite_16
    const sprite_16 = this.add.sprite(1168, 128, "Strawberry", 0);
    sprite_16.play("strawberry");

    // sprite_17
    const sprite_17 = this.add.sprite(1296, 128, "Strawberry", 0);
    sprite_17.play("strawberry");

    // sprite_18
    const sprite_18 = this.add.sprite(1360, 192, "Bananas", 0);
    sprite_18.play("banana");

    // sprite_19
    const sprite_19 = this.add.sprite(1328, 192, "Bananas", 0);
    sprite_19.play("banana");

    // sprite_20
    const sprite_20 = this.add.sprite(1520, 224, "Bananas", 0);
    sprite_20.play("banana");

    // sprite_21
    const sprite_21 = this.add.sprite(1488, 224, "Bananas", 0);
    sprite_21.play("banana");

    // sprite_22
    const sprite_22 = this.add.sprite(1744, 96, "Bananas", 0);
    sprite_22.play("banana");

    // sprite_23
    const sprite_23 = this.add.sprite(1968, 96, "Bananas", 0);
    sprite_23.play("banana");

    // sprite_24
    const sprite_24 = this.add.sprite(2000, 96, "Bananas", 0);
    sprite_24.play("banana");

    // sprite_25
    const sprite_25 = this.add.sprite(1696, 96, "Bananas", 0);
    sprite_25.play("banana");

    // sprite_26
    const sprite_26 = this.add.sprite(1840, 160, "Strawberry", 0);
    sprite_26.play("strawberry");

    // sprite_28
    const sprite_28 = this.add.sprite(1632, 160, "Strawberry", 0);
    sprite_28.play("strawberry");

    // sprite_29
    const sprite_29 = this.add.sprite(1936, 160, "Strawberry", 0);
    sprite_29.play("strawberry");

    // sprite_30
    const sprite_30 = this.add.sprite(2224, 160, "Strawberry", 0);
    sprite_30.play("strawberry");

    // sprite_31
    const sprite_31 = this.add.sprite(2336, 160, "Strawberry", 0);
    sprite_31.play("strawberry");

    // sprite_32
    const sprite_32 = this.add.sprite(2096, 160, "Strawberry", 0);
    sprite_32.play("strawberry");

    // sprite_33
    const sprite_33 = this.add.sprite(2464, 160, "Strawberry", 0);
    sprite_33.play("strawberry");

    // sprite_34
    const sprite_34 = this.add.sprite(2576, 160, "Strawberry", 0);
    sprite_34.play("strawberry");

    // sprite_35
    const sprite_35 = this.add.sprite(2688, 160, "Strawberry", 0);
    sprite_35.play("strawberry");

    // sprite_36
    const sprite_36 = this.add.sprite(2848, 160, "Strawberry", 0);
    sprite_36.play("strawberry");

    // sprite_37
    const sprite_37 = this.add.sprite(2256, 96, "Bananas", 0);
    sprite_37.play("banana");

    // sprite_38
    const sprite_38 = this.add.sprite(2304, 96, "Bananas", 0);
    sprite_38.play("banana");

    // sprite_39
    const sprite_39 = this.add.sprite(2496, 96, "Bananas", 0);
    sprite_39.play("banana");

    // sprite_40
    const sprite_40 = this.add.sprite(2544, 96, "Bananas", 0);
    sprite_40.play("banana");

    // sprite_41
    const sprite_41 = this.add.sprite(2736, 96, "Bananas", 0);
    sprite_41.play("banana");

    // sprite_42
    const sprite_42 = this.add.sprite(2784, 96, "Bananas", 0);
    sprite_42.play("banana");

    // sprite_43
    const sprite_43 = this.add.sprite(3008, 224, "Bananas", 0);
    sprite_43.play("banana");

    // sprite_44
    const sprite_44 = this.add.sprite(3040, 224, "Bananas", 0);
    sprite_44.play("banana");

    // sprite_45
    this.sprite_45 = this.add.sprite(
      3120,
      208,
      "Checkpoint (Flag Out) (64x64)",
      0
    );
    // No reproducir animación aún, se mantiene en frame 0

    this.level1 = level1;
    this.level = level;

    this.events.emit("scene-awake");
  }

  /** @type {Phaser.Tilemaps.Tilemap} */
  level1;
  /** @type {Phaser.Tilemaps.Tilemap} */
  level;

  /* START-USER-CODE */

  // Write your code here

  // Hereda create() de BaseLevel

  startCountdown() {
    this.player.play("player_idle");

    // Mostrar texto de cuenta atrás
    this.countdownText = this.add
      .text(this.player.x, this.player.y - 50, "3", {
        fontFamily: "Pixelify Sans",
        fontSize: "28px",
        fill: "#fff",
        stroke: "#000",
        strokeThickness: 4,
      })
      .setOrigin(0.5);

    let count = 3;
    const countdownTimer = this.time.addEvent({
      delay: 1000,
      callback: () => {
        count--;
        if (count > 0) {
          this.countdownText.setText(count.toString());
        } else if (count === 0) {
          this.countdownText.setText("¡GO!");
        } else {
          this.countdownText.destroy();
          this.startGame();
        }
      },
      repeat: 3,
    });
  }

  startGame() {
    this.gameRunning = true;
    this.player.body.setVelocityX(this.gameSpeed);

    // Cambiar a animación de correr
    this.player.setTexture("Run (32x32)", 0);
    this.player.play("player_run");

    // Configurar la cámara para seguir al jugador más suavemente
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.cameras.main.setFollowOffset(0, 0);

    // El audio se probará después de la interacción del usuario
    // this.testAudio();

    // Mantener velocidad horizontal constante
    this.physics.world.on("worldstep", () => {
      if (this.player && this.gameRunning) {
        // Siempre mantener velocidad horizontal, independientemente del salto
        this.player.body.setVelocityX(this.gameSpeed);

        // Verificar colisiones
        this.checkCollisions();
      }
    });
  }

  // testAudio heredado si se necesitara

  // setupCollisions heredado

  // setupFruitCollection heredado

  // createScoreDOM heredado

  // updateScoreDOM heredado

  // destroyScoreDOM heredado

  // createHeartsUI heredado

  // updateHeartsUI heredado

  // destroyHeartsUI heredado

  // collectFruit heredado

  // jump heredado

  // checkCollisions heredado

  // playerHit heredado

  // restartLevel heredado

  // respawnPlayer heredado

  // gameOver heredado

  // update heredado

  // createStartButton heredado

  // startButtonClicked heredado

  // startBackgroundMusic heredado

  // playHurtSound heredado

  // checkLevelCompletion heredado

  // activateCheckpoint heredado

  // stopPlayer heredado

  // completeLevel heredado

  // showNextLevelScreen heredado

  // goToNextLevel heredado

  // destroy heredado

  /* END-USER-CODE */
}

/* END OF COMPILED CODE */

// Make Level1 available globally
globalThis.Level1 = Level1;

// You can write more code here
