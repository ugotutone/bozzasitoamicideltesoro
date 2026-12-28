document.documentElement.classList.remove('no-js');
document.addEventListener('DOMContentLoaded',()=>{
 const btn=document.querySelector('.menu-btn'),nav=document.querySelector('.nav');
 if(btn&&nav){btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));});document.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}});}
 const search=document.querySelector('#project-search'),cat=document.querySelector('#project-category'),cards=[...document.querySelectorAll('.project-card[data-cat]')],count=document.querySelector('#project-count');
 function filter(){if(!search||!cat)return;const q=search.value.toLocaleLowerCase('it').trim();let visible=0;cards.forEach(c=>{const show=(!q||c.textContent.toLocaleLowerCase('it').includes(q))&&(!cat.value||c.dataset.cat===cat.value);c.hidden=!show;visible+=show?1:0;});if(count)count.textContent=visible+(visible===1?' progetto':' progetti');}
 search?.addEventListener('input',filter);cat?.addEventListener('change',filter);
 const dialog=document.querySelector('.lightbox');
 if(dialog&&typeof dialog.showModal==='function'){let files=[],at=0,last=null;const img=dialog.querySelector('img'),label=dialog.querySelector('[data-counter]'),title=dialog.querySelector('[data-photo-title]');
 function show(){const a=files[at];if(!a)return;img.src=a.href;img.alt=a.querySelector('img').alt;label.textContent=(at+1)+' / '+files.length;title.textContent=img.alt;}
 function step(n){at=(at+n+files.length)%files.length;show();}
 document.querySelectorAll('.gallery').forEach(g=>{const links=[...g.querySelectorAll('a')];links.forEach((a,i)=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();files=links;at=i;last=a;show();dialog.showModal();}));});
 dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());dialog.querySelector('[data-prev]').addEventListener('click',()=>step(-1));dialog.querySelector('[data-next]').addEventListener('click',()=>step(1));dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>last?.focus());
 }
 document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copiato';}catch{b.textContent='Seleziona e copia il codice';}}));
 document.querySelectorAll('form[data-mailto]').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const data=new FormData(form),lines=[];for(const [k,v] of data){if(k!=='privacy')lines.push(k+': '+String(v));}const body=lines.join('\n');const status=form.querySelector('[role=status]');if(status)status.textContent='Si aprirà il tuo programma di posta. Controlla il messaggio e invialo da lì.';location.href='mailto:adtesoro@yahoo.it?subject='+encodeURIComponent(form.dataset.mailto)+'&body='+encodeURIComponent(body);}));
});
