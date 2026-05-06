// =====================
// parser.js FINAL v10
// ULTRA AI SMART ROUTER
// Supports All Solvers
// =====================

// =====================
// MAIN ENTRY
// =====================
function parseInput(inputRaw){

  if(!inputRaw || !String(inputRaw).trim()) return [];

  let text = normalizeInput(inputRaw);
  let chunks = splitQuestions(text);

  let results = [];

  chunks.forEach(raw => {

    let obj = detectQuestion(raw);

    if(obj) results.push(obj);

  });

  return results;
}

// =====================
// NORMALIZER
// =====================
function normalizeInput(text){

  return String(text)
    .toLowerCase()

    // words cleanup
    .replace(/what's|whats/g,"what is")
    .replace(/calculate|solve|find|answer|evaluate|please/g,"")

    // symbols normalize
    .replace(/÷/g,"/")
    .replace(/×/g,"*")
    .replace(/π/g,"pi")
    .replace(/²/g,"^2")
    .replace(/³/g,"^3")

    // spacing
    .replace(/\s+/g," ")
    .trim();
}

// =====================
// MULTI QUESTION SPLIT
// SAFE (semicolon not split)
// =====================
function splitQuestions(text){

  return text
    .split(/\n|\band\b/)
    .map(v => v.trim())
    .filter(Boolean);
}

// =====================
// DETECTOR CORE
// =====================
function detectQuestion(raw){

  let clean = raw
    .replace(/\s+/g,"")
    .replace(/²/g,"^2")
    .replace(/³/g,"^3");

  // =====================
  // PERCENTAGE
  // 500,450
  // 500/450
  // 20% of 50
  // =====================
  if(
    /^\d+(\.\d+)?[,\/]\d+(\.\d+)?$/.test(clean) ||
    /%/.test(clean)
  ){
    return {
      type:"percentage",
      expression:clean
    };
  }

  // =====================
  // DERIVATIVE
  // d/dx x^2
  // derivative x^2
  // =====================
  if(/d\/dx|derivative/.test(clean)){
    return {
      type:"derivative",
      expression:raw
    };
  }

  // =====================
  // INTEGRAL
  // integrate x^2
  // ∫x^2
  // =====================
  if(/integrate|∫|integral/.test(clean)){
    return {
      type:"integral",
      expression:raw
    };
  }

  // =====================
  // GROUPED DATA
  // 0-10:2,10-20:5
  // =====================
  if(/\d+\-\d+:\d+/.test(clean)){
    return {
      type:"grouped",
      expression:clean
    };
  }

  // =====================
  // MATRICES
  // [[1,2],[3,4]]
  // inverse[[1,2],[3,4]]
  // =====================
  if(/\[\[/.test(clean)){
    return {
      type:"matrix",
      expression:clean
    };
  }

  // =====================
  // VECTORS
  // |3,4|
  // dot(...)
  // cross(...)
  // proj(...)
  // angle(...)
  // unit(...)
  // =====================
  if(
    /^\|.*\|$/.test(clean) ||
    /dot\(|cross\(|proj\(|angle\(|unit\(|vector/.test(clean)
  ){
    return {
      type:"vector",
      expression:clean
    };
  }

  // =====================
  // STATISTICS
  // 2,4,6,8
  // mean 2,4,6
  // =====================
  if(
    /^\d+(\.\d+)?(,\d+(\.\d+)?)+$/.test(clean) ||
    /mean|median|mode|range|variance|std/.test(clean)
  ){
    return {
      type:"statistics",
      expression:clean
    };
  }

  // =====================
  // TRIGONOMETRY
  // sin(30)
  // =====================
  if(/sin|cos|tan|asin|acos|atan/.test(clean)){
    return {
      type:"trigonometry",
      expression:clean
    };
  }

  // =====================
  // GEOMETRY
  // =====================
  if(/circle|triangle|rectangle|square|sphere|cone|cylinder/.test(clean)){
    return {
      type:"geometry",
      expression:raw
    };
  }

  // =====================
  // QUADRATIC
  // x^2+5x+6=0
  // =====================
  if(/x\^2/.test(clean)){
    return {
      type:"quadratic",
      expression:clean
    };
  }

  // =====================
  // LINEAR
  // 2x+4=10
  // x-y=2
  // =====================
  if(
    /=/.test(clean) &&
    /x|y/.test(clean) &&
    !/x\^2|y\^2/.test(clean)
  ){
    return {
      type:"linear",
      expression:clean
    };
  }

  // =====================
  // GENERAL MATH
  // =====================
  return {
    type:"general",
    expression:clean || raw
  };
}