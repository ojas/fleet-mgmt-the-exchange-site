// Publish approved public Markdown records into the checked-in static Gazette, circular and catalog.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
function parseApproved(markdown){
  const m=markdown.match(/^---\n([\s\S]*?)\n---\n/);if(!m)throw Error("Missing JSON-compatible front matter");
  const r=JSON.parse(m[1]);
  for(const [heading,key] of [["Gazette","desc"],["Full listing","details"],["Catalog","catalogCopy"],["Circular","circularCopy"]]){
    const re=new RegExp("^## "+heading+"\\n\\n([\\s\\S]*?)(?=\\n## |$)","m");const section=markdown.match(re);if(!section||!section[1].trim())throw Error("Missing "+heading+" for "+r.id);r[key]=section[1].trim();
  }return r;
}
function publish(input,markdowns){
  const rs=Object.fromEntries(markdowns.map(md=>{const r=parseApproved(md);return[r.id,r]}));
  const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
  const ordered=["sv","s2000","stagea","tacoma","eames","sofa","table","kallax","bed","cart","smallcart","sv-sale","homestead"];
  if(ordered.some(id=>!rs[id])||Object.keys(rs).length!==ordered.length)throw Error("Update publication selection before adding/removing records");
  const items=Object.fromEntries(ordered.map(id=>[id,rs[id]]));
  const fs=["eames","sofa","table","kallax","bed","cart","smallcart"];
  const total=fs.reduce((n,id)=>n+Number(items[id].price.replace(/[$,]/g,"")),0);
  const formatted="$"+total.toLocaleString("en-US");
  let js=input["listings.js"].replace(/^const records\s*=\s*\{[\s\S]*?\n\};/m,"const records = "+JSON.stringify(items,null,2)+";");
  let main=input["index.html"];
  // New property sale notices are generated as text-first classifieds.
  const properties=["sv-sale","homestead"].map(id=>{const r=items[id];return `<article class="property-sale-item ad" data-cat="sell" data-id="${id}"><span class="kicker">${esc(r.label)}</span><h3>${esc(r.title)}</h3><p>${esc(r.desc)}</p><div class="item-bottom"><strong>${esc(r.price)}</strong><button class="detail" data-open="${id}">Full listing</button></div></article>`}).join("\n");
  const block=`<section id="property-sale"><h2 class="section-heading">Property / For sale</h2><p class="section-intro">Two owner-supplied property notices. Asking prices and current availability subject to confirmation.</p><div class="property-sale-grid">${properties}</div></section>`;
  if(main.includes('<section id="property-sale">'))main=main.replace(/<section id="property-sale">[\s\S]*?<\/section>/,block);else main=main.replace('<section id="inventory">',block+'\n      <section id="inventory">');
  for(const id of [...fs,"tacoma","s2000","stagea"]){
    const r=items[id];const re=new RegExp('<article\\b[^>]*data-id="'+id+'"[^>]*>[\\s\\S]*?<\\/article>');
    if(!re.test(main))throw Error("Missing Gazette card "+id);
    main=main.replace(re,card=>{
      let c=card.replace(/<h3>[\s\S]*?<\/h3>/,`<h3>${esc(r.title)}</h3>`).replace(/<p>[\s\S]*?<\/p>/,`<p>${esc(r.desc)}</p>`).replace(/<strong>[\s\S]*?<\/strong>/,`<strong>${esc(r.price)}</strong>`);
      if(id==="tacoma"){c=c.replace(/<span class="kicker">[\s\S]*?<\/span>/,'<span class="kicker">FOR SALE · 2005 PRERUNNER</span>');if(!c.includes('<strong>'))c=c.replace('<button class="detail" data-open="tacoma">','<strong>'+esc(r.price)+'</strong> · <button class="detail" data-open="tacoma">');}
      return c;
    });
  }
  main=main.replace(/(<div class="inventory-total"><b>)[^<]+/,"$1"+formatted).replace(/(<span id="count">)\d+ classifieds/,"$1"+ordered.length+" classifieds");
  let plate=input["excess-inventory.html"];const plateOrder=[...fs,"tacoma","sv","s2000","stagea"];let i=0;
  plate=plate.replace(/<article class="plate-item"[^>]*>[\s\S]*?<\/article>/g,card=>{
    const id=plateOrder[i++];if(!id)throw Error("Unexpected circular card");const r=items[id];let c=card.replace(/<span class="item-category">[\s\S]*?<\/span>/,`<span class="item-category">${esc(r.label)}</span>`).replace(/<h2>[\s\S]*?<\/h2>/,`<h2>${esc(id==="sv"?"Housemate opening":r.title)}</h2>`).replace(/<p>[\s\S]*?<\/p>/,`<p>${esc(r.circularCopy)}</p>`).replace(/<strong>[\s\S]*?<\/strong>/,`<strong>${esc(r.price)}${id==="sv"?"<small>/mo</small>":""}</strong>`);return c;
  });if(i!==plateOrder.length)throw Error("Circular selection mismatch");
  const manifest=JSON.parse(input["catalog-press/catalogs/roomful.json"]);
  let room=input["catalog-press/roomful.html"];
  for(const m of manifest.items){const r=items[m.id];const re=new RegExp('<article id="item-'+m.number+'" class="merch">[\\s\\S]*?<\\/article>');if(!re.test(room))throw Error("Missing catalog item "+m.id);room=room.replace(re,c=>c.replace(/(<h2><span class="number">\d+<\/span>) [\s\S]*?<\/h2>/,`$1 ${esc(r.title)}</h2>`).replace(/<p>[\s\S]*?<\/p>/,`<p>${esc(r.catalogCopy)}</p>`).replace(/<strong>[\s\S]*?<\/strong>/,`<strong>${esc(r.price)}</strong>`));}
  return {"listings.js":js,"index.html":main,"excess-inventory.html":plate,"catalog-press/roomful.html":room};
}
const paths=['listings.js','index.html','excess-inventory.html','catalog-press/roomful.html','catalog-press/catalogs/roomful.json'];
const source=Object.fromEntries(paths.map(p=>[p,read(p)]));
const markdowns=readdirSync(new URL('approved-copy/',import.meta.url)).filter(p=>p.endsWith('.md')&&p!=='README.md').map(p=>read('approved-copy/'+p));
for(const [path,content] of Object.entries(publish(source,markdowns)))writeFileSync(new URL(path,import.meta.url),content);
console.log('Published approved copy. Review the diff and commit.');
