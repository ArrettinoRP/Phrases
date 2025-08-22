// .storybook/main.ts
import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
    "@storybook/addon-themes",
  ],
  framework: { name: "@storybook/react-vite", options: {} },
  viteFinal: async (cfg) => {
    const [{ default: tsconfigPaths }, { default: tailwindcss }] =
      await Promise.all([
        import("vite-tsconfig-paths"),
        import("@tailwindcss/vite"),
      ]);

    cfg.plugins = [...(cfg.plugins ?? []), tsconfigPaths(), tailwindcss()];
    return cfg;
  },
};

export default config;
