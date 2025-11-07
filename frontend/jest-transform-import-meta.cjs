// Transform to replace import.meta.env with a mock object
// This runs BEFORE ts-jest processes the file
const tsJest = require('ts-jest').default || require('ts-jest');

module.exports = {
  process(sourceText, sourcePath, options) {
    // First, replace import.meta.env with string literals
    let transformed = sourceText;
    
    // Replace in template literals: ${import.meta.env.VITE_BASE_API_URL}
    transformed = transformed.replace(
      /\$\{import\.meta\.env\.VITE_BASE_API_URL\}/g,
      "'http://localhost:3001'"
    );
    
    // Replace standalone: import.meta.env.VITE_BASE_API_URL
    transformed = transformed.replace(
      /import\.meta\.env\.VITE_BASE_API_URL/g,
      "'http://localhost:3001'"
    );
    
    // Replace VITE_DYNAMIC_XYZ_ENVIRONMENT_ID
    transformed = transformed.replace(
      /\$\{import\.meta\.env\.VITE_DYNAMIC_XYZ_ENVIRONMENT_ID\}/g,
      "'test-env-id'"
    );
    
    transformed = transformed.replace(
      /import\.meta\.env\.VITE_DYNAMIC_XYZ_ENVIRONMENT_ID/g,
      "'test-env-id'"
    );
    
    // Then pass to ts-jest for TypeScript processing
    const tsJestTransformer = tsJest.createTransformer({
      useESM: true,
      tsconfig: 'tsconfig.test.json',
    });
    
    return tsJestTransformer.process(transformed, sourcePath, options);
  },
  getCacheKey(sourceText, sourcePath, options) {
    const tsJestTransformer = tsJest.createTransformer({
      useESM: true,
      tsconfig: 'tsconfig.test.json',
    });
    return tsJestTransformer.getCacheKey(sourceText, sourcePath, options);
  },
};

