'use strict';
document.body.insertAdjacentHTML('afterbegin',`<div class="sky" aria-hidden="true">
<svg class="hills" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice">
<defs>
 <g id="fir">
  <rect x="-6" y="-25" width="12" height="32" rx="3" fill="#4b4662"/>
  <path fill="#0a4856" d="M0-175L-36-98H-24L-52-51H-33L-64-9Q0 10 64-9L33-51H52L24-98H36Z"/>
  <path fill="#ddf7ff" d="M0-175L-32-107Q-22-100-11-116Q0-105 15-118L32-107ZM-24-98L-47-60Q-27-52-16-68Q-3-58 10-73Q27-55 47-60L24-98Q7-85-1-93Q-14-85-24-98M-33-51L-59-16Q-40-12-20-30Q-6-20 8-34Q24-20 33-29L59-16L33-51Q15-45 4-52Q-18-39-33-51"/>
 </g>
 <g id="cottage">
  <path fill="#a74341" d="M-57 0V-75L0-119L57-75V0ZM26-91V-123H45V-80Z"/>
  <path stroke="white" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M-71-68L0-122L71-68M25-123H46" fill="none"/>
  <path fill="#ffd477" d="M-42-55h24v30h-24zM18-55h24v30H18z"/><circle cy="-78" r="10" fill="#ffcf70"/>
  <path d="M-30-55v30M30-55v30M-42-40h24m36 0h24" stroke="#ab6443" stroke-width="3"/>
  <rect x="-12" y="-41" width="24" height="41" rx="6" fill="#3e4152"/>
 </g>
</defs>
<path d="M0 99Q220 50 540 209T1440 86V320H0Z" fill="#89c8dc"/>
<path d="M0 245Q480 29 982 190T1440 149V320H0Z" fill="#c9ebf6"/>
<g class="village"><use href="#fir" transform="translate(307 203) scale(.65)"/><use href="#fir" transform="translate(359 198) scale(.42)"/>
<use href="#cottage" transform="translate(202 217) scale(.97)"/><use href="#fir" transform="translate(88 229) scale(1.25)"/>
<use href="#cottage" transform="translate(1153 238) scale(.7)"/><use href="#cottage" transform="translate(1251 235)"/>
<use href="#fir" transform="translate(1360 240) scale(1.3)"/><use href="#fir" transform="translate(1085 233) scale(.7)"/>
</g><path d="M0 195Q250 204 558 253T1440 201V320H0Z" fill="#e4f5fb"/>
<use href="#fir" transform="translate(1416 280)"/><use href="#fir" transform="translate(19 270) scale(.8)"/>
<path d="M0 299Q465 204 965 280T1440 252V320H0Z" fill="#fff"/>
</svg>
<svg class="lights" width="100%" height="62">
 <defs>
 <g id="bulb"><path d="M0 0v10" stroke="#123346" stroke-width="6"/><ellipse cy="15" rx="6" ry="9"/><circle cy="16" r="13" opacity=".16"/></g>
 <pattern id="strand" width="280" height="62" patternUnits="userSpaceOnUse">
 <path d="M0 3Q140 66 280 3" stroke="#071d31" stroke-width="4" fill="none"/>
 <use href="#bulb" x="10" y="7" fill="#ffb3ae"/><use href="#bulb" x="55" y="23" fill="#ffd374" class="glow"/>
 <use href="#bulb" x="100" y="32" fill="#7ff3bd"/><use href="#bulb" x="145" y="34" fill="#ff8a86" class="glow"/>
 <use href="#bulb" x="190" y="30" fill="#ffe799"/><use href="#bulb" x="235" y="20" fill="#86f7ce"/>
 </pattern>
 </defs>
 <rect width="100%" height="100%" fill="url(#strand)"/>
</svg>
</div>
`);
document.querySelector('.hero').insertAdjacentHTML('beforeend',`<svg class="santa" viewBox="0 0 460 310" aria-hidden="true">
<defs>
 <linearGradient id="red" x2=".35" y2="1"><stop stop-color="#ff665b"/><stop offset="1" stop-color="#c4223c"/></linearGradient>
 <linearGradient id="moon" x2="0" y2="1"><stop stop-color="#fffbd0"/><stop offset="1" stop-color="#ffe29a"/></linearGradient>
 <path id="star" d="M0-13Q2-2 10 0Q2 2 0 13Q-2 2-10 0Q-2-2 0-13" fill="#ffe598"/>
</defs>
<circle cx="262" cy="140" r="131" fill="#ffdf95" opacity=".1"/>
<circle cx="262" cy="140" r="117" fill="url(#moon)"/>
<g class="glow"><use href="#star" x="95" y="55"/><use href="#star" x="395" y="47"/><use href="#star" x="435" y="126"/><use href="#star" x="39" y="178"/><use href="#star" x="142" y="23"/></g>
<g fill="#fff5c6"><circle cx="124" cy="79" r="3"/><circle cx="413" cy="82" r="4"/><circle cx="27" cy="113" r="4"/><circle cx="340" cy="16" r="3"/></g>
<g transform="rotate(-6 230 180)" stroke-linecap="round" stroke-linejoin="round">
<path d="M14 228H85M32 248H115M68 269H160" stroke="#bbf2ff" stroke-width="6"/>
<path d="M136 230L120 269M331 230L347 269M95 269H385Q439 269 425 234Q416 216 403 238" fill="none" stroke="#efaa38" stroke-width="11"/>
<path d="M95 266H385Q430 268 426 237" fill="none" stroke="#ffe88c" stroke-width="5"/>
<!-- Túi quà và những hộp quà -->
<path d="M127 138Q95 115 112 104L137 112Q144 90 165 101L157 130Q222 163 165 208H77Q55 153 127 138" fill="#b42a43"/>
<path d="M123 138L163 130" stroke="#ffbc48" stroke-width="10"/>
<g transform="translate(58 125) rotate(-16)">
<rect width="67" height="70" rx="6" fill="#129d85"/><rect x="-5" width="77" height="17" rx="5" fill="#52d9ac"/>
<path d="M34 1V70M34 1C9-36-8 1 34 1C64-41 74 0 34 1" stroke="#ffda71" stroke-width="9" fill="none"/>
</g>
<g transform="translate(122 149) rotate(9)"><rect width="62" height="54" rx="4" fill="#f69938"/><rect x="-5" width="72" height="15" rx="4" fill="#ffdc71"/><path d="M28 0v54" stroke="#f95149" stroke-width="12"/></g>
<!-- Ông già Noel vẫy tay -->
<g class="wave">
<path d="M267 163Q317 171 325 122" stroke="#bc253c" stroke-width="42" fill="none"/>
<path fill="#06886f" d="M310 115Q297 73 322 72Q343 71 337 95Q350 86 353 99Q351 114 330 122Z"/>
<path d="M307 114L339 123" stroke="#fff" stroke-width="18"/>
</g>
<path d="M168 214Q154 121 232 122Q305 118 314 211Z" fill="url(#red)"/>
<path d="M174 187Q140 150 179 96Q220 55 277 88Q317 102 302 151Q299 187 250 203Q194 210 174 187" fill="#e2f0f6"/>
<rect x="182" y="72" width="119" height="93" rx="45" fill="#ffbf91"/>
<path d="M170 117Q146 126 174 155Q165 180 201 184Q219 211 251 190Q278 193 288 166Q316 162 302 131Q286 138 267 130H211Q183 132 170 117" fill="#fff"/>
<g fill="#442f3e"><ellipse cx="221" cy="112" rx="5" ry="7"/><ellipse cx="277" cy="112" rx="5" ry="7"/><ellipse cx="249" cy="144" rx="14" ry="15"/></g>
<path d="M240 153Q248 143 259 153Q249 164 240 153" fill="#ff746b"/>
<path d="M209 99Q217 90 228 95M268 94Q278 90 284 97" stroke="white" stroke-width="7" fill="none"/>
<path d="M201 126h9M286 126h6" stroke="#fa876d" stroke-width="11"/>
<path d="M249 128Q223 117 199 143Q229 162 249 141Q267 161 294 140Q276 116 249 128" fill="#dae8ee"/>
<path d="M249 123Q225 114 199 138Q227 156 249 137Q270 154 294 136Q273 115 249 123" fill="white"/>
<ellipse cx="249" cy="125" rx="14" ry="10" fill="#ff8063"/>
<path d="M167 90Q179-3 244 22Q288 32 300 85L194 79L164 100" fill="url(#red)"/>
<path d="M220 29Q190 28 166 89L196 70Z" fill="#bc213a"/>
<circle cx="163" cy="87" r="22" fill="#f9ffff"/>
<path d="M188 80Q236 52 298 77" stroke="#d9e9ee" stroke-width="28" fill="none"/>
<path d="M188 74Q236 46 298 71" stroke="white" stroke-width="26" fill="none"/>
<!-- Xe trượt tuyết -->
<path d="M65 183Q105 176 157 198H309Q347 198 355 167L391 167Q392 250 317 250H147Q76 250 65 183" fill="url(#red)"/>
<path d="M66 181Q106 177 156 198H306Q349 198 355 164H393" stroke="#ffce61" stroke-width="13" fill="none"/>
<path d="M355 164H393" stroke="#fff0aa" stroke-width="6"/>
<path d="M157 231H207M275 231H326" stroke="#ffca65" stroke-width="5"/>
<path d="M241 202L248 216L263 218L252 229L255 244L241 237L227 244L230 229L219 218L234 216Z" fill="#ffe297"/>
<path d="M190 176L182 196" stroke="white" stroke-width="32"/><rect x="168" y="183" width="42" height="34" rx="15" fill="#008368"/>
</g>
</svg>
`);
document.querySelector('main').insertAdjacentHTML('beforeend',`<div id="quiz" class="layout" hidden>
<article class="panel">
 <div class="row"><span id="tag"></span><span id="topic"></span></div>
 <div id="content">
  <h2 id="question" tabindex="-1"></h2>
  <div id="study" hidden>
   <label for="draft">Em có thể trả lời miệng hoặc viết nháp ở đây.</label>
   <textarea rows="2" id="draft" placeholder="Viết câu trả lời của em…"></textarea>
   <button id="reveal" aria-controls="answer"></button>
   <p id="answer" hidden></p>
  </div>
  <div id="response" role="radiogroup" aria-labelledby="question"></div>
 </div>
 <footer><button id="back">← Câu trước</button><button class="primary" id="next"></button></footer>
</article>
<aside class="panel">
 <div class="row"><strong>Tiến độ của em</strong><span id="count" aria-live="polite"></span></div>
 <progress aria-label="Số câu đã trả lời"></progress>
 <nav id="map" aria-label="Chọn câu hỏi"></nav>
 <div class="legend"><b>Đang làm</b><b id="legend">Đã trả lời</b></div>
 <button id="submit" class="green"></button>
</aside>
</div>
<section id="result" hidden>
 <div class="panel">
  <h2 tabindex="-1" id="resultTitle">Em đã hoàn thành bài ôn tập!</h2>
  <h2 id="score"></h2><p id="summary"></p>
  <footer><button id="menu">Về đầu bài</button><button class="primary" id="retry">↻ Làm lại</button></footer>
 </div>
 <div class="panel" id="results"></div>
</section>
`);

const $=id=>document.getElementById(id);
const sky=document.querySelector('.sky');
for(let i=0;i<70;i++){
 const flake=document.createElement('i');
 const size=2+Math.random()*4;
 flake.className='flake';
 Object.assign(flake.style,{width:size+'px',height:size+'px',left:Math.random()*105-5+'%',
  opacity:Math.random()*.65+.2,animationDuration:20-size*2+'s',animationDelay:-Math.random()*20+'s'});
 sky.append(flake);
}
function motion(off){
 document.body.classList.toggle('paused',off);
 $('motion').textContent=off?'❄ Bật hiệu ứng':'❄ Tắt hiệu ứng';
}
motion(matchMedia('(prefers-reduced-motion: reduce)').matches);
$('motion').onclick=()=>motion(!document.body.classList.contains('paused'));
function celebrate(target,total){
 if(document.body.classList.contains('paused'))return;
 const rect=target.getBoundingClientRect();
 for(let i=0;i<total;i++){
  const star=document.createElement('span');
  star.className='spark';
  star.setAttribute('aria-hidden','true');
  star.textContent='✦';
  star.style.left=rect.left+rect.width*Math.random()+'px';
  star.style.top=rect.top+'px';
  star.style.setProperty('--x',(Math.random()-.5)*130+'px');
  star.style.setProperty('--y',-30-Math.random()*85+'px');
  document.body.append(star);
  setTimeout(()=>star.remove(),800);
 }
}

function shuffle(list){
 const a=[...list];
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}

let studying, current, answers, options;
const seen=new Set();
const drafts=items.map(()=>'');
let lastCard=0;

function reference(item){
 return item.ref.startsWith('TL ')?'Tự luận · Câu '+item.ref.slice(3):'Đề cương · Câu '+item.ref;
}

function start(learn){
 studying=learn;
 if(!studying){
  answers=items.map(()=>'');
  // Giữ cùng thứ tự cột B cho bốn ý của bài nối.
  const pairs=items.filter(item=>item.ref.startsWith('16.'));
  const endings=shuffle(pairs.map(item=>item.key));
  options=items.map(item=>pairs.includes(item)?endings:shuffle([item.key,...item.distractors]));
 }
 $('home').hidden=$('result').hidden=true;
 $('quiz').hidden=false;
 $('study').hidden=!studying;
 $('response').hidden=studying;
 $('legend').textContent=studying?'Đã xem':'Đã trả lời';
 document.body.classList.add('playing');
 $('backLink').textContent='← Chọn phần';
 $('backLink').href='#home';
 $('map').replaceChildren();
 items.forEach((item,i)=>{
  const btn=document.createElement('button');
  btn.textContent=i+1;
  btn.title=reference(item);
  btn.onclick=()=>show(i);
  $('map').append(btn);
 });
 document.querySelector('progress').max=items.length;
 show(studying?lastCard:0);
 window.scrollTo(0,0);
}
function backToMenu(){
 if(!studying && !$('quiz').hidden && answers.some(Boolean) &&
    !confirm('Về màn hình chọn phần sẽ xóa bài đang làm. Em muốn tiếp tục không?'))return;
 $('home').hidden=false;
 $('result').hidden=$('quiz').hidden=true;
 document.body.classList.remove('playing');
 $('backLink').textContent='← Góc học tập';
 $('backLink').href='index.html#on-tap';
 $(studying?'learn':'test').focus({preventScroll:true});
 window.scrollTo(0,0);
}
$('backLink').onclick=e=>{
 if($('home').hidden){e.preventDefault();backToMenu()}
};
$('menu').onclick=backToMenu;
$('learn').onclick=()=>start(true);
$('test').onclick=$('retry').onclick=()=>start(false);

function complete(i){return studying?seen.has(i):!!answers[i]}
function update(){
 const count=studying?seen.size:answers.filter(Boolean).length;
 $('count').textContent=count+' / '+items.length;
 document.querySelector('progress').value=count;
 [...$('map').children].forEach((btn,i)=>{
  btn.classList.toggle('done',complete(i));
  const state=studying?'xem':'trả lời';
  btn.setAttribute('aria-label',(studying?'Thẻ ':'Câu ')+(i+1)+', '+reference(items[i])+(complete(i)?', đã ':', chưa ')+state);
  if(i===current)btn.setAttribute('aria-current','step');
  else btn.removeAttribute('aria-current');
 });
 $('submit').textContent=studying?'Làm bài →':count===items.length?'Nộp bài':'Đến câu chưa làm →';
 $('next').textContent=current<items.length-1?(studying?'Thẻ tiếp →':'Câu tiếp →'):$('submit').textContent;
 $('back').textContent=studying?'← Thẻ trước':'← Câu trước';
 $('back').disabled=current===0;
}
$('draft').oninput=()=>{drafts[current]=$('draft').value};
function reveal(open){
 $('answer').hidden=!open;
 $('reveal').textContent=open?'Ẩn câu trả lời':'Xem câu trả lời';
 $('reveal').setAttribute('aria-expanded',String(open));
 if(open){
  seen.add(current);
  update();
  $('answer').scrollIntoView({block:'nearest'});
 }
}
$('reveal').onclick=()=>reveal($('answer').hidden);

function record(i,answer,target){
 const before=complete(i);
 answers[i]=answer;
 update();
 if(!before && complete(i)){
  $('map').children[i].animate([{transform:'scale(1)'},{transform:'scale(1.1)'},{transform:'scale(1)'}],
   document.body.classList.contains('paused')?0:260);
  celebrate(target,5);
 }
}

function show(i){
 current=i;
 const item=items[i];
 $('tag').textContent=(studying?'Thẻ ':'Câu ')+(i+1);
 $('topic').textContent=reference(item);
 $('question').textContent=studying?item.prompt:(item.practice||item.prompt);
 $('response').replaceChildren();
 if(studying){
  lastCard=i;
  $('draft').value=drafts[i];
  $('answer').textContent=item.notes||item.key;
  reveal(false);
 }else{
  $('answer').textContent=$('draft').value='';
  showOptions(i);
 }
 update();
 $('question').focus({preventScroll:true});
 const card=document.querySelector('article');
 const rect=card.getBoundingClientRect();
 if(rect.top<0 || rect.bottom>innerHeight)card.scrollIntoView({block:'start'});
}
function showOptions(i){
 const response=$('response');
 response.className=options[i].some(s=>s.length>37)?'choices long':'choices';
 options[i].forEach((option,j)=>{
  const label=document.createElement('label');
  label.className='choice';
  const input=document.createElement('input');
  input.type='radio';
  input.name='answer';
  input.value=option;
  input.checked=answers[i]===option;
  input.onchange=()=>record(i,option,label);
  const letter=document.createElement('b');
  letter.textContent='ABCDE'[j];
  label.append(input,letter,option.replace(/(\d) (?=\d{3}\b)/g,'$1\u00a0'));
  response.append(label);
 });

}
$('back').onclick=()=>show(current-1);
$('next').onclick=()=>current<items.length-1?show(current+1):finish();
$('submit').onclick=finish;
function finish(){
 if(studying)return start(false);
 const missing=items.findIndex((_,i)=>!complete(i));
 if(missing!==-1)return show(missing);
 const correct=items.map((q,i)=>answers[i]===q.key);
 const score=correct.filter(Boolean).length;
 $('quiz').hidden=true;
 $('result').hidden=false;
 $('score').textContent=(10*score/items.length).toLocaleString('vi-VN',{maximumFractionDigits:2})+' / 10 điểm';
 const missed=correct.flatMap((ok,i)=>ok?[]:[i+1]);
 $('summary').textContent='Em đã trả lời đúng '+score+' trên '+items.length+' câu.'+
  (missed.length?' Em hãy ôn lại câu '+missed.join(', ')+'.':'');
 const results=$('results');
 results.innerHTML='<h2>Xem lại bài làm</h2>';
 items.forEach((item,i)=>{
  const box=document.createElement('div');
  box.className=correct[i]?'review good':'review';
  const status=document.createElement('b');
  status.textContent=(correct[i]?'✓ Đúng':'✗ Chưa đúng')+' · Câu '+(i+1)+' · '+reference(item);
  const question=document.createElement('p');
  question.textContent=item.practice||item.prompt;
  box.append(status,question);
  results.append(box);
 });
 $('resultTitle').focus({preventScroll:true});
 window.scrollTo(0,0);
 celebrate($('score'),32);
}
