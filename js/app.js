/* 军旅测评练习站 —— 应用入口 / 路由 / 公共工具 */

const App = (function () {
  const STORE_KEY = 'junlv_practice_records';

  // ---------- 本地存储 ----------
  function loadStore() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }
  function saveStore(store) {
    localStorage.setItem(STORE_KEY, JSON.stringify(store));
  }
  function saveRecord(module, entry) {
    const store = loadStore();
    if (!store[module]) store[module] = [];
    store[module].unshift({ time: new Date().toLocaleString('zh-CN'), ...entry });
    store[module] = store[module].slice(0, 50); // 每个模块最多留 50 条
    saveStore(store);
  }
  function getRecords(module) {
    const store = loadStore();
    return store[module] || [];
  }

  // ---------- 工具 ----------
  function el(html) {
    const t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function barRow(label, value, max, suffix) {
    // label 为本站内部常量（非用户输入），允许包含 HTML
    const pct = max > 0 ? Math.max(0, Math.min(100, Math.round((value / max) * 100))) : 0;
    return '<div class="bar-row"><span class="bar-label">' + label +
      '</span><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
      '<span class="bar-val">' + value + (suffix || '') + '</span></div>';
  }

  // ---------- 首页 ----------
  const modules = [
    { id: 'psych', icon: '🧠', title: '心理适应性自评', desc: '自评式心理问卷，从情绪、抗压、人际、纪律等维度了解自己的适应状态。', tag: '自评量表' },
    { id: 'career', icon: '🎯', title: '职业适应性测评', desc: '五维四型取向测评，看看自己更偏向哪类岗位方向。', tag: '五维四型' },
    { id: 'fitness', icon: '🏃', title: '体能成绩评分', desc: '输入跑步、引体向上、仰卧起坐等成绩，自动换算参考得分。', tag: '计分器' },
    { id: 'medical', icon: '🩺', title: '体检标准查询', desc: '身高、体重、视力、血压等常见体检项目的参考标准，支持搜索。', tag: '参考查询' },
    { id: 'quiz', icon: '📚', title: '军事知识题库', desc: '军事常识、条令纪律等原创问答题，随机组卷、自动判分。', tag: '练习题库' },
    { id: 'knowledge', icon: '📖', title: '应征知识库', desc: '应征流程、报名条件、优待政策与常见问题解答。', tag: '知识库' }
  ];

  function renderHome() {
    const wrap = el('<section class="page"></section>');
    wrap.innerHTML =
      '<div class="hero">' +
        '<h1>应征青年 <span class="gold">免费自测</span> 练习站</h1>' +
        '<p>心理测评 · 体能评分 · 体检查询 · 职业适应性 · 军事题库 · 知识库</p>' +
        '<p style="font-size:13px">全站免费，无任何收费项目。所有成绩仅保存在你自己的浏览器里。</p>' +
      '</div>' +
      '<div class="grid">' +
        modules.map(function (m) {
          return '<a class="card" href="#' + m.id + '" data-nav="' + m.id + '">' +
            '<div class="card-icon">' + m.icon + '</div>' +
            '<h3>' + m.title + '</h3>' +
            '<p>' + m.desc + '</p>' +
            '<span class="tag">' + m.tag + '</span></a>';
        }).join('') +
      '</div>' +
      '<div class="note" style="margin-top:26px">💡 本站所有测评与标准均为<b>练习参考</b>，正式应征条件与评分请以当地武装部最新公告为准。</div>';
    return wrap;
  }

  // ---------- 路由 ----------
  const routes = {
    home: renderHome,
    psych: function () { return PsychModule.render(); },
    career: function () { return CareerModule.render(); },
    fitness: function () { return FitnessModule.render(); },
    medical: function () { return MedicalModule.render(); },
    quiz: function () { return QuizModule.render(); },
    knowledge: function () { return KnowledgeModule.render(); }
  };

  function currentRoute() {
    const h = location.hash.replace(/^#/, '') || 'home';
    return routes[h] ? h : 'home';
  }

  function render() {
    const app = document.getElementById('app');
    const route = currentRoute();
    app.innerHTML = '';
    app.appendChild(routes[route]());
    window.scrollTo(0, 0);
    updateNav(route);
    const fn = window['_' + route + 'Init'];
    if (typeof fn === 'function') fn();
  }

  function updateNav(route) {
    document.querySelectorAll('.main-nav a').forEach(function (a) {
      a.classList.toggle('active', a.dataset.nav === route);
    });
    document.getElementById('mainNav').classList.remove('open');
  }

  function init() {
    // 事件委托：卡片 / 导航点击
    document.addEventListener('click', function (e) {
      const nav = e.target.closest('[data-nav]');
      if (nav) {
        const id = nav.dataset.nav;
        if (location.hash !== '#' + id) location.hash = id;
        else render();
      }
    });
    document.getElementById('navToggle').addEventListener('click', function () {
      document.getElementById('mainNav').classList.toggle('open');
    });
    window.addEventListener('hashchange', render);
    render();
  }

  return { init: init, saveRecord: saveRecord, getRecords: getRecords, el: el, escapeHtml: escapeHtml, barRow: barRow };
})();

document.addEventListener('DOMContentLoaded', App.init);
