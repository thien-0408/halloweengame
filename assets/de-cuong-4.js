'use strict';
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
   <div id="activity" hidden></div>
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
function motion(off){
 document.body.classList.toggle('paused',off);
 $('motion').textContent=off?'✦ Bật hiệu ứng':'✦ Tắt hiệu ứng';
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
  setStage(config.initial);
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
 if(open)showActivity(items[current].ref);
 else{
  $('activity').hidden=true;
  $('activity').replaceChildren();
 }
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
  reveal(false);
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
