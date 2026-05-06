// =====================
// STATISTICS ENGINE (ULTRA PRO v2)
// =====================

function solveStatistics(expression){

  try{

    if(!expression || !expression.trim()){
      throw new Error("Empty input");
    }

    let clean = expression
      .toLowerCase()
      .replace(/,/g," ")
      .replace(/\s+/g," ")
      .trim();

    let numbers = clean.match(/-?\d+(\.\d+)?/g);

    if(!numbers || numbers.length === 0){
      return {
        answer: "❌ No valid numbers found",
        steps: ["Provide numbers like: 2, 4, 6, 8"]
      };
    }

    let data = numbers.map(Number);

    if(data.length === 0){
      throw new Error("Invalid dataset");
    }

    let sorted = [...data].sort((a,b)=>a-b);

    // =====================
    // MEAN
    // =====================
    let sum = data.reduce((a,b)=>a+b,0);
    let mean = sum / data.length;

    // =====================
    // MEDIAN
    // =====================
    let mid = Math.floor(sorted.length / 2);
    let median = (sorted.length % 2 === 0)
      ? (sorted[mid - 1] + sorted[mid]) / 2
      : sorted[mid];

    // =====================
    // MODE (FIXED STABILITY)
    // =====================
    let freq = new Map();
    let maxFreq = 0;

    for(let n of data){
      let count = (freq.get(n) || 0) + 1;
      freq.set(n, count);
      if(count > maxFreq) maxFreq = count;
    }

    let mode = [];
    for(let [key, value] of freq.entries()){
      if(value === maxFreq){
        mode.push(key);
      }
    }

    // =====================
    // RANGE
    // =====================
    let range = sorted[sorted.length - 1] - sorted[0];

    // =====================
    // FREQUENCY TABLE (SORTED)
    // =====================
    let freqTable = [...freq.entries()]
      .sort((a,b)=>a[0]-b[0])
      .map(([k,v]) => `${k} : ${v}`)
      .join(" | ");

    // =====================
    // VARIANCE (POPULATION)
    // =====================
    let variance = data.reduce((acc,val)=>{
      return acc + Math.pow(val - mean, 2);
    },0) / data.length;

    // =====================
    // SAMPLE VARIANCE (OPTIONAL FIX)
    // =====================
    let sampleVariance = data.length > 1
      ? data.reduce((acc,val)=>{
          return acc + Math.pow(val - mean, 2);
        },0) / (data.length - 1)
      : 0;

    let stdDev = Math.sqrt(variance);

    // rounding
    mean = +mean.toFixed(6);
    median = +median.toFixed(6);
    variance = +variance.toFixed(6);
    sampleVariance = +sampleVariance.toFixed(6);
    stdDev = +stdDev.toFixed(6);

    // =====================
    // OUTPUT
    // =====================
    return {
      answer: `✅ Mean=${mean}, Median=${median}, Mode=${mode.join(",")}, Range=${range}, σ=${stdDev}`,

      steps: [
        `📘 Data: ${data.join(", ")}`,
        `📗 Sorted: ${sorted.join(", ")}`,

        `📙 Mean = ${sum} / ${data.length} = ${mean}`,
        `📙 Median = ${median}`,
        `📙 Mode = ${mode.join(", ")}`,

        `📙 Range = ${range}`,
        `📙 Variance = ${variance}`,
        `📙 Sample Variance = ${sampleVariance}`,
        `📙 Standard Deviation = ${stdDev}`,

        `📙 Frequency Table`,
        freqTable
      ]
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: [
        "Statistics engine failed safely",
        "Check input format"
      ]
    };
  }
}