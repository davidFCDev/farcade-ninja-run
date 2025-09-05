// Clase base reutilizable para niveles. Las subclases deben implementar editorCreate()
// para construir el tilemap, layers, player (this.sprite_1) y checkpoint (this.sprite_45).

export default class BaseLevel extends Phaser.Scene {
  constructor(sceneKey) {
    super(sceneKey);
  }

  // Botón retro reutilizable con estilo pixel-art
  createRetroButton(x, y, label, onClick, options = {}) {
    const {
      width = 140,
      height = 36,
      fillColor = 0xffd24d, // dorado
      borderColor = 0x000000,
      shadowColor = 0x000000,
      textColor = "#000000",
      textStyle = {},
    } = options || {};

    const container = this.add.container(x, y);
    container.setScrollFactor(0);

    // Sombra desplazada (para efecto pixel)
    const shadow = this.add.rectangle(2, 2, width, height, shadowColor, 0.5);
    shadow.setOrigin(0.5);

    // Borde (rectángulo exterior) + relleno (rectángulo interior)
    const borderRect = this.add.rectangle(0, 0, width, height, borderColor, 1);
    borderRect.setOrigin(0.5);
    const inner = this.add.rectangle(0, 0, width - 6, height - 6, fillColor, 1);
    inner.setOrigin(0.5);

    const text = this.add.text(0, 0, label, {
      fontFamily: "Pixelify Sans",
      fontSize: "18px",
      color: textColor,
      stroke: "#000000",
      strokeThickness: 2,
      align: "center",
      ...textStyle,
    });
    text.setOrigin(0.5);

    container.add([shadow, borderRect, inner, text]);
    container.setSize(width, height);

    // Zona interactiva sobre el botón
    const zone = this.add.zone(0, 0, width, height).setOrigin(0.5);
    container.add(zone);
    zone.setInteractive({ useHandCursor: true });
    zone.on("pointerdown", () => onClick && onClick());
    zone.on("pointerover", () => inner.setFillStyle(0xfff06b, 1));
    zone.on("pointerout", () => inner.setFillStyle(fillColor, 1));

    return container;
  }

  // Hook: las subclases deben definir editorCreate()
  editorCreate() {
    throw new Error("editorCreate() must be implemented by subclass");
  }

  // create común: configura animaciones, variables, física, UI, colisiones y cámara
  create() {
    // Animaciones comunes (si no existen)
    if (!this.anims.exists("player_run")) {
      this.anims.create({
        key: "player_run",
        frames: this.anims.generateFrameNumbers("Run (32x32)", {
          start: 0,
          end: 11,
        }),
        frameRate: 10,
        repeat: -1,
      });
    }

    if (!this.anims.exists("player_idle")) {
      this.anims.create({
        key: "player_idle",
        frames: this.anims.generateFrameNumbers("Idle (32x32)", {
          start: 0,
          end: 10,
        }),
        frameRate: 8,
        repeat: -1,
      });
    }

    if (!this.anims.exists("player_hit")) {
      this.anims.create({
        key: "player_hit",
        frames: this.anims.generateFrameNumbers("Hit (32x32)", {
          start: 0,
          end: 6,
        }),
        frameRate: 10,
        repeat: 0,
      });
    }

    if (!this.anims.exists("banana")) {
      this.anims.create({
        key: "banana",
        frames: this.anims.generateFrameNumbers("Bananas", {
          start: 0,
          end: 16,
        }),
        frameRate: 12,
        repeat: -1,
      });
    }

    if (!this.anims.exists("strawberry")) {
      this.anims.create({
        key: "strawberry",
        frames: this.anims.generateFrameNumbers("Strawberry", {
          start: 0,
          end: 16,
        }),
        frameRate: 12,
        repeat: -1,
      });
    }

    if (!this.anims.exists("noflag_end")) {
      this.anims.create({
        key: "noflag_end",
        frames: this.anims.generateFrameNumbers(
          "Checkpoint (Flag Out) (64x64)",
          {
            start: 0,
            end: 25,
          }
        ),
        frameRate: 15,
        repeat: -1,
      });
    }

    if (!this.anims.exists("flag_end")) {
      this.anims.create({
        key: "flag_end",
        frames: this.anims.generateFrameNumbers(
          "Checkpoint (Flag Idle)(64x64)",
          {
            start: 0,
            end: 9,
          }
        ),
        frameRate: 8,
        repeat: -1,
      });
    }

    // Construcción específica del nivel
    this.editorCreate();

    // Referencia al tilemap principal para fijar límites de cámara/mundo
    this.tilemap =
      (this.superficiesLayer && this.superficiesLayer.tilemap) ||
      this.level ||
      this.level1 ||
      null;

    // Estado general
    this.gameStarted = false;
    this.gameRunning = false;
    this.gameSpeed = 200;
    this.onGround = true;
    this.jumpDuration = 500;
    this.score = 0;
    this.isHit = false;
    this.levelCompleted = false;
    this.checkpointActivated = false;

    // Vidas/UI
    this.lives = 3;
    this.maxLives = 3;
    this.hearts = [];

    // Referencias desde editorCreate()
    this.player = this.sprite_1;
    this.checkpoint = this.sprite_45;

    if (!this.player) {
      console.error("Error: No se pudo encontrar el sprite del jugador");
      return;
    }

    // Botón START para desbloquear audio
    this.createStartButton();

    // Física
    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(false);
    this.player.body.setGravityY(800);
    this.player.body.setBounce(0);
    this.player.body.setDragX(0);

    // Input
    this.cursors = this.input.keyboard.createCursorKeys();
    this.spaceKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );

    // Frutas + UI score y vidas
    this.setupFruitCollection();

    // Click/touch = saltar (y desbloquear audio)
    this.input.on("pointerdown", () => {
      if (this.sound.locked) this.sound.unlock();
      this.jump();
    });

    // Colisiones
    this.setupCollisions();

    // Cámara
    this.cameras.main.startFollow(this.player);
    if (this.tilemap) {
      const worldW = this.tilemap.widthInPixels;
      const worldH = this.tilemap.heightInPixels;
      this.cameras.main.setBounds(0, 0, worldW, worldH);
      if (this.physics && this.physics.world && this.physics.world.setBounds) {
        this.physics.world.setBounds(0, 0, worldW, worldH);
      }
    }
  }

  startCountdown() {
    this.player.play("player_idle");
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
    this.time.addEvent({
      delay: 1000,
      callback: () => {
        count--;
        if (count > 0) this.countdownText.setText(count.toString());
        else if (count === 0) this.countdownText.setText("¡GO!");
        else {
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
    this.player.setTexture("Run (32x32)", 0);
    this.player.play("player_run");
    this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
    this.cameras.main.setFollowOffset(0, 0);

    this.physics.world.on("worldstep", () => {
      if (this.player && this.gameRunning) {
        this.player.body.setVelocityX(this.gameSpeed);
        this.checkCollisions();
      }
    });
  }

  setupCollisions() {
    if (this.superficiesLayer) {
      this.superficiesLayer.setCollisionByProperty({ collision: true });
      this.superficiesLayer.setCollisionByProperty({ dead: true });
      this.physics.add.collider(
        this.player,
        this.superficiesLayer,
        (player, tile) => {
          if (tile.properties && tile.properties.dead) this.playerHit();
        }
      );
    } else {
      console.error("Superficies layer not found for collision setup");
    }
  }

  setupFruitCollection() {
    this.fruits = this.physics.add.group();
    this.children.list.forEach((child) => {
      if (
        child.texture &&
        (child.texture.key === "Bananas" || child.texture.key === "Strawberry")
      ) {
        this.physics.add.existing(child);
        child.body.setImmovable(true);
        this.fruits.add(child);
      }
    });

    this.physics.add.overlap(this.player, this.fruits, (player, fruit) => {
      this.collectFruit(fruit);
    });

    this.createScoreDOM();
    this.createHeartsUI();
  }

  createScoreDOM() {
    this.scoreElement = document.createElement("div");
    this.scoreElement.id = "game-score";
    this.scoreElement.textContent = "Score: 0";
    this.scoreElement.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      font-family: 'Pixelify Sans', monospace;
      font-size: 24px;
      color: #ffffff;
      text-shadow: 2px 2px 0px #000, -2px -2px 0px #000, 2px -2px 0px #000, -2px 2px 0px #000;
      z-index: 1000;
      pointer-events: none;
      font-weight: bold;
    `;
    document.body.appendChild(this.scoreElement);
  }

  updateScoreDOM() {
    if (this.scoreElement)
      this.scoreElement.textContent = `Score: ${this.score}`;
  }

  destroyScoreDOM() {
    if (this.scoreElement && this.scoreElement.parentNode) {
      this.scoreElement.parentNode.removeChild(this.scoreElement);
      this.scoreElement = null;
    }
  }

  createHeartsUI() {
    this.heartsContainer = document.createElement("div");
    this.heartsContainer.id = "hearts-container";
    this.heartsContainer.style.cssText = `
      position: fixed;
      top: 60px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 5px;
      z-index: 1000;
      pointer-events: none;
    `;
    for (let i = 0; i < this.maxLives; i++) {
      const heart = document.createElement("div");
      heart.style.cssText = `
        width: 32px;
        height: 32px;
        background-image: url('assets/Other/Pixel Heart Sprite Sheet 16x16.png');
        background-size: 96px 32px;
        background-position: 0px 0px;
        image-rendering: pixelated;
        background-repeat: no-repeat;
      `;
      this.heartsContainer.appendChild(heart);
      this.hearts.push(heart);
    }
    document.body.appendChild(this.heartsContainer);
  }

  updateHeartsUI() {
    for (let i = 0; i < this.maxLives; i++) {
      const heart = this.hearts[i];
      if (i < this.lives) heart.style.backgroundPosition = "0px 0px";
      else heart.style.backgroundPosition = "-64px 0px";
    }
  }

  destroyHeartsUI() {
    if (this.heartsContainer && this.heartsContainer.parentNode) {
      this.heartsContainer.parentNode.removeChild(this.heartsContainer);
      this.heartsContainer = null;
      this.hearts = [];
    }
  }

  collectFruit(fruit) {
    try {
      if (this.sound.locked) this.sound.unlock();
      if (this.cache.audio.exists("coin"))
        this.sound.play("coin", { volume: 0.02 });
    } catch {}
    this.score += 10;
    this.updateScoreDOM();

    // Desactivar inmediatamente para evitar múltiples overlaps
    if (fruit.body) fruit.body.enable = false;
    fruit.disableInteractive && fruit.disableInteractive();

    const fxX = fruit.x;
    const fxY = fruit.y;

    this.tweens.add({
      targets: fruit,
      scaleX: 0,
      scaleY: 0,
      alpha: 0,
      duration: 150,
      onComplete: () => {
        fruit.destroy();
        // Efecto de recogida: animación 'collect' justo después de desaparecer
        if (this.anims && this.anims.exists("collect")) {
          const fx = this.add.sprite(fxX, fxY);
          fx.setDepth(9999);
          fx.anims.play({ key: "collect", repeat: 0 });
          fx.on("animationcomplete", () => fx.destroy());
        } else {
          // eslint-disable-next-line no-console
          console.warn("Animación 'collect' no encontrada.");
        }
      },
    });
  }

  jump() {
    if (!this.gameRunning || !this.player) return;
    try {
      if (this.sound.locked) this.sound.unlock();
      if (this.cache.audio.exists("jump"))
        this.sound.play("jump", { volume: 0.2 });
    } catch {}

    this.player.setTexture("Double Jump (32x32)", 0);
    if (this.onGround) {
      this.player.body.setGravityY(-800);
      this.player.body.setVelocityY(-400);
    } else {
      this.player.body.setGravityY(800);
      this.player.body.setVelocityY(400);
    }
    this.player.body.setVelocityX(this.gameSpeed);
    this.onGround = !this.onGround;
    const targetRotation = this.onGround ? 0 : Math.PI;
    this.tweens.add({
      targets: this.player,
      rotation: targetRotation,
      duration: this.jumpDuration,
      ease: "Sine.easeInOut",
      onComplete: () => {
        this.time.delayedCall(50, () => {
          if (this.player) {
            this.player.setTexture("Run (32x32)", 0);
            this.player.play("player_run");
          }
        });
      },
    });
  }

  checkCollisions() {
    if (!this.player || !this.superficiesLayer) return;
    const playerTileX = Math.floor(this.player.x / 16);
    const playerTileY = Math.floor(this.player.y / 16);
    for (let x = playerTileX - 1; x <= playerTileX + 1; x++) {
      for (let y = playerTileY - 1; y <= playerTileY + 1; y++) {
        const tile = this.superficiesLayer.getTileAt(x, y);
        if (tile && tile.properties) {
          const tileBounds = {
            x: tile.x * 16,
            y: tile.y * 16,
            width: 16,
            height: 16,
          };
          const playerBounds = this.player.getBounds();
          if (
            tile.properties.dead &&
            Phaser.Geom.Rectangle.Overlaps(tileBounds, playerBounds)
          ) {
            this.playerHit();
            return;
          }
        }
      }
    }
  }

  playerHit() {
    if (!this.gameRunning || this.isHit) return;
    this.isHit = true;
    this.gameRunning = false;
    this.playHurtSound();
    this.player.body.setVelocity(0, 0);
    this.player.play("player_hit");
    this.tweens.killAll();
    this.lives--;
    this.updateHeartsUI();
    this.time.delayedCall(1000, () => {
      if (this.lives <= 0) this.gameOver();
      else this.restartLevel();
    });
  }

  restartLevel() {
    this.respawnPlayer();
  }

  respawnPlayer() {
    this.isHit = false;
    this.gameRunning = true;
    this.player.setPosition(192, 224);
    this.player.body.setVelocity(0, 0);
    this.onGround = true;
    this.player.setFlipY(false);
    this.player.setFlipX(false);
    this.player.setRotation(0);
    this.player.setScale(1, 1);
    this.player.body.setGravityY(800);
    this.tweens.killTweensOf(this.player);
    this.player.stop();
    this.player.play("player_run");
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
  }

  gameOver() {
    this.gameRunning = false;
    this.player.body.setVelocity(0, 0);
    this.player.stop();
    this.tweens.killAll();
    if (this.backgroundMusic && this.backgroundMusic.isPlaying)
      this.backgroundMusic.stop();

    // Oscurecer fondo
    this.gameOverOverlay = this.add.rectangle(
      this.cameras.main.centerX,
      this.cameras.main.centerY,
      this.cameras.main.width,
      this.cameras.main.height,
      0x000000,
      0.8
    );
    this.gameOverOverlay.setScrollFactor(0);

    // Sin título, solo botón (idéntico a START) según solicitud

    // Botón Restart (idéntico a START pero rojizo)
    this.restartButton = this.createRetroButton(
      this.cameras.main.centerX,
      this.cameras.main.centerY + 0,
      "RESTART",
      () => {
        this.lives = this.maxLives;
        this.destroyScoreDOM();
        this.destroyHeartsUI();
        this.scene.restart();
      },
      {
        width: 140,
        height: 36,
        fillColor: 0xff6b6b, // rojizo
        borderColor: 0x000000,
        textColor: "#000000",
      }
    );
  }

  update() {
    if (this.startButtonVisible) {
      if (Phaser.Input.Keyboard.JustDown(this.spaceKey))
        this.startButtonClicked();
      return;
    }
    this.checkLevelCompletion();
    if (!this.gameRunning) return;
    if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
      if (this.sound.locked) this.sound.unlock();
      this.jump();
    }
    if (this.gameStarted) this.cameras.main.scrollX = this.player.x - 200;
  }

  createStartButton() {
    this.physics.pause();
    this.startButtonVisible = true;
    this.startButton = this.createRetroButton(
      this.cameras.main.centerX,
      this.cameras.main.centerY,
      "START",
      () => this.startButtonClicked(),
      {
        width: 140,
        height: 36,
        fillColor: 0xffd24d,
        borderColor: 0x000000,
        textColor: "#000000",
      }
    );
  }

  startButtonClicked() {
    if (!this.startButtonVisible) return;
    this.startButtonVisible = false;
    if (this.sound.locked) this.sound.unlock();
    this.startBackgroundMusic();
    if (this.startButton) this.startButton.destroy();
    this.physics.resume();
    this.startCountdown();
  }

  startBackgroundMusic() {
    try {
      if (this.backgroundMusic && this.backgroundMusic.isPlaying) return;
      if (this.cache.audio.exists("backgroundMusic")) {
        if (this.backgroundMusic && this.backgroundMusic.isPlaying)
          this.backgroundMusic.stop();
        this.backgroundMusic = this.sound.play("backgroundMusic", {
          volume: 0.25,
          loop: true,
        });
      }
    } catch {}
  }

  playHurtSound() {
    try {
      if (this.sound.locked) this.sound.unlock();
      if (this.cache.audio.exists("hurt"))
        this.sound.play("hurt", { volume: 0.3 });
    } catch {}
  }

  checkLevelCompletion() {
    if (this.levelCompleted || !this.player || !this.checkpoint) return;
    const playerX = this.player.x;
    const checkpointX = this.checkpoint.x;
    if (playerX >= checkpointX && !this.checkpointActivated)
      this.activateCheckpoint();
    if (
      playerX >= checkpointX + 25 &&
      this.checkpointActivated &&
      !this.levelCompleted
    )
      this.stopPlayer();
  }

  activateCheckpoint() {
    if (this.checkpointActivated) return;
    this.checkpointActivated = true;
    this.checkpoint.stop();
    this.checkpoint.play("noflag_end");
    this.checkpoint.once("animationcomplete-noflag_end", () => {
      this.checkpoint.play("flag_end", true);
    });
  }

  stopPlayer() {
    this.gameRunning = false;
    this.player.body.setVelocity(0, 0);
    this.player.play("player_idle");
    this.completeLevel();
  }

  completeLevel() {
    if (this.levelCompleted) return;
    this.levelCompleted = true;
    this.showNextLevelScreen();
  }

  showNextLevelScreen() {
    if (this.backgroundMusic && this.backgroundMusic.isPlaying)
      this.backgroundMusic.stop();
    this.nextLevelOverlay = this.add.rectangle(
      this.cameras.main.centerX,
      this.cameras.main.centerY,
      this.cameras.main.width,
      this.cameras.main.height,
      0x000000,
      0.8
    );
    this.nextLevelOverlay.setScrollFactor(0);
    this.nextLevelButton = this.createRetroButton(
      this.cameras.main.centerX,
      this.cameras.main.centerY,
      "NEXT LEVEL",
      () => this.goToNextLevel(),
      {
        width: 140,
        height: 36,
        fillColor: 0xffd24d, // idéntico al START
        borderColor: 0x000000,
        textColor: "#000000",
      }
    );
  }

  goToNextLevel() {
    this.scene.restart();
  }

  destroy() {
    if (this.backgroundMusic && this.backgroundMusic.isPlaying)
      this.backgroundMusic.stop();
    this.destroyScoreDOM();
    this.destroyHeartsUI();
    super.destroy && super.destroy();
  }
}
