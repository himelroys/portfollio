/**
 * Base path for the deployed site.
 * Must match the `basePath` set in next.config.ts so that image
 * references work correctly on GitHub Pages.
 *
 * In development (npm run dev) the dev server does NOT apply basePath,
 * so we fall back to an empty string. In production (npm run build)
 * Next.js inlines the basePath from the config, making it available
 * at build time.
 */
export const basePath = process.env.NODE_ENV === 'production' ? '/portfollio' : '';
