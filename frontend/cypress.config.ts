import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:4200',
    specPattern: 'e2e/integration/**/*.spec.ts',
    supportFile: 'e2e/support/commands.ts',
    viewportWidth: 1280,
    viewportHeight: 800,
  },
});
