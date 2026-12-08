import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { x } from "tinyexec";

test("server sourcemaps should not exist in the client folder", async () => {
  const root = path.resolve("examples/basic");
  await x("pnpm", ["build", "--sourcemap"], {
    nodeOptions: { cwd: root },
    throwOnError: true,
  });

  const dist = path.join(root, "dist");
  expect(fs.existsSync(path.join(dist, "ssr/index.js.map"))).toBe(true);
  expect(fs.existsSync(path.join(dist, "client/index.js.map"))).toBe(false);
});
