// =====================
// MATRIX ENGINE (ULTRA PRO v2 SAFE + MODULAR)
// =====================

// =====================
// CORE UTIL
// =====================
function toNum(v){
  let n = parseFloat(v);
  if(isNaN(n)) throw new Error("Invalid number");
  return n;
}

// =====================
// DETERMINANT 2x2 CORE
// =====================
function det2(a,b,c,d){
  return a*d - b*c;
}

// =====================
// DETERMINANT 3x3 CORE
// =====================
function det3(m){

  let [a,b,c,
       d,e,f,
       g,h,i] = m;

  return (
    a * det2(e,f,h,i) -
    b * det2(d,f,g,i) +
    c * det2(d,e,g,h)
  );
}

// =====================
// MAIN DET FUNCTION
// =====================
function solveDeterminant(input){

  try{

    let clean = input.replace(/\s+/g,"");

    // =====================
    // 2x2
    // =====================
    let m2 = clean.match(/\[\[([-\d.]+),([-\d.]+)\],\[\s*([-\d.]+),([-\d.]+)\]\]/);

    if(m2){

      let a = toNum(m2[1]);
      let b = toNum(m2[2]);
      let c = toNum(m2[3]);
      let d = toNum(m2[4]);

      let det = det2(a,b,c,d);

      return {
        answer: `✅ det = ${det}`,
        steps: [
          `📘 ad - bc`,
          `📙 (${a}×${d}) - (${b}×${c})`,
          `📕 = ${det}`
        ]
      };
    }

    // =====================
    // 3x3
    // =====================
    let m3 = clean.match(
      /\[\[([-\d.]+),([-\d.]+),([-\d.]+)\],\[\s*([-\d.]+),([-\d.]+),([-\d.]+)\],\[\s*([-\d.]+),([-\d.]+),([-\d.]+)\]\]/
    );

    if(m3){

      let arr = [
        toNum(m3[1]), toNum(m3[2]), toNum(m3[3]),
        toNum(m3[4]), toNum(m3[5]), toNum(m3[6]),
        toNum(m3[7]), toNum(m3[8]), toNum(m3[9])
      ];

      let det = det3(arr);

      return {
        answer: `✅ det = ${det}`,
        steps: [
          `📘 3x3 Matrix`,
          `📗 Cofactor expansion`,
          `📕 det = ${det}`
        ]
      };
    }

    return {
      answer: "❌ Invalid matrix",
      steps: ["Use 2x2 or 3x3 format"]
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Determinant failed safely"]
    };
  }
}

// =====================
// INVERSE 2x2 (IMPROVED)
// =====================
function solveInverse(input){

  try{

    let clean = input.replace(/\s+/g,"");

    let m = clean.match(/\[\[([-\d.]+),([-\d.]+)\],\[\s*([-\d.]+),([-\d.]+)\]\]/);

    if(!m){
      return {
        answer: "❌ Invalid format",
        steps: []
      };
    }

    let a = toNum(m[1]);
    let b = toNum(m[2]);
    let c = toNum(m[3]);
    let d = toNum(m[4]);

    let det = det2(a,b,c,d);

    if(det === 0){
      return {
        answer: "❌ No inverse exists",
        steps: ["Determinant = 0"]
      };
    }

    let inv = [
      [ d/det, -b/det ],
      [ -c/det, a/det ]
    ].map(r => r.map(x => +x.toFixed(6)));

    return {
      answer: `✅ [[${inv[0]}],[${inv[1]}]]`,
      steps: [
        `📘 det = ${det}`,
        `📗 swap & negate`,
        `📕 inverse computed`
      ]
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Inverse failed safely"]
    };
  }
}