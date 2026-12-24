// On Vercel without a backend configured, the site runs on sample data and stays out of search engines.
export const DEMO = Boolean(process.env.VERCEL && !process.env.API_INTERNAL_URL);
