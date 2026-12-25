// Fabrique ce qui n'est pas du texte : drapeaux.js, polices/, icons/, et le fichier hors ligne sw.js
const fs=require('fs'),path=require('path'),sharp=require('sharp'),crypto=require('crypto'),vm=require('vm');
const R=path.join(__dirname,'..'),N=path.join(__dirname,'node_modules'),at=(...x)=>path.join(R,...x);
(async()=>{
 if(!process.env.SANS_PHOTOS)await require('./photos.cjs')().catch(e=>console.log('Photos : '+e.message)); // sans réseau, l'appli se fabrique quand même
 const PAYS=require('world-countries'),SANS=['AFG','SYR'],D={}; // deux drapeaux changés récemment, laissés de côté
 const codes=Object.fromEntries(PAYS.filter(p=>(p.unMember||p.cca3=='VAT')&&!SANS.includes(p.cca3)).map(p=>[p.cca3,p.cca2.toLowerCase()]));
 for(const[i,c]of Object.entries(codes)){const b=await sharp(path.join(N,'flag-icons/flags/4x3',c+'.svg')).resize(200,150,{fit:'fill'}).webp({quality:70}).toBuffer();D[i]='data:image/webp;base64,'+b.toString('base64')}
 fs.writeFileSync(at('drapeaux.js'),'// Fabriqué par outils/preparer.cjs depuis flag-icons\nwindow.DRAPEAUX='+JSON.stringify(D)+';\n');
 fs.mkdirSync(at('polices'),{recursive:true});fs.mkdirSync(at('icons'),{recursive:true});
 let css='';const polices=[];
 for(const[f,n,ws]of[['baloo-2','Baloo 2',[700,800]],['figtree','Figtree',[400,600,700]]])for(const w of ws){const o=`${f}-latin-${w}.woff2`;fs.copyFileSync(path.join(N,'@fontsource',f,'files',`${f}-latin-${w}-normal.woff2`),at('polices',o));polices.push('polices/'+o);css+=`@font-face{font-family:"${n}";font-weight:${w};font-display:swap;src:url(polices/${o}) format("woff2")}\n`}
 fs.writeFileSync(at('polices.css'),css);
 // L'icône reprend Octave, dessiné dans art.js
 const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(at('art.js'),'utf8')+';globalThis.O=octo("ok")',c);
 const icone=w=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path fill="#5fd0cf" d="M0 0h512v512H0z"/><path fill="#18a9b2" d="M0 113h512v399H0z"/><path fill="#0b7f8c" d="M0 400q128-40 256 0t256 0v112H0z"/><svg x="${(512-w)/2}" y="${(512-w*.9)/2}" width="${w}" height="${w*.9}" viewBox="0 0 300 270">${c.O.replace(/^<svg [^>]*>/,'').replace(/<\/svg>$/,'')}</svg></svg>`);
 for(const[z,o,w]of[[430,'icon-192',192],[430,'icon-512',512],[430,'apple-touch-icon',180],[338,'maskable-512',512]])await sharp(icone(z),{density:144}).resize(w,w).png({palette:true}).toFile(at('icons',o+'.png'));
 const js=[...fs.readFileSync(at('index.html'),'utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
 const files=['index.html','style.css','polices.css','manifest.webmanifest',...js,...polices,'icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png'];
 const h=crypto.createHash('md5');for(const f of files)h.update(fs.readFileSync(at(f)));
 fs.writeFileSync(at('sw.js'),fs.readFileSync(path.join(__dirname,'sw-modele.js'),'utf8').replace('__VERSION__',h.digest('hex').slice(0,8)).replace("'__FICHIERS__'",JSON.stringify(['./',...files])));
 console.log(Object.keys(D).length,'drapeaux,',files.length,'fichiers hors ligne');
})();
