// One-time migration from the supplied page. The original remains untouched.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const html = fs.readFileSync('index.html', 'utf8');
const components = 'frontend/src/components';
const assets = 'frontend/public/images';
for (const dir of [components, assets, 'frontend/src/data', 'frontend/src/styles']) fs.mkdirSync(dir, {recursive:true});
const write = (file, value) => fs.writeFileSync(file, value);
const section = (start, end) => html.slice(html.indexOf(start), html.indexOf(end, html.indexOf(start)));
let embedded = 0;
function jsx(markup) {
  return markup.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, tag => {
    if (tag.startsWith('</')) return tag;
    tag = tag.replace(/\bclass=/g, 'className=').replace(/\binputmode=/g, 'inputMode=')
      .replace(/\bfor=/g, 'htmlFor=').replace(/\btabindex=/g, 'tabIndex=');
    tag = tag.replace(/src="(data:image\/([^;,]+);base64,([^"]+))"/g, (_, full, ext, data) => {
      const file = 'embedded-' + (++embedded) + '.' + (ext === 'jpeg' ? 'jpg' : ext);
      write(path.join(assets, file), Buffer.from(data, 'base64'));
      return 'src="/images/' + file + '"';
    });
    tag = tag.replace(/src="image_(\d+)\.png"/g, 'src="/images/image_$1.jpg"');
    tag = tag.replace(/\s+hidden(?=[\s>])/g, ' hidden={true}');
    if (/^<(img|input|br|hr|meta|link)\b/.test(tag) && !tag.endsWith('/>')) tag = tag.slice(0,-1) + ' />';
    return tag;
  });
}
const header = jsx(section('<header ', '</header>') + '</header>')
  .replace('aria-expanded="false"', 'aria-expanded={open} onClick={() => setOpen(!open)}')
  .replace('id="mobile-nav" hidden={true}', 'id="mobile-nav" hidden={!open} onClick={() => setOpen(false)}');
write(components + '/Header.jsx', "import { useState } from 'react';\nexport default function Header() {\n  const [open, setOpen] = useState(false);\n  return (<>\n" + header + "\n</>);\n}\n");
const hero = jsx(section('<section class="bg-surface-container-lowest', '<!-- 2. Complete'));
write(components + '/Hero.jsx', 'export default function Hero() { return (<>\n' + hero + '\n</>); }\n');
const about = jsx(section('<section id="about"', '<!-- 4. Request'));
write(components + '/About.jsx', 'export default function About() { return (<>\n' + about + '\n</>); }\n');
const contact = jsx(section('<section id="contact"', '</main>'));
write(components + '/Contact.jsx', 'export default function Contact() { return (<>\n' + contact + '\n</>); }\n');
const footer = jsx(section('<footer class="bg-primary', '</footer>') + '</footer>');
write(components + '/Footer.jsx', 'export default function Footer() { return (<>\n' + footer + '\n</>); }\n');
const productsSource = html.match(/const PRODUCTS = (\[[\s\S]*?\n      \]);/)[1];
const products = vm.runInNewContext('(' + productsSource + ')');
// Invitations and packaging have no corresponding local photo in the supplied set.
let photo = 3;
products.forEach((product, i) => {
  product.img = i === 1 ? '/images/invitations.svg' : i === 4 ? '/images/packaging.svg' : '/images/image_' + photo++ + '.jpg';
});
write('frontend/src/data/products.js', 'export const products = ' + JSON.stringify(products, null, 2) + ';\n');
const configSource = html.match(/globalThis\.tailwind\.config = ([\s\S]*?);\s*if \(typeof module/)[1];
const config = vm.runInNewContext('(' + configSource + ')');
write('frontend/tailwind.config.cjs', 'module.exports = ' + JSON.stringify({content:['./index.html','./src/**/*.{js,jsx}'], ...config},null,2) + ';\n');
const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];
write('frontend/src/styles/site.css', '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' + css);
console.log('Imported ' + products.length + ' services and ' + embedded + ' embedded images.');
