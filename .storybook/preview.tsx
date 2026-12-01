import type { Preview } from "@storybook/nextjs-vite";

import { fontVariables } from "../src/app/fonts";
import "../src/app/globals.css";

const preview: Preview = {
  parameters: {
    layout: "fullscreen",
    nextjs: { appDirectory: true },
    viewport: {
      options: {
        mobile: {
          name: "Mobile (390px)",
          styles: { width: "390px", height: "844px" },
        },
        desktop: {
          name: "Desktop (1920px)",
          styles: { width: "1920px", height: "1080px" },
        },
      },
    },
  },
  decorators: [
    (Story) => (
      <div
        className={`${fontVariables} min-h-dvh bg-bg font-body text-body text-text antialiased`}
      >
        <Story />
      </div>
    ),
  ],
};

export default preview;
