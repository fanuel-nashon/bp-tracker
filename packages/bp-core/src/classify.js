import {
    CATEGORY,
    GUIDELINE,
    LOW_THRESHOLD,
    SEVERITY,
    THRESHOLDS,
    URGENT_MESSAGE,
} from './constants.js';

/**
 * Category for ONE value (systolic or diastolic), checked from the top down.
 * @param {number} value
 * @param {"systolic"|"diastolic"} field
 */

function categoryFor(value, field) {
    if (value >= THRESHOLDS[CATEGORY.URGENT][field]) return CATEGORY.URGENT;
    if (value >= THRESHOLDS[CATEGORY.GRADE_2][field]) return CATEGORY.GRADE_2;
    if (value >= THRESHOLDS[CATEGORY.GRADE_1][field]) return CATEGORY.GRADE_1;
    if (value >= THRESHOLDS[CATEGORY.HIGH_NORMAL][field]) return CATEGORY.HIGH_NORMAL;
    return CATEGORY.NORMAL;
}

/**
 * Category for a reading: the higher of the systolic and diastolic categories.
 * "low" only when nothing is raised and a value is below 90/60.
 * @param {number} systolic
 * @param {number} diastolic
 */

export function categorize(systolic, diastolic) {
    const sys = categoryFor(systolic, "systolic");
    const dia = categoryFor(diastolic, "diastolic");
    const higher = SEVERITY[sys] >= SEVERITY[dia] ? sys : dia;

    const isLow = systolic < LOW_THRESHOLD.systolic || diastolic < LOW_THRESHOLD.diastolic;
    if (higher === CATEGORY.NORMAL && isLow) {
        return CATEGORY.LOW;
    }
    return higher;
}

/** True when a reading is 180/110 or above. */
export function isUrgent(reading) {
  return categorize(reading.systolic, reading.diastolic) === CATEGORY.URGENT;
}

/**
 * Full result for one reading. Validate it first with validateReading().
 * @param {{ systolic: number, diastolic: number }} reading
 */
export function classifyReading(reading) {
  const category = categorize(reading.systolic, reading.diastolic);
  const urgent = category === CATEGORY.URGENT;
  return {
    category,
    urgent,
    message: urgent ? URGENT_MESSAGE : null,
    guideline: GUIDELINE,
  };
}