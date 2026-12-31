'use strict';
const subject = document.body.dataset.subject;
const sceneInfo = {
 garden: {
  label:'Cây lớn lên thế nào?',
  steps:['Gieo hạt','Nảy mầm','Nở hoa'],
  descriptions:['Một hạt nằm trong lớp đất ẩm.', 'Mầm xanh vươn lên khỏi mặt đất.', 'Cây hướng dương đã nở hoa.'],
  initial:2
 },
 computer: {
  label:'Chọn dạng thông tin trên máy tính',
  steps:['Văn bản','Hình ảnh','Âm thanh'],
  descriptions:['Màn hình hiện lời chào bằng chữ.', 'Các ô màu tạo thành hình trái tim.', 'Các cột chuyển động minh họa âm thanh.'],
  initial:1
 },
 atlas: {
  label:'Em muốn khám phá nơi nào?',
  steps:['Hà Nội','Vùng cao','Vịnh biển'],
  descriptions:['Khuê Văn Các với cửa sổ tròn ở Văn Miếu – Quốc Tử Giám.', 'Các thửa ruộng bậc thang uốn theo sườn núi.', 'Thuyền buồm giữa các đảo đá trên vịnh.'],
  initial:0
 }
};
const repeat=(n,render)=>Array.from({length:n},(_,i)=>render(i)).join('');
function gradient(id,first,last){
 return `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${first}"/><stop offset="1" stop-color="${last}"/></linearGradient>`;
}
function star(x,y,r,fill='#fff'){
 return `<path transform="translate(${x} ${y}) scale(${r/12})" fill="${fill}" d="M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12"/>`;
}
function clouds(){
 return `<g class="drift" fill="#fff" opacity=".86">
 <path d="M18 98q0-15 24-15a33 33 0 0 1 65 2q27-5 28 13Z"/>
 <path d="M438 71q0-15 30-13a24 24 0 0 1 43-14 19 19 0 0 1 28 14q19 0 23 13Z"/>
 </g>`;
}
function flower(x,y,r,petal,center){
 return `<g transform="translate(${x} ${y}) scale(${r/50})">
 ${repeat(12,i=>`<ellipse rx="10.5" ry="24" cy="-27" transform="rotate(${30*i})" fill="${petal}"/>`)}
 <circle r="25" fill="${center}"/></g>`;
}
function garden(stage){
 const leaf=(x,y,s,angle,color)=>`<g transform="translate(${x} ${y}) rotate(${angle}) scale(${s})">
 <path d="M0 0Q-8-62 78-49Q69 9 0 0" fill="${color}"/><path d="M0 0Q22-26 58-40" fill="none" stroke="#c2e272" stroke-width="4" stroke-linecap="round"/></g>`;
 return `<defs>
 ${gradient('clay','#ee7845','#c94831')}${gradient('petal','#fff273','#ffad16')}
 ${gradient('leaf','#92cc39','#239452')}
 </defs>
 <circle cx="311" cy="167" r="144" fill="#fff9b9"/>
 ${clouds()}
 <ellipse cx="296" cy="324" rx="249" ry="23" fill="#478344" opacity=".23"/>
 <path d="M50 304 Q-2 257 74 246 Q65 193 117 205 Q123 162 172 187 Q228 144 260 259 L342 276 Q392 143 430 191 Q482 140 505 225 Q568 231 535 303Z" fill="#7cbc54"/>
 <path d="M64 303Q28 238 99 259Q121 235 154 266Q197 208 237 310M386 308Q405 235 438 268Q471 221 487 248Q577 236 548 305Z" fill="#379a63"/>
 ${repeat(6,i=>leaf(82+i*79,310,1.05, -42+i*9,'url(#leaf)'))}
 <g transform="translate(85 220) rotate(-12)">
 <path d="M0 8Q-71-3-47 41Q-32 66 0 62M67 46L132 8" fill="none" stroke="#268793" stroke-width="17"/>
 <path d="M120-4l22 31 12-22-12-17Z" fill="#64ced0"/>
 <rect width="82" height="91" rx="16" fill="#45c5c3"/><ellipse cx="41" cy="7" rx="41" ry="12" fill="#216c80" stroke="#92f4e1" stroke-width="6"/>
 <path d="M10 27v37" stroke="#acf7dc" stroke-width="7" stroke-linecap="round"/>
 ${flower(46,52,18,'white','#ffbb28')}</g>
 <g class="sway">
 ${stage===0?'':stage===1?`<path d="M298 226Q284 189 289 149" stroke="#318545" stroke-width="10" fill="none"/>${leaf(289,166,1,-6,'url(#leaf)')}${leaf(291,176,1,246,'#59bb53')}`:
 `<path d="M297 241Q314 167 290 94" stroke="#2b934b" stroke-width="16" fill="none"/>
 ${leaf(301,195,1.3,-4,'url(#leaf)')}${leaf(303,207,1.35,245,'#47b553')}
 ${flower(290,100,87,'url(#petal)','#b64c26')}
 <circle cx="290" cy="100" r="38" fill="#ff9342"/>
 <g fill="#502f28"><ellipse cx="275" cy="97" rx="5" ry="7"/><ellipse cx="305" cy="97" rx="5" ry="7"/></g>
 <path d="M281 110q9 10 18 0" fill="none" stroke="#572514" stroke-linecap="round" stroke-width="4"/>
 <path d="M266 107h5m38 0h5" stroke="#ff5863" stroke-width="6" stroke-linecap="round"/>`}
 </g>
 <ellipse cx="298" cy="330" rx="97" ry="13" fill="#154e44" opacity=".28"/>
 <path fill="url(#clay)" d="M205 229H392L374 311Q370 340 298 336Q222 338 221 311Z"/>
 <path d="M214 258H385L388 240H211" fill="#af442d"/><rect x="192" y="214" width="212" height="35" rx="12" fill="#ff955b"/>
 <ellipse cx="298" cy="214" rx="106" ry="15" fill="#ffb67a"/><ellipse cx="298" cy="215" rx="94" ry="10" fill="#814532"/>
 ${stage===0?'<path d="M271 212Q263 166 314 170Q328 215 271 212" fill="#ffcd79" stroke="#aa663d" stroke-width="5"/><path d="M274 209L301 183" stroke="#ab6437" stroke-width="3"/>':'<path d="M296 205v10" stroke="#2b934b" stroke-width="12"/>'}
 <path d="M228 273l17 32 18-32 18 32 18-32 18 32 18-32 18 32 15-32" stroke="#ffca8f" fill="none" stroke-width="6" stroke-linejoin="round"/>
 ${flower(461,271,37,'#ff8176','#ffd663')}${flower(511,300,26,'white','#ffc33b')}${flower(414,315,21,'#ffda50','#ed7344')}${flower(183,321,21,'white','#ffbb28')}
 <g class="hovering"><g transform="translate(441 127) rotate(15)">
 <ellipse rx="12" ry="21" cy="-20" transform="rotate(-28)" fill="white"/><ellipse rx="12" ry="20" cy="-21" transform="rotate(22)" fill="white"/>
 <ellipse rx="28" ry="20" fill="#ffbc27"/><path d="M-2-19Q-12 0-2 19M13-16Q6 0 13 16" stroke="#513b31" stroke-width="8" fill="none"/>
 <circle cx="-16" cy="-3" r="3.5" fill="#513b31"/></g>
 <path d="M477 141q51 35 60-4t-27-12t63 45" fill="none" stroke="#477754" stroke-width="3" stroke-dasharray="5 6"/></g>
 ${star(184,112,15,'white')}${star(380,63,13,'white')}`;
}
function computer(stage){
 const screens=[
  '<text x="277" y="153" fill="#8affed" font-weight="900" font-size="44" text-anchor="middle">Xin chào!</text>',
  `<g transform="translate(200 81)">${['01100110','11111111','11111111','01111110','00111100','00011000'].map((row,y)=>[...row].map((n,x)=>n==='0'?'':`<rect x="${x*19}" y="${y*19}" width="18" height="18" rx="3" fill="${y===1&&x===1?'#fff':y<3?'#ff86b8':'#ff4e89'}"/>`).join('')).join('')}</g>`,
  repeat(15,i=>`<rect x="${158+16*i}" y="${105-20*Math.sin(i*17)}" height="${70+40*Math.sin(i*17)}" width="11" rx="5" class="wavebar" style="animation-delay:-${i*.13}s" fill="${i%2?'#55f4e5':'#d2a3ff'}"/>`)
 ];
 return `<defs>${gradient('monitor','#b4caff','#8172f9')}${gradient('pc','#f7ffff','#99bffb')}${gradient('glass','#122467','#372971')}${gradient('chrome','#746cf5','#4541ad')}</defs>
 <g stroke="#6e80ee" stroke-width="3" fill="none" opacity=".68">
 <path d="M30 115H64L104 155H158M430 150L502 77H540M459 278H514L549 243H571M166 65L132 31H73"/>
 <circle cx="24" cy="115" r="6"/><circle cx="546" cy="77" r="6"/><circle cx="65" cy="31" r="6"/><circle cx="571" cy="243" r="6"/></g>
 <ellipse cx="300" cy="312" rx="253" ry="28" fill="#040b45" opacity=".48"/>
 <path d="M242 232H310L321 284H229Z" fill="#7466d3"/>
 <rect x="202" y="273" width="146" height="15" rx="7" fill="url(#pc)"/>
 <rect x="92" y="42" width="370" height="218" rx="25" fill="#4f44aa"/>
 <rect x="89" y="30" width="370" height="218" rx="25" fill="url(#monitor)" stroke="#d7eaff" stroke-width="3"/>
 <rect x="105" y="44" width="338" height="174" rx="16" fill="url(#glass)"/>
 <g fill="#9eb3fc">${repeat(3,i=>`<circle cx="${126+15*i}" cy="60" r="4"/>`)}<rect x="394" y="57" width="33" height="6" rx="3"/></g>
 <path d="M119 72h308" stroke="#7979c5" opacity=".58"/>
 <circle cx="275" cy="234" r="6" fill="#63ffdf"/>
 ${screens[stage]}
 <g transform="translate(81 285) skewX(-25)">
 <rect width="290" height="50" rx="10" fill="#6454c1"/><rect width="290" height="42" rx="9" fill="#bfd8ff"/>
 ${repeat(3,y=>repeat(13,x=>`<rect x="${11+x*21}" y="${6+y*11}" width="17" height="8" rx="2" fill="${x>10?'#8677f3':'#fff'}"/>`))}
 <rect x="90" y="28" width="105" height="8" rx="3" fill="#8c8af7"/></g>
 <g class="hovering">
 <g transform="translate(463 197) rotate(8)">
 <ellipse rx="52" ry="62" cy="65" fill="url(#pc)"/><circle cy="81" r="20" fill="#6350dc"/>
 <path d="M-6 81h12M0 75v12" stroke="#88ffee" stroke-width="5" stroke-linecap="round"/>
 <path d="M0-45v-36" stroke="#9bdafa" stroke-width="7"/><circle cy="-82" r="12" fill="#ffcb5a"/>
 <rect x="-96" y="-23" width="192" height="50" rx="19" fill="#7363e3"/>
 <rect x="-80" y="-58" width="160" height="120" rx="51" fill="url(#pc)"/>
 <rect x="-65" y="-42" width="130" height="86" rx="35" fill="#131951"/>
 <g stroke="#6bffe6" stroke-width="12" stroke-linecap="round" class="blink"><path d="M-26-10v15M26-10v15"/></g>
 <path d="M-10 16q10 10 20 0" fill="none" stroke="#73ffff" stroke-width="5" stroke-linecap="round"/>
 <g fill="url(#pc)"><ellipse transform="translate(-70 66) rotate(-30)" rx="15" ry="30"/><ellipse transform="translate(75 62) rotate(38)" rx="16" ry="30"/></g></g></g>
 <g transform="translate(74 199) rotate(-13)">
 <rect x="-43" y="-35" width="86" height="70" rx="18" fill="url(#chrome)" stroke="#afa5ff" stroke-width="3"/>
 <path d="M-17-10l-11 10 11 10M17-10L28 0 17 10M5-16L-5 16" fill="none" stroke="#81fff6" stroke-linecap="round" stroke-width="6"/></g>
 ${star(500,42,21,'#ffe496')}${star(52,65,12,'#8afffa')}${star(556,149,15,'#eeaaff')}${star(374,270,11,'#81fff6')}`;
}
function atlas(stage){
 const gate=`<ellipse cx="300" cy="324" rx="220" ry="21" fill="#246451" opacity=".24"/>
 <g fill="#40856b"><path d="M68 292Q37 215 97 222Q58 174 103 151Q93 111 145 113Q204 111 191 194L243 310Z"/>
 <path d="M370 301Q370 190 426 197Q395 109 457 129Q500 106 516 178Q562 203 527 239Q574 300 500 306Z"/></g>
 <g fill="#8fab4c"><circle cx="89" cy="269" r="41"/><circle cx="166" cy="220" r="45"/><circle cx="466" cy="239" r="53"/><circle cx="523" cy="272" r="29"/></g>
 <path d="M50 310H550M57 286H544" stroke="#ebe6c4" stroke-width="10"/>
 ${repeat(18,i=>`<rect x="${59+i*28}" y="277" width="10" height="39" fill="#fffae1"/>`)}
 <path d="M212 208V316M388 208V316" stroke="#a69776" stroke-width="56"/>
 ${[185,361].map(x=>`<g transform="translate(${x} 0)">
 <rect width="40" height="112" y="204" fill="#fff2cc"/><rect x="8" width="24" height="73" y="229" rx="5" fill="#dcc9a8"/>
 <path d="M-8 220H58M-9 312H59" stroke="#c3aa7e" stroke-width="11"/>
 <path d="M-12 213H61M-12 318H61" stroke="#fff2cc" stroke-width="9"/></g>`).join('')}
 <path d="M150 328H450M163 318H437" stroke="#e6c796" stroke-width="10"/>
 <rect x="198" y="104" width="204" height="98" fill="#9b3225"/>
 <path d="M209 120H392V195H209Z" fill="#db5431" stroke="#ffd773" stroke-width="4"/>
 <g transform="translate(300 154)">${repeat(24,i=>`<path transform="rotate(${15*i})" d="M0 0L0-48" stroke="#a23325" stroke-width="4"/>`)}
 <circle r="38" fill="#ffd369"/><circle r="33" fill="#fff0bb" stroke="#9e3921" stroke-width="5"/>
 ${repeat(8,i=>`<path transform="rotate(${45*i})" d="M0-4V-32" stroke="#a83422" stroke-width="4"/>`)}<circle r="8" fill="#ffb739" stroke="#a83422" stroke-width="4"/></g>
 <path d="M172 201H428" stroke="#84291f" stroke-width="16"/>
 <path d="M173 194H427M173 209H427" stroke="#ffbe50" stroke-width="4"/>
 ${[.84,1].map((k,i)=>`<g transform="translate(300 ${i?114:78}) scale(${k})">
 <path d="M-166-26Q-127-3-92-44H92Q127-3 166-26Q142 12 98 8H-98Q-142 12-166-26" fill="#923326"/>
 <path d="M-162-26Q-118-11-94-49H94Q118-11 162-26L114-6H-114Z" fill="#e26a2e"/>
 ${repeat(19,j=>`<path d="M${(j-9)*10} -45l${(j-9)*2} 38" stroke="#f28d3c" stroke-width="4"/>`)}
 <path d="M-163-28Q-150-5-104-5H104Q150-5 163-28M-113-63Q-113-48-90-48H90Q113-48 113-63" stroke="#ffca57" stroke-width="6" fill="none" stroke-linecap="round"/></g>`).join('')}`;
 const terraces=repeat(6,i=>`<g transform="translate(0 ${i*23})">
 <path d="M18 194Q90 140 222 171T440 168Q539 150 579 184L580 210Q511 178 442 194T222 197Q90 166 18 218Z" fill="${['#628d38','#95ad3b','#d6c641','#819b34','#d4b533','#a29331'][i]}" stroke="#567537" stroke-width="3"/>
 <path d="M22 195Q90 140 222 171T440 168Q539 150 579 184" fill="none" stroke="#ffdc58" stroke-width="10"/></g>`)+
 `<g transform="translate(336 130)"><path d="M-40 0H44V46H-40Z" fill="#e89440"/><path d="M-52 4L-10-34H22L58 4Z" fill="#92432b"/><path d="M-30 44V10H-7V44M8 15H29V33H8Z" fill="#5d3927"/></g>`;
 const bay=`<path d="M9 220Q300 203 584 220V331H9Z" fill="#329fa1"/>
 ${[92,181,461,502].map((x,i)=>`<g transform="translate(${x} 244) scale(${i%2?.65:1})">
 <path d="M-67 0Q-36-45-40-123Q-27-171 8-156Q33-148 41-76L68 0Z" fill="#357768"/>
 <path d="M-65 0L-36-115L5-161L-13-10L22-98L15 0Z" fill="#59936b"/>
 <path d="M-70 5H75" stroke="#9ce0c6" stroke-width="5"/></g>`).join('')}
 <g class="hovering"><path d="M218 287H391L351 311H250Z" fill="#8e3d29"/>
 <path d="M301 279V100L366 270ZM292 278V140L228 259Z" fill="#fff1ce"/>
 <path d="M300 93V287" stroke="#72422c" stroke-width="6"/><path d="M300 96L343 102 300 115Z" fill="#d14426"/></g>
 <path d="M189 318H409M104 279H155M412 291H509" stroke="#fffbce" stroke-width="6" stroke-linecap="round"/>`;
 return `<circle cx="391" cy="117" r="93" fill="#ffb447"/>${clouds()}
 <g class="drift"><path d="M152 66q19-1 24 12q4-15 21-17M94 46q12 0 16 9q5-11 19-11M469 85q11 1 14 8q5-10 17-12" stroke="#744431" fill="none" stroke-width="4" stroke-linecap="round"/></g>
 <path d="M16 225Q85 166 162 157T340 133T580 205V304H16Z" fill="#a7c7a0"/>
 <path d="M29 238Q47 184 116 147T233 135L330 188Q405 102 445 119T570 219V293H29Z" fill="#649b85"/>
 ${[gate,terraces,bay][stage]}`;
}
const config=sceneInfo[subject];
const hero=document.querySelector('.hero');
const explore=document.createElement('div');
explore.className='explore';
explore.innerHTML=`<b>${config.label}</b><div role="group" aria-label="${config.label}"></div>`;
hero.firstElementChild.append(explore);
const illustration=document.createElement('figure');
hero.append(illustration);
function setStage(stage){
 const draw={garden,computer,atlas}[subject];
 illustration.innerHTML=`<svg viewBox="0 0 600 360" aria-hidden="true">${draw(stage)}</svg>
 <figcaption aria-live="polite">${config.descriptions[stage]}</figcaption>`;
 [...explore.querySelectorAll('button')].forEach((b,i)=>b.setAttribute('aria-pressed',i===stage));
}
config.steps.forEach((label,i)=>{
 const btn=document.createElement('button');
 btn.textContent=label;
 btn.onclick=()=>setStage(i);
 explore.lastElementChild.append(btn);
});
setStage(config.initial);
// Extend the landscape behind the lesson cards.
const landscape={
 garden:`<path fill="#a4d67c" d="M0 91Q200 182 496 105T1055 88T1440 51V360H0Z"/>
 <path fill="#73be73" d="M0 181Q228 95 612 215T1440 150V360H0Z"/>
 <path fill="#47a477" d="M0 218Q230 157 593 264T1440 209V360H0Z"/>
 ${repeat(24,i=>flower(22+i*62,271+Math.cos(i*7)*41,10+i%4*4,i%3?'#fffde7':'#ffbc71','#ff9b32'))}`,
 computer:`<g stroke="#687df9" stroke-width="3" fill="none" opacity=".5">
 ${repeat(6,i=>`<path d="M0 ${70+i*28}H${120+i*36}l110 110h133M1440 ${74+i*30}H${1310-i*38}l-104 104h-136"/><circle cx="${363+i*36}" cy="${180+i*28}" r="6"/><circle cx="${1070-i*38}" cy="${178+i*30}" r="6"/>`)}
 </g>`,
 atlas:`<path d="M0 105L97 39L293 155L437 100L718 134L851 51L931 111L1091 50L1228 96L1401 9L1440 59V360H0Z" fill="#b9c899"/>
 <path d="M0 215Q193 55 418 143T825 145T1167 164L1440 65V360H0" fill="#779e77"/>
 <path d="M0 218Q227 161 570 260T1440 172V360H0" fill="#347c74"/>
 <path d="M0 294Q352 211 673 300T1440 239V360H0" fill="#225b5d"/>`
};
document.body.insertAdjacentHTML('afterbegin',`<svg class="landscape" viewBox="0 0 1440 360" preserveAspectRatio="none" aria-hidden="true">${landscape[subject]}</svg>`);

document.querySelector('#learn .icon').innerHTML=`<svg viewBox="0 0 100 100">
 <path d="M7 26Q28 21 50 31Q72 21 93 26V81Q68 76 50 86Q32 76 7 81Z" fill="var(--pine)"/>
 <path d="M13 19Q38 15 50 26Q62 15 87 19V72Q64 68 50 78Q36 68 13 72Z" fill="#fff" stroke="var(--pine)" stroke-width="3" stroke-linejoin="round"/>
 <path d="M50 26V78" stroke="var(--pine)" stroke-width="3"/>
 <path d="M62 19V46L69 40L76 46V16Z" fill="#ff9e33"/>
 <path d="M22 35l17 3M22 45l17 3M22 55l17 3M61 57l17-3" stroke="var(--pine)" stroke-width="4" stroke-linecap="round" opacity=".6"/>
</svg>`;
document.querySelector('#test .icon').innerHTML=`<svg viewBox="0 0 100 100">
 <g transform="rotate(-9 50 50)"><rect x="19" y="15" width="56" height="72" rx="6" fill="var(--berry)"/>
 <rect x="25" y="21" width="44" height="59" rx="3" fill="white"/>
 <rect x="34" y="9" width="26" height="16" rx="5" fill="#ffa339"/>
 <path d="M33 37l4 4 6-8m-10 17l4 4 6-8m-10 17l4 4 6-8" stroke="#119177" stroke-width="3" stroke-linecap="round" fill="none"/>
 <path d="M49 38H60M49 51H60M49 64H60" stroke="#a3bdd0" stroke-width="4" stroke-linecap="round"/></g>
 <g transform="translate(82 30) rotate(29)"><rect x="-7" y="-7" width="14" height="49" rx="3" fill="#ffa339"/><path d="M-7 42H7L0 54Z" fill="#754530"/><path d="M-7 2H7" stroke="var(--berry)" stroke-width="6"/></g>
</svg>`;

// These controls are created only when a study answer is open.
function showActivity(ref){
 const box=document.getElementById('activity');
 box.replaceChildren();
 box.hidden=true;
 function activity(title,buttons,draw,first=0){
  box.hidden=false;
  box.innerHTML=`<strong>${title}</strong><div class="controls"></div><div class="example" aria-live="polite"></div>`;
  const controls=box.querySelector('.controls');
  const display=box.querySelector('.example');
  function pick(i){
   [...controls.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
   display.innerHTML=draw(i);
  }
  buttons.forEach((text,i)=>{
   const b=document.createElement('button');
   b.textContent=text;
   b.onclick=()=>pick(i);
   controls.append(b);
  });
  pick(first);
 }
 if(subject==='garden'){
  if(['9','13','16'].includes(ref)){
   const captions=['Chuẩn bị chậu, giá thể, hạt giống và bình tưới.','Mặt giá thể cách miệng chậu từ 2 đến 5 cm.','Gieo hạt đã xử lí rồi lấp giá thể kín hạt.','Tưới nhẹ dạng phun sương để giữ ẩm.'];
   activity('Thử gieo hạt vào chậu',['1. Chuẩn bị','2. Giá thể','3. Gieo hạt','4. Tưới'],i=>`
    <svg viewBox="0 0 300 130" aria-hidden="true">
    <path d="M85 34H215L201 117H99Z" fill="#ffbe87" stroke="#b65738" stroke-width="6"/>
    ${i?'<path d="M93 61H207L198 113H102Z" fill="#804633"/>':''}
    ${i===1?'<path d="M220 34h20m-10 0v27m-10 0h20" stroke="#165b4b" stroke-width="2"/><text x="242" y="53" font-size="14">2–5 cm</text>':''}
    <g transform="translate(${i<2?-85:0} ${i<2?20:0})" fill="#ffcc63">${repeat(3,j=>`<ellipse cx="${120+j*28}" cy="79" rx="8" ry="5"/>`)}</g>
    ${i===3?repeat(15,j=>`<path class="rain" d="M${101+(j%5)*24} ${3+Math.floor(j/5)*15}l-3 7" stroke="#1887c6" stroke-width="4" stroke-linecap="round"/>`):''}
    </svg><p>${captions[i]}</p>`);
  }else if(['1','2','11','12','17a','17b'].includes(ref)){
   activity('Theo dõi cây lớn lên',config.steps,i=>`<svg viewBox="0 0 600 360" aria-hidden="true">${garden(i).replaceAll('id="','id="demo-').replaceAll('url(#','url(#demo-')}</svg><p>${config.descriptions[i]}</p>`);
  }
 }
 if(subject==='computer'){
  if(['5','6','9','10'].includes(ref)){
   const file='<span class="file">Bài.txt</span>';
   activity('Tệp sẽ nằm ở đâu sau khi dán?',['Ban đầu','Cut → Paste','Copy → Paste'],i=>`
    <div class="folders"><div>Thư mục A${i===1?'<small>Trống</small>':file}</div>→<div>Thư mục B${i?file:'<small>Trống</small>'}</div></div>
    <p>${['Tệp ban đầu ở thư mục A.','Tệp được chuyển từ A sang B.','A vẫn có tệp gốc, B có thêm bản sao.'][i]}</p>`);
  }else if(['2','15'].includes(ref)){
   activity('Tìm vị trí hai ngón trỏ',['Tay trái','Tay phải','Cả hai'],i=>`
    <div class="keys">${[...'ASDFGHJKL'].map(c=>`<kbd class="${(c==='F'&&i!==1)||(c==='J'&&i!==0)?'lit':''}">${c}</kbd>`).join('')}</div>
    <p>${['Ngón trỏ trái đặt ở phím F.','Ngón trỏ phải đặt ở phím J.','Hai phím có gờ giúp em đặt tay đúng vị trí.'][i]}</p>`,2);
  }else if(ref==='8'){
   const fonts=['Arial','Times New Roman','Courier New'];
   activity('Thử đổi phông chữ',fonts,i=>`<p style="font: bold 24px '${fonts[i]}'">Em yêu Tin học!</p>`);
  }
 }
 if(subject==='atlas'){
  if(['6','8'].includes(ref)){
   activity('Chạm vào mốc thời gian',['2/9/1945','Tháng 12/1972'],i=>`
    <div class="timeline" data-side="${i}"></div>
    <p>${i?'Chiến thắng “Điện Biên Phủ trên không”.':'Bác Hồ đọc Tuyên ngôn Độc lập.'}</p>`,ref==='6'?0:1);
  }else if(['5','13','18','19','23','TL 3','TL 4'].includes(ref)){
   const start=ref==='19'?2:['5','TL 3'].includes(ref)?0:1;
   activity('Quan sát và so sánh',config.steps,i=>`<svg viewBox="0 0 600 360" aria-hidden="true">${atlas(i)}</svg><p>${config.descriptions[i]}</p>`,start);
  }
 }
}
