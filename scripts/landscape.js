// Build the landscape once, keeping the pages static and self-contained.
function landscape(name, sky, sun, colors, seed) {
  function rnd() {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const wide = name === 'mountains';
  const w = wide ? 1600 : 680;
  const offset = w - 680;
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 400">
  <defs>
  <filter id="grain"><feTurbulence baseFrequency=".52" numOctaves="3" stitchTiles="stitch"/></filter>
  <path id="pine" d="M0 0L-4 15 -2 14 -9 25 -4 23 -13 36 -8 34 -17 47 -10 45 -22 59 -13 56 -25 70 -12 65 -28 81 -3 75 -2 95 2 95 3 75 27 81 12 66 24 69 11 55 21 59 9 44 17 47 7 33 13 36 4 22 9 24 2 13 5 16Z"/>
  <linearGradient id="mist"><stop stop-color="${sky}"/><stop offset=".95" stop-color="${sky}" stop-opacity="0"/></linearGradient>
  </defs><path fill="${sky}" d="M0 0H${w}V400H0Z"/>`;
  function path(d,fill) {svg += `<path fill="${fill}" d="${d}"/>`;}
  const sx = offset + (wide ? 215 : 300);
  svg += `<circle cx="${sx}" cy="124" r="${wide ? 54 : 70}" fill="${sun}"/>`;
  for (let i=0; i<6; i++) {
    const x = sx - 225 + rnd()*128, y = 75 + rnd()*64;
    svg += `<path transform="translate(${x|0} ${y|0}) scale(${(.45+rnd()*.65).toFixed(2)}) rotate(-12)" d="M-12 -4Q-5 -5 0 0Q6 -5 14 -3Q6 -3 0 4Q-5 -2 -12 -4" fill="${colors[3]}"/>`;
  }
  function pine(x,y,h,fill) {
    svg += `<use href="#pine" fill="${fill}" transform="translate(${x|0} ${(y-h)|0}) scale(${(h/95).toFixed(2)})"/>`;
  }
  // Subdivide the ridge lines with progressively finer, seeded variations.
  function ridge(points,fill,base,trees=0) {
    let pts = points.map(([x,y]) => [offset+x,y]);
    for(let step=0;step<6;step++){
      const more = [];
      for(let j=1;j<pts.length;j++){
        const [x,y]=pts[j-1], [u,v]=pts[j];
        more.push([x,y],[(x+u)/2,(y+v)/2+(rnd()-.5)*Math.sqrt(u-x)*1.85]);
      }
      pts = [...more,pts.at(-1)];
    }
    path('M'+pts.map(([x,y])=>Math.round(x)+','+Math.round(y)).join(' ')+'V'+base+'H'+pts[0][0]+'Z',fill);
    if(trees) for(const [x,y] of pts) if(x>0 && rnd()<.34) pine(x,y+3,4+rnd()*trees,fill);
  }
  ridge([[-940,343],[-690,306],[-350,288],[-215,228],[-136,234],[-66,194],[20,219],[112,152],[172,199],[243,171],[329,100],[396,151],[440,129],[562,181],[680,84]],colors[0],309);
  ridge([[-940,390],[-360,343],[-146,266],[0,240],[120,277],[259,214],[342,190],[424,132],[521,206],[680,155]],colors[1],310);
  ridge([[-940,360],[-620,379],[-310,318],[-120,276],[-33,254],[57,282],[134,303],[291,258],[378,239],[439,250],[583,151],[680,125]],colors[2],312,10);
  path('M0 309H'+w+'V400H0Z',sky);
  for(let i=0;i<95;i++){
    let x=(rnd()*w)|0, y=(310+rnd()*90)|0;
    path('M'+x+' '+y+'l'+(20+rnd()*130|0)+' 1h-32Z',colors[1]);
  }
  ridge([[-940,313],[-770,288],[-550,364],[-276,295],[-165,312],[-60,339],[25,350]],colors[2],352,12);
  ridge([[136,343],[289,305],[422,278],[509,280],[594,241],[680,186]],colors[3],346,20);
  if(name !== 'lake'){
    const x=offset + 412;
    svg+=`<g transform="translate(${x} 278)"><path d="M-34 0V-26L-13 -48 8 -26V0Z" fill="#fbe1b6"/><path d="M8 0V-26H52V0ZM-20 0V-19H-8V0Z" fill="#653e2c"/><path d="M34 -45V-59H42V-45" fill="#563a30"/><path d="M-44 -24L-14 -54H35L63 -24H9L-14 -46 -35 -24Z" fill="#ae4529"/><path d="M17 -20H27V-9H17ZM35 -20H45V-9H35Z" fill="#ffcd7b"/><path d="M38 -62Q17 -71 28 -84T5 -100" fill="none" stroke="#fff9de" stroke-width="4" opacity=".65"/></g>`;
    pine(x-50,290,72,colors[3]);
    pine(x+84,288,101,colors[3]);
  }
  ridge([[302,398],[409,357],[496,327],[565,313],[680,267]],colors[4],410,36);
  for(let i=0;i<21;i++){
    const x = 540 + rnd()*163;
    pine(offset+x,345-(x-540)*.33,30+(x-540)*rnd()*1.5,colors[4]);
  }
  if(wide) {
    path('M0 0H995V397H0Z','url(#mist)');
    ridge([[-940,333],[-841,372],[-638,393],[-288,411]],colors[3],410,20);
    for(let i=0;i<16;i++)pine(rnd()*130,390,25+rnd()*85,colors[3]);
  }
  return svg + '<path d="M0 0H'+w+'V400H0Z" filter="url(#grain)" opacity=".2" style="mix-blend-mode:multiply"/></svg>';
}
hexo.extend.generator.register('landscapes', () => {
  const green = ['#cacdb6','#98afa0','#668c7c','#365f54','#193f39'];
  return [
    ['mountains','#efeee3','#db7147',green,37],
    ['hills','#f9e3bb','#df713b',['#e9be89','#ca9261','#b26e46','#804732','#452e26'],86],
    ['cabin','#e4eadf','#db804c',green,98],
    ['lake','#f2e4cf','#e98953',['#c1c7cb','#939fad','#697f92','#3f586a','#1e3548'],70]
  ].map(args=>({path:args[0]+'.svg',data:landscape(...args)}));
});
