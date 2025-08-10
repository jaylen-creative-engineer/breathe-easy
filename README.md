# Breathe Easy

A modern meditation and mindfulness web application built with Next.js, featuring guided breathing exercises, wellness content, and an immersive user experience.

## ✨ Features

### 🌊 Immersive Experience

- **Full-screen nature video background** with waterfall ambiance
- **Glass morphism UI design** with backdrop blur effects
- **Responsive design** optimized for desktop and mobile

### 🫁 Breathing Exercises

- **Interactive breathing cards** with hover/touch animations
- **Multiple breathing techniques**: Box breathing, 4-7-8, Resonant breathing, Custom patterns
- **Difficulty levels**: Beginner (1 dot), Intermediate (2 dots), Advanced (3 dots)
- **Device integration**: Wearable and headphone status monitoring
- **Session tracking**: Nasal breathing percentage, cadence adherence metrics
- **Progress tracking**: Program completion progress rings and streak counters

### 🧘 Wellness Content

- **Curated meditation sessions** organized by category:
  - **Recent**: Recently accessed content
  - **Focus**: Concentration and productivity sessions
  - **Calm**: Stress relief and relaxation
  - **Sleep**: Bedtime and deep sleep preparation
- **Expert instructors** with credentials and ratings
- **Session metadata**: Duration, tags, difficulty levels
- **Save functionality** for favorite sessions

### 🎯 Smart Features

- **Search functionality** for finding specific content
- **Device status indicators** with real-time monitoring
- **Customizable sessions** with personalization options
- **Audio-only mode** as fallback when devices are unavailable
- **Session metrics** tracking and historical data

## 🛠 Tech Stack

- **Framework**: [Next.js 15.4.6](https://nextjs.org/) with React 19
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) with custom design tokens
- **Animations**: [Framer Motion 12](https://www.framer.com/motion/) for smooth interactions
- **Icons**: [Lucide React](https://lucide.dev/) for consistent iconography
- **Language**: TypeScript for type safety
- **Fonts**: Geist Sans and Geist Mono from Google Fonts

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd breathe-easy
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint for code quality

## 📁 Project Structure

```
breathe-easy/
├── app/
│   ├── components/
│   │   ├── breathing-card/          # Breathing exercise components
│   │   │   ├── BreathingCard.tsx    # Main breathing card component
│   │   │   ├── AvatarWithProgress.tsx
│   │   │   ├── DeviceContext.tsx    # Device state management
│   │   │   ├── DeviceStatusDots.tsx
│   │   │   ├── DifficultyDots.tsx
│   │   │   ├── OutcomeChip.tsx
│   │   │   ├── TagChip.tsx
│   │   │   ├── TechniqueChip.tsx
│   │   │   ├── sampleData.ts        # Sample breathing exercises
│   │   │   └── types.ts             # TypeScript interfaces
│   │   ├── EnhancedWellnessCards.tsx
│   │   ├── NavigationPills.tsx
│   │   ├── WellnessCards.tsx        # Wellness content display
│   │   └── WellnessData.tsx         # Sample wellness content
│   ├── globals.css                  # Global styles and design tokens
│   ├── layout.tsx                   # Root layout component
│   └── page.tsx                     # Main homepage
├── public/
│   └── videos/
│       └── nature_waterfall.mp4     # Background video
└── package.json
```

## 🎨 Design System

### Color Tokens

- **Breathing outcomes**: Calm (blue), Focus (orange), Sleep (purple)
- **Device status**: OK (green), Warning (amber), Off (gray)
- **Glass morphism**: Backdrop blur with semi-transparent backgrounds

### Components Architecture

- **Modular design** with reusable components
- **TypeScript interfaces** for type safety
- **Context providers** for state management
- **Responsive animations** with Framer Motion

## 🔧 Customization

### Adding New Breathing Techniques

1. Update the `technique` type in `types.ts`
2. Add technique data to `sampleData.ts`
3. Implement technique logic in `TechniqueChip.tsx`

### Adding New Wellness Content

1. Add content to `WellnessData.tsx`
2. Include appropriate categories, tags, and metadata
3. Update category types if needed

### Styling Customization

- Modify design tokens in `globals.css`
- Update Tailwind configuration in `tailwind.config.js`
- Customize animations in component files

## 🌐 Deployment

The application can be deployed to any platform that supports Next.js:

- **Vercel** (recommended for Next.js apps)
- **Netlify**
- **AWS Amplify**
- **Docker containers**

Build the application for production:

```bash
npm run build
npm run start
```

## 📱 Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Nature video background for immersive experience
- Expert instructors and breathing techniques
- Modern web technologies for smooth performance
- Accessibility-first design principles
