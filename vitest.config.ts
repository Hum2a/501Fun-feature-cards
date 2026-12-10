/*!
 * @techystuff/feature-cards — CMS-agnostic <feature-cards> Web Component
 * Copyright © 2026 Humza Butt. All rights reserved.
 * SPDX-License-Identifier: AGPL-3.0-only
 */
import { resolve } from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    alias: {
      '@src': resolve(import.meta.dirname, 'src'),
    },
  },
  test: {
    // Benchmark files (`vitest bench`) inherit this environment. Unit and
    // contract projects below override it for their own includes.
    environment: 'happy-dom',
    projects: [
      {
        test: {
          name: 'unit',
          environment: 'happy-dom',
          include: ['tests/unit/**/*.test.ts', 'tests/unit/**/*.test.tsx'],
          benchmark: {
            include: ['tests/bench/**/*.bench.ts'],
          },
        },
      },
      {
        test: {
          name: 'contracts',
          environment: 'node',
          include: ['tests/contracts/**/*.test.ts'],
          // Benchmarks need a DOM. Keep them on the happy-dom project only.
          benchmark: {
            include: [],
          },
        },
      },
    ],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/react/**'],
      reporter: ['text', 'lcov', 'html'],
      thresholds: {
        lines: 90,
        branches: 88,
        functions: 90,
        statements: 90,
      },
    },
  },
});
