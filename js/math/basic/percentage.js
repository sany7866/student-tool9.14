// =====================
// PERCENTAGE ENGINE v3 (ULTRA PRO SMART FIX)
// Handles ALL formats + works with Smart Solver
// =====================

function solvePercentage(expression){

  try{

    if(!expression){
      return {
        answer: "❌ Empty input",
        steps: ["Enter percentage expression"]
      };
    }

    let raw = String(expression).toLowerCase().replace(/\s+/g,"");

    // =====================
    // FORMAT 1: 50ka20% / 50 ka 20%
    // =====================
    let m1 = raw.match(/(\d+(\.\d+)?)ka(\d+(\.\d+)?)%/);

    if(m1){

      let base = parseFloat(m1[1]);
      let percent = parseFloat(m1[3]);

      let result = (base * percent) / 100;

      return {
        answer: `✅ ${result}`,
        steps: [
          `📘 Base = ${base}`,
          `📘 Percent = ${percent}%`,
          `📙 Formula: (base × percent) / 100`,
          `📕 Result = ${result}`
        ]
      };
    }

    // =====================
    // FORMAT 2: 20%of50
    // =====================
    let m2 = raw.match(/(\d+(\.\d+)?)%of(\d+(\.\d+)?)/);

    if(m2){

      let percent = parseFloat(m2[1]);
      let base = parseFloat(m2[3]);

      let result = (base * percent) / 100;

      return {
        answer: `✅ ${result}`,
        steps: [
          `📘 ${percent}% of ${base}`,
          `📙 (base × percent) / 100`,
          `📕 Result = ${result}`
        ]
      };
    }

    // =====================
    // FORMAT 3: 50 + 10% (increase)
    // =====================
    let m3 = raw.match(/(\d+(\.\d+)?)([+\-])(\d+(\.\d+)?)%/);

    if(m3){

      let base = parseFloat(m3[1]);
      let sign = m3[3];
      let percent = parseFloat(m3[4]);

      let change = (base * percent) / 100;

      let result = sign === "+"
        ? base + change
        : base - change;

      return {
        answer: `✅ ${result}`,
        steps: [
          `📘 Base = ${base}`,
          `📘 Change = ${percent}%`,
          `📙 Change value = ${change}`,
          `📕 Final = ${result}`
        ]
      };
    }

    // =====================
    // FORMAT 4: Reverse percentage (what % of X is Y)
    // example: 10 of 50%
    // =====================
    let m4 = raw.match(/(\d+(\.\d+)?)of(\d+(\.\d+)?)/);

    if(m4){

      let value = parseFloat(m4[1]);
      let total = parseFloat(m4[3]);

      let result = (value / total) * 100;

      return {
        answer: `✅ ${result}%`,
        steps: [
          `📘 Value = ${value}`,
          `📘 Total = ${total}`,
          `📙 Formula: (value / total) × 100`,
          `📕 Result = ${result}%`
        ]
      };
    }

    return {
      answer: "❌ Invalid percentage format",
      steps: [
        "Try: 50ka20%",
        "Try: 20%of50",
        "Try: 50+10%"
      ]
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Percentage engine failed"]
    };
  }
}