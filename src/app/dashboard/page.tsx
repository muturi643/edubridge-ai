import Link from 'next/link';
import { BookOpen, Trophy, Clock } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-6 pb-20">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Welcome Back!</h1>
        <p className="text-gray-600">Ready to learn something new today?</p>
      </header>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <Link href="/learn" className="bg-blue-600 text-white p-4 rounded-xl shadow-md active:scale-95 transition-transform">
          <BookOpen className="h-6 w-6 mb-2" />
          <div className="font-semibold">Ask Tutor</div>
          <div className="text-xs text-blue-100">Get explanations</div>
        </Link>
        <Link href="/assess" className="bg-emerald-600 text-white p-4 rounded-xl shadow-md active:scale-95 transition-transform">
          <Trophy className="h-6 w-6 mb-2" />
          <div className="font-semibold">Take Quiz</div>
          <div className="text-xs text-emerald-100">Test skills</div>
        </Link>
      </div>

      {/* Recent Topics (Static Mock Data for MVP) */}
      <section>
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <Clock className="h-5 w-5 text-gray-400" />
          Recent Activity
        </h2>
        <div className="bg-white rounded-xl border border-gray-200 divide-y">
          <div className="p-4">
            <div className="text-sm font-medium text-gray-900">Photosynthesis</div>
            <div className="text-xs text-gray-500">Biology • Yesterday</div>
          </div>
          <div className="p-4">
            <div className="text-sm font-medium text-gray-900">Algebra: Linear Equations</div>
            <div className="text-xs text-gray-500">Math • 2 days ago</div>
          </div>
        </div>
      </section>
      
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-800">
        <strong>Tip:</strong> You can save pages for offline reading by adding this app to your home screen.
      </div>
    </div>
  );
}