# 5-Day Focus Tracker

A modern, responsive web app for tracking short-term goals and building better habits. Create challenges, track daily progress, and stay motivated with beautiful visualizations and analytics.

## ✨ Features

- **Challenge Management**: Create custom challenges with titles, types (build/break habits), and customizable durations
- **Daily Tracking**: Mark days as completed or failed with personal notes
- **Progress Visualization**: Beautiful progress bars, streak counters, and completion percentages
- **Analytics Dashboard**: Comprehensive insights into your habit-building journey
- **Motivational Quotes**: Auto-rotating inspirational quotes every 30 seconds
- **Dark Mode**: Toggle between light and dark themes
- **Mobile Responsive**: Works perfectly on all devices
- **Local Storage**: All data saved locally, no backend required
- **Confetti Celebrations**: Fun animations when you complete challenges

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd 5day-focus-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

## 📦 Build & Deploy

### Build for Production
```bash
npm run build
```

This creates an optimized `build` folder ready for deployment.

### Deployment Options

#### 1. Netlify (Recommended)
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`
5. Deploy!

#### 2. Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

#### 3. GitHub Pages
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"homepage": "https://<username>.github.io/<repository-name>",
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# Deploy
npm run deploy
```

#### 4. Static Hosting
For any static hosting service (Firebase Hosting, AWS S3, etc.), simply upload the contents of the `build` folder.

## 🛠️ Tech Stack

- **Frontend**: React 19 with TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Create React App
- **Storage**: Browser localStorage
- **Animations**: CSS transitions + Canvas Confetti
- **Icons**: SVG icons and emojis

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Analytics.tsx    # Analytics dashboard
│   ├── ChallengeForm.tsx # Challenge creation modal
│   ├── ChallengeTracker.tsx # Individual challenge tracking
│   ├── Dashboard.tsx    # Main dashboard view
│   ├── Header.tsx       # App header with navigation
│   └── MotivationalQuote.tsx # Quote generator
├── types/              # TypeScript type definitions
│   └── index.ts
├── utils/              # Utility functions
│   ├── challengeUtils.ts # Challenge logic
│   ├── localStorage.ts # Storage management
│   └── quotes.ts       # Motivational quotes
├── App.tsx             # Main app component
└── index.css           # Global styles with Tailwind
```

## 🎯 Usage Guide

1. **Create a Challenge**: Click "New Challenge" and fill in the details
2. **Track Daily**: Click on days to mark them complete/incomplete
3. **Add Notes**: Click on any day in the notes section to add personal reflections
4. **View Progress**: Check the Analytics tab for detailed insights
5. **Stay Motivated**: Enjoy the rotating quotes and celebrate completions!

## 🌟 Features in Detail

### Challenge Types
- **Build Habit**: Create positive routines (e.g., "Study 2 hours daily")
- **Break Habit**: Overcome negative patterns (e.g., "No Instagram for 5 days")

### Progress Tracking
- Visual day grid with status indicators
- Progress bars showing completion percentage
- Streak counters with fire emoji 🔥
- Daily notes for reflection

### Analytics
- Overall success rates
- Day performance metrics
- Challenge breakdown
- Current and longest streaks

## 🎨 Design Features

- Clean, modern interface inspired by Apple/Notion
- Smooth animations and transitions
- Hover effects and micro-interactions
- Dark/light theme support
- Mobile-first responsive design

## 🔧 Customization

The app is easily customizable:
- Modify the color scheme in `tailwind.config.js`
- Add new motivational quotes in `utils/quotes.ts`
- Adjust challenge durations and types
- Extend analytics with custom metrics

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
