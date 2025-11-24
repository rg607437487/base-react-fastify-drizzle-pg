export function assert(condition: unknown, msg?: string): asserts condition {
  if (!condition) {
    throw new Error(msg);
  }
}

export function as<T>(v: unknown, assertFn: (x: unknown) => asserts x is T): T {
  assertFn(v);
  return v;
}
