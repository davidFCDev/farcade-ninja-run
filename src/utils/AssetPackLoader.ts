export class AssetPackLoader {
  static async loadAssetPack(scene: any, assetPackPath: string): Promise<void> {
    return new Promise((resolve, reject) => {
      // Load the asset pack JSON file first
      scene.load.json("assetPack", assetPackPath);

      scene.load.once("complete", () => {
        const assetPack = scene.cache.json.get("assetPack");

        if (!assetPack) {
          reject(new Error("Failed to load asset pack"));
          return;
        }

        // Load all assets from the pack
        this.loadAssetsFromPack(scene, assetPack);

        // Load the actual assets
        scene.load.once("complete", () => {
          resolve();
        });

        scene.load.start();
      });

      scene.load.start();
    });
  }

  private static loadAssetsFromPack(scene: any, assetPack: any): void {
    if (!assetPack.section1 || !assetPack.section1.files) {
      return;
    }

    assetPack.section1.files.forEach((file: any) => {
      switch (file.type) {
        case "image":
          scene.load.image(file.key, file.url);
          break;
        case "spritesheet":
          scene.load.spritesheet(file.key, file.url, file.frameConfig);
          break;
        case "tilemapTiledJSON":
          scene.load.tilemapTiledJSON(file.key, file.url);
          break;
        case "audio":
          // Manejar tanto URLs simples como arrays de URLs
          const audioUrl = Array.isArray(file.url) ? file.url : [file.url];
          scene.load.audio(file.key, audioUrl);
          break;
        case "animation":
          // Las animaciones se cargarán después de que se carguen las texturas
          console.log(`Animation asset registered: ${file.key}`);
          break;
        default:
          console.warn(`Unknown asset type: ${file.type}`);
      }
    });
  }
}
