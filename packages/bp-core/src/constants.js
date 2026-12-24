/**
 * Guideline thresholds used by bp-core.
 *
 * Sources:
 * - ISH 2020 Global Hypertension Practice Guidelines (office BP grades, home BP threshold)
 * - WHO 2021 Guideline for the pharmacological treatment of hypertension (140/90 diagnosis)
 *
 * Change these values only together with GUIDELINE.version and the tests.
 */

export const GUIDELINE = Object.freeze({
  id: "ISH-2020",
  name: "ISH 2020 Global Hypertension Practice Guidelines (with WHO 2021 140/90 threshold)",
  version: "1.0.0",
});

/** Category ids, from least to most severe. */
export const CATEGORY = Object.freeze({
  LOW: "low",
  NORMAL: "normal",
  HIGH_NORMAL: "high_normal",
  GRADE_1: "grade_1",
  GRADE_2: "grade_2",
  URGENT: "urgent",
});

/** Severity rank, used to pick the higher of the systolic and diastolic categories. */
export const SEVERITY = Object.freeze({
  [CATEGORY.LOW]: 0,
  [CATEGORY.NORMAL]: 1,
  [CATEGORY.HIGH_NORMAL]: 2,
  [CATEGORY.GRADE_1]: 3,
  [CATEGORY.GRADE_2]: 4,
  [CATEGORY.URGENT]: 5,
});

/**
 * Lower bound (inclusive) of each raised category, in mmHg.
 * A reading falls in the highest category whose bound it meets on EITHER value.
 */
export const THRESHOLDS = Object.freeze({
  [CATEGORY.HIGH_NORMAL]: { systolic: 130, diastolic: 85 },
  [CATEGORY.GRADE_1]: { systolic: 140, diastolic: 90 },
  [CATEGORY.GRADE_2]: { systolic: 160, diastolic: 100 },
  [CATEGORY.URGENT]: { systolic: 180, diastolic: 110 },
});

/** Below either value a reading is flagged as low (not one of the ISH grades). */
export const LOW_THRESHOLD = Object.freeze({ systolic: 90, diastolic: 60 });

/** ISH 2020: a home BP average at or above 135/85 suggests hypertension. */
export const HOME_THRESHOLD = Object.freeze({ systolic: 135, diastolic: 85 });

/** Plausible ranges for input validation (mmHg, and beats per minute for pulse). */
export const LIMITS = Object.freeze({
  systolic: { min: 50, max: 300 },
  diastolic: { min: 30, max: 200 },
  pulse: { min: 30, max: 250 },
});

/** Fixed message for urgent readings. Never replaced by AI text. */
export const URGENT_MESSAGE =
  "This reading is very high. Sit quietly for 5 minutes and measure again. " +
  "If it is still 180/110 or higher, or you have chest pain, shortness of breath, " +
  "severe headache, weakness or trouble speaking, seek medical care immediately.";