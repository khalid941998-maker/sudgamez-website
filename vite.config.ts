import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: process.env.GITHUB_ACTIONS ? '/sudgamez-website/' : './',
    plugins: [
      react(),
      tailwindcss(),
      // Copies non-hidden files from src/assets into dist/ if present,
      // while preventing empty directories or dotfiles from being published.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            const hasFiles = fs.readdirSync(srcAssets, {recursive: true}).some((entry) => {
              const entryPath = path.join(srcAssets, String(entry));
              return !path.basename(entryPath).startsWith('.') && fs.statSync(entryPath).isFile();
            });
            if (hasFiles) {
              fs.cpSync(srcAssets, distAssets, {
                recursive: true,
                force: true,
                filter: (src) => !path.basename(src).startsWith('.'),
              });
            }
          }
          // Skip uploading the unreferenced 14MB raw originals; the app serves assets/opt/*.webp
          const distRawOriginals = path.resolve(distDir, 'assets/aistudio');
          if (fs.existsSync(distRawOriginals)) {
            fs.rmSync(distRawOriginals, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
