import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.test' }); // or .env if you want

export default defineConfig({
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
  },
});
