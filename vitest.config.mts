import path from "node:path";

import { defineConfig } from "vitest/config";

// Two kinds of test (docs/testing-and-docs-plan.md):
//   unit         *.test.ts             pure logic, no database, run everywhere
//   integration  *.integration.test.ts a real Postgres from scripts/test-db.sh,
//                                      never Neon (see test/db.ts)
const alias = { "@": path.resolve(__dirname) };

export default defineConfig({
  resolve: { alias },
  test: {
    projects: [
      {
        resolve: { alias },
        test: {
          name: "unit",
          include: ["**/*.test.ts"],
          exclude: ["**/*.integration.test.ts", "node_modules/**", ".next/**"],
          environment: "node",
        },
      },
      {
        resolve: { alias },
        test: {
          name: "integration",
          include: ["**/*.integration.test.ts"],
          exclude: ["node_modules/**", ".next/**"],
          environment: "node",
          // One shared database: run files one at a time, in one process
          fileParallelism: false,
          pool: "forks",
          poolOptions: { forks: { singleFork: true } },
          testTimeout: 20000,
          hookTimeout: 30000,
        },
      },
    ],
  },
});
