export default function Hero() { return (<>
<section className="bg-surface-container-lowest border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg hero-enter">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm px-gutter-sm py-gutter-xs bg-surface-variant text-on-surface-variant rounded-sm tabular-nums">NOW SERVING CHENNAI</span>
              <span data-design-text-token="mono-sm" className="font-mono text-mono-sm px-gutter-sm py-gutter-xs bg-surface-container-low text-on-surface border border-outline-variant rounded-sm tabular-nums">A4–A0 • 350 GSM</span>
            </div>

            
            <h1 data-component-id="typography-display" data-component-type="typography" data-component-variant="display" data-design-text-token="display-lg" className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">Professional Printing &amp; Signage for Chennai Businesses</h1>

            
            <p data-component-id="typography-body" data-component-type="typography" data-component-variant="body" data-design-text-token="body-lg" className="font-body text-body-md md:text-body-lg text-muted max-w-prose text-pretty">From crisp 350 GSM business cards and corporate brochures to large-format vinyl wraps and illuminated LED signage—crafted on Jawaharlal Nehru Main Road with fast local turnaround.</p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              
              <a href="#quote" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-primary text-on-primary rounded-sm font-body text-label-lg transition-transform duration-state-change ease-state-change hover:bg-primary-container hover:-translate-y-0.5">
                <span data-design-text-token="label-lg">Request Print Quote</span>
              </a>

              
              <a href="https://wa.me/916369563364" target="_blank" rel="noopener noreferrer" data-component-id="button-with-icon" data-component-type="button" data-component-variant="with-icon" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-whatsapp text-on-whatsapp rounded-sm font-body text-label-lg transition-transform duration-state-change ease-state-change hover:opacity-95 hover:-translate-y-0.5">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
                <span data-design-text-token="label-lg">Order on WhatsApp</span>
              </a>

              <a href="#services" className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline px-gutter-sm py-gutter-sm">
                <span data-design-text-token="label-lg">Browse All 49 Services</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_downward</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 hero-enter-delay">
            <div className="relative bg-surface-container-low border border-outline-variant rounded p-gutter-sm">
              <img src="/images/image_1.jpg" alt="350 GSM matte business cards, CMYK swatches, and folded corporate brochures at Vaiba Digital Printing" className="w-full h-56 md:h-80 object-cover rounded-sm" />
              <div className="absolute -top-4 -right-3 md:-top-5 md:-right-4 w-20 h-20 md:w-24 md:h-24 rounded-full bg-surface-container-lowest border border-outline-variant shadow-md p-1 logo-3d-float">
                <img src="/images/image_2.jpg" alt="VAIBA Digital Printing &amp; Sign 3D VB Emblem" className="w-full h-full rounded-full object-cover" />
              </div>
              <div className="pt-gutter-sm px-gutter-xs flex items-center justify-between gap-gutter-sm">
                <span data-design-text-token="label-sm" className="font-body text-label-sm text-on-surface">Ekkattuthangal Press &amp; Signage Studio</span>
                <span data-design-text-token="mono-sm" className="font-mono text-mono-sm text-muted tabular-nums">49 SERVICES</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      
</>); }
