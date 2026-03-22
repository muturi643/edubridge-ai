'use client';

import { useState } from 'react';
import { QuizQuestion, QuizResponse } from '@/types';

export default function AssessPage() {
  const [subject, setSubject] = useState('science');
  const [topic, setTopic] = useState('');
  const [quiz, setQuiz] = useState<QuizQuestion[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const generateQuiz = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic');
      return;
    }
    
    setLoading(true);
    setError('');
    setQuiz(null);
    setSubmitted(false);
    setAnswers({});

    try {
      const res = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, topic })
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to load quiz');
      }
      
      setQuiz(data.questions);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load quiz. Please try again.');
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
        
        <div className="mb-4">
          <label className="text-sm font-semibold text-gray-600 block mb-2">Subject:</label>
          <select 
            value={subject} 
            onChange={(e) => setSubject(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 bg-white"
          >
            <option value="science">Science</option>
            <option value="math">Mathematics</option>
            <option value="english">English</option>
            <option value="history">History</option>
            <option value="biology">Biology</option>
            <option value="chemistry">Chemistry</option>
            <option value="physics">Physics</option>
            <option value="literature">Literature</option>
            <option value="government">Government</option>
            <option value="economics">Economics</option>
            <option value="geography">Geography</option>
            <option value="art">Art</option>
            <option value="general knowledge">General Knowledge</option>
          </select>
        </div>
        
        <div className="flex gap-2">
          <input 
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              setError('');
            }}
            onKeyDown={(e) => e.key === 'Enter' && generateQuiz()}
            placeholder="Enter topic (e.g. Photosynthesis)"
            className="flex-1 p-2 border rounded"
          />
          <button 
            onClick={generateQuiz}
            disabled={loading}
            className="bg-green-600 text-white px-4 rounded font-medium hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? '...' : 'Go'}
          </button>
        </div>
        
        {error && (
          <div className="mt-2 text-sm text-red-600 bg-red-50 p-2 rounded">
            {error}
          </div>
        )}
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
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700"
            >
              Submit Answers
            </button>
          )}
        </div>
      )}
    </div>
  );
}