export function runTests(code, tests, fnName) {
  let fn;
  try {
    fn = new Function(`${code}\nreturn ${fnName};`)();
  } catch (err) {
    return { passed: 0, total: tests.length, error: err.message, results: [] };
  }

  const results = tests.map((t) => {
    try {
      const output = fn(...t.input);
      return { ok: JSON.stringify(output) === JSON.stringify(t.output) };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  });

  return {
    passed: results.filter((r) => r.ok).length,
    total: tests.length,
    results,
  };
}
