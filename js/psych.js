/* 心理适应性自评 —— 题目、计分与报告 */

const PsychModule = (function () {
  const LIKERT = ['完全不符合', '较不符合', '说不准', '较符合', '完全符合'];

  // 5 个维度，每维度 6 题，共 30 题。R 标记反向计分。
  const dims = [
    { key: 'stable', label: '情绪稳定性', desc: '情绪是否平稳、不易大起大落。' },
    { key: 'stress', label: '抗压能力', desc: '面对压力与突发情况能否稳住阵脚。' },
    { key: 'social', label: '人际适应', desc: '能否融入集体、与他人协作相处。' },
    { key: 'discipline', label: '纪律服从', desc: '遵守规则、服从管理的倾向。' },
    { key: 'duty', label: '责任感', desc: '对任务与承诺的认真程度。' }
  ];

  const questions = [
    // 情绪稳定性
    { dim: 'stable', text: '我很少因为一点小事就烦躁不安。' },
    { dim: 'stable', text: '情绪上来的时候，我能较快地平静下来。', r: true },
    { dim: 'stable', text: '我不会长时间陷在低落情绪里出不来。' },
    { dim: 'stable', text: '遇到不顺心的事，我容易一整天都受影响。', r: true },
    { dim: 'stable', text: '总体来说，我是个情绪比较稳定的人。' },
    { dim: 'stable', text: '我有时会因为莫名的情绪波动而影响做事。', r: true },
    // 抗压能力
    { dim: 'stress', text: '任务越紧张，我反而越能集中注意力。' },
    { dim: 'stress', text: '面对临时加重的任务，我能调整自己迎上去。' },
    { dim: 'stress', text: '压力大时，我容易慌乱出错。', r: true },
    { dim: 'stress', text: '遇到挫折后，我能很快重新振作起来。' },
    { dim: 'stress', text: '被批评时，我能把它当作改进的机会。' },
    { dim: 'stress', text: '连续高强度训练会让我感到难以支撑。', r: true },
    // 人际适应
    { dim: 'social', text: '和陌生人相处时，我能较快地打开话题。' },
    { dim: 'social', text: '在集体生活中，我愿意和大家一起配合。' },
    { dim: 'social', text: '我更喜欢独来独往，不太想融入集体。', r: true },
    { dim: 'social', text: '与别人意见不合时，我能心平气和地沟通。' },
    { dim: 'social', text: '我觉得自己被集体接受是一件自然的事。' },
    { dim: 'social', text: '我常因为人际上的小事而闷闷不乐。', r: true },
    // 纪律服从
    { dim: 'discipline', text: '我认为遵守规则和作息是应该的。' },
    { dim: 'discipline', text: '即使没人监督，我也会按约定把事情做好。' },
    { dim: 'discipline', text: '我经常觉得规矩太多、限制了我的自由。', r: true },
    { dim: 'discipline', text: '对于上级的安排，我愿意先执行再反馈。' },
    { dim: 'discipline', text: '我会自觉按时完成分内的事。' },
    { dim: 'discipline', text: '我容易对规定和要求产生抵触情绪。', r: true },
    // 责任感
    { dim: 'duty', text: '答应别人的事，我会尽力办到。' },
    { dim: 'duty', text: '事情没做好时，我更愿意从自己身上找原因。' },
    { dim: 'duty', text: '任务枯燥时，我容易半途而废。', r: true },
    { dim: 'duty', text: '我会主动承担集体里自己该负的那份责任。' },
    { dim: 'duty', text: '做决定前，我会考虑可能带来的后果。' },
    { dim: 'duty', text: '出了差错时，我倾向于把责任推给别人或环境。', r: true }
  ];

  function scoreFor(item, i) {
    // 反向题：完全不符合=5，完全符合=1
    return item.r ? (5 - i) : (i + 1);
  }

  function render() {
    const wrap = App.el('<section class="page"></section>');
    wrap.innerHTML =
      '<div class="panel"><h2>🧠 心理适应性自评</h2>' +
      '<p class="sub">' + questions.length + ' 道题 · 约 5 分钟 · 结果仅供参考，不作为诊断依据</p></div>' +
      '<div class="panel" id="psychBody"></div>';
    renderIntro(wrap);
    return wrap;
  }

  function renderIntro(wrap) {
    const body = wrap.querySelector('#psychBody');
    body.innerHTML =
      '<p style="color:var(--text-muted)">请根据你<b>近一个月</b>的真实情况作答，没有对错之分，凭第一反应选择即可。</p>' +
      '<div class="note">⚠️ 本自评仅用于自我了解与练习，<b>不是</b>军队心理检测的正式量表，结果不能作为应征心理检测结论。</div>' +
      '<button class="btn" id="psychStart">开始自评</button>';
    body.querySelector('#psychStart').addEventListener('click', function () { renderTest(wrap); });
  }

  function renderTest(wrap) {
    const body = wrap.querySelector('#psychBody');
    const answers = new Array(questions.length).fill(null);
    let idx = 0;

    function paint() {
      if (idx >= questions.length) return renderResult(wrap, answers);
      const q = questions[idx];
      body.innerHTML =
        '<div class="progress-bar"><span style="width:' + Math.round((idx / questions.length) * 100) + '%"></span></div>' +
        '<p class="question"><span class="q-index">第 ' + (idx + 1) + ' / ' + questions.length + ' 题</span><br>' + App.escapeHtml(q.text) + '</p>' +
        '<div class="likert">' +
          LIKERT.map(function (t, i) {
            return '<button data-i="' + i + '"' + (answers[idx] === i ? ' class="selected"' : '') + '>' + t + '</button>';
          }).join('') +
        '</div>' +
        '<div style="margin-top:20px;display:flex;justify-content:space-between">' +
          '<button class="btn secondary" id="psychPrev"' + (idx === 0 ? ' disabled' : '') + '>上一题</button>' +
          '<button class="btn" id="psychNext">' + (idx === questions.length - 1 ? '查看结果' : '下一题') + '</button>' +
        '</div>';

      body.querySelectorAll('.likert button').forEach(function (b) {
        b.addEventListener('click', function () {
          answers[idx] = parseInt(b.dataset.i, 10);
          paint();
        });
      });
      const prev = body.querySelector('#psychPrev');
      const next = body.querySelector('#psychNext');
      if (prev) prev.addEventListener('click', function () { idx--; paint(); });
      if (next) next.addEventListener('click', function () {
        if (answers[idx] === null) { alert('请先选择一个选项'); return; }
        idx++; paint();
      });
    }
    paint();
  }

  function renderResult(wrap, answers) {
    const body = wrap.querySelector('#psychBody');
    // 计算各维度得分（0-100）
    const dimScores = {};
    dims.forEach(function (d) { dimScores[d.key] = 0; });
    questions.forEach(function (q, i) {
      dimScores[q.dim] += scoreFor(q, i) * answers[i];
    });
    // 每题最高 5 分 -> 每维度 6 题满分 30 -> 换算 0-100
    dims.forEach(function (d) { dimScores[d.key] = Math.round((dimScores[d.key] / (6 * 5)) * 100); });

    const total = Math.round(dims.reduce(function (s, d) { return s + dimScores[d.key]; }, 0) / dims.length);

    let level, color;
    if (total >= 75) { level = '整体适应状态良好'; color = 'green'; }
    else if (total >= 55) { level = '整体适应状态中等'; color = 'gold'; }
    else { level = '部分维度值得关注'; color = 'red'; }

    body.innerHTML =
      '<div class="result-card"><h4>自评结果</h4>' +
      '<p style="font-size:15px">综合得分 <span class="badge ' + color + '" style="font-size:16px">' + total + '</span> —— ' + level + '</p></div>' +
      '<div class="panel"><h4 style="margin-top:0">各维度得分</h4>' +
        dims.map(function (d) {
          return App.barRow(d.label + '<div style="font-size:11px;color:var(--text-muted)">' + d.desc + '</div>', dimScores[d.key], 100);
        }).join('') +
      '</div>' +
      '<div class="panel"><h4 style="margin-top:0">参考建议</h4>' + advice(dimScores) + '</div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
        '<button class="btn" id="psychAgain">重新自评</button>' +
        '<button class="btn secondary" id="psychHome">返回首页</button>' +
      '</div>';

    App.saveRecord('psych', { total: total, scores: dimScores });
    body.querySelector('#psychAgain').addEventListener('click', function () { renderTest(wrap); });
    body.querySelector('#psychHome').addEventListener('click', function () { location.hash = '#home'; });
  }

  function advice(scores) {
    const low = dims.filter(function (d) { return scores[d.key] < 55; }).map(function (d) { return d.label; });
    const high = dims.filter(function (d) { return scores[d.key] >= 75; }).map(function (d) { return d.label; });
    let html = '<ul style="margin:0;padding-left:20px;color:var(--text-muted)">';
    if (high.length) html += '<li>你相对突出的方面：<b style="color:var(--text)">' + high.join('、') + '</b>，继续保持。</li>';
    if (low.length) html += '<li>可以多留意的方面：<b style="color:var(--text)">' + low.join('、') + '</b>，可通过规律作息、体能锻炼、与人多交流等方式逐步改善。</li>';
    else html += '<li>各维度较为均衡，整体适应状态良好。</li>';
    html += '<li>本结果仅供自我参考，如长期感到情绪或压力困扰，建议寻求专业帮助。</li></ul>';
    return html;
  }

  return { render: render };
})();
