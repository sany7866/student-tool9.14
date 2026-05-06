// =====================
// DERIVATIVE ENGINE (ULTRA PRO v2 SAFE + STRUCTURED)
// =====================

// =====================
// MAIN FUNCTION
// =====================
function solveDerivative(expression){

  try{

    let clean = expression
      .toLowerCase()
      .replace(/\s+/g,"")
      .replace(/d\/dx/g,"");

    // =====================
    // NORMALIZATION LAYER (IMPORTANT FIX)
    // =====================
    clean = clean
      .replace(/(\d)(x)/g, "$1*$2")
      .replace(/(\d)\(/g, "$1*(");

    // =====================
    // TERM SEGMENTATION (IMPROVED)
    // =====================
    let terms = clean.match(
      /[\+\-]?[^+\-]+/g
    );

    if(!terms){
      return {
        answer: "❌ Invalid derivative",
        steps: []
      };
    }

    let results = [];
    let steps = [
      `📘 Given: ${expression}`,
      `📗 Apply differentiation rules`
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

        let coeff = a * n;
        let pow = n - 1;

        let out = (pow === 0)
          ? `${coeff}`
          : `${coeff}x^${pow}`;

        results.push(out);
        steps.push(`📙 d/dx(${term}) = ${out}`);
        return;
      }

      // =====================
      // LINEAR
      // =====================
      let linear = term.match(/^([\+\-]?\d*\.?\d*)x$/);

      if(linear){

        let a = parseFloat(linear[1] || 1);

        results.push(`${a}`);
        steps.push(`📙 d/dx(${term}) = ${a}`);
        return;
      }

      // =====================
      // CONSTANT
      // =====================
      if(/^[\+\-]?\d+(\.\d+)?$/.test(term)){
        steps.push(`📙 d/dx(${term}) = 0`);
        return;
      }

      // =====================
      // TRIG (CHAIN RULE FIX)
      // =====================
      let sin = term.match(/^sin\((.+)\)$/);
      if(sin){
        let inner = sin[1];
        results.push(`cos(${inner})·(${deriveInner(inner)})`);
        steps.push(`📙 sin(u) → cos(u)·u'`);
        return;
      }

      let cos = term.match(/^cos\((.+)\)$/);
      if(cos){
        let inner = cos[1];
        results.push(`-sin(${inner})·(${deriveInner(inner)})`);
        steps.push(`📙 cos(u) → -sin(u)·u'`);
        return;
      }

      let tan = term.match(/^tan\((.+)\)$/);
      if(tan){
        let inner = tan[1];
        results.push(`sec^2(${inner})·(${deriveInner(inner)})`);
        steps.push(`📙 tan(u) → sec²(u)·u'`);
        return;
      }

      // =====================
      // EXPONENTIAL
      // =====================
      let exp = term.match(/^e\^\((.+)\)$/);
      if(exp){
        let inner = exp[1];
        results.push(`e^(${inner})·(${deriveInner(inner)})`);
        steps.push(`📙 e^u → e^u·u'`);
        return;
      }

      // =====================
      // LOG
      // =====================
      let log = term.match(/^ln\((.+)\)$/);
      if(log){
        let inner = log[1];
        results.push(`1/(${inner})·(${deriveInner(inner)})`);
        steps.push(`📙 ln(u) → u'/u`);
        return;
      }

    });

    let final = results.join(" + ")
      .replace(/\+\s\-/g,"- ")
      .trim();

    if(!final) final = "0";

    steps.push(`📕 Final Answer: ${final}`);

    return {
      answer: `✅ ${final}`,
      steps
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Derivative engine failed safely"]
    };
  }
}

// =====================
// INNER DERIVATIVE (IMPROVED BASE)
// =====================
function deriveInner(expr){

  // ax
  let m = expr.match(/^(\d*)x$/);
  if(m){
    return parseFloat(m[1] || 1);
  }

  // ax^n
  let p = expr.match(/^(\d*)x\^(\d+)$/);
  if(p){
    let a = parseFloat(p[1] || 1);
    let n = parseInt(p[2]);
    return `${a*n}x^${n-1}`;
  }

  // fallback (safe, not destructive now)
  return "u'";
}