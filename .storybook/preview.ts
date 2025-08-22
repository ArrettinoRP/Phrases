import type { Preview, ReactRenderer } from "@storybook/react-vite";
import { withThemeByClassName } from "@storybook/addon-themes";
import { themes } from "storybook/theming";

import "../src/styles/index.css";

const preview: Preview = {
  decorators: [
    withThemeByClassName<ReactRenderer>({
      themes: {
        light: "",
        dark: "dark bg-[#181b1f]",
      },
      defaultTheme: "light",
    }),
  ],
  parameters: {
    docs: {
      theme: themes.dark,
    },
    a11y: {
      test: "error",
    },
    options: {
      selectedPanel: "storybook/a11y/panel", // 👈 abre el panel Accessibility
    },
  },
};

export default preview;
