import { DivisionByZeroError } from "#lib/errors";
import { MAX_EXACT_ROOT_DEGREE } from "#lib/options";
import type { NormalValue } from "#lib/types";

import { getConst, ZERO } from "./constants";
import { gcd } from "./gcd";
import { ln } from "./ln";
import { multiply } from "./multiply";
import { nthRoot } from "./nthroot";
import { rawExp } from "./raw-exp";

/**
 * Reduces a fraction to its simplest form.
 */
function simplify(v: NormalValue): NormalValue {
  if (v.d === 0n) throw new DivisionByZeroError();
  if (v.n === 0n) return ZERO;
  if (v.d === 1n) {
    if (v.e?.n === 0n || !v.c) return { n: v.n, d: v.d };
    return v;
  }
  const common = gcd(v.n, v.d);
  const sign = v.d < 0 ? -1n : 1n;
  const n = (v.n / common) * sign;
  const d = (v.d / common) * sign;
  if (v.e?.n === 0n || !v.c) return { n, d };
  return { n, d, c: v.c, e: v.e };
}

/**
 * Resolves any constants and exponents to return a simple fraction.
 */
function toSimpleFraction(val: NormalValue, maxDecimals?: number): NormalValue {
  if (!val.c) return { d: val.d, n: val.n };

  const c = getConst(val.c, maxDecimals);
  const expN = val.e?.n ?? 1n;
  const expD = val.e?.d ?? 1n;

  if (expD > MAX_EXACT_ROOT_DEGREE) {
    // c^(n/d) = exp(ln(c) * n/d)
    const lnBase = ln(c, maxDecimals);
    const exponent = multiply(lnBase, { n: expN, d: expD }, maxDecimals);
    const poweredConstant = rawExp(exponent, maxDecimals);
    return multiply(poweredConstant, { n: val.n, d: val.d }, maxDecimals);
  }

  const absExpN = expN < 0 ? -expN : expN;

  let poweredConstant: NormalValue = {
    n: expN < 0 ? c.d ** absExpN : c.n ** absExpN,
    d: expN < 0 ? c.n ** absExpN : c.d ** absExpN,
  };

  if (expD !== 1n) {
    poweredConstant = nthRoot(poweredConstant, expD);
  }

  return multiply(poweredConstant, { n: val.n, d: val.d }, maxDecimals);
}

export { simplify, toSimpleFraction };
