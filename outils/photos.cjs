// Va chercher sur Wikimedia Commons les photos libres de droits des contextes et des œuvres, avec leur crédit.
// Ne télécharge que ce qui manque. Pour changer une photo : modifier le titre dans contexte-N.js (ou « fichier:Nom.jpg »).
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto'),sharp=require('sharp');
const R=path.join(__dirname,'..'),at=(...x)=>path.join(R,...x),UA='Poulpedia/1.0 (https://github.com/valentino-mrl/poulpedia; appli personnelle)';
const attends=ms=>new Promise(r=>setTimeout(r,ms));
const prends=async(u,json=true)=>{for(let i=0;i<5;i++){try{const r=await fetch(u,{headers:{'User-Agent':UA,'Api-User-Agent':UA}});if(r.ok)return json?await r.json():Buffer.from(await r.arrayBuffer());if(r.status==404)return null;await attends(+r.headers.get('retry-after')*1000||2000*(i+1))}catch{await attends(2000*(i+1))}}return null};
const api=(h,o)=>prends(`https://${h}/w/api.php?`+new URLSearchParams({action:'query',format:'json',formatversion:'2',origin:'*',...o}));
const LIBRE=/^(cc0|cc[ -]by|public domain|domaine public|pd\b|no restrictions|attribution|gfdl|fal\b|free art|european parliament|licence ouverte|open government|ogl|gpl|lgpl|mit\b|bsd|copyrighted free use|kogl|etalab|godl|govt)/i;
const texte=h=>String(h||'').replace(/<style[\s\S]*?<\/style>|<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;/g,'’').replace(/&nbsp;|&#160;/g,' ').replace(/\s+/g,' ').trim();
module.exports=async()=>{
 const c={};c.window=c;vm.createContext(c);
 for(const f of fs.readdirSync(R).filter(f=>/^(contexte-\d|collections(-\d)?)\.js$/.test(f)).sort((x,y)=>x.localeCompare(y)).sort((x,y)=>(y=='collections.js')-(x=='collections.js')))vm.runInContext(fs.readFileSync(at(f),'utf8'),c);
 const veut={}; // clé -> titres à essayer
 for(const t in c.CTX||{})for(const l of c.CTX[t].trim().split('\n')){const x=l.split('|')[1];if(x)veut[x.split(';')[0]]=x.split(';').sort((a,b)=>/^fichier:/.test(b)-/^fichier:/.test(a))}
 for(const k of c.COL||[])if(k.img)for(const r of k.r)if(r[2])veut[r[2]]??=[r[2]]; // œuvres et monuments à reconnaître
 let a={};if(fs.existsSync(at('credits.js'))){const v={};v.window=v;vm.createContext(v);vm.runInContext(fs.readFileSync(at('credits.js'),'utf8'),v);a=JSON.parse(JSON.stringify(v.PHOTOS||{}))}
 fs.mkdirSync(at('photos'),{recursive:true});
 for(const k in a)if(!veut[k]||a[k][6]!=veut[k].join(';')||!fs.existsSync(at('photos',a[k][0]))){delete a[k]}
 let reste=Object.keys(veut).filter(k=>!a[k]);const rate={},demande=reste.length;
 for(let tour=0;reste.length&&tour<5;tour++){
  const titres=reste.filter(k=>veut[k][tour]),fichier={};
  for(let i=0;i<titres.length;i+=40){const lot=titres.slice(i,i+40),pages=lot.filter(k=>!/^fichier:/i.test(veut[k][tour]));
   for(const k of lot)if(!pages.includes(k))fichier[k]=veut[k][tour].slice(8);
   if(!pages.length)continue;
   const j=await api('fr.wikipedia.org',{titles:pages.map(k=>veut[k][tour]).join('|'),prop:'pageimages',piprop:'name',pilimit:'50',pilicense:'any',redirects:'1'});
   const vers={};for(const r of[...(j?.query?.normalized||[]),...(j?.query?.redirects||[])])vers[r.from]=r.to;
   const im=Object.fromEntries((j?.query?.pages||[]).map(p=>[p.title,p.missing?null:p.pageimage||'']));
   for(const k of pages){let t=veut[k][tour];for(let n=0;n<4&&vers[t];n++)t=vers[t];if(im[t])fichier[k]=im[t];else(rate[k]??=[]).push(veut[k][tour]+(im[t]===''?' : page sans image':' : page introuvable'))}
   await attends(300)}
  const ks=Object.keys(fichier);
  for(let i=0;i<ks.length;i+=25){const lot=ks.slice(i,i+25);
   const j=await api('commons.wikimedia.org',{titles:[...new Set(lot.map(k=>'File:'+fichier[k].replace(/_/g,' ')))].join('|'),prop:'imageinfo',iiprop:'url|size|mime|extmetadata',iiurlwidth:'960',iiextmetadatalanguage:'fr',iiextmetadatafilter:'Artist|LicenseShortName|NonFree|Attribution',redirects:'1'});
   const nom=x=>x.replace(/_/g,' ').toLowerCase(),vers={};for(const r of[...(j?.query?.normalized||[]),...(j?.query?.redirects||[])])vers[nom(r.from)]=nom(r.to);
   const inf=Object.fromEntries((j?.query?.pages||[]).map(p=>[nom(p.title),p.imageinfo?.[0]]));
   for(const k of lot){let t=nom('File:'+fichier[k]);for(let n=0;n<4&&vers[t]&&!inf[t];n++)t=vers[t];const x=inf[t],m=x?.extmetadata||{},lic=texte(m.LicenseShortName?.value);
    if(!x||m.NonFree?.value||!LIBRE.test(lic)){(rate[k]??=[]).push(veut[k][tour]+' : image non libre ('+fichier[k]+', '+(lic||'absente de Commons')+')');continue}
    const b=await prends(x.thumburl||x.url,false);if(!b){(rate[k]??=[]).push(veut[k][tour]+' : téléchargement raté');continue}
    try{const o=crypto.createHash('md5').update(k+fichier[k]).digest('hex').slice(0,10)+'.webp',s=await sharp(b).rotate().flatten({background:'#fff'}).resize({width:760,height:900,fit:'inside',withoutEnlargement:true}).webp({quality:64}).toBuffer({resolveWithObject:true});
     fs.writeFileSync(at('photos',o),s.data);a[k]=[o,s.info.width,s.info.height,(texte(m.Attribution?.value)||texte(m.Artist?.value)||'Auteur inconnu').slice(0,90),lic,decodeURIComponent(x.descriptionurl.split('/wiki/')[1]||''),veut[k].join(';')]}catch(e){(rate[k]??=[]).push(veut[k][tour]+' : image illisible '+e.message)}
    await attends(120)}}
  reste=reste.filter(k=>!a[k])}
 const garde=new Set(Object.values(a).map(x=>x[0]));for(const f of fs.readdirSync(at('photos')))if(/\.webp$/.test(f)&&!garde.has(f))fs.unlinkSync(at('photos',f));
 const cles=Object.keys(a).sort();
 fs.writeFileSync(at('credits.js'),'// Fabriqué par outils/photos.cjs. titre : [fichier, largeur, hauteur, auteur, licence, page Commons, demande]\nwindow.PHOTOS={\n'+cles.map(k=>JSON.stringify(k)+':'+JSON.stringify(a[k])).join(',\n')+'\n};\n');
 fs.writeFileSync(path.join(__dirname,'photos-rapport.txt'),`${cles.length} photos sur ${Object.keys(veut).length}\n`+reste.map(k=>k+'\n  '+(rate[k]||['jamais essayé']).join('\n  ')).join('\n')+'\n');
 console.log(cles.length,'photos,',demande-reste.length,'nouvelles,',reste.length,'introuvables')};
if(require.main==module)module.exports();
