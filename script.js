var bal = parseInt(localStorage.getItem('mg_bal')) || 0;
var inv = JSON.parse(localStorage.getItem('mg_inv') || '[]');
var lock = false, cur = null, md = 'norm', qty = 1, CD = 3600000;

function save() {
  localStorage.setItem('mg_bal', bal);
  localStorage.setItem('mg_inv', JSON.stringify(inv));
}

function upd() {
  save();
  document.getElementById('bal').innerText = bal;
  document.getElementById('inv-c').innerText = inv.length;
  renderInvGrid();
  if (typeof renderUpgrader === 'function') renderUpgrader();
  timer();
}

function sortInv() {
  if (lock) return;
  inv.sort(function(a, b) { return b.p - a.p; });
  if (typeof upMyIdx !== 'undefined') upMyIdx = null;
  upd();
}

function sellAllInv() {
  if (lock || inv.length === 0) return;
  bal += inv.reduce(function(s, x) { return s + x.p; }, 0);
  inv = new Array();
  if (typeof upMyIdx !== 'undefined') upMyIdx = null;
  upd();
}

function tab(id, b) {
  if (lock) return;
  document.querySelectorAll('.tab,.nav-btn').forEach(function(x) { x.classList.remove('active'); });
  document.getElementById(id).classList.add('active');
  b.classList.add('active');
  upd();
}

function insp(id) {
  if (lock) return;
  cur = id;
  var c = list.find(function(x) { return x.id === id; });
  document.getElementById('list-view').style.display = 'none';
  document.getElementById('insp-view').style.display = 'block';
  document.getElementById('i-name').innerText = c.n;
  document.getElementById('i-type').innerText = c.t === 'box' ? 'БЕСПЛАТНЫЙ ДРОП' : (c.t === 'wood' ? 'ДЕРЕВЯННЫЙ КЕЙС' : 'ТЕМАТИЧЕСКИЙ КЕЙС');
  if (c.id === 'free') {
    setQty(1);
    document.getElementById('qty-bar').style.display = 'none';
  } else {
    document.getElementById('qty-bar').style.display = 'flex';
  }
  var a = document.getElementById('i-art');
  a.innerHTML = '';
  a.appendChild(art(c, true));
  document.getElementById('i-stage').style.display = 'block';
  var rz = document.getElementById('r-zone');
  rz.style.display = 'none';
  rz.innerHTML = '';
  document.getElementById('res').innerHTML = '';
  document.getElementById('open-btn').style.display = 'block';
  var dl = document.getElementById('drop-list');
  dl.innerHTML = '';
  c.items.forEach(function(it) {
    var dc = document.createElement('div');
    dc.className = 'drop-card';
    dc.style.borderColor = it.c;
    var rt = document.createElement('div');
    rt.className = 'rar-tag';
    rt.style.color = it.c;
    rt.innerText = it.rar;
    var nm = document.createElement('div');
    nm.innerText = it.n;
    var pr = document.createElement('b');
    pr.style.color = '#10b981';
    pr.innerText = it.p + ' 💰 (' + it.w + '%)';
    dc.appendChild(mkPic(it.img));
    dc.appendChild(rt);
    dc.appendChild(nm);
    dc.appendChild(pr);
    dl.appendChild(dc);
  });
  timer();
}

function back() {
  if (lock) return;
  cur = null;
  document.getElementById('insp-view').style.display = 'none';
  document.getElementById('list-view').style.display = 'block';
  timer();
}

function mode(m) {
  if (lock) return;
  md = m;
  document.getElementById('m-norm').classList.toggle('active', m === 'norm');
  document.getElementById('m-fast').classList.toggle('active', m === 'fast');
}

function setQty(q) {
  if (lock) return;
  qty = q;
  new Array(1, 5, 10).forEach(function(n) {
    var b = document.getElementById('q-' + n);
    if (b) b.classList.toggle('active', n === q);
  });
  timer();
}

function timer() {
  var last = localStorage.getItem('mg_t'), rem = 0;
  if (last) {
    var d = Date.now() - parseInt(last);
    if (d < CD) rem = CD - d;
  }
  var ts = '';
  if (rem > 0) {
    var m = Math.floor(rem / 60000), s = Math.floor((rem % 60000) / 1000);
    ts = (m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s);
  }
  var p = document.getElementById('p-free');
  if (p) p.innerText = rem > 0 ? '⏳ ' + ts : 'БЕСПЛАТНО (1 раз/ч)';
  if (!cur) return;
  var c = list.find(function(x) { return x.id === cur; });
  var btn = document.getElementById('open-btn');
  var ab = document.getElementById('again-btn');
  if (lock) {
    btn.disabled = true;
    btn.innerText = 'ОТКРЫВАЕМ...';
    if (ab) ab.disabled = true;
    return;
  }
  if (c.id === 'free') {
    btn.disabled = rem > 0;
    btn.innerText = rem > 0 ? '⏳ ЖДАТЬ ' + ts : 'ОТКРЫТЬ БЕСПЛАТНО';
    btn.style.background = rem > 0 ? '#374151' : 'var(--grn)';
    if (ab) {
      ab.disabled = rem > 0;
      ab.innerText = rem > 0 ? '⏳ ' + ts : '🔄 Ещё раз';
    }
  } else {
    var cost = c.p * qty, ok = bal >= cost;
    btn.disabled = !ok;
    btn.innerText = 'ОТКРЫТЬ ' + qty + 'x ЗА ' + cost + ' 💰';
    btn.style.background = ok ? 'var(--acc)' : '#374151';
    if (ab) {
      ab.disabled = !ok;
      ab.innerText = '🔄 Открыть ещё ' + qty + 'x (' + cost + ' 💰)';
    }
  }
}
setInterval(timer, 1000);

function pickDrop(c) {
  var tot = c.items.reduce(function(s, x) { return s + x.w; }, 0);
  var r = Math.random() * tot;
  for (var k = 0; k < c.items.length; k++) {
    var item = c.items.at(k);
    if (r < item.w) return item;
    r -= item.w;
  }
  return c.items.at(0);
}

function spin() {
  if (lock || !cur) return;
  var c = list.find(function(x) { return x.id === cur; });
  var count = c.id === 'free' ? 1 : qty;
  if (c.id === 'free') {
    var last = localStorage.getItem('mg_t');
    if (last && Date.now() - parseInt(last) < CD) return;
    localStorage.setItem('mg_t', Date.now());
  } else {
    if (bal < c.p * count) return;
    bal -= c.p * count;
    upd();
  }
  lock = true;
  timer();
  var rz = document.getElementById('r-zone');
  rz.style.display = 'none';
  rz.innerHTML = '';
  document.getElementById('i-stage').style.display = 'block';
  document.getElementById('open-btn').style.display = 'none';
  document.getElementById('res').innerHTML = '<b>Вскрываем замок...</b>';

  var b = document.getElementById('big-box');
  var st = document.getElementById('big-stage');
  var fl = st ? st.querySelector('.open-flash') : null;
  if (fl) fl.classList.remove('boom');

  var shakeStep = md === 'fast' ? 90 : 150;
  var openMoment = md === 'fast' ? 280 : 460;
  var totalIntro = md === 'fast' ? 850 : 1450;

  if (b) {
    b.classList.remove('is-open');
    b.style.transition = 'transform 0.14s ease, filter 0.3s ease';
    b.style.transform = 'scale(1.08) rotate(-6deg)';
    b.style.filter = 'drop-shadow(0 0 18px ' + c.c + ')';
    setTimeout(function() { b.style.transform = 'scale(1.15) rotate(6deg)'; }, shakeStep);
    setTimeout(function() { b.style.transform = 'scale(1.2) rotate(-4deg)'; }, shakeStep * 2);
    setTimeout(function() {
      b.style.transform = 'scale(1.24) rotate(0deg)';
      b.style.filter = 'drop-shadow(0 0 28px #fff)';
      b.classList.add('is-open');
      if (fl) fl.classList.add('boom');
      document.getElementById('res').innerHTML = '<b>✨ Открыто!</b>';
    }, openMoment);
  }

  setTimeout(function() {
    document.getElementById('i-stage').style.display = 'none';
    if (b) {
      b.classList.remove('is-open');
      b.style.transform = '';
      b.style.filter = '';
    }
    if (fl) fl.classList.remove('boom');

    var isMulti = count > 1;
    rz.className = isMulti ? 'multi' : '';
    rz.style.display = isMulti ? 'grid' : 'block';
    rz.innerHTML = '';
    var winners = new Array(), tracks = new Array(), itemW = isMulti ? 96 : 135, winSlot = 28, dur = md === 'fast' ? 1.2 : 3.8, hasTop = false;
    for (var m = 0; m < count; m++) {
      var winItem = pickDrop(c);
      var isTop = winItem.w <= 1;
      if (isTop) hasTop = true;
      winners.push(winItem);
      var w = document.createElement('div');
      w.className = 'r-win' + (isMulti ? ' mini' : '');
      var ptr = document.createElement('div');
      ptr.className = 'r-ptr';
      var trk = document.createElement('div');
      trk.className = 'r-trk';
      for (var i = 0; i < 36; i++) {
        var it = document.createElement('div');
        it.className = 'r-itm';
        var rndIdx = Math.floor(Math.random() * c.items.length);
        var obj = (i === winSlot) ? winItem : c.items.at(rndIdx);
        it.style.borderBottom = '4px solid ' + obj.c;
        var sm = document.createElement('small');
        sm.innerText = obj.n;
        it.appendChild(mkPic(obj.img));
        it.appendChild(sm);
        trk.appendChild(it);
      }
      w.appendChild(ptr);
      w.appendChild(trk);
      rz.appendChild(w);
      tracks.push({win: w, trk: trk, isTop: isTop});
    }
    setTimeout(function() {
      tracks.forEach(function(t) {
        var exact = (winSlot * itemW) - (t.win.offsetWidth / 2) + (itemW / 2);
        if (t.isTop) {
          t.trk.style.transition = 'transform ' + dur + 's cubic-bezier(.15,.85,.25,1)';
          t.trk.style.transform = 'translateX(-' + (exact + Math.round(itemW * 0.72)) + 'px)';
          setTimeout(function() {
            t.trk.style.transition = 'transform 0.65s cubic-bezier(.22,1,.36,1)';
            t.trk.style.transform = 'translateX(-' + exact + 'px)';
            t.win.classList.add('is-top');
            var bg = document.createElement('div');
            bg.className = 'top-drop-badge';
            bg.innerText = '★ TOP DROP ★';
            t.win.appendChild(bg);
          }, dur * 1000 + 60);
        } else {
          t.trk.style.transition = 'transform ' + dur + 's cubic-bezier(.15,.85,.25,1)';
          t.trk.style.transform = 'translateX(-' + exact + 'px)';
        }
      });
    }, 50);
    setTimeout(function() {
      winners.forEach(function(item) { inv.push(Object.assign({}, item)); });
      upd();
      var rb = document.getElementById('res');
      rb.innerHTML = '';
      var grid = document.createElement('div');
      grid.className = isMulti ? 'res-grid' : 'drop-grid';
      if (!isMulti) grid.style.maxWidth = '210px';
      grid.style.margin = '0 auto';
      var sum = 0;
      winners.forEach(function(item) {
        sum += item.p;
        var card = document.createElement('div');card.className = 'drop-card' + (item.w <= 1 ? ' top-card' : '');
card.style.borderColor = item.c;
if (item.w <= 1) {
var td = document.createElement('div');
td.style.cssText = 'color:#f59e0b;font-weight:900;font-size:11px;margin-bottom:2px';
td.innerText = '★ TOP DROP ★';
card.appendChild(td);
}
var rt = document.createElement('div');
rt.className = 'rar-tag';
rt.style.color = item.c;
rt.innerText = item.rar;
var nm = document.createElement('div');
nm.innerText = item.n;
var pr = document.createElement('div');
pr.className = 'item-price';
pr.innerText = item.p + ' 💰';
card.appendChild(mkPic(item.img));
card.appendChild(rt);
card.appendChild(nm);
card.appendChild(pr);
grid.appendChild(card);
});
rb.appendChild(grid);
var acts = document.createElement('div');
acts.className = 'res-actions';
var sold = false;
var sb = document.createElement('button');
sb.style.background = 'var(--grn)';
sb.innerText = count > 1 ? '💰 Продать всё (' + sum + ' 💰)' : '💰 Продать (' + sum + ' 💰)';
sb.onclick = function() {
if (lock || sold) return;
sold = true;
bal += sum;
inv.splice(inv.length - winners.length, winners.length);
if (typeof upMyIdx !== 'undefined') upMyIdx = null;
upd();
sb.disabled = true;
sb.innerText = '✅ Продано за ' + sum + ' 💰';
};
var ab = document.createElement('button');
ab.id = 'again-btn';
ab.style.background = 'var(--acc)';
ab.onclick = function() { if (!lock) spin(); };
acts.appendChild(sb);
acts.appendChild(ab);
rb.appendChild(acts);
lock = false;
timer();
}, (dur * 1000) + (hasTop ? 850 : 150));
}, totalIntro);
}
init();
upd();
        
