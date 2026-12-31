'use strict';

// Book 3, Lesson 1, p. 71. Coordinates refer to the middle of each pair of feet.
const startPlaces=[[63,120],[537,120],[537,370],[63,370],[63,245]];
const demoPlaces=[[300,134],[401,209],[363,325],[237,325],[199,209]];
const fitsTire=([x,y])=>[-1,1].every(side=>Math.hypot(x+side*16-300,y-240)+15<=153);
const sharingFilmURL='media/sharing.mp4';
const sharingPoster='media/sharing.webp';

function circleGame(inClass){
 render(`<section class="cinema" aria-labelledby="filmTitle">
  <div class="filmHead"><h1 id="filmTitle">Sharing</h1><div class="cap">Book 3 · Lesson 1 · p. 71</div></div>
  <div class="screening panel">
   <video id="sharingFilm" aria-label="The teacher and five children play Sharing, with captions" playsinline preload="metadata"></video>
   <div class="filmControls">
    ${C('play','','Play video','filmToggle')}
    ${C('replay','','Replay video','filmReplay')}
    <input id="filmSeek" type="range" aria-label="Video position" min="0" max="1" step="0.1" value="0" disabled>
    <span id="filmTime" class="tracklabel"></span>
    ${C('expand','','Full screen','filmExpand')}
   </div>
  </div>
  <div class="filmFoot">
   <p id="filmPrompt" role="status">How many children can stand inside the tire together?</p>
   ${B('Play Sharing','sharingBoard('+inClass+')','action','pad','go','tryIt')}
  </div>
  ${inClass?'':'<div class="row center">'+backToGames()+'</div>'}
 </section>`,inClass?6:0);
 const movie=$('sharingFilm'),toggle=$('filmToggle'),seek=$('filmSeek'),expand=$('filmExpand');
 const prompt=$('filmPrompt'),time=$('filmTime'),replay=$('filmReplay');
 const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 const question=prompt.textContent;
 movie.poster=sharingPoster;
 movie.muted=save.muted;
 function updateButton(){
  const label=movie.ended?'Replay video':movie.paused?'Play video':'Pause video';
  toggle.setAttribute('aria-label',label);
  toggle.title=label;
  toggle.innerHTML=I(movie.ended?'replay':movie.paused?'play':'pause');
 }
 function progress(){
  if(!Number.isFinite(movie.duration))return;
  seek.disabled=false;
  seek.max=movie.duration;
  seek.value=movie.currentTime;
  time.textContent=clock(movie.currentTime)+' / '+clock(movie.duration);
  seek.setAttribute('aria-valuetext',time.textContent);
 }
 function play(){
  movie.play().catch(()=>{
   if(movie.isConnected&&!movie.error&&movie.paused)prompt.textContent='Press play to watch the class try Sharing.';
  });
 }
 movie.onplay=()=>{updateButton();prompt.textContent=question};
 movie.onpause=updateButton;
 movie.onended=()=>{
  updateButton();
  prompt.textContent='Your turn! Can you make room for all five friends?';
 };
 movie.onerror=()=>{
  prompt.textContent='The video could not load. Choose Play Sharing to try the game or watch the quick demo.';
  toggle.disabled=replay.disabled=seek.disabled=true;
 };
 movie.onvolumechange=()=>{
  if(save.muted===movie.muted)return;
  mute();
 };
 movie.ontimeupdate=movie.onloadedmetadata=progress;
 toggle.onclick=()=>movie.paused?play():movie.pause();
 movie.onclick=()=>{if(!movie.controls)toggle.click()};
 replay.onclick=()=>{movie.currentTime=0;play()};
 seek.oninput=()=>{movie.currentTime=+seek.value};
 expand.hidden=!((movie.requestFullscreen&&document.fullscreenEnabled)||movie.webkitEnterFullscreen);
 expand.onclick=async()=>{
  try{
   if(movie.requestFullscreen&&document.fullscreenEnabled)await movie.requestFullscreen();
   else movie.webkitEnterFullscreen();
  }catch{prompt.textContent='Full screen is unavailable here. You can keep watching here.'}
 };
 movie.onfullscreenchange=()=>{movie.controls=document.fullscreenElement===movie};
 stopExtra=()=>{
  movie.onerror=movie.onvolumechange=movie.onpause=null;
  movie.pause();
  movie.removeAttribute('src');
  movie.load();
 };
 movie.src=sharingFilmURL;
 play();
}

function sharingBoard(inClass){
 const people=kids.map((n,k)=>`<button data-player="${k}" class="pupil" style="--shirt:${faces[k]}" aria-label="${n}">
  <span class="torso"><i></i><i></i></span>${av(k)}<span class="shoes"></span></button>`).join('');
 render(head('Sharing','How many children can stand inside one tire at the same time?','Book 3 · Lesson 1')+
 `<div class="split playing"><div class="field painting" id="field">
  <svg viewBox="0 0 600 440" aria-hidden="true">
  <rect width="600" height="440" fill="#c7dc8a"/>
  ${Array.from({length:80},(_,i)=>`<path d="M${37*i%595} ${(i*139)%440}l-6-7m6 7 3-9" stroke="#a9c575" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
  ${[[139,58],[486,91],[119,390],[473,383],[517,261],[412,35],[211,42]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="8" stroke="white" stroke-width="11" stroke-dasharray="7 3" fill="#ffd259"/></g>`).join('')}
  <circle cx="300" cy="247" r="171" fill="#acc874" stroke="#324538" stroke-width="39" opacity=".34"/>
  <circle cx="300" cy="240" r="171" fill="none" stroke="#263e41" stroke-width="38"/>
  <circle cx="300" cy="240" r="173" fill="none" stroke="#485e61" stroke-width="24" stroke-dasharray="19 3"/>
  <circle cx="300" cy="240" r="171" fill="none" stroke="#2d4849" stroke-width="7"/>
  <circle cx="300" cy="240" r="154" fill="none" stroke="#647777" stroke-width="4"/>
  <circle id="locator" cx="300" cy="240" r="34" fill="#fff7ba99" stroke="#fffbe2" stroke-width="5" stroke-dasharray="7 4" opacity="0"/></svg>
 ${people}</div>
 <div class="column panel pane">
 <div class="cap" id="modeLabel"></div>
 <h2 id="countFit"></h2>
 <p class="prompt" id="hintText" role="status"></p>
 <div class="row">${B('Your turn','', 'filled','play','','tryIt')+B('Quick demo','','mini','replay','','showIt')+B('Watch video','circleGame('+inClass+')','mini','play')}</div>
 <p id="moveHelp" class="subtle"></p>
 <details><summary>Try it with your class</summary><p>Lay a tire flat or put down a small mat or towel. Invite the children to work out how to stand together in the space. Let them try different ideas and notice who makes room for a friend.</p></details>
 </div></div><div class="endrow">${inClass?B('Color together','art()','action','pen','go','toColor'):backToGames()}</div>`,inClass?6:0);
 const field=$('field'),msg=$('hintText'),players=[...field.querySelectorAll('.pupil')];
 const schedules=[];
 let demo,positions,selected,drag,won,cursor;
 function schedule(ms,f){schedules.push(setTimeout(f,ms))}
 function clear(){schedules.forEach(clearTimeout);schedules.length=0}
 stopExtra=clear;
 function display(text){
  const inside=positions.filter(fitsTire).length;
  players.forEach((el,i)=>{
   const [x,y]=positions[i];
   el.style.left=x/6+'%';el.style.top=y/4.4+'%';el.style.zIndex=Math.round(y);
   el.setAttribute('aria-pressed',!demo&&selected===i);
   el.setAttribute('aria-label',kids[i]+(fitsTire(positions[i])?', inside':', outside'));
   el.disabled=demo;
  });
  $('modeLabel').textContent=demo?'Watch the class':won?'Everyone fits!':'Your turn';
  $('countFit').textContent=inside+' of 5 inside';
  msg.textContent=text;
  $('locator').setAttribute('opacity',!demo&&cursor?1:0);
  $('tryIt').textContent=demo?'Your turn':won?'Play again':'Start over';
  $('moveHelp').textContent=demo?'Watch how the children move closer to make room for everyone.':won?'What could you do this week to make room for someone?':'Drag a friend, or tap a child and then a place inside the tire. You can also use arrow keys and Enter.';
  if(inClass)$('toColor').textContent=won?'Color together':'Continue to coloring';
 }
 function restart(watch){
  clear();drag=null;cursor=null;selected=0;won=false;demo=watch;
  positions=startPlaces.map(p=>p.slice());
  field.classList.toggle('watch',watch);
  display(watch?'First, Kai stands in the middle.':'Where could Kai stand so there’s room for four friends?');
  if(!watch)return;
  const steps=[
   [0,[300,240],'Kai is in. Where could Zuri stand?'],
   [1,demoPlaces[1],'Zuri steps in beside him.'],
   [0,demoPlaces[0],'Kai takes a step back to give the others space.'],
   [2,demoPlaces[2],'Finn finds a place along the edge.'],
   [3,demoPlaces[3],'Lina steps in, leaving a space on her left.'],
   [4,demoPlaces[4],'Sami fits too! They made room for one another. Now try it your way.']
  ];
  steps.forEach(([k,pos,line],i)=>schedule(750+1700*i,()=>{
   positions[k]=pos.slice();display(line);
  }));
 }
 function select(k){
  if(demo||won)return;
  selected=k;cursor=null;
  display('Where should '+kids[k]+' stand?');
 }
 function place(pair){
  if(demo||won||selected===-1)return;
  cursor=null;
  if(!fitsTire(pair)){
   display('Keep both feet inside the tire. Try a little closer to the middle.');return;
  }
  const other=positions.findIndex(([x,y],i)=>i!==selected&&Math.hypot(pair[0]-x,pair[1]-y)<100);
  if(other>=0){display(kids[other]+' needs some space too. Try another spot or move '+kids[other]+'.');return}
  positions[selected]=pair;selected=positions.findIndex(p=>!fitsTire(p));
  won=selected===-1;
  popSound(won);
  display(won?'You made room for everyone. How does a pure heart help us notice who might be left out?':'Can you find a spot for '+kids[selected]+'? You can also move someone who’s inside.');
  if(won&&!matchMedia('(prefers-reduced-motion: reduce)').matches)players.forEach((el,i)=>el.animate([{translate:'0 0'},{translate:'0 -14px'},{translate:'0 0'}],{delay:i*120,duration:500}));
 }
 const at=e=>{
   const rect=field.querySelector('svg').getBoundingClientRect();
   return [(e.clientX-rect.left)*600/rect.width,(e.clientY-rect.top)*440/rect.height];
 };
 function showCursor(){
  $('locator').setAttribute('opacity',1);
  $('locator').setAttribute('cx',cursor[0]);$('locator').setAttribute('cy',cursor[1]);
 }
 players.forEach((el,k)=>{
  el.onpointerdown=e=>{
   if(won||demo||drag||e.button!==0)return;
   select(k);drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
   el.setPointerCapture(e.pointerId);
  };
  el.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6&&!drag.moved)return;
   drag.moved=true;el.classList.add('dragging');
   cursor=at(e);showCursor();
   el.style.left=cursor[0]/6+'%';el.style.top=cursor[1]/4.4+'%';
  };
  el.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   el.classList.remove('dragging');
   if(drag.moved)place(at(e));
   drag=null;
  };
  el.onpointercancel=el.onlostpointercapture=()=>{
   if(!drag)return;
   drag=null;cursor=null;el.classList.remove('dragging');display('Try moving '+kids[selected]+' again.');
  };
  el.onclick=e=>{if(!e.detail)select(k)};
  el.onkeydown=e=>{
   if(demo||won)return;
   const d={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];
   if(d){
    e.preventDefault();
    if(!cursor){if(k!==selected&&fitsTire(positions[k]))select(k);cursor=[300,240]}
    cursor=cursor.map((v,i)=>Math.min([450,390][i],Math.max([150,90][i],v+d[i])));
    showCursor();
   }else if((e.key==='Enter'||e.key===' ')&&cursor){e.preventDefault();place(cursor);if(!won)players[selected].focus({preventScroll:true})}
  };
 });
 field.onclick=e=>{if(!e.target.closest('button'))place(at(e))};
 $('tryIt').onclick=()=>{restart(false);players[0].focus({preventScroll:true})};
 $('showIt').onclick=()=>restart(true);
 restart(false);
}
