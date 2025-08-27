import { defineConfig } from '@playwright/test';

export default defineConfig({
    fullyParallel: false,
    workers: 1,
    use: {
        headless: false,
        baseURL: 'http://angelsense.com/checkout/?add-to-cart=1450714',
    }
});