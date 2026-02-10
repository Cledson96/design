// This file has been automatically migrated to valid ESM format by Storybook.
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/nextjs-vite";

const require = createRequire(import.meta.url);

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const designSystemSrc = resolve(rootDir, "packages/design-system/src");
const designSystemDist = resolve(rootDir, "packages/design-system/dist");
const tailwindConfig = resolve(rootDir, "packages/design-system/tailwind.config.ts");

const config: StorybookConfig = {
  stories: [
    "../../packages/design-system/src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],

  addons: [
    getAbsolutePath("@storybook/addon-links"),
    getAbsolutePath("@storybook/addon-docs"),
    getAbsolutePath("@storybook/addon-vitest"),
    getAbsolutePath("@storybook/addon-a11y"),
    getAbsolutePath("@storybook/addon-designs"),
    getAbsolutePath("storybook-addon-pseudo-states"),
  ],

  framework: {
    name: getAbsolutePath("@storybook/nextjs-vite"),
    options: {},
  },

  async viteFinal(config, { configType }) {
    const { mergeConfig } = await import("vite");
    const tailwindcss = (await import("tailwindcss")).default;
    const autoprefixer = (await import("autoprefixer")).default;
    const designSystemAlias =
      configType === "DEVELOPMENT" ? designSystemSrc : designSystemDist;
    const aliases: Array<{ find: string | RegExp; replacement: string }> = [
      {
        find: /^@Juscash\/design-system-shadcn$/,
        replacement: designSystemAlias,
      },
    ];

    if (configType === "DEVELOPMENT") {
      aliases.push({
        find: "@Juscash/design-system-shadcn/dist/index.css",
        replacement: resolve(
          rootDir,
          "packages/design-system/src/theme/global.css",
        ),
      });
    }
    return mergeConfig(config, {
      resolve: {
        alias: aliases,
      },
      css: {
        postcss: {
          plugins: [tailwindcss({ config: tailwindConfig }), autoprefixer()],
        },
      },
    });
  },
};

export default config;

function getAbsolutePath(value: string): any {
  return dirname(require.resolve(`${value}/package.json`));
}
