'use client';

import { useState, useRef, useEffect } from 'react';
import { Message } from '@/types';

export default function LearnPage() {
  const [subject, setSubject] = useState('science');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    setError('');
    const userMsg: Message = { role: 'user', content: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: userMsg.content, 
          subject: subject,
          history: messages.slice(-4) // Only send recent context to save tokens
        })
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Failed to get response');
      }
      
      const aiMsg: Message = { role: 'model', content: data.reply, timestamp: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      const errorMsg = e instanceof Error ? e.message : 'Connection error. Please try again.';
      setError(errorMsg);
      // Remove the user message since the request failed
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[85vh]">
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
        </select>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg flex justify-between items-center">
          <span>{error}</span>
          <button onClick={() => setError('')} className="text-red-700 font-bold">✕</button>
        </div>
      )}

      <div className="flex-1 overflow-y-auto space-y-4 mb-4 p-2 bg-white rounded-lg border border-gray-200 shadow-inner">
        {messages.length === 0 && (
          <p className="text-center text-gray-400 mt-10">Ask me anything about {subject}!</p>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`p-3 rounded-lg max-w-[85%] ${m.role === 'user' ? 'bg-blue-100 ml-auto text-right' : 'bg-gray-100 mr-auto'}`}>
            <p className="whitespace-pre-wrap text-sm">{m.content}</p>
          </div>
        ))}
        {loading && <div className="text-sm text-gray-500 animate-pulse">Thinking...</div>}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !loading && sendMessage()}
          placeholder="Type your question..."
          disabled={loading}
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
        />
        <button 
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
}