# EduBridge AI 🎓

An AI-powered education assistant designed for underserved students with limited internet access. Built with Next.js 14, Tailwind CSS, and Groq's free API.

## 🚀 Features

- **AI Tutor**: Context-aware, simplified explanations using Mixtral 8x7B via Groq (100% free with generous rate limits).
- **Quiz Generator**: On-demand assessment generation with instant feedback based on topic and subject.
- **Mobile First**: Optimized for low-bandwidth and mobile screens.
- **PWA Support**: Installable on mobile devices with offline capabilities.
- **Accessible UI**: High contrast, screen-reader friendly interface.
- **13 Subjects**: Mathematics, Science, Biology, Chemistry, Physics, English, Literature, History, Government, Economics, Geography, Art, and General Knowledge.
- **Input Validation**: Robust form validation with user-friendly error messages.
- **Live Error Handling**: Real-time error recovery and informative feedback.

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **AI Model**: Mixtral 8x7B via Groq SDK (free, no credit card required)
- **Language**: TypeScript
- **Deployment**: Vercel (Recommended)

## 🏗️ Setup Instructions

### 1. Clone & Install
```bash
git clone https://github.com/muturi643/edubridge-ai.git
cd edubridge-ai
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and add your Groq API key:

```
GROQ_API_KEY=your_groq_api_key_here
```

### 3. Get Your Free Groq API Key

1. Visit [Groq Console](https://console.groq.com)
2. Sign up for a free account (no credit card required)
3. Create an API key in the dashboard
4. Copy the key to your `.env.local` file

**Why Groq?**
- ✅ Completely free with generous rate limits
- ✅ Fast inference (up to 500+ tokens/second)
- ✅ Mixtral 8x7B model (comparable to Gemini)
- ✅ Perfect for educational use cases

### 4. Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 5. Build for Production

```bash
npm run build
npm start
```

## 📱 Features in Detail

### AI Tutor (/learn)
- Select from 12 subjects: Mathematics, Science, Biology, Chemistry, Physics, English, Literature, History, Government, Economics, Geography, and Art
- Ask unlimited questions with context awareness
- Simplified explanations using African-relevant examples
- Chat history management for better context

### Quiz Generator (/assess)
- Choose subject and topic
- Generate 3 multiple-choice questions instantly
- Get explanations for each answer
- Visual feedback (green for correct, red for incorrect)

### Dashboard (/dashboard)
- Quick access to all features
- Educational tips about offline learning

## 🔧 API Routes

### POST /api/tutor
Generate AI tutoring responses.

**Request:**
```json
{
  "message": "What is photosynthesis?",
  "subject": "science",
  "history": []
}
```

**Response:**
```json
{
  "reply": "Photosynthesis is..."
}
```

### POST /api/quiz
Generate quiz questions.

**Request:**
```json
{
  "subject": "science",
  "topic": "Photosynthesis"
}
```

**Response:**
```json
{
  "questions": [
    {
      "id": 1,
      "question": "What is the main product of photosynthesis?",
      "options": ["Oxygen", "Carbon Dioxide", "Water", "Glucose"],
      "correctAnswer": "Glucose",
      "explanation": "Glucose is created as the plant uses sun energy..."
    }
  ]
}
```

## 🚀 Deployment

### Deploy on Vercel (Recommended)

1. Push your code to GitHub
2. Visit [Vercel](https://vercel.com/new)
3. Import your repository
4. Add environment variable `GROQ_API_KEY`
5. Deploy

### Other Options
- Netlify with serverless functions
- Railway
- Render
- AWS Amplify

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Groq Documentation](https://console.groq.com/docs)
- [Tailwind CSS](https://tailwindcss.com)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

---

**Built for students, by developers who care about education accessibility. 🌍**


