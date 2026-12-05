import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

interface SubscribeFormProps {
  /** Optional extra CSS classes on the wrapper */
  className?: string;
  /** Dark or light variant */
  variant?: 'dark' | 'light';
}

export default function SubscribeForm({ className = '', variant = 'dark' }: SubscribeFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const isDark = variant === 'dark';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setMessage('');
    try {
      const res = await fetch('/api/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email }),
      });
      const data = await res.json() as { error?: string; message?: string };
      if (res.ok) {
        setStatus('success');
        setMessage(data.message ?? 'You\'re subscribed!');
        setName('');
        setEmail('');
      } else {
        setStatus('error');
        setMessage(data.error ?? 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className={`flex flex-col items-center gap-3 py-6 ${className}`}>
        <CheckCircle size={32} className="text-[#b6f518]" />
        <p className={`font-semibold text-base ${isDark ? 'text-white' : 'text-[#111]'}`}>
          You're on the list!
        </p>
        <p className={`text-sm ${isDark ? 'text-[#888]' : 'text-[#666]'}`}>
          You'll receive WAVHub insights and news directly to your inbox.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col gap-3 ${className}`}>
      <div className="flex items-center gap-2 mb-1">
        <Mail size={16} className="text-[#f5c518]" />
        <span className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-[#888]' : 'text-[#666]'}`}>
          Subscribe to WAVHub Insights
        </span>
      </div>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        placeholder="Your name"
        className={`w-full rounded px-4 py-3 text-sm focus:outline-none transition-colors ${
          isDark
            ? 'bg-[#111] border border-[#333] text-white placeholder-[#555] focus:border-[#f5c518]'
            : 'bg-white border border-[#ddd] text-[#111] placeholder-[#aaa] focus:border-[#f5c518]'
        }`}
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        placeholder="Your email address"
        className={`w-full rounded px-4 py-3 text-sm focus:outline-none transition-colors ${
          isDark
            ? 'bg-[#111] border border-[#333] text-white placeholder-[#555] focus:border-[#f5c518]'
            : 'bg-white border border-[#ddd] text-[#111] placeholder-[#aaa] focus:border-[#f5c518]'
        }`}
      />

      {status === 'error' && (
        <p className="text-red-400 text-xs">{message}</p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-[#f5c518] text-[#111] font-bold text-sm uppercase tracking-widest py-3 rounded hover:bg-[#e6b800] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === 'loading' ? 'Subscribing…' : 'Subscribe'}
      </button>

      <p className={`text-xs text-center ${isDark ? 'text-[#444]' : 'text-[#aaa]'}`}>
        No spam. Unsubscribe anytime.
      </p>
    </form>
  );
}
