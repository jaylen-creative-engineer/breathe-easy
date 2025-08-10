export type Category = "Recent" | "Focus" | "Calm" | "Sleep";

export interface WellnessContent {
  id: string;
  title: string;
  instructor: string;
  duration: string;
  category: Category;
  tags: string[];
  saved: boolean;
  thumbnail: string;
  description: string;
}

export const wellnessContent: WellnessContent[] = [
  // Recent
  {
    id: "1",
    title: "Morning Mindfulness",
    instructor: "Sarah Chen",
    duration: "10 min",
    category: "Recent",
    tags: ["Beginner", "Morning"],
    saved: false,
    thumbnail: "🌅",
    description: "Start your day with intention and clarity",
  },
  {
    id: "2",
    title: "Breathing Space",
    instructor: "Michael Torres",
    duration: "5 min",
    category: "Recent",
    tags: ["Quick", "Breathing"],
    saved: true,
    thumbnail: "🌬️",
    description: "A quick reset for your busy day",
  },
  // Focus
  {
    id: "3",
    title: "Deep Concentration",
    instructor: "Dr. Lisa Park",
    duration: "20 min",
    category: "Focus",
    tags: ["Advanced", "Work"],
    saved: false,
    thumbnail: "🎯",
    description: "Enhance your focus and productivity",
  },
  {
    id: "4",
    title: "Study Session Prep",
    instructor: "James Wilson",
    duration: "15 min",
    category: "Focus",
    tags: ["Students", "Preparation"],
    saved: false,
    thumbnail: "📚",
    description: "Prepare your mind for learning",
  },
  // Calm
  {
    id: "5",
    title: "Stress Relief",
    instructor: "Emma Thompson",
    duration: "12 min",
    category: "Calm",
    tags: ["Stress", "Relaxation"],
    saved: true,
    thumbnail: "🌊",
    description: "Release tension and find peace",
  },
  {
    id: "6",
    title: "Anxiety Ease",
    instructor: "David Kumar",
    duration: "8 min",
    category: "Calm",
    tags: ["Anxiety", "Gentle"],
    saved: false,
    thumbnail: "🕊️",
    description: "Gentle guidance through anxious moments",
  },
  // Sleep
  {
    id: "7",
    title: "Bedtime Stories",
    instructor: "Rachel Green",
    duration: "25 min",
    category: "Sleep",
    tags: ["Stories", "Deep Sleep"],
    saved: false,
    thumbnail: "🌙",
    description: "Drift off with soothing narratives",
  },
  {
    id: "8",
    title: "Body Scan Relaxation",
    instructor: "Alex Rivera",
    duration: "18 min",
    category: "Sleep",
    tags: ["Body Scan", "Relaxation"],
    saved: true,
    thumbnail: "✨",
    description: "Progressive relaxation for better sleep",
  },
];
