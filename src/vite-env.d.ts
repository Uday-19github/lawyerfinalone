/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FORMSPREE_CONTACT_URL: string;
  readonly VITE_FORMSPREE_CONSULTATION_URL: string;
  readonly VITE_FORMSPREE_INTERNSHIP_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
