import { LIMITS } from "./constants.js";

const FIVE_MINUTES = 5 * 60 * 1000; // allow small phone clock drift

/**
 * Check that a reading is physically plausible.
 * @param {{ systolic: number, diastolic: number, pulse?: number, takenAt: string | Date }} reading
 * @param {Date} [now]  current time; tests pass a fixed date
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateReading(reading, now = new Date()) {
  const errors = [];

  if (!reading || typeof reading !== "object") {
    return { valid: false, errors: ["Reading is required"] };
  }

  const { systolic, diastolic, pulse, takenAt } = reading;

  // 1 and 2: range checks
  checkRange("systolic", systolic, errors);
  checkRange("diastolic", diastolic, errors);
  if (takenAt === undefined || takenAt === null || takenAt === "") {
    errors.push("takenAt is required");
  }

  if (pulse !== undefined && pulse !== null) {
    checkRange("pulse", pulse, errors);
  }

  // 3: diastolic must be lower than systolic (catches swapped fields)
  if (Number.isInteger(systolic) && Number.isInteger(diastolic) && diastolic >= systolic) {
    errors.push("Diastolic must be lower than systolic");
  }

  // 4: takenAt must exist, be a real date, and not be in the future
  if (takenAt === undefined || takenAt === null) {
    errors.push("takenAt is required");
  } else {
    const time = new Date(takenAt).getTime();
    if (Number.isNaN(time)) {
      errors.push("takenAt must be a valid date");
    } else if (time > now.getTime() + FIVE_MINUTES) {
      errors.push("takenAt cannot be in the future");
    }
  }

  return { valid: errors.length === 0, errors };
}

/** Add an error if value is not a whole number inside LIMITS[field]. */
function checkRange(field, value, errors) {
  const { min, max } = LIMITS[field];
  if (!Number.isInteger(value)) {
    errors.push(`${field} must be a whole number`);
  } else if (value < min || value > max) {
    errors.push(`${field} must be between ${min} and ${max}`);
  }
}