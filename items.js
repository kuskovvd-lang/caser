var woodItems = new Array(
  {n:'Саженец Кринжа',rar:'Ширпотреб',img:'images.jpeg',p:2200,c:'#b0c3d9',w:22},
  {n:'Дуб-Дубыч',rar:'Промышленное',img:'images (1).jpeg',p:3800,c:'#5e98d9',w:26},
  {n:'Берёзовый Флекс',rar:'Армейское',img:'images (2).jpeg',p:5500,c:'#4b69ff',w:25},
  {n:'Мудрый Демотиватор',rar:'Запрещённое',img:'demotivatorium_ru__206811.jpg',p:8500,c:'#8847ff',w:20},
  {n:'Древний Энт',rar:'Засекреченное',img:'7ad01080c39fef989aa8fab062401645.jpg',p:18000,c:'#d32ce6',w:6},
  {n:'Мировое Древо',rar:'Тайное',img:'5e6c941b0231c57db39d26b24716b444.jpg',p:45000,c:'#eb4b4b',w:1}
);

function mkCustom(n0,p0,n1,p1,n2,p2,n3,p3,n4,p4,n5,p5) {
  var names = new Array(n0,n1,n2,n3,n4,n5);
  var prices = new Array(p0,p1,p2,p3,p4,p5);
  var r = new Array('Ширпотреб','Промышленное','Армейское','Запрещённое','Засекреченное','Тайное');
  var cl = new Array('#b0c3d9','#5e98d9','#4b69ff','#8847ff','#d32ce6','#eb4b4b');
  var wt = new Array(22,26,25,20,6,1);
  return prices.map(function(pr,i) {
    return {n:names.at(i),rar:r.at(i),img:'',p:pr,c:cl.at(i),w:wt.at(i)};
  });
}

var list = new Array(
  {id:'free',n:'Коробка с мемами',t:'box',img:'4495.png',p:0,c:'#10b981',items:mkCustom('Стикерпак',50,'Базовый мем',90,'Смешнявка',150,'Годнота',250,'Золотой фонд',450,'Хрупкий артефакт',900)},
  {id:'c1',n:'Мохнатый кейс',t:'furry',img:'4494.png',p:500,c:'#d97706',items:mkCustom('Грустный хомяк',220,'Кот в шоке',340,'Лягушка Пепе',450,'Собака-подозревака',750,'Поп-кэт',1500,'Бу! Испугался?',3500)},
  {id:'c2',n:'Кейс Анонимус',t:'anon',img:'4493.png',p:1200,c:'#e5e7eb',items:mkCustom('Школьник в маске',550,'Мы не прощаем',800,'Анонимус-банан',1100,'Хакер с Нокией',1800,'Анонимус-пельмень',3500,'Легенда в маске',8500)},
  {id:'c3',n:'Кейс 2021',t:'y2021',img:'',p:2500,c:'#ef4444',items:mkCustom('Красный Амогус',1150,'Мемный Поп-ит',1700,'Мистер Исключительный',2300,'Пельмени Шлёпы',3600,'Большой Шлёпа',7200,'Гигачад',17500)},
  {id:'c4',n:'Brainrot-кейс',t:'brainrot',img:'',p:3800,c:'#a855f7',items:mkCustom('Скибиди-голова',1750,'Лирили Ларила',2600,'Бомбардиро Крокодило',3500,'Тралалело Тралала',5400,'Тунг Тунг Сахур',11000,'La Grande Combinasion',26000)},
  {id:'c5',n:'Олдскул-кейс',t:'old',img:'',p:5000,c:'#f59e0b',items:mkCustom('Упоротый лис',2000,'Язь здоровенный',3400,'Ничоси!',4600,'Доге классический',7000,'Дрейк одобряет',14500,'Trollface',35000)},
  {id:'wood',n:'Деревянный ящик',t:'wood',img:'',p:7000,c:'#d97706',items:woodItems}
);

function mkPic(src,cls) {
  if (src) {
    var im = document.createElement('img');
    im.className = cls || 'm-img'; im.src = src;
    return im;
  }
  var dv = document.createElement('div');
  dv.className = 'no-img'; dv.innerText = '🖼️';
  return dv;
}

function renderInvGrid() {
  var ig = document.getElementById('inv-grid');
  if (!ig) return;
  ig.innerHTML = '';
  inv.forEach(function(it,idx) {
    var d = document.createElement('div'); d.className = 'drop-card'; d.style.borderColor = it.c;
    var rt = document.createElement('div'); rt.className = 'rar-tag'; rt.style.color = it.c; rt.innerText = it.rar;
    var t = document.createElement('div'); t.innerText = it.n;
    var b = document.createElement('button');
    b.style.cssText = 'padding:5px;font-size:11px;margin-top:5px;background:#374151';
    b.innerText = 'Продать ' + it.p + '💰';
    b.onclick = function() {
      if (lock) return;
      bal += it.p; inv.splice(idx,1);
      if (typeof upMyIdx !== 'undefined') upMyIdx = null;
      upd();
    };
    d.appendChild(mkPic(it.img)); d.appendChild(rt); d.appendChild(t); d.appendChild(b);
    ig.appendChild(d);
  });
}

function init() {
  var g = document.getElementById('grid');
  if (!g) return;
  g.innerHTML = '';
  list.forEach(function(c) {
    var card = document.createElement('div'); card.className = 'card';
    card.style.setProperty('--cc',c.c);
    card.onclick = function() { insp(c.id); };
    card.appendChild(art(c,false));
    var t = document.createElement('h3'); t.innerText = c.n; card.appendChild(t);
    var p = document.createElement('div'); p.id = 'p-' + c.id; p.style.cssText = 'color:#10b981;font-weight:bold';
    p.innerText = c.p === 0 ? 'БЕСПЛАТНО' : c.p + ' 💰'; card.appendChild(p);
    g.appendChild(card);
  });
  timer();
}

