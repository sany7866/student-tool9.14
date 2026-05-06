// =====================
// INTEGRAL ENGINE (ULTRA PRO v2 SAFE + STRUCTURED)
// =====================

function solveIntegral(expression){

  try{

    if(!expression || !expression.trim()){
      throw new Error("Empty input");
    }

    // =====================
    // CLEAN INPUT
    // =====================
    let clean = expression
      .toLowerCase()
      .replace(/\s+/g,"")
      .replace(/integrate|∫/g,"");

    // =====================
    // NORMALIZATION (IMPORTANT FIX)
    // =====================
    clean = clean
      .replace(/(\d)(x)/g,"$1*$2")
      .replace(/(\d)\(/g,"$1*(");

    // =====================
    // SAFE TERM SPLIT (IMPROVED)
    // =====================
    let terms = clean.match(/[\+\-]?[^+\-]+/g);

    if(!terms){
      return {
        answer: "❌ Invalid integral",
        steps: ["Try: x^2 + 3x"]
      };
    }

    let results = [];
    let steps = [
      `📘 Given: ∫(${expression.replace(/integrate|∫/gi,"")}) dx`,
      `📗 Apply integration rules`
    ];

    // =====================
    // PROCESS TERMS
    // =====================
    terms.forEach(term => {

      term = term.replace(/\*/g,"");

      // =====================
      // POWER RULE
      // =====================
      let power = term.match(/^([\+\-]?\d*\.?\d*)x\^(\d+)$/);

      if(power){

        let a = parseFloat(power[1] || 1);
        let n = parseInt(power[2]);

        let newPow = n + 1;
        let coeff = a / newPow;

        let out = (coeff === 1)
          ? `x^${newPow}`
          : `${coeff}x^${newPow}`;

        results.push(out);
        steps.push(`📙 ∫(${term}) = ${out}`);
        return;
      }

      // =====================
      // LINEAR RULE
      // =====================
      let linear = term.match(/^([\+\-]?\d*\.?\d*)x$/);

      if(linear){

        let a = parseFloat(linear[1] || 1);
        let out = `${a/2}x^2`;

        results.push(out);
        steps.push(`📙 ∫(${term}) = ${out}`);
        return;
      }

      // =====================
      // CONSTANT RULE
      // =====================
      if(/^[\+\-]?\d+(\.\d+)?$/.test(term)){

        let out = `${term}x`;

        results.push(out);
        steps.push(`📙 ∫(${term}) = ${out}`);
        return;
      }

      // =====================
      // TRIG RULES
      // =====================
      if(term === "sin(x)"){

        results.push("-cos(x)");
        steps.push(`📙 ∫sin(x) = -cos(x)`);
        return;
      }

      if(term === "cos(x)"){

        results.push("sin(x)");
        steps.push(`📙 ∫cos(x) = sin(x)`);
        return;
      }

      if(term === "tan(x)"){

        results.push("-ln|cos(x)|");
        steps.push(`📙 ∫tan(x) = -ln|cos(x)|`);
        return;
      }

    });

    // =====================
    // FINAL OUTPUT
    // =====================
    let final = results.join(" + ")
      .replace(/\+\s\-/g,"- ")
      .trim();

    if(!final) final = "0";

    steps.push(`📕 Final Answer: ${final} + C`);

    return {
      answer: `✅ ${final} + C`,
      steps,
      integral_constant: "C"
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Integral engine failed safely"]
    };
  }
}