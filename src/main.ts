import { initializeSDKMock } from "../.remix/mocks/RemixSDKMock";
import GameSettings from "./config/GameSettings";
import "./scenes/Level1.js"; // Importa y registra Level1 en globalThis
import { PreloadScene } from "./scenes/PreloadScene";
import { initializeDevelopment, initializeRemixSDK } from "./utils/RemixUtils";

// Game configuration
const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.WEBGL, // Using WebGL for shader support
  width: GameSettings.canvas.width,
  height: GameSettings.canvas.height,
  scale: {
    mode: Phaser.Scale.FIT,
    parent: "game-container",
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: GameSettings.canvas.width,
    height: GameSettings.canvas.height,
    autoRound: true,
  },
  backgroundColor: "#1a1a1a",
  scene: [PreloadScene, (globalThis as any).Level1],
  physics: {
    default: "arcade",
  },
  // Target frame rate
  fps: {
    target: 60,
  },
  // Additional WebGL settings
  pixelArt: false,
  antialias: true,
  // Preserve drawing buffer for underglow effect
  render: {
    preserveDrawingBuffer: true,
  },
};

// Initialize SDK mock in development
if (process.env.NODE_ENV !== "production") {
  initializeSDKMock();
}

// Create the game instance
const game = new Phaser.Game(config);

// Expose game globally for performance plugin
(window as any).game = game;

// Initialize Remix SDK and development features
game.events.once("ready", () => {
  initializeRemixSDK(game);

  // Initialize development features (only active in dev mode)
  if (process.env.NODE_ENV !== "production") {
    initializeDevelopment();
  }
});
