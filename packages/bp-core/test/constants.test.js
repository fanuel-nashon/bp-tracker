import { describe, it, expect } from "vitest";
import { CATEGORY, SEVERITY, THRESHOLDS } from "../src/constants.js";

describe("constants", () => {
  it("has grade 1 starting at 140/90", () => {
    expect(THRESHOLDS[CATEGORY.GRADE_1]).toEqual({ systolic: 140, diastolic: 90 });
  });

  it("ranks urgent above grade 2", () => {
    expect(SEVERITY[CATEGORY.URGENT]).toBeGreaterThan(SEVERITY[CATEGORY.GRADE_2]);
  });
});