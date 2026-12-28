import { describe, expect, it } from "vitest";

import { DEFAULT_PROGRAM, PROGRAM_SLUGS, PROGRAMS } from "./registry";

describe("State menu", () => {
  it("offers New York only", () => {
    expect(PROGRAM_SLUGS.map((slug) => PROGRAMS[slug].label)).toEqual(["New York"]);
  });

  it("offers the program that the page opens with", () => {
    expect(PROGRAM_SLUGS).toContain(DEFAULT_PROGRAM);
  });
});
