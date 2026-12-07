import { getBitPrecision } from "#lib/options";
import type { NormalValue } from "#lib/types";

import { ONE } from "./constants";
import { ln } from "./ln";

function rawExp(v: NormalValue, maxDecimals?: number): NormalValue {
  const { n, d } = v;
  if (n === 0n) return ONE;

  const scale = 1n << getBitPrecision(maxDecimals);

  const xScaled = (n * scale) / d;

  const ln2Val = ln({ n: 2n, d: 1n }, maxDecimals);
  const ln2Scaled = (ln2Val.n * scale) / ln2Val.d;

  let k: bigint;
  if (xScaled >= 0n) {
    k = (xScaled + ln2Scaled / 2n) / ln2Scaled;
  } else {
    k = (xScaled - ln2Scaled / 2n) / ln2Scaled;
  }

  const rScaled = xScaled - k * ln2Scaled;

  const isNegativeR = rScaled < 0n;
  const absRScaled = isNegativeR ? -rScaled : rScaled;

  let sum = scale; // term 0: r^0 / 0! = 1
  let currentTerm = scale; // represents r^i * SCALE
  let factorial = 1n; // i!
  let i = 1n;

  while (true) {
    currentTerm = (currentTerm * absRScaled) / scale;
    if (currentTerm === 0n) break;

    factorial *= i;
    const termVal = currentTerm / factorial;
    if (termVal === 0n) break;

    if (isNegativeR && i % 2n === 1n) {
      sum -= termVal;
    } else {
      sum += termVal;
    }

    i += 1n;
  }

  let finalNum = sum;
  let finalDen = scale;

  if (k > 0n) {
    finalNum <<= k;
  } else if (k < 0n) {
    finalDen <<= -k;
  }

  return { n: finalNum, d: finalDen };
}

export { rawExp };
