/* Pasa al juego las imágenes generadas con Flow.
   Uso: node herramientas/importar-imagenes.js [carpeta]   (por defecto img/_nuevas)
   Cada archivo se llama ciudad-lugar (madrid-aeropuerto.png, roma-coliseo.jpg, comun-banco.png,
   sospechosos-valentina-roux.png). Se recorta al centro, se lleva a 1600x900 (retratos 512x512),
   se guarda como WebP calidad 80 en img/<ciudad>/<lugar>.webp y el original pasa a <carpeta>/hechas/.
   Necesita ffmpeg en el PATH. */
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const d=require('./datos-juego.js')();
const root=path.join(__dirname,'..'),src=path.resolve(process.argv[2]||path.join(root,'img','_nuevas'));

// todas las imágenes que el juego espera, por carpeta
const want={comun:new Set(['banco'])};
for(const k of d.KEYS){const s=new Set(d.C[k].pl.map(p=>d.imgSlug(p[0])));d.arrivals(k).forEach(x=>s.add(x));want[k]=s}
if(d.SUSIMG)want.sospechosos=new Set(d.SUS.map(s=>d.SUSIMG.file(s)));
const folders=Object.keys(want).sort((a,b)=>b.length-a.length);

const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function target(file){
  const n=norm(path.parse(file).name).replace(/^img-/,'');
  const f=folders.find(f=>n.startsWith(f+'-'));if(!f)return {err:'no empieza con una ciudad conocida'};
  const slug=n.slice(f.length+1);
  if(!want[f].has(slug))return {err:`"${slug}" no es un lugar de ${f}. Opciones: ${[...want[f]].join(', ')}`};
  return {folder:f,slug};
}

try{execFileSync('ffmpeg',['-version'],{stdio:'ignore'})}catch(e){console.error('No encuentro ffmpeg. Instalalo (por ejemplo con scoop install ffmpeg) y probá de nuevo.');process.exit(1)}
if(!fs.existsSync(src)){fs.mkdirSync(src,{recursive:true});console.log(`Creé ${path.relative(root,src)}: poné ahí las imágenes y volvé a correr el script.`);process.exit(0)}
const files=fs.readdirSync(src).filter(f=>/\.(png|jpe?g|webp)$/i.test(f));
if(!files.length){console.log(`No hay imágenes en ${path.relative(root,src)||src}.`);process.exit(0)}

const done=path.join(src,'hechas');let ok=0,bad=0;
for(const f of files){
  const t=target(f);if(t.err){console.log(`✗ ${f}: ${t.err}`);bad++;continue}
  const portrait=t.folder==='sospechosos',[w,h]=portrait?[512,512]:[1600,900];
  const outDir=path.join(root,'img',t.folder),out=path.join(outDir,t.slug+'.webp');fs.mkdirSync(outDir,{recursive:true});
  execFileSync('ffmpeg',['-y','-loglevel','error','-i',path.join(src,f),'-vf',`scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`,'-frames:v','1','-c:v','libwebp','-quality','80','-compression_level','6',out]);
  fs.mkdirSync(done,{recursive:true});fs.renameSync(path.join(src,f),path.join(done,f));
  console.log(`✓ ${f} → img/${t.folder}/${t.slug}.webp (${Math.round(fs.statSync(out).size/1024)} KB)`);ok++;
}
console.log(`\n${ok} lista${ok===1?'':'s'}${bad?`, ${bad} con problemas`:''}.`);
