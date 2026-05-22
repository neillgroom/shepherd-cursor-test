import { trivial } from "../tests/placeholder";
import { describe, it, expect } from "vitest";

describe("placeholder", () => {
  it("returns 1", () => {
    expect(trivial()).toBe(1);
  });
});

