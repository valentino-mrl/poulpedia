// « Pour comprendre » : une photo et son histoire après certaines questions, l'album, la photo du jour.
const PH=window.PHOTOS||{},CX={};
for(const t in window.CTX||{})for(const l of CTX[t].trim().split('\n')){const[i,w,av,g,x]=l.split('|');CX[t+'.'+i]={t,w:w.split(';')[0],av:av=='+',g,x}}
const CXL=Object.keys(CX),CXP=CXL.filter(k=>PH[CX[k].w]);
const srcPh=w=>window.MINI?.[w]||(window.PHOTO_BASE||'photos/')+PH[w][0];
const photo=(w,alt,c='')=>PH[w]?`<img class="${c}" data-ph src="${srcPh(w)}" width="${PH[w][1]}" height="${PH[w][2]}" alt="${esc(alt)}" decoding="async"${PH[w][2]>PH[w][1]*1.15?` style="object-position:50% ${PH[w][2]>PH[w][1]*1.45?3:13}%"`:''}>`:'';
const credit=w=>{const p=PH[w];return p?`<a class="cre" href="https://commons.wikimedia.org/wiki/${encodeURI(p[5]).replace(/\?/g,'%3F')}" target="_blank" rel="noopener">Photo : ${esc(p[3])}, ${esc(p[4])}</a>`:''};
// Les collections « en photos » : reconnaître ce qu'on voit
const PHOC=Object.keys(window.CTX||{}).map(t=>({id:'ph_'+t,th:t,n:'En photos',d:'Que montre cette photo ?',m:'pho',dirs:1,k:CXP.filter(k=>CX[k].t==t).map(k=>k.slice(t.length+1).replace('.','_'))})).filter(c=>c.k.length>7);
const cxId=id=>id.startsWith('@ph_')?id.slice(4).split('.').slice(0,2).join('.').replace('_','.'):id;
const cxDe=id=>CX[cxId(id)];
const figure=(w,alt)=>`<figure class="art phw">${photo(w,alt)}</figure>`;
// Avant de répondre : la photo, seulement si elle ne donne pas la réponse
const cxAvant=id=>{const c=CX[id];return c?.av&&S.pr.ph!==0&&PH[c.w]?`<figure class="cav phw">${photo(c.w,'Photo en rapport avec la question')}</figure>`:''};
// Après : une carte qui ouvre l'histoire
const cxCarte=id=>{const k=cxId(id),c=CX[k];return c?`<button class="cxb" data-cx="${k}" style="--c:${th(c.t).c}">${PH[c.w]?photo(c.w,''):`<span class="ti">${ICON[c.t]}</span>`}<span><small>Pour comprendre</small><b>${c.g}</b></span>${S.al[k]?`<i class="lu">${I.check}</i>`:'<i>+2</i>'}</button>`:''};
const cxOuvre=k=>{const c=CX[k],t=th(c.t),neuf=!S.al[k];if(neuf){S.al[k]=1;S.days[day()]=(S.days[day()]||0)+2;suivi('ctx');save();bulle(500,900,.1,.09)}
 const d=feuille(`${PH[c.w]?`<button class="cxp" data-plein aria-label="Voir la photo en grand">${photo(c.w,c.g)}</button>${credit(c.w)}`:''}<small class="cxt" style="--c:${t.c}">${t.n}, ${t.L[k.split('.')[1]].t}</small><h2>${c.g}</h2><p>${c.x}</p><button class="btn wide" data-ferme>${neuf?'Compris, +2 perles':'Fermer'}</button>${c.w?`<a class="skip" href="https://fr.wikipedia.org/wiki/${encodeURIComponent(c.w.replace(/ /g,'_'))}" target="_blank" rel="noopener">${I.loupe}Lire l’article complet</a>`:''}`,`--c:${t.c};--d:${t.d}`);
 d.scrollTop=0;const b=play.querySelector(`.cxb[data-cx="${k}"] i`);if(b){b.className='lu';b.innerHTML=I.check}d.addEventListener('close',()=>{if(play.hidden&&location.hash=='#album')redraw()},{once:true})};
const cxLecon=id=>{const l=CXP.filter(k=>k.startsWith(id+'.'));return l[0]&&CX[l[0]]};
const photoJour=()=>{const l=CXP.filter(k=>W(CX[k].t)>0);if(!l.length)return'';const k=l[Math.floor(seed('photo'+day())()*l.length)],c=CX[k];return`<button class="pj phw" data-cx="${k}">${photo(c.w,c.g)}<span><small>La photo du jour</small><b>${c.g}</b></span></button>`};
const album=()=>{const f=colF.v&&CTX[colF.v]?colF.v:'histoire',l=CXL.filter(k=>CX[k].t==f),n=CXL.filter(k=>S.al[k]).length;
 return`${hud()}<div class="in pg"><a class="back2" href="#revision">${I.back}Réviser</a><h1>L’album</h1><p>${n?`${pl(n,'histoire')} sur ${CXL.length}.`:'Il est encore vide.'} Après une question, touche « Pour comprendre » : la photo se range ici.</p><span class="bar big"><i style="width:${n/CXL.length*100}%"></i></span>
 <div class="chp" role="group" aria-label="Choisir un thème">${T.map(t=>`<button data-cf="${t.id}" class="${f==t.id?'on':''}" aria-pressed="${f==t.id}" style="--c:${t.c}">${ICON[t.id]}${t.n}</button>`).join('')}</div>
 <div class="alb">${l.map(k=>{const c=CX[k],o=S.al[k],L=k.split('.')[1];return o?`<button data-cx="${k}" class="phw">${PH[c.w]?photo(c.w,'').replace('<img','<img loading="lazy"'):`<span class="ti">${ICON[f]}</span>`}<b>${c.g}</b></button>`:`<button class="q" data-fl="${f}.${L}" ${S.les[f+'.'+L]||+L==nextOf(th(f))||S.pr.lib?'':'disabled'}><span class="ti">${I.lock}</span><b>Leçon ${+L+1}</b></button>`}).join('')}</div></div>`};
// Garder toutes les photos dans l'appareil, pour jouer sans réseau
const toutGarder=async(b,m)=>{if(!('caches'in window))return m.textContent='Ce navigateur ne le permet pas.';b.disabled=true;const c=await caches.open('poulpedia-images'),l=[...new Set(Object.keys(PH))];let n=0,r=0;const file=[...l];
 await Promise.all([1,2,3,4,5].map(async()=>{for(let w;w=file.pop();){const u=srcPh(w);try{if(!await c.match(u))await c.add(u)}catch{r++}n++;if(n%5==0||n==l.length)m.textContent=colle(`${n} photos sur ${l.length}`)}}));
 m.textContent=r?`${l.length-r} photos gardées, ${r} ratées. Réessaie avec un meilleur réseau.`:colle('C’est fait : toutes les photos marchent sans réseau.');b.disabled=false};
document.addEventListener('error',e=>{const i=e.target;if(i.dataset?.ph==null)return;const w=i.closest('.phw');if(w&&w.classList.contains('art')){const k=P?.q&&cxDe(P.q[P.i]);w.outerHTML=`<p class="pb2">${k?colle(k.x):'Photo indisponible sans réseau.'}</p>`}else if(w&&w.tagName=='FIGURE')w.remove();else i.classList.add('rate')},true);
document.addEventListener('click',e=>{const b=e.target.closest('[data-cx],[data-plein],#ph-tout');if(!b)return;e.stopImmediatePropagation();if(b.dataset.cx)return cxOuvre(b.dataset.cx);if(b.id=='ph-tout')return toutGarder(b,$('#ph-msg'));$('#fe').classList.toggle('plein')},true);
