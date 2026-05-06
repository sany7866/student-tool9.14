// =====================
// GROUPED DATA ENGINE (ULTRA PRO v2 SAFE)
// =====================

function solveGroupedData(expression){

  try{

    if(!expression || !expression.trim()){
      throw new Error("Empty input");
    }

    let clean = expression
      .toLowerCase()
      .replace(/\s+/g,"");

    let parts = clean.split(",");

    let classes = [];

    // =====================
    // PARSING (IMPROVED REGEX)
    // =====================
    parts.forEach(p=>{

      let m = p.match(/([-\d.]+)-([-\d.]+):([-\d.]+)/);

      if(m){

        let lower = parseFloat(m[1]);
        let upper = parseFloat(m[2]);
        let freq = parseFloat(m[3]);

        if(isNaN(lower) || isNaN(upper) || isNaN(freq)) return;

        if(upper < lower) return; // safety guard

        let mid = (lower + upper) / 2;

        classes.push({
          lower,
          upper,
          freq,
          mid,
          fx: mid * freq
        });
      }
    });

    if(classes.length === 0){
      return {
        answer: "❌ Invalid grouped data",
        steps: ["Format: 0-10:5,10-20:3"]
      };
    }

    // =====================
    // SUMS
    // =====================
    let totalF = 0;
    let totalFX = 0;

    classes.forEach(c=>{
      totalF += c.freq;
      totalFX += c.fx;
    });

    let mean = totalFX / totalF;

    // =====================
    // CUMULATIVE FREQUENCY
    // =====================
    let cf = 0;
    classes.forEach(c=>{
      cf += c.freq;
      c.cf = cf;
    });

    // =====================
    // SORT SAFETY (important for stats)
    // =====================
    classes.sort((a,b)=>a.lower - b.lower);

    // =====================
    // ROUNDING CONSISTENCY
    // =====================
    mean = +mean.toFixed(6);

    // =====================
    // TABLE DATA (NO HTML)
    // =====================
    let tableData = classes.map(c=>({
      class: `${c.lower}-${c.upper}`,
      f: c.freq,
      mid: c.mid,
      fx: c.fx,
      cf: c.cf
    }));

    return {
      answer: `✅ Grouped Mean = ${mean}`,

      steps: [
        `📘 Grouped Data`,
        `📗 Σf = ${totalF}`,
        `📗 Σfx = ${totalFX}`,
        `📙 Mean = Σfx / Σf = ${mean}`,
        `📕 Final Answer = ${mean}`
      ],

      table: tableData
    };

  } catch(e){

    return {
      answer: "❌ Error",
      steps: ["Grouped data calculation failed safely"]
    };
  }
}