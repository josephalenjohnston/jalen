/* ============================================================
   Early Retirement Readiness Assessment
   ------------------------------------------------------------
   5 questions, one per dimension. Each answer is worth a
   fixed score (0, 25, 50, 75, 100). Dimension score = that
   answer's value. Overall = mean of the 5 dimension scores.
   Personalized results = overall band verdict + 5 per-dimension
   paragraphs chosen by band + strength/gap callouts.
   ============================================================ */

// ---------- Question + answer data ----------
const QUESTIONS = [
  {
    key: "physical",
    dimension: "Physical Health",
    prompt: "How would you describe your energy and health for an active retirement lifestyle?",
    options: [
      { label: "I'm often tired and have ongoing health issues that limit me.", score: 0 },
      { label: "My energy is inconsistent and a few health concerns slow me down.", score: 25 },
      { label: "I'm generally healthy but could be more active and fit.", score: 50 },
      { label: "I'm active, feel strong, and manage my health well.", score: 75 },
      { label: "I have excellent energy and stamina — ready for anything.", score: 100 }
    ]
  },
  {
    key: "financial",
    dimension: "Financial Readiness",
    prompt: "How prepared are your finances to sustain you without a paycheck?",
    options: [
      { label: "I have little saved and no real plan for replacing my income.", score: 0 },
      { label: "I've started saving but I'm not sure it's enough to retire on yet.", score: 25 },
      { label: "I have meaningful savings but haven't stress-tested my plan.", score: 50 },
      { label: "I have a solid plan with savings, investments, and projected income.", score: 75 },
      { label: "I have multiple income streams and could comfortably retire today.", score: 100 }
    ]
  },
  {
    key: "emotional",
    dimension: "Emotional Readiness",
    prompt: "How do you feel about leaving your career identity behind?",
    options: [
      { label: "My career is who I am — I dread the thought of letting it go.", score: 0 },
      { label: "I'm anxious about losing my title, status, and daily structure.", score: 25 },
      { label: "I have mixed feelings — excited but uncertain about the shift.", score: 50 },
      { label: "I'm mostly at peace with stepping back and starting a new chapter.", score: 75 },
      { label: "I'm genuinely excited — my identity is bigger than my job.", score: 100 }
    ]
  },
  {
    key: "purpose",
    dimension: "Mindset & Purpose",
    prompt: "How clear are you on what will fill your days with meaning?",
    options: [
      { label: "Honestly, I have no idea what I'd do with all that free time.", score: 0 },
      { label: "I have a few vague ideas but nothing concrete or compelling.", score: 25 },
      { label: "I know what I enjoy, but haven't built a real plan around it.", score: 50 },
      { label: "I have clear interests and projects I'm eager to pursue.", score: 75 },
      { label: "I have a strong sense of purpose and a vision I'm ready to live.", score: 100 }
    ]
  },
  {
    key: "lifestyle",
    dimension: "Lifestyle Adaptability",
    prompt: "How comfortable are you adjusting your spending and daily routine?",
    options: [
      { label: "I'm set in my ways — change is stressful and I resist it.", score: 0 },
      { label: "I can adapt, but big lifestyle changes really worry me.", score: 25 },
      { label: "I'm open to adjustments, but prefer things stay familiar.", score: 50 },
      { label: "I adapt well and I'm willing to trade some luxuries for freedom.", score: 75 },
      { label: "I thrive on change and can happily adjust my lifestyle to fit.", score: 100 }
    ]
  }
];

// ---------- Per-dimension feedback copy by band ----------
// Bands: 0 = Not Ready (0-39), 1 = Building (40-59),
//        2 = Approaching (60-79), 3 = Ready (80-100)
const FEEDBACK = {
  physical: [
    "Your physical health is the biggest hurdle between you and an active retirement. Before anything else, partner with your doctor and start small daily habits — a walking routine, better sleep, and consistent meals can change the picture within months.",
    "Your health is workable but not where it needs to be for the lifestyle you want. Pick one keystone habit (movement, sleep, or nutrition) and commit to it for 90 days — building physical capacity now pays dividends for decades.",
    "You're in reasonable shape, but there's real room to upgrade. Adding strength training, a structured cardio routine, or a regular check-in with a coach or doctor could push you from 'fine' to 'thriving' in your retirement years.",
    "Your physical health is a genuine asset. You have the energy and stamina to travel, take on new hobbies, and enjoy active days — keep doing what you're doing and protect this advantage."
  ],
  financial: [
    "Finances are the most urgent area to address. Before considering early retirement, get a clear picture of your numbers: total assets, monthly spending, and the gap between them. A fee-only financial planner can help you build a realistic timeline.",
    "You've made a start, but the math isn't there yet. Run the numbers carefully — most early retirees aim for 25× their annual spending invested. Consider boosting your savings rate, paying down debt, or extending your working timeline by a few years.",
    "You're financially serious but not yet bulletproof. Stress-test your plan against down markets, healthcare costs, and inflation. Sequence-of-returns risk in early retirement is real — a safety buffer and flexible withdrawal strategy will protect you.",
    "Your finances are in excellent shape. You've done the hard work — multiple income paths, a healthy nest egg, and a clear plan. Your remaining task is to optimize taxes and protect what you've built."
  ],
  emotional: [
    "Emotionally, you're not ready to walk away — and that's worth taking seriously. Career identity runs deep; rushing into retirement without working through this often leads to regret. Talk to a therapist or coach about what your career means to you.",
    "There's real anxiety here about losing structure and status. That's normal, but it needs attention. Try a sabbatical, a part-time arrangement, or a 'practice retirement' to test how you'll handle the shift before making it permanent.",
    "You're emotionally aware and mostly on the right track. Spend time before retirement building the non-work parts of your identity — friendships, hobbies, community roles — so the transition feels like an expansion, not a loss.",
    "Emotionally, you're in a great place. You see yourself as more than your job, and that single fact predicts retirement satisfaction better than almost anything else. Trust this clarity."
  ],
  purpose: [
    "Without a sense of purpose, even a wealthy retirement gets lonely fast. This is a critical gap to close. Start experimenting now — volunteer, take a class, pursue a long-deferred interest. Don't retire toward emptiness; retire toward something specific.",
    "You have inklings of what you'd like to do, but inklings won't fill 30 years. Get specific. Write down five things you'd commit to doing weekly in retirement and start sampling them on weekends. Concrete beats vague every time.",
    "You have a working sense of how you'd spend your time, which puts you ahead of most. Sharpen it further: identify one or two pursuits you'd be willing to call a 'second act' — they don't need to pay, just to pull you forward.",
    "You have a powerful sense of purpose, and that's the single best predictor of a happy retirement. Whether it's creative work, family, service, or learning — you're retiring toward something, not away from something."
  ],
  lifestyle: [
    "Adaptability is going to be your steepest learning curve. Early retirement almost always involves trade-offs — less income, different routine, new social patterns. Practice flexibility now in small ways before it's forced on you all at once.",
    "Change makes you uneasy, and that's a risk factor. Early retirement isn't a steady state — markets shift, health changes, plans evolve. Build resilience by deliberately stepping outside familiar routines a few times a month.",
    "You can handle change, especially when it's on your terms. Stay honest with yourself about which luxuries you genuinely value and which are just habit — that distinction will make the financial side of retirement much easier.",
    "Your flexibility is a quiet superpower. Many early retirees fail not because of money but because they can't bend with circumstances. You can — which gives you options most people don't have."
  ]
};

// ---------- Overall band copy ----------
const BANDS = [
  { name: "Not Ready",   className: "band-not-ready",
    verdict: "You have meaningful work to do before early retirement is realistic. That's not bad news — it's a clear roadmap. Focus on the dimensions where you scored lowest and revisit this assessment in 12 months." },
  { name: "Building",    className: "band-building",
    verdict: "You're laying the foundation, but you're not there yet. With focused work over the next 1–3 years on your weakest dimensions, early retirement can move from dream to plan." },
  { name: "Approaching", className: "band-approaching",
    verdict: "You're close. Most of the pieces are in place, and a year or two of targeted work on your gap areas could put you firmly across the line. Don't get complacent — finish strong." },
  { name: "Ready",       className: "band-ready",
    verdict: "You're genuinely ready. You've prepared across all the dimensions that matter, and the early retirement you've imagined is within reach. Your remaining work is execution, not preparation." }
];

// ---------- State ----------
const state = {
  current: 0,
  answers: new Array(QUESTIONS.length).fill(null) // index of chosen option
};

// ---------- Helpers ----------
function bandIndex(score) {
  if (score < 40) return 0;
  if (score < 60) return 1;
  if (score < 80) return 2;
  return 3;
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- Quiz rendering ----------
function renderQuestion() {
  const q = QUESTIONS[state.current];
  const total = QUESTIONS.length;
  const num = state.current + 1;

  document.getElementById("progress-fill").style.width = `${(num / total) * 100}%`;
  document.getElementById("progress-label").textContent = `Question ${num} of ${total}`;
  document.getElementById("quiz-dimension").textContent = q.dimension;
  document.getElementById("quiz-title").textContent = q.prompt;

  const wrap = document.getElementById("quiz-options");
  wrap.innerHTML = "";
  q.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option" + (state.answers[state.current] === i ? " selected" : "");
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", state.answers[state.current] === i ? "true" : "false");
    btn.innerHTML = `<span class="option-dot"></span><span>${opt.label}</span>`;
    btn.addEventListener("click", () => selectOption(i));
    wrap.appendChild(btn);
  });

  document.getElementById("back-btn").disabled = state.current === 0;
  document.getElementById("next-btn").disabled = state.answers[state.current] === null;
  document.getElementById("next-btn").textContent =
    state.current === total - 1 ? "See Results" : "Next";
}

function selectOption(i) {
  state.answers[state.current] = i;
  renderQuestion();
}

function goNext() {
  if (state.answers[state.current] === null) return;
  if (state.current < QUESTIONS.length - 1) {
    state.current++;
    renderQuestion();
  } else {
    renderResults();
    showScreen("results");
  }
}

function goBack() {
  if (state.current > 0) {
    state.current--;
    renderQuestion();
  }
}

// ---------- Results rendering ----------
function renderResults() {
  // Per-dimension scores
  const dimScores = QUESTIONS.map((q, i) => ({
    key: q.key,
    dimension: q.dimension,
    score: q.options[state.answers[i]].score
  }));

  // Overall
  const overall = Math.round(
    dimScores.reduce((sum, d) => sum + d.score, 0) / dimScores.length
  );
  const overallBand = bandIndex(overall);

  // Hero
  const circle = document.getElementById("score-circle");
  circle.className = "score-circle " + BANDS[overallBand].className;
  document.getElementById("score-value").textContent = overall;
  document.getElementById("score-band").textContent = BANDS[overallBand].name;
  document.getElementById("score-verdict").textContent = BANDS[overallBand].verdict;

  // Strength / gap (tie-broken by question order)
  const sorted = [...dimScores].sort((a, b) => b.score - a.score);
  document.getElementById("strength-dimension").textContent = sorted[0].dimension;
  document.getElementById("gap-dimension").textContent = sorted[sorted.length - 1].dimension;

  // Dimension cards
  const cards = document.getElementById("dimension-cards");
  cards.innerHTML = "";
  dimScores.forEach(d => {
    const b = bandIndex(d.score);
    const card = document.createElement("div");
    card.className = "dim-card";
    card.innerHTML = `
      <div class="dim-card-header">
        <span class="dim-name">${d.dimension}</span>
        <span class="dim-score">${d.score}/100 · ${BANDS[b].name}</span>
      </div>
      <div class="dim-bar"><div class="dim-bar-fill ${BANDS[b].className}" style="width: ${d.score}%"></div></div>
      <p class="dim-text">${FEEDBACK[d.key][b]}</p>
    `;
    cards.appendChild(card);
  });
}

// ---------- Reset ----------
function retake() {
  state.current = 0;
  state.answers = new Array(QUESTIONS.length).fill(null);
  showScreen("start");
}

// ---------- Wire-up ----------
document.getElementById("begin-btn").addEventListener("click", () => {
  renderQuestion();
  showScreen("quiz");
});
document.getElementById("next-btn").addEventListener("click", goNext);
document.getElementById("back-btn").addEventListener("click", goBack);
document.getElementById("retake-btn").addEventListener("click", retake);
