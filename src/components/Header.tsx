import React, { useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeaderProps {
  onOpenContact: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenContact,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Work', id: 'projects' },
    { label: 'Awards', id: 'awards' },
    { label: 'Articles', id: 'articles' },
    { label: 'Research', id: 'research' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#1E4EE0]/95 backdrop-blur-md border-b-2 border-[#111116] transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        
        {/* Zone 1: Brand Wordmark */}
        <button 
          onClick={() => handleNavClick('hero')}
          className="font-display text-xl font-extrabold tracking-tight text-white hover:text-[#D2FD51] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FD51] rounded-sm"
        >
          {PERSONAL_INFO.name}
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <button 
              key={item.id}
              onClick={() => handleNavClick(item.id)} 
              className="text-sm font-semibold text-white/95 hover:text-[#D2FD51] hover:underline underline-offset-8 decoration-2 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D2FD51] rounded-sm"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Contact Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={onOpenContact}
            className="vibrant-btn-primary flex items-center gap-2 px-4 py-2 text-xs font-extrabold rounded-full cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Mail className="w-3.5 h-3.5 text-[#111116]" />
            <span>Contact</span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white hover:text-[#D2FD51] rounded-lg hover:bg-white/10 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden px-6 py-4 bg-[#111116] border-b-2 border-[#D2FD51] flex flex-col gap-2 text-sm font-bold text-white">
          {navItems.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`py-2.5 text-left text-white hover:text-[#D2FD51] transition-colors cursor-pointer ${
                idx < navItems.length - 1 ? 'border-b border-white/15' : ''
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
