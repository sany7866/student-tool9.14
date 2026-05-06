// =====================
// CORE MATH ENGINE
// =====================

function evaluateMath(expression){

  let clean = expression
    .toLowerCase()
    .replace(/\s+/g,"")
    .replace(/×/g,"*")
    .replace(/÷/g,"/")
    .replace(/\^/g,"**")
    .replace(/π/g,"Math.PI")
    .replace(/\be\b/g,"Math.E");

  clean = clean
    .replace(/sqrt\(([^)]+)\)/gi,"Math.sqrt($1)")
    .replace(/log\(([^)]+)\)/gi,"Math.log10($1)")
    .replace(/ln\(([^)]+)\)/gi,"Math.log($1)")
    .replace(/abs\(([^)]+)\)/gi,"Math.abs($1)")
    .replace(/sin\(([^)]+)\)/gi,"Math.sin(($1)*Math.PI/180)")
    .replace(/cos\(([^)]+)\)/gi,"Math.cos(($1)*Math.PI/180)")
    .replace(/tan\(([^)]+)\)/gi,"Math.tan(($1)*Math.PI/180)");

  clean = clean.replace(/(\d+)%/g,"($1/100)");

  if(!/^[0-9+\-*/().,MathPIElogabsincoztan]+$/i.test(clean)){
    throw new Error("Invalid Expression");
  }

  let result = Function('"use strict"; return (' + clean + ')')();

  if(typeof result === "number"){
    result = parseFloat(result.toFixed(6)).toString();
  }

  return result;
}