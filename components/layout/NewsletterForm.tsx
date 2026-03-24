'use client';

import { useState } from 'react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
    }
  };

  if (submitted) {
    return (
      <div className="flex items-center gap-3 px-6 py-4 bg-white/10 rounded-2xl text-white">
        <span className="text-2xl">🎉</span>
        <span className="font-semibold">Đăng ký thành công! Cảm ơn bạn.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-md gap-3">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Nhập email của bạn..."
        required
        className="flex-1 px-5 py-3.5 rounded-xl bg-white/30 border border-white/50 text-white placeholder:text-white/60 focus:outline-none focus:border-white focus:bg-white/40 transition-all text-base"
      />
      <button
        type="submit"
        className="px-6 py-3.5 bg-white text-[#A07828] font-bold rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:bg-[#FDFAF6] whitespace-nowrap text-sm"
      >
        Đăng Ký
      </button>
    </form>
  );
}
