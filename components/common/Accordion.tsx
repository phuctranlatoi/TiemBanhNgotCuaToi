'use client';

import { useState } from 'react';

interface AccordionItemProps {
  title: string;
  icon?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function AccordionItem({ title, icon, children, defaultOpen = false }: AccordionItemProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-chocolate-brown/10 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-6 px-6 text-left hover:bg-warm-beige/30 transition-colors group click-scale"
      >
        <div className="flex items-center gap-3">
          {icon && <span className="text-2xl">{icon}</span>}
          <span className="font-heading text-xl text-chocolate-brown group-hover:text-golden-accent transition-colors">
            {title}
          </span>
        </div>
        <svg
          className={`w-6 h-6 text-golden-accent transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      <div
        className={`accordion-content ${isOpen ? 'open' : ''}`}
        style={{
          maxHeight: isOpen ? '2000px' : '0',
          padding: isOpen ? '0 24px 24px 24px' : '0 24px',
        }}
      >
        <div className="text-medium-gray leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

interface AccordionProps {
  children: React.ReactNode;
  className?: string;
}

export function Accordion({ children, className = '' }: AccordionProps) {
  return (
    <div className={`bg-white rounded-3xl shadow-lg overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
