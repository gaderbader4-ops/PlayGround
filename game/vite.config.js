import { defineConfig } from 'vite';

export default defineConfig({
  preview: {
    // The preview is served through the project-owned omgithub.com proxy.
    allowedHosts: ['.omgithub.com'],
  },
});
