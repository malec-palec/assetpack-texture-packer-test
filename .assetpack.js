import { texturePacker } from "@assetpack/core/texture-packer";

export default {
  entry: "./raw-assets",
  output: "./public/assets",
  pipes: [
    texturePacker({
      texturePacker: {
        padding: 2,
        nameStyle: "relative",
        removeFileExtension: false,
      },
      resolutionOptions: {
        template: "@%%x",
        resolutions: { default: 1, low: 0.5 },
        fixedResolution: "default",
        maximumTextureSize: 4096,
      },
    }),
  ],
};
