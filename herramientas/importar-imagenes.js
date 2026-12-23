/* Pasa al juego las imágenes generadas con Flow.
   Uso: node herramientas/importar-imagenes.js [carpeta]   (por defecto img/_nuevas)
   Cada archivo se llama ciudad-lugar (madrid-aeropuerto.png, roma-coliseo.jpg, comun-banco.png,
   sospechosos-valentina-roux.png). Se recorta al centro, se lleva a 1600x900 (retratos 512x512),
   se guarda como WebP calidad 80 en img/<ciudad>/<lugar>.webp y el original pasa a <carpeta>/hechas/.
   Los rostros de los testigos vienen en planchas de 9 (testigos-01.jpg, testigos-02.jpg...): cada plancha se corta
   sola en 9 caras de 384x384, que van a img/<ciudad>/testigo-<oficio>.webp y a img/comun/cajero-<n>.webp.
   Para cambiar una sola cara, un archivo suelto con su nombre: madrid-testigo-agente-de-aduanas.png, comun-cajero-3.png.
   Necesita ffmpeg en el PATH. */
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const d=require('./datos-juego.js')(),plates=require('./testigos.js')(d).planchas;
const root=path.join(__dirname,'..'),src=path.resolve(process.argv[2]||path.join(root,'img','_nuevas'));

// todas las imágenes que el juego espera, por carpeta
const want={comun:new Set(['banco'])},face=new Set();
for(const k of d.KEYS){const s=new Set(d.C[k].pl.map(p=>d.imgSlug(p[0])));d.arrivals(k).forEach(x=>s.add(x));want[k]=s}
if(d.SUSIMG)want.sospechosos=new Set(d.SUS.map(s=>d.SUSIMG.file(s)));
for(const p of plates)for(const c of p.cas){want[c.folder].add(c.slug);face.add(c.folder+'/'+c.slug)}
const folders=Object.keys(want).sort((a,b)=>b.length-a.length);

const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function target(file){
  const n=norm(path.parse(file).name).replace(/^img-/,'');
  if(/^testigos-\d+$/.test(n)){const p=plates.find(p=>+p.n===+n.split('-')[1]);return p?{plate:p}:{err:`no hay plancha ${n.split('-')[1]} (van de 1 a ${plates.length})`}}
  const f=folders.find(f=>n.startsWith(f+'-'));if(!f)return {err:'no empieza con una ciudad conocida'};
  const slug=n.slice(f.length+1);
  if(!want[f].has(slug))return {err:`"${slug}" no es un lugar de ${f}. Opciones: ${[...want[f]].join(', ')}`};
  return {folder:f,slug};
}
const ff=(args,opt)=>execFileSync('ffmpeg',['-y','-loglevel','error',...args],{maxBuffer:1<<28,...opt});
const webp=['-frames:v','1','-c:v','libwebp','-quality','80','-compression_level','6'];
const kb=f=>Math.round(fs.statSync(f).size/1024)+' KB';
const outFor=(folder,slug)=>{const dir=path.join(root,'img',folder);fs.mkdirSync(dir,{recursive:true});return path.join(dir,slug+'.webp')};

/* busca las líneas blancas de una plancha: devuelve, a lo ancho y a lo alto, dónde empieza y termina cada una de las 3 casillas.
   Las líneas no siempre tienen el mismo grosor y a veces hay además un borde blanco alrededor */
function cells(file){
  const N=600,px=ff(['-i',file,'-vf',`scale=${N}:${N}:flags=area`,'-frames:v','1','-f','rawvideo','-pix_fmt','gray','-']);
  const white=(axis,i)=>{let n=0;for(let j=0;j<N;j++)if(px[axis?i*N+j:j*N+i]>225)n++;return n/N};
  const scan=axis=>{
    const w=[];for(let i=0;i<N;i++)w.push(white(axis,i));
    const line=c=>{                                             // la franja más blanca cerca de c
      let b=c;for(let i=c-24;i<=c+24;i++)if(w[i]>w[b])b=i;
      if(w[b]<.8)return null;
      let a=b,z=b;while(a>0&&w[a-1]>.6)a--;while(z<N-1&&w[z+1]>.6)z++;return [a,z];
    };
    const l1=line(200),l2=line(400);if(!l1||!l2)return null;
    let a=0,z=N-1;while(a<40&&w[a]>.6)a++;while(z>N-41&&w[z]>.6)z--;
    return [[a,l1[0]-1],[l1[1]+1,l2[0]-1],[l2[1]+1,z]].map(([p,q])=>[p/N,(q+1)/N]);
  };
  const x=scan(0),y=scan(1);if(!x||!y)return null;
  /* un cielo blanco pegado a la línea la hace parecer más gruesa. Como la grilla es pareja, vale la medida más ancha de las dos */
  const m=x.map(([p,q],i)=>[Math.min(p,y[i][0]),Math.max(q,y[i][1])]);return {x:m,y:m};
}
function cutPlate(file,plate){
  const g=cells(file);if(!g)throw new Error('no encuentro las líneas blancas que separan las 9 fotos');
  const {width:W,height:H}=JSON.parse(execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','json',file])).streams[0];
  /* una sola pasada de ffmpeg: parte la plancha en 9 y guarda las 9 caras */
  const cut=[],maps=[],outs=[];
  plate.cas.forEach((c,i)=>{
    const [x0,x1]=g.x[i%3],[y0,y1]=g.y[i/3|0],w=(x1-x0)*W,h=(y1-y0)*H;
    /* se cierra un poco el cuadro sobre la cara: 84% del ancho, centrado, y casi desde arriba */
    const s=Math.round(Math.min(w,h)*.84),x=Math.round(x0*W+(w-s)/2),y=Math.round(y0*H+(h-s)*.3),out=outFor(c.folder,c.slug);
    cut.push(`[a${i}]crop=${s}:${s}:${x}:${y},scale=384:384:flags=lanczos[b${i}]`);maps.push('-map',`[b${i}]`,...webp,out);outs.push(out);
  });
  ff(['-i',file,'-filter_complex',`[0:v]split=9${outs.map((_,i)=>`[a${i}]`).join('')};${cut.join(';')}`,...maps]);
  return outs.reduce((n,f)=>n+fs.statSync(f).size,0);
}

try{execFileSync('ffmpeg',['-version'],{stdio:'ignore'})}catch(e){console.error('No encuentro ffmpeg. Instalalo (por ejemplo con scoop install ffmpeg) y probá de nuevo.');process.exit(1)}
if(!fs.existsSync(src)){fs.mkdirSync(src,{recursive:true});console.log(`Creé ${path.relative(root,src)}: poné ahí las imágenes y volvé a correr el script.`);process.exit(0)}
const files=fs.readdirSync(src).filter(f=>/\.(png|jpe?g|webp)$/i.test(f));
if(!files.length){console.log(`No hay imágenes en ${path.relative(root,src)||src}.`);process.exit(0)}

const done=path.join(src,'hechas');let ok=0,bad=0;
for(const f of files){
  const t=target(f),from=path.join(src,f);if(t.err){console.log(`✗ ${f}: ${t.err}`);bad++;continue}
  try{
    if(t.plate){
      const size=cutPlate(from,t.plate);
      console.log(`✓ ${f} → 9 rostros: ${t.plate.cas.map(c=>c.folder+'/'+c.slug).join(', ')} (${Math.round(size/1024)} KB)`);
    }else{
      const small=face.has(t.folder+'/'+t.slug),[w,h]=small?[384,384]:t.folder==='sospechosos'?[512,512]:[1600,900],out=outFor(t.folder,t.slug);
      ff(['-i',from,'-vf',`scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}`,...webp,out]);
      console.log(`✓ ${f} → img/${t.folder}/${t.slug}.webp (${kb(out)})`);
    }
  }catch(e){console.log(`✗ ${f}: ${e.message.split('\n')[0]}`);bad++;continue}
  fs.mkdirSync(done,{recursive:true});fs.renameSync(from,path.join(done,f));ok++;
}
console.log(`\n${ok} lista${ok===1?'':'s'}${bad?`, ${bad} con problemas`:''}.`);
