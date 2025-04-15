/// <reference types="vite/client" />

interface ImportMetaEnv {
  // More Environment Variables...
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare global {
  interface Window {
    Buffer: typeof Buffer;
  }
}
