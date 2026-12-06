// Build-time environment values. Kept in one module so tests can replace it
// (Jest cannot parse import.meta).

// Formspree form ID, e.g. "xyzabcde" from https://formspree.io/f/xyzabcde.
// Set VITE_FORMSPREE_ID in Vercel → Project → Settings → Environment Variables,
// or in a local .env file. While it is empty, the contact form is replaced by an email link.
export const FORMSPREE_ID = (import.meta.env.VITE_FORMSPREE_ID || '').trim();
