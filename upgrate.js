window.upMyIdx = null;
window.upTgItem = null;

function getAllItems() {
  var all = [];
  if (typeof list === 'undefined') return all;
  list.forEach(function(c) {
    c.items.forEach(function(it) { all.push(it); });
  });
  return all.sort(function(a, b) { return a.p - b.p; });
}

function renderUpgrader() {
  var il = document.getElementById('up-inv-list');
  var tl = document.getElementById('up-tg-list');
  if (!il || !tl) return;
  il.innerHTML = '';
  tl.innerHTML = '';

  if (typeof inv === 'undefined' || inv.length === 0) {
    il.innerHTML = '<p style="color:#9ca3af;font-size:13px">Инвентарь пуст (открой кейс)</p>';
  } else {
    inv.forEach(function(it, idx) {
      var r = document.createElement('div');
      r.className = 'up-row';
      r.style.borderLeftColor = it.c;
      if (window.upMyIdx === idx) r.style.background = '#3b3f5c';
      var s1 = document.createElement('span'); s1.innerText = it.n;
      var s2 = document.createElement('b'); s2.style.color = '#10b981'; s2.innerText = it.p + ' 💰';
      r.appendChild(s1); r.appendChild(s2);
      r.onclick = function() {
        if (lock) return;
        window.upMyIdx = idx;
        document.getElementById('up-msg').innerText = '';
        renderUpgrader();
      };
      il.appendChild(r);
    });
  }

  getAllItems().forEach(function(it) {
    var r = document.createElement('div');
    r.className = 'up-row';
    r.style.borderLeftColor = it.c;
    if (window.upTgItem && window.upTgItem.n === it.n && window.upTgItem.p === it.p) r.style.background = '#3b3f5c';
    var s1 = document.createElement('span'); s1.innerText = it.n;
    var s2 = document.createElement('b'); s2.style.color = '#f59e0b'; s2.innerText = it.p + ' 💰';
    r.appendChild(s1); r.appendChild(s2);
    r.onclick = function() {
      if (lock) return;
      window.upTgItem = it;
      document.getElementById('up-msg').innerText = '';
      renderUpgrader();
    };
    tl.appendChild(r);
  });

  var ms = document.getElementById('up-my');
  var ts = document.getElementById('up-tg');
  var wh = document.getElementById('up-wheel');
  var pc = document.getElementById('up-pct');
  var bt = document.getElementById('up-go');
  var pin = document.getElementById('up-pin');

  if (!lock && pin) {
    pin.style.transition = 'none';
    pin.style.transform = 'rotate(0deg)';
  }

  var my = (window.upMyIdx !== null && inv[window.upMyIdx]) ? inv[window.upMyIdx] : null;
  ms.innerHTML = '';
  if (my) {
    ms.style.borderColor = my.c;
    ms.appendChild(mkPic(my.img));
    var b1 = document.createElement('b'); b1.style.fontSize = '12px'; b1.innerText = my.n;
    var p1 = document.createElement('small'); p1.style.color = '#10b981'; p1.innerText = my.p + ' 💰';
    ms.appendChild(b1); ms.appendChild(p1);
  } else {
    ms.style.borderColor = '#4b5563';
    ms.innerHTML = '<span style="color:#9ca3af;font-size:13px">Выбери свой мем</span>';
  }

  ts.innerHTML = '';
  if (window.upTgItem) {
    ts.style.borderColor = window.upTgItem.c;
    ts.appendChild(mkPic(window.upTgItem.img));
    var b2 = document.createElement('b'); b2.style.fontSize = '12px'; b2.innerText = window.upTgItem.n;
    var p2 = document.createElement('small'); p2.style.color = '#f59e0b'; p2.innerText = window.upTgItem.p + ' 💰';
    ts.appendChild(b2); ts.appendChild(p2);
  } else {
    ts.style.borderColor = '#4b5563';
    ts.innerHTML = '<span style="color:#9ca3af;font-size:13px">Выбери цель</span>';
  }

  if (my && window.upTgItem && window.upTgItem.p > my.p) {
    var ch = Math.min(80, Math.max(1, Math.floor((my.p / window.upTgItem.p) * 85)));
    pc.innerText = ch + '%';
    wh.style.background = 'conic-gradient(#10b981 ' + (ch * 3.6) + 'deg, #374151 0deg)';
    bt.disabled = lock;
  } else {
    pc.innerText = '0%';
    wh.style.background = 'conic-gradient(#10b981 0deg, #374151 0deg)';
    bt.disabled = true;
    if (my && window.upTgItem && window.upTgItem.p <= my.p) {
      document.getElementById('up-msg').innerText = 'Цель должна быть дороже твоего мема!';
    }
  }
}

function doUpgrade() {
  if (lock || window.upMyIdx === null || !window.upTgItem) return;
  var my = inv[window.upMyIdx];
  if (!my || window.upTgItem.p <= my.p) return;

  var ch = Math.min(80, Math.max(1, Math.floor((my.p / window.upTgItem.p) * 85)));
  var winDeg = ch * 3.6;
  var rollDeg = Math.random() * 360;
  var isWin = rollDeg <= winDeg;

  lock = true;
  document.getElementById('up-go').disabled = true;
  var msg = document.getElementById('up-msg');
  msg.style.color = '#fff';
  msg.innerText = 'Крутим колесо...';

  var pin = document.getElementById('up-pin');
  pin.style.transition = 'none';
  pin.style.transform = 'rotate(0deg)';

  setTimeout(function() {
    var totalRot = 1440 + rollDeg;
    pin.style.transition = 'transform 3.5s cubic-bezier(.15,.85,.25,1)';
    pin.style.transform = 'rotate(' + totalRot + 'deg)';
  }, 50);

  setTimeout(function() {
    inv.splice(window.upMyIdx, 1);
    window.upMyIdx = null;
    if (isWin) {
      inv.push(Object.assign({}, window.upTgItem));
      msg.style.color = '#10b981';
      msg.innerText = '🎉 УСПЕХ! Получен ' + window.upTgItem.n + '!';
    } else {
      msg.style.color = '#ef4444';
      msg.innerText = '💥 СГОРЕЛ! Мем уничтожен...';
    }
    lock = false;
    upd();
  }, 3650);
}

renderUpgrader();

