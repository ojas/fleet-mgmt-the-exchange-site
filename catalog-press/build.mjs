// Optional local publishing step. Vercel serves the checked-in HTML without building.
import { readFileSync, writeFileSync } from 'node:fs';
const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
function render(template,manifest,listingSource){
  const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  const m=listingSource.match(/^const records\s*=\s*(\{[\s\S]*?\n\});/m);
  if(!m)throw Error("Cannot find approved listing records");
  const records=JSON.parse(m[1]);
  const nums=new Set(),ids=new Set();
  const items=manifest.items.map(item=>{
    const r=records[item.id];if(!r||r.cat!=="sell"||!r.price.match(/^\$[\d,]+$/)||nums.has(item.number)||ids.has(item.id))throw Error("Invalid or duplicate catalog item: "+item.id);
    nums.add(item.number);ids.add(item.id);
    const visual=item.photo==="sofa"?'<img src="../assets/sv-3.jpg" alt="Actual vintage sofa" loading="lazy">':item.photo==="table"?'<svg viewBox="762 468 345 419" role="img" aria-label="Actual industrial coffee table, crop of property photograph"><image href="../assets/sv-collage.jpg" width="1500" height="1355"/></svg>':`<img src="../${esc(r.illustration)}" alt="Illustration of ${esc(r.title)}, not an actual-item photograph" loading="lazy">`;
    return `<article id="item-${item.number}" class="merch"><h2><span class="number">${item.number}</span> ${esc(r.title)}</h2><div class="merch-body"><div class="thumb">${visual}<small>${item.photo?"Actual photo":"Illustration"}</small></div><p>${esc(r.catalogCopy||item.copy||r.desc)}</p></div><div class="price-line"><a href="mailto:desk@ojas.net?subject=${encodeURIComponent("Fleet Mgmt — "+r.title)}">Inquire</a><strong>${esc(r.price)}</strong></div></article>`;
  });
  if(!manifest.items.some(i=>i.id==="sofa"&&i.number===1)||!manifest.items.some(i=>i.id==="table"&&i.number===2))throw Error("Scene callout mapping must remain sofa 1 and table 2");
  const values={TITLE:esc(manifest.title),SUBTITLE:esc(manifest.subtitle),EDITION:esc(manifest.edition),ITEMS:items.join("\n")};
  return template.replace(/\{\{(TITLE|SUBTITLE|EDITION|ITEMS)\}\}/g,(_,k)=>values[k]);
}
const output = render(read('./templates/wishbook.html'), JSON.parse(read('./catalogs/roomful.json')), read('../listings.js'));
writeFileSync(new URL('./roomful.html', import.meta.url), output);
console.log('Rendered roomful.html from approved public listing records.');
