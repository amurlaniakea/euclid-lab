// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
const test = require("node:test");
const assert = require("node:assert");
const { sourcePosition, magnification } = require("../site/lens.js");

test("the Einstein radius maps back to the centre", () => {
  for (const model of ["point", "sis"]) {
    assert.deepStrictEqual(sourcePosition(90, 0, 90, model), [0, 0]);
  }
});

test("magnification matches the analytic values", () => {
  assert.ok(Math.abs(magnification(90, 90, "point") - 3 / Math.sqrt(5)) < 1e-12);
  assert.strictEqual(magnification(45, 90, "sis"), 4);
  assert.strictEqual(magnification(180, 90, "sis"), 1.5);
});
