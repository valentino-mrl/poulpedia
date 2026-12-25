// État : progression, réglages, sauvegarde, synchro, sons.
const STEP=[1,3,7,16,35,90]; // jours avant qu'une question revienne
const $=s=>document.querySelector(s),app=$('#app'),play=$('#play');
const lid=(t,i)=>t.id+'.'+i;
const pl=(n,w)=>n+' '+w+(n>1?'s':'');

/* ---------- progression : S = {r: remise à zéro, days:{jour:perles}, les:{leçon:étoiles}, srs:{question:[boîte,jour prévu,horodatage]}, ok: bonnes réponses} ---------- */
const blank=()=>({r:0,days:{},les:{},srs:{},ok:0,dd:{},my:{},aq:{},ex:{},pr:{},tn:{},ca:{},jo:{},bo:{},al:{},q:{d:0,l:[],c:{},f:[0,0,0],x:0}});
const PREF={nom:20,oct:16,an:5,h:5,co:12,lu:12,ch:12,am:6,mo:6,cap:12,cad:12};// réglages en texte, longueur maximale
const clean=o=>{const s=blank();if(!o)return s;s.r=+o.r||0;s.ok=+o.ok||0;
 for(const k in o.days)if(+k)s.days[+k]=+o.days[k]||0;
 for(const t of T)t.L.forEach((_,i)=>{const v=+o.les?.[lid(t,i)];if(v)s.les[lid(t,i)]=Math.min(3,v)});
 for(const k in o.dd)if(+k)s.dd[+k]=+o.dd[k]||0;
 for(const a of AQUA)if(o.aq?.[a[0]])s.aq[a[0]]=1;
 for(const t of T){const v=+o.ex?.[t.id];if(v)s.ex[t.id]=Math.min(20,v)}
 for(const k in o.my){const m=o.my[k];if(/^\w+$/.test(k)&&m)s.my[k]=m.x?{x:1}:{q:String(m.q),g:String(m.g),b:(m.b||[]).slice(0,3).map(String),e:String(m.e||''),p:String(m.p||'').slice(0,40)}}
 if(o.pr){const p=o.pr,q=s.pr;for(const k in PREF)if(p[k])q[k]=String(p[k]).slice(0,PREF[k]);for(const k of['t','min','tx','lib','ec','vi','cht','ph'])if(isFinite(p[k])&&p[k]!=null)q[k]=+p[k];for(const g of['th','nv'])if(p[g]){q[g]={};for(const t of T)if(isFinite(p[g][t.id])&&p[g][t.id]!=null)q[g][t.id]=+p[g][t.id]}}
 for(const k in o.tn)if(/^[clh]-\w+$/.test(k))s.tn[k]=1;
 for(const k in o.al)if(CX[k])s.al[k]=1;
 for(const k in o.bo)if(/^\w+\.\d+$/.test(k))s.bo[k]=1;
 if(o.q&&+o.q.d&&Array.isArray(o.q.l)&&o.q.l.length==3)s.q={d:+o.q.d,l:o.q.l.map(x=>typeof x=='string'?x.split('|'):x).map(x=>[String(x[0]),+x[1]||1]),c:Object.fromEntries(Object.entries(o.q.c||{}).map(([k,v])=>[k,+v||0])),f:[0,1,2].map(i=>+o.q.f?.[i]||0),x:+o.q.x||0};
 for(const k in o.jo)if(+k)s.jo[+k]=[+o.jo[k][0]||0,+o.jo[k][1]||0];
 MY={...MY,...s.my};
 for(const k in o.srs)if(known(k))s.srs[k]=o.srs[k].slice(0,4).map(Number);
 for(const k in o.ca)if(known(k)){const c=o.ca[k];s.ca[k]=[+c[0]||0,String(c[1]||'').slice(0,280),+c[2]||0]}return s};
const merge=(a,b)=>{if(a.r!=b.r)return a.r>b.r?a:b;const s=clean(a);s.ok=Math.max(a.ok,b.ok);
 for(const k in b.days)s.days[k]=Math.max(s.days[k]||0,b.days[k]);
 for(const k in b.dd)s.dd[k]=Math.max(s.dd[k]||0,b.dd[k]);
 for(const k in b.my)if(!s.my[k]||b.my[k].x)s.my[k]=b.my[k];
 if((b.pr.t||0)>(s.pr.t||0))s.pr=b.pr;for(const k in b.tn)s.tn[k]=1;
 for(const k in b.jo)if(!s.jo[k]||b.jo[k][0]>s.jo[k][0])s.jo[k]=b.jo[k];
 for(const k in b.ca)if(!s.ca[k]||b.ca[k][2]>s.ca[k][2])s.ca[k]=b.ca[k];
 for(const k in b.aq)s.aq[k]=1;for(const k in b.bo)s.bo[k]=1;for(const k in b.al)s.al[k]=1;
 if(b.q.d>s.q.d)s.q=b.q;else if(b.q.d&&b.q.d==s.q.d){for(const k in b.q.c)s.q.c[k]=Math.max(s.q.c[k]||0,b.q.c[k]);s.q.f=s.q.f.map((x,i)=>x||b.q.f[i]);s.q.x=s.q.x||b.q.x}
for(const k in b.ex)s.ex[k]=Math.max(s.ex[k]||0,b.ex[k]);
 for(const k in b.les)s.les[k]=Math.max(s.les[k]||0,b.les[k]);
 for(const k in b.srs)if(!s.srs[k]||b.srs[k][2]>s.srs[k][2])s.srs[k]=b.srs[k];return s};
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch{return null}};
let S=blank();try{S=clean(JSON.parse(ls('poulpedia')))}catch{}
let ref=null,busy=false,dirty=false,synchro='local';
const push=async()=>{if(!ref||busy)return;busy=true;while(dirty){dirty=false;try{const o=JSON.parse(JSON.stringify(S));o.q.l=o.q.l.map(x=>x.join('|'));await ref.set(o);synchro='ok'}catch{synchro='err';break}}busy=false};
const save=()=>{ls('poulpedia',JSON.stringify(S));dirty=true;push()};
const connect=async()=>{if(!window.claude?.use)return;try{
 const[db,u]=await Promise.all([claude.use('db'),claude.use('user')]);const id=u&&await u.id();if(!db||!id)return;
 const d=db.doc('data/users/'+id+'/progress');
 d.onSnapshot(n=>{if(n.metadata?.fromCache)return;const was=JSON.stringify(S),far=n.exists?clean(n.data()):blank();S=merge(S,far);ls('poulpedia',JSON.stringify(S));
  const first=!ref;ref=d;synchro='ok';if(JSON.stringify(merge(far,S))!=JSON.stringify(far)){if(first||dirty){dirty=true;push()}}
  applique();if(P?.m=='ob'&&(xp()||S.pr.t))return quit();if((was!=JSON.stringify(S)||first)&&play.hidden&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))draw()},()=>{synchro='err'})}catch{synchro='err'}};

const xp=()=>Object.values(S.days).reduce((a,b)=>a+b,0);
// Perles à dépenser : le total gagné moins ce que valent les habitants déjà adoptés. Le rang, lui, ne baisse jamais
const bourse=()=>Math.max(0,xp()-AQUA.reduce((a,x)=>a+(S.aq[x[0]]?x[2]:0),0)-Object.keys(S.tn).reduce((a,k)=>a+(SECU[k[0]].find(x=>x[0]==k.slice(2))?.[2]||0),0));
/* ---------- réglages : S.pr = {t: horodatage, nom, oct, an, min, th:{thème:0|1|2}, cap, nv:{thème:0..3}, co, lu, ch, am, mo, tx, lib, ec, vi, h} ---------- */
const W=id=>S.pr.th?.[id]??1,vis=id=>!(S.ca[id]?.[0]&2),nomOct=()=>S.pr.oct||'Octave',CIBLE={5:14,10:26,15:38,25:60};
const cible=()=>CIBLE[S.pr.min]||14,fait=()=>S.jo[day()]?.[0]||0;
const applique=()=>{const p=S.pr;habille(p);const r=document.documentElement;if(p.mo=='light'||p.mo=='dark')r.dataset.theme=p.mo;else if(r.dataset.choix)delete r.dataset.theme;if(p.mo&&p.mo!='auto')r.dataset.choix=1;else delete r.dataset.choix;const z=[1,1.12,1.25][p.tx]||1;app.style.zoom=play.style.zoom=z;r.dataset.tx=p.tx||0};
const regle=(k,v)=>{if(k.includes('.')){const[a,b]=k.split('.');S.pr={...S.pr,[a]:{...S.pr[a],[b]:v}}}else S.pr={...S.pr,[k]:v};S.pr.t=Date.now();save();applique()};
const redraw=()=>{const y=scrollY;draw();scrollTo(0,y)};
// Aisance : part des questions vues qui n'ont jamais été ratée deux fois. Sert à doser la difficulté
const aisance=()=>{const o={};for(const t of T)o[t.id]=[0,0];for(const k in S.srs){const e=o[themeOf(k)?.id];if(e){e[0]++;if(S.srs[k][0]&&!(S.srs[k][3]>0))e[1]++}}return o};
const extremes=()=>{const o=aisance(),l=T.filter(t=>o[t.id][0]>7&&W(t.id)).map(t=>[t,o[t.id][1]/o[t.id][0]]).sort((a,b)=>a[1]-b[1]);return l.length>1&&l.at(-1)[1]-l[0][1]>.08?[l[0][0],l.at(-1)[0]]:[]};
const betes=()=>Object.keys(S.srs).filter(k=>S.srs[k][3]>1&&S.srs[k][0]<4&&vis(k)&&getQ(k)).sort((a,b)=>S.srs[b][3]-S.srs[a][3]);
const MENT=n=>n>=18?'Félicitations du poulpe':n>=16?'Mention très bien':n>=14?'Mention bien':n>=12?'Mention assez bien':n>=10?'Admis':'Pas encore admis';
const ouvert=t=>done(t)>=t.L.length/2;
// Un joker gagné tous les 5 jours joués (2 au maximum) : il protège la série d'un jour manqué
const run=()=>{const k=Object.keys(S.days).map(Number).sort((a,b)=>a-b),t=day();let n=0,j=0,b=0,a=0;if(k.length)for(let d=k[0];d<=t;d++){if(S.days[d]){n++;if(++a%5==0)j=Math.min(2,j+1);b=Math.max(b,n)}else if(d<t){if(j)j--;else n=a=0}}return{n,j,b}};
const streak=()=>run().n,best=()=>run().b;
const rank=()=>{const x=xp();let i=RANK.length-1;while(RANK[i][0]>x)i--;return{n:RANK[i][1],next:RANK[i+1],from:RANK[i][0]}};
const done=t=>t.L.filter((_,i)=>S.les[lid(t,i)]).length;
const due=()=>Object.keys(S.srs).filter(k=>S.srs[k][1]<=day()&&vis(k)).sort((a,b)=>S.srs[a][1]-S.srs[b][1]);
// Le test de niveau ouvre d'un coup le début du parcours
const seuil=t=>[0,0,Math.floor(t.L.length/PER/2)*PER/2,Math.floor(t.L.length/PER/2)*PER][S.pr.nv?.[t.id]||0]|0;
const nextOf=t=>{const n=t.L.findIndex((_,i)=>i>=seuil(t)&&!S.les[lid(t,i)]);return n>=0?n:t.L.findIndex((_,i)=>!S.les[lid(t,i)])};
const pick=()=>{const l=T.filter(t=>nextOf(t)>=0),v=l.filter(t=>W(t.id)),n=t=>(done(t)+1)/(S.pr.cap==t.id?5:W(t.id)||1),c=(v.length?v:l).sort((a,b)=>n(a)-n(b))[0];return c&&{t:c,i:nextOf(c)}};
const got=c=>{const s=new Set;for(const k in S.srs)if(k.startsWith('@'+c.id+'.')&&S.srs[k][0])s.add(k.split('.')[1]);return s.size};
const BADGE=[['drop','Premier plongeon','Finir une leçon','#ff6b52',()=>Object.keys(S.les).length>0],['flame','Bien mouillé','3 jours d’affilée','#ffca3a',()=>best()>=3],['moon','Marée haute','7 jours d’affilée','#ff9d3a',()=>best()>=7],['heart','Sang bleu','30 jours d’affilée','#2f9be0',()=>best()>=30],
 ['star','Sans une bulle','Une leçon parfaite','#18a9b2',()=>Object.values(S.les).includes(3)],['octo','Huit bras, neuf thèmes','Une leçon dans chaque thème','#6a4bd6',()=>T.every(t=>done(t))],['brain','Mémoire de poulpe','100 bonnes réponses','#41b96b',()=>S.ok>=100],['flag','Grand large','Un thème terminé','#c9307f',()=>T.some(t=>done(t)==t.L.length)],
 ['moon','Cent jours sous les mers','100 jours d’affilée','#6a4bd6',()=>best()>=100],['heart','Une année entière','365 jours d’affilée','#ff6b52',()=>best()>=365],['brain','Mille sabords','1 000 bonnes réponses','#ff9d3a',()=>S.ok>=1000],['star','Défi relevé','10 défis du jour','#2468c4',()=>Object.keys(S.dd).length>=10],['flag','Tour du monde','100 capitales réussies','#157a4a',()=>new Set(Object.keys(S.srs).filter(k=>k.startsWith('@cap')&&S.srs[k][0]).map(k=>k.split('.')[1])).size>=100],['octo','Collectionneur','Une collection complète','#c9307f',()=>ALLC.some(c=>got(c)==c.k.length)],
 ['drop','Premier habitant','Adopter un animal','#18a9b2',()=>Object.keys(S.aq).length>0],['octo','Aquarium complet','Les '+AQUA.length+' habitants réunis','#2468c4',()=>Object.keys(S.aq).length>=AQUA.length],['flag','Diplômé','Réussir un examen','#a8580f',()=>Object.values(S.ex).some(n=>n>=10)],['star','Major de promo','16 sur 20 aux neuf examens','#6a4bd6',()=>T.every(t=>S.ex[t.id]>=16)],['brain','Mémoire d’éléphant de mer','500 questions bien ancrées','#157a4a',()=>Object.values(S.srs).filter(x=>x[0]>=3).length>=500],['heart','Encyclopédie à tentacules','5 000 bonnes réponses','#cf3340',()=>S.ok>=5000],
 ['heart','Carnet garni','20 questions gardées','#c9307f',()=>Object.values(S.ca).filter(c=>c[0]&1).length>=20],['octo','Élégance à huit bras','5 éléments de garde-robe','#8f2fa8',()=>Object.keys(S.tn).length>=5],['flag','Droit au but','Objectif du jour atteint 20 fois','#2468c4',()=>Object.values(S.jo).filter(j=>j[0]>=cible()).length>=20],
 ['octo','Dompteur','Battre un gardien','#cf3340',()=>Object.keys(S.bo).length>0],['heart','Terreur des profondeurs','Battre 20 gardiens','#22303a',()=>Object.keys(S.bo).length>=20],
 ['loupe','Curieux','Lire 15 fois « Pour comprendre »','#0b7f8c',()=>Object.keys(S.al).length>=15],['book','Album bien rempli','Garder 150 photos dans l’album','#8a2ba6',()=>Object.keys(S.al).length>=150]];

/* ---------- sons ---------- */
let ac;const snd=(...n)=>{if(ls('poulpedia-muet')=='1')return;if(n[1]==180)navigator.vibrate?.(60);try{ac??=new AudioContext;ac.resume();n.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.1;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.14,t);g.gain.exponentialRampToValueAtTime(.001,t+.22);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.24)})}catch{}};

// Lecteur de mélodies : petit piano fabriqué par l'appli, aucun fichier son
let voices=[];const hush=()=>{for(const o of voices)try{o.stop()}catch{}voices=[]};
const tune=([m,bpm])=>{hush();try{ac??=new AudioContext;ac.resume();let t=ac.currentTime+.08;const N={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
 for(const x of m.split(' ')){const[ns,d]=x.split(':'),len=(+d||1)*60/bpm;if(ns!='R')for(const n of ns.split('+')){const[,l,s,o]=n.match(/([A-G])(#?)(\d)/),f=440*2**((N[l]+(s?1:0)+(+o+1)*12-69)/12);
  for(const[h,v]of[[1,.2],[2,.07],[3,.025]]){const os=ac.createOscillator(),g=ac.createGain();os.type=h==1?'triangle':'sine';os.frequency.value=f*h;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+len*.96+.12);os.connect(g).connect(ac.destination);os.start(t);os.stop(t+len+.16);voices.push(os)}}t+=len}}catch{}};
