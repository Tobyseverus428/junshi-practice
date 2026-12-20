/* 职业适应性测评（五维四型）—— 题目、计分与岗位方向建议 */

const CareerModule = (function () {
  const LIKERT = ['很不符合', '不太符合', '一般', '比较符合', '非常符合'];

  // 五个测评维度
  const dims = [
    { key: 'physical', label: '身体与体能', desc: '耐受力、运动能力、户外适应' },
    { key: 'technical', label: '技术与操作', desc: '动手能力、器械操作、钻研技术' },
    { key: 'logic', label: '逻辑与分析', desc: '计算、分析、数据与方案' },
    { key: 'social', label: '沟通与协作', desc: '表达、协调、带领他人' },
    { key: 'service', label: '勤务与保障', desc: '细致、耐心、后勤保障' }
  ];

  // 四型岗位方向（由维度组合推出）
  const types = [
    { key: 'combat', label: '战斗训练型', desc: '偏向体能要求高、执行力强的岗位，如一线战斗、训练骨干方向。', need: ['physical'] },
    { key: 'tech', label: '技术操作型', desc: '偏向装备操作、维修、通信、信息化等技术岗位。', need: ['technical', 'logic'] },
    { key: 'command', label: '指挥协调型', desc: '偏向组织协调、指挥管理、带队伍的岗位方向。', need: ['social', 'logic'] },
    { key: 'support', label: '勤务保障型', desc: '偏向后勤、卫勤、物资管理等细致耐心的保障岗位。', need: ['service', 'technical'] }
  ];

  const questions = [
    { dim: 'physical', text: '长时间进行跑步、负重等体能训练，我能够坚持下来。' },
    { dim: 'physical', text: '我喜欢户外活动，不排斥风吹日晒的环境。' },
    { dim: 'physical', text: '我的运动协调性和体力在同龄人中算不错的。' },
    { dim: 'physical', text: '连续训练后的疲劳，我恢复得比较快。' },
    { dim: 'physical', text: '我愿意参加需要较强体力的任务。' },
    { dim: 'technical', text: '我对手工制作、拆装、修理这类事情感兴趣。' },
    { dim: 'technical', text: '面对机器、设备，我愿意琢磨它是怎么工作的。' },
    { dim: 'technical', text: '学习操作新工具或设备，我上手比较快。' },
    { dim: 'technical', text: '我喜欢把东西弄得整齐、规范、符合标准。' },
    { dim: 'technical', text: '遇到设备小故障，我更愿意自己动手排除。' },
    { dim: 'logic', text: '我喜欢做需要动脑计算、推理的事情。' },
    { dim: 'logic', text: '分析问题时，我习惯先理清条理再下结论。' },
    { dim: 'logic', text: '我对数字、数据比较敏感，不容易算错。' },
    { dim: 'logic', text: '制定计划时，我会考虑各种可能的情况。' },
    { dim: 'logic', text: '我擅长在复杂信息里找出关键点。' },
    { dim: 'social', text: '在团队里，我愿意主动站出来组织大家。' },
    { dim: 'social', text: '我讲话表达清楚，别人容易听懂我的意思。' },
    { dim: 'social', text: '协调不同意见、化解分歧，是我比较擅长的。' },
    { dim: 'social', text: '我愿意为集体做联络、沟通方面的工作。' },
    { dim: 'social', text: '带领小组完成任务，我会比较有成就感。' },
    { dim: 'service', text: '做事情我比较细心，注重细节和条理。' },
    { dim: 'service', text: '整理物资、登记账目这类工作，我有耐心做好。' },
    { dim: 'service', text: '我愿意做在幕后默默保障别人的工作。' },
    { dim: 'service', text: '反复、琐碎的任务我也能保持认真。' },
    { dim: 'service', text: '照顾他人、提供服务，让我感到有意义。' }
  ];

  function render() {
    const wrap = App.el('<section class="page"></section>');
    wrap.innerHTML =
      '<div class="panel"><h2>🎯 职业适应性测评（五维四型）</h2>' +
      '<p class="sub">' + questions.length + ' 道题 · 约 4 分钟 · 从身体体能、技术操作、逻辑分析、沟通协作、勤务保障五个维度看岗位倾向</p></div>' +
      '<div class="panel" id="careerBody"></div>';
    renderIntro(wrap);
    return wrap;
  }

  function renderIntro(wrap) {
    const body = wrap.querySelector('#careerBody');
    body.innerHTML =
      '<p style="color:var(--text-muted)">凭直觉选择最符合你的选项，答案没有对错，选得越真实，结果越有参考价值。</p>' +
      '<div class="note">本测评为原创的<b>自我了解工具</b>，岗位方向仅供兴趣参考，不决定正式定岗。</div>' +
      '<button class="btn" id="careerStart">开始测评</button>';
    body.querySelector('#careerStart').addEventListener('click', function () { renderTest(wrap); });
  }

  function renderTest(wrap) {
    const body = wrap.querySelector('#careerBody');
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
          '<button class="btn secondary" id="careerPrev"' + (idx === 0 ? ' disabled' : '') + '>上一题</button>' +
          '<button class="btn" id="careerNext">' + (idx === questions.length - 1 ? '查看结果' : '下一题') + '</button>' +
        '</div>';

      body.querySelectorAll('.likert button').forEach(function (b) {
        b.addEventListener('click', function () { answers[idx] = parseInt(b.dataset.i, 10); paint(); });
      });
      body.querySelector('#careerPrev').addEventListener('click', function () { idx--; paint(); });
      body.querySelector('#careerNext').addEventListener('click', function () {
        if (answers[idx] === null) { alert('请先选择一个选项'); return; }
        idx++; paint();
      });
    }
    paint();
  }

  function renderResult(wrap, answers) {
    const body = wrap.querySelector('#careerBody');
    const dimScores = {};
    dims.forEach(function (d) { dimScores[d.key] = 0; });
    questions.forEach(function (q, i) { dimScores[q.dim] += answers[i]; });
    dims.forEach(function (d) { dimScores[d.key] = Math.round((dimScores[d.key] / (5 * 4)) * 100); });

    // 各类型得分 = 所需维度平均
    const typeScores = types.map(function (t) {
      const avg = Math.round(t.need.reduce(function (s, k) { return s + dimScores[k]; }, 0) / t.need.length);
      return { t: t, score: avg };
    }).sort(function (a, b) { return b.score - a.score; });

    const top = typeScores[0];
    const second = typeScores[1];

    body.innerHTML =
      '<div class="result-card"><h4>你的岗位倾向</h4>' +
      '<p style="font-size:17px"><span class="badge gold" style="font-size:15px">' + top.t.label + '</span> ' + top.t.desc + '</p>' +
      '<p style="color:var(--text-muted);font-size:13.5px">次倾向：' + second.t.label + '（' + second.score + '）</p></div>' +
      '<div class="panel"><h4 style="margin-top:0">五维得分</h4>' +
        dims.map(function (d) { return App.barRow(d.label, dimScores[d.key], 100); }).join('') +
      '</div>' +
      '<div class="panel"><h4 style="margin-top:0">四型匹配度</h4>' +
        typeScores.map(function (o) { return App.barRow(o.t.label, o.score, 100); }).join('') +
      '</div>' +
      '<div class="note">结果仅供了解自己的兴趣与能力倾向，正式岗位分配由部队根据需要与个人表现综合确定。</div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
        '<button class="btn" id="careerAgain">重新测评</button>' +
        '<button class="btn secondary" id="careerHome">返回首页</button>' +
      '</div>';

    App.saveRecord('career', { top: top.t.label, scores: dimScores });
    body.querySelector('#careerAgain').addEventListener('click', function () { renderTest(wrap); });
    body.querySelector('#careerHome').addEventListener('click', function () { location.hash = '#home'; });
  }

  return { render: render };
})();
