import { useState } from 'react';
import { products } from '../data/products';
import { categories, whatsappUrl } from '../data/quoteOptions';
const filters = ['all', ...categories];
function ProductCard({ item, onQuote, index }) {
  const message = `Hi Vaiba Digital Printing, I would like a quote for ${item.name} (${item.cat}).`;
  return (
    <article className="group product-card h-full bg-surface-container-lowest border border-outline-variant hover:border-outline rounded p-gutter-md flex flex-col justify-between gap-gutter-md" style={{ '--card-delay': `${150 + index % 4 * 50}ms` }}>
      <div className="flex flex-col gap-gutter-xs">
        <div className="overflow-hidden rounded-sm border border-outline-variant mb-gutter-xs">
          <img src={item.img} alt={item.name} loading="lazy" className="w-full h-32 object-cover transition-transform duration-300 ease-out group-hover:scale-105" />
        </div>
        <div className="flex items-center justify-between gap-gutter-xs">
          <span className="font-mono text-mono-sm text-primary bg-surface-container-low px-gutter-sm py-gutter-xs rounded-sm">{item.spec}</span>
          <span className="font-body text-label-sm text-muted">{item.cat.replace(' Printing', '').replace(' Works', '')}</span>
        </div>
        <h3 className="font-body text-title-md text-on-surface">{item.name}</h3>
        <p className="font-body text-body-md text-muted text-balance">{item.desc}</p>
      </div>
      <footer className="pt-gutter-sm border-t border-outline-variant flex items-center justify-between gap-gutter-sm">
        <button type="button" onClick={() => onQuote(item)} className="font-body text-label-lg text-primary hover:underline">Get Quote</button>
        <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-gutter-xs font-body text-label-sm text-whatsapp hover:underline">
          <span className="material-symbols-outlined text-[16px]" aria-hidden="true">chat</span> WhatsApp
        </a>
      </footer>
    </article>
  );
}
export default function Catalog({ onQuote }) {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const filtered = products.filter(item => (filter === 'all' || item.cat === filter) &&
    [item.name, item.desc, item.spec, item.cat].some(value => value.toLowerCase().includes(query.trim().toLowerCase())));
  return (
    <section id="services" className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section flex flex-col gap-gutter-lg">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">Our Print &amp; Signage Services</h2>
          <p className="font-body text-body-md text-muted">Explore all 49 Vaiba services across Digital Printing, Vinyl Media, and Signage Works.</p>
        </div>
        <span aria-live="polite" className="font-mono text-mono-sm text-primary bg-surface-container-lowest border border-outline-variant px-gutter-md py-gutter-xs rounded-sm tabular-nums w-fit">Showing {filtered.length} of {products.length} items</span>
      </div>
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
        <div role="group" aria-label="Filter services by category" className="inline-flex flex-wrap items-center gap-gutter-xs p-gutter-xs bg-surface-container-lowest border border-outline-variant rounded w-fit">
          {filters.map(value => (
            <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}
              className={`px-gutter-md py-gutter-sm rounded-sm font-body text-label-sm md:text-label-lg transition-colors ${filter === value ? 'bg-primary text-on-primary' : 'text-on-surface hover:bg-surface-container-low'}`}>
              {value === 'all' ? 'All' : value} ({value === 'all' ? products.length : products.filter(p => p.cat === value).length})
            </button>
          ))}
        </div>
        <label className="w-full lg:w-80">
          <span className="sr-only">Search products &amp; signage</span>
          <div className="relative flex items-center">
            <span aria-hidden="true" className="material-symbols-outlined absolute left-3 text-muted text-[20px] pointer-events-none">search</span>
            <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search 350 GSM, vinyl, LED..." className="w-full pl-10 pr-gutter-md py-gutter-sm bg-surface-container-lowest border border-outline-variant rounded text-body-md text-on-surface placeholder:text-muted focus:border-primary focus:ring-1 focus:ring-primary" />
          </div>
        </label>
      </div>
      {filtered.length ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {filtered.map((item, index) => <ProductCard key={item.name} item={item} index={index} onQuote={onQuote} />)}
        </div>
      ) : (
        <div className="bg-surface-container-lowest border border-outline-variant rounded p-gutter-xl text-center">
          <h3 className="font-headline text-headline-md">No matching products found</h3>
          <button className="text-primary underline mt-3" onClick={() => { setFilter('all'); setQuery(''); }}>Clear filters</button>
        </div>
      )}
    </section>
  );
}
