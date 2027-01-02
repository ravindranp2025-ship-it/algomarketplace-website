import { loadEnv } from 'vite';

// Public production defaults approved by the owner. No credentials or stream secrets.
// The browser still requires an explicit opt-in on the exact production origin.
const env = loadEnv('production', process.cwd(), 'GA4_');
export const id = env.GA4_MEASUREMENT_ID ?? 'G-DPH8D2Q2HR';
export const approved = (env.GA4_APPROVED ?? 'true') === 'true';
