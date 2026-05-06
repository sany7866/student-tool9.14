// =====================
// TRIGONOMETRY SOLVER (ULTRA PRO v2 SAFE)
// =====================

function solveTrig(expression){

  try{

    let clean = expression
      .toLowerCase()
      .replace(/\s+/g,"");

    // =====================
    // 1️⃣ IDENTITY ENGINE (FLEXIBLE)
    // =====================
    if(
      clean.includes("sin^2") &&
      clean.includes("cos^2") &&
      clean.includes("+")
    ){
      return {
        answer: "✅ 1",
        steps: [
          `📘 Identity detected`,
          `sin²x + cos²x = 1`,
          `📕 Final Answer: 1`
        ]
      };
    }

    // =====================
    // 2️⃣ INVERSE TRIG (SAFE + FLEXIBLE)
    // =====================
    let invMatch = clean.match(
      /(asin|acos|atan|sin⁻¹|cos⁻¹|tan⁻¹)\(?([\-]?\d+(\.\d+)?)\)?/
    );

    if(invMatch){

      let func = invMatch[1];
      let value = parseFloat(invMatch[2]);

      const map = {
        "asin":"asin","sin⁻¹":"asin",
        "acos":"acos","cos⁻¹":"acos",
        "atan":"atan","tan⁻¹":"atan"
      };

      let jsFunc = map[func];

      if(!jsFunc || !Math[jsFunc]){
        return {
          answer: "❌ Unsupported function",
          steps: []
        };
      }

      // =====================
      // DOMAIN CHECK (IMPORTANT FIX)
      // =====================
      if(jsFunc === "asin" || jsFunc === "acos"){
        if(value < -1 || value > 1){
          return {
            answer: "❌ Domain Error",
            steps: ["Input must be between -1 and 1"]
          };
        }
      }

      let rad = Math[jsFunc](value);
      let deg = rad * 180 / Math.PI;

      let result = Number(deg.toFixed(4));

      return {
        answer: `✅ ${result}°`,
        steps: [
          `📘 ${func}(${value})`,
          `📗 Apply inverse function`,
          `📙 Convert radians → degrees`,
          `📕 Result = ${result}°`
        ]
      };
    }

    // =====================
    // 3️⃣ RADIAN SUPPORT (IMPROVED)
    // =====================
    let radMatch = clean.match(
      /(sin|cos|tan)\(?([\-]?\d+(\.\d+)?)(rad)?\)?/
    );

    if(radMatch && radMatch[4]){

      let func = radMatch[1];
      let rad = parseFloat(radMatch[2]);

      let value = Math[func](rad);

      return {
        answer: `✅ ${value.toFixed(6)}`,
        steps: [
          `📘 ${func}(${rad} rad)`,
          `📗 Direct radian input`,
          `📕 Result = ${value.toFixed(6)}`
        ]
      };
    }

    // =====================
    // 4️⃣ DEGREE MODE (DEFAULT)
    // =====================
    let m = clean.match(/(sin|cos|tan)\(?([\-]?\d+(\.\d+)?)\)?/);

    if(!m){
      return {
        answer: "❌ Invalid trig",
        steps: ["Use sin(30), cos(45), tan(60)"]
      };
    }

    let func = m[1];
    let deg = parseFloat(m[2]);

    let rad = deg * Math.PI / 180;

    let value = Math[func](rad);

    // =====================
    // TAN SAFETY FIX
    // =====================
    if(func === "tan" && Math.abs(Math.cos(rad)) < 1e-10){
      return {
        answer: "❌ Undefined",
        steps: ["tan is undefined at this angle"]
      };
    }

    return {
      answer: `✅ ${value.toFixed(6)}`,
      steps: [
        `📘 ${func}(${deg}°)`,
        `📗 Convert to radians`,
        `📙 rad = ${rad.toFixed(6)}`,
        `📕 Result = ${value.toFixed(6)}`
      ]
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Trig solver failed safely"]
    };
  }
}