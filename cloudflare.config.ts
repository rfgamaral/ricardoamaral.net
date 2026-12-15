import { defineConfig } from 'cf/config';

export default defineConfig({
    worker: {
        name: 'ricardoamaral-website',
        compatibilityDate: '2026-12-15',
        domains: ['ricardoamaral.net'],
        workersDev: false,
    },
});
