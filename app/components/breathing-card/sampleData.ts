import { BreathingCardData } from "./types";

export const sampleBreathingCards: BreathingCardData[] = [
  {
    id: "breathing-1",
    title: "Breathing Space",
    benefit: "Reset in 5 minutes",
    outcome: "calm",
    durationMin: 5,
    difficulty: 1,
    technique: "box",
    tags: ["Quick", "Beginner"],
    recommended: true,
    instructor: {
      id: "michael-torres",
      name: "Michael Torres",
      avatarUrl: "", // Will show initials
      credential: "Certified Breathwork Coach",
      rating: { value: 4.8, count: 1247 },
    },
    last: {
      nasalPct: 87,
      cadenceAdherencePct: 92,
    },
    programProgress: 65,
    streak: 7,
  },
  {
    id: "breathing-2",
    title: "Focus Flow",
    benefit: "Sharpen focus fast",
    outcome: "focus",
    durationMin: 8,
    difficulty: 2,
    technique: "478",
    tags: ["Intermediate", "Work"],
    recommended: false,
    instructor: {
      id: "dr-lisa-park",
      name: "Dr. Lisa Park",
      avatarUrl: "", // Will show initials
      credential: "PhD Neuroscience",
      rating: { value: 4.9, count: 892 },
    },
    last: {
      nasalPct: 78,
      cadenceAdherencePct: 85,
    },
    programProgress: 30,
    streak: 3,
  },
  {
    id: "breathing-3",
    title: "Deep Sleep Prep",
    benefit: "Wind down in 10 minutes",
    outcome: "sleep",
    durationMin: 10,
    difficulty: 1,
    technique: "resonant",
    tags: ["Evening", "Gentle"],
    recommended: false,
    instructor: {
      id: "sarah-chen",
      name: "Sarah Chen",
      avatarUrl: "", // Will show initials
      credential: "Sleep Specialist",
      rating: { value: 4.7, count: 2156 },
    },
    last: {
      nasalPct: 93,
      cadenceAdherencePct: 89,
    },
    programProgress: 85,
    streak: 12,
  },
  {
    id: "breathing-4",
    title: "Advanced Control",
    benefit: "Master your breath",
    outcome: "focus",
    durationMin: 15,
    difficulty: 3,
    technique: "custom",
    tags: ["Advanced", "Challenge"],
    recommended: false,
    instructor: {
      id: "james-wilson",
      name: "James Wilson",
      avatarUrl: "", // Will show initials
      credential: "Wim Hof Method Instructor",
      rating: { value: 4.6, count: 543 },
    },
    programProgress: 20,
    streak: 1,
  },
];
