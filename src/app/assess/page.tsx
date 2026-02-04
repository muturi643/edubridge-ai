'use client';

import { useState } from 'react';
import { QuizQuestion, QuizResponse } from '@/types';

export default function AssessPage() {
  const [topic, setTopic] = useState('');
  const [quiz, setQuiz] = useState<QuizQuestion[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const generateQuiz = async () => {
    if (!topic) return;
    setLoading(true);
    setQuiz(null);
    setSubmitted(false);
    setAnswers({});

    try {
      const res = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject: 'General Knowledge', topic })
      });
      const data: QuizResponse = await res.json();
      setQuiz(data.questions);
    } catch (e) {
      alert("Could not load quiz.");
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (qid: number, opt: string) => {
    if (!submitted) {
      setAnswers(prev => ({ ...prev, [qid]: opt }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-lg shadow-sm border">
        <h2 className="text-xl font-bold mb-4">Quiz Generator</h2>
        <div className="flex gap-2">
          <input 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter topic (e.g. Photosynthesis)"
            className="flex-1 p-2 border rounded"
          />
          <button 
            onClick={generateQuiz}
            disabled={loading}
            className="bg-green-600 text-white px-4 rounded font-medium"
          >
            {loading ? '...' : 'Go'}
          </button>
        </div>
      </div>

      {quiz && (
        <div className="space-y-6">
          {quiz.map((q) => {
            const isCorrect = answers[q.id] === q.correctAnswer;
            const isSelected = !!answers[q.id];
            
            return (
              <div key={q.id} className="bg-white p-4 rounded-lg shadow-sm border">
                <p className="font-medium mb-3">{q.question}</p>
                <div className="space-y-2">
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleSelect(q.id, opt)}
                      className={`w-full text-left p-2 rounded text-sm border 
                        ${answers[q.id] === opt ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}
                        ${submitted && opt === q.correctAnswer ? '!bg-green-100 !border-green-500' : ''}
                        ${submitted && answers[q.id] === opt && opt !== q.correctAnswer ? '!bg-red-100 !border-red-500' : ''}
                      `}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {submitted && (
                  <div className="mt-3 text-sm text-gray-600 bg-gray-50 p-2 rounded">
                    <strong>Explanation:</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
          
          {!submitted && (
            <button 
              onClick={() => setSubmitted(true)}
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold"
            >
              Submit Answers
            </button>
          )}
        </div>
      )}
    </div>
  );
}