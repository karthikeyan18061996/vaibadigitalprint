export default function Contact() { return (<>
<section id="contact" data-reveal className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg pb-gutter-xl md:pb-section">
        <div className="mb-gutter-xl">
          <h2 data-design-text-token="headline-lg" className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mb-gutter-xs">Visit or Contact Us</h2>
          <p data-design-text-token="body-md" className="font-body text-body-md text-muted">Walk into our Ekkattuthangal workshop or reach us directly by phone, WhatsApp, or email.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="motion-card h-full bg-surface-container-lowest border border-outline-variant hover:border-outline rounded p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm text-primary">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">location_on</span>
                <h3 data-design-text-token="title-md" className="font-body text-title-md text-on-surface">Shop Address</h3>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-muted">
                No. 25/20, Jawaharlal Nehru Main Road<br />
                Ekkattuthangal, Chennai – 600032<br />
                Tamil Nadu, India
              </p>
            </div>
            <a href="https://www.google.com/maps/place/VAIBA+Digital+Printing+%26+Sign/@13.0186421,80.2057414,17z" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline">
              <span>Open in Google Maps</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">open_in_new</span>
            </a>
          </article>

          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="motion-card h-full bg-surface-container-lowest border border-outline-variant hover:border-outline rounded p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm text-primary">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">call</span>
                <h3 data-design-text-token="title-md" className="font-body text-title-md text-on-surface">Phone &amp; Social</h3>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-muted">Call or message us for artwork checks, urgent print runs, and signage site visits.</p>
              <a href="tel:+916369563364" className="font-mono text-title-md text-on-surface tabular-nums hover:text-primary">+91 63695 63364</a>
            </div>
            <div className="flex items-center gap-gutter-md">
              <a href="https://wa.me/916369563364" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-whatsapp hover:underline">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">chat</span>
                <span>WhatsApp</span>
              </a>
              <a href="https://www.instagram.com/vaibadigitalprintingsign" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-xs font-body text-label-lg text-primary hover:underline">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">photo_camera</span>
                <span>Instagram</span>
              </a>
            </div>
          </article>

          <article data-component-id="card-elevated" data-component-type="card" data-component-variant="elevated" className="motion-card h-full bg-surface-container-lowest border border-outline-variant hover:border-outline rounded p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm text-primary">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">mail</span>
                <h3 data-design-text-token="title-md" className="font-body text-title-md text-on-surface">Email &amp; Artwork</h3>
              </div>
              <p data-design-text-token="body-md" className="font-body text-body-md text-muted">Send print-ready PDF, CDR, or AI files directly to our design desk.</p>
            </div>
            <a href="mailto:vaibadigitalprintingsign@gmail.com" className="font-body text-label-lg text-primary hover:underline break-all">vaibadigitalprintingsign@gmail.com</a>
          </article>
        </div>
      </section>

    
</>); }
