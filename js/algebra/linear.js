// =====================
// LINEAR SOLVER (ULTRA PRO v3)
// FIXED + ENHANCED
// =====================

function solveLinear(expression) {
  try {
    let clean = expression.replace(/\s+/g, "");

    if (clean.includes(",")) {
      return solveLinearSystem(clean);
    }

    return solveSingleLinear(clean);

  } catch (e) {
    return {
      answer: "❌ Error",
      steps: ["Invalid linear equation format"]
    };
  }
}

// =====================
// SINGLE VARIABLE SOLVER (IMPROVED)
// Supports: x+5=10, -x+4=10, 0.5x-1=3
// =====================
function solveSingleLinear(eq) {

  let [left, right] = eq.split("=");

  if (!left || right === undefined) throw new Error("Invalid");

  right = parseFloat(right);

  // normalize: bring everything to ax + b form
  let match = left.match(/([+\-]?\d*\.?\d*)x([+\-]?\d*\.?\d+)?/);

  if (!match) throw new Error("Invalid format");

  let a = match[1];
  let b = match[2];

  a = (a === "" || a === "+") ? 1 :
      (a === "-") ? -1 : parseFloat(a);

  b = b ? parseFloat(b) : 0;

  if (isNaN(a) || isNaN(right)) throw new Error("NaN detected");

  let step1 = right - b;
  let x = step1 / a;

  return {
    answer: `✅ x = ${x}`,
    steps: [
      `📘 Equation: ${eq}`,
      `📗 Rearranged: ${a}x + (${b}) = ${right}`,
      `${a}x = ${right} - (${b})`,
      `${a}x = ${step1}`,
      `x = ${step1} / ${a}`,
      `📕 Final Answer: x = ${x}`
    ]
  };
}

// =====================
// SYSTEM OF LINEAR EQUATIONS (UPGRADED)
// FIXED edge cases + stability
// =====================
function solveLinearSystem(clean) {

  let [eq1, eq2] = clean.split(",");

  if (!eq1 || !eq2) throw new Error("Invalid system");

  function parse(eq) {

    let m = eq.match(
      /^([+\-]?\d*\.?\d*)x([+\-]?\d*\.?\d*)y=([+\-]?\d*\.?\d+)$/
    );

    if (!m) throw new Error("Invalid equation format");

    let a = (m[1] === "" || m[1] === "+") ? 1 :
            (m[1] === "-") ? -1 : parseFloat(m[1]);

    let b = (m[2] === "" || m[2] === "+") ? 1 :
            (m[2] === "-") ? -1 : parseFloat(m[2]);

    let c = parseFloat(m[3]);

    if ([a,b,c].some(isNaN)) throw new Error("NaN detected");

    return { a, b, c };
  }

  let E1 = parse(eq1);
  let E2 = parse(eq2);

  let D = E1.a * E2.b - E2.a * E1.b;

  // =====================
  // EDGE CASES FIXED
  // =====================
  if (Math.abs(D) < 1e-10) {

    let Dx = E1.c * E2.b - E2.c * E1.b;
    let Dy = E1.a * E2.c - E2.a * E1.c;

    if (Math.abs(Dx) < 1e-10 && Math.abs(Dy) < 1e-10) {
      return {
        answer: "♾️ Infinite solutions",
        steps: ["Equations are dependent"]
      };
    }

    return {
      answer: "❌ No solution",
      steps: ["System is inconsistent"]
    };
  }

  let Dx = E1.c * E2.b - E2.c * E1.b;
  let Dy = E1.a * E2.c - E2.a * E1.c;

  let x = Dx / D;
  let y = Dy / D;

  return {
    answer: `✅ x = ${x}, y = ${y}`,
    steps: [
      `📘 System:`,
      `${eq1}`,
      `${eq2}`,
      `📗 Cramer's Rule`,
      `D = ${D}`,
      `Dx = ${Dx}`,
      `Dy = ${Dy}`,
      `x = ${x}`,
      `y = ${y}`,
      `📕 Final Answer`
    ]
  };
}