import cloudflare from '@cloudflare/oxlint-config';
import { defineConfig } from 'oxlint';

export default defineConfig({
  extends: [cloudflare],
  env: cloudflare.env,
  // Agent tooling (installed skills, hooks) is not application source.
  ignorePatterns: [...cloudflare.ignorePatterns, 'dist/**', '.claude/**', '.agents/**'],
  rules: {
    // From the Vite react-ts template: keeps Fast Refresh working.
    'react/only-export-components': ['warn', { allowConstantExport: true }],
    // Failing when the preset was adopted; each is enabled with its fixes in
    // its own commit, or stays off with a reason.
    '@nkzw/no-instanceof': 'off',
    '@nkzw/require-use-effect-arguments': 'off',
    'curly': 'off',
    'eqeqeq': 'off',
    'no-console': 'off',
    'no-promise-executor-return': 'off',
    'import/no-namespace': 'off',
    'quality/no-array-filter-map': 'off',
    'quality/no-chained-type-assertions': 'off',
    'quality/no-conditional-empty-object-spread': 'off',
    'quality/no-unsafe-dictionary-type': 'off',
    'react/button-has-type': 'off',
    'typescript/array-type': 'off',
    'typescript/no-non-null-assertion': 'off',
    'typescript/no-unnecessary-type-assertion': 'off',
    'typescript/no-unsafe-member-access': 'off',
    'typescript/no-unsafe-return': 'off',
    'typescript/no-unsafe-type-assertion': 'off',
    'typescript/use-unknown-in-catch-callback-variable': 'off',
    'unicorn/catch-error-name': 'off',
    'unicorn/consistent-function-scoping': 'off',
    'unicorn/no-array-fill-with-reference-type': 'off',
    'unicorn/numeric-separators-style': 'off',
    'unicorn/prefer-at': 'off',
    'unicorn/prefer-number-properties': 'off',
    'unicorn/prefer-string-replace-all': 'off',
  },
});
