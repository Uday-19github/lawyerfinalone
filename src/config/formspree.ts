/**
 * Formspree endpoints (public form URLs).
 * Env vars override these when set (e.g. Netlify site settings).
 */
const FORMSPREE_DEFAULTS = {
  contact: 'https://formspree.io/f/xkoawlay',
  consultation: 'https://formspree.io/f/xrevzwvw',
  internship: 'https://formspree.io/f/mykayobl',
} as const;

const fromEnv = (key: keyof typeof FORMSPREE_DEFAULTS) => {
  const envMap = {
    contact: import.meta.env.VITE_FORMSPREE_CONTACT_URL,
    consultation: import.meta.env.VITE_FORMSPREE_CONSULTATION_URL,
    internship: import.meta.env.VITE_FORMSPREE_INTERNSHIP_URL,
  };
  const value = envMap[key]?.trim();
  return value || FORMSPREE_DEFAULTS[key];
};

export const formspreeEndpoints = {
  contact: fromEnv('contact'),
  consultation: fromEnv('consultation'),
  internship: fromEnv('internship'),
} as const;
