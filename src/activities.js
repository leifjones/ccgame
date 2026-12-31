'use strict';

function castLine(active=-1,parts=[]){
 return `<div class="kidsline cast">${kids.map((n,i)=> {
   const body=av(i,active===i?'speaking':'')+`<b>${n}</b>`;
   return parts.length?`<button type="button" data-prop="${i}" aria-label="${n}, ${parts[i]}">${body}<small>${parts[i]}</small></button>`:`<span>${body}</span>`;
 }).join('')}</div>`;
}
const highlightChild=k=>document.querySelectorAll('.cast .avatar').forEach((face,i)=>face.classList.toggle('speaking',k===i));

function virtue(){
 const moments=[
  ['A grudge','Finn tore my drawing by accident. I told him I was hurt, and we taped it up together.','Forgiveness'],
  ['Jealousy','My friend got the part I wanted. I can still cheer for her!','Joy for others'],
  ['Unkindness','I saw a classmate sitting alone. I moved my bag and asked if he wanted to sit with me.','Kindness']
 ];
 render(head('Purity of heart','A pure heart is like a clean mirror. It reflects the light of God’s love.','Lesson 1 · Our virtue')+
 `<div class="split focus"><div><div id="mirror" class="painting">
 <div class="glint">${star(54,'#fffbda')}${star(35,'#fffbda')}${star(23,'white')}</div>
 <div class="glassHeart">${I('heart')}</div>
 ${moments.map(([name],k)=>`<button class="smudge" data-spotlight="${k}">${name}</button>`).join('')}</div>${castLine()}</div>
 <div class="panel pane column"><div class="cap">${I('star')} Try it together</div><h2>Polish the mirror</h2>
 <p>Tap a dusty spot to hear a child’s idea for clearing it away.</p>
 <div class="prompt" aria-live="polite"><strong id="exampleTitle">Ask your class</strong><p id="example">What can we do when we find it hard to forgive someone?</p></div>
 <div id="virtueTalk" class="subtle"></div>${playbar()}
 <div class="row">${B('Opening prayer','book(true,true)','action','book','go','openBook')}</div></div></div>`,1);
 let cleaned=0;
 document.querySelectorAll('.smudge').forEach((el,i)=>el.onclick=()=>{
   const [name,moment,value]=moments[i];
   el.hidden=true;
   cleaned++;
   highlightChild(i);
   $('exampleTitle').textContent=kids[i]+' · '+value;
   $('example').textContent='“'+moment+'”';
   $('mirror').style.setProperty('--light',.26+cleaned*.24);
   if(cleaned===3){
     $('mirror').classList.add('clear');
     $('virtueTalk').textContent='The mirror is shining! Which of these could you try today?';
   }
   if(cleaned<3)$('virtueTalk').textContent='Tap another spot to hear a classmate’s idea.';
   narrate([[i,moment]],37+i,()=>highlightChild(i),()=>{if(cleaned===3)popSound(true)});
 });
 narrate(talk.slice(0,3),0,(_,text)=>$('virtueTalk').textContent=text,()=>{$('virtueTalk').textContent='What helps our hearts shine?'});
}

const words=[
 ['counsel','Advice that helps us choose what to do.','Suppose two children both need the yellow pencil. What advice would you give them?'],
 ['possess','To have something. You can possess a book, and you can possess kindness, too.','How would you know if someone possessed a kindly heart?'],
 ['pure','Free from things like jealousy and grudges.','If you helped a friend and nobody saw you, why would you still be glad?'],
 ['kindly','Caring about how others feel and treating them with love.','What could you say to a child who is new to our class?'],
 ['radiant','Shining brightly, like light reflected in a clear mirror.','Whose smile has made your day brighter? What did you do next?']
];
function quotation(){
 const marked=quote.replace(/\b(counsel|possess|pure|kindly|radiant)\b/gi,w=>{
  const i=words.findIndex(row=>row[0]===w.toLowerCase());
  return `<button type="button" class="qword" data-word="${i}" aria-pressed="false">${w}</button>`;
 });
 render(head('A pure, kindly and radiant heart','Listen together. Then tap the underlined words to find out what they mean.')+
 `<div class="split focus"><div><div class="panel pane textpage">${star(36)}<blockquote class="verse" id="verse">“${marked}”</blockquote><p class="author">Bahá’u’lláh</p></div>${castLine()}</div>
 <div class="panel pane column"><div class="cap" id="voiceLabel"></div>${playbar()}
 <div id="definition" aria-live="polite"><h2 id="meaning"></h2><p id="detail"></p><p class="prompt" id="ask"></p></div>
 <div class="row">${B('Read quotation','readQuote()','mini','volume')+B('Try from memory','recall()','mini','star','','recallBtn')}</div></div></div>
 <div class="endrow">${B('Puppet story','storyTime()','action','book','go')}</div>`,4);
 document.querySelectorAll('.qword').forEach((el,i)=>el.onclick=()=>{
  if($('verse').classList.contains('practice')){
   el.classList.remove('covered');
   if(!document.querySelector('.covered'))recall();
   return;
  }
  const [word,detail,prompt]=words[i];
  document.querySelectorAll('.qword').forEach(b=>b.setAttribute('aria-pressed',b===el));
  highlightChild(i);
  $('meaning').textContent=word[0].toUpperCase()+word.slice(1);
  $('detail').textContent=detail;
  $('ask').textContent=kids[i]+' asks, “'+prompt+'”';
  $('verse').classList.remove('reciting');
  $('voiceLabel').textContent='Meaning and question';
  narrate([[-1,word+'. '+detail],[i,prompt]],40+2*i,k=>highlightChild(k),()=>highlightChild(i));
 });
 readQuote();
}
function readQuote(){
 if($('verse').classList.contains('practice'))recall();
 document.querySelectorAll('.qword').forEach(el=>el.setAttribute('aria-pressed',false));
 highlightChild(-1);
 $('meaning').textContent='Let’s read together';
 $('detail').textContent='When you hear the word “heart,” put a hand over your heart.';
 $('ask').textContent='Which words tell us what our hearts can be like?';
 $('voiceLabel').textContent='The words of Bahá’u’lláh';
 narrate([[-1,quote]],3,()=>$('verse').classList.add('reciting'),()=>$('verse').classList.remove('reciting'));
}
function recall(){
 const on=$('verse').classList.toggle('practice');
 if(!run.paused&&!run.done)toggleRead();
 $('verse').classList.remove('reciting');
 $('recallBtn').textContent=on?'Show all words':'Try from memory';
 document.querySelectorAll('.qword').forEach(el=>{
   el.classList.toggle('covered',on);el.setAttribute('aria-pressed',false);
 });
 highlightChild(-1);
 $('meaning').textContent=on?'Can you fill the gaps?':'Read it once more';
 $('detail').textContent=on?'Say the quotation aloud. Tap each gap to check the word.':'Which word would you like to explore?';
 $('ask').textContent=on?'What three words describe the heart?':'How could our class show kindness today?';
}

const trackNames=[
 "My First Counsel",
 "A Noble Way",
 "Love, Love, Love",
 "Truthful Words",
 "Fountain of Generosity",
 "Prefer Your Brother",
 "Joy Gives Us Wings",
 "At All Times",
 "Be Like the Earth",
 "I Thank and Praise Thee Lord",
 "Looking for Good",
 "Brighter Than the Sun",
 "Be Fair",
 "On the Wings of Detachment",
 "Bestow Upon Me My Portion",
 "We Are Drops",
 "Source of Courage",
 "Be Hopeful",
 "Busy Hands",
 "Kindling the Fire of God's Love",
 "Radiance",
 "I Want to be Happy",
 "Patience",
 "Firm in the Love of God"
];
function recordingLink(i){
 const url='https://www.ruhi.org/en/songs-for-childrens-classes/';
 return `<a class="recLink" href="${url}#:~:text=${encodeURIComponent(trackNames[i]).replaceAll("'","%27")}" target="_blank" rel="noopener noreferrer" onclick="if(!song.paused) toggleSong()">${I('music')} ${trackNames[i]} · Ruhi recordings ↗</a>`;
}

// Files chosen here stay on this device. A blocked database still allows session playback.
let recording, recordingURL, checkedFiles=false;
function localFile(mode,file){
 return new Promise((resolve,reject)=>{
  const open=indexedDB.open('classroom-audio',1);
  open.onupgradeneeded=()=>open.result.createObjectStore('songs');
  open.onerror=open.onblocked=()=>reject(new Error('Device storage unavailable'));
  open.onsuccess=()=>{
    const db=open.result;
    const tx=db.transaction('songs',mode==='get'?'readonly':'readwrite');
    const files=tx.objectStore('songs');
    const req=mode==='put'?files.put(file,1):mode==='delete'?files.delete(1):files.get(1);
    tx.oncomplete=()=>{db.close();resolve(req.result)};
    tx.onabort=()=>{db.close();reject(tx.error)};
  };
 });
}
const chant=song.getAttribute('src');
function sing(){
 render(head(trackNames[0],'Listen for the words that tell us what a pure heart is like.','Class song')+
 `<div class="singing focus"><div>
 <div class="panel pane scoreCard">
 <div id="notes" class="notes" hidden>${Array.from({length:9},(_,i)=>`<b style="left:${4+i*11}%;animation-delay:${i*.47}s">${i%2?'♫':'♪'}</b>`).join('')}</div>
 <div class="songwords" id="lyrics">${score.map(([w,a,b,l],i)=>(i===0?'<div class="lyric">':score[i-1][3]!==l?'</div><div class="lyric">':'')+`<span id="w${i}">${w}</span>`).join(' ')}</div></div></div>
 ${castLine()}</div>
 <div class="panel pane column"><div class="cap">${I('music')} Sing together</div>
 <h2 id="trackTitle">Class chant</h2>
 <div id="trackName" class="subtle"></div>
 <div class="playbar">${C('play','toggleSong()','Play song','singplay')+C('replay','startSong()','Sing again')}<div class="track"><i id="songline"></i></div><span class="tracklabel" id="secs">0:00</span></div>
 <div class="prompt"><b>Try an echo</b><p>Sing the first line. Let the children sing it back. Which words did they hear in the prayer?</p></div>
 ${recordingLink(0)}
 <div class="row">${B('Choose audio file',"$('localSong').click()",'mini','music')+B('Use class chant','forgetRecording()','mini','','','forgetTrack')}</div>
 <input type="file" accept="audio/*" id="localSong" hidden><p id="fileMsg" role="status" class="small"></p></div></div>
 <div class="endrow">${B('Explore the quotation','quotation()','action','book','go','forward')}</div>`,3);
 const screen=$('localSong');
 let raf,prev=-1;
 function sync(){
   const t=song.currentTime;
   if(!recording){
    score.forEach(([,a,b],i)=>$('w'+i).className=t>=a&&t<b?'hot':t>=b?'sung':'');
   }
   const active=song.paused?-1:Math.floor(t/1.45)%5;
   if(active!==prev)highlightChild(active);
   prev=active;
   $('songline').style.width=100*t/(song.duration||27.3)+'%';
   $('secs').textContent=Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
   raf=requestAnimationFrame(sync);
 }
 song.onended=()=>{ctl('singplay','play','Sing again');$('notes').hidden=true};
 song.onerror=()=>{if(recording)$('fileMsg').textContent='I couldn’t play that file. Try an MP3 or use the class chant.'};
 stopExtra=()=>{cancelAnimationFrame(raf);song.onended=song.onerror=null;if(recordingURL){URL.revokeObjectURL(recordingURL);recordingURL=null}};
 screen.onchange=async()=>{
  const file=screen.files[0];
  if(!file)return;
  screen.value='';
  checkedFiles=true;recording=file;
  setTrack(true);
  try{await localFile('put',file);if(screen.isConnected&&recording===file)$('fileMsg').textContent='Remembered on this device. Use class chant to remove the file.'}
  catch{if(screen.isConnected)$('fileMsg').textContent='The file will play for this visit only.'}
 };
 sync();
 if(checkedFiles){setTrack(true);return}
 localFile('get').catch(()=>null).then(file=>{
  if(!screen.isConnected||checkedFiles)return;
  checkedFiles=true;recording=file;setTrack(true);
 });
}
function setTrack(autoplay){
 song.pause();
 if(recordingURL)URL.revokeObjectURL(recordingURL);
 recordingURL=recording?URL.createObjectURL(recording):null;
 song.src=recordingURL||chant;
 document.querySelectorAll('.lyric span').forEach(span=>span.className='');
 $('trackTitle').textContent=recording?'Your recording':'Class chant';
 $('trackName').textContent=recording?recording.name:'Follow the words as they light up.';
 $('forgetTrack').hidden=!recording;
 $('fileMsg').textContent=recording?'Sing at your own pace. Use class chant to remove this recording.':'Choose a recording you have on this device. It stays here.';
 if(autoplay&&!modal.open)startSong();
}
function forgetRecording(){
 checkedFiles=true;recording=null;setTrack(true);
 localFile('delete').catch(()=>{if($('fileMsg'))$('fileMsg').textContent='Could not clear device storage. The class chant is playing for this visit.'});
}
function startSong(){song.currentTime=0;song.muted=save.muted;song.pause();toggleSong()}
function toggleSong(){
 if(song.paused){
  song.play().catch(()=>{if($('singplay')&&song.paused){ctl('singplay','play','Play song');$('notes').hidden=true}});
  ctl('singplay','pause','Pause song');$('notes').hidden=false;
 }else{song.pause();ctl('singplay','play','Play song');$('notes').hidden=true}
}
