'use client';

import { useState, useRef, useEffect } from 'react';
import { Message } from '@/types';

export default function LearnPage() {
  const [subject, setSubject] = useState('science');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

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
      const aiMsg: Message = { role: 'model', content: data.reply, timestamp: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      alert("Weak connection. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[85vh]">
      <div className="mb-4">
        <label className="text-sm font-semibold text-gray-600">Subject:</label>
        <select 
          value={subject} 
          onChange={(e) => setSubject(e.target.value)}
          className="ml-2 p-2 rounded border border-gray-300 bg-white"
        >
          <option value="science">Science</option>
          <option value="math">Mathematics</option>
          <option value="english">English</option>
          <option value="history">History</option>
        </select>
      </div>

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
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Type your question..."
          className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button 
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-600 text-white px-4 rounded-lg disabled:opacity-50"
        >
          Send
        </button>
      </div>
    </div>
  );
}