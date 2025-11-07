require('@testing-library/jest-dom');

// Mock import.meta.env for Jest
Object.defineProperty(globalThis, 'import', {
  value: {
    meta: {
      env: {
        VITE_BASE_API_URL: 'http://localhost:3001',
        VITE_DYNAMIC_XYZ_ENVIRONMENT_ID: 'test-env-id',
      },
    },
  },
  writable: true,
  configurable: true,
});

