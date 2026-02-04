import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center space-y-6">
      <h1 className="text-4xl font-bold text-blue-700 tracking-tight">EduBridge AI</h1>
      <p className="text-lg text-gray-600">
        School is hard. We make it easier. <br />
        Free explanations, quizzes, and help.
      </p>
      
      <div className="space-y-3 w-full max-w-xs">
        <Link href="/dashboard" className="block w-full py-3 bg-blue-600 text-white rounded-lg font-semibold shadow-md hover:bg-blue-700 transition">
          Start Learning
        </Link>
        <div className="text-sm text-gray-400">Works offline • Low data usage</div>
      </div>
    </div>
  );
}