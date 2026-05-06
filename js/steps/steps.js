// =====================
// AI TEACHER ENGINE v4 FINAL (CLEAN BUILD)
// =====================

function AITeacherV4(type, data = {}, result = "") {

  try {

    // safety fallback
    if (typeof explainStep !== "function") {
      return ["❌ Step engine missing (explainStep not found)"];
    }

    const steps = [];

    // =====================
    // STEP 1: UNDERSTANDING
    // =====================
    steps.push(
      explainStep(
        "🧠 Step 1: Understand Problem",
        data.input || data.expression || "Given expression"
      )
    );

    // =====================
    // STEP 2: CONCEPT
    // =====================
    steps.push(
      explainStep(
        "📘 Step 2: Concept",
        getConcept(type)
      )
    );

    // =====================
    // STEP 3: HINT (SMART)
    // =====================
    steps.push(
      explainStep(
        "💡 Hint",
        getHint(type)
      )
    );

    // =====================
    // STEP 4: BREAKDOWN ENGINE
    // =====================
    const breakdown = getBreakdown(type, data);

    if (Array.isArray(breakdown) && breakdown.length) {
      steps.push(...breakdown);
    } else {
      steps.push(
        explainStep(
          "📙 Step 3: Breakdown",
          "No specific breakdown available, use general rules"
        )
      );
    }

    // =====================
    // STEP 5: FINAL ANSWER
    // =====================
    steps.push(
      explainStep(
        "📕 Final Answer",
        result || "No result computed"
      )
    );

    return steps;

  } catch (e) {

    return [
      explainStep(
        "❌ Error",
        "AI Teacher Engine failed safely"
      )
    ];
  }
}

function getHint(type){

  switch(type){

    case "quadratic":
      return "Use discriminant D = b² - 4ac → then apply quadratic formula";

    case "derivative":
      return "Apply power rule: d/dx(xⁿ) = n·xⁿ⁻¹";

    case "integral":
      return "Increase power by 1, then divide by new power";

    case "matrix":
      return "2x2: ad - bc | 3x3: cofactor expansion";

    case "vector":
      return "Use magnitude √(x² + y²) or dot product formula";

    case "percentage":
      return "(part ÷ total) × 100";

    case "linear":
      return "Isolate variable step-by-step";

    case "trigonometry":
      return "Convert degrees to radians if needed";

    case "statistics":
      return "Mean = sum / count, then median/mode";

    case "grouped":
      return "Use midpoint × frequency method";

    default:
      return "Break problem into small logical steps";
  }
}

function getBreakdown(type, data = {}){

  switch(type){

    case "quadratic":
      return [
        explainStep("📘 Coefficients",
          `a=${data.a ?? "?"}, b=${data.b ?? "?"}, c=${data.c ?? "?"}`),

        explainStep("📗 Discriminant",
          `D = ${data.D ?? "?"}`),

        explainStep("📙 Formula",
          "x = (-b ± √D) / 2a")
      ];

    case "derivative":
      return [
        explainStep("📘 Step 1",
          "Split expression into terms"),

        explainStep("📗 Step 2",
          "Apply power rule"),

        explainStep("📙 Step 3",
          "Simplify result")
      ];

    case "integral":
      return [
        explainStep("📘 Step 1",
          "Identify integration rule"),

        explainStep("📗 Step 2",
          "Increase power by 1"),

        explainStep("📙 Step 3",
          "Divide by new exponent")
      ];

    case "matrix":
      return [
        explainStep("📘 Step 1",
          "Identify matrix type"),

        explainStep("📗 Step 2",
          "Apply determinant or inverse rule"),

        explainStep("📙 Step 3",
          "Compute final value")
      ];

    case "vector":
      return [
        explainStep("📘 Step 1",
          "Identify vector components"),

        explainStep("📗 Step 2",
          "Apply vector formula"),

        explainStep("📙 Step 3",
          "Calculate result")
      ];

    case "percentage":
      return [
        explainStep("📘 Step 1",
          `Part = ${data.obtained ?? "?"}, Total = ${data.total ?? "?"}`),

        explainStep("📗 Step 2",
          "(Part / Total) × 100"),

        explainStep("📙 Step 3",
          "Compute percentage")
      ];

    case "grouped":
      return [
        explainStep("📘 Step 1",
          "Find midpoints"),

        explainStep("📗 Step 2",
          "Multiply f × x"),

        explainStep("📙 Step 3",
          "Mean = Σfx / Σf")
      ];

    case "linear":
      return [
        explainStep("📘 Step 1",
          "Rearrange equation"),

        explainStep("📗 Step 2",
          "Isolate variable"),

        explainStep("📙 Step 3",
          "Solve value")
      ];

    default:
      return [
        explainStep("📘 Step",
          "Apply step-by-step arithmetic reasoning")
      ];
  }
}