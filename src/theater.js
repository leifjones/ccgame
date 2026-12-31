'use strict';

// The cast operates objects only. No actor or figure plays ‘Abdu’l-Bahá.
function paperStage(){
 const curtain=`<path d="M0 0H109Q114 93 48 184Q70 232 86 351H0" fill="#a73337"/>
 <path d="M0 0H96Q83 97 35 175Q50 210 62 344H0" fill="#d95442"/>
 <path d="M60 0Q62 98 26 174Q42 239 38 348H0V0" fill="#bc3836"/>
 <path d="M24 0Q28 94 11 174Q23 230 9 349" fill="none" stroke="#ef7250" stroke-width="14"/>
 <path d="M0 168L51 177V194L0 185" fill="#ffce60"/>`;
 return `<svg id="stage" viewBox="0 0 600 365" role="img" aria-label="A puppet theater with a flower, sun, heart, glass and water pitcher. Choose a puppeteer below.">
 <defs>
  <linearGradient id="evening" x2="0" y2="1"><stop stop-color="#78cccf"/><stop offset=".8" stop-color="#fff0b7"/></linearGradient>
  <linearGradient id="pot" x2=".95" y2="0"><stop stop-color="#1a7b86"/><stop offset=".28" stop-color="#6dc4bd"/><stop offset=".7" stop-color="#3499a2"/><stop offset="1" stop-color="#196575"/></linearGradient>
  <clipPath id="inside"><path d="M240 169L252 290Q292 304 332 290L344 169Z"/></clipPath>
  <pattern id="cloth" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#ffe3aa"/><path d="M0 6H24M6 0V24" stroke="#d07238" stroke-width="11" opacity=".24"/></pattern>
 </defs>
 <rect width="600" height="365" fill="url(#evening)"/>
 <g transform="translate(149 109)"><g id="sunProp" data-move="0">
 <path d="M0 0V255" stroke="#b28258" stroke-width="8"/>
 <circle r="59" fill="none" stroke="#ffed90" stroke-width="17" stroke-dasharray="7 13"/>
 <circle r="48" fill="#ffcd54" stroke="#fff3ad" stroke-width="7"/><circle r="35" fill="#ffda64"/></g></g>
 <path d="M0 200Q106 125 257 194T600 149V322H0" fill="#7daf91"/>
 <path d="M0 150Q133 227 302 182T600 198V302H0" fill="#4c8f79"/>
 <path d="M0 225Q276 160 600 235V308H0" fill="#246c62"/>
 ${Array.from({length:25},(_,i)=>`<circle cx="${(i*127)%600}" cy="${214+((i*7)%37)}" r="${2+(i*11%5)}" fill="${['#fad789','#fff4a6','#ff8571'][i%3]}"/>`).join('')}
 <rect y="252" width="600" height="92" fill="url(#cloth)"/>
 <ellipse cx="298" cy="301" rx="115" ry="16" fill="#9e582b" opacity=".25"/>
 <g transform="translate(149 258)"><g data-move="1" id="flowerProp">
 <path stroke="#ac7c48" stroke-width="10" d="M0 0V120"/>
 <path d="M0 36Q-15 2 6-62M-3 12Q-11-22-51-21Q-42 14-3 12M-2-12Q5-43 45-43Q38-5-2-12" stroke="#29675c" stroke-width="5" fill="#4ea365"/>
 <g transform="translate(5 -64)">${Array.from({length:8},(_,i)=>`<ellipse cy="-23" rx="14" ry="24" fill="#f77762" stroke="#bd4845" stroke-width="3" transform="rotate(${45*i})"/>`).join('')}<circle r="19" fill="#ffdf64" stroke="#be6344" stroke-width="4"/></g>
 </g></g>
 <g transform="translate(291 99)"><g id="heartProp" data-move="2">
 <path d="M0-9C-17-53-78-19 0 39C78-19 17-53 0-9" fill="#e75950" stroke="#fff4ca" stroke-width="6"/>
 <path d="M-21-13q4-8 10-4" fill="none" stroke="#ffa88c" stroke-width="6" stroke-linecap="round"/></g></g>
 <g id="cupProp" data-move="3">
 <path d="M292 290V360" stroke="#a17848" stroke-width="9"/>
 <path d="M236 163L248 293Q292 310 336 293L348 163Z" fill="#ecfff8" opacity=".85"/>
 <g clip-path="url(#inside)"><g id="waterFill"><rect x="233" y="205" width="116" height="116" fill="#51baca"/>
 <ellipse cx="292" cy="205" rx="53" ry="8" fill="#9fe9e8" stroke="#3aa5bb" stroke-width="3"/>
 <circle cx="302" cy="244" r="6" fill="#bcf9ee"/><circle cx="315" cy="231" r="3" fill="#defcf7"/></g></g>
 <path d="M236 163L248 293Q292 310 336 293L348 163" fill="none" stroke="#347886" stroke-width="5"/>
 <ellipse cx="292" cy="163" rx="56" ry="9" fill="#fff" fill-opacity=".26" stroke="#347886" stroke-width="5"/>
 <path d="M254 192L262 271" stroke="white" opacity=".87" stroke-width="10" stroke-linecap="round"/></g>
 <path id="stream" d="M338 124Q291 115 292 209" fill="none" stroke="#6bdee9" stroke-width="10" stroke-linecap="round"/>
 <g transform="translate(441 213)"><g id="jugProp" data-move="4">
 <path id="handle" d="M0 35V193" stroke="#966541" stroke-width="10"/>
 <path d="M29-53C114-87 100 24 38 27" stroke="#155561" stroke-width="22" fill="none"/>
 <path d="M29-53C114-87 100 24 38 27" stroke="#50b3b0" stroke-width="12" fill="none"/>
 <path d="M-70-86Q-19-75 33-83Q26-43 50 4Q74 55 30 77Q-2 85-36 77Q-72 58-51 5Q-21-52-70-86" fill="url(#pot)" stroke="#185868" stroke-width="5"/>
 <path d="M-54 10Q2 28 54 10M-48 60Q0 77 48 60M-40-61Q-10-52 32-58" fill="none" stroke="#ffcf60" stroke-width="8"/>
 <path d="M-50 28L-29 47L-3 29L22 48L50 27" fill="none" stroke="#fff2bd" stroke-width="6"/>
 <path d="M-24-32Q-19-18-32 2" stroke="#c0eee1" stroke-width="9" stroke-linecap="round" fill="none"/></g></g>
 ${curtain}<g transform="translate(600 0) scale(-1 1)">${curtain}</g>
 <path d="M0 0H600V29Q535 82 436 26Q300 83 164 26Q62 83 0 29" fill="#b83734" stroke="#f3be55" stroke-width="6"/>
 <path d="M0 0H600V10Q530 54 436 8Q300 55 164 8Q68 57 0 10" fill="#df5e43"/>
 ${[85,198,300,402,515].map((x,i)=>`<g transform="translate(${x-12} ${i%2?5:13})">${star(24,'#ffe391')}</g>`).join('')}
 <rect y="338" width="600" height="27" fill="#844330"/><rect y="338" width="600" height="8" fill="#ffc66e"/>
 </svg>`;
}
function storyTime(){
 render(head('The glass of water','Tap a child to move a paper prop while you listen.','Our puppet theater')+
 `<div class="split story show"><div><div class="painting theater">${paperStage()}<div id="petals"></div></div>
 ${castLine(-1,['Sun','Flower','Heart','Glass','Pitcher'])}
 <div class="cue center"><button id="cue" class="mini"></button></div></div>
 <div class="panel pane script"><div class="speaker" id="who"></div><p id="storyline" class="storyline" aria-live="polite"></p>${playbar(true)}
 <div class="row"><label for="speed" class="subtle">Reading speed</label><select id="speed" onchange="changeSpeed(+this.value)"><option value=".85">0.85×</option><option selected value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></div>
 ${B('Play Sharing','circleGame(true)','action','pad','go','forward')}</div></div>`,5);
 const stage=$('stage'),cup=$('waterFill');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let timer,phase='',cue=0;
 const cues=['Make the sun shine','Scatter flower petals','Send up hearts','Empty the glass','Pour the water'];
 function burst(k){
  const colors=['#ffe07f','#ff9284','#f45455','#d6ffff','#58c4d2'];
  for(let j=0;j<9;j++){
    const flake=document.createElement('i');
    flake.innerHTML=k===2?'♥':k===1?'✿':k===0?'✦':'●';
    flake.style.cssText=`left:${[25,26,49,49,50][k]}%;top:${[32,54,35,63,65][k]}%;color:${colors[k]};--x:${(j-4)*19}px;--y:${-30-(j*53%116)}px;animation-delay:${j*.036}s`;
    $('petals').appendChild(flake);
    flake.onanimationend=()=>flake.remove();
  }
 }
 function pour(fill){
  clearTimeout(timer);
  stage.classList.remove('pouring','tipping');
  cup.classList.toggle('empty',fill);
  stage.getBoundingClientRect();
  stage.classList.add(fill?'pouring':'tipping');
  timer=setTimeout(()=>{cup.classList.toggle('empty',!fill);burst(fill?4:3)},reduced?0:fill?550:350);
 }
 function move(k){
  if(k===3||k===4)pour(k===4);
  else{
   const prop=stage.querySelector(`[data-move="${k}"]`);
   if(!reduced)prop.animate([{rotate:'0deg'},{rotate:'-17deg',scale:'1.16'},{rotate:'14deg',scale:'1.08'},{rotate:'0deg'}],{duration:870,easing:'ease-out'});
   burst(k);
  }
  const button=document.querySelector(`[data-prop="${k}"]`);
  if(!reduced)button.animate([{transform:'translateY(0)'},{transform:'translateY(-10px)'},{transform:'translateY(0)'}],{duration:510});
 }
 document.querySelectorAll('[data-prop]').forEach((el,i)=>el.onclick=()=>move(i));
 stage.querySelectorAll('[data-move]').forEach((el,i)=>el.onclick=()=>move(i));
 $('cue').onclick=()=>move(cue);
 stopExtra=()=>clearTimeout(timer);
 function setCue(k){
  cue=k;$('cue').innerHTML=I('star')+' '+cues[k];
  document.querySelectorAll('[data-prop]').forEach((el,i)=>el.classList.toggle('suggest',i===k));
 }
 narrate(story,talk.length,(k,t,i)=>{
  const next=i<8?'full':i<10?'empty':'filled';
  if(phase!==next){
   clearTimeout(timer);
   stage.classList.remove('pouring','tipping');
   if(next==='full')cup.classList.remove('empty');
   else pour(next==='filled');
   phase=next;
  }
  setCue([0,1,0,2,2,1,2,0,3,3,4,4,2,0,2][i]);
  if([1,4,12,14].includes(i))move(cue);
  $('forward').hidden=true;
  $('storyline').textContent=t;
  $('storyline').className='storyline'+(k<0?'':' child');
  $('who').innerHTML=k<0?I('book')+'You · Teacher':av(k)+kids[k];
  highlightChild(k);
 },()=>{
  $('forward').hidden=false;
  $('who').innerHTML=star()+'The end';
  $('storyline').textContent='What did the lady hope her heart would be filled with? How was the glass like a pure heart?';
  highlightChild(-1);setCue(2);move(2);
 });
}
