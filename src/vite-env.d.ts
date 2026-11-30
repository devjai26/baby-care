/// <reference types="vite/client" />

interface ImportMetaEnv {
  /**
   * Base URL of the Nurturely backend. Optional — defaults to the local
   * development server. This is a public URL, never a secret.
   */
  readonly VITE_API_BASE_URL?: string
}
