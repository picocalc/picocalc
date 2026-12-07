import type { RoundingMode } from "./types";

const MAX_DECIMALS = 30;

const ROUNDING_MODE: RoundingMode = "round";

function getBitPrecision(maxDecimals: number = MAX_DECIMALS): bigint {
  return BigInt(maxDecimals * 4 + 32);
}

/**
 * Maximum allowed precision
 */
const MAX_PRECISION = 50_000;

/**
 * Maximum allowed factorial
 */
const MAX_FACTORIAL = 20_000;

/**
 * Maximum allowed exponent for scientific number notation
 */
const MAX_SCIENTIFIC_NUMBER_EXPONENT = 300_000;

/**
 * Maximum digits allowed for the result of exponentiation
 */
const MAX_EXPONENT_RESULT_BITS = 500_000n;

/**
 * Above this root degree, evaluating a constant power via an nth root becomes
 * too expensive. Fall back to computing it numerically with ln/exp instead.
 */
const MAX_EXACT_ROOT_DEGREE = 100n;

export {
  MAX_DECIMALS,
  ROUNDING_MODE,
  getBitPrecision,
  MAX_FACTORIAL,
  MAX_PRECISION,
  MAX_SCIENTIFIC_NUMBER_EXPONENT,
  MAX_EXPONENT_RESULT_BITS,
  MAX_EXACT_ROOT_DEGREE,
};
