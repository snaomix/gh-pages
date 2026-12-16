import path from "node:path";
import { readdirSync } from "node:fs";
import purgecss from "@fullhuman/postcss-purgecss";

const __dirname = import.meta.dirname;
export const PATHS = {
  src: path.join(__dirname, "src"),
  dist: path.join(__dirname, "dist"),
};

export default {
  entry: "./src/index.html",
  experiments: {
    css: true,
    html: true,
  },
  output: {
    filename: "[name].bundle.js",
    htmlFilename: "[name].html",
    assetModuleFilename: "images/[name][ext]",
    path: PATHS.dist,
    clean: true,
    // publicPath: '/',
  },
  module: {
    rules: [
      {
        test: /\.s[ac]ss$/i,
        type: "css/auto",
        use: [
          {
            loader: "postcss-loader",
            options: {
              postcssOptions: {
                plugins: [
                  purgecss({
                    content: readdirSync(PATHS.src, { recursive: true, withFileTypes: true })
                      .filter((dirent) => dirent.isFile() && /\.(html|js)$/i.test(dirent.name))
                      .map((dirent) => path.join(dirent.parentPath, dirent.name)),
                    safelist: [/^carousel-/, /^collaps/, /^show/],
                  }),
                ],
              },
            },
          },
          {
            loader: "sass-loader",
            options: {
              sassOptions: {
                quietDeps: true,
                silenceDeprecations: ["import"],
              },
            },
          },
        ],
      },
    ],
  },
};
