/* Lee del index.html los datos que necesitan las herramientas (ciudades, lugares, terminales, sospechosos)
   sin ejecutar el juego: extrae los bloques de código por nombre y los evalúa aparte. */
const fs=require('fs'),path=require('path');
module.exports=function(){
  const h=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
  const js=h.split('<script>').pop().split('</script>')[0];
  const grab=(re,name)=>{const m=js.match(re);if(!m)throw new Error('No encontré '+name+' en index.html');return m[0]};
  const src=[
    'const H24=[0,24];',
    grab(/const C=\{[\s\S]*?\n\};/,'C'),
    grab(/const BANK=.*;/,'BANK'),grab(/const KEYS=.*;/,'KEYS'),
    grab(/const FERRY=\{[\s\S]*?\n\};/,'FERRY'),
    grab(/const TR=.*;/,'TR'),grab(/const SUS=\[[\s\S]*?\]\.map\([^\n]*;/,'SUS'),
    grab(/const ISL=.*;/,'ISL'),grab(/const landOf=.*;/,'landOf'),grab(/const noGround=.*;/,'noGround'),
    grab(/const dist=.*;/,'dist'),
    grab(/const kindOf=[\s\S]*?'monumento';/,'kindOf'),
    grab(/\/\* IMG-START \*\/[\s\S]*?\/\* IMG-END \*\//,'bloque de imágenes'),
    grab(/const VIA=[\s\S]*?const arrivalKind=.*;/,'bloque de viajes'),
    (js.match(/\/\* SUS-START \*\/[\s\S]*?\/\* SUS-END \*\//)||[''])[0],
    'return {C,BANK,KEYS,FERRY,TR,SUS,ISL,noGround,dist,kindOf,slug,imgSlug,placeImg,witSlug,witImg,cajero,CAJ,termName,arrivalKind,legsFor,TERMN,SUSIMG:typeof SUSIMG==="undefined"?null:SUSIMG};'
  ].join('\n');
  const d=new Function(src)();
  /* terminales a las que se puede llegar a cada ciudad, según los transportes que ofrece el tablero */
  d.arrivals=k=>{const s=new Set();
    for(const a of d.KEYS){if(a===k)continue;const dd=d.dist(a,k),isl=d.noGround(a,k),L=[];
      if(dd>250)L.push('Vuelo directo');if(!isl&&dd<=2000)L.push('Tren de día');if(!isl&&dd<=2600)L.push('Autobús');
      (d.FERRY[a+'-'+k]||d.FERRY[k+'-'+a]||[]).forEach(f=>L.push(f.l));
      L.forEach(l=>s.add(d.arrivalKind(a,k,l)))}
    return[...s]};
  return d;
};
