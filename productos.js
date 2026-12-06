// Repara solo secuencias de letras latinas dañadas; conserva el resto del nombre.
function textoSoftecard(value) {
 const letras = 'áéíóúüñÁÉÍÓÚÜÑàèìòùâêîôûãõçÀÈÌÒÙÂÊÎÔÛÃÕÇ';
 const legacy = new TextDecoder('windows-1252');
 const encoder = new TextEncoder();
 let s = String(value ?? '');
 // Considera también dos pasadas de codificación incorrecta, de mayor a menor longitud.
 const pairs=[];
 const variants=t=>{const bytes=encoder.encode(t);return [...new Set([legacy.decode(bytes),String.fromCharCode(...bytes)])]};
 for(const c of letras)for(const one of variants(c)){
  for(const two of variants(one))pairs.push([two,c]);
  pairs.push([one,c]);
 }
 for(const [bad,good] of pairs.sort((a,b)=>b[0].length-a[0].length))s=s.split(bad).join(good);
 return s;
}
// Catálogo remoto, sin mezclar resultados con inventario ni compras.
window.productCatalog = function(shell) {
 const ui=window.RecetarioUI, en=ui.locale().startsWith('en'), L=(es,eng)=>en?eng:es;
 shell(`<section class="extras" id="remote-products"><button class="back" data-go="profile">${L('Volver al perfil','Back to profile')}</button><h1>${L('Catálogo de productos','Product catalog')}</h1><small>v19</small><form><label class="field">${L('Buscar por nombre, marca o tipo','Search by name, brand or type')}<input type="search" maxlength="150" placeholder="Samsung" autocomplete="off"></label><button class="secondary">${L('Buscar','Search')}</button></form><p role="status" aria-live="polite"></p><div class="remote-grid" translate="no"></div><div class="remote-pages"><button type="button" class="secondary" data-prev>${L('Anterior','Previous')}</button><button type="button" class="secondary" data-next>${L('Siguiente','Next')}</button></div></section>`);
 const root=document.querySelector('#remote-products'),input=root.querySelector('input'),status=root.querySelector('[role=status]'),grid=root.querySelector('.remote-grid'),prev=root.querySelector('[data-prev]'),next=root.querySelector('[data-next]');
 let seq=0,timer,ctr,rows=[],page=0;const limit=12;
 const make=(tag,value)=>{const e=document.createElement(tag);e.textContent=textoSoftecard(value);return e};
 function draw(){grid.replaceChildren();const start=page*limit;prev.disabled=page===0;next.disabled=start+limit>=rows.length;
 status.textContent=rows.length?L('Mostrando','Showing')+' '+(start+1)+'–'+Math.min(start+limit,rows.length)+L(' de ',' of ')+rows.length:L('No se encontraron productos.','No products found.');
 for(const p of rows.slice(start,start+limit)){const card=document.createElement('article');card.className='panel';const pic=make('div',p.tipo||p.categoria||L('Producto','Product'));pic.className='product-pic';const src=p.imagen||p.imagen_url||p.url_imagen||p.image||p.foto;if(typeof src==='string'&&src.trim()){try{const url=new URL(src,'https://softecard.net/');if(url.protocol==='https:'){const img=new Image();img.loading='lazy';img.alt='';img.referrerPolicy='no-referrer';img.onload=()=>pic.replaceChildren(img);img.src=url.href}}catch{}}
 card.append(pic,make('small',p.marca||p.brand||''),make('h2',p.nombre||p.producto||p.descripcion||p.name||L('Producto','Product')));
 const price=p.precio??p.price;const n=typeof price==='string'?Number(price.replace(/(?:RD\$|DOP|,|\s)/g,'')):price;card.append(make('p',price!==''&&Number.isFinite(n)?'RD$'+n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):L('Precio no indicado','Price unavailable')));
 const stock=p.disponible??p.disponibilidad??p.estado??p.stock??p.existencia;const v=textoSoftecard(stock).toLowerCase();const knownYes=['true','si','sí','disponible','available','en stock'].includes(v)||Number(v)>0;const knownNo=['false','0','no','agotado','no disponible','sin stock'].includes(v);
 card.append(make('span',knownYes?L('Disponible','Available'):knownNo?L('Agotado','Out of stock'):String(stock??L('Disponibilidad no indicada','Availability unknown'))));grid.append(card)}}
 function reset(){clearTimeout(timer);ctr?.abort();seq++;grid.replaceChildren();prev.disabled=next.disabled=true;status.textContent=L('Buscando productos…','Searching for products…')}
 async function search(){reset();const id=seq,controller=ctr=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000);
 try{if(!navigator.onLine)throw Error();const url=new URL('https://softecard.net/productos.php');url.searchParams.set('consulta',input.value.trim());const res=await fetch(url,{signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});if(!res.ok)throw Error();const bytes=await res.arrayBuffer();let json;
 try{json=new TextDecoder('utf-8',{fatal:true}).decode(bytes)}catch{json=new TextDecoder('windows-1252').decode(bytes)}
 const body=JSON.parse(json);const list=[body,body?.productos,body?.data,body?.resultados,body?.products,body?.data?.productos].find(Array.isArray);if(!list)throw Error();if(!root.isConnected||id!==seq)return;rows=list.filter(p=>p&&typeof p==='object');page=0;draw()}
 catch{if(root.isConnected&&id===seq)status.textContent=navigator.onLine?L('No se pudo consultar Softecard. Pulsa Buscar para reintentar.','Could not reach Softecard. Select Search to retry.'):L('Sin Internet. Conéctate y vuelve a buscar.','You are offline. Connect and search again.')}finally{clearTimeout(timeout)}}
 root.querySelector('form').onsubmit=e=>{e.preventDefault();search()};input.oninput=()=>{reset();timer=setTimeout(search,350)};prev.onclick=()=>{if(page>0){page--;draw();input.scrollIntoView({block:'start'})}};next.onclick=()=>{if((page+1)*limit<rows.length){page++;draw();input.scrollIntoView({block:'start'})}};search()
};
