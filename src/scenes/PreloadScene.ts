import { AssetPackLoader } from "../utils/AssetPackLoader";

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: "PreloadScene" });
  }

  preload() {
    // Add a loading text
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;
    const loadingText = this.make.text({
      x: width / 2,
      y: height / 2,
      text: "Loading...",
      style: {
        fontFamily: "Pixelify Sans",
        fontSize: "20px",
        color: "#ffffff",
      },
    });
    loadingText.setOrigin(0.5, 0.5);

    // Load the asset pack using the async loader
    AssetPackLoader.loadAssetPack(this, "assets/asset-pack.json")
      .then(() => {
        console.log("Assets loaded successfully");
        // Start Level1 after loading is complete
        this.scene.start("Level1");
      })
      .catch((error) => {
        console.error("Error loading assets:", error);
        loadingText.setText("Error loading assets");
      });
  }

  create() {
    // This will be called after preload, but we handle scene transition in preload
  }
}
