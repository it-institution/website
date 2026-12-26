import type { Decorator, Preview } from "@storybook/nextjs-vite";
import { NuqsTestingAdapter } from "nuqs/adapters/testing";
import { useEffect } from "react";
import "../app/globals.css";

const withThemeAndNuqs: Decorator = (Story, context) => {
  const theme = context.globals.theme === "dark" ? "dark" : "light";
  const isDark = theme === "dark";
  const nuqsParams = context.parameters?.nuqs?.searchParams as
    | string
    | Record<string, string>
    | URLSearchParams
    | undefined;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);
    document.body.style.backgroundColor = isDark ? "#0a0a0a" : "#ffffff";
    document.body.style.color = isDark ? "#f5f5f5" : "#171717";
  }, [isDark]);

  return (
    <NuqsTestingAdapter hasMemory searchParams={nuqsParams}>
      <div
        className={
          isDark
            ? "dark bg-neutral-950 text-neutral-100"
            : "bg-white text-neutral-900"
        }
      >
        <Story />
      </div>
    </NuqsTestingAdapter>
  );
};

const preview: Preview = {
  decorators: [withThemeAndNuqs],
  globalTypes: {
    theme: {
      description: "Color theme for IT Institute components",
      name: "Theme",
      toolbar: {
        dynamicTitle: true,
        icon: "mirror",
        items: [
          { title: "Light", value: "light" },
          { title: "Dark", value: "dark" },
        ],
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: "light" },
    theme: "light",
  },
  parameters: {
    backgrounds: {
      options: {
        dark: { name: "Dark", value: "#0a0a0a" },
        light: { name: "Light", value: "#ffffff" },
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: "padded",
  },
};

export default preview;
