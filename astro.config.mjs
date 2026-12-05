// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
    site: 'https://synvoke.tech',
    integrations: [react()],
    server: {
        host: true
    },
    vite: {
        plugins: [tailwindcss()],
        server: {
            allowedHosts: ['huge-cows-marry.loca.lt'],
            cors: true
        }
    }
});