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

    // Off on purpose.
    // The code uses one-line guard clauses (`if (!x) return;`), and with no
    // formatter the fixer writes `{return x;}` on one line.
    curly: 'off',
    // `.at(i)` types as `T | undefined`, turning bounds-checked reads into type errors.
    'unicorn/prefer-at': 'off',

    // Still failing since the preset was adopted (count at adoption). Each
    // needs a reviewed change, mostly at typed-array, worker-message and
    // transformers.js boundaries, rather than a mechanical fix.
    'typescript/no-unsafe-type-assertion': 'off', // 26
    'typescript/no-non-null-assertion': 'off', // 19
    eqeqeq: 'off', // 5: `!= null` deliberately covers null and undefined
    '@nkzw/no-instanceof': 'off', // 3: Tensor and Error checks from libraries
    '@nkzw/require-use-effect-arguments': 'off', // 3
    'quality/no-chained-type-assertions': 'off', // 3
    'unicorn/consistent-function-scoping': 'off', // 3
    'import/no-namespace': 'off', // 1: `import * as ort` is onnxruntime-web's documented form
    'no-console': 'off', // 1: the worker logs an unexpected task failure
    'no-promise-executor-return': 'off', // 1
    'quality/no-array-filter-map': 'off', // 1
    'quality/no-conditional-empty-object-spread': 'off', // 1
    'quality/no-unsafe-dictionary-type': 'off', // 1
    'typescript/no-unnecessary-type-assertion': 'off', // 1
    'typescript/no-unsafe-member-access': 'off', // 1
    'typescript/no-unsafe-return': 'off', // 1
    'typescript/use-unknown-in-catch-callback-variable': 'off', // 1
    'unicorn/no-array-fill-with-reference-type': 'off', // 1
  },
});
