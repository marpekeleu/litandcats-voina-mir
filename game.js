const rounds=[
['Весь роман','Как меняется отношение Пьера к Наполеону от салона Шерер до войны 1812 года?',
[2,'Пьер защищает Наполеона в салоне Шерер'],[44,'Первый большой бал Наташи'],[72,'Пьер впервые приходит на батарею Раевского'],[88,'Встреча Пьера с Каратаевым'],[118,'Наташа и Пьер через семь лет после свадьбы']],
['Кампания 1805 года','Чем подвиг Тушина отличается от того подвига, о котором мечтал князь Андрей?',
[13,'Кутузов проводит смотр под Браунау'],[16,'Ростов на переправе через Энс'],[19,'Батарея Тушина в бою под Шенграбеном'],[20,'Андрей заступается за Тушина'],[27,'Андрей поднимает знамя под Аустерлицем']],
['Путь Андрея','Что возвращает князю Андрею интерес к жизни после Аустерлица?',
[29,'Наполеон видит раненого Андрея'],[38,'Разговор с Пьером на пароме'],[42,'Ночь в Отрадном'],[45,'Андрей делает предложение Наташе'],[73,'Андрей узнаёт Анатоля на перевязочном пункте']],
['1812 год','Почему решение Ростовых отдать подводы раненым можно назвать проявлением патриотизма?',
[58,'Армия Наполеона переходит Неман'],[66,'Пожар в Смоленске'],[71,'Разговор Андрея и Пьера накануне Бородина'],[76,'Военный совет в Филях'],[78,'Ростовы отдают подводы раненым']],
['Путь Пьера','Как встреча с Каратаевым меняет представление Пьера о счастье?',
[32,'Пьер вызывает Долохова на дуэль'],[36,'Знакомство с масоном Баздеевым'],[56,'Пьер видит комету после разговора с Наташей'],[83,'Пьер спасает девочку в Москве'],[110,'После плена Пьер встречает Наташу у княжны Марьи']],
['Финал · 10 событий','В каких эпизодах война меняет судьбы Ростовых?',
[5,'Именины двух Наталий у Ростовых'],[40,'Николай видит двух императоров в Тильзите'],[47,'Охота в Отрадном'],[52,'Наташа встречает Анатоля в опере'],[54,'Соня мешает побегу Наташи'],[69,'Николай помогает Марье уехать из Богучарова'],[82,'Наташа просит прощения у Андрея в Мытищах'],[92,'Наполеон покидает Москву'],[100,'Гибель Пети Ростова'],[102,'Партизаны освобождают Пьера']]
]
const $=s=>document.querySelector(s),board=$('#board'),round=$('#round'),msg=$('#status'),check=$('#check'),answer=$('#answer')
let order=[],selected=-1,done=false,drag,sol
rounds.forEach(([name],i)=>round.add(new Option((i+1)+'/6 · '+name,i)))
function ref(n){let a=[0,12,21,30,35,41,46,49,57,65,75,84,90,95,104,113].filter(x=>x<n).length-1,t=[0,3,8,11,15].filter(x=>x<=a).length;return (t===5?'Эпилог':'Том '+t)+' · ч. '+(a-[0,3,8,11,15][t-1]+1)}
function shuffle(){
sol=rounds[round.selectedIndex].slice(2)
board.classList.toggle("final",sol.length===10)
order=sol.slice()
do{for(let i=order.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}while(order.every((x,i)=>x===sol[i]))
render()
}
function render(test=false,reveal=false){
selected=-1
let score=order.filter((x,i)=>x===sol[i]).length
done=test&&score===sol.length
board.innerHTML=order.map(([n,title],i)=>'<div class="slot"><b>'+ (i+1)+'</b><button data-i="'+i+'" class="card '+(test?(order[i]===sol[i]?'good':'bad'):'')+'"><img draggable="false" alt="" src="'+n+'.webp"><span>'+title+'</span>'+(done?'<em>'+ref(n)+'</em>':test?'<em>'+(order[i]===sol[i]?'✓ Верно':'Попробуйте ещё')+'</em>':'<i></i>')+'</button></div>').join('')
msg.textContent=done?(reveal?'Правильный порядок. ':'Всё верно! ')+rounds[round.selectedIndex][1]:test?'На своих местах — '+score+' из '+sol.length+'. Исправьте порядок и проверьте снова.':''
answer.hidden=!test||done
check.textContent=done?(round.selectedIndex===5?'Вся хронология':'Следующий раунд'):'Проверить порядок'
}
round.onchange=shuffle
check.onclick=()=>{if(!done)return render(true);if(round.selectedIndex===5)return timeline();round.selectedIndex++;shuffle();scrollTo(0,0)}
answer.onclick=()=>{board.classList.toggle("final",sol.length===10)
order=sol.slice();render(true,true)}
function pick(i){if(done)return
if(selected<0){selected=i;board.children[i].lastChild.classList.add('picked')}
else{[order[i],order[selected]]=[order[selected],order[i]];render();board.children[i].lastChild.focus()}}
board.onclick=e=>{let c=e.target.closest('button');if(c&&!e.detail)pick(+c.dataset.i)}
board.onpointerdown=e=>{let c=e.target.closest('button');if(!c||done||drag||e.button!==0)return
c.setPointerCapture(e.pointerId);drag={c,i:+c.dataset.i,x:e.clientX,y:e.clientY,id:e.pointerId}}
board.onpointermove=e=>{if(!drag||drag.id!==e.pointerId)return
let {c,x,y}=drag,dx=e.clientX-x,dy=e.clientY-y
if(!drag.active&&Math.hypot(dx,dy)<6)return
drag.active=true;c.style.cssText='pointer-events:none;z-index:5;transform:translate('+dx+'px,'+dy+'px) rotate(3deg);opacity:.85'
drag.target?.classList.remove('target')
drag.target=document.elementFromPoint(e.clientX,e.clientY)?.closest('.slot')?.lastChild
drag.target?.classList.add('target')}
board.onpointercancel=()=>{drag=null;render()}
board.onpointerup=e=>{if(!drag||drag.id!==e.pointerId)return
let {i,target,active,c}=drag;drag=null;c.style.cssText=''
if(!active)return pick(i)
if(target)order.splice(+target.dataset.i,0,order.splice(i,1)[0]);render()}
shuffle()
function sky(){
let el=$('canvas'),g=el.getContext('2d'),w=el.width=innerWidth,h=el.height=innerHeight,s=31,r=()=>((s=s*16807%2147483647)/2147483647)
for(let i=0;i<w*h/2200;i++){let x=r()*w,y=r()*h,a=r()*1.7;g.fillStyle='rgba(255,255,255,'+(.25+r()*.7)+')';g.beginPath();g.arc(x,y,a,0,7);g.fill();if(i%15===0){g.fillRect(x-4,y-.6,8,1.2);g.fillRect(x-.6,y-5,1.2,10)}}
if(w>760){g.fillStyle='#ffedbe';g.shadowColor='#ffe4a3';g.shadowBlur=30;g.beginPath();g.arc(w*.81,113,26,0,7);g.fill();g.shadowBlur=0}
for(let j=0;j<3;j++){g.fillStyle=['#a69ac1','#cbc4df','#f7f3ff'][j]
for(let x=0;x<w;x++){let y=h-54+j*20+12*Math.sin(x/107+j)+9*Math.cos(x/53);g.fillRect(x,y,1,h-y)
if(r()<.045){let a=9+r()*48;for(let k=0;k<3;k++){g.beginPath();g.moveTo(x,y-a+k*a*.25);g.lineTo(x-a*.19,y-a*.48+k*a*.25);g.lineTo(x+a*.19,y-a*.48+k*a*.25);g.fill()}}}}}
sky();onresize=sky
const events=rounds.flatMap(r=>r.slice(2)).sort((a,b)=>a[0]-b[0])
const periods=[[29,'1805'],[32,'1806'],[40,'1807'],[44,'1809'],[47,'1810'],[56,'Зима 1811–1812'],[69,'Лето 1812'],[73,'Бородино · 1812'],[88,'Сентябрь 1812'],[102,'Октябрь 1812'],[110,'1813'],[118,'1820']]
function timeline(){
$('main').hidden=true
$('#line').hidden=false
let prev=''
$('#list').innerHTML=events.map(([n,title],i)=>{
let year=periods.find(([end])=>n<=end)[1],head=prev===year?'':'<h3>'+year+'</h3>'
prev=year
return head+'<article><b>'+(i+1)+'</b><img alt="" src="'+n+'.webp"><div>'+title+'<small>'+ref(n)+'</small></div></article>'
}).join('')
scrollTo(0,0)
}
function backToGame(reset){
$('#line').hidden=true
$('main').hidden=false
if(reset){round.selectedIndex=0;shuffle()}
scrollTo(0,0)
}
