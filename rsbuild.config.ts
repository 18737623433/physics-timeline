import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';
import postcssPxToViewport from 'postcss-px-to-viewport-8-plugin';

export default defineConfig({
  plugins: [pluginReact(), pluginTailwindcss()],
  server: {
    host: '0.0.0.0',
  },
  html: {
    template: './public/index.html',
  },
  tools: {
    postcss: (opts, { addPlugins }) => {
      addPlugins([
        postcssPxToViewport({
          unitToConvert: 'px',
          viewportWidth: 375,
          viewportUnit: 'vmin',
          fontViewportUnit: 'vmin',
          minPixelValue: 1,
        }),
      ]);
    },
  },
});
