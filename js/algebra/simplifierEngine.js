// =====================
// simplifierEngine.js
// ULTRA PRO FINAL v2
// Safe + Smart + Compatible
// =====================

function simplifyExpression(expression) {

  try {

    if (expression === null || expression === undefined) return "";

    // preserve numbers directly
    if (typeof expression === "number") {
      return cleanNumber(expression);
    }

    let raw = String(expression).trim();

    if (!raw) return "";

    // if answer contains emoji/text like ✅ x = 3
    if (!/[0-9x+\-*/^.]/i.test(raw)) {
      return raw;
    }

    // =====================
    // CLEAN BASIC FORMAT
    // =====================
    let clean = raw
      .replace(/\s+/g, "")
      .replace(/−/g, "-")
      .replace(/--/g, "+")
      .replace(/\+\+/g, "+")
      .replace(/\+-/g, "-")
      .replace(/-\+/g, "-");

    // =====================
    // PURE NUMBER
    // =====================
    if (/^[+\-]?\d+(\.\d+)?$/.test(clean)) {
      return cleanNumber(parseFloat(clean));
    }

    // =====================
    // EQUATION RESULT PASS THROUGH
    // x = 3
    // y = 5
    // =====================
    if (/^[a-z]\s*=\s*[-+]?\d+(\.\d+)?$/i.test(raw)) {
      return raw;
    }

    // =====================
    // ONLY SIMPLIFY SIMPLE x TERMS
    // Example:
    // 2x+3x-4+1
    // =====================
    let terms = clean.match(/[+\-]?\d*\.?\d*x|[+\-]?\d+\.?\d*/g);

    if (!terms) return raw;

    let variableSum = 0;
    let constantSum = 0;

    terms.forEach(term => {

      if (term.includes("x")) {

        let coeff = term.replace("x", "");

        if (coeff === "" || coeff === "+") coeff = 1;
        else if (coeff === "-") coeff = -1;
        else coeff = parseFloat(coeff);

        variableSum += coeff;

      } else {

        constantSum += parseFloat(term);
      }

    });

    let result = "";

    // x part
    if (variableSum !== 0) {

      if (variableSum === 1) result += "x";
      else if (variableSum === -1) result += "-x";
      else result += cleanNumber(variableSum) + "x";
    }

    // constant part
    if (constantSum !== 0) {

      let val = cleanNumber(Math.abs(constantSum));

      if (result) {
        result += constantSum > 0 ? " + " + val : " - " + val;
      } else {
        result += constantSum < 0 ? "-" + val : val;
      }
    }

    if (!result) result = "0";

    return result;

  } catch (e) {

    return String(expression);
  }
}

// =====================
// CLEAN NUMBER
// =====================
function cleanNumber(num) {

  let n = Number(num);

  if (!isFinite(n)) return String(num);

  return Number(n.toFixed(10)).toString();
}