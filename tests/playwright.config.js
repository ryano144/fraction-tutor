// @ts-check
const { defineConfig } = require('@playwright/test');

/* No webServer here on purpose. The helpers are meant to be opened as plain
   file:// pages — no server, ever (see the project's CLAUDE.md) — so the
   tests navigate straight to file:// paths, the same way Madison would
   double-click one. */
module.exports = defineConfig({
  testDir: '.',
  fullyParallel: true,
  reporter: 'list',
  use: {
    trace: 'retain-on-failure',
  },
});
