/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_DYNAMIC_ENVIRONMENT_ID: string
  readonly VITE_API_URL: string
  readonly VITE_SIGN_VERIFY_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
