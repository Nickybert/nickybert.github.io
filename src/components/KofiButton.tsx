import { Coffee } from 'lucide-react';

const KofiButton = () => {
  return (
    <a
      href="https://ko-fi.com/nickanakwue"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9000] hidden md:flex items-center gap-2 rounded-full bg-[#e0a35e] px-4 py-3 font-mono text-sm font-semibold tracking-wider text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
      aria-label="Support me on Ko-fi"
    >
      <Coffee className="h-4 w-4" />
      <span className="uppercase tracking-widest text-xs">Buy me coffee</span>
    </a>
  );
};

export default KofiButton;
