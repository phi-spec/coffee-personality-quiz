"use client";

import { useState } from "react";
import Image from "next/image";

// --- Data Layer ---

const personalities = [
  {
    id: "bold-adventurer",
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    image: "/bold-adventurer.jpg",
    description:
      "You charge into life headfirst. You need your coffee to keep up — strong, fast, no nonsense. The Double Espresso is your fuel for whatever comes next.",
  },
  {
    id: "cozy-classic",
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "Comfort in every cup",
    image: "/cozy-classic.jpg",
    description:
      "You know that the best moments in life are simple ones. A warm mug, a good book, and nowhere to be. The Medium Roast Drip is your forever companion.",
  },
  {
    id: "sweet-enthusiast",
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    image: "/sweet-enthusiast.jpg",
    description:
      "You bring the sunshine wherever you go. Coffee should be an experience — smooth, sweet, and a little indulgent. The Caramel Latte is your happy place.",
  },
  {
    id: "zen-minimalist",
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    image: "/zen-minimalist.jpg",
    description:
      "You've stripped away everything unnecessary. What remains is clarity. Your coffee is pure, intentional, and perfectly balanced — just like you.",
  },
  {
    id: "artisan-snob",
    name: "Artisan Snob",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like",
    image: "/artisan-snob.jpg",
    description:
      "You have standards, and you make no apology for them. Coffee is a craft, and you respect the process. The Pour-Over rewards your discerning palate.",
  },
];

const questions = [
  {
    text: "It's Saturday morning. What does that look like for you?",
    answers: [
      { text: "Up before dawn for a sunrise hike with black coffee in my thermos", personalityId: "bold-adventurer" },
      { text: "Still in bed with a warm mug and a good book", personalityId: "cozy-classic" },
      { text: "Brunch with friends — lattes all around", personalityId: "sweet-enthusiast" },
      { text: "Slow morning at a café, watching the world go by", personalityId: "artisan-snob" },
      { text: "Quiet meditation, then one single perfect cup", personalityId: "zen-minimalist" },
    ],
  },
  {
    text: "What are you most likely to watch on Netflix?",
    answers: [
      { text: "Action & Adventure — the more intense, the better", personalityId: "bold-adventurer" },
      { text: "Comfort rewatches — The Office, Friends, Parks & Rec", personalityId: "cozy-classic" },
      { text: "Reality TV and rom-coms", personalityId: "sweet-enthusiast" },
      { text: "Documentaries and foreign films", personalityId: "artisan-snob" },
      { text: "Nature and mindfulness content", personalityId: "zen-minimalist" },
    ],
  },
  {
    text: "Dream travel destination?",
    answers: [
      { text: "Patagonia or Iceland — somewhere wild and dramatic", personalityId: "bold-adventurer" },
      { text: "A cozy cabin in the mountains with a fireplace", personalityId: "cozy-classic" },
      { text: "Paris or Rome — beautiful food, beautiful people", personalityId: "sweet-enthusiast" },
      { text: "Japan — precise, beautiful, and deeply intentional", personalityId: "artisan-snob" },
      { text: "Bali or a silent retreat in the forest", personalityId: "zen-minimalist" },
    ],
  },
  {
    text: "Describe your ideal workspace.",
    answers: [
      { text: "Standing desk, motivational poster, cold brew always nearby", personalityId: "bold-adventurer" },
      { text: "Pleasantly messy desk, a candle burning, mug of something warm", personalityId: "cozy-classic" },
      { text: "Bright, cheerful, plants everywhere, good vibes only", personalityId: "sweet-enthusiast" },
      { text: "Perfectly organized, a few curated objects, pour-over setup nearby", personalityId: "artisan-snob" },
      { text: "Minimalist, clean surfaces, nothing unnecessary", personalityId: "zen-minimalist" },
    ],
  },
  {
    text: "What's on your playlist right now?",
    answers: [
      { text: "Hard rock, hip-hop, anything with serious energy", personalityId: "bold-adventurer" },
      { text: "Acoustic, indie folk, lo-fi beats", personalityId: "cozy-classic" },
      { text: "Pop and feel-good playlists", personalityId: "sweet-enthusiast" },
      { text: "Jazz, classical, vinyl records", personalityId: "artisan-snob" },
      { text: "Ambient sounds, meditation music, or silence", personalityId: "zen-minimalist" },
    ],
  },
  {
    text: "Pick one word that best describes you.",
    answers: [
      { text: "Intense", personalityId: "bold-adventurer" },
      { text: "Warm", personalityId: "cozy-classic" },
      { text: "Cheerful", personalityId: "sweet-enthusiast" },
      { text: "Refined", personalityId: "artisan-snob" },
      { text: "Peaceful", personalityId: "zen-minimalist" },
    ],
  },
];

// --- Types ---

type PersonalityId =
  | "bold-adventurer"
  | "cozy-classic"
  | "sweet-enthusiast"
  | "zen-minimalist"
  | "artisan-snob";

type Screen = number | "results";

// --- Results Calculation ---

function calculateResults(answers: PersonalityId[]) {
  const counts: Record<PersonalityId, number> = {
    "bold-adventurer": 0,
    "cozy-classic": 0,
    "sweet-enthusiast": 0,
    "zen-minimalist": 0,
    "artisan-snob": 0,
  };
  for (const id of answers) {
    counts[id]++;
  }
  return personalities
    .map((p) => ({
      ...p,
      count: counts[p.id as PersonalityId],
      percentage: Math.round((counts[p.id as PersonalityId] / questions.length) * 100),
    }))
    .sort((a, b) => b.count - a.count);
}

// --- Main Component ---

export default function Home() {
  const [screen, setScreen] = useState<Screen | "intro">("intro");
  const [answers, setAnswers] = useState<PersonalityId[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<PersonalityId | null>(null);

  const currentQuestionIndex = typeof screen === "number" ? screen : 0;
  const currentQuestion = typeof screen === "number" ? questions[screen] : null;

  function handleStart() {
    setScreen(0);
    setAnswers([]);
    setSelectedAnswer(null);
  }

  function handleNext() {
    if (selectedAnswer === null) return;
    const newAnswers = [...answers, selectedAnswer];
    setAnswers(newAnswers);
    setSelectedAnswer(null);
    if (typeof screen === "number" && screen < questions.length - 1) {
      setScreen(screen + 1);
    } else {
      setScreen("results");
    }
  }

  function handleRestart() {
    setScreen("intro");
    setAnswers([]);
    setSelectedAnswer(null);
  }

  // --- Intro Screen ---
  if (screen === "intro") {
    return (
      <div className="min-h-screen bg-[#f5ede0] flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-[#fdf8f2] border border-[#e8d5bc] rounded-2xl p-10 text-center shadow-sm">
          <p className="text-sm uppercase tracking-widest text-[#8b5a2b] font-medium mb-3">
            Basecamp Coffee
          </p>
          <h1 className="text-4xl font-serif text-[#3b2a1a] mb-4 leading-tight">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-[#6b4c30] mb-8 leading-relaxed">
            Six questions. Five personalities. One perfect brew. Discover the
            coffee that matches who you really are.
          </p>
          <button
            onClick={handleStart}
            className="bg-[#8b5a2b] text-[#fdf8f2] px-8 py-3 rounded-full font-medium text-lg hover:bg-[#7a4f26] transition-colors"
          >
            Start the Quiz
          </button>
        </div>
      </div>
    );
  }

  // --- Results Screen ---
  if (screen === "results") {
    const ranked = calculateResults(answers);
    const top = ranked[0];

    return (
      <div className="min-h-screen bg-[#f5ede0] py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-sm uppercase tracking-widest text-[#8b5a2b] font-medium mb-2">
              Your Result
            </p>
            <h1 className="text-4xl font-serif text-[#3b2a1a] mb-2">
              You&apos;re the {top.name}
            </h1>
            <p className="text-[#6b4c30] italic">{top.tagline}</p>
          </div>

          {/* Top result card */}
          <div className="bg-[#fdf8f2] border border-[#e8d5bc] rounded-2xl overflow-hidden mb-6 shadow-sm">
            <div className="relative h-56 w-full">
              <Image
                src={top.image}
                alt={top.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-2xl font-serif text-[#3b2a1a]">{top.name}</h2>
                <span className="text-2xl font-bold text-[#8b5a2b]">{top.percentage}%</span>
              </div>
              <p className="text-[#8b5a2b] font-medium mb-2">Your drink: {top.coffee}</p>
              <p className="text-[#6b4c30] leading-relaxed">{top.description}</p>
            </div>
          </div>

          {/* All personalities ranked */}
          <h3 className="text-xl font-serif text-[#3b2a1a] mb-4 text-center">
            Your Full Personality Breakdown
          </h3>
          <div className="flex flex-col gap-3 mb-8">
            {ranked.map((p, i) => (
              <div
                key={p.id}
                className="bg-[#fdf8f2] border border-[#e8d5bc] rounded-2xl p-4 flex items-center gap-4"
              >
                <div className="relative h-16 w-16 rounded-xl overflow-hidden flex-shrink-0">
                  <Image src={p.image} alt={p.name} fill className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-serif text-[#3b2a1a] font-medium">
                      {i === 0 && "★ "}{p.name}
                    </span>
                    <span className="text-[#8b5a2b] font-bold text-sm">{p.percentage}%</span>
                  </div>
                  <div className="w-full bg-[#e8d5bc] rounded-full h-2">
                    <div
                      className="bg-[#8b5a2b] h-2 rounded-full transition-all"
                      style={{ width: `${p.percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#9b7b5b] mt-1">{p.coffee}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={handleRestart}
              className="bg-[#8b5a2b] text-[#fdf8f2] px-8 py-3 rounded-full font-medium hover:bg-[#7a4f26] transition-colors"
            >
              Retake the Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Question Screen ---
  if (currentQuestion === null) return null;

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-[#f5ede0] flex items-center justify-center p-4">
      <div className="max-w-xl w-full">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-[#9b7b5b] mb-2">
            <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-[#e8d5bc] rounded-full h-2.5">
            <div
              className="bg-[#8b5a2b] h-2.5 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question card */}
        <div className="bg-[#fdf8f2] border border-[#e8d5bc] rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-serif text-[#3b2a1a] mb-6 leading-snug">
            {currentQuestion.text}
          </h2>

          <div className="flex flex-col gap-3 mb-8">
            {currentQuestion.answers.map((answer) => {
              const isSelected = selectedAnswer === answer.personalityId;
              return (
                <button
                  key={answer.personalityId}
                  onClick={() => setSelectedAnswer(answer.personalityId as PersonalityId)}
                  className={`text-left px-4 py-3 rounded-xl border-2 transition-all text-[#3b2a1a] ${
                    isSelected
                      ? "border-[#8b5a2b] bg-[#fffaf5] font-medium"
                      : "border-[#e8d5bc] bg-white hover:border-[#c9a97a] hover:bg-[#fffaf5]"
                  }`}
                >
                  {answer.text}
                </button>
              );
            })}
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleNext}
              disabled={selectedAnswer === null}
              className={`px-8 py-3 rounded-full font-medium transition-all ${
                selectedAnswer !== null
                  ? "bg-[#8b5a2b] text-[#fdf8f2] hover:bg-[#7a4f26]"
                  : "bg-[#e8d5bc] text-[#b09070] cursor-not-allowed"
              }`}
            >
              {currentQuestionIndex === questions.length - 1 ? "See My Results" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
