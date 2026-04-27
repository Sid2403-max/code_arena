<div align="center">
  <img src="https://img.shields.io/badge/Status-Hackathon_Ready-success?style=for-the-badge" alt="Hackathon Ready" />
  <h1>🚀 CodeArena</h1>
  <p><strong>The Next-Generation AI-Powered Coding Platform</strong></p>
  <p>Practice. Compete. Interview. Conquer.</p>
</div>

<br />

## 🌟 The Vision

Existing competitive programming platforms provide problems but leave you to figure out the solutions alone. **CodeArena** revolutionizes technical interview preparation by merging a world-class coding environment with **Agentic AI**. It acts not just as a judge, but as an active mentor, competitive arena, and mock interviewer—preparing developers for the high-pressure reality of top-tier placements.

## ✨ Core Features

- **🤖 Persistent AI Coding Coach**: Real-time logic analysis. Get intuitive conceptual hints or precise bug detection *without* just being handed the answer.
- **🛡️ AI Weakness Detector**: A dynamic heatmap tracking your success rates across DSA topics. Drops below 50%? The AI generates a personalized 7-Day Revision Curriculum.
- **🎙️ Immersive Mock Interviews**: Chat-based, role-play technical interviews simulating FAANG recruiters, complete with a post-interview JSON evaluation scorecard.
- **⚡ Live Contest Engine**: Compete globally in real-time with countdown timers, dynamic leaderboards, and locked peer-review editorials.
- **🏆 Gamification**: Daily streak tracking, streak freezes, and unlocked achievement badges.
- **💳 Pro Tier Monitazation**: Seamless checkout flow to unlock unlimited analytics and mock interviews.

## 🛠️ Tech Stack

### Frontend Architecture
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v3 (Custom Dark Theme)
- **Editor**: `@monaco-editor/react`
- **Routing**: React Router DOM v6
- **Data Vis**: Recharts (Radar Heatmaps)
- **Notifications**: React Hot Toast

### Backend & Services
- **Database / Auth**: Supabase (PostgreSQL)
- **Code Execution**: Judge0 API (via RapidAPI)
- **Artificial Intelligence**: Google Gemini API (`@google/generative-ai`)

## 🧠 System Architecture

1. **Code Execution Flow**: User writes code in Monaco Editor -> Sent securely to Judge0 API -> Evaluated against hidden JSON test cases -> Standard Output/Errors mapped to UI.
2. **AI Interception**: If a user hits a "Wrong Answer" or runtime error, the prompt logic automatically gathers the code, language, and stack trace, sending it to the Gemini model for a localized hint.
3. **Conversational State**: The Mock Interview module maintains an ongoing transcript array. Each interaction feeds the history to Gemini, heavily prompted to enforce strict recruiter personas and prevent breaking character.

## 🚀 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/codearena.git
   cd codearena
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_JUDGE0_HOST=judge0-ce.p.rapidapi.com
   VITE_JUDGE0_KEY=your_rapidapi_key
   VITE_GEMINI_API_KEY=your_google_gemini_key
   ```

4. **Initialize the Database:**
   Execute `schema.sql` and `seed.sql` in your Supabase SQL Editor to configure the tables.

5. **Run the Development Server:**
   ```bash
   npm run dev
   ```

## 🗺️ Future Roadmap

- [ ] **Mobile App Port**: React Native version for practicing multiple-choice system design questions on the go.
- [ ] **Hardware/IoT Coding**: Expanding Judge0 integration to compile C/Rust targets for embedded systems logic.
- [ ] **Multiplayer IDE**: Live collaborative coding sessions where two users can tackle a problem in the same real-time workspace.
- [ ] **Web3 Bounties**: Cryptocurrency micro-rewards for top performers in Weekly Contests.

<br/>
<div align="center">
  <p>Built with ❤️ for the <strong>Adivya 2.0 Hackathon</strong></p>
</div>
