# 🧠 SkillMirror AI

### Practice Today. Get Hired Tomorrow.

AI-powered interview preparation platform for students,
freshers and job seekers.

🌐 [Live Website](https://skillmirror-ai-pi.vercel.app/)

🎯 [Start Interview](https://skillmirror-ai-pi.vercel.app/practice)

📊 [Dashboard](https://skillmirror-ai-pi.vercel.app/dashboard)

---

## 🏆 Hackathon

- Event — Agora Edtech Sprint (HCM)
- Developer — Abhay Singh
- Category — EdTech & Artificial Intelligence
- Status — Deployed MVP

## 💡 Problem Statement

Many students and job seekers struggle with interview
preparation because of limited access to mentors,
expensive coaching and a lack of personalized feedback.

## 🚀 Our Solution

SkillMirror AI provides accessible interview practice
with AI-generated questions, personalized feedback,
voice interaction and performance tracking.

Users can practice anytime without creating an account.

## ✨ Features

- AI-generated interview questions
- Custom job roles
- Beginner, Intermediate and Advanced levels
- AI-powered answer evaluation
- Voice-based question playback
- Optional speech-to-text input
- Repeat Question functionality
- Interview timer
- Performance analytics
- Interview history
- PDF report export
- Backup practice mode
- Responsive interface

## 🔄 How It Works

1. Choose your preferred job role.
2. Select your difficulty level.
3. Answer three interview questions.
4. Generate your performance report.
5. Review strengths and improvement suggestions.
6. Track your progress through the dashboard.

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| Next.js | Full-stack framework |
| React | User interface |
| TypeScript | Application development |
| Google Gemini | AI questions and evaluation |
| Web Speech API | Voice interaction |
| Recharts | Performance analytics |
| Framer Motion | Animations |
| Lucide React | Icons |
| LocalStorage | Interview history |
| Vercel | Deployment |
| GitHub | Version control |

## 🛡️ AI Reliability

SkillMirror AI generates three questions in a single
Gemini request and evaluates the completed interview
in a second request.

If AI generation becomes unavailable, built-in
practice questions allow the interview to continue.

If AI evaluation is unavailable, a clearly labelled
rule-based writing assessment provides basic feedback.

Backup scores measure answer structure and do not
evaluate technical accuracy. The dashboard currently
combines both score types.

## 💰 Business Model

SkillMirror AI follows a proposed freemium model.

### Free Plan — ₹0

- Short mock interviews
- Performance feedback
- Interview history
- Voice practice
- PDF reports

### Pro Plan — ₹299/month (Planned)

- Extended interview sessions
- Resume-based interview questions
- Company-specific preparation
- Advanced analytics
- Personalized learning roadmaps

### Future Revenue Opportunities

- College and university subscriptions
- Training institute partnerships
- Enterprise learning solutions

Paid subscriptions are not currently active.

## 🎯 Target Audience

- College students
- Fresh graduates
- Job seekers
- Career switchers
- Training institutions

## 💻 Local Installation

Install Node.js, npm and Git.

Clone the repository:

```bash
git clone https://github.com/asingh58195-design/skillmirror-ai.git
cd skillmirror-ai
npm ci
```

Create a `.env.local` file in the project root:

```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-3.5-flash-lite
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000

Production build:

```bash
npm run build
```

## 🔒 Privacy and Limitations

- API credentials are handled server-side.
- Interview history is stored locally in the browser.
- Interview answers may be sent to Google Gemini.
- Speech recognition depends on browser support
  and microphone permissions.
- AI-generated scores are practice estimates.
- Voice input may use external speech services.

## 🔮 Future Roadmap

- Resume analysis
- Multilingual interviews
- AI video interview practice
- Cloud-based user accounts
- Personalized learning recommendations
- College placement dashboards

## 🙏 Acknowledgements

- Google Gemini API
- Next.js and React
- Web Speech API
- Lucide React
- Recharts
- Framer Motion
- Geist Fonts
- Vercel
- GitHub
- ChatGPT for AI-assisted development and documentation

## 👨‍💻 Developer

**Abhay Singh**

[GitHub Profile](https://github.com/asingh58195-design)

---

Built for Agora Edtech Sprint (HCM).

© 2026 SkillMirror AI