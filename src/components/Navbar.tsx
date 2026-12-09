import { useState } from 'react';
import { UtensilsCrossed, ScanSearch, Info } from 'lucide-react';
import type { Page } from '../types';

interface Props {
  page: Page;
  onNavigate: (p: Page) => void;
}

const links: { id: Page; label: string; Icon: typeof UtensilsCrossed }[] = [
  { id: 'home', label: 'Home', Icon: UtensilsCrossed },
  { id: 'analyze', label: 'Analyze Food', Icon: ScanSearch },
  { id: 'about', label: 'About', Icon: Info },
];

export default function Navbar({ page, onNavigate }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <button onClick={() => onNavigate('home')} className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-green-600 flex items-center justify-center shadow-md shadow-green-600/25 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-4.5 h-4.5 text-white" style={{ width: 18, height: 18 }} />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-neutral-900">
              Dish<span className="text-green-600">Decoder</span>
            </span>
          </button>

          <nav className="hidden sm:flex items-center gap-1">
            {links.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  page === id
                    ? 'bg-green-100 text-green-800'
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </nav>

          <button
            className="sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-neutral-600 hover:bg-neutral-100"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>

        {open && (
          <nav className="sm:hidden pb-4 flex flex-col gap-1">
            {links.map(({ id, label, Icon }) => (
              <button
                key={id}
                onClick={() => {
                  onNavigate(id);
                  setOpen(false);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  page === id ? 'bg-green-100 text-green-800' : 'text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
