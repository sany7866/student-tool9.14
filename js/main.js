// =====================
// main.js (ULTRA PRO FINAL v2)
// Fully Fixed Controller
// =====================

// =====================
// PAGE INIT
// =====================
window.onload = () => {

  if (typeof initLimit === "function") {
    initLimit();
  }

  if (typeof initSmartInput === "function") {
    initSmartInput();
  }

};

// =====================
// MAIN SOLVER
// =====================
function runSolver() {

  const inputEl = document.getElementById("smartInput");

  if (!inputEl) {
    showErrorSafe("❌ Input box not found");
    return;
  }

  const inputRaw = inputEl.value.trim();

  if (!inputRaw) {
    showErrorSafe("Enter question!");
    return;
  }

  try {

    // =====================
    // PARSE INPUT
    // =====================
    let parsedQuestions = parseInput(inputRaw);

    if (!Array.isArray(parsedQuestions) || !parsedQuestions.length) {
      parsedQuestions = [{
        type: "general",
        expression: inputRaw
      }];
    }

    // =====================
    // CHECK LIMIT
    // =====================
    const firstType = parsedQuestions[0]?.type || "solver";

    if (typeof checkLimit === "function") {
      if (!checkLimit(firstType)) return;
    }

    // =====================
    // SOLVE ALL
    // =====================
    const finalResults = [];

    parsedQuestions.forEach(q => {

      // safety object
      if (!q || typeof q !== "object") {
        q = {
          type: "general",
          expression: inputRaw
        };
      }

      // safety expression
      if (!q.expression || !String(q.expression).trim()) {
        q.expression = inputRaw;
      }

      let result = solveByType(q);

      // fallback result
      if (!result || typeof result !== "object") {
        result = {
          answer: "❌ Error",
          steps: ["Solver failed"]
        };
      }

      finalResults.push({
        input: q.expression,
        answer: result.answer || "❌ Error",
        steps: result.steps || ["No steps available"]
      });

    });

    // =====================
    // DISPLAY
    // =====================
    if (typeof displayResults === "function") {
      displayResults(finalResults);
    } else if (typeof showResults === "function") {
      showResults(finalResults);
    }

    // =====================
    // SAVE HISTORY
    // =====================
    if (typeof saveHistory === "function") {
      saveHistory(
        inputRaw,
        finalResults.map(r => r.answer).join(" | ")
      );
    }

  } catch (error) {

    console.error(error);

    const fail = [{
      input: inputRaw,
      answer: "❌ Error",
      steps: ["Unexpected error occurred"]
    }];

    if (typeof displayResults === "function") {
      displayResults(fail);
    }

  }

}

// =====================
// SOLVER ROUTER
// =====================
function solveByType(q) {

  try {

    switch (q.type) {

      case "percentage":
        return solvePercentage(q.expression);

      case "quadratic":
        return solveQuadratic(q.expression);

      case "trigonometry":
        return solveTrig(q.expression);

      case "derivative":
        return solveDerivative(q.expression);

      case "integral":
        return solveIntegral(q.expression);

      case "linear":
        return solveLinear(q.expression);

      case "statistics":
        return solveStatistics(q.expression);

      case "vector":
        return solveVector(q.expression);

      case "grouped":
        return solveGroupedData(q.expression);

      case "matrix":
        if(q.expression.includes("inverse")){
        return solveInverse(q.expression);
        }
        return solveDeterminant(q.expression);

      case "geometry":
        if (typeof solveGeometry === "function") {
          return solveGeometry(q.expression);
        }
        return solveGeneral(q.expression);

      default:
        return solveGeneral(q.expression);
    }

  } catch (e) {

    return {
      answer: "❌ Error",
      steps: ["Invalid question or unsupported format"]
    };

  }

}