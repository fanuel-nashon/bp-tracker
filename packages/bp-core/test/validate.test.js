import { describe, it, expect } from "vitest";
import { validateReading } from "../src/validate.js";

const NOW = new Date("2026-12-24T12:00:00Z");
const good = { systolic: 120, diastolic: 80, pulse: 72, takenAt: "2026-12-24T08:00:00Z" };

describe("validateReading", () => {
    it("accepts a normal reading", () => {
        expect(validateReading(good, NOW)).toEqual({ valid: true, errors: [] });
    });

    it("rejects systolic above 300", () => {
        const result = validateReading({ ...good, systolic: 301 }, NOW);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain("systolic must be between 50 and 300");
    });

    it("rejects a decimal value for systolic", () => {
        const result = validateReading({ ...good, systolic: 120.5 }, NOW);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain("systolic must be a whole number");
    });

    it("rejects as the systolic and diastolic values have been swapped", () => {
        const result = validateReading({ ...good, systolic: 80, diastolic: 120 }, NOW);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain("Diastolic must be lower than systolic");
    });

    it("rejects a reading taken in the future", () => {
        const result = validateReading({ ...good, takenAt: "2026-12-24T13:00:00Z" }, NOW);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain("takenAt cannot be in the future");
    });

    it("rejects an invalid date", () => {
        const result = validateReading({ ...good, takenAt: "not a date" }, NOW);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain("takenAt must be a valid date");
    });

    it("takenAt is required", () => {
        const result = validateReading({ ...good, takenAt: "" }, NOW);
        expect(result.valid).toBe(false);
        expect(result.errors).toContain("takenAt is required");
    });
});