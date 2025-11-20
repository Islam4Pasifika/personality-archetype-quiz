// Quiz Data - All 50 questions with answer mappings
const quizData = [
  {
    question: "Your friend's partner flirts with you at a party. You…",
    answers: [
      { text: "Laugh it off but tell your friend later", type: "empath" },
      {
        text: "Shut it down instantly and pretend it never happened",
        type: "guardian",
      },
      { text: "Flirt back — it's harmless, right?", type: "chaotic" },
      { text: "Collect evidence. This could be fun.", type: "thinker" },
    ],
  },
  {
    question: "Someone insults you publicly. You…",
    answers: [
      { text: "Hit them with a clever comeback", type: "rebel" },
      {
        text: "Smile and act unbothered, but plot revenge later",
        type: "diplomat",
      },
      { text: "Feel deeply hurt and replay it all night", type: "empath" },
      { text: "Explain calmly why they're wrong", type: "thinker" },
    ],
  },
  {
    question: "Would you lie to protect your best friend?",
    answers: [
      { text: "Absolutely — friendship over everything", type: "empath" },
      { text: "Depends on what they did", type: "guardian" },
      { text: "Never — truth is sacred", type: "thinker" },
      { text: "Only if it's juicy", type: "chaotic" },
    ],
  },
  {
    question: "You catch your partner texting their ex.",
    answers: [
      { text: "Confront instantly", type: "rebel" },
      { text: "Spy more before reacting", type: "diplomat" },
      { text: "Cry, then forgive", type: "empath" },
      { text: "Ghost them and move on", type: "chaotic" },
    ],
  },
  {
    question: "Your boss takes credit for your work.",
    answers: [
      { text: "Quietly document everything", type: "thinker" },
      { text: "Publicly call them out", type: "rebel" },
      { text: "Complain to HR", type: "guardian" },
      { text: "Make a meme about it", type: "chaotic" },
    ],
  },
  {
    question: 'Which statement feels most "you"?',
    answers: [
      { text: "Feelings guide me", type: "empath" },
      { text: "Logic over emotion", type: "thinker" },
      { text: "Chaos keeps life fun", type: "chaotic" },
      { text: "Balance in all things", type: "guardian" },
    ],
  },
  {
    question: "You find a wallet with $500.",
    answers: [
      { text: "Return it immediately", type: "guardian" },
      { text: 'Take a $50 "finder\'s fee"', type: "chaotic" },
      { text: "Leave it — not your business", type: "diplomat" },
      { text: "Track down the owner like a detective", type: "thinker" },
    ],
  },
  {
    question: "What do you do when someone cries in front of you?",
    answers: [
      { text: "Hug them immediately", type: "empath" },
      { text: "Awkwardly pat their shoulder", type: "thinker" },
      { text: 'Say "Don\'t cry"', type: "rebel" },
      { text: "Make a bad joke to lighten the mood", type: "chaotic" },
    ],
  },
  {
    question: "You're offered $1 million to keep quiet about a moral crime.",
    answers: [
      { text: "Expose it no matter what", type: "guardian" },
      { text: "Take the money, justify it later", type: "diplomat" },
      { text: "Ask if it's taxed first", type: "thinker" },
      { text: '"What kind of crime we talkin\'?"', type: "chaotic" },
    ],
  },
  {
    question: "In a group project, you're the one who...",
    answers: [
      { text: "Organizes everything", type: "guardian" },
      { text: "Comes up with creative ideas", type: "rebel" },
      { text: "Mediates the drama", type: "empath" },
      { text: "Forgets the deadline", type: "chaotic" },
    ],
  },
  {
    question: "How do you argue?",
    answers: [
      { text: "Facts and logic", type: "thinker" },
      { text: "Passion and emotion", type: "rebel" },
      { text: "Calm and fairness", type: "guardian" },
      { text: "Sarcasm and humor", type: "chaotic" },
    ],
  },
  {
    question: "Someone cuts in line in front of you.",
    answers: [
      { text: "Call them out loudly", type: "rebel" },
      { text: "Let it go — not worth it", type: "empath" },
      { text: "Passive-aggressively stare at them", type: "diplomat" },
      { text: "Plan a small revenge", type: "chaotic" },
    ],
  },
  {
    question: "What's your biggest weakness?",
    answers: [
      { text: "Overthinking", type: "thinker" },
      { text: "Caring too much", type: "empath" },
      { text: "Acting before thinking", type: "rebel" },
      { text: "Avoiding confrontation", type: "diplomat" },
    ],
  },
  {
    question: "A friend posts something offensive. You…",
    answers: [
      { text: "DM them privately", type: "guardian" },
      { text: 'Comment "Yikes."', type: "rebel" },
      { text: "Laugh — not your problem", type: "chaotic" },
      { text: "Try to understand their side", type: "empath" },
    ],
  },
  {
    question: "Which superpower would you pick?",
    answers: [
      { text: "Mind reading", type: "thinker" },
      { text: "Healing others", type: "empath" },
      { text: "Time travel", type: "guardian" },
      { text: "Absolute confidence", type: "rebel" },
    ],
  },
  {
    question: "Your friend gets into a fight. You…",
    answers: [
      { text: "Jump in swinging", type: "rebel" },
      { text: "Pull them away", type: "guardian" },
      { text: "Record it for evidence", type: "thinker" },
      { text: "Cheer from a safe distance", type: "chaotic" },
    ],
  },
  {
    question: "Someone offers you a chance to erase your last mistake.",
    answers: [
      { text: "No thanks — I learned from it", type: "guardian" },
      { text: "Yes immediately", type: "empath" },
      { text: "Only if it benefits me long-term", type: "thinker" },
      { text: "Depends which mistake we're talking about", type: "diplomat" },
    ],
  },
  {
    question: "How do you make decisions?",
    answers: [
      { text: "Gut feeling", type: "empath" },
      { text: "Cold logic", type: "thinker" },
      { text: "Flip a coin", type: "chaotic" },
      { text: "Ask three people first", type: "diplomat" },
    ],
  },
  {
    question: "Would you rather be feared or loved?",
    answers: [
      { text: "Loved", type: "empath" },
      { text: "Feared", type: "rebel" },
      { text: "Respected", type: "guardian" },
      { text: "Amused by both", type: "chaotic" },
    ],
  },
  {
    question: "Your partner forgets your birthday.",
    answers: [
      { text: "Laugh it off", type: "diplomat" },
      { text: "Start an emotional investigation", type: "empath" },
      {
        text: "Coldly test if they remember your anniversary",
        type: "thinker",
      },
      { text: "Plan revenge disguised as forgiveness", type: "rebel" },
    ],
  },
  {
    question: "You're told a secret that could ruin someone's life.",
    answers: [
      { text: "Keep it forever", type: "guardian" },
      { text: "Tell one trusted person", type: "empath" },
      {
        text: "Tell no one but write about it in your notes app",
        type: "thinker",
      },
      { text: "Accidentally spill it during gossip hour", type: "chaotic" },
    ],
  },
  {
    question: "Your friend's new partner gives bad vibes.",
    answers: [
      { text: "Say nothing — not your place", type: "diplomat" },
      { text: "Warn your friend anyway", type: "rebel" },
      { text: "Investigate quietly", type: "thinker" },
      { text: "Roast them to their face", type: "chaotic" },
    ],
  },
  {
    question: "You're late to work and hit someone's car door.",
    answers: [
      { text: "Leave a note", type: "guardian" },
      { text: "Pretend you didn't see it", type: "diplomat" },
      { text: "Take a photo just in case", type: "thinker" },
      { text: "Drive off, manifesting good karma", type: "chaotic" },
    ],
  },
  {
    question: "Which sentence sounds most like you?",
    answers: [
      { text: '"I overthink everything."', type: "thinker" },
      { text: '"I feel too much."', type: "empath" },
      { text: '"I just go with the flow."', type: "diplomat" },
      { text: '"I cause problems on purpose."', type: "chaotic" },
    ],
  },
  {
    question: "How do you deal with drama?",
    answers: [
      { text: "Mediate it", type: "guardian" },
      { text: "Fuel it with popcorn", type: "chaotic" },
      { text: "Avoid it entirely", type: "thinker" },
      { text: "Accidentally start it", type: "rebel" },
    ],
  },
  {
    question: "You're asked to tell the truth, but it'll hurt someone.",
    answers: [
      { text: "Say it gently", type: "empath" },
      { text: "Brutal honesty — they'll live", type: "rebel" },
      { text: "Sugarcoat it", type: "diplomat" },
      { text: "Stay silent", type: "guardian" },
    ],
  },
  {
    question: "Your dream job requires betraying a friend's trust.",
    answers: [
      { text: "Decline it", type: "guardian" },
      { text: "Take it, apologize later", type: "diplomat" },
      { text: "Take it, no regrets", type: "rebel" },
      { text: "Overthink it until it's too late", type: "thinker" },
    ],
  },
  {
    question: "What do you value most?",
    answers: [
      { text: "Freedom", type: "rebel" },
      { text: "Peace", type: "empath" },
      { text: "Justice", type: "guardian" },
      { text: "Knowledge", type: "thinker" },
    ],
  },
  {
    question: "Which social media caption fits you best?",
    answers: [
      { text: '"Too tired to care."', type: "thinker" },
      { text: '"Good vibes only."', type: "empath" },
      { text: '"Here for a good time."', type: "chaotic" },
      { text: '"Professional overthinker."', type: "diplomat" },
    ],
  },
  {
    question: "You're offered the power to make everyone tell the truth.",
    answers: [
      { text: "Dangerous — decline", type: "guardian" },
      { text: "Accept and expose hypocrisy", type: "rebel" },
      { text: "Use it for gossip", type: "chaotic" },
      { text: "Accept but only for relationships", type: "empath" },
    ],
  },
  {
    question: "How do you handle heartbreak?",
    answers: [
      { text: "Cry and journal", type: "empath" },
      { text: "Gym, haircut, chaos", type: "rebel" },
      { text: "Disappear like it never happened", type: "diplomat" },
      { text: "Write a five-page essay on what went wrong", type: "thinker" },
    ],
  },
  {
    question: "Would you rather lose money or lose respect?",
    answers: [
      { text: "Money", type: "guardian" },
      { text: "Respect", type: "chaotic" },
      { text: "Neither — I'd win somehow", type: "rebel" },
      { text: "I'd budget both", type: "thinker" },
    ],
  },
  {
    question: "You discover your boss is cheating on their spouse.",
    answers: [
      { text: "Mind your business", type: "diplomat" },
      { text: "Tell the spouse", type: "guardian" },
      { text: "Wait and see if it affects work", type: "thinker" },
      { text: "Use it for leverage", type: "rebel" },
    ],
  },
  {
    question: "What motivates you most?",
    answers: [
      { text: "Recognition", type: "rebel" },
      { text: "Harmony", type: "empath" },
      { text: "Purpose", type: "guardian" },
      { text: "Curiosity", type: "thinker" },
    ],
  },
  {
    question: "You're offered fame, but you lose privacy.",
    answers: [
      { text: "Take it — I'll deal", type: "rebel" },
      { text: "Reject it — peace > clout", type: "empath" },
      { text: "Accept, but keep secrets", type: "diplomat" },
      { text: "Negotiate terms", type: "thinker" },
    ],
  },
  {
    question: "What annoys you most?",
    answers: [
      { text: "Ignorance", type: "thinker" },
      { text: "Dishonesty", type: "guardian" },
      { text: "Negativity", type: "empath" },
      { text: "Authority", type: "rebel" },
    ],
  },
  {
    question: "Your sibling wins the lottery but doesn't share.",
    answers: [
      { text: '"Fair, it\'s theirs."', type: "guardian" },
      { text: '"I\'d jokingly guilt-trip them."', type: "chaotic" },
      { text: '"I\'d ask for a small loan."', type: "diplomat" },
      { text: '"I\'d make them regret it."', type: "rebel" },
    ],
  },
  {
    question: "A friend owes you $200 for months.",
    answers: [
      { text: "Drop it — not worth the friendship", type: "empath" },
      { text: "Confront them directly", type: "rebel" },
      { text: "Subtly remind them every week", type: "diplomat" },
      { text: "Charge interest", type: "thinker" },
    ],
  },
  {
    question: "Your partner gains weight and asks if they look different.",
    answers: [
      { text: '"You look great!"', type: "empath" },
      { text: '"You\'ve changed, yeah."', type: "rebel" },
      { text: '"Do you feel different?"', type: "diplomat" },
      { text: "\"Define 'different'…\"", type: "thinker" },
    ],
  },
  {
    question: "You can fix one global issue instantly.",
    answers: [
      { text: "Poverty", type: "guardian" },
      { text: "Ignorance", type: "thinker" },
      { text: "War", type: "empath" },
      { text: "Corruption", type: "rebel" },
    ],
  },
  {
    question: "Would you rather be right or be liked?",
    answers: [
      { text: "Right", type: "thinker" },
      { text: "Liked", type: "empath" },
      { text: "Depends who's watching", type: "diplomat" },
      { text: "Neither, I just want peace", type: "guardian" },
    ],
  },
  {
    question: "Your worst habit is…",
    answers: [
      { text: "Overanalyzing", type: "thinker" },
      { text: "People-pleasing", type: "empath" },
      { text: "Impulsiveness", type: "rebel" },
      { text: "Avoiding problems", type: "diplomat" },
    ],
  },
  {
    question: "You overhear your boss talking about firing someone.",
    answers: [
      { text: "Warn the coworker", type: "empath" },
      { text: "Stay out of it", type: "diplomat" },
      { text: "Report it anonymously", type: "guardian" },
      { text: "Record it for protection", type: "thinker" },
    ],
  },
  {
    question: "A stranger trips and drops their phone.",
    answers: [
      { text: "Help instantly", type: "empath" },
      { text: "Help but laugh", type: "chaotic" },
      { text: "Ignore — I'm late", type: "diplomat" },
      { text: "Analyze why they tripped", type: "thinker" },
    ],
  },
  {
    question: "You're given one rule to break forever.",
    answers: [
      { text: "Speed limits", type: "rebel" },
      { text: "Diet rules", type: "chaotic" },
      { text: "Curfews", type: "diplomat" },
      { text: "Social niceties", type: "thinker" },
    ],
  },
  {
    question: "How would your ex describe you?",
    answers: [
      { text: '"Caring but intense."', type: "empath" },
      { text: '"Too logical."', type: "thinker" },
      { text: '"Unpredictable."', type: "rebel" },
      { text: '"Manipulatively nice."', type: "diplomat" },
    ],
  },
  {
    question: "Which quote hits home?",
    answers: [
      { text: '"Facts don\'t care about feelings."', type: "thinker" },
      { text: '"Treat others how you want to be treated."', type: "empath" },
      { text: '"Rules are suggestions."', type: "rebel" },
      { text: '"Everything is negotiable."', type: "diplomat" },
    ],
  },
  {
    question: "Someone accuses you falsely online.",
    answers: [
      { text: "Ignore it — truth wins", type: "guardian" },
      { text: "Roast them publicly", type: "rebel" },
      { text: "Post receipts", type: "thinker" },
      { text: "Reply with a meme", type: "chaotic" },
    ],
  },
  {
    question: "You're late and your alarm didn't go off.",
    answers: [
      { text: "Accept the L and move on", type: "empath" },
      { text: "Blame the alarm", type: "diplomat" },
      { text: "Invent a creative excuse", type: "chaotic" },
      { text: "Wake up earlier tomorrow", type: "guardian" },
    ],
  },
  {
    question: "Final one: What's your life motto?",
    answers: [
      { text: '"Think before acting."', type: "thinker" },
      { text: '"Feel deeply, love fully."', type: "empath" },
      { text: '"If not now, when?"', type: "rebel" },
      { text: '"Smile and adapt."', type: "diplomat" },
    ],
  },
];

// Personality type definitions
const personalityTypes = {
  thinker: {
    icon: "🧠",
    name: "The Thinker",
    subtitle: "The Brain with Wi-Fi and anxiety buffering.",
    coreTraits:
      "Logical • Independent • Calm under pressure • Sometimes emotionally distant.",
    strengths: [
      "You see every angle before acting.",
      "Master problem-solver, crisis planner, secret Wikipedia addict.",
      "Rarely fooled twice.",
    ],
    weaknesses: [
      "You can debate a houseplant and still not feel satisfied.",
      "Sometimes analyze emotions instead of feeling them.",
    ],
    funnyTruth:
      "You don't argue to win — you argue for clarity. Which explains why your friends stop replying mid-discussion.",
  },
  empath: {
    icon: "❤️",
    name: "The Empath",
    subtitle: "Main character energy with emotional Wi-Fi.",
    coreTraits:
      "Compassionate • Loyal • Intuitive • Forgiving (sometimes too much).",
    strengths: [
      "Human lie detector.",
      "Everyone's therapist, emotional glue of friend groups.",
      "Can make strangers cry in three comforting sentences.",
    ],
    weaknesses: [
      "You absorb others' problems like a sponge made of feelings.",
      "Often forget your own boundaries exist.",
    ],
    funnyTruth: "You'd apologize to the chair you just bumped into.",
  },
  rebel: {
    icon: "🔥",
    name: "The Rebel",
    subtitle: "A walking 'Are you sure?' button.",
    coreTraits: "Passionate • Outspoken • Impulsive • Fearlessly authentic.",
    strengths: [
      "Born leader (or troublemaker, depending who you ask).",
      "Inspires change, speaks truth others whisper.",
      "Lives boldly — sometimes too boldly.",
    ],
    weaknesses: [
      "Impatience is your cardio.",
      "Rules exist mainly so you can test their durability.",
    ],
    funnyTruth:
      "You don't burn bridges. You set off fireworks on them for closure.",
  },
  diplomat: {
    icon: "🎭",
    name: "The Diplomat",
    subtitle: "The smooth-talking shapeshifter.",
    coreTraits:
      "Adaptable • Charismatic • Conflict-avoidant • Emotionally intelligent.",
    strengths: [
      "Can diffuse an argument with one joke.",
      "Reads the room faster than Wi-Fi connects.",
      "Makes chaos look classy.",
    ],
    weaknesses: [
      "Sometimes too concerned with keeping peace over speaking truth.",
      "Identity can shift based on the crowd.",
    ],
    funnyTruth:
      "You could flirt your way out of a hostage situation — and probably get the hostage-taker's number.",
  },
  guardian: {
    icon: "⚖️",
    name: "The Guardian",
    subtitle: "Morals, spreadsheets, and snacks.",
    coreTraits: "Responsible • Honest • Loyal • Justice-oriented.",
    strengths: [
      "The reliable backbone of every group project.",
      "Principles before popularity.",
      "Secretly enjoys rules (they make sense!).",
    ],
    weaknesses: [
      "Struggles to let go or delegate.",
      "Can come off judgmental when actually just organized.",
    ],
    funnyTruth: "You carry painkillers, tissues, and everyone's moral compass.",
  },
  chaotic: {
    icon: "😂",
    name: "The Chaotic Neutral",
    subtitle: "The embodiment of 'Why not?'",
    coreTraits:
      "Spontaneous • Mischievous • Creative • Slightly unhinged but loveable.",
    strengths: [
      "Sparks life wherever you go.",
      "Thinks outside every box and sometimes off the table.",
      "Thrives in uncertainty.",
    ],
    weaknesses: [
      "Planning? Never heard of her.",
      "Commitment gives you hives.",
    ],
    funnyTruth:
      "You're morally flexible but charming enough to get away with it. You'd survive the apocalypse on charisma alone.",
  },
};

// Quiz state
let currentQuestion = 0;
let answers = [];
let scores = {
  thinker: 0,
  empath: 0,
  rebel: 0,
  diplomat: 0,
  guardian: 0,
  chaotic: 0,
};

// DOM elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");
const startBtn = document.getElementById("start-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const progressFill = document.getElementById("progress-fill");
const questionNumber = document.getElementById("question-number");
const totalQuestions = document.getElementById("total-questions");
const retakeBtn = document.getElementById("retake-btn");

// Initialize
totalQuestions.textContent = quizData.length;
answers = new Array(quizData.length).fill(null);

// Event listeners
startBtn.addEventListener("click", startQuiz);
prevBtn.addEventListener("click", previousQuestion);
nextBtn.addEventListener("click", nextQuestion);
submitBtn.addEventListener("click", submitQuiz);
retakeBtn.addEventListener("click", retakeQuiz);

function startQuiz() {
  welcomeScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion(0);
}

function showQuestion(index) {
  currentQuestion = index;
  const question = quizData[index];

  questionText.textContent = question.question;
  questionNumber.textContent = index + 1;

  // Update progress bar
  const progress = ((index + 1) / quizData.length) * 100;
  progressFill.style.width = progress + "%";

  // Clear and populate answers
  answersContainer.innerHTML = "";
  question.answers.forEach((answer, i) => {
    const option = document.createElement("div");
    option.className = "answer-option";
    if (answers[index] === i) {
      option.classList.add("selected");
    }
    option.innerHTML = `<span class="option-label">${String.fromCharCode(
      65 + i
    )}.</span>${answer.text}`;
    option.addEventListener("click", () => selectAnswer(i));
    answersContainer.appendChild(option);
  });

  // Update navigation buttons
  prevBtn.disabled = index === 0;
  nextBtn.style.display = index === quizData.length - 1 ? "none" : "block";
  submitBtn.style.display = index === quizData.length - 1 ? "block" : "none";

  // Enable/disable submit button based on whether all questions are answered
  if (index === quizData.length - 1) {
    const allAnswered = answers.every((a) => a !== null);
    submitBtn.disabled = !allAnswered;
    submitBtn.style.opacity = allAnswered ? "1" : "0.6";
    submitBtn.style.cursor = allAnswered ? "pointer" : "not-allowed";
  }
}

function selectAnswer(answerIndex) {
  answers[currentQuestion] = answerIndex;

  // Update UI
  const options = answersContainer.querySelectorAll(".answer-option");
  options.forEach((opt, i) => {
    opt.classList.toggle("selected", i === answerIndex);
  });

  // Enable submit button if all questions are answered and we're on the last question
  if (currentQuestion === quizData.length - 1) {
    const allAnswered = answers.every((a) => a !== null);
    submitBtn.disabled = !allAnswered;
    if (allAnswered) {
      submitBtn.style.opacity = "1";
      submitBtn.style.cursor = "pointer";
    }
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    showQuestion(currentQuestion - 1);
  }
}

function nextQuestion() {
  if (
    answers[currentQuestion] !== null &&
    currentQuestion < quizData.length - 1
  ) {
    showQuestion(currentQuestion + 1);
  } else if (currentQuestion < quizData.length - 1) {
    alert("Please select an answer before continuing.");
  }
}

function submitQuiz() {
  // Check if all questions are answered
  if (answers.some((a) => a === null)) {
    alert("Please answer all questions before submitting!");
    return;
  }

  // Calculate scores
  scores = {
    thinker: 0,
    empath: 0,
    rebel: 0,
    diplomat: 0,
    guardian: 0,
    chaotic: 0,
  };

  answers.forEach((answerIndex, questionIndex) => {
    const answer = quizData[questionIndex].answers[answerIndex];
    scores[answer.type]++;
  });

  // Find winner(s)
  const sortedScores = Object.entries(scores)
    .map(([type, score]) => ({ type, score }))
    .sort((a, b) => b.score - a.score);

  const topScore = sortedScores[0].score;
  const winners = sortedScores.filter((s) => s.score === topScore);

  // Determine result (handle ties)
  let resultType;
  if (winners.length > 1) {
    // Hybrid type
    resultType = winners[0].type; // Use first winner for now, could implement hybrid logic
  } else {
    resultType = winners[0].type;
  }

  // Show results
  showResults(resultType, sortedScores);
}

function showResults(resultType, sortedScores) {
  quizScreen.classList.remove("active");
  resultsScreen.classList.add("active");

  const result = personalityTypes[resultType];

  // Set result content
  document.getElementById("result-icon").textContent = result.icon;
  document.getElementById("result-title").textContent = result.name;
  document.getElementById("result-subtitle").textContent = result.subtitle;
  document.getElementById("core-traits").textContent = result.coreTraits;
  document.getElementById("funny-truth").textContent = result.funnyTruth;

  // Set strengths
  const strengthsList = document.getElementById("strengths");
  strengthsList.innerHTML = "";
  result.strengths.forEach((strength) => {
    const li = document.createElement("li");
    li.textContent = strength;
    strengthsList.appendChild(li);
  });

  // Set weaknesses
  const weaknessesList = document.getElementById("weaknesses");
  weaknessesList.innerHTML = "";
  result.weaknesses.forEach((weakness) => {
    const li = document.createElement("li");
    li.textContent = weakness;
    weaknessesList.appendChild(li);
  });

  // Show score breakdown
  const scoresList = document.getElementById("scores-list");
  scoresList.innerHTML = "";
  sortedScores.forEach(({ type, score }) => {
    const scoreItem = document.createElement("div");
    scoreItem.className = "score-item";
    const typeInfo = personalityTypes[type];
    scoreItem.innerHTML = `
            <span class="type-icon">${typeInfo.icon}</span>
            <span class="type-name">${typeInfo.name}</span>
            <span class="type-score">${score}</span>
        `;
    scoresList.appendChild(scoreItem);
  });
}

function retakeQuiz() {
  // Reset state
  currentQuestion = 0;
  answers = new Array(quizData.length).fill(null);
  scores = {
    thinker: 0,
    empath: 0,
    rebel: 0,
    diplomat: 0,
    guardian: 0,
    chaotic: 0,
  };

  // Show welcome screen
  resultsScreen.classList.remove("active");
  welcomeScreen.classList.add("active");
}
