import { defineConfig } from 'vitest/config';

// The repo's only unit test is the test-changed selector check. The template itself is validated by `npm test`
// (scripts/validate-template.js and scripts/run_template_tests.mjs), not by vitest. A path that matches no file here
// exits 1, so this include list is the guard against a converted file that is never collected.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['scripts/**/*.test.mjs'],
    exclude: ['node_modules/**'],
  },
});
