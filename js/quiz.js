/* 军事知识题库 —— 原创问答题 + 随机组卷练习 */

const QuizModule = (function () {
  // 原创军事常识/条令/国防知识题目（通用常识，非专有题库）
  const bank = [
    { q: '中国人民解放军建军纪念日是每年的哪一天？', o: ['7月1日', '8月1日', '10月1日', '1月1日'], a: 1, x: '1927年8月1日南昌起义打响了武装反抗第一枪，8月1日因此成为建军节。' },
    { q: '南昌起义发生在哪一年？', o: ['1926年', '1927年', '1928年', '1929年'], a: 1, x: '南昌起义发生于1927年8月1日。' },
    { q: '中国人民解放军军旗的主体颜色是？', o: ['红色', '蓝色', '绿色', '白色'], a: 0, x: '军旗为红色，左上角缀金黄色五角星及"八一"字样。' },
    { q: '"三大纪律"的第一条是？', o: ['不拿群众一针一线', '一切行动听指挥', '一切缴获要归公', '说话和气'], a: 1, x: '三大纪律：一切行动听指挥、不拿群众一针一线、一切缴获要归公。' },
    { q: '我国陆地国土面积约为多少万平方公里？', o: ['约760万', '约960万', '约1260万', '约560万'], a: 1, x: '我国陆地面积约为960万平方公里。' },
    { q: '我国的主要军种包括陆军、海军、空军和哪一军种？', o: ['火箭军', '民兵', '预备役部队', '人民警察'], a: 0, x: '火箭军是我国主要军种之一，负责战略导弹等任务。' },
    { q: '我国国歌《义勇军进行曲》的词作者是？', o: ['聂耳', '田汉', '冼星海', '光未然'], a: 1, x: '田汉作词、聂耳作曲。' },
    { q: '《义勇军进行曲》的曲作者是？', o: ['田汉', '聂耳', '贺绿汀', '光未然'], a: 1, x: '聂耳作曲。' },
    { q: '中国人民抗日战争胜利纪念日是每年的？', o: ['8月15日', '9月3日', '9月18日', '7月7日'], a: 1, x: '9月3日是抗战胜利纪念日。' },
    { q: '"九一八"事变发生在哪一年？', o: ['1931年', '1937年', '1927年', '1945年'], a: 0, x: '1931年9月18日日本发动"九一八"事变。' },
    { q: '全民国防教育日是每年9月的？', o: ['第一个星期六', '第三个星期六', '最后一个星期日', '10月1日'], a: 1, x: '全民国防教育日为每年9月的第三个星期六。' },
    { q: '中华人民共和国成立于哪一天？', o: ['1949年10月1日', '1945年8月15日', '1949年5月1日', '1950年10月1日'], a: 0, x: '1949年10月1日开国大典在北京举行。' },
    { q: '抗美援朝战争始于哪一年？', o: ['1949年', '1950年', '1951年', '1952年'], a: 1, x: '1950年中国人民志愿军赴朝参战。' },
    { q: '我军现役军官军衔中的最高军衔是？', o: ['大将', '上将', '元帅', '中将'], a: 1, x: '现行军官军衔最高为上将。' },
    { q: '听到队列口令"立正"时，正确的动作是？', o: ['两脚跟靠拢并齐', '随意站立', '两脚分开', '蹲下'], a: 0, x: '立正时两脚跟靠拢并齐，身体挺直。' },
    { q: '军人向上级敬礼一般采用？', o: ['举手礼', '点头示意', '鞠躬', '挥手'], a: 0, x: '军人敬礼采用举手礼等规定礼节。' },
    { q: '我国第一艘航空母舰是？', o: ['辽宁舰', '山东舰', '福建舰', '广东舰'], a: 0, x: '辽宁舰是我国首艘航空母舰，2012年交付入列。' },
    { q: '山东舰是我国第几艘航空母舰？', o: ['第一艘', '第二艘', '第三艘', '第四艘'], a: 1, x: '山东舰是第二艘航母，我国首艘国产航母。' },
    { q: '红军长征开始于哪一年？', o: ['1934年', '1936年', '1937年', '1931年'], a: 0, x: '1934年10月中央红军开始长征。' },
    { q: '井冈山革命根据地主要由谁创建？', o: ['毛泽东、朱德', '孙中山', '袁世凯', '张学良'], a: 0, x: '毛泽东、朱德等创建了井冈山革命根据地。' },
    { q: '我国第一颗原子弹爆炸成功是在哪一年？', o: ['1964年', '1967年', '1970年', '1958年'], a: 0, x: '1964年10月16日我国第一颗原子弹爆炸成功。' },
    { q: '我国第一颗人造卫星"东方红一号"发射于哪一年？', o: ['1970年', '1964年', '1978年', '1980年'], a: 0, x: '1970年4月24日东方红一号发射成功。' },
    { q: '中国人民解放军的根本宗旨是？', o: ['全心全意为人民服务', '保家卫国', '服从命令', '维护和平'], a: 0, x: '全心全意为人民服务是人民军队的根本宗旨。' },
    { q: '"四有"新时代革命军人是指有灵魂、有本事、有血性和？', o: ['有品德', '有文化', '有纪律', '有理想'], a: 0, x: '有灵魂、有本事、有血性、有品德。' },
    { q: '95式自动步枪属于哪类武器？', o: ['步枪', '机枪', '手枪', '冲锋枪'], a: 0, x: '95式自动步枪是我军制式步枪。' },
    { q: '队列口令"向右转"是向哪个方向转90度？', o: ['右', '左', '后', '前'], a: 0, x: '向右转即向右侧转体90度。' },
    { q: '我国领海宽度为多少海里？', o: ['3海里', '12海里', '20海里', '200海里'], a: 1, x: '我国领海宽度为12海里。' },
    { q: '"八一勋章"是我军的？', o: ['最高荣誉勋章', '普通奖章', '纪念章', '徽章'], a: 0, x: '八一勋章是军队最高荣誉之一。' },
    { q: '我国兵役制度实行的是？', o: ['义务兵与志愿兵相结合', '全志愿兵', '全义务兵', '雇佣兵制'], a: 0, x: '我国实行义务兵与志愿兵相结合的兵役制度。' },
    { q: '"役前训练"的主要目的是？', o: ['提前适应部队生活、筛选合格兵员', '旅游观光', '娱乐放松', '文化考试'], a: 0, x: '役前训练帮助应征青年提前适应并辅助择优定兵。' },
    { q: '我国义务兵服现役年限一般为多少年？', o: ['2年', '1年', '3年', '4年'], a: 0, x: '义务兵服现役期限一般为2年。' },
    { q: '我军"三大条令"指内务条令、纪律条令和？', o: ['队列条令', '训练条令', '战斗条令', '管理条令'], a: 0, x: '三大条令：内务条令、纪律条令、队列条令。' },
    { q: '听到口令"稍息"时，正确的动作是？', o: ['左脚顺脚尖方向伸出', '右脚伸出', '蹲下', '坐下'], a: 0, x: '稍息时左脚顺脚尖方向伸出约全脚的三分之二。' },
    { q: '五星红旗上那颗大五角星代表？', o: ['中国共产党', '工人', '农民', '军队'], a: 0, x: '大五角星代表中国共产党，四颗小星代表各阶层人民。' },
    { q: '五星红旗的设计者是？', o: ['曾联松', '聂耳', '田汉', '毛泽东'], a: 0, x: '国旗设计者为曾联松。' },
    { q: '中国人民解放军军歌是？', o: ['《中国人民解放军进行曲》', '《黄河大合唱》', '《义勇军进行曲》', '《国际歌》'], a: 0, x: '军歌为《中国人民解放军进行曲》，由《八路军进行曲》演变而来。' },
    { q: '我国海军成立纪念日是每年的？', o: ['4月23日', '8月1日', '10月1日', '7月1日'], a: 0, x: '1949年4月23日人民海军成立。' },
    { q: '队列训练中"向前——看"的口令用于？', o: ['校正队形视线', '敬礼', '解散', '集合'], a: 0, x: '向前看用于统一视线、校正队形。' },
    { q: '下列哪项属于我军纪律条令所强调的内容？', o: ['令行禁止、听从指挥', '自由散漫', '各行其是', '违抗命令'], a: 0, x: '纪律条令强调令行禁止、听从指挥。' },
    { q: '应征青年参加体格检查时，下列做法正确的是？', o: ['如实告知健康状况', '隐瞒病情', '替他人体检', '伪造报告'], a: 0, x: '体检应如实报告健康状况，诚信应征。' }
  ];

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function render() {
    const wrap = App.el('<section class="page"></section>');
    wrap.innerHTML =
      '<div class="panel"><h2>📚 军事知识题库</h2>' +
      '<p class="sub">共 ' + bank.length + ' 道原创题目 · 随机组卷 · 即时判分与解析</p></div>' +
      '<div class="panel" id="quizBody"></div>';
    renderIntro(wrap);
    return wrap;
  }

  function renderIntro(wrap) {
    const body = wrap.querySelector('#quizBody');
    body.innerHTML =
      '<div class="field"><label>选择题量</label>' +
        '<select class="input" id="quizCount">' +
          '<option value="10">10 题（快速练习）</option>' +
          '<option value="20" selected>20 题（标准练习）</option>' +
          '<option value="0">全部 ' + bank.length + ' 题</option>' +
        '</select></div>' +
      '<button class="btn" id="quizStart">开始练习</button>' +
      '<div class="note" style="margin-top:16px">题目为原创通用军事常识题，供自我练习，不涉及涉密内容。</div>';
    body.querySelector('#quizStart').addEventListener('click', function () {
      const n = parseInt(body.querySelector('#quizCount').value, 10);
      const qs = n === 0 ? shuffle(bank) : shuffle(bank).slice(0, n);
      renderQuiz(wrap, qs);
    });
  }

  function renderQuiz(wrap, qs) {
    const body = wrap.querySelector('#quizBody');
    let idx = 0, score = 0;
    const wrong = [];

    function paint() {
      if (idx >= qs.length) return renderResult(wrap, qs, score, wrong);
      const q = qs[idx];
      body.innerHTML =
        '<div class="progress-bar"><span style="width:' + Math.round((idx / qs.length) * 100) + '%"></span></div>' +
        '<p class="question"><span class="q-index">第 ' + (idx + 1) + ' / ' + qs.length + ' 题</span><br>' + App.escapeHtml(q.q) + '</p>' +
        '<div class="options" id="quizOpts"></div>' +
        '<div id="quizExplain"></div>' +
        '<div style="margin-top:16px;text-align:right"><button class="btn" id="quizNext" style="display:none">' +
          (idx === qs.length - 1 ? '查看成绩' : '下一题') + '</button></div>';

      const opts = body.querySelector('#quizOpts');
      q.o.forEach(function (opt, i) {
        const b = document.createElement('button');
        b.className = 'option';
        b.textContent = String.fromCharCode(65 + i) + '. ' + opt;
        b.addEventListener('click', function () { choose(i); });
        opts.appendChild(b);
      });

      function choose(i) {
        const all = opts.querySelectorAll('.option');
        all.forEach(function (b, j) {
          b.disabled = true;
          if (j === q.a) b.classList.add('correct');
          else if (j === i) b.classList.add('wrong');
        });
        const ok = i === q.a;
        if (ok) score++; else wrong.push(q);
        body.querySelector('#quizExplain').innerHTML =
          '<div class="result-card" style="margin-top:14px"><h4>' + (ok ? '✅ 回答正确' : '❌ 回答错误') + '</h4>' +
          '<p style="color:var(--text-muted)">' + App.escapeHtml(q.x) + '</p></div>';
        body.querySelector('#quizNext').style.display = 'inline-block';
      }

      body.querySelector('#quizNext').addEventListener('click', function () { idx++; paint(); });
    }
    paint();
  }

  function renderResult(wrap, qs, score, wrong) {
    const body = wrap.querySelector('#quizBody');
    const pct = Math.round((score / qs.length) * 100);
    let badge = 'red', word = '继续加油';
    if (pct >= 90) { badge = 'green'; word = '优秀'; }
    else if (pct >= 70) { badge = 'gold'; word = '良好'; }
    else if (pct >= 60) { badge = 'gold'; word = '及格'; }

    body.innerHTML =
      '<div class="result-card"><h4>练习成绩</h4>' +
      '<p style="font-size:16px">答对 <b style="color:var(--text)">' + score + ' / ' + qs.length + '</b> 题，正确率 ' +
      '<span class="badge ' + badge + '" style="font-size:15px">' + pct + '%</span> —— ' + word + '</p></div>' +
      (wrong.length ?
        '<div class="panel"><h4 style="margin-top:0">错题回顾</h4>' +
        wrong.map(function (q) {
          return '<div class="result-card"><p style="margin:0 0 6px"><b>' + App.escapeHtml(q.q) + '</b></p>' +
            '<p style="margin:0;color:var(--accent)">正确答案：' + q.o[q.a] + '</p>' +
            '<p style="margin:4px 0 0;color:var(--text-muted);font-size:13px">' + App.escapeHtml(q.x) + '</p></div>';
        }).join('') + '</div>' : '') +
      '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
        '<button class="btn" id="quizAgain">再练一组</button>' +
        '<button class="btn secondary" id="quizHome">返回首页</button>' +
      '</div>';

    App.saveRecord('quiz', { score: score, total: qs.length, pct: pct });
    body.querySelector('#quizAgain').addEventListener('click', function () { renderIntro(wrap); });
    body.querySelector('#quizHome').addEventListener('click', function () { location.hash = '#home'; });
  }

  return { render: render };
})();
