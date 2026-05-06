function initSmartInput() {
  const input =
    document.getElementById("smartInput") ||
    document.getElementById("question");

  if (!input) return;

  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = input.scrollHeight + "px";
  });
}

// =====================
// DISPLAY RESULTS (ULTRA PRO - SAFE FIXED)
// =====================

function displayResults(results){

  const resultBox = document.getElementById("result");
  const stepsBox  = document.getElementById("steps");

  if(!resultBox) return;

  // =====================
  // CLEAR OLD
  // =====================
  resultBox.innerHTML = "";
  if(stepsBox) stepsBox.innerHTML = "";

  // =====================
  // EMPTY CHECK
  // =====================
  if(!results || !Array.isArray(results) || results.length === 0){
    resultBox.innerHTML = "❌ No result";
    return;
  }

  let allSteps = [];

  // =====================
  // SAFE TEXT
  // =====================
  function safeText(text){
    return String(text ?? "")
      .replace(/&/g,"&amp;")
      .replace(/</g,"&lt;")
      .replace(/>/g,"&gt;")
      .replace(/"/g,"&quot;")
      .replace(/'/g,"&#39;");
  }

  // =====================
  // LOOP ALL RESULTS
  // =====================
  results.forEach((res, index) => {

    let card = document.createElement("div");
    card.className = "result-card";

    // =====================
    // HEADER
    // =====================
    let title = document.createElement("div");
    title.className = "result-title";
    title.innerText = `🧮 Q${index + 1}: ${res.input || "Question"}`;

    // =====================
    // ANSWER
    // =====================
    let answer = document.createElement("div");
    answer.className = "result-answer";
    answer.innerText = res.answer || "❌ No Answer";

    // =====================
    // BUTTON
    // =====================
    let btn = document.createElement("button");
    btn.className = "toggle-steps-btn";
    btn.type = "button";
    btn.innerText = "📘 Show Steps";

    // =====================
    // STEPS
    // =====================
    let steps = document.createElement("div");
    steps.className = "result-steps";
    steps.style.display = "none";

    let stepData = Array.isArray(res.steps) ? res.steps : ["No steps available"];

    steps.innerHTML = stepData
      .map(step => `<p>${safeText(step)}</p>`)
      .join("");

    allSteps.push(steps);

    // =====================
    // TOGGLE LOGIC (SMART 🔥)
    // =====================
    btn.onclick = () => {

      let isOpen = steps.style.display === "block";

      // close all first
      allSteps.forEach(s => s.style.display = "none");

      document.querySelectorAll(".toggle-steps-btn")
        .forEach(b => b.innerText = "📘 Show Steps");

      if(!isOpen){
        steps.style.display = "block";
        btn.innerText = "❌ Hide Steps";
      }

    };

    // =====================
    // APPEND
    // =====================
    card.appendChild(title);
    card.appendChild(answer);
    card.appendChild(btn);
    card.appendChild(steps);

    resultBox.appendChild(card);

  });

}

// =====================
// SAFE UI ENGINE FINAL
// =====================

function renderTool(title, placeholder){

  document.getElementById("tool-area").innerHTML = `
    <h3>${title}</h3>

    <input id="smartInput" placeholder="${placeholder}" />

    <button onclick="runSolver()">Solve</button>

    <div id="result"></div>
    <div id="steps"></div>
  `;
}

// =====================
// LOADERS
// =====================

function loadPercentageTool(){
  renderTool("Percentage Tool","50,20 or 25%");
}

function loadAlgebraTool(){
  renderTool("Algebra Solver","x^2+5x+6=0");
}

function loadArithmeticTool(){
  renderTool("Arithmetic","2+3*4");
}

function loadGeometryTool(){
  renderTool("Geometry","circle radius 7");
}

function loadTrigonometryTool(){
  renderTool("Trigonometry","sin(30)");
}

function loadCalculusTool(){
  renderTool("Calculus","d/dx x^2");
}

function loadStatisticsTool(){
  renderTool("Statistics","2,4,6,8");
}

function loadVectorsTool(){
  renderTool("Vectors","dot(1,2;3,4)");
}

function loadMatricesTool(){
  renderTool("Matrices","[[1,2],[3,4]]");
}

function loadGroupedTool(){
  renderTool("Grouped Data","0-10:2,10-20:5");
}

function loadSmartSolver(){
  renderTool("Smart Math Solver","Ask anything...");
}