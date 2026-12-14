var bal=parseInt(localStorage.getItem('mg_bal'))||0;
var inv=JSON.parse(localStorage.getItem('mg_inv')||'[]');
var lock=false,cur=null,md='norm',CD=3600000;
var woodItems=[
{n:'Саженец Кринжа',rar:'Ширпотреб',img:'images.jpeg',p:2200,c:'#b0c3d9',w:22},
{n:'Дуб-Дубыч',rar:'Промышленное',img:'images (1).jpeg',p:3800,c:'#5e98d9',w:26},
{n:'Берёзовый Флекс',rar:'Армейское',img:'images (2).jpeg',p:5500,c:'#4b69ff',w:25},
{n:'Мудрый Демотиватор',rar:'Запрещённое',img:'demotivatorium_ru__206811.jpg',p:8500,c:'#8847ff',w:20},
{n:'Древний Энт',rar:'Засекреченное',img:'7ad01080c39fef989aa8fab062401645.jpg',p:18000,c:'#d32ce6',w:6},
{n:'Мировое Древо',rar:'Тайное',img:'5e6c941b0231c57db39d26b24716b444.jpg',p:45000,c:'#eb4b4b',w:1}
];
function mkSet(pfx,prices){
var r=['Ширпотреб','Промышленное','Армейское','Запрещённое','Засекреченное','Тайное'];
var cl=['#b0c3d9','#5e98d9','#4b69ff','#8847ff','#d32ce6','#eb4b4b'];
var wt=[22,26,25,20,6,1];
return prices.map(function(pr,i){return {n:pfx+' ('+r[i]+')',rar:r[i],img:'',p:pr,c:cl[i],w:wt[i]}});
}
var list=[
{id:'free',n:'Коробка с мемами',t:'box',p:0,c:'#10b981',items:mkSet('Коробка',[50,90,150,250,450,900])},
{id:'c1',n:'Базовый',t:'cont',p:500,c:'#3b82f6',bg:'#1e3a8a',cd:'MG-01',items:mkSet('Базовый',[220,340,450,750,1500,3500])},
{id:'c2',n:'Редкий',t:'cont',p:1200,c:'#8b5cf6',bg:'#4c1d95',cd:'MG-02',items:mkSet('Редкий',[550,800,1100,1800,3500,8500])},
{id:'c3',n:'Элитный',t:'cont',p:2500,c:'#ec4899',bg:'#831843',cd:'MG-03',items:mkSet('Элитный',[1150,1700,2300,3600,7200,17500])},
{id:'c4',n:'Мажор',t:'cont',p:3800,c:'#f59e0b',bg:'#78350f',cd:'MG-04',items:mkSet('Мажор',[1750,2600,3500,5400,11000,26000])},
{id:'c5',n:'Секретный',t:'cont',p:5000,c:'#ef4444',bg:'#7f1d1d',cd:'MG-05',items:mkSet('Секретный',[2000,3400,4600,7000,14500,35000])},
{id:'wood',n:'Деревянный ящик',t:'wood',p:7000,c:'#d97706',items:woodItems}
];
function mkPic(src,cls){
if(src){var im=document.createElement('img');im.className=cls||'m-img';im.src=src;return im}
var dv=document.createElement('div');dv.className='no-img';dv.innerText='🖼️';return dv;
}
function save(){localStorage.setItem('mg_bal',bal);localStorage.setItem('mg_inv',JSON.stringify(inv))}
function upd(){
save();document.getElementById('bal').innerText=bal;document.getElementById('inv-c').innerText=inv.length;
var ig=document.getElementById('inv-grid');ig.innerHTML='';
inv.forEach(function(it,idx){
var d=document.createElement('div');d.className='drop-card';d.style.borderColor=it.c;
var rt=document.createElement('div');rt.className='rar-tag';rt.style.color=it.c;rt.innerText=it.rar;
var t=document.createElement('div');t.innerText=it.n;
var b=document.createElement('button');b.style.cssText='padding:5px;font-size:11px;margin-top:5px;background:#374151';b.innerText='Продать '+it.p+'💰';
b.onclick=function(){if(lock)return;bal+=it.p;inv.splice(idx,1);if(typeof upMyIdx!=='undefined')upMyIdx=null;upd()};
d.appendChild(mkPic(it.img));d.appendChild(rt);d.appendChild(t);d.appendChild(b);ig.appendChild(d);
});
if(typeof renderUpgrader==='function')renderUpgrader();
}
function tab(id,b){if(lock)return;document.querySelectorAll('.tab,.nav-btn').forEach(function(x){x.classList.remove('active')});document.getElementById(id).classList.add('active');b.classList.add('active');upd()}
function art(c,big){
var d=document.createElement('div');if(big)d.id='big-box';
if(c.t==='box'){d.className='box-art';['flap','hole h1','hole h2','hole h3'].forEach(function(k){var s=document.createElement('div');s.className=k;d.appendChild(s)})}
else if(c.t==='wood'){d.className='wood-art';['wood-lid','wood-plank'].forEach(function(k){var s=document.createElement('div');s.className=k;d.appendChild(s)})}
else{d.className='cont-art';d.style.borderColor=c.c;['door door-l','door door-r'].forEach(function(k){var s=document.createElement('div');s.className=k;s.style.backgroundColor=c.bg;d.appendChild(s)});var tg=document.createElement('div');tg.className='code-tag';tg.style.color=c.c;tg.innerText=c.cd;d.appendChild(tg)}
return d;
}
function init(){
var g=document.getElementById('grid');g.innerHTML='';
list.forEach(function(c){
var card=document.createElement('div');card.className='card';card.style.borderColor=c.c;card.onclick=function(){insp(c.id)};
card.appendChild(art(c,false));var t=document.createElement('h3');t.innerText=c.n;card.appendChild(t);
var p=document.createElement('div');p.id='p-'+c.id;p.style.cssText='color:#10b981;font-weight:bold';p.innerText=c.p===0?'БЕСПЛАТНО':c.p+' 💰';card.appendChild(p);g.appendChild(card);
});timer();
}
function insp(id){
if(lock)return;cur=id;var c=list.find(function(x){return x.id===id});
document.getElementById('list-view').style.display='none';document.getElementById('insp-view').style.display='block';
document.getElementById('i-name').innerText=c.n;document.getElementById('i-type').innerText=c.t==='box'?'БЕСПЛАТНЫЙ ДРОП':(c.t==='wood'?'ДЕРЕВЯННЫЙ КЕЙС':'КОНТЕЙНЕР');
var a=document.getElementById('i-art');a.innerHTML='';a.appendChild(art(c,true));
document.getElementById('i-stage').style.display='block';document.getElementById('r-win').style.display='none';document.getElementById('res').innerText='';
var dl=document.getElementById('drop-list');dl.innerHTML='';
c.items.forEach(function(it){
var dc=document.createElement('div');dc.className='drop-card';dc.style.borderColor=it.c;
var rt=document.createElement('div');rt.className='rar-tag';rt.style.color=it.c;rt.innerText=it.rar;
var nm=document.createElement('div');nm.innerText=it.n;
var pr=document.createElement('b');pr.style.color='#10b981';pr.innerText=it.p+' 💰 ('+it.w+'%)';
dc.appendChild(mkPic(it.img));dc.appendChild(rt);dc.appendChild(nm);dc.appendChild(pr);dl.appendChild(dc);
});
timer();
}
function back(){if(lock)return;cur=null;document.getElementById('insp-view').style.display='none';document.getElementById('list-view').style.display='block';timer()}
function mode(m){if(lock)return;md=m;document.getElementById('m-norm').classList.toggle('active',m==='norm');document.getElementById('m-fast').classList.toggle('active',m==='fast')}
function timer(){
var last=localStorage.getItem('mg_t'),rem=0;
if(last){var d=Date.now()-parseInt(last);if(d<CD)rem=CD-d}
var ts='';if(rem>0){var m=Math.floor(rem/60000),s=Math.floor((rem%60000)/1000);ts=(m<10?'0'+m:m)+':'+(s<10?'0'+s:s)}
var p=document.getElementById('p-free');if(p)p.innerText=rem>0?'⏳ '+ts:'БЕСПЛАТНО (1 раз/ч)';
if(cur){
var c=list.find(function(x){return x.id===cur}),btn=document.getElementById('open-btn');
if(lock){btn.disabled=true;btn.innerText='ОТКРЫВАЕМ...';return}
if(c.id==='free'){btn.disabled=rem>0;btn.innerText=rem>0?'⏳ ЖДАТЬ '+ts:'ОТКРЫТЬ БЕСПЛАТНО';btn.style.background=rem>0?'#374151':'var(--grn)'}
else{btn.disabled=false;btn.innerText='ОТКРЫТЬ ЗА '+c.p+' 💰';btn.style.background='var(--acc)'}
}
}
setInterval(timer,1000);
function spin(){
if(lock||!cur)return;var c=list.find(function(x){return x.id===cur});
if(c.id==='free'){var last=localStorage.getItem('mg_t');if(last&&Date.now()-parseInt(last)<CD)return;localStorage.setItem('mg_t',Date.now())}
else{if(bal<c.p){alert('Мало монет!');return}bal-=c.p;upd()}
lock=true;timer();
document.getElementById('r-win').style.display='none';document.getElementById('i-stage').style.display='block';
document.getElementById('res').innerText='Вскрываем замок...';
var b=document.getElementById('big-box');
if(b){
  b.style.transition='transform 0.25s ease, box-shadow 0.4s ease';
  b.style.transform='scale(1.15) rotate(-8deg)';b.style.boxShadow='0 0 35px '+c.c;
  setTimeout(function(){b.style.transform='scale(1.2) rotate(8deg)'},200);
  setTimeout(function(){
    b.style.transform='scale(1.1) rotate(0deg)';
    var lid=b.querySelector('.flap,.wood-lid');if(lid){lid.style.transition='transform 0.5s ease';lid.style.transform='translateY(-28px) rotate(-25deg)'}
    var dl=b.querySelector('.door-l'),dr=b.querySelector('.door-r'),tg=b.querySelector('.code-tag');
    if(dl){dl.style.transition='transform 0.5s ease';dl.style.transform='translateX(-35px)'}
    if(dr){dr.style.transition='transform 0.5s ease';dr.style.transform='translateX(35px)'}
    if(tg){tg.style.opacity='0'}
  },400);
}
setTimeout(function(){
document.getElementById('i-stage').style.display='none';
if(b){b.style.transform='';b.style.boxShadow='';var lid=b.querySelector('.flap,.wood-lid');if(lid)lid.style.transform='';var dl=b.querySelector('.door-l'),dr=b.querySelector('.door-r'),tg=b.querySelector('.code-tag');if(dl)dl.style.transform='';if(dr)dr.style.transform='';if(tg)tg.style.opacity='1'}
var w=document.getElementById('r-win'),trk=document.getElementById('r-trk');
w.style.display='block';trk.innerHTML='';trk.style.transition='none';trk.style.transform='translateX(0)';
var tot=c.items.reduce(function(s,x){return s+x.w},0),r=Math.random()*tot,winItem=c.items[0];
for(var k=0;k<c.items.length;k++){if(r<c.items[k].w){winItem=c.items[k];break}r-=c.items[k].w}
for(var i=0;i<35;i++){
var it=document.createElement('div');it.className='r-itm';
var obj=(i===28)?winItem:c.items[Math.floor(Math.random()*c.items.length)];
it.style.borderBottom='4px solid '+obj.c;
var sm=document.createElement('small');sm.innerText=obj.n;
it.appendChild(mkPic(obj.img));it.appendChild(sm);trk.appendChild(it);
}
var dur=md==='fast'?1.2:4;
setTimeout(function(){var off=(28*135)-(w.offsetWidth/2)+67;trk.style.transition='transform '+dur+'s cubic-bezier(.15,.85,.25,1)';trk.style.transform='translateX(-'+off+'px)'},50);
setTimeout(function(){
inv.push(winItem);upd();
var rb=document.getElementById('res');rb.innerText='🎉 ['+winItem.rar+'] '+winItem.n+' ('+winItem.p+' 💰) ';
var sb=document.createElement('button');sb.style.cssText='width:auto;padding:5px 10px;font-size:12px;background:var(--grn);margin-left:8px';sb.innerText='Продать';
sb.onclick=function(){if(lock)return;bal+=winItem.p;inv.pop();upd();rb.innerText='Продано за '+winItem.p+' 💰'};
rb.appendChild(sb);lock=false;timer();
},dur*1000+100);
},md==='fast'?650:1100);
}
init();upd();

