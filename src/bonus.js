'use strict';
let weatherSound,storm;
function rumble(thunder=false,power=1){
 if(save.muted||!window.AudioContext)return;
 try{
 const ac=weatherSound??=new AudioContext();if(ac.state==='suspended')ac.resume();
 const dur=thunder?1.18:.29,g=ac.createGain(),f=ac.createBiquadFilter(),b=ac.createBuffer(1,Math.floor(ac.sampleRate*dur),ac.sampleRate),d=b.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const src=ac.createBufferSource();src.buffer=b;src.connect(f);f.connect(g);g.connect(ac.destination);
 f.type=thunder?'lowpass':'bandpass';f.frequency.value=thunder?240:1450+Math.random()*650;
 const t=ac.currentTime;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(thunder?.26*power:.066,t+.027);g.gain.exponentialRampToValueAtTime(.0001,t+dur);src.start();src.onended=()=>g.disconnect()
 }catch{}
}
const hills=`<svg class="landscape" viewBox="0 0 1000 396" preserveAspectRatio="none" aria-hidden="true">
<circle cx="845" cy="76" r="44" fill="#ffe390"/><circle cx="845" cy="76" r="57" fill="none" stroke="#ffefab" stroke-width="4" stroke-dasharray="5 9"/>
<g id="rainbow" opacity="0">${['#f7937c','#f5b464','#f4db74','#86cf91','#74b9d7','#bb9fd3'].map((c,i)=>`<circle cx="500" cy="361" r="${316-i*15}" stroke="${c}" fill="none" stroke-width="16"/>`).join('')}</g>
<g fill="#fff" opacity=".65"><path d="M40 95q-7-27 31-24 17-47 68-17 31-19 48 14 33-3 39 27zM571 56q-1-19 24-17 24-39 61-3 23-14 47 20Z"/></g>
<path d="M0 212q235-110 498 0T1000 165v231H0" fill="#92b578"/>
<path d="M0 253q156-41 353-25T739 202t261 53v141H0Z" fill="#70a26a"/>
<path d="M0 277Q221 242 480 274T1000 253v143H0Z" fill="#bfc86c"/>
<path d="M0 313Q500 285 1000 309v87H0Z" fill="#dc9a5e"/>
<path d="M0 322Q500 294 1000 318v78H0Z" fill="#a86642"/>
${Array.from({length:110},(_,i)=>`<ellipse cx="${(i*217)%1000}" cy="${320+(i*i*19%76)}" rx="${3+(i%6)}" ry="2" fill="#eebe86" opacity=".39"/>`).join('')}</svg>`;
function sprout(k){return `<div class="plant" style="left:${k*20+10}%" id="plant${k}"><svg viewBox="0 0 140 194" aria-hidden="true"><path d="M70 185Q65 91 72 36" stroke="#427438" stroke-linecap="round" stroke-width="9" fill="none"/>
 ${Array.from({length:6},(_,j)=>`<g transform="translate(70 ${161-j*21}) scale(${j%2?-1:1} 1)"><g class="leaf"><path d="M0 0 Q-11-53-64-38 Q-39-32 0 0" fill="${j%2?'#398355':'#67a732'}" stroke="#32703b" stroke-width="2.5"/><path d="M-5-6Q-23-32-51-36" fill="none" stroke="#c3d76d" stroke-width="2.5"/></g></g>`).join('')}
 <g class="ears"><path d="M71 44l-13-26M71 44l3-33M71 44l15-29" stroke="#d28828" stroke-width="5" stroke-linecap="round"/><g transform="rotate(20 82 98)"><ellipse cx="82" cy="98" rx="14" ry="28" fill="#ffcc47" stroke="#bb6c26" stroke-width="3"/>${Array.from({length:5},(_,j)=>`<path d="M72 ${84+7*j}h20" stroke="#e98d31" stroke-width="2"/>`).join('')}<path d="M82 73v46" stroke="#ee9e38" stroke-width="3"/></g></g></svg></div>
 <div class="kidplot" style="left:${k*20+10}%" id="kp${k}">${av(k)}<b>${kids[k]}</b><div class="water" aria-label="Water level"><i id="water${k}"></i></div></div>`}
function garden(){
 render(head('A field waiting for rain','The children are pretending to be thirsty corn plants. You lead the storm!')+
 `<section class="panel weather"><div id="sky" aria-label="Rain game. After three claps, press the left and right arrows to move and hold Space to rain." tabindex="0">${hills}
 ${kids.map((n,i)=>sprout(i)).join('')}
 <div id="cloud"><svg viewBox="0 0 200 92" aria-hidden="true"><path d="M31 85C-7 83 0 34 38 37 40 14 70 3 91 15 119-10 165 7 166 39 203 36 206 83 170 85Z" fill="#f8ffff"/><path d="M14 73q0-25 31-22 15-37 54-19 24-9 39 12 39-7 50 32l-15 8H30Z" fill="#b0c6d1"/><path d="M6 63q20-16 40-3 19-23 56-8 25-16 49 4 28-5 44 9-1 19-25 20H31Q3 83 6 63" fill="#7795aa"/></svg>
 <div class="drops">${Array.from({length:23},(_,i)=>`<i style="left:${9+i*13%81}%;animation-delay:-${i*69}ms"></i>`).join('')}</div></div>
 <div id="flash"></div></div><div id="weatherfoot"><div id="goal" role="status"></div><div class="row center" id="rainbuttons"></div></div></section><div class="endrow">${backToGames()}</div>`);
 const s=storm={round:0,x:50,amt:[0,0,0,0,0],hold:false,over:false,prev:0,beat:0,wet:0,keys:new Set()};
 const sky=$('sky');
 function point(e){const r=sky.getBoundingClientRect();s.x=Math.min(90,Math.max(10,100*(e.clientX-r.left)/r.width))}
 sky.onpointerdown=e=>{if(s.round<3||s.over)return;sky.setPointerCapture(e.pointerId);point(e);s.hold=true};
 sky.onpointermove=e=>{if(sky.hasPointerCapture(e.pointerId))point(e)};
 sky.onlostpointercapture=sky.onpointercancel=sky.onpointerup=()=>s.hold=false;
 function key(e){
 if(modal.open||e.altKey||e.metaKey||s.over||!['ArrowLeft','ArrowRight','Space'].includes(e.code))return;
 if(e.code==='Space'&&e.target.tagName==='BUTTON'&&e.target.id!=='thunder'&&e.target.id!=='shower')return;
 e.preventDefault();
 if(e.type==='keyup'){s.keys.delete(e.code);return}
 if(s.round<3){if(e.code==='Space'&&!e.repeat)clap();return}
 s.keys.add(e.code)
 }
 function blur(){s.keys.clear();s.hold=false}
 window.addEventListener('keydown',key);window.addEventListener('keyup',key);window.addEventListener('blur',blur);
 let raf,spurt=0;
 function step(t){
 if(s.over)return;
 const dt=Math.min(.067,(t-(s.prev||t))/1000);s.prev=t;
 if(modal.open)blur();
 let rain=s.round>=3&&(s.hold||s.keys.has('Space')||s.pulse>t)&&!modal.open;
 s.x=Math.max(10,Math.min(90,s.x+((s.keys.has('ArrowRight')?1:0)-(s.keys.has('ArrowLeft')?1:0))*dt*42));
 $('cloud').style.left=s.x+'%';sky.classList.toggle('raining',rain);
 let k=Math.min(4,Math.floor(s.x/20));
 if(rain){
 if(t>spurt){rumble();spurt=t+160-s.wet*22}
 const a=s.amt[k];
 if(a<1){
 let val=s.amt[k]=Math.min(1,a+dt*(.6+.14*s.wet));
 let plant=$('plant'+k);plant.style.setProperty('--bend',Math.round(76*(1-val))+'deg');plant.style.setProperty('--height',.63+.37*val);plant.style.setProperty('--sat',.64+.36*val);$('water'+k).style.width=val*100+'%';
 if(val===1){plant.classList.add('healthy');$('kp'+k).classList.add('watered');s.wet++;weatherLabel()}
 }
 }
 if(!s.over)raf=requestAnimationFrame(step)
 }
 weatherLabel();raf=requestAnimationFrame(step);
 stopExtra=()=>{cancelAnimationFrame(raf);window.removeEventListener('keydown',key);window.removeEventListener('keyup',key);window.removeEventListener('blur',blur)}
}
function weatherLabel(){
 let s=storm,buttons=$('rainbuttons');
 if(s.round<3){
 $('goal').innerHTML=`<strong>Make three claps of thunder</strong><p class="subtle">Clap or press Space. The thunder gets louder.</p>`;
 if(!$('thunder'))buttons.innerHTML=B('Clap · 0 / 3','clap()','action','bolt','','thunder');
 $('thunder').innerHTML=I('bolt')+'Clap · '+s.round+' / 3';return
 }
 if(s.wet===5){
 s.over=true;$('sky').className='sunny';document.querySelector('.heading h1').textContent='A field full of life';$('cloud').style.opacity=0;$('rainbow').style.opacity=1;
 $('goal').innerHTML='<strong>The whole field is growing!</strong><p class="subtle">The plants asked for rain without a word. What does your heart ask for?</p>';
 buttons.innerHTML=B('Play again','garden()','action','replay');return
 }
 $('goal').innerHTML=`<strong>Water all five plants · ${s.wet} of 5</strong><p class="subtle">Hold and drag over the corn, or use ← → and hold Space.</p>`;
 if(!$('shower')){
 buttons.innerHTML=C('prev','moveStorm(-1)','Move cloud left')+B('Rain','storm.pulse=performance.now()+540','filled','rain','','shower')+C('next','moveStorm(1)','Move cloud right');
 $('shower').onpointerdown=e=>{e.target.closest('button').setPointerCapture(e.pointerId);storm.hold=true};$('shower').onlostpointercapture=$('shower').onpointerup=$('shower').onpointercancel=()=>storm.hold=false
 }
}
function moveStorm(dir){storm.x=Math.max(10,Math.min(90,10+20*(Math.floor(storm.x/20)+dir)))}
function clap(){if(storm.round>=3)return;storm.round++;rumble(true,storm.round);$('flash').animate([{opacity:.48},{opacity:0}],{duration:370});$('cloud').animate([{marginTop:'0px'},{marginTop:'-6px'},{marginTop:'0px'}],{duration:230});weatherLabel()}
ico.pad='M8 6h8q3 0 4 4l2 7q0 4-3 3l-4-4H9l-4 4q-4 1-3-3l2-7q1-4 4-4Z M6 11h4m-2-2v4m7-2h.1m2 2h.1';
ico.rotate='M19 9a8 8 0 1 0 0 7M14 9h6V3';
ico.bulb='M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4';
ico.grid='M3 3h7v7H3z M14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z';
const flowerIcon=`<svg viewBox="0 0 80 80" aria-hidden="true">${Array.from({length:7},(_,i)=>`<ellipse cx="40" cy="21" rx="12" ry="17" fill="#f98365" stroke="#c85342" stroke-width="2" transform="rotate(${i*360/7} 40 40)"/>`).join('')}<circle cx="40" cy="40" r="14" fill="#ffda63" stroke="#cd7534" stroke-width="2"/></svg>`;
const pearl=`<svg viewBox="0 0 88 88" aria-hidden="true"><path d="M43 60Q12 61 5 37Q1 22 17 24Q17 10 32 16Q44 1 56 16Q72 10 72 24Q91 21 82 39Q71 60 43 60Z" fill="#ffa18f" stroke="#cb5d4b" stroke-width="2.7"/><path d="m16 25 22 27m-6-36 10 34m13-34-8 36m25-28L51 52" stroke="#e37665" stroke-width="3"/><path d="M7 50Q38 33 81 50Q80 67 43 79Q9 69 7 50Z" fill="#ed7964" stroke="#bf554b" stroke-width="2"/><ellipse cx="44" cy="51" rx="36" ry="11" fill="#ffddab"/><circle cx="44" cy="39" r="17" fill="#d5eaf4" stroke="#b98879" stroke-width="1.6"/><circle cx="42" cy="36" r="14" fill="#fff9eb"/><circle cx="38" cy="31" r="6" fill="white"/></svg>`;
const faces=['#447d77','#e9a539','#4483a8','#d86a57','#8c728f'];
function games(){
 render(head('Minigames','Pick a game to play with the class. Your lesson will wait for you.','Apartment 3B')+`
 <div class="arcade">
 <button class="panel gameCard" onclick="circleGame(false)"><div class="splash tirePic"><div class="miniTire">${kids.map((n,k)=>av(k)).join('')}</div></div><div class="gtext"><div class="cap">Book 3 · Lesson 1</div><h2>Sharing</h2><p>Watch the video, then help all five friends stand inside one tire.</p><span>Watch &amp; play ${I('go')}</span></div></button>
 <button class="panel gameCard" onclick="matPuzzle()"><div class="splash sharepic"><div class="tinyMat">${[0,1,2,3,4].map((k)=>av(k)).join('')}</div></div><div class="gtext"><div class="cap">Bonus · Puzzle</div><h2>Mat puzzle</h2><p>Fit all five friends on one mat. Can you solve all three patterns?</p><span>Play puzzle ${I('go')}</span></div></button>
 <button class="panel gameCard" onclick="pairs()"><div class="splash shellpic"><div>${flowerIcon}</div><div>${pearl}</div></div><div class="gtext"><div class="cap">Bonus · Memory</div><h2>Pearl Pairs</h2><p>Remember where the pictures hide and match all six pairs.</p><span>Play pairs ${I('go')}</span></div></button>
 <button class="panel gameCard" onclick="garden()"><div class="splash rainpic">${hills}<div class="skyplant">${sprout(1)}${sprout(2)}${sprout(3)}</div></div><div class="gtext"><div class="cap">Bonus · Action</div><h2>Rain Garden</h2><p>Make thunder, steer a rain cloud and help every plant grow.</p><span>Make rain ${I('go')}</span></div></button></div>
 <div class="endrow">${B(save.progress?'Resume lesson':'Start Lesson 1',save.progress?'resumeLesson()':'begin()','outline','book','go')}</div>`);
}
function popSound(win=false){
 if(save.muted||!window.AudioContext)return;
 try{
  const ac=weatherSound??=new AudioContext();if(ac.state==='suspended')ac.resume();
  const f=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
  f.type='sine';f.frequency.setValueAtTime(win?430:250,t);f.frequency.exponentialRampToValueAtTime(win?1150:515,t+.064);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.06,t+.009);g.gain.exponentialRampToValueAtTime(.0001,t+(win?.26:.115));
  f.connect(g);g.connect(ac.destination);f.start();f.stop(t+.29)
 }catch{}
}
function backToGames(){return B('Minigames','games()','outline','grid')}
function pairs(){
 const icons=[pearl,flowerIcon,star(68,'#ebb333'),I('book'),I('heart'),I('rain')];
 const names=['pearl','flower','star','book','heart','rain'];
 const stack=[0,1,2,3,4,5,0,1,2,3,4,5];
 for(let i=stack.length-1;i>0;i--){let p=Math.floor(Math.random()*(i+1));[stack[p],stack[i]]=[stack[i],stack[p]]}
 let open=-1,matched=0,turn=0,locked=false,timer;
 render(head('Pearl Pairs','Turn over two cards. Can you find the matching pictures?')+`
 <section class="memory panel"><div class="matchboard">${stack.map((k,i)=>`<button class="tile" aria-label="Card ${i+1}, face down" data-i="${i}"><span class="cover">${star(45,'#fce5a2')}</span><span class="face f${k}">${icons[k]}</span></button>`).join('')}</div>
 <div id="matchinfo" class="row" role="status"></div></section><div class="endrow" id="pairbuttons">${backToGames()+B('Shuffle','pairs()','filled','replay')}</div>`);
 const cards=Array.from(document.querySelectorAll('.tile'));
 function status(){$('matchinfo').innerHTML=`<strong>${matched===6?'Every pair found!':matched+' of 6 pairs'}</strong><span>${turn} ${turn===1?'turn':'turns'}</span>`;}
 status();cards.forEach((b,i)=>b.onclick=()=>{
  if(locked||b.classList.contains('exposed'))return;
  b.classList.add('exposed');b.setAttribute('aria-label','Card '+(i+1)+', '+names[stack[i]]);
  if(open===-1){open=i;popSound();return}
  turn++;let j=open;open=-1;
  if(stack[i]===stack[j]){
    matched++;popSound(true);
    for(const p of [i,j]){cards[p].classList.add('found');cards[p].disabled=true}
    if(matched===6)$('pairbuttons').innerHTML=backToGames()+B('Play again','pairs()','action','replay');
  }else{
   popSound();locked=true;
   timer=setTimeout(()=>{for(const p of [i,j]){cards[p].classList.remove('exposed');cards[p].setAttribute('aria-label','Card '+(p+1)+', face down')}locked=false},970)
  }
  status()
 });
 stopExtra=()=>clearTimeout(timer)
}
const mats=[
 {cols:5,rows:2,off:[],title:'Side by side'},
 {cols:4,rows:3,off:[0,11],title:'Two flowers'},
 {cols:4,rows:4,off:[0,1,3,8,14,15],title:'The garden path'}
];
function matPuzzle(round=0){
 let selected=0,vertical=round===0,placed=Array(5).fill(null),history=[],hint=[],won=false,drag=null;
 const m=mats[round],range=Array.from({length:m.cols*m.rows},(_,i)=>i),spots=range.filter(i=>!m.off.includes(i));
 const roster=()=>kids.map((n,i)=>`<button class="friend" data-k="${i}" style="--c:${faces[i]}">${av(i)}<span>${n}</span></button>`).join('');
 render(head('Mat puzzle','Each friend needs two squares side by side. Leave the flowers free.')+`
 <div class="matArea">
 <section class="rugHolder"><div class="rugBorder"><div id="rug" style="--cols:${m.cols}">${range.map(i=>m.off.includes(i)?`<div class="blossom">${flowerIcon}</div>`:`<button data-spot="${i}" class="spot"></button>`).join('')}</div></div></section>
 <div class="panel puzzleControls"><div class="row puzzleTitle"><div class="cap">Mat ${round+1} / 3</div><b id="filledCount"></b></div>
 <h2 id="matName">${m.title}</h2><div id="roster">${roster()}</div>
 <p class="subtle" id="matHelp" role="status"></p>
 <div class="row matops" id="matops"><button class="filled" id="turn">${I('rotate')}Turn <span id="shape"></span></button><button class="mini" id="matundo">${I('undo')}Undo</button><button class="mini" id="hint">${I('bulb')}Hint</button></div>
 <div id="won" hidden></div></div></div>
 <div class="endrow">${backToGames()}${B('Restart mat','matPuzzle('+round+')','outline','replay')}</div>`);
 const rug=$('rug'),help=$('matHelp'),cells=[...rug.querySelectorAll('button')],rosterBtns=[...document.querySelectorAll('.friend')];
 const owner=i=>placed.findIndex(p=>p?.includes(i));
 const free=i=>spots.includes(i)&&owner(i)<0;
 function choose(i){
  if(won)return;
  if(placed[i]){history.push(placed.slice());vertical=placed[i][1]-placed[i][0]>1;placed[i]=null}
  selected=i;hint=[];paintMat();
 }
 function options(i,vert=vertical){
  const step=vert?m.cols:1;
  return [i+step,i-step].filter(j=>(vert||Math.floor(i/m.cols)===Math.floor(j/m.cols))&&free(j)&&free(i)).map(j=>[Math.min(i,j),Math.max(i,j)])
 }
 function solve(rem){
  if(!rem.length)return [];
  const i=rem[0];for(const j of [i+1,i+m.cols]){
   if(!rem.includes(j)||(j===i+1&&j%m.cols===0))continue;
   const rest=solve(rem.filter(q=>q!==i&&q!==j));
   if(rest)return [[i,j],...rest]
  }return null
 }
 function paintMat(msg=''){
  let n=placed.filter(Boolean).length;
  $('filledCount').textContent=n+' of 5 friends';
  $('turn').setAttribute('aria-label',vertical?'Turn from vertical to horizontal':'Turn from horizontal to vertical');
  $('shape').className=vertical?'tall':'wide';
  $('matundo').disabled=history.length===0;
  rosterBtns.forEach((el,i)=>{
   el.classList.toggle('seated',!!placed[i]);el.setAttribute('aria-pressed',selected===i);
   el.setAttribute('aria-label',kids[i]+(placed[i]?', on the mat':', waiting'));
  });
  for(const c of cells){
   let i=+c.dataset.spot,k=owner(i),taken=k>=0;
   c.className='spot'+(hint.includes(i)?' hint':'');c.style.removeProperty('--c');
   c.setAttribute('aria-label','Row '+(1+Math.floor(i/m.cols))+', column '+(1+i%m.cols)+', '+(taken?kids[k]:'empty'));
   if(taken){
    let pair=placed[k],first=pair[0]===i,tall=pair[1]-pair[0]>1;
    c.classList.add('occupied',tall?'v':'h',first?'first':'last');c.style.setProperty('--c',faces[k]);
    c.innerHTML=first?av(k):`<span>${kids[k]}</span>`
   }else c.innerHTML='<span class="emptySpot"></span>';
   c.disabled=won
  }
  help.textContent=msg||(won?'Everyone fits!':`Tap the mat to place ${kids[selected]} ${vertical?'up and down':'across'}. Tap a friend to move them.`);
 }
 function set(i){
  if(won||modal.open)return;
  if(owner(i)>=0){choose(owner(i));return}
  let opts=options(i);
  if(!opts.length){paintMat('Try turning the piece or picking another square.');return}
  const pick=opts.find(pair=>hint.length&&pair.every(q=>hint.includes(q)))||opts[0];
  history.push(placed.slice());placed[selected]=pick;hint=[];
  selected=placed.findIndex(p=>!p);won=selected===-1;
  popSound(won);paintMat();
  if(won){
   save.mats=Math.max(save.mats||0,round+1);persist();
   $('matops').hidden=true;$('won').hidden=false;
   $('matName').textContent=round===2?'All three solved!':'Everyone fits!';
   help.textContent=round===2?'You made room for all five friends on every mat.':'Try another pattern together.';
   $('won').innerHTML=round<2?B('Next mat','matPuzzle('+(round+1)+')','action','','go','nextMat'):B('Play another game','games()','action','grid');

   rug.classList.add('celebrate');rosterBtns.forEach(b=>b.disabled=true)
  }else if(!solve(spots.filter(free)))help.textContent='Someone may be left out. Undo a move or tap a friend to rearrange the mat.'
 }
 function showHint(){
  if(won)return;
  const answer=solve(spots.filter(free));
  if(!answer){paintMat('These spaces won’t fit everyone. Undo your last move, then try Hint again.');return}
  hint=answer[0];vertical=hint[1]-hint[0]>1;paintMat('Tap the first gold square to place '+kids[selected]+'.')
 }
 function turn(){if(won)return;vertical=!vertical;hint=[];paintMat()}
 function undoMove(){
  if(won||!history.length)return;
  const prev=history.pop();selected=prev.findIndex((p,i)=>!p&&!!placed[i]);placed=prev;hint=[];if(selected<0)selected=placed.findIndex(p=>!p);paintMat()
 }
 function highlight(i){
  cells.forEach(c=>c.classList.remove('ghost'));
  if(i==null||won)return;
  const pair=options(i).find(p=>hint.length&&p.every(q=>hint.includes(q)))||options(i)[0]||[];
  cells.forEach(c=>c.classList.toggle('ghost',pair.includes(+c.dataset.spot)))
 }
 $('turn').onclick=turn;$('hint').onclick=showHint;$('matundo').onclick=undoMove;
 for(const c of cells){
  c.onclick=()=>set(+c.dataset.spot);
  c.onpointerenter=()=>highlight(+c.dataset.spot);c.onpointerleave=()=>highlight();
  c.onfocus=()=>highlight(+c.dataset.spot);c.onblur=()=>highlight()
 }
 for(const b of rosterBtns){
  const k=+b.dataset.k;
  b.onclick=e=>{if(e.detail===0)choose(k)};
  b.onpointerdown=e=>{if(won||e.button!==0||drag)return;choose(k);b.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,chip:null}};
  b.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(!drag.chip&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>9){
    const chip=drag.chip=document.createElement('div');chip.className='dragFace';chip.innerHTML=av(k);document.body.appendChild(chip)
   }
   if(!drag.chip)return;
   drag.chip.style.left=e.clientX+'px';drag.chip.style.top=e.clientY+'px';
   const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-spot]');highlight(target?+target.dataset.spot:null)
  };
  b.onpointerup=e=>{if(drag?.id!==e.pointerId)return;
   const dest=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-spot]');
   if(drag.chip&&dest&&free(+dest.dataset.spot))set(+dest.dataset.spot);
   drag.chip?.remove();drag=null;highlight()
  };
  b.onlostpointercapture=b.onpointercancel=()=>{drag?.chip?.remove();drag=null;highlight()}
 }
 function key(e){if(e.ctrlKey||e.altKey||e.metaKey||modal.open||won)return;
  if(e.key.toLowerCase()==='r')turn();else if(e.key.toLowerCase()==='h')showHint();else if(e.key.toLowerCase()==='z')undoMove();else if(/^[1-5]$/.test(e.key))choose(+e.key-1)
 }
 window.addEventListener('keydown',key);
 stopExtra=()=>{window.removeEventListener('keydown',key);drag?.chip?.remove()};
 paintMat()
}

