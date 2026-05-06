// =====================
// QUADRATIC SOLVER FINAL v4
// 100% Safe | No Dependency | Production Ready
// =====================

function solveQuadratic(expression){

  try{

    // =====================
    // CLEAN INPUT
    // =====================
    let clean = String(expression)
      .toLowerCase()
      .replace(/\s+/g,"")
      .replace(/²/g,"^2");

    // remove =0 if present
    clean = clean.replace(/=0$/,"");

    // =====================
    // MATCH ax^2 + bx + c
    // supports:
    // x^2+5x+6
    // 2x^2-3x+1
    // -x^2+x-7
    // =====================
    let m = clean.match(
      /^([+\-]?\d*\.?\d*)x\^2([+\-]?\d*\.?\d*)x([+\-]?\d*\.?\d+)$/
    );

    if(!m){
      return {
        answer:"❌ Invalid quadratic",
        steps:[
          "Use format: x^2+5x+6=0",
          "Example: 2x^2-3x+1=0"
        ]
      };
    }

    // =====================
    // SAFE PARSE
    // =====================
    let a = parseCoeff(m[1],1);
    let b = parseCoeff(m[2],1);
    let c = parseFloat(m[3]);

    if([a,b,c].some(v => isNaN(v))){
      throw new Error("Invalid coefficients");
    }

    if(a === 0){
      return {
        answer:"❌ Not quadratic",
        steps:["a cannot be 0"]
      };
    }

    // =====================
    // DISCRIMINANT
    // =====================
    let D = b*b - 4*a*c;

    let steps = [
      `📘 Equation: ${a}x² + ${b}x + ${c} = 0`,
      `📗 a = ${a}, b = ${b}, c = ${c}`,
      `📙 D = b² - 4ac = ${D}`
    ];

    const round = n => Number(n.toFixed(6));

    // =====================
    // TWO REAL ROOTS
    // =====================
    if(D > 0){

      let x1 = round((-b + Math.sqrt(D)) / (2*a));
      let x2 = round((-b - Math.sqrt(D)) / (2*a));

      steps.push(`📕 Two real roots`);
      steps.push(`x₁ = ${x1}`);
      steps.push(`x₂ = ${x2}`);

      return {
        answer:`✅ x = ${x1}, ${x2}`,
        steps
      };
    }

    // =====================
    // ONE ROOT
    // =====================
    if(Math.abs(D) < 1e-12){

      let x = round(-b / (2*a));

      steps.push(`📕 Repeated root`);
      steps.push(`x = ${x}`);

      return {
        answer:`✅ x = ${x}`,
        steps
      };
    }

    // =====================
    // COMPLEX ROOTS
    // =====================
    let real = round(-b / (2*a));
    let imag = round(Math.sqrt(-D) / (2*a));

    steps.push(`📕 Complex roots`);
    steps.push(`x = ${real} ± ${imag}i`);

    return {
      answer:`✅ x = ${real} ± ${imag}i`,
      steps
    };

  }catch(e){

    return {
      answer:"❌ Error",
      steps:["Quadratic solving failed"]
    };
  }
}


// =====================
// HELPER
// =====================
function parseCoeff(str, defaultVal){

  if(str === "" || str === "+") return defaultVal;
  if(str === "-") return -defaultVal;

  return parseFloat(str);
}