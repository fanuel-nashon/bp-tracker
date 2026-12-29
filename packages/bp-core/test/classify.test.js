import { describe, it, expect } from "vitest";
import { categorize, classifyReading } from "../src/classify.js";
import { CATEGORY, URGENT_MESSAGE } from "../src/constants.js";

describe("categorize: boundaries", () => {
  it.each([
    // systolic, diastolic, expected
    [129, 84, CATEGORY.NORMAL],
    [130, 84, CATEGORY.HIGH_NORMAL],
    [139, 89, CATEGORY.HIGH_NORMAL],
    [140, 89, CATEGORY.GRADE_1],
    [159, 99, CATEGORY.GRADE_1],
    [160, 99, CATEGORY.GRADE_2],
    [179, 109, CATEGORY.GRADE_2],
    [180, 109, CATEGORY.URGENT],
    [179, 110, CATEGORY.URGENT]

  ])("%i/%i is %s", (systolic, diastolic, expected) => {
    expect(categorize(systolic, diastolic)).toBe(expected);
  });
});

describe("categorize: special cases", () => {
  it("uses the higher category (120/95 is grade 1)", () => {
    expect(categorize(120, 95)).toBe(CATEGORY.GRADE_1);
  });

  it ("88/65 is low", () => {
    expect(categorize(88,65)).toBe(CATEGORY.LOW);
  });

  it ("90/60 exactly is normal, not low", () => {
    expect(categorize(90, 60)).toBe(CATEGORY.NORMAL);
  });

  it ("145/55 is grade 1 (a raised value beats a low one)", () => {
    expect(categorize(145, 55)).toBe(CATEGORY.GRADE_1);
  });

});

describe("classifyReading", () => {
  it("gives the urgent message for 185/100", () => {
    const result = classifyReading({ systolic: 185, diastolic: 100 });
    expect(result.urgent).toBe(true);
    expect(result.message).toBe(URGENT_MESSAGE);
  });

  it("gives no urgent message for 118/76", () => {
    const result = classifyReading({ systolic: 118, diastolic: 76 });
    expect(result.urgent).toBe(false);
  });

});