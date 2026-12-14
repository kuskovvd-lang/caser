var woodItems = new Array(
  {n:'Саженец Кринжа',rar:'Ширпотреб',img:'images.jpeg',p:2200,c:'#b0c3d9',w:22},
  {n:'Дуб-Дубыч',rar:'Промышленное',img:'images (1).jpeg',p:3800,c:'#5e98d9',w:26},
  {n:'Берёзовый Флекс',rar:'Армейское',img:'images (2).jpeg',p:5500,c:'#4b69ff',w:25},
  {n:'Мудрый Демотиватор',rar:'Запрещённое',img:'demotivatorium_ru__206811.jpg',p:8500,c:'#8847ff',w:20},
  {n:'Древний Энт',rar:'Засекреченное',img:'7ad01080c39fef989aa8fab062401645.jpg',p:18000,c:'#d32ce6',w:6},
  {n:'Мировое Древо',rar:'Тайное',img:'5e6c941b0231c57db39d26b24716b444.jpg',p:45000,c:'#eb4b4b',w:1}
);

function mkSet(pfx, p0, p1, p2, p3, p4, p5) {
  var r = new Array('Ширпотреб','Промышленное','Армейское','Запрещённое','Засекреченное','Тайное');
  var cl = new Array('#b0c3d9','#5e98d9','#4b69ff','#8847ff','#d32ce6','#eb4b4b');
  var wt = new Array(22, 26, 25, 20, 6, 1);
  var prices = new Array(p0, p1, p2, p3, p4, p5);
  return prices.map(function(pr, i) {
    return {n: pfx + ' (' + r.at(i) + ')', rar: r.at(i), img: '', p: pr, c: cl.at(i), w: wt.at(i)};
  });
}

var list = new Array(
  {id:'free',n:'Коробка с мемами',t:'box',p:0,c:'#10b981',items:mkSet('Коробка',50,90,150,250,450,900)},
  {id:'c1',n:'Базовый',t:'cont',p:500,c:'#3b82f6',bg:'#1e3a8a',cd:'MG-01',items:mkSet('Базовый',220,340,450,750,1500,3500)},
  {id:'c2',n:'Редкий',t:'cont',p:1200,c:'#8b5cf6',bg:'#4c1d95',cd:'MG-02',items:mkSet('Редкий',550,800,1100,1800,3500,8500)},
  {id:'c3',n:'Элитный',t:'cont',p:2500,c:'#ec4899',bg:'#831843',cd:'MG-03',items:mkSet('Элитный',1150,1700,2300,3600,7200,17500)},
  {id:'c4',n:'Мажор',t:'cont',p:3800,c:'#f59e0b',bg:'#78350f',cd:'MG-04',items:mkSet('Мажор',1750,2600,3500,5400,11000,26000)},
  {id:'c5',n:'Секретный',t:'cont',p:5000,c:'#ef4444',bg:'#7f1d1d',cd:'MG-05',items:mkSet('Секретный',2000,3400,4600,7000,14500,35000)},
  {id:'wood',n:'Деревянный ящик',t:'wood',p:7000,c:'#d97706',items:woodItems}
);

function mkPic(src, cls) {
  if (src) {
    var im = document.createElement('img');
    im.className = cls || 'm-img'; im.src = src;
    return im;
  }
  var dv = document.createElement('div');
  dv.className = 'no-img'; dv.innerText = '🖼️';
  return dv;
}

function art(c, big) {
  var d = document.createElement('div');
  if (big) d.id = 'big-box';
  if (c.t === 'box') {
    d.className = 'box-art';
    new Array('flap','hole h1','hole h2','hole h3').forEach(function(k) {
      var s = document.createElement('div'); s.className = k; d.appendChild(s);
    });
  } else if (c.t === 'wood') {
    d.className = 'wood-art';
    new Array('wood-lid','wood-plank').forEach(function(k) {
      var s = document.createElement('div'); s.className = k; d.appendChild(s);
    });
  } else {
    d.className = 'cont-art'; d.style.borderColor = c.c;
    new Array('door door-l','door door-r').forEach(function(k) {
      var s = document.createElement('div'); s.className = k; s.style.backgroundColor = c.bg; d.appendChild(s);
    });
    var tg = document.createElement('div'); tg.className = 'code-tag'; tg.style.color = c.c; tg.innerText = c.cd; d.appendChild(tg);
  }
  return d;
}

function renderInvGrid() {
  var ig = document.getElementById('inv-grid');
  if (!ig) return;
  ig.innerHTML = '';
  inv.forEach(function(it, idx) {
    var d = document.createElement('div'); d.className = 'drop-card'; d.style.borderColor = it.c;
    var rt = document.createElement('div'); rt.className = 'rar-tag'; rt.style.color = it.c; rt.innerText = it.rar;
    var t = document.createElement('div'); t.innerText = it.n;
    var b = document.createElement('button');
    b.style.cssText = 'padding:5px;font-size:11px;margin-top:5px;background:#374151';
    b.innerText = 'Продать ' + it.p + '💰';
    b.onclick = function() {
      if (lock) return;
      bal += it.p; inv.splice(idx, 1);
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
    var card = document.createElement('div'); card.className = 'card'; card.style.borderColor = c.c;
    card.onclick = function() { insp(c.id); };
    card.appendChild(art(c, false));
    var t = document.createElement('h3'); t.innerText = c.n; card.appendChild(t);
    var p = document.createElement('div'); p.id = 'p-' + c.id; p.style.cssText = 'color:#10b981;font-weight:bold';
    p.innerText = c.p === 0 ? 'БЕСПЛАТНО' : c.p + ' 💰'; card.appendChild(p);
    g.appendChild(card);
  });
  timer();
}

