// =====================================================
// DATA MODEL: 12 Bubble Tea Archetypes
// Based on top-selling drinks from 5 popular Singapore bubble tea
// brands: KOI Thé, LiHO Tea, Tiger Sugar, Playmade, and Chatime.
// Job categories are written to sound fun/attractive and span the
// wider part-time job market (not limited to any single agency).
// =====================================================
const ARCHETYPES = {
  ALLROUNDER: {
    drink: "KOI Thé Golden Bubble Milk Tea",
    name: "The All-Rounder Classic",
    emoji: "🧋",
    summary: "Balanced, dependable, and easy to work with — you're the teammate every shift wants.",
    strengths: ["Reliable", "Adaptable", "Team player"],
    watchout: "You might hold back from loud, pushy sales pitches — you'd rather earn trust quietly.",
    jobs: [
      "Café & F&B Crew — be the reason someone's day gets better, one drink at a time",
      "Retail Styling Assistant — help shoppers find exactly what they didn't know they needed",
      "Event Day Ops Crew — the behind-the-scenes hero at concerts, malls & pop-ups"
    ]
  },
  ZEN: {
    drink: "KOI Thé Matcha Latte",
    name: "The Zen Multitasker",
    emoji: "🍵",
    summary: "Calm, focused, and quietly gets things done without any drama.",
    strengths: ["Detail-oriented", "Organised", "Unshakeable calm"],
    watchout: "Loud, chaotic environments can drain your battery fast.",
    jobs: [
      "Digital Admin & Systems Assistant — the org-chart whisperer everyone relies on",
      "Data & Inventory Assistant — spreadsheets are basically your happy place",
      "Back-of-House Operations Crew — the calm, steady hands keeping things running"
    ]
  },
  RUSH: {
    drink: "LiHO Brown Sugar Pearl Fresh Milk",
    name: "The Rush-Hour Powerhouse",
    emoji: "🥤",
    summary: "High-energy and thrives when things get busy and fast-paced.",
    strengths: ["High energy", "Great under pressure", "Quick on your feet"],
    watchout: "Slow, repetitive shifts might bore you fast — you need the rush.",
    jobs: [
      "Peak-Hour F&B Crew — queue out the door? bring it on",
      "Live Event & Festival Crew — thrive in the beautiful madness",
      "Delivery & Despatch Runner — always moving, always earning"
    ]
  },
  TREND: {
    drink: "LiHO Cheese Tea",
    name: "The Bold Trendsetter",
    emoji: "🧃",
    summary: "Unafraid to try new things — you're setting the trend before it's even cool.",
    strengths: ["Confident", "Early adopter", "Great conversation starter"],
    watchout: "Repetitive routines can feel stifling — you crave the next new thing.",
    jobs: [
      "Social Media & Content Crew — be the face (and voice) behind the brand",
      "Retail Sales Ambassador — sell the story, not just the product",
      "Pop-Up & Brand Activation Crew — first to try it, first to hype it"
    ]
  },
  POLISH: {
    drink: "LiHO Earl Grey Milk Tea",
    name: "The Polished Professional",
    emoji: "🫖",
    summary: "Composed and well-spoken — you make a great first impression, every time.",
    strengths: ["Well-spoken", "Composed", "Naturally polished"],
    watchout: "You prefer structure over total spontaneity.",
    jobs: [
      "Hotel & Concierge Front Desk — the first friendly face every guest remembers",
      "Customer Service Specialist — turn frustration into five-star reviews",
      "Corporate Reception & Office Support — run the front of house like a pro"
    ]
  },
  TRUST: {
    drink: "LiHO Da Hong Pao Milk Tea",
    name: "The Trusted Old Soul",
    emoji: "🍂",
    summary: "Deep, steady, and dependable — people trust you the moment they meet you.",
    strengths: ["Trustworthy", "Composed", "Great under scrutiny"],
    watchout: "You might come across as reserved in high-energy social settings.",
    jobs: [
      "Banquet & Hospitality Crew — weddings, galas, the works",
      "Guest Relations Assistant — make every guest feel like a VIP",
      "Premium Retail Crew — the trusted face customers keep coming back for"
    ]
  },
  HYPE: {
    drink: "Tiger Sugar Brown Sugar Boba Fresh Milk with Cream Mousse",
    name: "The Main Character Energy",
    emoji: "🐯",
    summary: "You're worth the queue — confident, magnetic, and impossible to ignore.",
    strengths: ["Persuasive", "Confident", "Natural hype-person"],
    watchout: "Repetitive backend tasks can leave you restless.",
    jobs: [
      "Brand & Campus Ambassador — be the face people remember",
      "Livestream & TikTok Shop Host — sell it live, sell it loud",
      "Event Hosting & Promotions Crew — own the mic, own the moment"
    ]
  },
  WARM: {
    drink: "Playmade Signature Brown Sugar Fresh Milk",
    name: "The Warm Crowd-Pleaser",
    emoji: "🍯",
    summary: "Warm, generous, and instantly likeable — everyone's favourite regular.",
    strengths: ["Warm communicator", "Friendly energy", "Crowd favourite"],
    watchout: "Long stretches of solo, quiet work might drain you.",
    jobs: [
      "Café & Restaurant Service Crew — the reason people keep coming back",
      "Guest Experience & Front-of-House — make first impressions unforgettable",
      "Customer Service & Live Chat Support — friendly energy, even through text"
    ]
  },
  DREAMY: {
    drink: "Playmade Osmanthus Oolong Latte with Cactus Pearls",
    name: "The Gentle Dreamer",
    emoji: "🌸",
    summary: "Easy-going and a little dreamy — you go with the flow and still land on your feet.",
    strengths: ["Flexible", "Easygoing", "Good with variety"],
    watchout: "Too much rigid routine can make your focus drift.",
    jobs: [
      "Events & Pop-Up Crew — flexible hours for a flexible soul",
      "Retail Styling & Merchandising — curate the vibe, literally",
      "Freelance Creative Gigs — photography, content & styling on your own schedule"
    ]
  },
  ORGANIZE: {
    drink: "Playmade Chrysanthemum Milk Tea",
    name: "The Steady Organiser",
    emoji: "🌼",
    summary: "Soothing, structured, and quietly the glue that holds a team together.",
    strengths: ["Organised", "Detail-oriented", "Dependable with routine"],
    watchout: "Highly social, front-facing roles can feel tiring for you.",
    jobs: [
      "Admin & Office Support — keep the whole operation running smoothly",
      "Data Entry & Records Assistant — accuracy is basically your superpower",
      "Warehouse & Inventory Coordination — organised chaos, fully tamed"
    ]
  },
  EASY: {
    drink: "Chatime Pearl Milk Tea",
    name: "The Effortless Everyday Favourite",
    emoji: "🖤",
    summary: "Low-maintenance and endlessly adaptable — you make hard things look easy.",
    strengths: ["Adaptable", "Easy to work with", "Quietly excellent"],
    watchout: "You might avoid roles that demand a constant spotlight.",
    jobs: [
      "Retail & Store Support — the reliable one every shift needs",
      "Warehouse & Fulfilment Assistant — keep things moving without breaking a sweat",
      "General Operations Crew — jack-of-all-trades, master of showing up"
    ]
  },
  MOVE: {
    drink: "Chatime Passion Fruit Green Tea with QQ",
    name: "The Energetic Explorer",
    emoji: "🍑",
    summary: "Active, quick-moving, and always up for the next adventure.",
    strengths: ["Energetic", "Quick mover", "Loves variety"],
    watchout: "Long desk shifts sitting still aren't really your thing.",
    jobs: [
      "Delivery & Runner Gigs — earn while you're on the move",
      "Event Setup & Roadshow Crew — always somewhere new, never bored",
      "Fitness & Recreation Crew — energy is literally your job description"
    ]
  }
};

// =====================================================
// DATA MODEL: 20-question pool of BuzzFeed-style personality
// questions. Each quiz attempt randomly draws QUIZ_LENGTH of
// these (shuffled), so repeat takers see a different mix.
// =====================================================
const QUESTIONS = [
  { id: "q1", text: "Pick your entrance to a party 🎉", options: [
    { label: "Walk in and immediately start mingling with everyone", weights: { HYPE: 2, WARM: 1 } },
    { label: "Hang back, scope the vibe, then ease in", weights: { ZEN: 2, DREAMY: 1 } },
    { label: "Beeline straight for my favourite people", weights: { WARM: 3 } },
    { label: "Check the group chat for the plan first", weights: { ORGANIZE: 2, TRUST: 1 } }
  ]},
  { id: "q2", text: "The group chat is blowing up with drama 📱🔥", options: [
    { label: "I thrive in the chaos, replying to everything at once", weights: { RUSH: 3 } },
    { label: "Calmly scroll and handle one thing at a time", weights: { ALLROUNDER: 2, ZEN: 1 } },
    { label: "Send memes to lighten the mood", weights: { TREND: 2, HYPE: 1 } },
    { label: "Quietly sort it out behind the scenes, no fuss", weights: { EASY: 2, TRUST: 1 } }
  ]},
  { id: "q3", text: "A friend asks you to hype up their small business online 🛍️", options: [
    { label: "Post it everywhere, tag everyone, full hype mode", weights: { HYPE: 3 } },
    { label: "DM a few close friends personally instead", weights: { WARM: 2, POLISH: 1 } },
    { label: "Support quietly — maybe just a like", weights: { ZEN: 2, DREAMY: 1 } },
    { label: "Offer to help set up their booth in person instead", weights: { MOVE: 2, ORGANIZE: 1 } }
  ]},
  { id: "q4", text: "A friend is spiraling over something small 😅", options: [
    { label: "Reassure them gently and talk it through slowly", weights: { POLISH: 2, TRUST: 1 } },
    { label: "Give them the quick, practical fix", weights: { ALLROUNDER: 2, ORGANIZE: 1 } },
    { label: "Crack a joke to snap them out of it", weights: { TREND: 2, HYPE: 1 } },
    { label: "Tag in the friend who's better at this than me", weights: { DREAMY: 2, EASY: 1 } }
  ]},
  { id: "q5", text: "Plans get cancelled on you last minute 📅❌", options: [
    { label: "No stress — free time is free time", weights: { DREAMY: 3 } },
    { label: "Mildly annoyed, but I bounce back fast", weights: { ALLROUNDER: 2, MOVE: 1 } },
    { label: "I had my whole day planned around this...", weights: { ORGANIZE: 2, TRUST: 1 } },
    { label: "I'll use the extra time to do something productive", weights: { ZEN: 1, RUSH: 1 } }
  ]},
  { id: "q6", text: "Pick your ideal solo down-time activity 🌙", options: [
    { label: "Organising my room, files, or playlists", weights: { ORGANIZE: 3 } },
    { label: "FaceTiming a friend the whole time", weights: { WARM: 2 } },
    { label: "A workout or walk to burn off energy", weights: { MOVE: 2, RUSH: 1 } },
    { label: "Anything that's not too loud or social", weights: { ZEN: 2, EASY: 1 } }
  ]},
  { id: "q7", text: "Pick your dream event to attend ✨", options: [
    { label: "A meet-and-greet where I get to talk to everyone", weights: { POLISH: 2, HYPE: 1 } },
    { label: "A pop-up market with a fun, buzzy booth", weights: { TREND: 2, RUSH: 1 } },
    { label: "A behind-the-scenes backstage pass", weights: { MOVE: 2, TRUST: 1 } },
    { label: "An info booth where I help people figure things out", weights: { WARM: 2, ALLROUNDER: 1 } }
  ]},
  { id: "q8", text: "How do you want your friends to hype you up? 🏆", options: [
    { label: "Trust me with the group's plans", weights: { TRUST: 3 } },
    { label: "Shout me out in the group chat", weights: { HYPE: 2, RUSH: 1 } },
    { label: "A quiet 'proud of you' text works just fine", weights: { ZEN: 2, EASY: 1 } },
    { label: "Invite me to literally everything", weights: { DREAMY: 2, MOVE: 1 } }
  ]},
  { id: "q9", text: "Pick a Netflix genre for a chill night in 🍿", options: [
    { label: "High-stakes competition or reality show", weights: { HYPE: 2, RUSH: 1 } },
    { label: "Slow-burn slice-of-life", weights: { DREAMY: 2, EASY: 1 } },
    { label: "True crime documentary", weights: { ZEN: 2, TRUST: 1 } },
    { label: "Rom-com with a happy ending", weights: { WARM: 2, TREND: 1 } }
  ]},
  { id: "q10", text: "Your camera roll is mostly... 📸", options: [
    { label: "Memes and reaction pics", weights: { TREND: 2, HYPE: 1 } },
    { label: "Aesthetic flatlays and food pics", weights: { POLISH: 2, WARM: 1 } },
    { label: "Screenshots of things to remember later", weights: { ORGANIZE: 2, ZEN: 1 } },
    { label: "Videos of me and my friends being chaotic", weights: { RUSH: 2, MOVE: 1 } }
  ]},
  { id: "q11", text: "Pick a hawker order on a random Tuesday 🍜", options: [
    { label: "Whatever the queue is shortest for", weights: { EASY: 3 } },
    { label: "The same order I always get", weights: { TRUST: 2, ORGANIZE: 1 } },
    { label: "Something new I saw trending online", weights: { TREND: 2, HYPE: 1 } },
    { label: "Enough for me and to share with friends", weights: { WARM: 2, ALLROUNDER: 1 } }
  ]},
  { id: "q12", text: "Your idea of a productive Sunday 🌤️", options: [
    { label: "Meal prep and planning the whole week", weights: { ORGANIZE: 3 } },
    { label: "Exploring a new part of Singapore", weights: { MOVE: 3 } },
    { label: "Deep-cleaning my room while blasting music", weights: { ZEN: 1, RUSH: 1 } },
    { label: "Catching up with everyone I haven't seen in a while", weights: { WARM: 2, HYPE: 1 } }
  ]},
  { id: "q13", text: "Pick a superpower you'd actually use 🦸", options: [
    { label: "Reading people's emotions instantly", weights: { WARM: 2, POLISH: 1 } },
    { label: "Never needing sleep to get things done", weights: { RUSH: 2, ORGANIZE: 1 } },
    { label: "Teleportation, so I'm never late or bored", weights: { MOVE: 3 } },
    { label: "Invisibility, so I can just observe", weights: { DREAMY: 2, ZEN: 1 } }
  ]},
  { id: "q14", text: "Your friend group's sticker of choice for you 🏷️", options: [
    { label: "The one that's always 'on it'", weights: { ALLROUNDER: 3 } },
    { label: "The chaotic gremlin one", weights: { RUSH: 2, TREND: 1 } },
    { label: "The calm 'it's fine' one", weights: { ZEN: 2, TRUST: 1 } },
    { label: "The main character strutting one", weights: { HYPE: 3 } }
  ]},
  { id: "q15", text: "Pick a study or work playlist vibe 🎧", options: [
    { label: "Lo-fi beats, zero distractions", weights: { ZEN: 3 } },
    { label: "Whatever's trending on TikTok right now", weights: { TREND: 2, HYPE: 1 } },
    { label: "Old faithfuls I've had on repeat for years", weights: { TRUST: 2, ORGANIZE: 1 } },
    { label: "Upbeat pop to keep the energy up", weights: { MOVE: 2, RUSH: 1 } }
  ]},
  { id: "q16", text: "Someone cancels mid-hangout. Your group chat reply is...", options: [
    { label: "\"no worries, more snacks for me\"", weights: { EASY: 3 } },
    { label: "\"wait now what's the backup plan\"", weights: { ORGANIZE: 2, POLISH: 1 } },
    { label: "\"let's just go do something else then!\"", weights: { MOVE: 2, DREAMY: 1 } },
    { label: "\"aw :( let's reschedule properly\"", weights: { WARM: 2, TRUST: 1 } }
  ]},
  { id: "q17", text: "Pick a fictional friend group you'd want to join 🎬", options: [
    { label: "The ones always planning the next big adventure", weights: { MOVE: 2, HYPE: 1 } },
    { label: "The ones who quietly have each other's backs", weights: { TRUST: 3 } },
    { label: "The ones who are effortlessly put-together", weights: { POLISH: 3 } },
    { label: "The ones who make every hangout chaotic fun", weights: { RUSH: 2, TREND: 1 } }
  ]},
  { id: "q18", text: "How do you handle a packed to-do list? ✅", options: [
    { label: "Colour-code it and knock it out systematically", weights: { ORGANIZE: 3 } },
    { label: "Do the fun stuff first, stress later", weights: { DREAMY: 2, EASY: 1 } },
    { label: "Power through it all in one caffeinated burst", weights: { RUSH: 2, ZEN: 1 } },
    { label: "Ask a friend to tackle it together", weights: { WARM: 2, ALLROUNDER: 1 } }
  ]},
  { id: "q19", text: "Pick your dream weekend gig if money wasn't a factor 💭", options: [
    { label: "Hosting something in front of a crowd", weights: { HYPE: 3 } },
    { label: "Organising an event behind the scenes", weights: { ORGANIZE: 2, TRUST: 1 } },
    { label: "Wandering a new neighbourhood with a camera", weights: { DREAMY: 2, MOVE: 1 } },
    { label: "Helping run a cosy little café", weights: { WARM: 2, EASY: 1 } }
  ]},
  { id: "q20", text: "Your friends would describe your energy as... ⚡", options: [
    { label: "Steady and always there for you", weights: { TRUST: 3 } },
    { label: "Chill until further notice", weights: { DREAMY: 3 } },
    { label: "Unbothered and easy-going", weights: { EASY: 3 } },
    { label: "Never sits still", weights: { MOVE: 2, RUSH: 1 } }
  ]}
];

const QUIZ_LENGTH = 8; // number of questions drawn per attempt from the 20-question pool

// =====================================================
// DATA MODEL: MBTI types (optional, collected after the quiz,
// shown alongside the result — does not affect scoring)
// =====================================================
const MBTI_TYPES = [
  "INTJ", "INTP", "ENTJ", "ENTP",
  "INFJ", "INFP", "ENFJ", "ENFP",
  "ISTJ", "ISFJ", "ESTJ", "ESFJ",
  "ISTP", "ISFP", "ESTP", "ESFP"
];

// =====================================================
// STATE
// =====================================================
const state = {
  currentIndex: 0,
  answers: {}, // { questionId: optionIndex }
  selectedQuestions: [],
  mbti: null, // set on selection, stays null if skipped
  resultId: null
};

// =====================================================
// DOM REFERENCES
// =====================================================
const screens = {
  landing: document.getElementById("screen-landing"),
  quiz: document.getElementById("screen-quiz"),
  mbti: document.getElementById("screen-mbti"),
  result: document.getElementById("screen-result")
};

const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const progressFill = document.getElementById("progress-fill");
const progressLabel = document.getElementById("progress-label");
const btnBack = document.getElementById("btn-back");
const btnStart = document.getElementById("btn-start");
const btnRetake = document.getElementById("btn-retake");
const mbtiGrid = document.getElementById("mbti-grid");
const btnSkipMbti = document.getElementById("btn-skip-mbti");

// =====================================================
// UTIL: Fisher-Yates shuffle (non-mutating)
// =====================================================
function shuffle(array) {
  const copy = array.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// =====================================================
// NAVIGATION
// =====================================================
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

function startQuiz() {
  state.currentIndex = 0;
  state.answers = {};
  state.mbti = null;
  state.resultId = null;
  state.selectedQuestions = shuffle(QUESTIONS).slice(0, QUIZ_LENGTH);
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = state.selectedQuestions[state.currentIndex];
  questionText.textContent = q.text;
  progressLabel.textContent = `Question ${state.currentIndex + 1} of ${state.selectedQuestions.length}`;
  progressFill.style.width = `${(state.currentIndex / state.selectedQuestions.length) * 100}%`;

  optionsContainer.innerHTML = "";
  q.options.forEach((option, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option.label;
    if (state.answers[q.id] === idx) btn.classList.add("selected");
    btn.addEventListener("click", () => selectAnswer(q.id, idx));
    optionsContainer.appendChild(btn);
  });

  btnBack.disabled = state.currentIndex === 0;
}

function selectAnswer(questionId, optionIndex) {
  state.answers[questionId] = optionIndex;

  // small delay so the user sees the selection highlight before advancing
  renderQuestion();
  setTimeout(() => {
    if (state.currentIndex < state.selectedQuestions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      progressFill.style.width = "100%";
      finishQuiz();
    }
  }, 200);
}

function goBack() {
  if (state.currentIndex > 0) {
    state.currentIndex -= 1;
    renderQuestion();
  }
}

// =====================================================
// SCORING
// =====================================================
function calculateResult() {
  const scores = {};
  Object.keys(ARCHETYPES).forEach(id => { scores[id] = 0; });

  Object.entries(state.answers).forEach(([questionId, optionIndex]) => {
    const question = state.selectedQuestions.find(q => q.id === questionId);
    if (!question) return;
    const option = question.options[optionIndex];
    if (!option) return;

    Object.entries(option.weights).forEach(([archetypeId, points]) => {
      scores[archetypeId] = (scores[archetypeId] || 0) + points;
    });
  });

  // Rank by score, tie-break by fixed archetype key order (deterministic)
  const ranked = Object.keys(ARCHETYPES)
    .map(id => ({ id, score: scores[id] }))
    .sort((a, b) => b.score - a.score);

  return ranked[0].id;
}

function finishQuiz() {
  // Quiz answers are locked in at this point, so it's safe to score now.
  // We hold the result and show the optional MBTI screen before revealing it.
  state.resultId = calculateResult();
  renderMbtiGrid();
  showScreen("mbti");
}

// =====================================================
// MBTI STEP (optional — does not affect scoring)
// =====================================================
function renderMbtiGrid() {
  mbtiGrid.innerHTML = "";
  MBTI_TYPES.forEach(type => {
    const btn = document.createElement("button");
    btn.className = "mbti-btn";
    btn.textContent = type;
    if (state.mbti === type) btn.classList.add("selected");
    btn.addEventListener("click", () => selectMbti(type));
    mbtiGrid.appendChild(btn);
  });
}

function selectMbti(type) {
  state.mbti = type;
  renderMbtiGrid();
  setTimeout(() => {
    renderResult(state.resultId);
    showScreen("result");
  }, 200);
}

function skipMbti() {
  state.mbti = null;
  renderResult(state.resultId);
  showScreen("result");
}

// =====================================================
// RESULT RENDERING
// =====================================================
function renderResult(archetypeId) {
  const a = ARCHETYPES[archetypeId];

  document.getElementById("result-emoji").textContent = a.emoji;
  document.getElementById("result-name").textContent = a.name;
  document.getElementById("result-drink").textContent = a.drink;
  document.getElementById("result-summary").textContent = a.summary;
  document.getElementById("result-watchout").textContent = a.watchout;

  const mbtiEl = document.getElementById("result-mbti");
  mbtiEl.textContent = state.mbti ? `Your MBTI: ${state.mbti}` : "";
  mbtiEl.style.display = state.mbti ? "block" : "none";

  const strengthsEl = document.getElementById("result-strengths");
  strengthsEl.innerHTML = "";
  a.strengths.forEach(s => {
    const li = document.createElement("li");
    li.textContent = s;
    strengthsEl.appendChild(li);
  });

  const jobsEl = document.getElementById("result-jobs");
  jobsEl.innerHTML = "";
  a.jobs.forEach(j => {
    const li = document.createElement("li");
    li.textContent = j;
    jobsEl.appendChild(li);
  });
}

// =====================================================
// EVENT LISTENERS
// =====================================================
btnStart.addEventListener("click", startQuiz);
btnBack.addEventListener("click", goBack);
btnRetake.addEventListener("click", startQuiz);
btnSkipMbti.addEventListener("click", skipMbti);
