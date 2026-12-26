export default function Footer() { return (<>
<footer className="bg-primary text-on-primary border-t border-primary-container">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs text-center sm:text-left">
          <span className="font-body text-title-md">VAIBA Digital Printing &amp; Sign</span>
          <span className="font-mono text-mono-sm text-on-primary-container tabular-nums">GSTIN: 33ABCFV3541N1ZZ</span>
        </div>
        <div className="flex items-center gap-gutter-lg">
          <a href="tel:+916369563364" className="font-body text-label-sm hover:underline">Call</a>
          <a href="https://wa.me/916369563364" target="_blank" rel="noopener noreferrer" className="font-body text-label-sm hover:underline">WhatsApp</a>
          <a href="mailto:vaibadigitalprintingsign@gmail.com" className="font-body text-label-sm hover:underline">Email</a>
          <a href="https://www.instagram.com/vaibadigitalprintingsign" target="_blank" rel="noopener noreferrer" className="font-body text-label-sm hover:underline">Instagram</a>
        </div>
        <span className="font-body text-label-sm text-on-primary-container">© 2026 Vaiba Digital Printing &amp; Sign</span>
      </div>
    </footer>
</>); }
