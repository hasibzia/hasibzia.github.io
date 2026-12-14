import React, { useState, useEffect } from 'react';
import { X, Copy, Check, ExternalLink, Linkedin, Github, Send } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderMessage.trim()) return;

    const subject = encodeURIComponent(senderSubject || `Inquiry from ${senderName || 'Visitor'}`);
    const body = encodeURIComponent(`From: ${senderName} (${senderEmail})\n\nMessage:\n${senderMessage}`);
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

    setMessageSent(true);
    setTimeout(() => {
      setMessageSent(false);
      onClose();
    }, 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111116]/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-lg rounded-2xl bg-[#FAF7F2] text-[#111116] border-2 border-[#111116] shadow-[10px_10px_0px_#D2FD51] p-6 sm:p-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute top-5 right-5 p-2 rounded-full text-[#111116] hover:bg-[#D2FD51] border-2 border-transparent hover:border-[#111116] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-xs font-mono font-bold text-[#1E4EE0] uppercase tracking-widest mb-1">
          Direct Inquiries
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111116] mb-3">
          Get in Touch
        </h2>
        
        {PERSONAL_INFO.bio ? (
          <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal mb-5">
            {PERSONAL_INFO.bio}
          </p>
        ) : null}

        {/* Primary Email Card with 1-Click Copy */}
        <div className="p-4 rounded-xl bg-white border-2 border-[#111116] shadow-[4px_4px_0px_#111116] mb-6">
          <div className="text-xs font-bold text-neutral-600 mb-1">Direct Email Address</div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-sm sm:text-base text-[#111116] select-all font-bold truncate">
              {PERSONAL_INFO.email}
            </span>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopyEmail}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold text-[#111116] bg-[#D2FD51] hover:bg-[#dcfe72] border-2 border-[#111116] rounded-lg transition-colors cursor-pointer"
                title="Copy email to clipboard"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-1.5 text-white bg-[#1E4EE0] hover:bg-[#3577F6] border-2 border-[#111116] rounded-lg transition-colors"
                title="Open mail application"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Social Accounts Strip */}
        <div className="mb-6">
          <div className="text-xs font-bold text-[#111116] mb-2">Connect & Follow</div>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={PERSONAL_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white hover:bg-[#D2FD51] border-2 border-[#111116] text-xs font-bold text-[#111116] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-white hover:bg-[#D2FD51] border-2 border-[#111116] text-xs font-bold text-[#111116] transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Quick Direct Note Form */}
        <form onSubmit={handleSendMessage} className="space-y-3">
          <div className="text-xs font-bold text-[#111116]">Send a Quick Note</div>
          
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              placeholder="Your Name"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white border-2 border-[#111116] text-xs text-[#111116] placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#1E4EE0]"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={senderEmail}
              onChange={(e) => setSenderEmail(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-white border-2 border-[#111116] text-xs text-[#111116] placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#1E4EE0]"
            />
          </div>

          <input
            type="text"
            placeholder="Subject / Topic"
            value={senderSubject}
            onChange={(e) => setSenderSubject(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white border-2 border-[#111116] text-xs text-[#111116] placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#1E4EE0]"
          />

          <textarea
            placeholder="Your message, project proposal, or inquiry..."
            rows={3}
            required
            value={senderMessage}
            onChange={(e) => setSenderMessage(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white border-2 border-[#111116] text-xs text-[#111116] placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#1E4EE0] resize-none"
          />

          <button
            type="submit"
            className="vibrant-btn-primary w-full py-3 px-4 rounded-full font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            {messageSent ? (
              <>
                <Check className="w-4 h-4" />
                <span>Launching Mail Client...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Dispatch Message</span>
              </>
            )}
          </button>
        </form>

      </div>
    </div>
  );
};
