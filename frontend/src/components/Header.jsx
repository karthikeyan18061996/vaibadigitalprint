import { useState } from 'react';
export default function Header() {
  const [open, setOpen] = useState(false);
  return (<>
<header className="sticky top-0 z-30 bg-primary text-on-primary border-b border-primary-container">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        <a href="#top" className="flex items-center gap-gutter-sm shrink-0 group">
          <img src="/images/embedded-1.png" alt="VAIBA VB 3D Seal Logo" className="w-10 h-10 md:w-11 md:h-11 rounded-full object-cover border-2 border-on-primary transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span data-design-text-token="title-md" className="font-body text-title-md text-on-primary leading-tight">VAIBA</span>
            <span data-design-text-token="label-sm" className="font-body text-label-sm text-on-primary-container leading-tight">Digital Printing &amp; Sign</span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-lg">
          <a href="#top" className="font-body text-label-lg text-on-primary border-b-2 border-on-primary py-gutter-xs">Home</a>
          <a href="#services" className="font-body text-label-lg text-on-primary-container hover:text-on-primary py-gutter-xs transition-colors duration-state-change">Services</a>
          <a href="#about" className="font-body text-label-lg text-on-primary-container hover:text-on-primary py-gutter-xs transition-colors duration-state-change">About Us</a>
          <a href="#contact" className="font-body text-label-lg text-on-primary-container hover:text-on-primary py-gutter-xs transition-colors duration-state-change">Contact</a>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          
          <a href="#quote" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm bg-surface-container-lowest text-on-surface border border-outline-variant rounded-sm font-body text-label-lg transition-colors duration-state-change ease-state-change hover:bg-surface-container-low hover:border-outline">
            <span data-design-text-token="label-lg">Request Quote</span>
          </a>
          
          <a href="https://wa.me/916369563364" target="_blank" rel="noopener noreferrer" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" className="inline-flex items-center justify-center gap-gutter-xs md:gap-gutter-sm px-gutter-sm md:px-gutter-md py-gutter-xs md:py-gutter-sm bg-whatsapp text-on-whatsapp rounded-sm font-body text-label-sm md:text-label-lg transition-transform duration-state-change ease-state-change hover:opacity-95">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
            <span>WhatsApp</span>
          </a>
          <button id="mobile-menu-btn" type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)} className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-on-primary text-on-primary">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">menu</span>
          </button>
        </div>
      </div>

      
      <nav id="mobile-nav" hidden={!open} onClick={() => setOpen(false)} aria-label="Mobile navigation" className="md:hidden px-gutter-md py-gutter-md bg-surface-container-low border-t border-outline-variant flex flex-col gap-gutter-sm">
        <a href="#top" className="mobile-nav-link font-body text-label-lg text-on-surface py-gutter-xs">Home</a>
        <a href="#services" className="mobile-nav-link font-body text-label-lg text-on-surface py-gutter-xs">Services</a>
        <a href="#about" className="mobile-nav-link font-body text-label-lg text-on-surface py-gutter-xs">About Us</a>
        <a href="#quote" className="mobile-nav-link font-body text-label-lg text-on-surface py-gutter-xs">Request Quote</a>
        <a href="#contact" className="mobile-nav-link font-body text-label-lg text-on-surface py-gutter-xs">Contact</a>
      </nav>
    </header>
</>);
}
