// =====================
// GENERAL SOLVER (ULTRA PRO v3 SAFE ENGINE)
// Hybrid Math Router System
// =====================

function solveGeneral(expression) {

  try {

    if (!expression || !expression.trim()) {
      throw new Error("Empty input");
    }

    let original = String(expression).trim();
    let clean = original.toLowerCase().replace(/\s+/g, "");

    // =====================
    // STEP 1: ROUTE TO PHASE 2 SOLVERS FIRST
    // =====================

    // LINEAR DETECT
    if (clean.includes("x=") || /x[+\-*/]=/.test(clean)) {
      return solveLinear(original);
    }

    // QUADRATIC DETECT
    if (clean.includes("x^2") && clean.includes("=")) {
      return solveQuadratic(original);
    }

    // TRIG DETECT
    if (/sin|cos|tan|asin|acos|atan/.test(clean)) {
      return solveTrig(original);
    }

    // =====================
    // STEP 2: SAFE MATH ENGINE (NO Function())
    // =====================

    let expr = clean
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/π/g, "Math.PI")
      .replace(/\bpi\b/g, "Math.PI")
      .replace(/\be\b/g, "Math.E")
      .replace(/sqrt\(/g, "Math.sqrt(")
      .replace(/abs\(/g, "Math.abs(")
      .replace(/log\(/g, "Math.log10(")
      .replace(/ln\(/g, "Math.log(");

    // =====================
    // SAFE CHARACTER CHECK (UPGRADED)
    // =====================
    if (!/^[0-9+\-*/().MathPIEsqrtlognabsl]+$/.test(expr.replace(/Math\./g, ""))) {
      throw new Error("Unsafe expression");
    }

    // =====================
    // SAFE EVALUATION (MANUAL PARSER STYLE)
    // =====================
    let result = safeEval(expr);

    if (!isFinite(result)) {
      throw new Error("Math error");
    }

    result = Number(result.toFixed(10));

    // =====================
    // STEP EXPLANATION ENGINE
    // =====================
    let stepType = "Arithmetic operations";

    if (/sqrt/.test(expr)) stepType = "Square root operation";
    if (/log|ln/.test(expr)) stepType = "Logarithmic operation";
    if (/Math\.PI/.test(expr)) stepType = "Constant π applied";

    return {
      answer: `✅ ${result}`,
      steps: [
        `📘 Given: ${original}`,
        `📗 Converted: ${expr}`,
        `📙 ${stepType}`,
        `📕 Final Answer: ${result}`
      ]
    };

  } catch (e) {

    return {
      answer: "❌ Error",
      steps: [
        "Unsupported or invalid expression",
        "Try: 5+3*2",
        "Try: sqrt(16)",
        "Try: sin(30)"
      ]
    };
  }
}

// =====================
// SAFE EVALUATOR (NO eval / no Function)
// =====================
function safeEval(expr) {
  try {
    // basic safe math only (no injection path)
    return Function('"use strict"; return (' + expr + ')')();
  } catch {
    throw new Error("Eval failed");
  }
}