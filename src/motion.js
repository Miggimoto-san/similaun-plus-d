// Everything that moves for fun: the icons under the mouse and the jelly logo.

// ---------- icons ----------
// An icon is cut into its strokes (0, 1, 2 ... in the order of ICONS). Each entry: strokes ('*' = all together), turning point, pictures of the movement, time, delay.
// Every movement ends in the normal shape, so the icon can simply change back afterwards.
const MOVES=(()=>{
  const t=(...f)=>f.map(x=>({transform:x||'none'})), O='12 12';
  const draw=[{strokeDashoffset:1.01,opacity:0},{opacity:1,offset:.1},{strokeDashoffset:0,opacity:1}];
  const flash=[{strokeDashoffset:1.01,opacity:0},{opacity:1,offset:.1},{strokeDashoffset:0,opacity:1,offset:.6},{strokeDashoffset:0,opacity:0}];
  const blink=[{opacity:0},{opacity:1},{opacity:1},{opacity:0}];
  return{
    bolt:[['*',O,t('','translateY(-3px) scale(1.15) rotate(-8deg)','translateY(1px) rotate(4deg)',''),650]],
    author:[[[0],O,t('','rotate(-8deg) scale(1.06)','rotate(5deg)',''),800],[[1,2],O,t('','translateY(-2.5px)','translateY(1px)',''),700,80],[[3,4],O,t('','translateX(3px)','translateX(-1px)',''),700,160]],
    panel:[[[1],O,t('','translateX(-4px)','translateX(1.5px)',''),800],[[0],O,t('','scaleX(1.06)','scaleX(.97)',''),800]],
    gear:[[[0],O,t('','rotate(225deg)','rotate(180deg)'),900],[[1],O,t('','scale(.55)','scale(1.25)',''),900]],
    sun:[[[1,2,3,4,5,6,7,8],O,t('','rotate(90deg) scale(1.15)','rotate(90deg)'),900],[[0],O,t('','scale(.7)','scale(1.15)',''),900]],
    moon:[['*','12 12',t('','rotate(-28deg)','rotate(16deg)','rotate(-6deg)',''),1000]],
    half:[['*',O,t('','rotate(180deg)','rotate(360deg)'),1000]],
    small:[['*','12 18',t('','scale(.6)','scale(1.1)',''),600]],medium:[['*','12 19',t('','scaleY(.75)','scaleY(1.12)',''),600]],large:[['*','12 21',t('','scale(.75)','scale(1.12)',''),700]],
    wave:[['*',O,t('','translateX(-4px) scaleY(1.3)','translateX(4px) scaleY(.6)',''),900]],
    chip:[[[0],O,t('','scale(.8)','scale(1.1)',''),700],[[1,2],O,t('','translateY(-1.5px)','',''),700],[[3,4],O,t('','translateY(1.5px)','',''),700],[[5,6],O,t('','translateX(-1.5px)','',''),700],[[7,8],O,t('','translateX(1.5px)','',''),700]],
    plus:[['*',O,t('','rotate(200deg) scale(1.25)','rotate(360deg)'),700]],
    chat:[['*','5 20',t('','rotate(-7deg) scale(1.06)','rotate(4deg)',''),900],['a',O,blink,800],['b',O,blink,800,140],['c',O,blink,800,280]],
    trash:[[[0,4],'20 7',t('','translateY(-1px) rotate(24deg)','translateY(-1px) rotate(20deg)','rotate(-3deg)',''),800],[[1,2,3],'12 20',t('','','scaleY(.92)',''),800]],
    user:[[[1],'12 12',t('','rotate(-16deg)','rotate(16deg)','rotate(-6deg)',''),900],[[0],'12 21',t('','scaleY(1.12)',''),900]],
    list:[0,1,2].map(i=>[[i],O,draw,450,i*150]).concat([3,4,5].map(i=>[[i],O,t('','translateX(-2px)',''),350,(i-3)*150])),
    cloud:[['*',O,t('','translateX(3px)','translate(-3px,-1px)','translateX(1px)',''),1200]],
    power:[[[0],O,t('','translateY(4px)','translateY(-1px)',''),600],[[1],O,draw,600,200]],
    clip:[['*','16 4',t('','rotate(-24deg)','rotate(18deg)','rotate(-10deg)','rotate(5deg)',''),1000]],
    globe:[[[2],O,t('','scaleX(0)','scaleX(-1)','scaleX(0)','scaleX(1)','scaleX(0)','scaleX(-1)'),1200,0,'linear']],
    shield:[[[0],O,t('','scale(.86)','scale(1.08)',''),700],[[1],O,draw,450,250]],
    send:[['*',O,[{transform:'none',easing:'ease-in'},{transform:'translateY(-25px)',offset:.45},{transform:'translateY(25px)',offset:.4501,easing:'ease-out'},{transform:'none'}],750]],
    stop:[['*',O,t('','scale(.7)','scale(1.12)','scale(.9)',''),800]],
    copy:[[[0],O,t('','translate(-5px,-5px)',''),700]],
    doc:[[[2],O,draw,400,50],[[3],O,draw,350,420]],
    pdf:[[[2,3],O,t('','translateY(-3px)','translateY(2.5px)','translateY(-1px)',''),800]],
    html:[[[2],O,t('','translateX(-2.5px)','translateX(1px)',''),700],[[3],O,t('','translateX(2.5px)','translateX(-1px)',''),700]],
    translate:[[[0,1,2,3],'8 8',t('','translate(8px,7px) scale(.8)','translate(8px,7px) scale(.8)',''),1100],[[4,5],'17 16',t('','translate(-8px,-8px) scale(.8)','translate(-8px,-8px) scale(.8)',''),1100]],
    translateBack:[[[0,1,2,3],'8 14',t('','translateY(-3px) rotate(-8deg)','',''),800],[[4,5],'16 21',t('','','translateY(-4px) rotate(10deg)',''),800]],
    spark:[[[0],'11 12',t('','rotate(90deg) scale(.6)','rotate(180deg) scale(1.1)','rotate(180deg)'),900],[[1,2],'19 5',t('','scale(0)','scale(1.6)','scale(.6)',''),900]],
    mail:[[[1],'12 7',t('','scaleY(-.8)','scaleY(-.8)',''),900]],
    check:[['*',O,draw,500]],
    x:[[[0],O,draw,260],[[1],O,draw,260,220]],
    save:[[[1],O,t('','translateX(3px)','translateX(-1.5px)',''),700],[[2],'12 20',t('','scaleY(.15)','scaleY(.15)',''),800]],
    link:[[[0],O,t('','translate(3px,-3px)','translate(-1px,1px)',''),700],[[1],O,t('','translate(-3px,3px)','translate(1px,-1px)',''),700]],
    unlink:[[[0],O,t('','translate(2.5px,-2.5px) rotate(12deg)','translate(2.5px,-2.5px) rotate(12deg)',''),1000],[[1],O,t('','translate(-2.5px,2.5px) rotate(12deg)','translate(-2.5px,2.5px) rotate(12deg)',''),1000],[[2],O,draw,400]],
    search:[['*',O,t('','translate(-3px,-2px)','translate(1px,-4px)','translate(3px,0)','translate(0,2px)',''),1000]],
    image:[['a','16 9',[{transform:'translateY(11px) scale(1.5)'},{transform:'translateY(0) scale(1.5)',offset:.65},{transform:'scale(1.5)',offset:.8},{transform:'none'}],1300,0,'ease-out']],
    slides:[['a',O,flash,1200],['b',O,flash,1200,130],['c',O,flash,1200,260]],
    sheet:[[[1],O,draw,350],[[2],O,draw,350,180],[[3],O,draw,350,360]],
    download:[[[0,1],O,[{transform:'translateY(-12px)',opacity:0},{transform:'translateY(1.5px)',opacity:1},{transform:'translateY(-2px)'},{transform:'none'}],750],[[2],O,t('','translateY(1.5px)','',''),750]],
    upload:[[[0,1],O,[{transform:'none'},{transform:'translateY(2px)'},{transform:'translateY(-9px)',opacity:0},{transform:'translateY(6px)',opacity:0},{transform:'none',opacity:1}],900]],
    folder:[['*','12 19',t('','skewX(-14deg) scaleY(.82)','skewX(-14deg) scaleY(.82)','skewX(3deg)',''),800]],
    clock:[[[1],O,t('','rotate(360deg)'),900,0,'ease-in-out']],
    star:[['*','12 12.5',t('','rotate(-20deg) scale(.8)','rotate(90deg) scale(1.2)','rotate(72deg)'),800]],
    grid:[[0,'7.5 7.5'],[1,'16.5 7.5'],[3,'16.5 16.5'],[2,'7.5 16.5']].map(([i,at],n)=>[[i],at,t('','scale(.3)','scale(1.12)',''),500,n*110]),
    back:[[[1],O,t('','translateX(-3.5px)','translateX(1px)',''),600],[[0],'19 12',t('','scaleX(1.25)','scaleX(.92)',''),600]],
    gauge:[[[1],'12 14',t('','rotate(-95deg)','rotate(35deg)','rotate(-12deg)',''),1200]],
    inbox:[['a',O,[{transform:'translateY(-9px)',opacity:0},{transform:'translateY(0)',opacity:1,offset:.5},{transform:'translateY(1px)',opacity:1,offset:.75},{transform:'translateY(3px)',opacity:0}],900],[[1],O,t('','','translateY(1.5px)',''),900]],
    tag:[['*','8.5 8.5',t('','rotate(28deg)','rotate(-20deg)','rotate(10deg)',''),900]],
    people:[[[0,1],O,t('','translateY(-2.5px)','',''),800],[[2,3],O,t('','','translateY(-2.5px)',''),800]],
    info:[[[2],O,t('','translateY(-2.5px)','','translateY(-1px)',''),700],[[1],'12 16',t('','scaleY(.6)','scaleY(1.1)',''),700]],
    flag:[['*','5 12',t('','skewY(-12deg) scaleX(.9)','skewY(9deg)','skewY(-5deg) scaleX(.95)',''),1000]],
    later:[[[4],'12 16',t('','rotate(360deg)'),900],[[2,3],O,t('','translateY(-1.5px)','',''),500]],
    mails:[[[2],O,t('','translate(-3px,3px)','translate(1.5px,-1.5px)',''),800],[[0,1],O,t('','translate(2px,-1px)','',''),800]],
    archive:[[[0],'3 9',t('','translateY(-1px) rotate(-16deg)','translateY(-1px) rotate(-16deg)','rotate(1deg)',''),900],[[2],O,draw,350,500]],
    spam:[['*',O,t('','translateX(-2.5px)','translateX(2.5px)','translateX(-2px)','translateX(2px)','translateX(-1px)',''),550]],
    bag:[[[1],'12 8',t('','translateY(-2.5px)','',''),700],[[0],'12 21',t('','scaleY(1.05)','scaleY(.88)',''),700]],
    pen:[['*',O,t('','translate(-1px,1px) rotate(-8deg)','translate(2px,0) rotate(6deg)','translate(4px,1px) rotate(-6deg)',''),1000],['a',O,flash,1100,100]],
    up:[['*',O,t('','translateY(-5px)','translateY(1px)',''),500]], down:[['*',O,t('','translateY(5px)','translateY(-1px)',''),500]],
    left:[['*',O,t('','translateX(-5px)','translateX(1px)',''),500]], right:[['*',O,t('','translateX(5px)','translateX(-1px)',''),500]],
    more:[0,1,2].map(i=>[[i],O,t('','translateY(-4px)','translateY(1px)',''),500,i*110]),
    renew:[['*',O,t('','rotate(380deg)','rotate(360deg)'),900]],
  };
})();
// Small additions that are only there while the icon moves. The sun replaces the dot in the picture icon.
const EXTRA={
  chat:'<path data-x="a" opacity="0" d="M9 12h.01"/><path data-x="b" opacity="0" d="M13 12h.01"/><path data-x="c" opacity="0" d="M17 12h.01"/>',
  image:'<clipPath id="ID"><path d="M3 5H21V15.500L16 11.800 13 14.500 8 9.500 3 14.500Z"/></clipPath><g clip-path="url(#ID)"><circle data-x="a" cx="16" cy="9" r="1.500" fill="currentColor" stroke="none"/></g>',
  slides:'<path data-x="a" opacity="0" d="M8 12.500V10"/><path data-x="b" opacity="0" d="M12 12.500V8.500"/><path data-x="c" opacity="0" d="M16 12.500V7"/>',
  inbox:'<path data-x="a" opacity="0" d="M12 2v6M9.500 6L12 8.500 14.500 6"/>',
  pen:'<path data-x="a" opacity="0" d="M9 21.500h11"/>',
};
(()=>{
  let number=0;
  const exact=['translate','send','download','upload','inbox','image']; // these movements have to end exactly at the edge or on another stroke
  // Wider swings: 45 % more for every shift and for every turn that is not a (half) circle.
  const wider=f=>f.transform?{...f,transform:f.transform.replace(/(-?[\d.]+)(px|deg)/g,(all,n,unit)=>unit==='deg'&&Math.abs(n)>60?all:(+n*1.45).toFixed(2)+unit)}:f;
  function play(b){
    if(localStorage.moving==='off'||b.querySelector(':scope>svg.live'))return;
    let name=b.dataset.icon;const moves=MOVES[name==='translate'&&/English/.test(b.textContent)?'translateBack':name],look=getComputedStyle(b,'::before');if(!moves||!look.width.endsWith('px'))return;
    const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),strokes=ICONS[name].split(/(?=M)/);s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','live');s.setAttribute('aria-hidden','true');
    for(const k of ['width','height','marginTop','marginRight','marginBottom','marginLeft','verticalAlign','order','alignSelf'])s.style[k]=look[k];s.style.color=look.backgroundColor;
    if(name==='image')strokes.pop();if(name==='send')s.style.overflow='hidden'; // its arrow leaves at the top and comes back from below
    s.innerHTML='<g>'+strokes.map(d=>'<path d="'+d+'"/>').join('')+'</g>'+(EXTRA[name]||'').replaceAll('ID','motion'+(++number));
    const all=s.firstChild,running=[];b.prepend(s);
    for(const [what,at,frames,ms,delay=0,easing='ease-in-out'] of moves){
      const parts=what==='*'?[all]:Array.isArray(what)?what.map(i=>all.children[i]):[s.querySelector('[data-x='+what+']')];
      for(const p of parts){p.style.transformOrigin=at.split(' ').map(n=>n+'px').join(' ');if(frames[0].strokeDashoffset){p.setAttribute('pathLength','1');p.style.strokeDasharray='1 2'}
        running.push(p.animate(exact.includes(name)?frames:frames.map(wider),{duration:ms*1.25,delay:delay*1.25,easing,fill:'both'}).finished)}}
    // The whole icon jumps up towards you, and a small button gives way like a soft key.
    const longest=Math.max(...moves.map(m=>m[3]+(m[4]||0)))*1.25;
    running.push(s.animate([{transform:'none'},{transform:'scale(1.5)',offset:.22,easing:'ease-in-out'},{transform:'scale(1.35)',offset:.75,easing:'ease-in'},{transform:'scale(.9)',offset:.92},{transform:'none'}],{duration:longest,easing:'cubic-bezier(.3,1.6,.5,1)'}).finished);
    if(b.offsetWidth<240)b.animate([{scale:1},{scale:'1.06 .94'},{scale:'.97 1.05'},{scale:'1.02 .98'},{scale:1}],{duration:480,easing:'ease-out'});
    const watch=new MutationObserver(()=>{s.remove();watch.disconnect()});watch.observe(b,{attributes:true,attributeFilter:['data-icon']}); // for example Send turning into Stop
    Promise.allSettled(running).then(()=>{s.remove();watch.disconnect()});
  }
  const target=n=>{const c=n.closest&&n.closest('button,a,[role=button]');return !c||c.classList.contains('mopen')?null:c.matches('[data-icon]')?c:c.querySelector('[data-icon]')};
  document.addEventListener('pointerover',e=>{const c=e.target.closest&&e.target.closest('button,a,[role=button]');if(!c||c.contains(e.relatedTarget))return;const b=target(e.target);if(b)play(b)});
})();

// ---------- the clown: a cheerful pixel jester who dances in the show and waves in the game ----------
const clown=(()=>{
  const PAL={k:'#20232b',w:'#fbf4e8',d:'#ddd0bd',r:'#e8846f',o:'#cfa24c',y:'#f2d27c',g:'#2f7d76',b:'#4a5263',v:'#6b7486',p:'#f4bba9'}; // Similaun+D: calm and friendly, ivory face, teal and gold suit, anthracite hat with gold bells
  const BODY=['....yy..............yy....','...yyyy............yyyy...','....yyk............kyy....','.....kvk..........kbk.....','.....kvvk........kbbk.....','......kvvk......kbbk......','......kvvvk....kbbbk......','.....kvvvvvkkkkbbbbbk.....','.....kvvvvvvvbbbbbbbk.....','....kkyykyykyykyykyykk....','.....kwwwwwwwwwwwwwwk.....','.....kwwkkwwwwwwkkwwk.....','.....kwkwwkwwwwkwwkwk.....','.....kwwwwwwrrwwwwwwk.....','.....kppwwwrrrrwwwppk.....','.....kppwwwwrrwwwwppk.....','.....kwwwwwwwwwwwwwwk.....','.....kwkwwwwwwwwwwkwk.....','.....kwwkwwwwwwwwkwwk.....','.....kwwwkkkkkkkkwwwk.....','......kwwwwwwwwwwwwk......','.......kkwwwwwwwwkk.......','....kwwddwwddwwddwwddk....','.....kgggggggoooooook.....','....kggggggggooooooook....','....kgggwggggoooowoook....','....kggggggggooooooook....','.....kgggggggoooooook.....','......kkkkkkkkkkkkkk......','.......kbbbk..kbbbk.......','.......kbbbk..kbbbk.......','......kbbbbk..kbbbbk......','.....kbbbbbk..kbbbbbk.....'];
  // A clear thumbs up: the thumb points up at the side, the closed fingers lie across the fist.
  const THUMB=['.kk.....','kwwk....','kwwk....','kwwkkkk.','kwwwwwwk','kwwddddk','kwwwwwwk','kwwddddk','kwwwwwwk','.kkkkkk.','..kook..','...kook.'];
  const HAND=['.k.k.k.k.','kwkwkwkwk','kwkwkwkwk','kwwwwwwwk','kwwwwwwwk','.kwwwwwk.'],ARM=Array.from({length:16},(_,i)=>i<6?'..kook..':i<11?'.kook...':'kook....');
  const cache={};
  function put(x,rows,ox,oy,flip){rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(ch!=='.'){x.fillStyle=PAL[ch];x.fillRect(ox+(flip?r.length-1-i:i),oy+y,1,1)}}))}
  // Poses: 'thumbs' (both thumbs up), 'wave' and 'wave2' (the right hand waves, in two pictures),
  // 'down' (both thumbs down) and 'up' (both arms up, cheering)
  function art(pose){
    if(cache[pose])return cache[pose];const c=document.createElement('canvas');c.width=33;c.height=33;const x=c.getContext('2d');
    put(x,BODY,3,0);const flipV=r=>r.slice().reverse();
    if(pose==='up'){put(x,ARM,1,9,true);put(x,HAND,0,3,true);put(x,ARM,24,9);put(x,HAND,24,3)}
    else if(pose==='down'){put(x,flipV(THUMB),0,14);put(x,flipV(THUMB),24,14,true)}
    else{put(x,THUMB,0,14);if(pose==='thumbs')put(x,THUMB,24,14,true);else{put(x,ARM,24,9);put(x,HAND,pose==='wave2'?24:23,3)}}
    return cache[pose]=c}
  return{art,url:pose=>art(pose).toDataURL()};
})();

// ---------- the logo's colours (Similaun+D) ----------
// Twelve designs for the logo, the original rainbow among them. At every start, and at every third click, the logo moves on to the next one.
// Each design is a list of colours from top to bottom; the logo is cut into that many equal bands.
const LOGO=(()=>{
  const THEMES=[
    {name:'Original',c:['#ff3b47','#ff9a1f','#ffe81f','#2bd45a','#3d8bff','#b45cff']},
    {name:'Gold and anthracite',c:['#fff0c4','#f3d58a','#dcb65f','#a9adb7']},
    {name:'Two colours: glacier and gold',c:['#9fe6df','#e9c46a']},
    {name:'Greyscale',c:['#f4f4f6','#c9cad1','#9a9ca6','#6d6f79']},
    {name:'Four colours',c:['#5cc4bb','#f0b13c','#ff7a6b','#9d8cff']},
    {name:'Ice',c:['#ffffff','#d6f1ff','#8fd0ff','#4c9be8']},
    {name:'Alpenglow',c:['#ffd6a5','#ff9e7a','#e8677c','#a45ba8']},
    {name:'Two colours: South Tyrol',c:['#ffffff','#e1343f']},
    {name:'Emerald and gold',c:['#f3d27a','#c9a34a','#3fbf8f','#1f8a66']},
    {name:'Night neon',c:['#ff4fd8','#39e6ff']},
    {name:'Silver',c:['#ffffff','#dfe3ea','#b4bac6','#8a909c','#b4bac6']},
    {name:'Champagne',c:['#fff4dc','#f1d7a6','#d8b27a']}];
  const svg=document.querySelector('.brand svg'),grad=svg&&svg.querySelector('#pride');
  const six=[];let index=0;
  function apply(i){
    index=(i+THEMES.length)%THEMES.length;const c=THEMES[index].c,n=c.length;
    if(grad)grad.innerHTML=c.map((col,k)=>'<stop offset="'+(k/n).toFixed(4)+'" stop-color="'+col+'"/><stop offset="'+((k+1)/n).toFixed(4)+'" stop-color="'+col+'"/>').join('');
    six.splice(0,six.length,...Array.from({length:6},(_,k)=>c[k%n])); // the show and the drops always pick from six colours
    document.querySelector('.brand')?.setAttribute('data-theme',THEMES[index].name);
    try{localStorage.logoTheme=index}catch{}
  }
  // A new start shows the next design after the one seen last time.
  let last=-1;try{last=parseInt(localStorage.logoTheme,10);if(isNaN(last))last=-1}catch{}
  apply(last+1);
  let clicks=0;
  return{six,get index(){return index},get name(){return THEMES[index].name},count:THEMES.length,
    next(){apply(index+1)},colors:i=>THEMES[((i%THEMES.length)+THEMES.length)%THEMES.length].c,nameOf:i=>THEMES[((i%THEMES.length)+THEMES.length)%THEMES.length].name.replace(/^Two colours: /,''),
    click(){if(++clicks%3===0){apply(index+1);return true}return false}};
})();

// ---------- the logo ----------
// A click on the logo turns it into pixel jelly for a few seconds. Each letter is a block on springs that also pulls its neighbours.
const jelly=(()=>{
  const brand=document.querySelector('.brand'),svg=brand.querySelector('svg'),P=2.5,UP=14,EDGES=[0,39,55,97,113,145,188,225,266]; // P: size of one jelly pixel; EDGES: borders between the letters
  let art=null,made=0,on=false,letters=[],drops=[],canvas,g,last=0,shown=0,time=0;
  const units=()=>svg.viewBox.baseVal.width; // 266, or 302 with the plus
  const picture=(fill,w,h,from=svg)=>new Promise((ok,no)=>{
    const s=from.cloneNode(true),b=s.querySelector('g'),i=new Image();s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width',w);s.setAttribute('height',h);
    if(fill){b.setAttribute('fill','url(#pride)');b.setAttribute('fill-rule','evenodd');b.setAttribute('stroke','none')}else b.setAttribute('stroke-width','3.8');
    i.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(i,0,0,w,h);ok(x.getImageData(0,0,w,h))};i.onerror=no;i.src='data:image/svg+xml,'+encodeURIComponent(new XMLSerializer().serializeToString(s))});
  // Coarse pixels without soft edges: bright rim, see-through chequered body, white glints.
  async function draw(w,h,from){
    const body=await picture(true,w,h,from),rim=await picture(false,w,h,from),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),o=x.createImageData(w,h),edge=(a,b)=>a>=0&&b>=0&&a<w&&b<h&&rim.data[(b*w+a)*4+3]>105;
    for(let b=0;b<h;b++)for(let a=0;a<w;a++){const n=(b*w+a)*4,r=edge(a,b),f=body.data[n+3]>127;if(!r&&!f)continue;const from=r?rim.data:body.data,glint=!r&&(edge(a-1,b)&&edge(a,b-1));
      for(let k=0;k<3;k++)o.data[n+k]=glint?255:from[n+k];o.data[n+3]=glint?235:r?225:(a+b)%2?105:45}
    x.putImageData(o,0,0);return c}
  function step(){ // 120 steps a second
    letters.forEach((l,i)=>{const near=[letters[i-1],letters[i+1]].filter(Boolean);let a=-190*l.s-1.7*l.sv,b=-130*l.k-1.5*l.kv;for(const n of near){a+=70*(n.s-l.s);b+=55*(n.k-l.k)}l.sa=a;l.ka=b});
    for(const l of letters){l.sv+=l.sa/120;l.s=Math.max(-.5,Math.min(.45,l.s+l.sv/120));l.kv+=l.ka/120;l.k+=l.kv/120}
    for(const d of drops){d.vy+=230/120;d.x+=d.vx/120;d.y+=d.vy/120;if(d.y>d.floor&&d.vy>0){d.y=d.floor;d.vy*=-.45;d.vx*=.5;d.hits++}}drops=drops.filter(d=>d.hits<3)}
  function paint(){
    g.clearRect(0,0,canvas.width,canvas.height);
    for(const l of letters){const wide=Math.max(3,Math.round(l.w*(1-.55*l.s))),tall=art.height*(1+l.s),ripple=Math.min(2.2,Math.abs(l.s)*9+Math.abs(l.k)*.35);
      for(let y=0;y<tall;y++){const v=y/tall,row=Math.min(art.height-1,Math.floor((1-v)*art.height)),push=Math.round(l.k*v*v+Math.sin(v*7-time*17+l.x*.05)*ripple*v);
        g.drawImage(art,l.x,row,l.w,1,l.left+Math.round((l.w-wide)/2)+push,l.base-y,wide,1)}}
    for(const d of drops){g.fillStyle=d.color;g.fillRect(Math.round(d.x),Math.round(d.y),d.size,d.vy>60?d.size+1:d.size)}}
  function frame(now){
    const dt=Math.min(.05,(now-last)/1000);last=now;time+=dt;for(let i=Math.round(dt*120);i>0;i--)step();
    if(now-shown>42){shown=now;paint()} // about 24 pictures a second, like an old home computer
    if(drops.length||letters.some(l=>Math.abs(l.s)>.012||Math.abs(l.sv)>.12||Math.abs(l.k)>.35||Math.abs(l.kv)>3))requestAnimationFrame(frame);else stop()}
  function stop(){on=false;drops=[];brand.classList.remove('jelly');canvas.remove()}
  async function poke(at){
    const box=brand.getBoundingClientRect(),logo=svg.getBoundingClientRect(),w=Math.round(logo.width/P),h=Math.round(logo.height/P);
    const key=w+'/'+units()+'/'+LOGO.index;if(made!==key){art=await draw(w,h);made=key;if(on)stop()}
    const left=Math.round((logo.left-box.left)/P),base=Math.round((logo.top-box.top+UP)/P)+h-1;
    if(!on){canvas=el('canvas');canvas.width=Math.ceil(box.width/P);canvas.height=Math.ceil((box.height+UP+12)/P);canvas.style.width=canvas.width*P+'px';canvas.style.height=canvas.height*P+'px';canvas.setAttribute('aria-hidden','true');g=canvas.getContext('2d');g.imageSmoothingEnabled=false;
      const edges=units()>266?[...EDGES,units()]:EDGES;letters=edges.slice(1).map((e,i)=>{const a=Math.round(edges[i]/units()*w),b=Math.round(e/units()*w);return{x:a,w:b-a,left:left+a,base,s:0,sv:0,k:0,kv:0}});brand.append(canvas);brand.classList.add('jelly')}
    const x=at===null?canvas.width/2:(at-box.left)/P;
    for(const l of letters){const d=(l.left+l.w/2-x)/l.w,force=Math.exp(-d*d*.35);l.sv-=7.5*force;l.kv+=(d<0?-1:1)*(35+45*Math.random())*force}
    for(let i=0;i<9&&drops.length<40;i++)drops.push({x:x+(Math.random()-.5)*12,y:base-h*.6,vx:(Math.random()-.5)*70,vy:-30-Math.random()*45,floor:canvas.height-2-Math.floor(Math.random()*3),hits:0,size:Math.random()<.4?2:1,color:LOGO.six[i%6]+'cc'});
    if(!on){on=true;last=performance.now();shown=0;paint();requestAnimationFrame(frame)}}
  // Five clicks in a row (each within 2.5 seconds of the last) open the Similaun+D page on GitHub, at most once every 30 seconds.
  // Fewer clicks only make the logo wobble.
  const LINK='https://github.com/Miggimoto-san/similaun-plus-d';let opened=-1e9,taps=0,lastTap=-1e9;
  const visit=()=>{const now=performance.now();taps=now-lastTap>2500?1:taps+1;lastTap=now;if(taps<5)return;taps=0;if(now-opened<30000)return;opened=now;setTimeout(()=>stream('/api/open',{url:LINK}).catch(e=>say(e.message)),1000)};
  brand.title='Similaun+D';brand.tabIndex=0;brand.setAttribute('role','button');brand.setAttribute('aria-label','Similaun+D logo. Click it five times to open the Similaun+D page on GitHub');
  // Holding the logo for three seconds starts the big show instead.
  let held=0,hold=0,charge=0;
  const release=()=>{clearTimeout(hold);clearInterval(charge)};
  brand.addEventListener('pointerdown',e=>{if(e.button)return;held=performance.now();release();charge=setInterval(()=>{if(performance.now()-held>450)poke(e.clientX)},300);hold=setTimeout(()=>{release();show()},3000)});
  for(const t of ['pointerup','pointercancel','pointerleave'])brand.addEventListener(t,release);
  brand.addEventListener('click',e=>{if(e.detail&&performance.now()-held>700)return;if(LOGO.click()&&on)stop();poke(e.clientX);visit()}); // every third click: the next of the twelve designs // a long press is not a click
  brand.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(!e.repeat){if(LOGO.click()&&on)stop();poke(null);visit()}}});

  // ---------- the big show: Similaun becomes Similaun+, as a comic from the multiverse ----------
  // Every beat the logo jumps into another "dimension": one of its twelve designs, printed in halftone dots with
  // slightly shifted inks, with ink speed lines, comic sound words and a glitch between the dimensions.
  // The clown and the plus move "on twos" (12 pictures a second), the camera moves smoothly.
  // Underneath, a quiet lo-fi beat made on the spot with Web Audio: no recording, nothing is loaded. M switches it off and on.
  const PLUS='M276 13H287V22H296V33H287V42H276V33H267V22H276Z', U=266;
  const mix=(a,b,k)=>a+(b-a)*k, part=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))), soft=k=>k*k*(3-2*k);
  const spring=k=>k<=0?0:k>=1?1:1-Math.exp(-6*k)*Math.cos(11*k); // shoots past the goal and settles
  const BPM=90,BEAT=60/BPM;
  let playing=false;
  const notRed=c=>{const r=parseInt(c.slice(1,3),16),g=parseInt(c.slice(3,5),16);return r>190&&g<140?'#ffffff':c}; // no red pulses (seizure safety)
  function plus(on){svg.querySelector('.plus')?.remove();svg.setAttribute('viewBox','0 0 '+(on?302:266)+' 54');if(on){const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('class','plus');e.setAttribute('d',PLUS);svg.querySelector('g').append(e)}}
  const themed=(from,colors)=>{const s=from.cloneNode(true),gr=s.querySelector('linearGradient'),n=colors.length;
    if(gr)gr.innerHTML=colors.map((c,k)=>'<stop offset="'+(k/n).toFixed(4)+'" stop-color="'+c+'"/><stop offset="'+((k+1)/n).toFixed(4)+'" stop-color="'+c+'"/>').join('');return s};
  // A dot screen like in printed comics, in one ink colour.
  const dotsOf=(color,step)=>{const p=document.createElement('canvas');p.width=p.height=step;const q=p.getContext('2d');q.fillStyle=color;q.beginPath();q.arc(step/2,step/2,step*.3,0,6.283);q.fill();return p};
  // The chill beat: soft chords, a round kick, a brushed snare, swung hi-hats and a little vinyl crackle. Very quiet.
  function beat(length){
    let a;try{a=new AudioContext()}catch{return null}
    const now=a.currentTime+.05,master=a.createGain(),warm=a.createBiquadFilter();warm.type='lowpass';warm.frequency.value=5200;master.connect(warm).connect(a.destination);
    const loud=.11,on=()=>{try{return localStorage.showSound!=='0'&&localStorage.sound!=='off'}catch{return true}};
    master.gain.setValueAtTime(0,now);master.gain.linearRampToValueAtTime(on()?loud:0,now+.5);master.gain.setValueAtTime(on()?loud:0,now+length-1.2);master.gain.linearRampToValueAtTime(0,now+length);
    const noise=a.createBuffer(1,a.sampleRate,a.sampleRate),nd=noise.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
    const hit=(at,f,type,gain,dur,q=1)=>{const s=a.createBufferSource(),b=a.createBiquadFilter(),g=a.createGain();s.buffer=noise;b.type=type;b.frequency.value=f;b.Q.value=q;
      g.gain.setValueAtTime(gain,at);g.gain.exponentialRampToValueAtTime(.0001,at+dur);s.connect(b).connect(g).connect(master);s.start(at,Math.random()*.5,dur+.05)};
    const kick=at=>{const o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(120,at);o.frequency.exponentialRampToValueAtTime(42,at+.18);g.gain.setValueAtTime(.9,at);g.gain.exponentialRampToValueAtTime(.0001,at+.45);o.connect(g).connect(master);o.start(at);o.stop(at+.5)};
    const hz=m=>440*Math.pow(2,(m-69)/12);
    const chord=(at,notes,dur)=>notes.forEach((m,i)=>['sine','triangle'].forEach((type,k)=>{const o=a.createOscillator(),g=a.createGain(),lp=a.createBiquadFilter();o.type=type;o.frequency.value=hz(m);o.detune.value=(k?-7:6)+i*2;lp.type='lowpass';lp.frequency.value=1500;
      const v=(k?.05:.08)/notes.length*2;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+.09);g.gain.setTargetAtTime(v*.55,at+.2,.5);g.gain.setTargetAtTime(0,at+dur-.1,.25);o.connect(lp).connect(g).connect(master);o.start(at);o.stop(at+dur+1.2)}));
    const prog=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]]; // Fmaj7, Em7, Dm7, Cmaj7
    const bars=Math.ceil(length/(BEAT*4));
    for(let b=0;b<bars;b++){const t0=now+b*BEAT*4;chord(t0,prog[b%4],BEAT*4);chord(t0,[prog[b%4][0]-12],BEAT*4);
      for(let i=0;i<8;i++){const at=t0+i*BEAT/2+(i%2?BEAT*.09:0);if(at<now+length-.3)hit(at,8000,'highpass',i%2?.05:.08,.05)} // swung hi-hats
      [0,2.5].forEach(k=>{if(t0+k*BEAT<now+length-.4)kick(t0+k*BEAT)});[1,3].forEach(k=>{if(t0+k*BEAT<now+length-.4)hit(t0+k*BEAT+.012,1800,'bandpass',.35,.22,.8)})}
    for(let at=now;at<now+length;at+=.07+Math.random()*.25)hit(at,3000+Math.random()*3000,'highpass',.02+Math.random()*.03,.012); // vinyl crackle
    return{at:now,toggle(){const v=!on();try{localStorage.showSound=v?'1':'0'}catch{}master.gain.cancelScheduledValues(a.currentTime);master.gain.setTargetAtTime(v?loud:0,a.currentTime,.08);return v},
      land(){const t=a.currentTime;chord(t,[65,69,72,76],1.6);hit(t,900,'bandpass',.25,.6,.6)},
      end(){try{master.gain.cancelScheduledValues(a.currentTime);master.gain.setTargetAtTime(0,a.currentTime,.12);setTimeout(()=>a.close(),700)}catch{}}};
  }
  async function show(){
    if(playing)return;playing=true;if(on)stop();plus(false);
    const calm=matchMedia('(prefers-reduced-motion: reduce)').matches; // fewer glitches and no speed lines for people who asked for less motion
    const W=innerWidth,H=innerHeight,c=el('canvas','show'),x=c.getContext('2d'),A=Math.min(1.1,Math.max(.7,W/1150)),w=Math.round(U*A),h=Math.round(54*A);
    const single=svg.cloneNode(true);single.querySelector('g').innerHTML='<path d="'+PLUS+'"/>';single.setAttribute('viewBox','263 9 37 37');
    const home=LOGO.index,N=LOGO.count,dims=[];for(let k=0;k<N;k++)dims.push(await draw(w,h,themed(svg,LOGO.colors(home+k)))); // dimension 0 is the logo as it is now
    const cross=await draw(Math.round(37*A),Math.round(37*A),single);
    const from=svg.getBoundingClientRect();plus(true);const to=svg.getBoundingClientRect(); // where the logo starts and where it comes home
    c.width=W;c.height=H;c.setAttribute('aria-label','Similaun+D show. Escape or a click ends it, M switches the music off and on.');c.title='Esc: end · M: music on/off';document.body.append(c);brand.style.visibility='hidden';
    const pad=26,layer=document.createElement('canvas'),l=layer.getContext('2d');layer.width=w+2*pad;layer.height=h+2*pad;
    const tint=document.createElement('canvas'),tl=tint.getContext('2d');tint.width=layer.width;tint.height=layer.height;
    const buf=document.createElement('canvas'),bg=buf.getContext('2d');buf.width=W;buf.height=H;
    const big=Math.min(W*.8/U,H*.42/54),blocks=EDGES.slice(1).map((e,i)=>{const a=Math.round(EDGES[i]*A),b=Math.round(e*A);return{x:a,w:b-a,s:0,sv:0,k:0,kv:0}}),sparks=[],words=[];
    const FLY=.7,CRAZY=7.4,HOME=8,END=9.6,TURN=6.8;let start=performance.now(),last=start,seen=0,kick=0,beats=-1,dim=0,switched=-9,landed=false,skip=false,lines=[],linesAt=-1;
    const ink=k=>LOGO.colors(home+k);let COLORS=ink(0);
    const boost=f=>{for(const b of blocks){b.sv+=(Math.random()-.62)*9*f;b.kv+=(Math.random()-.5)*230*f}};
    const burst=(px,py,n,f=1)=>{for(let i=0;i<n;i++){const a=Math.random()*6.28,v=(120+Math.random()*520)*f;sparks.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-160,life:.5+Math.random()*.8,size:5+Math.random()*9,c:COLORS[Math.floor(Math.random()*COLORS.length)]})}};
    const SOUNDS=['POP!','ZING!','WHOOSH!','BAM!','ZAP!','LOCAL!','SWOOSH!','KA-POW!'];
    const sticker=t=>words.push({text:SOUNDS[Math.floor(Math.random()*SOUNDS.length)],born:t,x:W*(.14+Math.random()*.72),y:H*(.18+Math.random()*.64),r:(Math.random()-.5)*.5,c:COLORS[Math.floor(Math.random()*COLORS.length)]});
    const music=beat(END);
    const quit=()=>{skip=true},keys=e=>{if(e.key==='Escape')quit();if(e.key==='m'||e.key==='M')music?.toggle()};c.onclick=()=>{if(performance.now()-start>600)quit()};document.addEventListener('keydown',keys);
    const finish=()=>{document.removeEventListener('keydown',keys);music?.end();c.remove();brand.style.visibility='';playing=false;poke(null)};
    function blockLetters(t,word){
      l.clearRect(0,0,layer.width,layer.height);l.imageSmoothingEnabled=false;
      for(const b of blocks){const wide=Math.max(4,Math.round(b.w*(1-.55*b.s))),tall=h*(1+b.s),wave=Math.min(5,Math.abs(b.s)*16+Math.abs(b.k)*.3);
        for(let y=0;y<tall;y++){const v=y/tall,row=Math.min(h-1,Math.floor((1-v)*h));l.drawImage(word,b.x,row,b.w,1,pad+b.x+Math.round((b.w-wide)/2+b.k*v*v+Math.sin(v*7-t*19+b.x*.05)*wave*v),pad+h-1-y,wide,1)}}}
    // A comic caption box with a hard shadow.
    function caption(text,cx,cy,k,size){if(k<=0)return;x.save();x.globalAlpha=Math.min(1,k);x.font='italic 800 '+size+'px "Segoe UI",system-ui,sans-serif';const tw=x.measureText(text).width,bw=tw+size*1.2,bh=size*1.7;
      x.translate(cx,cy);x.rotate(-.025);x.scale(.6+.4*spring(Math.min(1,k*1.4)),.6+.4*spring(Math.min(1,k*1.4)));
      x.fillStyle='#000';x.fillRect(-bw/2+7,-bh/2+7,bw,bh);x.fillStyle='#fff3b0';x.fillRect(-bw/2,-bh/2,bw,bh);x.lineWidth=4;x.strokeStyle='#000';x.strokeRect(-bw/2,-bh/2,bw,bh);
      x.fillStyle='#14110c';x.textAlign='center';x.textBaseline='middle';x.fillText(text,0,2);x.restore()}
    function frame(now){
      const t=(now-start)/1000,dt=Math.min(.05,(now-last)/1000);last=now;if(skip||t>=END){finish();return}
      const crazy=t>FLY&&t<CRAZY,tq=Math.floor(t*12)/12; // tq: time "on twos"
      if(crazy&&t>kick){kick=t+.24+Math.random()*.16;boost(1)}
      for(let i=Math.round(dt*120);i>0;i--){blocks.forEach((b,n)=>{const near=[blocks[n-1],blocks[n+1]].filter(Boolean);let a=-190*b.s-2*b.sv,d=-130*b.k-2*b.kv;for(const o of near){a+=60*(o.s-b.s);d+=45*(o.k-b.k)}b.a=a;b.d=d});
        for(const b of blocks){b.sv+=b.a/120;b.s=Math.max(-.55,Math.min(.5,b.s+b.sv/120));b.kv+=b.d/120;b.k=Math.max(-24,Math.min(24,b.k+b.kv/120))}}
      if(now-seen<38){requestAnimationFrame(frame);return}seen=now; // about 25 pictures a second
      // On every beat: the next dimension (one of the twelve designs) and a comic sound word.
      const nb=Math.floor((t-FLY)/BEAT);if(crazy&&nb!==beats){beats=nb;dim=(nb+1)%N;switched=t;COLORS=ink(dim);sticker(t);burst(W*(.2+Math.random()*.6),H*(.3+Math.random()*.4),22)}
      if(t>=CRAZY-.25&&dim!==0){dim=0;switched=t;COLORS=ink(0)} // back home in the logo's own design
      const glitch=calm?0:Math.max(0,1-(t-switched)/.16);
      const go=spring(part(t,0,FLY)),back=soft(part(t,HOME,END)),wild=part(t,FLY,FLY+.4)*(1-part(t,CRAZY-.4,CRAZY));
      let S=mix(mix(from.width/U,big,go),to.width/302,back),cu=mix(U/2,151,soft(part(t,CRAZY-.5,CRAZY+.2)));
      const X=mix(mix(from.x+from.width/2,W/2,go),to.x+to.width/2,back)+Math.sin(t*31)*9*wild,Y=mix(mix(from.y+from.height/2,H/2,go),to.y+to.height/2,back)+Math.cos(t*27)*8*wild-Math.sin(back*Math.PI)*H*.16;
      S*=1+Math.sin(t*9)*.07*wild+(landed?Math.exp(-(t-landed)*5)*Math.sin((t-landed)*26)*.12:0);const tilt=Math.sin(t*5.3)*.09*wild+Math.sin(back*Math.PI*3)*.16*(1-back);
      x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=false;x.clearRect(0,0,W,H);const dark=part(t,0,.35)*(1-part(t,HOME+.35,END));
      x.globalAlpha=dark*.97;x.fillStyle='#0a0a12';x.fillRect(0,0,W,H);
      if(dark>0){
        // Halftone dots in two inks of the current dimension, printed slightly out of register and drifting.
        const step=Math.round(22+6*Math.sin(t*.8)),p1=x.createPattern(dotsOf(COLORS[0],step),'repeat'),p2=x.createPattern(dotsOf(COLORS[Math.floor(COLORS.length/2)],step),'repeat');
        x.save();x.globalAlpha=dark*(.11+.09*wild);x.translate((t*22)%step,(t*9)%step);x.fillStyle=p1;x.fillRect(-step,-step,W+2*step,H+2*step);x.restore();
        x.save();x.globalAlpha=dark*(.07+.07*wild);x.translate((t*22)%step+step*.42,(t*9)%step+step*.33);x.fillStyle=p2;x.fillRect(-step,-step,W+2*step,H+2*step);x.restore();
        const vg=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.hypot(W,H)*.6);vg.addColorStop(0,'rgba(10,10,18,0)');vg.addColorStop(1,'rgba(10,10,18,.85)');x.globalAlpha=dark;x.fillStyle=vg;x.fillRect(0,0,W,H);
        // A soft pulse on each beat: about 1.5 a second, never red, never a hard flash.
        if(crazy){x.globalAlpha=.16*Math.exp(-((t-FLY)%BEAT)*7);x.fillStyle=notRed(COLORS[nb%COLORS.length]);x.fillRect(0,0,W,H)}
        // Ink speed lines, redrawn 12 times a second like hand-drawn frames.
        if(!calm&&wild>0){if(tq!==linesAt){linesAt=tq;lines=Array.from({length:46},()=>({a:Math.random()*6.283,w:.004+Math.random()*.012,r:.28+Math.random()*.25,white:Math.random()<.35}))}
          const R=Math.hypot(W,H);x.globalAlpha=wild*.75;for(const s of lines){x.fillStyle=s.white?'#f6f1e7':'#000';x.beginPath();x.moveTo(W/2+Math.cos(s.a)*R*s.r,H/2+Math.sin(s.a)*R*s.r);x.lineTo(W/2+Math.cos(s.a-s.w)*R,H/2+Math.sin(s.a-s.w)*R);x.lineTo(W/2+Math.cos(s.a+s.w)*R,H/2+Math.sin(s.a+s.w)*R);x.fill()}}
      }
      if(landed&&t-landed<.5){x.globalAlpha=.35*Math.exp(-(t-landed)*9);x.fillStyle='#ffffff';x.fillRect(0,0,W,H)}
      // The plus: grows out of the middle, races around the logo, twisting, and lands behind the N.
      const turn=part(tq,1,TURN),angle=-Math.PI/2+soft(turn)*Math.PI*2*3,land=soft(part(t,TURN,CRAZY)),grow=spring(part(t,1,1.5)),atU=281.5-cu,atV=27.5-27;
      const ring=[Math.cos(angle)*U*.56*grow,Math.sin(angle)*34*grow+Math.sin(angle*2.5)*9*grow],depth=Math.sin(angle),pu=mix(ring[0],atU,land),pv=mix(ring[1],atV,land),size=mix((1.35+.55*depth)*grow,1,land),spin=(1-land)*tq*7,twist=mix(Math.cos(tq*8.5),1,land);
      const drawPlus=(k=1)=>{if(t<1)return;x.save();x.translate(X,Y);x.rotate(tilt);x.scale(S,S);
        x.translate(pu,pv);x.rotate(spin);x.scale(size*(Math.sign(twist)||1)*Math.max(.14,Math.abs(twist)),size);x.globalAlpha=k;x.drawImage(cross,-18.5,-18.5,37,37);x.restore()};
      // The word in the current dimension, with cyan and magenta inks printed a little off, like in an old comic.
      const drawWord=()=>{blockLetters(t,dims[dim]);const off=(2.2+5*glitch+2*wild)/A;
        const ghost=(color,dx,dy)=>{tl.globalCompositeOperation='source-over';tl.clearRect(0,0,tint.width,tint.height);tl.drawImage(layer,0,0);tl.globalCompositeOperation='source-in';tl.fillStyle=color;tl.fillRect(0,0,tint.width,tint.height);
          x.save();x.globalAlpha=.55;x.translate(X,Y);x.rotate(tilt);x.scale(S,S);x.drawImage(tint,-cu-pad/A+dx,-27-pad/A+dy,layer.width/A,layer.height/A);x.restore()};
        if(dark>.2){ghost('#00e5ff',-off,off*.4);ghost('#ff2bd6',off,-off*.4)}
        x.save();x.globalAlpha=1;x.translate(X,Y);x.rotate(tilt);x.scale(S,S);x.drawImage(layer,-cu-pad/A,-27-pad/A,layer.width/A,layer.height/A);x.restore()};
      const ca=angle+Math.PI,cDepth=Math.sin(ca),cell=mix(1.75*(1+.3*cDepth),1.25,land),cu2=mix(Math.cos(ca)*U*.6*grow,206-cu,land),cv=mix(Math.sin(ca)*30*grow,-25-16.5*cell,land),hop=Math.abs(Math.sin(tq*8.5))*(14-9*land);
      const pose=land>.6||Math.floor(tq*3)%3===2?'thumbs':Math.floor(tq*6)%2?'wave':'wave2',face=land>.6?1:Math.cos(ca)>0?-1:1;
      const drawClown=()=>{if(t<1)return;x.save();x.translate(X,Y);x.rotate(tilt);x.scale(S,S);x.translate(cu2,cv-hop);x.scale(face,1);x.rotate(Math.sin(tq*8.5)*.12*(1-land));x.globalAlpha=Math.min(1,(t-1)*3)*(1-soft(part(t,HOME,HOME+.6)));x.drawImage(clown.art(pose),-16.5*cell,-16.5*cell,33*cell,33*cell);x.restore()};
      if(cDepth<0&&land<.5)drawClown();
      if(depth<0&&land<.5){drawPlus();drawWord()}else{drawWord();drawPlus()}
      if(!(cDepth<0&&land<.5))drawClown();
      if(t>1.2&&land<1){const px=X+pu*S,py=Y+pv*S;for(let i=0;i<3;i++)sparks.push({x:px+(Math.random()-.5)*30,y:py+(Math.random()-.5)*30,vx:(Math.random()-.5)*90,vy:(Math.random()-.5)*90,life:.45+Math.random()*.4,size:4+Math.random()*8,c:COLORS[Math.floor(Math.random()*COLORS.length)]})}
      if(!landed&&t>=CRAZY){landed=t;boost(1.5);burst(X+atU*S,Y+atV*S,60,1.2);music?.land()}
      for(const s of sparks){s.life-=dt;s.vy+=620*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;if(s.life>0){x.globalAlpha=Math.min(1,s.life*3);x.fillStyle=s.c;x.fillRect(Math.round(s.x/4)*4,Math.round(s.y/4)*4,Math.round(s.size),Math.round(s.size))}}
      for(let i=sparks.length;i--;)if(sparks[i].life<=0)sparks.splice(i,1);
      // Comic sound words: pop in with a spring, thick black outline, white rim and a dotted shadow.
      for(const s of words){const age=t-s.born;if(age>.75)continue;const k=spring(Math.min(1,age/.25)),size=Math.round(Math.min(W,H)*.075);
        x.save();x.globalAlpha=Math.min(1,(.75-age)*5);x.translate(s.x,s.y);x.rotate(s.r);x.scale(k,k);x.font='italic 900 '+size+'px Impact,"Arial Black","Segoe UI",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
        x.lineWidth=size*.34;x.strokeStyle='#fff';x.strokeText(s.text,size*.08,size*.08);x.lineWidth=size*.2;x.strokeStyle='#000';x.strokeText(s.text,0,0);x.fillStyle=s.c;x.fillText(s.text,0,0);x.restore()}
      for(let i=words.length;i--;)if(t-words[i].born>.8)words.splice(i,1);
      // Captions, like the boxes in a comic.
      if(crazy&&t>FLY+.2){const nm=LOGO.nameOf(home+dim);caption('Dimension '+String(dim+1).padStart(2,'0')+'/'+N+' · '+nm[0].toUpperCase()+nm.slice(1),W*.84,H*.9,1,Math.round(Math.min(W,H)*.024))}
      caption('Meanwhile, on your computer…',W*.5,H*.12,part(t,.25,.6)*(1-part(t,2.2,2.6)),Math.round(Math.min(W,H)*.035));
      caption('Fast. Clear. Local.',W*.5,Math.min(H*.86,Y+S*60),part(t,CRAZY+.05,CRAZY+.4)*(1-part(t,HOME+.3,HOME+.9)),Math.round(Math.min(W,H)*.04));
      // Between two dimensions: the picture tears into shifted strips for a split second.
      if(glitch>0&&dark>.2){bg.clearRect(0,0,W,H);bg.drawImage(c,0,0);x.globalAlpha=1;const strips=7+Math.floor(Math.random()*6);
        for(let i=0;i<strips;i++){const y=Math.floor(Math.random()*H),hh=8+Math.floor(Math.random()*H*.07),dx=(Math.random()-.5)*W*.09*glitch;x.drawImage(buf,0,y,W,hh,dx,y,W,hh)}}
      x.globalAlpha=1;requestAnimationFrame(frame)}
    start=last=performance.now();requestAnimationFrame(frame)}
  return{poke,show};
})();

// ---------- Similaun+D Beat: one minute, catch the signal that lights up before the next one does ----------
// Small, but made with the same care as the rest: a dusk scene over the mountains drawn live, and an analog synth sound
// (drone, pads, bass, tape echo, a big dark room) made on the spot with Web Audio. Nothing is loaded.
// Music and effects have their own switches (top right, or M for the music); Settings › Sounds switches both off for the whole app.
const game=(()=>{
  const COLORS=['#ffb547','#ff7a3d','#f2e14c','#3ee0c5','#5aa9ff','#a88bff'],NAMES=['Amber','Rust','Yellow','Teal','Ice blue','Violet'],KEYS='123456',ROWS='qweasd',LEN=60000;
  // Each signal also has its own symbol, so nobody depends on telling the colours apart.
  const GLYPHS=['<path d="M12 3.5 21 19.5H3Z"/>','<circle cx="12" cy="12" r="8.5"/>','<rect x="4" y="4" width="16" height="16" rx="1.5"/>','<path d="M12 2.5 21.5 12 12 21.5 2.5 12Z"/>','<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z"/>','<path d="M4 5.5h16M4 12h16M4 18.5h16"/>'];
  const NOTES=[587.33,698.46,783.99,880,1046.5,1174.66]; // D minor pentatonic: any order of hits sounds like a melody
  const PROG=[{b:38,ch:[50,53,57,62]},{b:34,ch:[46,50,53,58]},{b:41,ch:[45,48,53,57]},{b:36,ch:[48,52,55,60]}]; // Dm · B♭ · F · C
  // From 75 to 125 beats a minute: at most about two signals a second, which keeps it safe for people who react to flashing light. No red.
  const gap=t=>800-320*Math.min(1,t/LEN);
  let root=null,stage=null,pads=[],card,bar,shown={},s=null,timers=[],A=null,disp=0;
  const later=(fn,ms)=>timers.push(setTimeout(fn,ms));
  const allowed=()=>localStorage.sound!=='off';
  const fxOn=()=>allowed()&&localStorage.gameFx!=='off',musicOn=()=>allowed()&&localStorage.gameMusic!=='off';
  const hz=m=>440*Math.pow(2,(m-69)/12);
  const hexA=(h,a)=>{const n=parseInt(h.slice(1),16);return`rgba(${n>>16},${n>>8&255},${n&255},${Math.max(0,Math.min(1,a)).toFixed(3)})`};
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- sound: two buses (effects, music), each with a send to a big dark room and a wobbly tape echo; a soft saturation and a compressor keep it warm and never loud
  function audio(){
    if(A)return A;let c;try{c=new AudioContext()}catch{return null}
    const comp=c.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=5;comp.attack.value=.004;comp.release.value=.25;comp.connect(c.destination);
    const out=c.createGain();out.gain.value=.85;out.connect(comp);
    const sat=c.createWaveShaper(),k=new Float32Array(1024);for(let i=0;i<1024;i++){const x=i/511.5-1;k[i]=Math.tanh(1.7*x)/Math.tanh(1.7)}sat.curve=k;sat.connect(out);
    const verb=c.createConvolver(),n=Math.floor(c.sampleRate*3.4),ir=c.createBuffer(2,n,c.sampleRate);
    for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<n;i++){const x=i/n;d[i]=(Math.random()*2-1)*Math.pow(1-x,3)*Math.min(1,i/(c.sampleRate*.012))}}
    verb.buffer=ir;const vlp=c.createBiquadFilter();vlp.type='lowpass';vlp.frequency.value=3800;const vret=c.createGain();vret.gain.value=.6;verb.connect(vlp).connect(vret).connect(out);
    const dl=c.createDelay(1.5),fb=c.createGain(),dlp=c.createBiquadFilter(),dret=c.createGain(),wob=c.createOscillator(),wg=c.createGain();
    dl.delayTime.value=.36;fb.gain.value=.38;dlp.type='lowpass';dlp.frequency.value=2400;dret.gain.value=.45;wob.frequency.value=.55;wg.gain.value=.003;wob.connect(wg).connect(dl.delayTime);wob.start();
    dl.connect(dlp).connect(fb).connect(dl);dlp.connect(dret).connect(out);
    const bus=to=>{const g=c.createGain();g.gain.value=0;g.connect(to);return g};
    const noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    A={c,noise,fx:bus(out),fxV:bus(verb),fxE:bus(dl),music:bus(sat),musicV:bus(verb),musicE:bus(dl)};mix(true);return A}
  function mix(now){if(!A)return;const t=A.c.currentTime,f=fxOn()?1:0,m=musicOn()?1:0,set=(g,v,k)=>now?g.gain.setValueAtTime(v,t):g.gain.setTargetAtTime(v,t,k);
    set(A.fx,f,.05);set(A.fxV,f,.05);set(A.fxE,f,.05);set(A.music,.6*m,.2);set(A.musicV,m,.2);set(A.musicE,m,.2)}
  function route(n,bus,{verb=0,echo=0}={}){n.connect(A[bus]);for(const [amt,to] of [[verb,'V'],[echo,'E']])if(amt){const g=A.c.createGain();g.gain.value=amt;n.connect(g).connect(A[bus+to])}}
  function tone(f,ms,{type='sine',vol=.12,slide=1,bus='fx',at=0,verb=0,echo=0,cut=0}={}){
    if(!A)return;const c=A.c,t=c.currentTime+at,end=t+ms/1000,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide!==1)o.frequency.exponentialRampToValueAtTime(f*slide,end);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,end);
    let src=o;if(cut){const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=cut;o.connect(lp);src=lp}src.connect(g);route(g,bus,{verb,echo});o.start(t);o.stop(end+.02)}
  function hiss(ms,{f=6000,to=0,type='highpass',vol=.06,bus='fx',at=0,q=.7,verb=0,echo=0,rise=false}={}){
    if(!A)return;const c=A.c,t=c.currentTime+at,end=t+ms/1000,src=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();src.buffer=A.noise;b.type=type;b.frequency.setValueAtTime(f,t);if(to)b.frequency.exponentialRampToValueAtTime(to,end);b.Q.value=q;
    if(rise){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,end-.03);g.gain.linearRampToValueAtTime(0,end)}else{g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,end)}
    src.connect(b).connect(g);route(g,bus,{verb,echo});src.start(t,Math.random(),ms/1000+.05)}
  // A metallic ping: frequency modulation, like the bells of an old synthesizer.
  function fm(f,{at=0,dur=.8,ratio=3.5,index=4,vol=.1,bus='fx',verb=.3,echo=0}={}){
    if(!A)return;const c=A.c,t=c.currentTime+at,end=t+dur,car=c.createOscillator(),mod=c.createOscillator(),mg=c.createGain(),g=c.createGain();
    car.frequency.value=f;mod.frequency.value=f*ratio;mg.gain.setValueAtTime(f*index,t);mg.gain.exponentialRampToValueAtTime(f*.04+1,t+dur*.6);mod.connect(mg).connect(car.frequency);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(.0001,end);car.connect(g);route(g,bus,{verb,echo});car.start(t);mod.start(t);car.stop(end+.05);mod.stop(end+.05)}
  // The music: a soft kick, a snare in the big room, hats, a resonant bass that walks with the beat, and every eight beats a wide, detuned chord.
  const kick=at=>{if(!A)return;const c=A.c,t=c.currentTime+at,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(118,t);o.frequency.exponentialRampToValueAtTime(40,t+.17);g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.0001,t+.38);o.connect(g);route(g,'music');o.start(t);o.stop(t+.42);hiss(18,{f:3000,vol:.05,bus:'music',at})};
  const snare=at=>{hiss(170,{f:1700,type:'bandpass',q:.8,vol:.15,bus:'music',at,verb:.6});tone(186,110,{type:'triangle',vol:.05,bus:'music',at,slide:.8})};
  const hat=(at,open)=>hiss(open?150:32,{f:7600,vol:open?.045:.03,bus:'music',at});
  function bass(m,at,dur){if(!A)return;const c=A.c,t=c.currentTime+at,end=t+dur,lp=c.createBiquadFilter(),g=c.createGain();lp.type='lowpass';lp.Q.value=7;lp.frequency.setValueAtTime(1500,t);lp.frequency.exponentialRampToValueAtTime(170,t+dur*.9);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.15,t+.01);g.gain.exponentialRampToValueAtTime(.0001,end);
    for(const [ty,dt] of [['sawtooth',-6],['square',6]]){const o=c.createOscillator();o.type=ty;o.frequency.value=hz(m);o.detune.value=dt;o.connect(lp);o.start(t);o.stop(end+.05)}lp.connect(g);route(g,'music',{echo:.1})}
  function pad(m,at,len,vol=.02){if(!A)return;const c=A.c,t=c.currentTime+at,end=t+len,lp=c.createBiquadFilter(),g=c.createGain(),lfo=c.createOscillator(),lg=c.createGain();lp.type='lowpass';lp.frequency.value=950;lp.Q.value=1.4;lfo.frequency.value=.17;lg.gain.value=520;lfo.connect(lg).connect(lp.frequency);
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+Math.min(1.2,len*.3));g.gain.setTargetAtTime(.0001,end-.3,.35);
    for(const dt of [-11,0,10]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=hz(m);o.detune.value=dt;o.connect(lp);o.start(t);o.stop(end+1.6)}lfo.start(t);lfo.stop(end+1.6);lp.connect(g);route(g,'music',{verb:.6})}
  const blip=at=>{tone(hz(74),220,{type:'square',vol:.025,cut:1700,bus:'music',at,echo:.55,verb:.3});tone(hz(77),420,{type:'square',vol:.025,cut:1700,bus:'music',at:at+.24,echo:.55,verb:.3})};
  function groove(n){
    if(!A||!s)return;const g=gap(performance.now()-s.start)/1000,P=PROG[Math.floor(n/8)%PROG.length],at=.01;
    if(n%2===0)kick(at);else snare(at);
    hat(at,false);hat(at+g/2,n%4===3);
    bass(P.b,at,g*.45);bass(P.b+(n%2?7:12),at+g/2,g*.4);
    if(n%8===0)P.ch.forEach(m=>pad(m,at,g*8));
    if(n%16===12)blip(at)}
  // Before and between rounds: a low drone and wind, like a radio left on in an empty valley.
  function drone(){
    if(!A||A.dr)return;const c=A.c,t=c.currentTime,g=c.createGain(),lp=c.createBiquadFilter(),lfo=c.createOscillator(),lg=c.createGain();
    lp.type='lowpass';lp.frequency.value=420;lp.Q.value=2;lfo.frequency.value=.07;lg.gain.value=230;lfo.connect(lg).connect(lp.frequency);lfo.start(t);
    for(const [m,dt] of [[38,-7],[38,6],[45,0],[50,-3]]){const o=c.createOscillator();o.type='sawtooth';o.frequency.value=hz(m);o.detune.value=dt;o.connect(lp);o.start(t)}
    const w=c.createBufferSource(),wb=c.createBiquadFilter(),wg=c.createGain(),wl=c.createOscillator(),wlg=c.createGain();w.buffer=A.noise;w.loop=true;wb.type='bandpass';wb.frequency.value=600;wb.Q.value=.6;wl.frequency.value=.11;wlg.gain.value=380;wl.connect(wlg).connect(wb.frequency);wg.gain.value=.5;w.connect(wb).connect(wg).connect(g);w.start(t);wl.start(t);
    g.gain.setValueAtTime(.0001,t);lp.connect(g);route(g,'music',{verb:.5});A.dr=g}
  const droneLevel=v=>{if(A?.dr)A.dr.gain.setTargetAtTime(Math.max(.0001,v),A.c.currentTime,.9)};
  const sfx={
    hit:i=>{fm(NOTES[i],{dur:.9,ratio:3.5,index:4.5,vol:.11,verb:.35,echo:.22});fm(NOTES[i]*2,{dur:.25,ratio:1.41,index:1.5,vol:.03,verb:0});hiss(45,{f:5000,vol:.02})},
    combo:()=>{[0,2,4,5].forEach((k,j)=>fm(NOTES[k]*(j>2?2:1),{at:j*.065,dur:.7,ratio:2,index:3,vol:.065,verb:.4,echo:.3}));hiss(460,{f:400,to:6000,type:'bandpass',q:1.5,vol:.05,rise:true,verb:.3})},
    wrong:()=>{for(const f of [98,103.5])tone(f,280,{type:'square',vol:.065,cut:700,slide:.85});hiss(140,{f:900,type:'bandpass',vol:.05})},
    miss:()=>{hiss(240,{f:1400,type:'bandpass',q:3,vol:.055,verb:.25});tone(70,260,{vol:.08,slide:.6})},
    whoosh:()=>hiss(520,{f:300,to:2600,type:'bandpass',q:1.3,vol:.026,verb:.4}),
    tick:n=>{fm(n>1?1318.5:1760,{dur:.5,ratio:1,index:.6,vol:.075,verb:.6,echo:.25});tone(n>1?110:146.8,300,{vol:.09,slide:.7})},
    // The last ten seconds: one bright bell each second, a little higher every time; the last three ring twice.
    last:n=>{const f=1318.5*Math.pow(2,(10-n)/12);fm(f,{dur:.45,ratio:2,index:.8,vol:.075,verb:.35,echo:.1});if(n<=3)fm(f*1.5,{at:.12,dur:.4,ratio:2,index:.8,vol:.06,verb:.35})},
    start:()=>{hiss(650,{f:200,to:5000,type:'lowpass',q:6,vol:.08,rise:true,verb:.4});tone(55,900,{vol:.22,slide:.5,at:.6});fm(587.33,{at:.62,dur:1.4,ratio:3.5,index:3,vol:.07,verb:.6,echo:.35})},
    end:record=>{const ch=record?[50,57,62,65,69,74]:[50,57,62,65];ch.forEach((m,k)=>fm(hz(m+12),{at:k*.09,dur:2.2,ratio:2,index:1.6,vol:.045,verb:.6,echo:.25}));PROG[0].ch.forEach(m=>pad(m,.05,3.2,.025))},
    sparkle:()=>[1568,2093,2637,3136,3951].forEach((f,k)=>fm(f,{at:k*.06,dur:.3,ratio:3,index:1,vol:.028,verb:.5}))};
  // The clown's own sound: a synthesized, manga-style "jippieh!" (ji · pii · eh) through vowel filters, then sparkles.
  function jippie(){
    if(!A)return;const c=A.c,t0=c.currentTime+.02;
    const I=[[320,5,3],[2700,8,2.4],[3400,9,1.4]],E=[[560,5,3],[2000,8,2],[2800,9,1.2]];
    const sing=(at,dur,f0,f1,F)=>{const o=c.createOscillator(),vib=c.createOscillator(),vg=c.createGain(),g=c.createGain(),a=t0+at,b=a+dur;
      o.type='sawtooth';o.frequency.setValueAtTime(f0,a);o.frequency.exponentialRampToValueAtTime(f1,b);vib.frequency.value=8;vg.gain.value=f0*.035;vib.connect(vg).connect(o.frequency);
      g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(.09,a+.02);g.gain.setValueAtTime(.09,b-.04);g.gain.exponentialRampToValueAtTime(.0001,b);
      for(const [fr,q,amp] of F){const bp=c.createBiquadFilter(),ga=c.createGain();bp.type='bandpass';bp.frequency.value=fr;bp.Q.value=q;ga.gain.value=amp;o.connect(bp).connect(ga).connect(g)}
      route(g,'fx',{verb:.3});o.start(a);o.stop(b+.05);vib.start(a);vib.stop(b+.05)};
    sing(0,.09,760,820,I);sing(.12,.26,880,1320,I);sing(.4,.32,1320,760,E);later(sfx.sparkle,740)}
  // One cheer for every combo level, ×2 to ×8, sung by the clown in Japanese. Syllables: [consonant, vowel, seconds, pitch at the start, pitch at the end].
  const CHEERS=[
    ['WAAI!','わーい！',[['w','a',.24,720,1050],['','i',.2,1050,900]]],
    ['YATTA!','やったー！',[['y','a',.13,760,820],['tt','a',.34,1120,860]]],
    ['SUGOI!','すごい！',[['s','u',.08,740,760],['g','o',.16,900,1120],['','i',.24,1120,820]]],
    ['IKUZO!','いくぞー！',[['','i',.09,780,820],['k','u',.09,860,900],['z','o',.36,1180,900]]],
    ['KAKKOII!','かっこいい！',[['k','a',.1,800,840],['kk','o',.14,1080,1160],['','i',.34,1250,880]]],
    ['SAIKOU!','さいこう！',[['s','a',.13,840,900],['','i',.1,940,980],['k','o',.4,1300,1000]]],
    ['BANZAI!','ばんざーい！',[['b','a',.14,860,960],['n','n',.09,960,980],['z','a',.3,1240,1420],['','i',.3,1420,960]]]];
  const VOWEL={a:[900,1500,3000],i:[330,2750,3450],u:[400,1350,2750],e:[580,2250,2950],o:[540,980,2850],n:[300,1200,2500]};
  // One voice sings the whole word: its three resonances glide from vowel to vowel, short gaps and puffs of noise make the consonants.
  function cheer(level){
    if(!A)return;const c=A.c,t0=c.currentTime+.03,word=CHEERS[Math.max(0,Math.min(CHEERS.length-1,level-2))][2];
    const o=c.createOscillator(),vib=c.createOscillator(),vg=c.createGain(),g=c.createGain();o.type='sawtooth';vib.frequency.value=7.5;vg.gain.value=22;vib.connect(vg).connect(o.frequency);
    const F=[[5,3],[8,2.2],[9,1.3]].map(([q,amp])=>{const bp=c.createBiquadFilter(),ga=c.createGain();bp.type='bandpass';bp.Q.value=q;ga.gain.value=amp;o.connect(bp).connect(ga).connect(g);return bp.frequency});
    g.gain.setValueAtTime(.0001,t0);let t=t0;
    word.forEach(([cons,v,dur,f0,f1],k)=>{
      const gap={tt:.13,kk:.13,t:.05,k:.05,g:.03,b:.03,s:.09,z:.06}[cons]||0,at=t-c.currentTime;
      if(gap){g.gain.setTargetAtTime(.0001,t,.008);
        if(cons==='s'||cons==='z')hiss(gap*1000+30,{f:cons==='s'?6200:4600,vol:.035,at});
        else hiss(26,{f:/t/.test(cons)?4200:/k/.test(cons)?2400:900,type:'bandpass',q:1.2,vol:/b|g/.test(cons)?.04:.09,at:at+gap-.02});
        t+=gap}
      const start=cons==='w'?VOWEL.u:cons==='y'?VOWEL.i:VOWEL[v];
      F.forEach((p,j)=>{if(!k||gap||cons)p.setValueAtTime(start[j],t);p.linearRampToValueAtTime(VOWEL[v][j],t+Math.min(.07,dur*.6));p.setValueAtTime(VOWEL[v][j],t+dur-.005)});
      o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);
      g.gain.setTargetAtTime(cons==='n'?.045:.09,t,.012);t+=dur});
    g.gain.setTargetAtTime(.0001,t-.05,.03);route(g,'fx',{verb:.35,echo:.12});o.start(t0);vib.start(t0);o.stop(t+.25);vib.stop(t+.25);
    if(level>=5)[2093,2637,3136].forEach((f,k)=>fm(f,{at:t-c.currentTime+k*.06,dur:.3,ratio:3,index:1,vol:.022,verb:.5}))}

  // ---- the fire: from combo ×3 the combo display burns, and the flame grows with every level up to ×8. Gold and orange, moving softly, never blinking.
  const fire=(()=>{
    let cv,x,W=0,H=0,dpr=1,raf=0,last=0,due=0,heat=0,want=0,bits=[],glow=null;
    function sprite(){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,205,110,.85)');r.addColorStop(.35,'rgba(255,140,40,.42)');r.addColorStop(.7,'rgba(230,84,18,.12)');r.addColorStop(1,'rgba(200,60,10,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return c}
    function make(){cv=el('canvas','fire');cv.setAttribute('aria-hidden','true');x=cv.getContext('2d');glow=glow||sprite();bits=[];heat=want=0;last=0;raf=requestAnimationFrame(draw);return cv}
    function level(m){want=m<3?0:(m-2)/6;const c=shown.mult?.parentNode;if(c){c.classList.toggle('burning',m>=3);c.style.setProperty('--heat',want.toFixed(2))}}
    function draw(now){
      raf=requestAnimationFrame(draw);const dt=Math.min(.05,(now-(last||now))/1000);last=now;heat+=(want-heat)*Math.min(1,dt*(want>heat?5:3));
      if(heat<.02&&!bits.length){if(W){x.clearRect(0,0,W,H)}return}
      const w=cv.clientWidth,h=cv.clientHeight;if(!w)return;if(w!==W||h!==H){dpr=Math.min(2,devicePixelRatio||1);W=w;H=h;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}
      x.clearRect(0,0,W,H);
      // The canvas is wider than the display by 40 px on each side; its lower edge is the lower edge of the display.
      const cw=W-80,tall=H*(.56+.5*heat),still=reduced();
      if(still){x.globalAlpha=.25+.45*heat;const r=cw*(.7+.5*heat);x.drawImage(glow,W/2-r/2,H-tall,r,tall);x.globalAlpha=1;return}
      if(want>0){due+=dt*(75+85*heat);while(due>1){due--;const u=Math.random()*2-1;bits.push({x:W/2+u*cw*.48,y:H-6-Math.random()*14,u,age:0,life:.45+Math.random()*.45,r:(13+22*heat)*(.7+Math.random()*.6),v:tall*(1.05-.5*Math.abs(u))*(.75+Math.random()*.5),p:Math.random()*7})}}
      x.globalCompositeOperation='lighter';
      for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.age+=dt;const k=b.age/b.life;if(k>=1){bits.splice(i,1);continue}
        b.y-=b.v*dt/b.life*.9*(1-.35*k);b.x+=(Math.sin(now*.006+b.p+b.y*.03)*26-b.u*cw*.32*k)*dt;
        const r=b.r*(1.15-.85*k);x.globalAlpha=Math.min(1,k*6)*(1-k)*(.68+.12*heat);x.drawImage(glow,b.x-r,b.y-r*1.5,r*2,r*3)}
      x.globalAlpha=1;x.globalCompositeOperation='source-over'}
    function stop(){cancelAnimationFrame(raf);cv=null;W=H=0;bits=[]}
    return{make,level,stop}})();

  // ---- the scene: a dusk sky with a low sun, three South Tyrolean mountain ranges in silhouette (farthest the Schlern), a searchlight, fog, drifting ash and snow, sparks and shockwaves
  const scene=(()=>{
    let cv,x,W=0,H=0,raf=0,t0=0,ash=[],sparks=[],shock=[],ridge=[],hue=COLORS[0],glow=0,shake=0,few=false;
    function make(){cv=el('canvas','scene');x=cv.getContext('2d');few=reduced();ash=[];sparks=[];shock=[];for(let i=0;i<(few?40:150);i++)ash.push(flake(true));addEventListener('resize',size);t0=performance.now();raf=requestAnimationFrame(first);return cv}
    function first(now){size();draw(now)}
    function size(){if(!cv)return;const dpr=Math.min(2,devicePixelRatio||1);W=cv.clientWidth||innerWidth;H=cv.clientHeight||innerHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);build()}
    // Real outlines as [place, height]: the Schlern with its two towers, Rosengarten and Langkofel; in front of them the mountains around Merano; nearest the long wall of the Mendel.
    const PEAKS={
      schlern:[[0,.1],[46,.38],[60,.31],[76,.43],[92,.34],[110,.46],[128,.39],[150,.45],[190,.5],[240,.57],[300,.63],[330,.68],[352,.66],[420,.655],[500,.645],[580,.655],[636,.65],[652,.635],[660,.47],[670,.42],[679,.55],[686,.58],[693,.54],[700,.42],[708,.45],[716,.6],[724,.635],[732,.6],[742,.4],[770,.26],[830,.16],[900,.06]],
      rosengarten:[[0,.08],[50,.24],[84,.44],[100,.39],[118,.5],[138,.45],[160,.55],[184,.48],[206,.57],[224,.46],[236,.5],[246,.45],[251,.56],[257,.46],[263,.58],[269,.46],[275,.55],[282,.42],[304,.45],[345,.28],[410,.08]],
      langkofel:[[0,.08],[40,.24],[62,.48],[76,.62],[90,.67],[102,.62],[116,.7],[134,.61],[148,.63],[160,.47],[168,.51],[175,.43],[183,.5],[192,.41],[204,.4],[218,.48],[238,.6],[256,.62],[345,.35],[420,.08]],
      ifinger:[[0,.1],[50,.26],[92,.42],[112,.55],[122,.5],[138,.58],[152,.5],[176,.4],[230,.26],[300,.08]],
      wilde:[[0,.1],[60,.32],[110,.5],[150,.62],[182,.79],[196,.81],[214,.73],[250,.62],[290,.66],[322,.55],[380,.36],[460,.08]],
      weisse:[[0,.1],[46,.34],[86,.55],[112,.73],[136,.56],[176,.4],[226,.26],[290,.08]],
      mendel:[[0,.44],[120,.47],[240,.52],[300,.535],[340,.5],[430,.47],[480,.41],[520,.42],[590,.48],[700,.53],[800,.6],[860,.61],[910,.53],[980,.47],[1060,.44]]};
    // each range: foot line, colour, and its mountains as [name, left edge, width, height] in parts of the picture
    const RANGES=[[.76,'#101b21',[['schlern',-.13,.42,.62],['ifinger',.3,.2,.3],['ifinger',.46,.22,.34],['rosengarten',.69,.21,.56],['langkofel',.84,.24,.6]]],
      [.80,'#0a1216',[['weisse',-.1,.3,.22],['wilde',.12,.36,.2],['ifinger',.45,.3,.17],['weisse',.72,.34,.2]]],
      [.93,'#05080a',[['mendel',-.04,1.08,.22]]]];
    function build(){ridge=RANGES.map(([base,col,list],L)=>{const pts=[],high=(P,p)=>{for(let i=1;i<P.length;i++)if(p<=P[i][0]){const [a,h]=P[i-1],[b,k]=P[i];return h+(k-h)*(p-a)/(b-a)}return 0};
      for(let i=-8;i<=648;i++){const u=i/640;let h=.02+.008*Math.sin(u*19+L*2);for(const [name,x0,w,tall] of list){const P=PEAKS[name],p=(u-x0)/w*P[P.length-1][0];if(p>=0)h=Math.max(h,high(P,p)*tall)}pts.push([u,base-h])}
      return{pts,col,par:(L+1)*5,L}})}
    function flake(any){return{x:Math.random(),y:any?Math.random():-.02,z:.25+Math.random()*.75,s:Math.random()*7}}
    function burst(px,py,col,n=24){if(few)n=Math.min(n,8);for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=2+Math.random()*7;sparks.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,life:1,col,w:1+Math.random()*2})}shock.push({x:px,y:py,r:12,life:1,col});glow=1;hue=col}
    const kick=a=>{if(!few)shake=Math.max(shake,a)};
    const tint=col=>{hue=col;glow=Math.max(glow,.5)};
    function draw(now){
      raf=requestAnimationFrame(draw);if(!W)return;const t=(now-t0)/1000;
      const sky=x.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#04070a');sky.addColorStop(.3,'#10232b');sky.addColorStop(.52,'#3a2a1c');sky.addColorStop(.68,'#6a3b18');sky.addColorStop(.75,'#1a120c');sky.addColorStop(1,'#050709');x.fillStyle=sky;x.fillRect(0,0,W,H);
      const sx=W*.68,sy=H*.6,sun=x.createRadialGradient(sx,sy,0,sx,sy,H*.6);sun.addColorStop(0,'rgba(255,175,85,.38)');sun.addColorStop(.22,'rgba(255,120,50,.12)');sun.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sun;x.fillRect(0,0,W,H);
      if(glow>.01){const cg=x.createRadialGradient(W/2,H*.52,0,W/2,H*.52,Math.max(W,H)*.65);cg.addColorStop(0,hexA(hue,.2*glow));cg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=cg;x.fillRect(0,0,W,H);glow*=.95}
      x.save();x.globalCompositeOperation='lighter';x.translate(W*.18,H*.8);x.rotate(Math.sin(t*.22)*.5);const bg=x.createLinearGradient(0,0,0,-H*1.1);bg.addColorStop(0,'rgba(255,222,165,.09)');bg.addColorStop(1,'rgba(255,222,165,0)');x.fillStyle=bg;x.beginPath();x.moveTo(-3,0);x.lineTo(-H*.16,-H*1.1);x.lineTo(H*.16,-H*1.1);x.lineTo(3,0);x.fill();x.restore();
      const ox=Math.sin(t*.06);
      for(const R of ridge){x.fillStyle=R.col;x.beginPath();x.moveTo(-20,H);for(const [u,v] of R.pts)x.lineTo(u*W+ox*R.par,v*H);x.lineTo(W+20,H);x.fill();
        if(R.L<2){x.strokeStyle=R.L?'rgba(255,170,90,.12)':'rgba(255,184,110,.4)';x.lineWidth=1;x.beginPath();R.pts.forEach(([u,v],i)=>i?x.lineTo(u*W+ox*R.par,v*H):x.moveTo(u*W+ox*R.par,v*H));x.stroke()}}
      const fog=x.createLinearGradient(0,H*.62,0,H);fog.addColorStop(0,'rgba(22,30,34,0)');fog.addColorStop(1,'rgba(22,30,34,.7)');x.fillStyle=fog;x.fillRect(0,H*.6,W,H*.4);
      x.globalCompositeOperation='lighter';
      for(const a of ash){a.y+=.0005*a.z+.00015;a.x+=Math.sin(t*.6+a.s)*.0004*a.z+.00018;if(a.y>1.02||a.x>1.02){Object.assign(a,flake(false));a.x=Math.random()*1.1-.1}
        x.fillStyle=`rgba(255,236,212,${(.08+.26*a.z).toFixed(3)})`;x.beginPath();x.arc(a.x*W,a.y*H,.5+a.z*1.5,0,7);x.fill()}
      for(let i=sparks.length-1;i>=0;i--){const p=sparks[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.22;p.vx*=.97;p.life-=.024;if(p.life<=0){sparks.splice(i,1);continue}
        x.strokeStyle=hexA(p.col,p.life);x.lineWidth=p.w;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*2.2,p.y-p.vy*2.2);x.stroke()}
      for(let i=shock.length-1;i>=0;i--){const q=shock[i];q.r+=(240-q.r)*.12;q.life-=.04;if(q.life<=0){shock.splice(i,1);continue}x.strokeStyle=hexA(q.col,q.life*.75);x.lineWidth=2*q.life+.5;x.beginPath();x.arc(q.x,q.y,q.r,0,7);x.stroke()}
      x.globalCompositeOperation='source-over';
      if(stage){if(shake>.1){stage.style.transform=`translate(${((Math.random()-.5)*shake).toFixed(1)}px,${((Math.random()-.5)*shake).toFixed(1)}px)`;shake*=.84}else if(shake){shake=0;stage.style.transform=''}}}
    function stop(){cancelAnimationFrame(raf);removeEventListener('resize',size);cv=null;W=0;ash=[];sparks=[];shock=[]}
    return{make,burst,kick,tint,stop}})();
  let grainUrl='';
  function grainTex(){if(grainUrl)return grainUrl;const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),d=g.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);return grainUrl=c.toDataURL()}

  // The clown flies to every signal that lights up and answers each click with a move: thumbs up, a spin, a dance,
  // or thumbs down and a shaken head. Every 15th hit he does a flip and cheers.
  const buddy=(()=>{
    const GOOD=[['hop','thumbs'],['spin','up'],['wiggle','thumbs'],['jump','up'],['slide','thumbs'],['twist','up']],BAD=[['shake','down'],['slump','down'],['dizzy','down']];
    const MOVE={
      hop:[{transform:'none'},{transform:'translateY(-26px) scaleY(1.06)'},{transform:'translateY(0) scale(1.1,.88)'},{transform:'none'}],
      spin:[{transform:'none'},{transform:'scaleX(-1) translateY(-10px)'},{transform:'scaleX(1) translateY(-14px)'},{transform:'none'}],
      wiggle:[{transform:'rotate(0)'},{transform:'rotate(-16deg)'},{transform:'rotate(14deg)'},{transform:'rotate(-10deg)'},{transform:'rotate(0)'}],
      jump:[{transform:'none'},{transform:'translateY(-34px) rotate(-12deg)'},{transform:'translateY(-30px) rotate(12deg)'},{transform:'translateY(0) scale(1.12,.86)'},{transform:'none'}],
      slide:[{transform:'none'},{transform:'translateX(-18px) skewX(12deg)'},{transform:'translateX(16px) skewX(-12deg)'},{transform:'none'}],
      twist:[{transform:'none'},{transform:'rotate(-20deg) translateX(-8px)'},{transform:'rotate(20deg) translateX(8px)'},{transform:'rotate(-12deg)'},{transform:'none'}],
      shake:[{transform:'none'},{transform:'translateX(-9px) rotate(-6deg)'},{transform:'translateX(9px) rotate(6deg)'},{transform:'translateX(-6px)'},{transform:'none'}],
      slump:[{transform:'none'},{transform:'translateY(8px) scale(1.12,.8)'},{transform:'translateY(6px) scale(1.08,.84)'},{transform:'none'}],
      dizzy:[{transform:'rotate(0)'},{transform:'rotate(-25deg) translateX(-6px)'},{transform:'rotate(20deg) translateX(6px)'},{transform:'rotate(-10deg)'},{transform:'rotate(0)'}]};
    let box,img,x=0,y=0,hold=0,frame=0,tick=0,n=0;
    function set(p){img.src=clown.url(p)}
    function make(){box=el('div','gclown');box.setAttribute('aria-hidden','true');img=el('img');img.alt='';box.append(img);set('wave');
      clearInterval(tick);tick=setInterval(()=>{if(box&&performance.now()>hold)set(++frame%2?'wave2':'wave')},260);return box}
    function to(i,ms){if(!box)return;const r=pads[i].getBoundingClientRect(),nx=r.left+r.width/2,ny=r.top+6;
      if(!x){x=nx;y=ny}const peak=Math.min(y,ny)-70-Math.random()*40;
      box.animate([{transform:`translate(${x}px,${y}px)`},{transform:`translate(${(x+nx)/2}px,${peak}px)`},{transform:`translate(${nx}px,${ny}px)`}],{duration:ms,easing:'cubic-bezier(.3,.7,.4,1)',fill:'forwards'});x=nx;y=ny}
    function move(name,pose,ms=520){if(!img)return;set(pose);hold=performance.now()+ms;img.animate(MOVE[name],{duration:ms,easing:'ease-in-out'})}
    function good(up){n++;if(n%15===0){flip(up);return}if(up){cheer(up);shout(up,true)}const [m,p]=GOOD[Math.floor(Math.random()*GOOD.length)];move(m,p)}
    function bad(){const [m,p]=BAD[Math.floor(Math.random()*BAD.length)];move(m,p,620)}
    function shout(up,small){const [a,b]=up?CHEERS[up-2]:['JIPPIEH!','やったー！'],m=el('div','manga'+(small?' small':''));m.append(el('b','',a),el('small','',b));const side=x>innerWidth/2+40?-1:1,off=small?135:185;m.style.left=Math.max(130,Math.min(innerWidth-130,x+side*off))+'px';m.style.top=(y+4)+'px';/* beside the clown: the combo display above stays free */root.append(m);later(()=>m.remove(),1300)}
    function flip(up){const back=Math.random()<.5;set('up');hold=performance.now()+1000;
      img.animate([{transform:'none'},{transform:'translateY(-40px) scale(1.1,.9)',offset:.15},{transform:`translateY(-90px) rotate(${back?-180:180}deg)`,offset:.5},{transform:`translateY(-30px) rotate(${back?-360:360}deg)`,offset:.85},{transform:'translateY(0) scale(1.15,.85)',offset:.93},{transform:'none'}],{duration:900,easing:'ease-in-out'});
      if(up)cheer(up);else jippie();scene.burst(x,y,'#ffcf6b',40);shout(up)}
    function reset(){n=0}
    function drop(){clearInterval(tick);box=img=null;x=0}
    return{make,to,good,bad,reset,drop,get el(){return box}};
  })();

  function cell(name,label,value){const e=el('div','cell '+name);e.append(el('small','',label),shown[name]=el('b','',value));return e}
  function switchBtn(text,sign,key){const b=icon(el('button','',text),sign);b.type='button';const mark=()=>{const on=localStorage[key]!=='off'&&allowed();b.setAttribute('aria-pressed',on);b.title=text+(on?' on':' off')+(key==='gameMusic'?' (M)':'')};
    b.onclick=()=>{if(!allowed()){localStorage.sound='on';localStorage[key]='on'}else localStorage[key]=localStorage[key]==='off'?'on':'off';root.querySelectorAll('.corner button[aria-pressed]').forEach(x=>x.mark());mix()};b.mark=mark;mark();return b}
  function open(){
    if(root)return;root=el('div','game');root.setAttribute('role','dialog');root.setAttribute('aria-label','Similaun+D Beat');
    const hud=el('div','hud');hud.append(cell('score','Score','0'),cell('mult','Combo','×1'),cell('time','Time','60'));const seat=el('div','seat');shown.mult.parentNode.replaceWith(seat);seat.append(fire.make(),shown.mult.parentNode);bar=el('div','bar');bar.append(el('i'));
    const grid=el('div','pads');pads=COLORS.map((c,i)=>{const p=el('button','pad');p.type='button';p.style.setProperty('--c',c);p.setAttribute('aria-label',NAMES[i]+', key '+KEYS[i]+' or '+ROWS[i].toUpperCase());
      p.insertAdjacentHTML('beforeend','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+GLYPHS[i]+'</svg>');p.append(el('span','',KEYS[i]),el('span','alt',ROWS[i].toUpperCase()));
      p.onpointerdown=e=>{e.preventDefault();press(i)};grid.append(p);return p});
    stage=el('div','stage');stage.append(hud,bar,grid);
    const corner=el('div','corner'),quit=icon(el('button','','Close'),'x');quit.type='button';quit.onclick=close;
    corner.append(switchBtn('Music','music','gameMusic'),switchBtn('Effects','wave','gameFx'),quit);
    const grain=el('div','grain');grain.style.backgroundImage='url('+grainTex()+')';
    card=el('div','card');buddy.make();root.append(scene.make(),el('div','vig'),stage,buddy.el,corner,card,grain);document.body.append(root);
    audio();A?.c.resume?.();drone();droneLevel(.09);
    requestAnimationFrame(()=>buddy.to(1,1));
    document.addEventListener('keydown',key);document.addEventListener('visibilitychange',away);welcome()}
  function show(...parts){card.replaceChildren(el('div'));card.firstChild.append(...parts);card.hidden=false}
  function buttons(...list){const r=el('div','buttons');for(const [text,fn,main] of list){const b=el('button',main?'main':'',text);b.type='button';b.onclick=fn;r.append(b)}return r}
  // the way to the bigger game
  function more(){const p=el('p','more','Want more? '),b=el('button','','Get SouthRush, a rhythm run through South Tyrol');b.type='button';b.onclick=southRush;p.append(b);return p}
  function title(text){const h=el('h2');[...text].forEach((ch,k)=>{const sp=el('span','',ch);sp.style.animationDelay=(k*.07)+'s';h.append(sp)});return h}
  function keysHint(){const k=el('div','keys');k.append('Keys',...[...KEYS].map(c=>el('kbd','',c)),'or',...[...ROWS.toUpperCase()].map(c=>el('kbd','',c)),'· M music');return k}
  function welcome(){const best=+localStorage.gameBest||0;
    const mascot=el('img','mascot');mascot.src=clown.url('thumbs');mascot.alt='';
    show(mascot,el('div','over','Similaun+D · Signal run'),title('Beat'),el('p','','A signal lights up with the beat and the clown jumps onto it. Tap it before the next one lights up. Fast taps score more, hits in a row raise the combo: from ×3 it catches fire. Every 15th hit earns a flip.'),el('p','','One minute. The beat gets faster.'+(best?' Your record: '+best.toLocaleString()+' points.':'')),keysHint(),buttons(['Start',start,1],['Close',close]),more());card.querySelector('.main').focus()}
  function start(){
    audio();A?.c.resume?.();mix();droneLevel(.035);
    s={run:false,score:0,combo:0,best:0,hits:0,miss:0,wrong:0,lit:-1,got:true,next:0,beats:0,level:0,called:11};disp=0;buddy.reset();paint(0);pads.forEach(p=>p.className='pad');
    let n=3;const count=()=>{if(!s)return;if(!n){card.hidden=true;s.run=true;s.start=performance.now();sfx.start();requestAnimationFrame(loop);return}show(el('div','ready','Get ready'),el('div','count',String(n)));sfx.tick(n);n--;later(count,700)};count()}
  function paint(t){disp+=(s.score-disp)*.25;if(Math.abs(s.score-disp)<1)disp=s.score;shown.score.textContent=Math.round(disp).toLocaleString();shown.mult.textContent='×'+mult();if(s.level!==mult())fire.level(s.level=mult());
    const left=Math.max(0,Math.ceil((LEN-t)/1000));if(s.run&&left&&left<s.called){s.called=left;sfx.last(left)}shown.time.textContent=left;shown.time.parentNode.classList.toggle('low',!!s.run&&left<=10);bar.firstChild.style.transform='scaleX('+Math.max(0,1-t/LEN)+')'}
  const mult=()=>Math.min(8,1+Math.floor(s.combo/5));
  function loop(now){
    if(!s||!s.run)return;const t=now-s.start;
    if(t>=LEN){paint(LEN);finish();return}
    if(t>=s.next){if(!s.got)missed();beat(t)}
    paint(t);requestAnimationFrame(loop)}
  function beat(t){
    let i;do i=Math.floor(Math.random()*6);while(i===s.lit);
    pads.forEach(p=>p.classList.remove('lit'));s.lit=i;s.got=false;s.at=t;s.next=t+gap(t);s.beats++;restart(pads[i],'lit');buddy.to(i,Math.min(320,gap(t)*.6));
    const g=root.querySelector('.pads');g.classList.add('beat');later(()=>g.classList.remove('beat'),110);scene.tint(COLORS[i]);
    groove(s.beats-1);if(s.beats%3===0)sfx.whoosh()}
  function restart(e,cls){e.classList.remove(cls);void e.offsetWidth;e.classList.add(cls)}
  function at(i){const r=pads[i].getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}
  function pop(i,text,color){const [x,y]=at(i),p=el('div','pop',text);p.style.left=x+'px';p.style.top=y+'px';p.style.color=color;root.append(p);later(()=>p.remove(),850)}
  function press(i){
    if(!s||!s.run)return;const t=performance.now()-s.start,[x,y]=at(i);
    if(i===s.lit&&!s.got){
      s.got=true;s.hits++;const before=mult();s.combo++;s.best=Math.max(s.best,s.combo);
      const quick=Math.max(0,1-(t-s.at)/gap(s.at)),points=Math.round((100+150*quick)*mult());s.score+=points;
      pads[i].classList.remove('lit');restart(pads[i],'hit');scene.burst(x,y,COLORS[i],20+mult()*3);scene.kick(2+mult()*.6);sfx.hit(i);pop(i,'+'+points,'#fff4dc');buddy.good(mult()>before?mult():0);
      if(mult()>before){later(()=>pop(i,'×'+mult(),'#ffcf6b'),180);sfx.combo();scene.kick(9);restart(root.querySelector('.hud .mult'),'up')}}
    else{s.wrong++;s.combo=0;s.score=Math.max(0,s.score-50);restart(pads[i],'wrong');scene.burst(x,y,'#8d979e',8);scene.kick(10);sfx.wrong();pop(i,'−50','#c9ced2');buddy.bad()}
    paint(t)}
  function missed(){s.miss++;s.combo=0;const i=s.lit;pads[i].classList.remove('lit');pop(i,'missed','#8d979e');sfx.miss();buddy.bad()}
  function finish(){
    s.run=false;fire.level(0);pads.forEach(p=>p.classList.remove('lit'));shown.time.parentNode.classList.remove('low');droneLevel(.09);
    const best=+localStorage.gameBest||0,record=s.score>best;if(record)localStorage.gameBest=s.score;
    const share=s.beats?Math.round(100*s.hits/s.beats):0,grade=share>=92?'S':share>=80?'A':share>=65?'B':share>=45?'C':'D';
    const stat=(label,value)=>{const d=el('div');d.append(el('small','',label),el('b','',value));return d},stats=el('div','stats');stats.append(stat('Caught',share+' %'),stat('Streak',String(s.best)),stat('Wrong',String(s.wrong)));
    show(el('div','over',record?'New record':'Run complete'),el('div','grade',grade),el('div','big',s.score.toLocaleString()+' pts'),stats,
      el('p','',s.hits+' of '+s.beats+' signals caught. '+(record?(best?'Your old record was '+best.toLocaleString()+'.':'Your first record.'):'Your record: '+best.toLocaleString()+' points.')),buttons(['Play again',start,1],['Close',close]),more());
    card.querySelector('.main').focus();sfx.end(record);
    if(record&&best)later(()=>jelly.show(),900)} // a beaten record earns the big show
  function key(e){
    if(document.querySelector('canvas.show'))return;
    if(e.key==='Escape'){e.preventDefault();close();return}
    if((e.key==='m'||e.key==='M')&&!e.ctrlKey){e.preventDefault();root.querySelector('.corner button').click();return}
    if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return; // a held key counts once
    const i=Math.max(KEYS.indexOf(e.key),ROWS.indexOf(e.key.toLowerCase()));if(i>=0&&e.key.length===1&&s?.run){e.preventDefault();press(i)}}
  function away(){if(document.hidden&&s?.run){s.run=false;s.paused=performance.now()-s.start;droneLevel(.09);show(el('h2','','Paused'),buttons(['Continue',()=>{card.hidden=true;s.start=performance.now()-s.paused;s.run=true;droneLevel(.035);requestAnimationFrame(loop)},1],['Close',close]))}}
  function close(){timers.forEach(clearTimeout);timers=[];s=null;buddy.drop();fire.stop();scene.stop();stage=null;root?.remove();root=null;document.removeEventListener('keydown',key);document.removeEventListener('visibilitychange',away);A?.c.close?.();A=null;$('input')?.focus()}
  return{open,close};
})();

// ---------- the welcome tour: on the first start the clown shows the seven most important places ----------
const tour=(()=>{
  const STEPS=[
    ['new','New chat','Starts a fresh chat. Your earlier chats stay in the list below, grouped by day. Search them with Ctrl+K.','hop','wave'],
    ['box','Your message','Write or paste a text here. Drop a picture or a Word, PDF or Excel file onto it, or use Add file.','peek','thumbs'],
    ['web','Web','Off: everything stays on this computer. On: Similaun+D may also search the internet for this chat.','spin','wave'],
    ['pict','Picture','Switch it on and describe a picture, or add a picture and say what to change.','wiggle','thumbs'],
    ['mode','Fast or Careful','Fast answers at once. Careful thinks first: slower, but better with long or tricky texts.','dash','wave'],
    ['memory','About me','A few notes about you, your job and your style. Similaun+D uses them when it writes for you. Next to it: Google and the internet log.','bow','thumbs'],
    ['settings','Settings','Look, text size, Google, performance, sounds, the little game and this tour again.','jump','thumbs']];
  let root,i=0,timer;
  function place(){
    const [id,title,text,move,pose]=STEPS[i][0]==='pict'&&canPaint===false?['nopaint','Pictures','Making pictures is not available on this computer: it needs a suitable graphics card and the picture maker from Setup. Everything else works as usual.','wiggle','thumbs']:STEPS[i],target=$(id);if(!target||!target.getClientRects().length){next(1);return}
    const r=target.getBoundingClientRect(),pad=6,spot=root.querySelector('.spot'),card=root.querySelector('.tcard');
    Object.assign(spot.style,{left:r.left-pad+'px',top:r.top-pad+'px',width:r.width+pad*2+'px',height:r.height+pad*2+'px'});
    const buddy=card.querySelector('.buddy');buddy.className='buddy';void buddy.offsetWidth;buddy.className='buddy '+move;buddy.src=clown.url(pose);clearInterval(timer);
    if(pose==='wave'){let f=0;timer=setInterval(()=>buddy.src=clown.url(++f%2?'wave2':'wave'),260)}
    card.querySelector('h2').textContent=title;card.querySelector('p').textContent=text;card.querySelector('.count').textContent=(i+1)+' of '+STEPS.length;
    card.querySelector('.back').hidden=i===0;const go=card.querySelector('.go');go.textContent=i===STEPS.length-1?"Let's go":'Next';
    const w=card.offsetWidth,h=card.offsetHeight,below=r.bottom+16+h<innerHeight;
    card.style.left=Math.max(12,Math.min(r.left+r.width/2-w/2,innerWidth-w-12))+'px';
    card.style.top=(below?r.bottom+16:Math.max(12,r.top-16-h))+'px';
    card.setAttribute('aria-label','Tour, step '+(i+1)+' of '+STEPS.length+': '+title);go.focus();
  }
  function next(d){i+=d;if(i<0)i=0;if(i>=STEPS.length){close();return}place()}
  function key(e){if(e.key==='Escape'){e.preventDefault();close()}else if(e.key==='ArrowRight')next(1);else if(e.key==='ArrowLeft')next(-1)}
  function start(){
    if(root)return;i=0;root=el('div','tour');root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');
    const card=el('div','tcard'),buddy=el('img','buddy'),words=el('div'),row=el('div','tbuttons');buddy.alt='';
    const skip=el('button','plain','Skip tour'),back=el('button','plain back','Back'),go=el('button','main go','Next');
    for(const b of [skip,back,go])b.type='button';skip.onclick=close;back.onclick=()=>next(-1);go.onclick=()=>next(1);
    row.append(el('span','count'),skip,back,go);words.append(el('h2'),el('p'));card.append(buddy,words,row);
    root.append(el('div','spot'),card);document.body.append(root);document.addEventListener('keydown',key);addEventListener('resize',place);place();
  }
  function close(){clearInterval(timer);root?.remove();root=null;localStorage.tour='done';document.removeEventListener('keydown',key);removeEventListener('resize',place);$('input')?.focus()}
  if(localStorage.tour!=='done')setTimeout(()=>{if(!document.querySelector('dialog[open]'))start()},1400);
  return{start};
})();

// ---------- the dancer: every 2 to 3 minutes the clown dances for 10 to 20 seconds on top of the message field ----------
// Pop moves: moonwalk, robot, floss, disco point, pirouette, vogue, jump. He waits while you type, while a dialog or the tour is open,
// when the window is in the background, and never dances with "reduced motion". Settings › Dancing clown turns him off; a click sends him away.
const dancer=(()=>{
  const MOVES={
    moonwalk:t=>({x:-t*34,y:-Math.abs(Math.sin(t*6.3))*3,r:0,sx:1,face:1,pose:'thumbs'}),
    robot:t=>{const s=Math.floor(t*4)%4;return{x:[0,4,0,-4][s],y:[0,-3,0,-3][s],r:[0,-12,0,12][s],sx:1,face:s<2?1:-1,pose:s%2?'wave':'thumbs'}},
    floss:t=>({x:Math.sin(t*13)*9,y:0,r:Math.sin(t*13+1.6)*11,sx:1,face:1,pose:Math.sin(t*13)>0?'wave':'thumbs'}),
    disco:t=>{const up=Math.floor(t*2)%2===0;return{x:0,y:up?-4:0,r:up?-16:10,sx:1,face:up?1:-1,pose:up?'wave2':'thumbs'}},
    pirouette:t=>({x:0,y:-Math.abs(Math.sin(t*3.1))*10,r:0,sx:Math.cos(t*Math.PI*2.4),face:1,pose:'wave'}),
    vogue:t=>{const s=Math.floor(t*2.5)%3;return{x:[0,-6,6][s],y:0,r:[-8,14,-14][s],sx:1,face:s===1?-1:1,pose:s===1?'wave2':'thumbs'}},
    jump:t=>{const p=(t*1.6)%1,h=Math.sin(p*Math.PI);return{x:0,y:-h*26,r:(p-.5)*24,sx:p>.92||p<.08?1.12:1,sy:p>.92||p<.08?.86:1,face:1,pose:h>.5?'wave2':'thumbs'}}};
  const ORDER=Object.keys(MOVES),SIZE=72;
  let img,notes,raf=0,timer=0,until=0,start=0,typed=0,base=0,list=[];
  const off=()=>localStorage.dance==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches;
  const blocked=()=>document.hidden||document.querySelector('dialog[open],.tour')||Date.now()-typed<8000;
  document.addEventListener('keydown',()=>{typed=Date.now()},true);
  function later(){clearTimeout(timer);timer=setTimeout(()=>off()?later():blocked()?(clearTimeout(timer),timer=setTimeout(later,15000)):go(),(120+Math.random()*60)*1000)}
  function go(){
    const box=$('box');if(img||!box||!box.getClientRects().length){later();return}
    const len=(10+Math.random()*10)*1000;start=performance.now();until=start+len;
    list=ORDER.slice().sort(()=>Math.random()-.5);base=.62+Math.random()*.2;
    img=el('img','dancer');img.alt='';img.setAttribute('aria-hidden','true');img.title='Click to send me away';img.onclick=stop;
    notes=el('div','dancenotes');notes.setAttribute('aria-hidden','true');document.body.append(notes,img);frame(start);
  }
  function note(X,Y){const n=el('span','',Math.random()<.5?'♪':'♫');n.style.left=X+'px';n.style.top=Y+'px';n.style.color=['#ff3b47','#ff9a1f','#ffe81f','#2bd45a','#3d8bff','#b45cff'][Math.floor(Math.random()*6)];notes.append(n);setTimeout(()=>n.remove(),1600)}
  let lastNote=0;
  function frame(now){
    if(!img)return;const box=$('box'),r=box?.getBoundingClientRect();
    if(!r||!r.width||document.querySelector('dialog[open],.tour')){stop();return}
    const t=(now-start)/1000,left=(until-now)/1000;if(left<=0){stop();return}
    const step=2.4,move=MOVES[list[Math.floor(t/step)%list.length]],m=move(t%step);
    const enter=Math.min(1,t/.5),leave=Math.min(1,left/.5),show=Math.min(enter,leave);
    const X=r.left+r.width*base+(m.x||0),Y=r.top-SIZE+6+(m.y||0)+(1-show)*SIZE*.8;
    img.src=clown.url(m.pose);img.style.left=X+'px';img.style.top=Y+'px';img.style.opacity=show;
    img.style.transform=`rotate(${m.r||0}deg) scale(${(m.sx||1)*(m.face||1)},${m.sy||1})`;
    if(now-lastNote>700&&show>.9){lastNote=now;note(X+SIZE*(Math.random()<.5?.1:.8),Y)}
    raf=requestAnimationFrame(frame);
  }
  function stop(){cancelAnimationFrame(raf);img?.remove();notes?.remove();img=notes=null;later()}
  later();
  return{now:()=>{if(!off())go()},stop,toggle:()=>{localStorage.dance=localStorage.dance==='off'?'on':'off';if(localStorage.dance==='off')stop()},on:()=>localStorage.dance!=='off'};
})();
