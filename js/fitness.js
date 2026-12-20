/* 体能成绩评分 —— 参考标准与计分器 */

const FitnessModule = (function () {
  // 参考标准：better='less' 表示数值越小越好（计时类），'more' 表示越大越好（计数/距离类）。
  // levels 从高到低排列，v 为该分数对应的成绩阈值。
  // 注意：以下为练习参考值，正式标准以当地武装部最新规定为准。
  const events = [
    {
      id: 'm1000', name: '1000米跑（男）', unit: '时间', better: 'less', parse: 'time',
      levels: [
        { s: 100, v: 190 }, { s: 95, v: 200 }, { s: 90, v: 210 }, { s: 85, v: 220 },
        { s: 80, v: 230 }, { s: 75, v: 240 }, { s: 70, v: 250 }, { s: 65, v: 260 },
        { s: 60, v: 270 }, { s: 50, v: 290 }, { s: 40, v: 310 }, { s: 30, v: 330 }
      ]
    },
    {
      id: 'f800', name: '800米跑（女）', unit: '时间', better: 'less', parse: 'time',
      levels: [
        { s: 100, v: 205 }, { s: 90, v: 220 }, { s: 80, v: 235 }, { s: 70, v: 250 },
        { s: 60, v: 265 }, { s: 50, v: 280 }, { s: 40, v: 295 }, { s: 30, v: 310 }
      ]
    },
    {
      id: 'm3000', name: '3000米跑（男）', unit: '时间', better: 'less', parse: 'time',
      levels: [
        { s: 100, v: 700 }, { s: 90, v: 750 }, { s: 80, v: 800 }, { s: 70, v: 850 },
        { s: 60, v: 900 }, { s: 50, v: 960 }, { s: 40, v: 1020 }, { s: 30, v: 1080 }
      ]
    },
    {
      id: 'pullup', name: '引体向上（男）', unit: '次', better: 'more', parse: 'int',
      levels: [
        { s: 100, v: 18 }, { s: 90, v: 15 }, { s: 80, v: 12 }, { s: 70, v: 10 },
        { s: 60, v: 8 }, { s: 50, v: 6 }, { s: 40, v: 4 }, { s: 30, v: 2 }
      ]
    },
    {
      id: 'pushup', name: '俯卧撑（2分钟）', unit: '次', better: 'more', parse: 'int',
      levels: [
        { s: 100, v: 60 }, { s: 90, v: 50 }, { s: 80, v: 42 }, { s: 70, v: 34 },
        { s: 60, v: 26 }, { s: 50, v: 20 }, { s: 40, v: 14 }, { s: 30, v: 8 }
      ]
    },
    {
      id: 'situp', name: '仰卧起坐（2分钟）', unit: '次', better: 'more', parse: 'int',
      levels: [
        { s: 100, v: 70 }, { s: 90, v: 60 }, { s: 80, v: 50 }, { s: 70, v: 42 },
        { s: 60, v: 34 }, { s: 50, v: 26 }, { s: 40, v: 18 }, { s: 30, v: 10 }
      ]
    },
    {
      id: 'jump', name: '立定跳远', unit: '厘米', better: 'more', parse: 'float',
      levels: [
        { s: 100, v: 270 }, { s: 90, v: 255 }, { s: 80, v: 240 }, { s: 70, v: 225 },
        { s: 60, v: 210 }, { s: 50, v: 200 }, { s: 40, v: 190 }, { s: 30, v: 180 }
      ]
    },
    {
      id: 'm100', name: '100米跑', unit: '时间', better: 'less', parse: 'time',
      levels: [
        { s: 100, v: 12.8 }, { s: 90, v: 13.3 }, { s: 80, v: 13.8 }, { s: 70, v: 14.3 },
        { s: 60, v: 14.8 }, { s: 50, v: 15.3 }, { s: 40, v: 15.8 }, { s: 30, v: 16.3 }
      ]
    },
    {
      id: 'snake', name: '蛇形跑（30米×2）', unit: '时间', better: 'less', parse: 'time',
      levels: [
        { s: 100, v: 20.0 }, { s: 90, v: 20.8 }, { s: 80, v: 21.6 }, { s: 70, v: 22.4 },
        { s: 60, v: 23.2 }, { s: 50, v: 24.0 }, { s: 40, v: 24.8 }, { s: 30, v: 25.6 }
      ]
    }
  ];

  function parseInput(ev, raw) {
    const s = String(raw).trim();
    if (ev.parse === 'time') {
      // 支持 "分:秒" 或纯秒
      if (s.indexOf(':') >= 0) {
        const p = s.split(':');
        return parseFloat(p[0]) * 60 + parseFloat(p[1]);
      }
      if (s.indexOf('′') >= 0 || s.indexOf("'") >= 0) {
        const p = s.split(/[′']/);
        return parseFloat(p[0]) * 60 + parseFloat(p[1]);
      }
      return parseFloat(s);
    }
    if (ev.parse === 'int') return parseInt(s, 10);
    return parseFloat(s);
  }

  function scoreOf(ev, v) {
    if (isNaN(v)) return null;
    if (ev.better === 'less') {
      if (v <= ev.levels[0].v) return 100;
      for (let i = 0; i < ev.levels.length - 1; i++) {
        if (v <= ev.levels[i].v) return ev.levels[i].s;
      }
      const last = ev.levels[ev.levels.length - 1];
      if (v <= last.v) return last.s;
      return Math.max(0, last.s - 10);
    } else {
      if (v >= ev.levels[0].v) return 100;
      for (let i = 0; i < ev.levels.length - 1; i++) {
        if (v >= ev.levels[i].v) return ev.levels[i].s;
      }
      const last = ev.levels[ev.levels.length - 1];
      if (v >= last.v) return last.s;
      return Math.max(0, last.s - 10);
    }
  }

  function grade(s) {
    if (s == null) return '';
    if (s >= 90) return '优秀';
    if (s >= 70) return '良好';
    if (s >= 60) return '及格';
    return '待加强';
  }
  function gradeBadge(s) {
    if (s == null) return '';
    if (s >= 90) return 'green';
    if (s >= 60) return 'gold';
    return 'red';
  }

  function render() {
    const wrap = App.el('<section class="page"></section>');
    wrap.innerHTML =
      '<div class="panel"><h2>🏃 体能成绩评分</h2>' +
      '<p class="sub">选择项目并输入成绩，自动换算参考得分。计时类可输入「分:秒」或纯秒。</p></div>' +
      '<div class="panel">' +
        '<div class="field"><label>测试项目</label>' +
          '<select class="input" id="fitEvent">' +
            events.map(function (e) { return '<option value="' + e.id + '">' + e.name + '</option>'; }).join('') +
          '</select></div>' +
        '<div class="field"><label>你的成绩（' + '<span id="fitUnit"></span>' + '）</label>' +
          '<input class="input" id="fitValue" placeholder="如 3:30 或 210" inputmode="text"></div>' +
        '<button class="btn" id="fitCalc">计算得分</button>' +
        '<div id="fitResult"></div>' +
      '</div>' +
      '<div class="panel"><h4 style="margin-top:0">参考标准一览</h4>' +
      '<div class="note">下表为<b>练习参考值</b>，各地区、年度标准可能不同，正式考核以当地武装部最新标准为准。</div>' +
      '<div id="fitTable"></div></div>';

    const evSel = wrap.querySelector('#fitEvent');
    const unitSpan = wrap.querySelector('#fitUnit');
    const valInput = wrap.querySelector('#fitValue');

    function updateUnit() {
      const ev = events.find(function (e) { return e.id === evSel.value; });
      unitSpan.textContent = ev.unit + (ev.parse === 'time' ? '（分:秒）' : '');
      valInput.placeholder = ev.parse === 'time' ? '如 3:30 或 210' : '输入成绩数值';
    }
    evSel.addEventListener('change', updateUnit);
    updateUnit();

    wrap.querySelector('#fitCalc').addEventListener('click', function () {
      const ev = events.find(function (e) { return e.id === evSel.value; });
      const v = parseInput(ev, valInput.value);
      if (isNaN(v)) { alert('请输入有效成绩'); return; }
      const s = scoreOf(ev, v);
      const g = grade(s);
      const res = wrap.querySelector('#fitResult');
      res.innerHTML =
        '<div class="result-card" style="margin-top:16px"><h4>评分结果</h4>' +
        '<p style="font-size:15px">' + ev.name + '：成绩 <b style="color:var(--text)">' + v + '</b> → 参考得分 ' +
        '<span class="badge ' + gradeBadge(s) + '" style="font-size:15px">' + (s == null ? '-' : s) + '</span> ' + g + '</p></div>';
      App.saveRecord('fitness', { event: ev.name, value: v, score: s });
    });

    renderTable(wrap.querySelector('#fitTable'));
    return wrap;
  }

  function renderTable(container) {
    container.innerHTML = events.map(function (e) {
      const rows = e.levels.map(function (l) {
        return '<tr><td>' + l.s + '</td><td>' + (e.parse === 'time' ? fmtTime(l.v) : l.v) + '</td></tr>';
      }).join('');
      return '<div style="margin-bottom:18px"><b style="color:var(--brass)">' + e.name + '</b>' +
        '<table class="table" style="margin-top:8px"><tr><th>得分</th><th>成绩</th></tr>' + rows + '</table></div>';
    }).join('');
  }

  function fmtTime(sec) {
    if (sec % 1 !== 0) return sec.toFixed(1) + ' 秒';
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m > 0 ? m + '′' + s + '″' : s + ' 秒';
  }

  return { render: render };
})();
