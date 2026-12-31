
'use strict';

document.documentElement.style.setProperty('--room','url('+JSON.stringify(new URL(room,document.baseURI).href)+')');
const $=id=>document.getElementById(id),root=$('root'),modal=$('dialog'),voice=$('voice'),song=$('song');
const ico={
book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14 M6 9l3 .5M15 9.5l3-.5',
art:'M3 4h18v16H3z M3 16l5-5 4 4 3-3 6 6 M17 8a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0',
volume:'M3 9h4l5-5v16l-5-5H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
mute:'M3 9h4l5-5v16l-5-5H3z M16 9l6 6m-6 0 6-6',
go:'M4 12h16m-7-7 7 7-7 7',next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',
back:'M20 12H4m7 7-7-7 7-7',close:'M5 5l14 14M5 19 19 5',
list:'M4 5h1v1H4z M4 11h1v1H4z M4 17h1v1H4z M10 5.5h10M10 11.5h10M10 17.5h10',
key:'M13 9a5 5 0 1 1 2 2L5 21H2v-4h3v-3h3z M18 6h.1',
heart:'M12 21S2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-10 13-10 13Z',
home:'M3 10l9-8 9 8v11h-6v-7H9v7H3z',
check:'M4 12l5 5L20 6',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',play:'M7 4l13 8L7 20z',pause:'M8 5v14M16 5v14',
replay:'M5 7a9 9 0 1 1-2 9M5 2v6h6',
music:'M9 17V6l12-3v12M9 10l12-3M9 18a3.5 2.5 0 1 1-7 0 3.5 2.5 0 1 1 7 0M21 15a3.5 2.5 0 1 1-7 0 3.5 2.5 0 1 1 7 0',
pen:'M4 15 16 3q1-1 2 0l3 3q1 1 0 2L9 20l-6 1zM13 6l5 5M4 15l5 5',
drop:'M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-13ZM8 15q0 2 2 3',
erase:'M3 12 13 2l9 9-10 10H8l-5-5q-2-2 0-4ZM7 8l9 9m-6 4h12',
undo:'M3 10l6-6M3 10l6 6M4 10h10q7 0 7 8v1',
pin:'M7 3h10l-1 7 4 5H4l4-5zM12 15v7',
rain:'M6 13a4 4 0 1 1 1-8 6 6 0 0 1 11 2 3 3 0 0 1 0 6z M8 16l-2 4m7-4-2 5m7-5-2 4',
star:'m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z',
redo:'M21 10l-6-6m6 6-6 6m5-6H10q-7 0-7 8v1',bolt:'M13 2 4 14h7l-1 8 10-13h-8Z'
};
const I=n=>`<svg class="ic" viewBox="0 0 24 24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="${n==='play'?'currentColor':'none'}" stroke-width="${n==='pause'?3:1.9}" aria-hidden="true"><path d="${ico[n]}"/></svg>`;
const B=(label,fn,cls='mini',icon='',end='',id='')=>`<button type="button" ${id?'id="'+id+'"':''} class="${cls}" onclick="${fn}">${icon?I(icon):''}${label}${end?I(end):''}</button>`;
const C=(icon,fn,label,id='',cls='control')=>`<button class="circle ${cls}" aria-label="${label}" title="${label}" onclick="${fn}" ${id?'id="'+id+'"':''}>${I(icon)}</button>`;
const star=(size=34,color='#e5a138')=>`<svg width="${size}" height="${size}" viewBox="0 0 44 44" aria-hidden="true"><polygon fill="${color}" points="${Array.from({length:18},(_,i)=>{let a=i*Math.PI/9,r=i%2?12:21;return (22+Math.sin(a)*r)+','+(22-Math.cos(a)*r)}).join(' ')}"/></svg>`;
const logo=`<svg viewBox="0 0 58 56" aria-hidden="true"><path d="M8 24L29 5l21 19-1 26H9z" fill="#df6142"/><path d="M3 25 29 3l26 22M43 11V6h4v9" fill="none" stroke="#164e49" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(15 17)">${star(28,'#fff0ae')}</g><path d="M5 51h48" stroke="#164e49" stroke-width="4" stroke-linecap="round"/></svg>`;
const av=(k,extra='')=>`<span aria-hidden="true" class="avatar ${extra}" style="--pos:${['17.6% 26.4%','48.5% 22.8%','72% 26.6%','34.8% 46.3%','66.3% 46.9%'][k]};--zoom:${[650,510,590,620,640][k]}%"></span>`;
const foliage=`<svg class="botanical" viewBox="0 0 210 150" aria-hidden="true"><g transform="rotate(12 20 140)"><path d="M6 158Q69 102 169 98M41 133Q82 87 82 35M45 131Q42 72 13 56" stroke="#427862" stroke-width="3.5" fill="none"/><g fill="#699472"><path d="M80 63Q51 22 92 2Q111 44 80 63M82 68Q128 27 135 48Q119 73 82 68M72 88Q31 78 43 37Q72 52 72 88M109 109Q100 91 151 70Q151 100 109 109M139 103Q148 79 199 92Q179 113 139 103"/><path d="M82 118Q133 118 150 148Q91 155 82 118M50 125Q23 107 1 111Q17 136 50 125M66 108Q77 70 114 82Q104 104 66 108" fill="#2c7061"/></g><circle cx="26" cy="67" r="12" fill="#ed7951"/><circle cx="15" cy="47" r="9" fill="#ef9563"/></g></svg>`;
const storageKey='littleClassroom.grade1.V1';
let save={muted:false,unlocked:false,finished:false,pins:[],drawings:[],progress:0,sketch:null},hasStorage=true;
try{Object.assign(save,JSON.parse(localStorage.getItem(storageKey)||'{}'))}catch{hasStorage=false}
// Map progress from the previous six-section classroom.
if (!save.order) {
 save.progress=[0,2,3,save.showingArt||save.sketch?7:4,5,6,8][save.progress]||0;
 save.order=2;
}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(save));hasStorage=true}catch{hasStorage=false}}
let stopExtra=()=>{},current=0,run=null,chosen=1,lastKid=0,drawDone=false;
function reset(){if(modal.open)modal.close();stopExtra();stopExtra=()=>{};silence();song.pause();window.scrollTo(0,0)}
function render(body,part=0){
 reset();current=part;
 if(part){save.progress=part;persist()}
 const stages=['Virtue','Prayer','Song','Quotation','Story','Game','Coloring','Closing'];
 const icons=['star','book','music','book','heart','pad','pen','heart'];
 const steps=stages.map((s,i)=>`<button class="step ${part===i+1?'active':''}" aria-label="${s}" onclick="openPart(${i+1})" ${part===i+1?'aria-current="step"':''}>${I(icons[i])}<span>${s}</span></button>`).join('<i class="dotline"></i>');
 root.innerHTML=`<header>${B(part?'Class menu':'Main menu','goHome()','navbtn',part?'home':'back')}<nav>${part?'<b class="subtle lessonname">Purity of heart</b>':''}${part===1?B('Watch the game','circleGame(true)','mini','play','','watchGame'):''}${volumeBtn()}</nav></header>${part?'<nav class="steps" aria-label="Lesson steps">'+steps+'</nav>':''}<main class="enter">${body}</main>`;
}
function head(title,sub='',label=''){return `<div class="heading">${label?'<div class="cap">'+label+'</div>':''}<h1>${title}</h1>${sub?'<p>'+sub+'</p>':''}</div>`}
function popup(body){modal.innerHTML=C('close','modal.close()','Close','','x')+'<div class="pane">'+body+'</div>';modal.showModal()}
modal.addEventListener('click',e=>{if(e.target===modal){let r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
function goHome(){
 if(!current)return home();
 const movie=$('sharingFilm'),watching=movie&&!movie.paused;
 if(watching)movie.pause();
 let active=run&&!run.done&&!run.paused, music=!song.paused;
 if(active)toggleRead();if(music)toggleSong();
 popup(`<h2>Take a break?</h2><p>You can come back to this part from the main menu. Your drawings will stay in the classroom.</p><div class="endrow">${B('Stay in class','modal.close()','outline')+B('Main menu','leave()','filled','home')}</div>`);
 modal.onclose=()=>{modal.onclose=null;if(active&&run?.paused)toggleRead();if(music&&$('lyrics'))toggleSong();if(watching&&movie.isConnected)movie.play().catch(()=>{})}
}
function leave(){modal.onclose=null;home()}
function volumeBtn(){return C(save.muted?'mute':'volume','mute()','Turn sound '+(save.muted?'on':'off'),'sound','navbtn')}
function mute(){save.muted=!save.muted;voice.muted=song.muted=save.muted;if($('sharingFilm'))$('sharingFilm').muted=save.muted;if($('sound'))$('sound').outerHTML=volumeBtn();persist();if(run?.native&&!run.done){let was=run.paused;run.paused=false;playLine();if(was)toggleRead()}}
const dust=()=>Array.from({length:18},(_,i)=>`<i class="sunspot" style="--t:${(i*23%71)+10}%;--x:${(i*19%78)+13}%;--d:-${i*1.32}s"></i>`).join('');
function home(){
 reset();current=0;
 let resume=save.progress>0;
 root.innerHTML=`<section class="landing">
 <header><div class="brand">${logo}Bahá’í Children’s Class</div><nav>${B('Prayer book','book(false)','navbtn','book')+B('Art wall','wall()','navbtn','art')+volumeBtn()}</nav></header>
 <div class="scene"><img src="${room}" alt="The five children on a flowered rug in the sunny apartment."><svg class="edge" viewBox="0 0 150 800" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H100Q42 68 79 213T87 430Q60 515 83 642Q101 733 43 800H0Z" fill="#fff8e8"/></svg>${dust()}</div>
 <div class="hero enter"><div class="cap">${I('key')} Apartment 3B</div>
 <h1>Our Little <br>Classroom<svg class="rays" viewBox="0 0 70 66" aria-hidden="true"><g stroke="#efa330" stroke-width="8" stroke-linecap="round"><path d="M8 31 13 6M25 37 47 13M37 52 63 43"/></g></svg></h1>
 <svg class="swipe" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path fill="#ed8052" d="M0 15Q70 -5 225 3Q268 6 299 12Q299 15 258 11Q88 5 10 20Z"/></svg>
 <p>${save.finished&&!resume?'Welcome back, teacher! The children are ready to sing, draw and tell stories with you again.':resume?'Welcome back, teacher! Your five students are ready to pick up where you left off.':'The manager gave you this apartment rent-free for a children’s class. You’re the teacher, and five children are here for their first lesson!'}</p>
 <div class="column">${B(resume?'Resume Lesson 1':save.finished?'Teach Lesson 1 again':'Start Lesson 1',resume?'resumeLesson()':'begin()','action','','go','start')}
 ${B('Minigames','games()','filled','pad','','playgames')}
 ${B('All lessons <span class="count">24</span>','catalog()','outline','list')}</div></div>
 ${foliage}${B('Meet your class','meet(0)','navbtn meet','heart','next')}</section>`
}
function meet(k){
 const notes=['“My grandma and I grow beans on our balcony. I check them every morning.”','“I like to sing the loud parts, but I’m learning to listen for the quiet parts too.”','“When the sky turns dark, I count the seconds between the flash and the thunder.”','“I keep all the green pencils together. Every leaf is a different color!”','“My little sister asks me to tell her stories before bed. Can I learn one today?”'];
 const show=`<h2>Meet your class</h2><p>Five neighbors, together in Apartment 3B.</p><div class="people">${kids.map((n,i)=>`<button class="person" aria-pressed="${i===k}" onclick="meet(${i})">${av(i)}${n}</button>`).join('')}</div><p class="peopleNote"><b>${kids[k]}</b><br>${notes[k]}</p>`;
 if(!modal.open)popup(show);else{modal.querySelector('.pane').innerHTML=show;modal.querySelectorAll('.person')[k].focus({preventScroll:true})}
}
function begin(){
 save.sketch=null;save.showingArt=false;save.closing=null;save.unlocked=true;chosen=1;
 virtue();
}
function openPart(n){
 [home,virtue,()=>book(true),sing,quotation,storyTime,()=>circleGame(true),art,()=>closePrayer(true)][n]();
}
function resumeLesson(){
 if(save.progress===7&&save.showingArt)showArt(true);
 else openPart(save.progress);
}
const lessons=[
 ['Purity of heart','How does forgiving someone help our hearts shine?'],
 ['Justice','How can we make sure everyone has a fair turn?'],
 ['Love','What could you do to welcome someone you just met?'],
 ['Truthfulness','When have you told the truth even though it was hard?'],
 ['Generosity','What can we share with a friend besides things we own?'],
 ['Selflessness','What could you do to let a friend go first today?'],
 ['Joyfulness','What brings you joy even on a difficult day?'],
 ['Sincerity','How can you show that you mean it when you say sorry?'],
 ['Humility','What could a younger friend teach you?'],
 ['Gratitude','Who did something kind for you today? How could you thank them?'],
 ['Forgiveness','How could we start again after a quarrel?'],
 ['Honesty','What would you do if someone gave you too much change?'],
 ['Compassion','How could you help a friend who feels lonely?'],
 ['Detachment','How can you enjoy a game even when you lose?'],
 ['Contentment','What do you already have that makes you happy?'],
 ['Kindness','What little thing could you do to help a neighbor?'],
 ['Courage','How could you speak up for someone who is being left out?'],
 ['Hopefulness','What keeps you going when something takes a long time?'],
 ['Trustworthiness','What can you do to keep a promise?'],
 ['Enkindlement','How might love for God move you to help someone?'],
 ['Radiance','How can a warm welcome change someone’s day?'],
 ['Faithfulness','How can you be a faithful friend when you are far apart?'],
 ['Patience','What helps you wait when you feel excited?'],
 ['Steadfastness','What can help you keep practicing something difficult?']
];
function catalog(){
 render(head('All lessons','Teach the first lesson or open a topic to find a question for your class.','Grade 1')+
 '<div class="catalog">'+lessons.map(([name],i)=>`<button class="panel lesson ${i?'':'playable'}" onclick="preview(${i})"><strong>${String(i+1).padStart(2,'0')}</strong><span>${name}<small>${i?'Discussion preview':save.finished?'Completed · Play again':'Ready to teach'}</small></span>${I(i?'next':'play')}</button>`).join('')+'</div>'+
 '<p class="subtle">Based on the Ruhi Institute’s <i>Teaching Children’s Classes, Grade 1</i>, Book 3, Lesson 1, pp. 69–72 and Drawing 1. The class chant uses the words and chords of “My First Counsel” from the book. The children’s comments, discussion questions, puppet theater and bonus games were added for this classroom.</p>')
}
function preview(i){
 popup(`<div class="cap">Lesson ${i+1} · ${i?'Discussion preview':'Ready to teach'}</div><h2 style="margin-top:12px">${lessons[i][0]}</h2><p>Ask the class</p><blockquote class="verse">${lessons[i][1]}</blockquote><p>${recordingLink(i)}</p>${!i?`<div class="endrow">${B('Watch the game','circleGame(false)','mini','play')}${save.progress?B('Resume','resumeLesson()','filled'):''}${B(save.progress?'Start over':'Start Lesson 1','begin()','action','','go')}</div>`:'<p class="subtle">The full class in this edition is Lesson 1.</p>'}`)
}

function book(inClass,add=false){
 if(!save.unlocked)chosen=0;
 let [name,by,words]=prayers[chosen];
 render(head(inClass?'Opening prayer':'Prayer book',inClass?'How is a pure heart like a pearl? Choose a prayer to recite together.':'Choose a page to read or listen together.')+
 `<div class="book"><aside class="index"><i class="ribbon"></i>${I('book')}<h2>Prayer book</h2><p class="subtle">Apartment 3B</p>${prayers.slice(0,save.unlocked?2:1).map(([title],i)=>`<button class="pick" aria-pressed="${i===chosen}" onclick="chosen=${i};book(${inClass})">${I('book')}${title}${i===1&&add?'<small>NEW</small>':''}</button>`).join('')}<p class="small" style="margin-top:20px">${save.unlocked?'Choose “A Pure Heart” to hear Eve. Try reciting it together on the second listen.':'Start Lesson 1 to add a new prayer.'}</p></aside>
 <section class="page flip">${add?'<div class="newleaf">A new prayer for our book!</div>':''}${star()}<h3>${name}</h3><div class="verse">${words}</div><div class="author">${by}</div></section></div>${inClass?castLine():""}
 <div class="endrow">${B(chosen===1?'Listen to Eve':inClass?'Recite with my teacher voice':'Listen','recite('+inClass+')','filled','volume') + (inClass?B('I’ve recited it aloud','sing()','outline','check'):'')}</div>
`,inClass?2:0)
}
let serial=0;
const synth=window.speechSynthesis;
function stopLine(){
 serial++;voice.onended=voice.onerror=null;voice.pause();if(run?.timer)clearTimeout(run.timer);
 if(synth&&run?.native){synth.cancel();synth.resume()}
}
function silence(){stopLine();run=null}
function playbar(more=false){
 return `<div class="playbar">${more?C('prev','jump(-1)','Previous line','previous'):''}${C('pause','toggleRead()','Pause','playpause')+C('replay','jump(0,true)','Start again','restart')}<div class="track"><i id="progress"></i></div><span class="tracklabel" id="counter"></span>${more?C('next','jump(1)','Next line','following'):''}</div><button class="mini" id="blocked" hidden onclick="jump(0)">Play narration</button>`
}
function ctl(id,icon,text){const el=$(id);el.innerHTML=I(icon);el.ariaLabel=el.title=text}
function narrate(items,base,onLine,onEnd,speed=1){
 silence();run={items,base,onLine,onEnd,speed,i:0,paused:false,done:false};playLine()
}
function playLine(){
 stopLine();const r=run,tok=serial,idx=r.i,n=r.items.length;
 $('blocked').hidden=true;r.native=false;r.paused=false;r.waiting=false;r.fallback=false;
 if($('previous'))$('previous').disabled=idx===0;
 if($('following'))$('following').disabled=idx>=n;
 if(idx>=n){if($('following'))$('following').disabled=true;r.i=n-1;r.done=true;$('progress').style.width='100%';$('counter').textContent=n+' / '+n;ctl('playpause','play','Play again');r.onEnd();return}
 const [who,text]=r.items[idx];r.done=false;r.onLine(who,text,idx);
 $('progress').style.width=(idx/n*100)+'%';$('counter').textContent=(idx+1)+' / '+n;ctl('playpause','pause','Pause');
 const next=()=>{if(tok!==serial)return;if(r.paused){r.waiting=true;return}r.i++;playLine()};
 const embedded=()=>{
  if(tok!==serial||r.fallback)return;r.fallback=true;clearTimeout(r.timer);
  if(r.native){r.native=false;synth.cancel()}
  voice.preservesPitch=true;voice.muted=save.muted;voice.src=audioClips[r.base+idx];voice.playbackRate=r.speed;
  if(current===8){voice.preservesPitch=false;voice.playbackRate=[.98,1.055,.97,1.025,1][who]}
  voice.onended=next;
  voice.onerror=()=>{if(serial===tok)r.timer=setTimeout(next,Math.max(1800,text.split(' ').length*385))};
  if(!r.paused)voice.play().catch(()=>{if(tok===serial){$('blocked').hidden=false;r.paused=true;ctl('playpause','play','Play')}})
 };
 let voices=r.base===talk.length+story.length+6?[]:synth?synth.getVoices().filter(v=>v.localService&&/^en[-_]/i.test(v.lang)):[];
 if(voices.length&&!save.muted&&window.SpeechSynthesisUtterance){
  let u=new SpeechSynthesisUtterance(text.replaceAll('Rúḥu’lláh','Roo hoo lah').replaceAll('Varqá','Var kah').replaceAll('Bahá’u’lláh','Bah hah oo lah').replaceAll('‘Abdu’l-Bahá','Abdul Bah hah').replaceAll('Bahá’í','Bah high'));
  let teacher=voices.find(v=>/Samantha|Zira|Aria|Karen|Ava/.test(v.name))||voices.find(v=>v.default)||voices[0];
  u.voice=who<0?teacher:voices[(who+1)%voices.length];u.lang=u.voice.lang;u.rate=(who<0?.96:1.01)*r.speed;u.pitch=who<0?1:[1.24,1.42,1.19,1.35,1.22][who];
  r.native=true;r.u=u;u.onstart=()=>{if(tok===serial&&!r.fallback){clearTimeout(r.timer);r.timer=setTimeout(()=>{if(!r.paused)embedded()},11000+text.length*110)}};
  u.onend=()=>{if(!r.fallback)next()};u.onerror=embedded;r.timer=setTimeout(embedded,1800);
  try{synth.speak(u)}catch{embedded()}
 }else embedded()
}
function jump(dir,start=false){if(!run)return;run.i=start?0:Math.max(0,run.i+dir);playLine()}
function toggleRead(){
 const r=run;if(!r)return;if(r.done){jump(0,true);return}
 r.paused=!r.paused;ctl('playpause',r.paused?'play':'pause',r.paused?'Resume':'Pause');
 if(!r.paused&&r.waiting){jump(1);return}
 if(r.native){if(r.paused){clearTimeout(r.timer);synth.pause()}else{synth.resume();r.timer=setTimeout(()=>{if(run===r&&!r.paused&&!r.done)playLine()},35000)}}
 else if(r.paused)voice.pause();else{voice.play().then(()=>{if(run===r)$('blocked').hidden=true}).catch(()=>{if(run===r)$('blocked').hidden=false})}
}
function recite(inClass,closing=false){
 const who=closing?lastKid:-1,p=closing?lastChoice:chosen;
 const [name,by,words]=prayers[p],lines=words.split(/(?<=\.) /),eve=p===1&&!closing;
 const offsets=[.13,.362,.697,1.54,1.74,2.17,2.61,3.34,3.84,4.12,4.31,4.48,4.89,5.37,5.64,6.04,6.13];
 const content=eve?words.split(' ').map((w,i)=>`<span class="spoken" id="spoken${i}">${w}</span>`).join(' '):lines.map((s,i)=>`<span id="line${i}">${s}</span>`).join(' ');
 render(head(closing?'Closing prayer':name,'',closing?'Together in prayer':inClass?'Opening prayer':'Prayer book')+`<div class="split reader"><div><div class="symbol painting">${dust()}${p?pearl:flowerIcon}</div>${castLine(who)}
 <p class="center subtle cue">${p?'“Bestow” means to give. What gift are we asking God for?':'What helps a flower grow? What helps a pure heart grow?'}</p></div>
<div class="panel pane script"><div class="speaker">${closing?av(who)+kids[who]+' is reciting':I('book')+(eve?'Your teacher voice · Eve':'Your teacher voice')}</div><div class="verse ${eve?'eveverse':''}">${content}</div><p class="author">${by}</p>${playbar()}</div></div><div class="endrow">${closing?'':B('Prayer book','book('+inClass+')','outline','book')}${inClass?B(closing?'Finish class':'Sing together',closing?'finish()':'sing()','action','','go','forward'):''}</div>`,inClass?(closing?8:2):0);
 function clear(){document.querySelectorAll('.reading').forEach(el=>el.classList.remove('reading'))}
 const base=talk.length+story.length+(p?6:0)+(closing?7:0);
 narrate(lines.map(t=>[who,t]),base,(k,t,i)=>{clear();if(!eve)$('line'+i).classList.add('reading');if($('forward'))$('forward').hidden=true},()=>{clear();if($('forward'))$('forward').hidden=false;if(closing){save.finished=true;persist()}});
 if(eve){
   const tokens=[...document.querySelectorAll('.spoken')];let raf,previous=-2;
   function tick(){
     const pos=voice.currentTime,idx=run.done?-1:offsets.findLastIndex(t=>pos>=t);
     if(previous!==idx){
       tokens.forEach((e,i)=>e.classList.toggle('reading',i===idx));previous=idx;
     }
     $('counter').textContent=(run.done?tokens.length:idx+1)+' / '+tokens.length;
     $('progress').style.width=(run.done?100:100*pos/(voice.duration||6.88))+'%';
     raf=requestAnimationFrame(tick);
   }
   tick();stopExtra=()=>cancelAnimationFrame(raf);
 }
}

let lastChoice=1;
function closePrayer(resuming=false){
 if(resuming&&save.closing){[lastChoice,lastKid]=save.closing}
 else{lastChoice=Math.floor(Math.random()*(save.unlocked?prayers.length:1));lastKid=Math.floor(Math.random()*kids.length);save.closing=[lastChoice,lastKid]}
 recite(true,true)
}

function changeSpeed(s){if(!run)return;run.speed=s;if(run.done)return;if(run.native){let paused=run.paused;playLine();if(paused)toggleRead()}else voice.playbackRate=s}

const cols=['#498a48','#9bca4c','#ffce43','#fa8a3e','#ce493b','#f299aa','#9c70ba','#407dcc','#91d8e7','#694732','#252e2a','#ffffff'];
const cnames=['Forest','Lime','Gold','Orange','Red','Pink','Violet','Blue','Sky','Brown','Ink','White'];
const W=1100,H=998;
let paint,base,ctx,basePix,color=0,tool='pen',undo=[],redo=[],lastPt,activePointer,changed=false;
function canvas(w=W,h=H){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function selectInk(i){
 color=i;if(tool==='erase')tool='pen';markTools()
}
function chooseTool(t){tool=t;markTools()}
function markTools(){
 document.querySelectorAll('[data-color]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.color===color&&tool!=='erase'));
 document.querySelectorAll('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tool===tool));
 $('width').disabled=tool==='drop';paint.style.cursor=tool==='drop'?'cell':'crosshair';
 $('guidance').textContent=tool==='drop'?'Tap inside a shape to fill it with one color.':tool==='erase'?'Rub over the color to erase. The outlines stay.':'Color the picture or add a few flowers of your own.';
 $('undo').disabled=undo.length===0;$('redo').disabled=redo.length===0
}
function art(){
 save.showingArt=false;
 render(`<div class="studio">
 <div class="easel panel"><div class="artline"><h2>Sharing flowers</h2><div class="row">${C('undo','historyMove(undo,redo)','Undo','undo')+C('redo','historyMove(redo,undo)','Redo','redo')}</div></div>
 <p class="subtle" id="guidance"></p>
 <div class="sheet"><canvas width="${W}" height="${H}" id="paper" aria-label="Color the children and the flowers"></canvas><canvas width="${W}" height="${H}" id="outline" aria-hidden="true"></canvas></div>
 <div class="swatches">${cols.map((c,i)=>`<button aria-label="${cnames[i]}" title="${cnames[i]}" data-color="${i}" style="background:${c}" onclick="selectInk(${i})"></button>`).join('')}</div>
 <div class="tools">${[['pen','Draw'],['drop','Fill'],['erase','Erase']].map(([k,n])=>`<button data-tool="${k}" onclick="chooseTool('${k}')">${I(k)}${n}</button>`).join('')}<input id="width" type="range" min="4" max="64" step="2" value="22" aria-label="Brush width" title="Brush width"></div></div>
 <div class="arttalk column"><div class="cap">${I('heart')}Quiet coloring</div><h2>Purity of heart</h2>
 <p>Who would you give a flower to if no one could see you do it? As you color, imagine how they might feel.</p>
 <blockquote class="verse">“${quote}”</blockquote><span class="author">Bahá’u’lláh</span>
 ${castLine()}${B('I’m done drawing','finishedDrawing()','action','check','','doneDrawing')}</div></div>`,7);
 paint=$('paper');ctx=paint.getContext('2d',{willReadFrequently:true});base=$('outline');let bc=base.getContext('2d',{willReadFrequently:true});
 ctx.fillStyle='white';ctx.fillRect(0,0,W,H);undo=[];redo=[];lastPt=null;activePointer=null;drawDone=false;changed=false;
 function loadBoard(){
 if(!paint.isConnected||current!==7)return;
 bc.drawImage(sheet,54,272,1297,1176,0,0,W,H);
 basePix=bc.getImageData(0,0,W,H).data;
 if(save.sketch){let img=new Image();img.onload=()=>{if(current===7&&!changed)ctx.drawImage(img,0,0,W,H)};img.src=save.sketch}
 paint.onpointerdown=e=>{if(activePointer!==null||drawDone||e.button!==0)return;e.preventDefault();paint.setPointerCapture(e.pointerId);activePointer=e.pointerId;
 undo.push(ctx.getImageData(0,0,W,H));if(undo.length>18)undo.shift();redo=[];lastPt=null;changed=true;stroke(e);markTools()};
 paint.onpointermove=e=>{if(e.pointerId===activePointer&&tool!=='drop')stroke(e)};
 paint.onlostpointercapture=paint.onpointerup=paint.onpointercancel=e=>{if(e.pointerId!==activePointer)return;activePointer=null;lastPt=null;saveSheet()}
 }
 if(sheet.complete)loadBoard();else sheet.onload=loadBoard;markTools();
}
function saveSheet(){save.sketch=paint.toDataURL('image/png');persist()}
function stroke(e){
 const b=paint.getBoundingClientRect(),x=Math.max(0,Math.min(W-1,Math.floor((e.clientX-b.left)*W/b.width))),y=Math.max(0,Math.min(H-1,Math.floor((e.clientY-b.top)*H/b.height)));
 if(tool==='drop')return flood(x,y);
 ctx.lineWidth=+$('width').value;ctx.lineCap='round';ctx.strokeStyle=tool==='erase'?'white':cols[color];ctx.beginPath();ctx.moveTo(...(lastPt||[x-.05,y]));ctx.lineTo(x,y);ctx.stroke();lastPt=[x,y]
}
function flood(x,y){
 const img=ctx.getImageData(0,0,W,H),pixels=new Uint32Array(img.data.buffer),start=y*W+x,was=pixels[start],c=parseInt(cols[color].slice(1),16),to=(0xff000000|((c&255)<<16)|(c&65280)|(c>>16))>>>0;
 if(to===was||basePix[start*4]<155)return;
 const buf=new Uint32Array(pixels.length);let k=0;
 const add=p=>{if(pixels[p]===was&&basePix[p*4]>154){pixels[p]=to;buf[k++]=p}};
 add(start);
 while(k){const p=buf[--k];if(p%W)add(p-1);if(p%W<W-1)add(p+1);if(p>=W)add(p-W);if(p<W*(H-1))add(p+W)}
 ctx.putImageData(img,0,0)
}
function historyMove(from,to){if(!from.length||drawDone)return;to.push(ctx.getImageData(0,0,W,H));ctx.putImageData(from.pop(),0,0);saveSheet();markTools()}
function snapshot(){
 let c=canvas(825,749),x=c.getContext('2d');x.drawImage(paint,0,0,825,749);x.globalCompositeOperation='multiply';x.drawImage(base,0,0,825,749);return c.toDataURL('image/jpeg',.92)
}
function finishedDrawing(){
 if(!paint.onpointerdown||drawDone)return;
 drawDone=true;gallery();
}
function pupilArt(k){
 const c=canvas(720,654),g=c.getContext('2d',{willReadFrequently:true});
 const a=canvas(720,654),orig=a.getContext('2d');
 orig.drawImage(base,0,0,720,654);
 const pix=orig.getImageData(0,0,720,654),data=pix.data;
 const pal=[['#f77c71','#ffd258','#598fb6','#98cf78'],['#698ed9','#fdab53','#e97193','#58b098'],['#81ba8d','#c5a4ea','#e98359','#ffc66b'],['#f4a1c2','#8ec3cc','#9d88c6','#e89a54'],['#f7c259','#f08666','#7295d9','#f094aa']][k];
 let seed=k*789+1321;const rnd=()=>{seed=seed*48271%2147483647;return seed/2147483647};
 const skin=['#b87350','#ffe0b5','#edb886','#bd7756','#ffe0bf'],hair=['#453436','#c27436','#61452f','#473a38','#423432'];
 const colors=[skin[k],skin[(k+1)%5],skin[(k+2)%5],skin[(k+3)%5]];
 const regions=[
  [71,221,hair[k]],[120,199,hair[k]],[106,241,hair[k]],[132,235,colors[0]],[104,286,pal[0]],[116,393,pal[0]],[128,290,pal[0]],[83,527,colors[0]],[115,515,colors[0]],[99,523,colors[0]],
  [324,165,hair[(k+1)%5]],[325,222,colors[1]],[229,268,colors[1]],[364,307,colors[1]],[320,268,pal[1]],[289,293,pal[1]],[335,396,pal[1]],[326,508,colors[1]],[293,515,colors[1]],
  [486,233,hair[(k+2)%5]],[463,279,colors[2]],[485,358,pal[2]],[516,299,pal[2]],[471,321,colors[2]],[431,368,colors[2]],[424,451,pal[2]],[480,550,colors[2]],[496,550,colors[2]],
  [168,352,hair[(k+3)%5]],[173,386,colors[3]],[193,431,colors[3]],[133,448,colors[3]],[144,426,pal[3]],[185,446,pal[3]],[174,489,pal[2]],[142,560,colors[3]],[184,568,colors[3]],
  [180,241,'#fc717b'],[295,264,'#f26d73'],[165,400,'#ef5274'],[421,285,'#eb6465']
 ];
 const w=720,h=654,mask=new Uint8Array(w*h),queue=new Int32Array(w*h);
 for(const [x,y,col] of regions){
   let end=0;function push(i){if(i>=0&&i<w*h&&!mask[i]&&data[i*4]>180){queue[end++]=i;mask[i]=1}}
   push(Math.round((y-115)/499*h)*w+Math.round((x-23)/550*w));
   for(let j=0;j<end;j++){
     const p=queue[j];if(p%w)push(p-1);if(p%w!==w-1)push(p+1);push(p-w);push(p+w)
   }
   if(end>w*h*.25)continue;
   const rgb=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16));
   for(let j=0;j<end;j++){const p=queue[j],f=.78+.17*rnd()+.052*Math.cos(.45*(p%w)+.81*Math.floor(p/w));for(let i=0;i<3;i++)data[4*p+i]*=1-f*(1-rgb[i]/255)}
 }
 g.putImageData(pix,0,0);
 g.lineCap='round';for(let j=0;j<105;j++){
   let x=rnd()*w,y=h-4-rnd()*28;g.strokeStyle=j%2?'#8cbc66':'#62a369';g.lineWidth=2+rnd()*5;g.beginPath();g.moveTo(x,y);g.lineTo(x+18,y-6-rnd()*5);g.stroke();
 }
 for(let j=0;j<4;j++){
   let x=42+199*j+25*rnd(),y=18+13*rnd();g.fillStyle=pal[(k+j)%4];g.beginPath();g.moveTo(x,y+6);g.bezierCurveTo(x-26,y-10,x-3,y-22,x,y-10);g.bezierCurveTo(x+7,y-24,x+24,y-11,x,y+6);g.fill();
 }
 return c.toDataURL('image/jpeg',.83)
}

function gallery(){
 let pic=snapshot();
 if(save.pins.includes(0)&&save.drawings[0]&&save.drawings[0]!==pic){
 save.older=save.older||[];save.older.unshift(save.drawings[0]);save.older=save.older.slice(0,8)
 }
 save.drawings=[pic,...kids.map((n,i)=>pupilArt(i))];save.sketch=null;save.showingArt=true;save.pins=save.pins.filter(i=>i!==0);save.progress=7;persist();showArt(true)
}
function wall(){showArt(false)}
function showArt(inClass){
 render(head(inClass?'Our flower pictures':'The classroom wall',save.drawings.length?'Tap a picture for a closer look. Pin as many drawings as you like.':'Your class will fill this wall with drawings during Lesson 1.',inClass?'Art time':'Apartment 3B')+
 `<div id="artGrid"></div><div class="endrow">${inClass?B('Closing prayer','closePrayer()','action','heart','go'):save.drawings.length?B('Main menu','home()','outline','home'):B(save.progress?'Resume Lesson 1':'Start Lesson 1',save.progress?'resumeLesson()':'begin()','action','','go')}</div>`,inClass?7:0);refreshGallery(inClass)
}
function refreshGallery(inClass){
 const names=['You',...kids];
 let cards=save.drawings.map((pic,i)=>`<div class="artcard ${save.pins.includes(i)?'pinned':''}"><button class="picture" onclick="inspectArt(${i})" aria-label="View picture by ${names[i]}"><img src="${pic}" alt="Flower picture by ${names[i]}"></button><div class="artname">${names[i]}<button class="mini" aria-pressed="${save.pins.includes(i)}" onclick="pin(${i},${inClass})">${I(save.pins.includes(i)?'check':'pin')}${save.pins.includes(i)?'On wall':'Pin up'}</button></div></div>`);
 if(!inClass&&save.older?.length)cards.push(...save.older.map((src,i)=>`<div class="artcard pinned"><button class="picture" aria-label="View earlier drawing" onclick="inspectArt(${i+6})"><img src="${src}" alt="Earlier flower drawing"></button><div class="artname">You ${B('Take down','takeDown('+i+')','mini','pin')}</div></div>`));
 let up=cards.filter((_,i)=>i>=6||save.pins.includes(i)),down=cards.filter((_,i)=>i<6&&!save.pins.includes(i));
 $('artGrid').innerHTML=(inClass?`<div class="gallery">${cards.join('')}</div>`:`<div class="wood gallery">${up.join('')||'<div class="emptywall">'+I('art')+'<h3>Room for your pictures</h3></div>'}</div>${down.length?'<h3 style="margin:25px 0 14px">Class portfolio</h3><div class="gallery">'+down.join('')+'</div>':''}`)+(!hasStorage?'<p>Keep this tab open to hold on to your art. Browser storage is unavailable.</p>':'')
}
function takeDown(i){popup(`<h2>Remove this earlier picture?</h2><p>This will remove the earlier drawing from the wall and your saved class. Your current drawing will stay in the portfolio.</p><div class="endrow">${B('Keep it','modal.close()','outline')+B('Remove','save.older.splice('+i+',1);persist();refreshGallery(false);modal.close()','action')}</div>`)}
function inspectArt(i){popup(`<h2>${i>0&&i<6?kids[i-1]+'’s picture':'Your picture'}</h2><img style="margin-top:20px;width:100%;border-radius:12px" src="${i<6?save.drawings[i]:save.older[i-6]}" alt="A drawing of children sharing flowers">`)}
function pin(i,here){save.pins=save.pins.includes(i)?save.pins.filter(j=>j!==i):[...save.pins,i];persist();refreshGallery(here)}

function finish(){
 save.finished=true;save.progress=0;save.sketch=null;persist();
 render(`<section class="split"><div class="painting"><img src="${room}" alt="Your class smiling on the rug">${dust()}</div><div class="column">${star(53)}<div class="cap">Lesson 1 complete</div><h1>Until next time!</h1><p>${kids[lastKid]} closed our class with “${prayers[lastChoice][0]}”. Your class learned about purity of heart. Who could you share a flower with today?</p><p class="hand">“Can we sing it again next time?” — Zuri</p><div class="row">${B('Art wall','wall()','outline','art')+B('Prayer book','book(false)','outline','book')}</div>${B('Back to the apartment','home()','action','home')+B('Minigames','games()','filled','pad')}</div></section>`)
}

