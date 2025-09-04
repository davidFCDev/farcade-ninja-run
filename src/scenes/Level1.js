// You can write more code here

/* START OF COMPILED CODE */

class Level1 extends Phaser.Scene {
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

    // fondo_1
    level1.createLayer("Fondo", ["Yellow"], 0, -16);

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

  create() {
    // Crear animaciones del player solo si no existen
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

    // Crear animación de hit
    if (!this.anims.exists("player_hit")) {
      this.anims.create({
        key: "player_hit",
        frames: this.anims.generateFrameNumbers("Hit (32x32)", {
          start: 0,
          end: 6,
        }),
        frameRate: 10,
        repeat: 0, // Solo una vez
      });
    }

    // Verificar si la textura de salto existe y crear animación
    // No necesitamos crear animación para el salto, solo usaremos el frame estático

    // Crear animación de las bananas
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

    // Crear animación de las fresas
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

    // Crear animación del checkpoint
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

    // Crear animación de checkpoint con bandera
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

    this.editorCreate();

    // Configurar variables del juego
    this.gameStarted = false;
    this.gameRunning = false;
    this.gameSpeed = 200; // Velocidad de movimiento automático
    this.onGround = true; // true = suelo, false = techo
    this.jumpDuration = 500; // Duración del salto en ms
    this.score = 0; // Sistema de puntuación
    this.isHit = false; // Control de estado de golpe
    this.levelCompleted = false; // Control de nivel completado
    this.checkpointActivated = false; // Control de checkpoint activado

    // Sistema de vidas
    this.lives = 3; // Número de vidas
    this.maxLives = 3; // Máximo de vidas
    this.hearts = []; // Array para los sprites de corazones

    // Obtener referencia al jugador desde editorCreate
    this.player = this.sprite_1;

    // Obtener referencia al checkpoint desde editorCreate
    this.checkpoint = this.sprite_45;

    // Verificar que las referencias estén correctas
    console.log("Player reference:", this.player);
    console.log("Checkpoint reference:", this.checkpoint);
    if (this.checkpoint) {
      console.log("Checkpoint position:", this.checkpoint.x, this.checkpoint.y);
    }

    // La capa de superficies ya está guardada desde editorCreate

    // Verificar que el jugador existe
    if (!this.player) {
      console.error("Error: No se pudo encontrar el sprite del jugador");
      return;
    }

    // Crear botón de inicio para desbloquear audio
    this.createStartButton();

    // Debug: Verificar qué sonidos están disponibles
    console.log("Available audio keys:", this.cache.audio.keys);
    console.log("Coin sound exists:", this.cache.audio.exists("coin"));
    console.log("Jump sound exists:", this.cache.audio.exists("jump"));
    console.log("Hurt sound exists:", this.cache.audio.exists("hurt"));
    console.log(
      "Background music exists:",
      this.cache.audio.exists("backgroundMusic")
    );

    // Debug: Verificar si el audio está habilitado
    console.log("Sound manager locked:", this.sound.locked);
    console.log("Sound manager mute:", this.sound.mute);

    // Intentar desbloquear el audio
    if (this.sound.locked) {
      console.log("Audio is locked, will unlock on first user interaction");
    }

    // Configurar física para el jugador
    this.physics.add.existing(this.player);
    this.player.body.setCollideWorldBounds(false); // No usar límites del mundo
    this.player.body.setGravityY(800); // Empezar con gravedad normal (hacia abajo)
    this.player.body.setBounce(0); // Sin rebote
    this.player.body.setDragX(0); // Sin fricción horizontal

    // Configurar controles
    this.cursors = this.input.keyboard.createCursorKeys();
    this.spaceKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE
    );

    // Crear grupo para las frutas y configurar recolección
    this.setupFruitCollection();

    // Control táctil para móviles - usar arrow function para mantener el contexto
    this.input.on("pointerdown", () => {
      // Asegurar que el audio esté desbloqueado en la primera interacción
      if (this.sound.locked) {
        console.log("Unlocking audio on first interaction");
        this.sound.unlock();
      }

      this.jump();
    });

    // Configurar colisiones con el tilemap
    this.setupCollisions();

    // Configurar cámara para seguir al jugador
    this.cameras.main.startFollow(this.player);
    if (this.tilemap) {
      this.cameras.main.setBounds(
        0,
        0,
        this.tilemap.widthInPixels,
        this.tilemap.heightInPixels
      );
    }

    // La cuenta atrás se iniciará cuando el usuario presione el botón START
    // this.startCountdown();
  }

  startCountdown() {
    this.player.play("player_idle");

    // Mostrar texto de cuenta atrás
    this.countdownText = this.add
      .text(this.player.x, this.player.y - 50, "3", {
        fontFamily: "Pixelify Sans",
        fontSize: "48px",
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

  testAudio() {
    console.log("=== TESTING AUDIO ===");
    console.log("Sound manager state:");
    console.log("- Locked:", this.sound.locked);
    console.log("- Muted:", this.sound.mute);
    console.log("- Volume:", this.sound.volume);

    // Intentar reproducir un sonido de prueba después de un pequeño delay
    this.time.delayedCall(500, () => {
      if (this.cache.audio.exists("jump")) {
        console.log("Attempting to play test jump sound...");
        try {
          const testSound = this.sound.play("jump", { volume: 0.1 });
          console.log("Test sound result:", testSound);
        } catch (error) {
          console.error("Test sound error:", error);
        }
      }
    });
  }

  setupCollisions() {
    // Configurar colisiones físicas con el tilemap
    if (this.superficiesLayer) {
      // Configurar colisiones con tiles que tienen collision=true OR dead=true
      this.superficiesLayer.setCollisionByProperty({ collision: true });
      this.superficiesLayer.setCollisionByProperty({ dead: true });

      // Añadir colisión física entre el jugador y la capa de superficies
      this.physics.add.collider(
        this.player,
        this.superficiesLayer,
        (player, tile) => {
          // Verificar si es un spike (dead=true)
          if (tile.properties && tile.properties.dead) {
            this.playerHit();
          }
        }
      );
    } else {
      console.error("Superficies layer not found for collision setup");
    }
  }

  setupFruitCollection() {
    // Crear grupo para las frutas
    this.fruits = this.physics.add.group();

    // Buscar todos los sprites de frutas en la escena y añadirlos al grupo
    this.children.list.forEach((child) => {
      if (
        child.texture &&
        (child.texture.key === "Bananas" || child.texture.key === "Strawberry")
      ) {
        // Añadir física al sprite de fruta
        this.physics.add.existing(child);
        child.body.setImmovable(true);

        // Añadir al grupo de frutas
        this.fruits.add(child);
      }
    });

    // Configurar overlap (no colisión física, solo detección)
    this.physics.add.overlap(this.player, this.fruits, (player, fruit) => {
      this.collectFruit(fruit);
    });

    // Crear texto de puntuación fuera del canvas como elemento DOM
    this.createScoreDOM();

    // Crear sistema de vidas con corazones
    this.createHeartsUI();
  }

  createScoreDOM() {
    // Crear elemento DOM para el score fuera del canvas
    this.scoreElement = document.createElement("div");
    this.scoreElement.id = "game-score";
    this.scoreElement.textContent = "Score: 0";

    // Aplicar estilos CSS
    this.scoreElement.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      font-family: 'Pixelify Sans', monospace;
      font-size: 24px;
      color: #FFD700;
      text-shadow: 2px 2px 0px #000, -2px -2px 0px #000, 2px -2px 0px #000, -2px 2px 0px #000;
      z-index: 1000;
      pointer-events: none;
      font-weight: bold;
    `;

    // Añadir al DOM
    document.body.appendChild(this.scoreElement);
  }

  updateScoreDOM() {
    if (this.scoreElement) {
      this.scoreElement.textContent = `Score: ${this.score}`;
    }
  }

  destroyScoreDOM() {
    if (this.scoreElement && this.scoreElement.parentNode) {
      this.scoreElement.parentNode.removeChild(this.scoreElement);
      this.scoreElement = null;
    }
  }

  createHeartsUI() {
    // Crear contenedor para los corazones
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

    // Crear los 3 corazones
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
      if (i < this.lives) {
        // Corazón lleno (frame 0) - primer corazón de 16x16
        heart.style.backgroundPosition = "0px 0px";
      } else {
        // Corazón vacío (frame 2) - tercer corazón de 16x16
        heart.style.backgroundPosition = "-64px 0px";
      }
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
    // Reproducir sonido de coin si existe
    try {
      // Intentar desbloquear audio si es necesario
      if (this.sound.locked) {
        this.sound.unlock();
      }

      if (this.cache.audio.exists("coin")) {
        const coinSound = this.sound.play("coin", { volume: 0.02 });
        console.log("Coin sound played:", coinSound);
      } else {
        console.warn("Coin sound not found in cache");
      }
    } catch (error) {
      console.error("Error playing coin sound:", error);
    }

    // Incrementar puntuación
    this.score += 10;
    this.updateScoreDOM();

    // Hacer desaparecer la fruta con efecto
    this.tweens.add({
      targets: fruit,
      scaleX: 0,
      scaleY: 0,
      alpha: 0,
      duration: 200,
      onComplete: () => {
        fruit.destroy();
      },
    });
  }

  jump() {
    if (!this.gameRunning) return;

    // Verificar que el jugador existe
    if (!this.player) {
      console.error("Jump error - Player not found");
      return;
    }

    // Reproducir sonido de salto si existe
    try {
      // Intentar desbloquear audio si es necesario
      if (this.sound.locked) {
        console.log("Unlocking audio for jump sound");
        this.sound.unlock();
      }

      console.log(
        "Audio state - Locked:",
        this.sound.locked,
        "Muted:",
        this.sound.mute
      );

      if (this.cache.audio.exists("jump")) {
        console.log("Jump sound cache verified. Attempting to play...");
        const jumpSound = this.sound.play("jump", { volume: 0.2 });
        console.log("Jump sound played:", jumpSound);
        console.log(
          "Jump sound state:",
          jumpSound ? jumpSound.isPlaying : "sound object null"
        );
      } else {
        console.warn("Jump sound not found in cache");
      }
    } catch (error) {
      console.error("Error playing jump sound:", error);
    }

    // Cambiar a la textura estática de double jump (frame 0)
    this.player.setTexture("Double Jump (32x32)", 0);

    // Cambiar la gravedad según la superficie actual
    if (this.onGround) {
      // Saltar hacia el techo - gravedad inversa temporalmente
      this.player.body.setGravityY(-800);
      this.player.body.setVelocityY(-400); // Impulso hacia arriba
    } else {
      // Saltar hacia el suelo - gravedad normal
      this.player.body.setGravityY(800);
      this.player.body.setVelocityY(400); // Impulso hacia abajo
    }

    // Mantener velocidad horizontal durante el salto
    this.player.body.setVelocityX(this.gameSpeed);

    // Cambiar inmediatamente el estado onGround
    this.onGround = !this.onGround;

    // Rotar el jugador (180 grados cuando está en el techo)
    const targetRotation = this.onGround ? 0 : Math.PI;

    // Usar tween solo para la rotación
    this.tweens.add({
      targets: this.player,
      rotation: targetRotation,
      duration: this.jumpDuration,
      ease: "Sine.easeInOut",
      onComplete: () => {
        // Volver a la animación de correr con una pequeña pausa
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

    // Obtener la posición del jugador en tiles (con más precisión)
    const playerTileX = Math.floor(this.player.x / 16);
    const playerTileY = Math.floor(this.player.y / 16);

    // Verificar tiles alrededor del jugador para colisiones más precisas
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

          // Debug: Verificar qué tiles están siendo detectados
          if (tile.properties.dead) {
            console.log(
              "SPIKE TILE FOUND at:",
              x,
              y,
              "Properties:",
              tile.properties
            );
          }

          // Verificar spikes (game over) - con detección más sensible
          if (
            tile.properties.dead &&
            Phaser.Geom.Rectangle.Overlaps(tileBounds, playerBounds)
          ) {
            this.playerHit();
            return; // Salir inmediatamente para evitar múltiples detecciones
          }

          // Verificar colisiones con tiles sólidos
          if (
            tile.properties.collision &&
            Phaser.Geom.Rectangle.Overlaps(tileBounds, playerBounds)
          ) {
            // Collision detected
          }
        }
      }
    }
  }

  playerHit() {
    // Evitar múltiples hits
    if (!this.gameRunning || this.isHit) return;

    this.isHit = true;
    this.gameRunning = false;

    // Reproducir sonido de hurt
    this.playHurtSound();

    // Detener el movimiento del jugador
    this.player.body.setVelocity(0, 0);

    // Reproducir animación de hit
    this.player.play("player_hit");

    // Detener tweens activos
    this.tweens.killAll();

    // Perder una vida
    this.lives--;
    this.updateHeartsUI();

    console.log(`Player hit! Lives remaining: ${this.lives}`);

    // Esperar 1 segundo y decidir qué hacer
    this.time.delayedCall(1000, () => {
      if (this.lives <= 0) {
        // Game Over
        this.gameOver();
      } else {
        // Reiniciar nivel pero manteniendo vidas
        this.restartLevel();
      }
    });
  }

  restartLevel() {
    console.log("Restarting level with remaining lives:", this.lives);

    // NO limpiar UI ni reiniciar escena, solo resetear jugador
    this.respawnPlayer();
  }

  respawnPlayer() {
    console.log("Respawning player...");

    // Resetear estado del jugador
    this.isHit = false;
    this.gameRunning = true;

    // Mover jugador a posición inicial
    this.player.setPosition(192, 224);
    this.player.body.setVelocity(0, 0);

    // IMPORTANTE: Resetear completamente la orientación y rotación
    this.onGround = true;
    this.player.setFlipY(false); // No voltear verticalmente
    this.player.setFlipX(false); // No voltear horizontalmente
    this.player.setRotation(0); // Sin rotación
    this.player.setScale(1, 1); // Escala normal

    // Resetear gravedad al estado inicial (hacia abajo)
    this.player.body.setGravityY(800);

    // Detener cualquier tween de salto activo
    this.tweens.killTweensOf(this.player);

    // Detener cualquier animación anterior y iniciar animación de correr
    this.player.stop();
    this.player.play("player_run");

    // Resetear cámara para seguir al jugador
    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);

    console.log(
      "Player respawned successfully at ground level with normal posture"
    );
  }

  gameOver() {
    console.log("GAME OVER - No lives remaining");
    this.gameRunning = false;
    this.player.body.setVelocity(0, 0);

    // Detener todas las animaciones y tweens
    this.player.stop();
    this.tweens.killAll();

    // Mostrar mensaje de Game Over
    this.add
      .text(
        this.cameras.main.centerX,
        this.cameras.main.centerY,
        "GAME OVER\nPresiona SPACE para reiniciar",
        {
          fontSize: "32px",
          fill: "#ff0000",
          fontFamily: "Pixelify Sans",
          stroke: "#000000",
          strokeThickness: 4,
          align: "center",
        }
      )
      .setOrigin(0.5)
      .setScrollFactor(0);

    // Reiniciar completamente después de 3 segundos (esto sí reinicia todo)
    this.time.delayedCall(3000, () => {
      // Resetear vidas al máximo para el próximo juego
      this.lives = this.maxLives;
      this.destroyScoreDOM();
      this.destroyHeartsUI();
      this.scene.restart();
    });
  }

  update() {
    // Si el botón de start está visible, permitir activarlo con ESPACIO
    if (this.startButtonVisible) {
      if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
        this.startButtonClicked();
      }
      return;
    }

    // Verificar si se ha alcanzado el checkpoint (antes de verificar gameRunning)
    this.checkLevelCompletion();

    if (!this.gameRunning) {
      // No hay tecla R definida en este método, solo SPACE para reiniciar
      return;
    }

    // Verificar input de salto
    if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
      // Asegurar que el audio esté desbloqueado
      if (this.sound.locked) {
        console.log("Unlocking audio on keyboard input");
        this.sound.unlock();
      }

      this.jump();
    }

    // Las colisiones se verifican en el worldstep del physics.world
    // No necesitamos llamar a checkSpikeCollisions aquí

    // Mover la cámara con el jugador
    if (this.gameStarted) {
      this.cameras.main.scrollX = this.player.x - 200;
    }
  }

  createStartButton() {
    // Pausar el juego hasta que se presione start
    this.physics.pause();
    this.startButtonVisible = true;

    // Crear botón de start simple
    this.startButton = this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY,
      "START",
      {
        fontSize: "48px",
        fill: "#ffffff",
        fontFamily: "Arial",
        backgroundColor: "#000000",
        padding: { x: 20, y: 10 },
      }
    );
    this.startButton.setOrigin(0.5);
    this.startButton.setScrollFactor(0);
    this.startButton.setInteractive({ useHandCursor: true });

    // Evento de clic en el botón
    this.startButton.on("pointerdown", () => {
      this.startButtonClicked();
    });
  }

  startButtonClicked() {
    if (!this.startButtonVisible) return;

    this.startButtonVisible = false;

    // Desbloquear audio con la interacción del usuario
    if (this.sound.locked) {
      this.sound.unlock();
      console.log("Audio unlocked by user interaction");
    }

    // Iniciar música de fondo
    this.startBackgroundMusic();

    // Eliminar botón
    if (this.startButton) this.startButton.destroy();

    // Reanudar la física
    this.physics.resume();

    // Iniciar la cuenta regresiva
    this.startCountdown();
  }

  startBackgroundMusic() {
    try {
      // Verificar si la música ya está sonando para evitar duplicados
      if (this.backgroundMusic && this.backgroundMusic.isPlaying) {
        console.log("Background music already playing, skipping...");
        return;
      }

      if (this.cache.audio.exists("backgroundMusic")) {
        console.log("Starting background music...");

        // Solo detener si existe y está sonando
        if (this.backgroundMusic && this.backgroundMusic.isPlaying) {
          this.backgroundMusic.stop();
        }

        // Iniciar nueva música de fondo en loop con volumen suave
        this.backgroundMusic = this.sound.play("backgroundMusic", {
          volume: 0.25,
          loop: true,
        });

        console.log("Background music started:", this.backgroundMusic);
      } else {
        console.warn("Background music not found in cache");
      }
    } catch (error) {
      console.error("Error playing background music:", error);
    }
  }

  playHurtSound() {
    try {
      // Intentar desbloquear audio si es necesario
      if (this.sound.locked) {
        this.sound.unlock();
      }

      if (this.cache.audio.exists("hurt")) {
        const hurtSound = this.sound.play("hurt", { volume: 0.3 });
        console.log("Hurt sound played:", hurtSound);
      } else {
        console.warn("Hurt sound not found in cache");
      }
    } catch (error) {
      console.error("Error playing hurt sound:", error);
    }
  }

  checkLevelCompletion() {
    if (this.levelCompleted || !this.player || !this.checkpoint) return;

    // Verificar si el jugador ha llegado a la altura del checkpoint
    const playerX = this.player.x;
    const checkpointX = this.checkpoint.x;

    // Debug: mostrar posiciones
    if (playerX > 3000) {
      // Solo cuando esté cerca
      console.log(`Player X: ${playerX}, Checkpoint X: ${checkpointX}`);
    }

    // Si el jugador alcanza el checkpoint (activar animación)
    if (playerX >= checkpointX && !this.checkpointActivated) {
      console.log("CHECKPOINT REACHED!");
      this.activateCheckpoint();
    }

    // Si el jugador ha pasado un poco más allá, detenerlo (distancia intermedia)
    if (
      playerX >= checkpointX + 25 &&
      this.checkpointActivated &&
      !this.levelCompleted
    ) {
      this.stopPlayer();
    }
  }

  activateCheckpoint() {
    if (this.checkpointActivated) return;

    this.checkpointActivated = true;
    console.log("Checkpoint activated!");

    // Solo activar la animación del checkpoint, no detener el jugador aún
    this.checkpoint.stop();
    this.checkpoint.play("noflag_end");
    console.log("Checkpoint animation 'noflag_end' started");

    // Cuando termine la animación noflag_end, cambiar a flag_end de forma indefinida
    this.checkpoint.once("animationcomplete-noflag_end", () => {
      console.log("noflag_end animation completed, starting flag_end loop");
      this.checkpoint.play("flag_end", true); // true para loop infinito
    });
  }

  stopPlayer() {
    console.log("Stopping player - gameRunning:", this.gameRunning);
    this.gameRunning = false;
    console.log("gameRunning set to:", this.gameRunning);

    this.player.body.setVelocity(0, 0);
    this.player.play("player_idle");
    console.log("Player velocity set to 0 and idle animation started");

    this.completeLevel();
  }

  completeLevel() {
    if (this.levelCompleted) return;

    this.levelCompleted = true;
    console.log("Level completed!");

    // Mostrar pantalla de "Next Level" inmediatamente
    this.showNextLevelScreen();
  }

  showNextLevelScreen() {
    // Detener música de fondo
    if (this.backgroundMusic && this.backgroundMusic.isPlaying) {
      this.backgroundMusic.stop();
    }

    // Crear overlay oscuro
    this.nextLevelOverlay = this.add.rectangle(
      this.cameras.main.centerX,
      this.cameras.main.centerY,
      this.cameras.main.width,
      this.cameras.main.height,
      0x000000,
      0.8
    );
    this.nextLevelOverlay.setScrollFactor(0);

    // Crear texto de "Level Complete"
    this.levelCompleteText = this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY - 50,
      "LEVEL COMPLETE!",
      {
        fontSize: "48px",
        fill: "#00ff00",
        fontFamily: "Arial Black",
        stroke: "#000000",
        strokeThickness: 4,
        align: "center",
      }
    );
    this.levelCompleteText.setOrigin(0.5);
    this.levelCompleteText.setScrollFactor(0);

    // Crear botón de "Next Level"
    this.nextLevelButton = this.add.text(
      this.cameras.main.centerX,
      this.cameras.main.centerY + 50,
      "NEXT LEVEL",
      {
        fontSize: "32px",
        fill: "#ffffff",
        fontFamily: "Arial",
        backgroundColor: "#0066cc",
        padding: { x: 20, y: 10 },
      }
    );
    this.nextLevelButton.setOrigin(0.5);
    this.nextLevelButton.setScrollFactor(0);
    this.nextLevelButton.setInteractive({ useHandCursor: true });

    // Evento de clic (por ahora solo reinicia el nivel)
    this.nextLevelButton.on("pointerdown", () => {
      this.goToNextLevel();
    });
  }

  goToNextLevel() {
    // Por ahora reinicia el nivel actual
    // En el futuro aquí se cargaría el siguiente nivel
    console.log("Going to next level...");
    this.scene.restart();
  }

  destroy() {
    // Detener música de fondo
    if (this.backgroundMusic && this.backgroundMusic.isPlaying) {
      this.backgroundMusic.stop();
    }

    // Limpiar elementos DOM al destruir la escena
    this.destroyScoreDOM();
    this.destroyHeartsUI();
    super.destroy && super.destroy();
  }

  /* END-USER-CODE */
}

/* END OF COMPILED CODE */

// Make Level1 available globally
globalThis.Level1 = Level1;

// You can write more code here
