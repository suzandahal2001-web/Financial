import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 bg-[#111827] text-slate-200 shadow-xl transition-colors hover:border-emerald-300/50 hover:text-emerald-300 sm:right-8"
      aria-label="Back to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}
