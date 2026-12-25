// Moteur des questions : leçons écrites (theme.leçon.n), collections (@collection.ligne.sens), jeux (!type.collection.lignes)
const T=[['histoire','Histoire','#a8580f','#6f3806'],['geo','Géopolitique','#2468c4','#16468a'],['cuisine','Cuisine','#cf3340','#8f1b27'],['sciences','Sciences','#6a4bd6','#442b9b'],['art','Art','#c9307f','#8d1a56'],['eco','Économie','#157a4a','#0a4f2e'],['musique','Musique','#8f2fa8','#5f1a72'],['tech','Tech et IA','#3d4f5c','#222e37'],['actu','Actualité','#0b7f8c','#05535d']]
 .map(([id,n,c,d])=>({id,n,c,d,L:THEMES[id]}));
// Espaces insécables : une ponctuation ne se retrouve jamais seule à la ligne
const esp=s=>s.replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (\d{3})\b/g,'$1\u00a0$2').replace(/(\d) (km|cm|kg|ans|m²|m|h|g|°C|%|€)(?![\wà-ÿ])/g,'$1\u00a0$2');
for(const t of T)for(const l of t.L){l.t=esp(l.t);l.f=l.f.map(x=>Array.isArray(x)?x.map(esp):esp(x));l.q=l.q.map(q=>q.map(esp))}
const PLUS={id:'plus',n:'Culture +',c:'#7d6410',d:'#4d3d05',L:[]},MINE={id:'mine',n:'Mes questions',c:'#4a5bd0',d:'#2d3a94',L:[]};
const th=id=>T.find(t=>t.id==id)||(id=='plus'?PLUS:id=='mine'?MINE:undefined);
const day=(d=new Date)=>Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const nb=s=>s.replace(/ de ([AEIOUÉÎÔ])(?=[^|]* ?\?$)/,' d’$1').replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').replace(/(\d) (\d{3})\b/g,'$1\u00a0$2');
// Hasard reproductible : la même question garde les mêmes réponses pendant la journée
const seed=s=>{let h=1779033703;for(const c of s)h=Math.imul(h^c.charCodeAt(),3432918353),h=h<<13|h>>>19;return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const mix=(a,r=Math.random)=>{a=[...a];for(let i=a.length;i>1;){const j=r()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// Réponses trop proches pour être proposées ensemble
const NEAR=[['Provence','Nice et la Provence'],['Auvergne','Aubrac','Limousin'],['Sud-Ouest','Gascogne et Béarn','Bordeaux','Pays basque','Languedoc'],['Savoie','Dauphiné'],['Languedoc','Roussillon'],['Bourgogne','Beaujolais','Lyon'],['L’Ill','Le Rhin'],['Le Huangpu','Le Yangtsé'],['Le Gange','La Yamuna'],['Renzo Piano','Renzo Piano et Richard Rogers'],['Dadaïsme','Surréalisme','Pop art'],['Fauvisme','Expressionnisme'],['Baroque','Rococo'],['Renaissance','Maniérisme'],['Impressionnisme','Pointillisme','Nabis'],['Suprématisme','De Stijl, ou néoplasticisme','Minimalisme'],['Eau, en grec','Eau, en latin'],['Feu','Feu, en latin'],['Grand','Au-dessus, trop'],['Étranger','Autre, différent'],['Beaufort','Comté','Gruyère'],['Facebook','Instagram'],['Apprentissage automatique','Réseau de neurones'],['Serveur','Cloud','Back-end'],['Allegro','Presto'],['Adagio','Andante'],['Jazz','Jazz manouche','Ragtime'],['Soul','Gospel'],['Punk','Grunge'],['Violon','Violoncelle'],['Bandonéon','Accordéon'],['Air','Daft Punk'],['Écosse','Royaume-Uni','Irlande'],['Suède','Danemark'],['Maroc','Tunisie','Égypte'],['Liban','Turquie','Grèce','Géorgie'],['Ukraine','Pologne','Russie'],['Suisse','Allemagne','Autriche','Hongrie'],['Sénégal','Mali','Côte d’Ivoire'],['Pérou','Venezuela','Cuba'],['Braiser','Mijoter'],['Rissoler','Torréfier'],['Blanchir','Pocher'],['Gothique','Renaissance'],['Expressionnisme','Expressionnisme abstrait'],['Actif','Trésorerie'],['TCD','ROU'],['IDN','MCO','POL'],['NLD','LUX','PRY','HRV'],['NOR','ISL','DNK'],['IRL','CIV'],['SVN','SVK','RUS','SRB'],['COL','ECU','VEN'],['SEN','MLI','GIN','CMR'],['AUS','NZL'],['JOR','PSE','SDN','KWT','ARE'],['SLV','NIC','HND','GTM'],['HTI','LIE'],['QAT','BHR'],['ITA','MEX','IRL'],['Récession','Austérité']];
const near=(a,b)=>NEAR.some(g=>g.includes(a)&&g.includes(b));
const PM=Object.fromEntries(PAYS.map(p=>[p.i,p]));
const GEOC=[
 {id:'cap',th:'geo',n:'Capitales',d:PAYS.filter(p=>p.c).length+' pays, dans les deux sens',k:PAYS.filter(p=>p.c).map(p=>p.i),dirs:2,m:'cap'},
 {id:'fla',th:'geo',n:'Drapeaux',d:'Reconnaître un pays en un clin d’œil',k:PAYS.filter(p=>p.f).map(p=>p.i),dirs:2,m:'fla'},
 {id:'car',th:'geo',n:'Sur la carte',d:'Quel pays est allumé ?',k:PAYS.filter(p=>p.p&&!['RUS','UKR'].includes(p.i)).map(p=>p.i),dirs:1,m:'car'},
 {id:'voi',th:'geo',n:'Voisins',d:'Qui touche qui',k:PAYS.filter(p=>p.b.filter(b=>PM[b]).length&&!['FRA','BRA','SUR','MAR','MRT','DZA','ISR','GBR','ESP','NLD','UKR','RUS'].includes(p.i)).map(p=>p.i),dirs:1,m:'voi'}];
const EAR={id:'ore',th:'musique',n:'À l’oreille',d:'Écoute et devine',k:[...AIRS.keys(),...OREILLE.keys()].map((_,i)=>i),dirs:1,m:'ore'};
const SKY={id:'con',th:'sciences',n:'Constellations',d:'Les vraies étoiles, à reconnaître sans les traits',k:CIEL.map((_,i)=>i),dirs:1,m:'con'},BODY={id:'ana',th:'sciences',n:'Planches d’anatomie',d:'Quelle partie du corps est allumée ?',k:ANAT.map((_,i)=>i),dirs:1,m:'ana'};
const ALLC=[...PHOC,EAR,SKY,BODY,...GEOC,...COL.map(c=>({...c,k:c.r.map((_,i)=>i),dirs:2,m:'row'})),...DATES.map(c=>({...c,d:'En quelle année ?',k:c.r.map((_,i)=>i),dirs:1,m:'dat'}))];
const col=id=>ALLC.find(c=>c.id==id);
const an=y=>y<0?`${-y} av. J.-C.`:''+y;
let MY={};// questions de l'utilisateur
const known=id=>{const a=id.slice(1).split('.');if(id[0]=='@'){if(a[0]=='my')return!!MY[a[1]]&&!MY[a[1]].x;const c=col(a[0]);return!!c&&c.k.some(k=>k==a[1])&&+a[2]<c.dirs}
 if(id[0]=='!')return true;const[t,l,n]=id.split('.');return!!THEMES[t]?.[l]?.q[n]};
const others=(pool,r,ok,n=3)=>{const o=[],s=new Set;for(const x of mix(pool,r)){const v=ok(x);if(v&&!s.has(v)){s.add(v);o.push(v);if(o.length==n)break}}return o};
const cache={};
const make=id=>{const[cid,k,dir]=id.slice(1).split('.'),r=seed(id+day());
 if(cid=='my'){const m=MY[k];return m&&[m.q,m.g,...m.b,m.e||m.g].map(esc)}
 const c=col(cid);let q;
 if(c.m=='row'){const[a,v,w]=c.r[k],rev=dir==1,A=rev?1:0,B=rev?0:1,key=c.r[k][A];
  const o=others(c.r,r,x=>x[A]!=key&&x[B]!=c.r[k][B]&&!near(x[A],key)&&!near(x[B],c.r[k][B])&&x[B]);
  const low=c.id=='per'&&!rev?key:key;q=[(rev?c.b:c.a).replace('{}',low),c.r[k][B],...o,`${a} : ${v}.`];if(!rev&&w&&c.img)q.wiki=[w,c.img]}
 else if(c.m=='ore'){if(k<AIRS.length){const[t,w,b,m]=AIRS[k];q=['Quel est cet air ?',t,...others(AIRS,r,x=>x[0]!=t&&x[0]),`${t} : ${w}.`];q.snd=[m,b]}else{const o=OREILLE[k-AIRS.length];q=[o[0],...o.slice(1,5).filter(Boolean),o[6]];q.snd=[o[5],110]}}
 else if(c.m=='pho'){const K=k=>CX[c.th+'.'+k.replace('_','.')],x=K(k);q=['Que montre cette photo ?',x.g,...others(c.k,r,j=>j!=k&&K(j).g!=x.g&&!near(K(j).g,x.g)&&K(j).g),x.x.split(/(?<=[.!?]) /)[0]];q.pic=figure(x.w,'Photo à reconnaître')}
 else if(c.m=='con'){const[n,w]=CIEL[k];q=['Quelle constellation est-ce ?',n,...others(CIEL,r,x=>x[0]!=n&&x[0]),`${n}. ${w}`];q.pic=ciel(k,0);q.pic2=ciel(k,1)}
 else if(c.m=='ana'){const[n,p,,w]=ANAT[k];q=['Quelle partie du corps est allumée ?',n,...others(ANAT,r,x=>x[1]==p&&x[0]!=n&&x[0]),`${n}. ${w}`];q.pic=planche(k)}
 else if(c.m=='dat'){const[y,t]=c.r[k],gap=y>=2015?[1,2,3,4]:y>1900?[2,4,7,11,15]:y>1500?[8,15,25,40]:[30,60,110,160];
  const o=[],s=new Set([y]);for(const g of mix(gap,r).concat(gap)){const v=y+(r()<.5?-g:g);const z=v>2026?y-g:v;if(!s.has(z)&&z){s.add(z);o.push(an(z))}if(o.length==3)break}
  q=[t+' : en quelle année ?',an(y),...o,`${t} : ${an(y)}.`]}
 else{const p=PM[k],reg=PAYS.filter(x=>x!=p&&!near(x.i,k)),pool=[...mix(reg.filter(x=>x.r==p.r),r)],far=reg.filter(x=>x.r!=p.r);
  const pickN=f=>{const o=[];for(const x of[...pool,...mix(far,r)]){const v=f(x);if(v&&!o.includes(v)&&!o.some(z=>c.m=='fla'&&dir==1&&near(z.match(/data-f="(\w+)/)?.[1],x.i)))o.push(v);if(o.length==3)break}return o};
  const vb=p.b.map(b=>PM[b]?.n).filter(Boolean),info=`${p.n}${p.c?`, capitale ${p.c}`:''}.${vb.length&&!['FRA','MAR','ISR'].includes(k)?` Voisin${vb.length>1?'s':''} : ${vb.slice(0,5).join(', ')}${vb.length>5?'…':''}.`:''}`;
  const F=x=>`<img data-f="${x.i}" src="${x.f}" alt="Drapeau">`;
  if(c.m=='cap')q=dir==1?[`${p.c} est la capitale de quel pays ?`,p.n,...pickN(x=>x.c&&x.n),info]:[`Quelle est la capitale de ce pays : ${p.n} ?`,p.c,...pickN(x=>x.c),info];
  if(c.m=='fla'){q=dir==1?[`Quel est le drapeau de ce pays : ${p.n} ?`,F(p),...pickN(x=>x.f&&F(x)),info]:['À quel pays appartient ce drapeau ?',p.n,...pickN(x=>x.f&&x.n),info];if(dir==1){q.flags=1;q.ans=p.n}else q.pic=`<div class="flag"><img src="${p.f}" alt="Drapeau à reconnaître"></div>`}
  if(c.m=='car'){q=['Quel pays est allumé sur la carte ?',p.n,...pickN(x=>x.p&&x.n),info];q.pic=carte(p)}
  if(c.m=='voi'){const good=mix(p.b.filter(b=>PM[b]),r)[0];q=[`Lequel de ces pays a une frontière avec celui-ci : ${p.n} ?`,PM[good].n,...pickN(x=>!p.b.includes(x.i)&&x.n),info]}}
 const keep={snd:q.snd,wiki:q.wiki,pic:q.pic,pic2:q.pic2,flags:q.flags,ans:q.ans};q=q.map((x,i)=>q.flags&&i&&i<q.length-1?x:nb(x));return Object.assign(q,keep)};
const carte=p=>`<div class="map"><svg viewBox="${p.v.join(' ')}" role="img" aria-label="Carte avec un pays allumé"><path d="${TERRES}"/>${PAYS.map(x=>x.p&&x!=p?`<path d="${x.p}"/>`:'').join('')}<path class="hi" d="${p.p}"/></svg></div>`;
const getQ=id=>{if(id[0]=='@')return known(id)?cache[id+day()]??=make(id):undefined;const[a,b,c]=id.split('.');return THEMES[a]?.[b]?.q[c]};
const themeOf=id=>{if(id[0]=='@'||id[0]=='!'){const c=id.slice(1).split('.');const k=id[0]=='!'?c[1]:c[0];return k=='my'?MINE:th(col(k).th)}return th(id.split('.')[0])};
// Jeux : remettre dans l'ordre, relier les paires
const game=id=>{const[ty,cid,ks]=id.slice(1).split('.'),c=col(cid),k=ks.split('-');
 if(ty=='ord')return{ty,t:'Du plus ancien au plus récent',it:mix(k.map(i=>c.r[i]),seed(id)).map(([y,t])=>({v:y,t:nb(t),s:an(y)})),e:k.map(i=>c.r[i]).sort((a,b)=>a[0]-b[0]).map(([y,t])=>`<b>${an(y)}</b> ${nb(t)}`).join('<br>')};
 if(ty=='sup')return{ty:'ord',t:'Du plus petit au plus grand pays',it:mix(k.map(i=>PM[i]),seed(id)).map(p=>({v:p.a,t:p.n,s:p.a.toLocaleString('fr-FR')+' km²'})),e:k.map(i=>PM[i]).sort((a,b)=>a.a-b.a).map(p=>`<b>${p.a.toLocaleString('fr-FR')} km²</b> ${p.n}`).join('<br>')};
 if(c.m=='pho'){const X=k.map(i=>CX[c.th+'.'+i.replace('_','.')]);return{ty:'pai',t:'Relie chaque photo à son nom',L:mix(X.map((x,i)=>[photo(x.w,'Photo '+(i+1)),i]),seed(id)),R:mix(X.map((x,i)=>[nb(x.g),i]),seed(id+'r')),e:X.map(x=>nb(x.g)).join('<br>')}}
 const pr=k.map(i=>c.m=='row'?c.r[i].slice(0,2):[PM[i].n,PM[i].c]);return{ty:'pai',t:'Relie les paires',L:mix(pr.map((p,i)=>[nb(p[0]),i]),seed(id)),R:mix(pr.map((p,i)=>[nb(p[1]),i]),seed(id+'r')),e:pr.map(p=>`<b>${nb(p[0])}</b> ${nb(p[1])}`).join('<br>')}};
const newGame=(c,r=Math.random)=>{
 if(c.m=='dat'){const o=[];for(const i of mix(c.k,r)){if(o.every(j=>c.r[j][0]!=c.r[i][0]&&(c.id=='dac'||Math.abs(c.r[j][0]-c.r[i][0])>2)))o.push(i);if(o.length==4)break}return`!ord.${c.id}.${o.join('-')}`}
 if(c.m=='ore')c=col('alb');if(c.m=='con')c=col('ast');if(c.m=='ana')c=col('cor');
 if(c.m=='car'||c.m=='voi'||c.m=='fla'){const o=[];for(const i of mix(PAYS.filter(p=>p.p&&p.a>2000),r)){if(o.every(j=>Math.max(PM[j].a,i.a)/Math.min(PM[j].a,i.a)>1.35))o.push(i.i);if(o.length==4)break}return`!sup.car.${o.join('-')}`}
 const o=[];for(const i of mix(c.k,r)){const v=x=>c.m=='pho'?[CX[c.th+'.'+x.replace('_','.')].w,CX[c.th+'.'+x.replace('_','.')].g]:c.m=='row'?c.r[x]:[PM[x].n,PM[x].c];if(o.every(j=>v(j)[1]!=v(i)[1]&&v(j)[0]!=v(i)[0]&&!near(v(j)[1],v(i)[1])&&!near(v(j)[0],v(i)[0])))o.push(i);if(o.length==4)break}return`!pai.${c.id}.${o.join('-')}`};
const idsOf=c=>c.k.flatMap(k=>[...Array(c.dirs).keys()].map(d=>`@${c.id}.${k}.${d}`));
const TOTAL=T.reduce((a,t)=>a+t.L.reduce((x,l)=>x+l.q.length,0),0)+ALLC.reduce((a,c)=>a+c.k.length*c.dirs,0);

// Réponses à écrire : seulement quand une seule réponse courte est possible
const ECRIT={cap:'01',fla:'0',car:'0',con:'0',ana:'0',oeu:'0',mon:'0',mvt:'0',pla:'0',ele:'01',sav:'0',mnn:'0',lit:'0',mus:'0',alb:'0',cin:'0',phi:'0',ent:'0',cdm:'0',jop:'0',pre:'01',fle:'0',reg:'0',fro:'0',arc:'0',des:'0',pei:'0',inv:'0',tvo:'1',voc:'1',cor:'1',ast:'1',per:'1',myt:'1',vmu:'1',gen:'1',ani:'1',ins:'1',rac:'0'};
const aEcrire=id=>{if(id[0]!='@')return false;const[c,,d]=id.slice(1).split('.');if(!ECRIT[c]?.includes(d))return false;const a=getQ(id)?.[1];return!!a&&a.length<27&&!/[<(«]/.test(a)};
const plat=s=>s.toLowerCase().replace(/œ/g,'oe').replace(/æ/g,'ae').replace(/ł/g,'l').replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`\-.,!?:;«»\u00a0]/g,' ').replace(/\s+/g,' ').trim().replace(/^(le|la|les|l|un|une|des|du|de|d) (?=.)/,'');
const ecart=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=q}return p[b.length]};
const juste=(id,txt)=>{const v=getQ(id),t=plat(txt),g=plat(v[1]);if(!t)return false;if(t==g)return true;
 const c=col(id.slice(1).split('.')[0]),d=+id.split('.')[2],W=c.m=='row'?c.r.map(x=>x[d?0:1]):c.m=='con'?CIEL.map(x=>x[0]):c.m=='ana'?ANAT.map(x=>x[0]):PAYS.map(p=>c.m=='cap'&&!d?p.c||'':p.n);
 if(c.id=='ele'&&!d)return false;if(W.some(w=>plat(w)==t))return false;
 return[g,...v[1].split(/ et | ou |, |\//).map(plat)].some(x=>x==t||x.length>4&&ecart(x,t)<=(x.length>8?2:1)||t.length>3&&x.endsWith(' '+t))};
