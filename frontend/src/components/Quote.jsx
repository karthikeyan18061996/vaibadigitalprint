import { useEffect, useState } from 'react';
import { products } from '../data/products';
import { categories, finishes, sizes, whatsappUrl } from '../data/quoteOptions';

const fieldClass = 'w-full px-gutter-md py-gutter-sm bg-surface-container-lowest border border-outline-variant rounded text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary';
const labelClass = 'flex flex-col gap-gutter-xs';
const labelText = 'font-body text-label-lg text-on-surface';
const buttonClass = 'inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm bg-primary text-on-primary rounded-sm font-body text-label-lg hover:bg-primary-container';
const greenClass = 'inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm bg-whatsapp text-on-whatsapp rounded-sm font-body text-label-lg hover:opacity-95';
const initial = { category: categories[0], product: products[0].name, finish: finishes[0], size: sizes[0], quantity: '500', name: '', phone: '', notes: '' };
function SelectField({ label, value, options, onChange }) {
  return <label className={labelClass}><span className={labelText}>{label}</span>
    <select className={fieldClass} value={value} onChange={e => onChange(e.target.value)}>
      {options.map(option => <option key={option} value={option}>{option}</option>)}
    </select>
  </label>;
}
export default function Quote({ selection }) {
  const [form, setForm] = useState(initial);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (selection) {
      setForm(previous => ({ ...previous, category: selection.cat, product: selection.name }));
      setResult(null);
    }
  }, [selection]);
  function change(key, value) {
    setForm(previous => key === 'category'
      ? { ...previous, category: value, product: products.find(p => p.cat === value)?.name || '' }
      : { ...previous, [key]: value });
    setResult(null);
  }
  const summary = [['Category', form.category], ['Product', form.product], ['Finish', form.finish], ['Size', form.size], ['Quantity', form.quantity || '1']];
  const specs = summary.map(([key, value]) => `${key}: ${value}`).join('\n');
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    const message = ['New Quote Request - VAIBA Digital Printing & Sign', `Customer: ${form.name}`, `Phone: ${form.phone}`, specs, `Notes: ${form.notes || 'None'}`].join('\n');
    let saved = false;
    try {
      const response = await fetch('/api/quote', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      saved = response.ok;
    } catch { /* The direct contact options remain available if the server is offline. */ }
    setResult({ saved, message, product: form.product, name: form.name });
    setBusy(false);
  }
  return (
    <section id="quote" className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-xl">
      <div className="flex flex-col gap-gutter-xs max-w-2xl">
        <span className="font-mono text-mono-sm text-primary">CUSTOM PRINT &amp; SIGNAGE ESTIMATE</span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Request a Custom Print Quote</h2>
        <p className="font-body text-body-md text-muted">Configure your print specs below to send a quote request to our Ekkattuthangal desk.</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <form onSubmit={submit} className="lg:col-span-8 bg-surface-container-lowest border border-outline-variant rounded p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            <SelectField label="Service Category" value={form.category} options={categories} onChange={v => change('category', v)} />
            <SelectField label="Product / Service" value={form.product} options={products.filter(p => p.cat === form.category).map(p => p.name)} onChange={v => change('product', v)} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            <SelectField label="Paper / Material Finish" value={form.finish} options={finishes} onChange={v => change('finish', v)} />
            <SelectField label="Size / Dimensions" value={form.size} options={sizes} onChange={v => change('size', v)} />
            <label className={labelClass}><span className={labelText}>Quantity</span><input className={fieldClass} type="number" min="1" max="1000000" required value={form.quantity} onChange={e => change('quantity', e.target.value)} /></label>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md pt-gutter-md border-t border-outline-variant">
            <label className={labelClass}><span className={labelText}>Your Name / Company</span><input className={fieldClass} required maxLength="120" placeholder="e.g., Karthik — Madras Retail" value={form.name} onChange={e => change('name', e.target.value)} /></label>
            <label className={labelClass}><span className={labelText}>Phone / WhatsApp Number</span><input className={fieldClass} required type="tel" maxLength="30" placeholder="+91 98400 00000" value={form.phone} onChange={e => change('phone', e.target.value)} /></label>
          </div>
          <label className={labelClass}><span className={labelText}>Artwork Status &amp; Delivery Notes</span><textarea className={fieldClass} rows="3" maxLength="2000" placeholder="Mention print-ready artwork, design help, or delivery requirements." value={form.notes} onChange={e => change('notes', e.target.value)} /></label>
          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-sm">
            <span className="font-body text-label-sm text-muted">Same-day pickup available at Ekkattuthangal workshop.</span>
            <button type="submit" className={buttonClass} disabled={busy}>{busy ? 'Saving…' : 'Submit Quote Request'}</button>
          </div>
          {result && <div role="status" className="p-gutter-md bg-surface-container-low border border-whatsapp rounded flex flex-col gap-gutter-sm">
            <p>{result.saved ? 'Quote saved. You can also notify our team directly.' : 'Quote prepared. The server could not save it. Please send it using WhatsApp or email.'}</p>
            <div className="flex flex-wrap gap-gutter-sm">
              <a className={greenClass} href={whatsappUrl(result.message)} target="_blank" rel="noopener noreferrer">Notify on WhatsApp</a>
              <a className={buttonClass} href={`mailto:vaibadigitalprintingsign@gmail.com?subject=${encodeURIComponent('New Quote Request: ' + result.product + ' - ' + result.name)}&body=${encodeURIComponent(result.message)}`}>Notify via Email</a>
            </div>
          </div>}
        </form>
        <aside className="lg:col-span-4 flex flex-col gap-gutter-lg">
          <div className="motion-card bg-surface-container-lowest border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-body text-title-lg text-on-surface">Print Spec Summary</h3>
            <dl className="flex flex-col gap-gutter-sm border-y border-outline-variant py-gutter-md">
              {summary.map(([key, value]) => <div key={key} className="flex items-center justify-between gap-gutter-sm">
                <dt className="font-body text-body-md text-muted">{key}</dt>
                <dd className={`text-right ${key === 'Finish' ? 'text-primary text-label-sm' : key === 'Size' || key === 'Quantity' ? 'font-mono text-mono-sm' : 'font-body text-label-lg'}`}>{value}</dd>
              </div>)}
            </dl>
            <a className={greenClass} href={whatsappUrl('Hi Vaiba Digital Printing, I need a quote for:\n' + specs)} target="_blank" rel="noopener noreferrer">Send Specs on WhatsApp</a>
          </div>
          <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-xs">
            <h3 className="font-body text-title-md">Need Artwork Design?</h3>
            <p className="font-body text-body-md text-muted">We handle graphic design in-house. Email files to <a className="text-primary hover:underline break-all" href="mailto:vaibadigitalprintingsign@gmail.com">vaibadigitalprintingsign@gmail.com</a>.</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
