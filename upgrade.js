window.upMyIdx = null;
window.upTgItem = null;

function getAllItems() {
  var all = new Array();
  if (typeof list === 'undefined') return all;
  list.forEach(function(c) {
    c.items.forEach(function(it) { all.push(it); });
  });
  return all.sort(function(a, b) { return a.p - b.p; });
}

function calcUpgradeChance(myPrice, tgPrice) {
  if (!myPrice || !tgPrice || tgPrice <= myPrice) return 0;
  var raw = (myPrice / tgPrice) * 100;
  return Math.min(80, raw);
}

function formatPct(val) {
  if (val <= 0) return '0%';
  return parseFloat(val.toFixed(2)) + '%';
}

function selectPresetPct(targetPct) {
  if (lock) return;
  var msg = document.getElementById('up-msg');
  var my = (window.upMyIdx !== null && inv[window.upMyIdx]) ? inv[window.upMyIdx] : null;
  if (!my) {
    msg.style.color = '#f59e0b';
    msg.innerText = 'Сначала выбери свой мем слева!';
    return;
  }
  var all = getAllItems().filter(function(it) { return it.p > my.p; });
  if (all.length === 0) {
    msg.style.color = '#ef4444';
    msg.innerText = 'Нет мемов дороже выбранного!';
    return;
  }
  var idealPrice = my.p / (targetPct / 100);
  var best = all.slice(0, 1).pop();
  var bestDiff = Math.abs(best.p - idealPrice);
  all.forEach(function(item) {
    var diff = Math.abs(item.p - idealPrice);
    if (diff < bestDiff) {
      best = item;
      bestDiff = diff;
    }
  });
  window.upTgItem = best;
  msg.innerText = '';
  renderUpgrader();
}

function renderUpgrader() {
  var il = document.getElementById('up-inv-list');
  var tl = document.getElementById('up-tg-list');
  if (!il || !tl) return;
  il.innerHTML = '';
  tl.innerHTML = '';

  if (typeof inv === 'undefined' || inv.length === 0) {
    il.innerHTML = '<p style="color:#9ca3af;font-size:13px">Инвентарь пуст</p>';
  } else {
    inv.forEach(function(it, idx) {
      var r = document.createElement('div');
      r.className = 'up-row';
      r.style.borderLeftColor = it.c;
      if (window.upMyIdx === idx) r.style.background = '#3b3f5c';
      var s1 = document.createElement('span');
      s1.innerText = it.n;
      var s2 = document.createElement('b');
      s2.style.color = '#10b981';
      s2.innerText = it.p + ' 💰';
      r.appendChild(s1);
      r.appendChild(s2);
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
    if (window.upTgItem && window.upTgItem.n === it.n && window.upTgItem.p === it.p) {
      r.style.background = '#3b3f5c';
    }
    var s1 = document.createElement('span');
    s1.innerText = it.n;
    var s2 = document.createElement('b');
    s2.style.color = '#f59e0b';
    s2.innerText = it.p + ' 💰';
    r.appendChild(s1);
    r.appendChild(s2);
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
    var b1 = document.createElement('b');
    b1.style.fontSize = '12px';
    b1.innerText = my.n;
    var p1 = document.createElement('small');
    p1.style.color = '#10b981';
    p1.innerText = my.p + ' 💰';
    ms.appendChild(b1);
    ms.appendChild(p1);
  } else {
    ms.style.borderColor = '#4b5563';
    ms.innerHTML = '<span style="color:#9ca3af;font-size:13px">Выбери свой мем</span>';
  }

  ts.innerHTML = '';
  if (window.upTgItem) {
    ts.style.borderColor = window.upTgItem.c;
    ts.appendChild(mkPic(window.upTgItem.img));
    var b2 = document.createElement('b');
    b2.style.fontSize = '12px';
    b2.innerText = window.upTgItem.n;
    var p2 = document.createElement('small');
    p2.style.color = '#f59e0b';
    p2.innerText = window.upTgItem.p + ' 💰';
    ts.appendChild(b2);
    ts.appendChild(p2);
  } else {
    ts.style.borderColor = '#4b5563';
    ts.innerHTML = '<span style="color:#9ca3af;font-size:13px">Выбери цель</span>';
  }

  if (my && window.upTgItem && window.upTgItem.p > my.p) {
    var ch = calcUpgradeChance(my.p, window.upTgItem.p);
    pc.innerText = formatPct(ch);
    wh.style.background = 'conic-gradient(#10b981 ' + (ch * 3.6) + 'deg,#374151 0deg)';
    if (bt) {
      bt.disabled = ch < 0.01;
      bt.innerText = ch < 0.01 ? 'ШАНС СЛИШКОМ МАЛ' : 'АПГРЕЙД!';
    }
  } else {
    pc.innerText = '0%';
    wh.style.background = 'conic-gradient(#10b981 0deg,#374151 0deg)';
    if (bt) {
      bt.disabled = false;
      bt.innerText = 'АПГРЕЙД!';
    }
  }
}

function doUpgrade() {
  if (lock) return;
  var msg = document.getElementById('up-msg');
  var my = (window.upMyIdx !== null && inv[window.upMyIdx]) ? inv[window.upMyIdx] : null;
  if (!my) {
    msg.style.color = '#f59e0b';
    msg.innerText = 'Выбери свой мем в списке ниже!';
    return;
  }
  if (!window.upTgItem) {
    msg.style.color = '#f59e0b';
    msg.innerText = 'Выбери цель в списке ниже!';
    return;
  }
  if (window.upTgItem.p <= my.p) {
    msg.style.color = '#ef4444';
    msg.innerText = 'Цель должна быть дороже!';
    return;
  }

  var ch = calcUpgradeChance(my.p, window.upTgItem.p);
  if (ch < 0.01) {
    msg.style.color = '#ef4444';
    msg.innerText = 'Шанс меньше 0.01% — выбери цель подешевле!';
    return;
  }

  var winDeg = ch * 3.6;
  var rollDeg = Math.random() * 360;
  var isWin = rollDeg <= winDeg;

  lock = true;
  document.getElementById('up-go').disabled = true;
  msg.style.color = '#fff';
  msg.innerText = 'Крутим колесо (' + formatPct(ch) + ')...';

  var pin = document.getElementById('up-pin');
  pin.style.transition = 'none';
  pin.style.transform = 'rotate(0deg)';
  setTimeout(function() {
    pin.style.transition = 'transform 3.5s cubic-bezier(.15,.85,.25,1)';
    pin.style.transform = 'rotate(' + (1440 + rollDeg) + 'deg)';
  }, 50);

  setTimeout(function() {
    inv.splice(window.upMyIdx, 1);
    window.upMyIdx = null;
    if (isWin) {
      inv.push(Object.assign({}, window.upTgItem));
      msg.style.color = '#10b981';
      msg.innerText = '🎉 УСПЕХ (' + formatPct(ch) + ')! Получен ' + window.upTgItem.n + '!';
    } else {
      msg.style.color = '#ef4444';
      msg.innerText = '💥 СГОРЕЛ (' + formatPct(ch) + ')! Мем уничтожен...';
    }
    lock = false;
    upd();
  }, 3650);
}

renderUpgrader();

