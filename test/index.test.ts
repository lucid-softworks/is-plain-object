import { describe, expect, it } from "vitest";

import { isPlainObject } from "../src/index.js";

describe("isPlainObject", () => {
  it.each([
    [{}, true],
    [Object.create(null), true],
    [[], false],
    [new Date(0), false],
    [null, false],
    ["value", false],
  ])("checks a value", (value, expected) => {
    expect(isPlainObject(value)).toBe(expected);
  });
});
