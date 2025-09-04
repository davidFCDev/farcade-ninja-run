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
    const sprite_45 = this.add.sprite(
      3120,
      208,
      "Checkpoint (Flag Out) (64x64)",
      0
    );
    sprite_45.play("noflag_end");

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
    console.log("=== STARTING CREATE METHOD ===");

    // Crear animaciones del player
    this.anims.create({
      key: "player_run",
      frames: this.anims.generateFrameNumbers("Run (32x32)", {
        start: 0,
        end: 11,
      }),
      frameRate: 10,
      repeat: -1,
    });

    this.anims.create({
      key: "player_idle",
      frames: this.anims.generateFrameNumbers("Idle (32x32)", {
        start: 0,
        end: 10,
      }),
      frameRate: 8,
      repeat: -1,
    });

    // Crear animación de hit
    this.anims.create({
      key: "player_hit",
      frames: this.anims.generateFrameNumbers("Hit (32x32)", {
        start: 0,
        end: 6,
      }),
      frameRate: 10,
      repeat: 0, // Solo una vez
    });

    // Verificar si la textura de salto existe y crear animación
    console.log("Jump animation creation disabled for debugging");

    // No necesitamos crear animación para el salto, solo usaremos el frame estático

    // Crear animación de las bananas
    this.anims.create({
      key: "banana",
      frames: this.anims.generateFrameNumbers("Bananas", { start: 0, end: 16 }),
      frameRate: 12,
      repeat: -1,
    });

    // Crear animación de las fresas
    this.anims.create({
      key: "strawberry",
      frames: this.anims.generateFrameNumbers("Strawberry", {
        start: 0,
        end: 16,
      }),
      frameRate: 12,
      repeat: -1,
    });

    // Crear animación del checkpoint
    this.anims.create({
      key: "noflag_end",
      frames: this.anims.generateFrameNumbers("Checkpoint (Flag Out) (64x64)", {
        start: 0,
        end: 25,
      }),
      frameRate: 15,
      repeat: -1,
    });

    this.editorCreate();

    // Configurar variables del juego
    this.gameStarted = false;
    this.gameRunning = false;
    this.gameSpeed = 200; // Velocidad de movimiento automático
    this.onGround = true; // true = suelo, false = techo
    this.jumpDuration = 500; // Duración del salto en ms
    this.score = 0; // Sistema de puntuación
    this.isHit = false; // Control de estado de golpe

    // Obtener referencia al jugador desde editorCreate
    this.player = this.sprite_1;

    // La capa de superficies ya está guardada desde editorCreate
    console.log("Superficies layer:", this.superficiesLayer);

    // Verificar que el jugador existe
    if (!this.player) {
      console.error("Error: No se pudo encontrar el sprite del jugador");
      return;
    }

    console.log("Player sprite:", this.player); // Debug log

    // Debug: Verificar qué sonidos están disponibles
    console.log("Available audio keys:", this.cache.audio.keys);
    console.log("Coin sound exists:", this.cache.audio.exists("coin"));
    console.log("Jump sound exists:", this.cache.audio.exists("jump"));

    // Debug: Verificar tiles con propiedades en el tilemap
    if (this.superficiesLayer) {
      let spikeCount = 0;
      let collisionCount = 0;

      for (let y = 0; y < this.superficiesLayer.layer.height; y++) {
        for (let x = 0; x < this.superficiesLayer.layer.width; x++) {
          const tile = this.superficiesLayer.getTileAt(x, y);
          if (tile && tile.properties) {
            if (tile.properties.dead) {
              spikeCount++;
              console.log(
                "SPIKE TILE found at:",
                x,
                y,
                "Properties:",
                tile.properties
              );
            }
            if (tile.properties.collision) {
              collisionCount++;
            }
          }
        }
      }
      console.log(
        "Tilemap analysis - Spikes:",
        spikeCount,
        "Collision tiles:",
        collisionCount
      );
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

    // Iniciar cuenta atrás
    this.startCountdown();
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

    console.log("Game started! Player velocity:", this.gameSpeed);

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
          console.log("Physical collision with tile!");
          console.log("Tile properties:", tile.properties);

          // Verificar si es un spike (dead=true)
          if (tile.properties && tile.properties.dead) {
            console.log("SPIKE HIT! Player hit via physics collision");
            this.playerHit();
          }
        }
      );

      console.log("Physical collisions configured with tilemap");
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

    console.log(
      "Fruit collection system setup complete. Fruits found:",
      this.fruits.children.size
    );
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

    console.log("Score DOM element created outside canvas");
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

  collectFruit(fruit) {
    // Reproducir sonido de coin si existe
    try {
      if (this.cache.audio.exists("coin")) {
        this.sound.play("coin", { volume: 0.7 });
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

    console.log("Fruit collected! Score:", this.score);
  }

  jump() {
    if (!this.gameRunning) return;

    // Verificar que el jugador existe
    if (!this.player) {
      console.error("Jump error - Player not found");
      return;
    }

    console.log("Jumping - Player exists, OnGround:", this.onGround);

    // Reproducir sonido de salto si existe
    try {
      if (this.cache.audio.exists("jump")) {
        this.sound.play("jump", { volume: 0.5 });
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

        console.log("Jump completed. Now on ground:", this.onGround);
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
            console.log(
              "SPIKE COLLISION DETECTED! Player position:",
              this.player.x,
              this.player.y
            );
            console.log("Tile position:", tile.x * 16, tile.y * 16);
            console.log("Tile properties:", tile.properties);
            this.playerHit();
            return; // Salir inmediatamente para evitar múltiples detecciones
          }

          // Verificar colisiones con tiles sólidos
          if (
            tile.properties.collision &&
            Phaser.Geom.Rectangle.Overlaps(tileBounds, playerBounds)
          ) {
            console.log("Collision detected with solid tile at:", x, y);
          }
        }
      }
    }
  }

  playerHit() {
    // Evitar múltiples hits
    if (!this.gameRunning || this.isHit) return;

    console.log("Player hit by spike!");
    this.isHit = true;
    this.gameRunning = false;

    // Detener el movimiento del jugador
    this.player.body.setVelocity(0, 0);

    // Reproducir animación de hit
    this.player.play("player_hit");

    // Detener tweens activos
    this.tweens.killAll();

    // Esperar 1 segundo y reiniciar
    this.time.delayedCall(1000, () => {
      this.destroyScoreDOM();
      this.scene.restart();
    });
  }

  gameOver() {
    this.gameRunning = false;
    this.player.body.setVelocity(0, 0);

    // Detener todas las animaciones y tweens
    this.player.stop();
    this.tweens.killAll();

    console.log("Game Over!");

    // Mostrar texto de Game Over
    this.add
      .text(
        this.cameras.main.centerX,
        this.cameras.main.centerY,
        "GAME OVER\nPresiona SPACE para reiniciar",
        {
          fontFamily: "Pixelify Sans",
          fontSize: "32px",
          fill: "#ff0000",
          stroke: "#000",
          strokeThickness: 4,
          align: "center",
        }
      )
      .setOrigin(0.5)
      .setScrollFactor(0);

    // Permitir reiniciar con espacio
    this.input.keyboard.once("keydown-SPACE", () => {
      this.destroyScoreDOM();
      this.scene.restart();
    });
  }

  update() {
    if (!this.gameRunning) {
      // No hay tecla R definida en este método, solo SPACE para reiniciar
      return;
    }

    // Verificar input de salto
    if (Phaser.Input.Keyboard.JustDown(this.spaceKey)) {
      this.jump();
    }

    // Las colisiones se verifican en el worldstep del physics.world
    // No necesitamos llamar a checkSpikeCollisions aquí

    // Mover la cámara con el jugador
    if (this.gameStarted) {
      this.cameras.main.scrollX = this.player.x - 200;
    }
  }

  destroy() {
    // Limpiar elemento DOM del score al destruir la escena
    this.destroyScoreDOM();
    super.destroy && super.destroy();
  }

  /* END-USER-CODE */
}

/* END OF COMPILED CODE */

// Make Level1 available globally
globalThis.Level1 = Level1;

// You can write more code here
