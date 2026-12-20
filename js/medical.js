/* 体检标准查询 —— 参考标准（公开资料整理） */

const MedicalModule = (function () {
  const cats = ['全部', '身高体重', '视力', '内科', '外科', '五官', '传染与疾病', '其他'];

  // 参考标准：基于公开征兵体检信息整理，仅供练习参考，正式标准以官方为准。
  const items = [
    { cat: '身高体重', name: '身高（男）', std: '一般要求 ≥160cm', note: '部分地区或岗位可能有差异' },
    { cat: '身高体重', name: '身高（女）', std: '一般要求 ≥158cm', note: '具体以当年标准为准' },
    { cat: '身高体重', name: '体重（男）', std: 'BMI 一般在 17.5 ~ 30 之间', note: 'BMI = 体重kg ÷ 身高m²' },
    { cat: '身高体重', name: '体重（女）', std: 'BMI 一般在 17 ~ 24 之间', note: 'BMI = 体重kg ÷ 身高m²' },
    { cat: '视力', name: '裸眼视力（普通岗位）', std: '一般要求右眼 ≥4.5、左眼 ≥4.5', note: '部分技术/指挥岗位要求更高' },
    { cat: '视力', name: '矫正视力', std: '部分岗位允许矫正，矫正后需达标', note: '是否允许以当年规定为准' },
    { cat: '视力', name: '色觉', std: '一般要求无色盲；部分岗位要求无色弱', note: '影响岗位分配' },
    { cat: '内科', name: '血压', std: '收缩压 90~140 mmHg，舒张压 60~90 mmHg', note: '安静状态下测量' },
    { cat: '内科', name: '心率', std: '安静时一般 60~100 次/分', note: '经训练者可略低' },
    { cat: '内科', name: '呼吸系统', std: '无活动性肺结核等慢性呼吸道疾病', note: '' },
    { cat: '内科', name: '消化系统', std: '无慢性肝炎、肝硬化等', note: '' },
    { cat: '外科', name: '纹身', std: '面颈部等裸露部位纹身受限，长度有具体规定', note: '具体部位与长度以当年标准为准' },
    { cat: '外科', name: '瘢痕', std: '影响功能的较大瘢痕受限', note: '' },
    { cat: '外科', name: '扁平足', std: '重度扁平足可能受限', note: '轻度一般不影响' },
    { cat: '外科', name: '脊柱', std: '明显侧弯、强直等受限', note: '' },
    { cat: '外科', name: '痔疮', std: '重度痔疮可能受限', note: '' },
    { cat: '外科', name: '关节', std: '关节畸形或功能障碍受限', note: '' },
    { cat: '外科', name: '皮肤', std: '传染性皮肤病、较大面积纹身受限', note: '' },
    { cat: '五官', name: '听力', std: '能听到一定距离的耳语/音叉声', note: '双耳分别检查' },
    { cat: '五官', name: '口腔', std: '重度牙周炎、多颗缺失牙可能受限', note: '' },
    { cat: '五官', name: '耳鼻喉', std: '无慢性化脓性中耳炎等', note: '' },
    { cat: '传染与疾病', name: '传染病', std: 'HIV、活动性肺结核等传染性疾病不合格', note: '' },
    { cat: '传染与疾病', name: '乙肝', std: '乙肝表面抗原阳性等视具体情况判定', note: '以当年规定为准' },
    { cat: '传染与疾病', name: '精神类', std: '精神疾病、癫痫等不合格', note: '' },
    { cat: '其他', name: '视力手术', std: '屈光手术需满足一定时间与恢复要求', note: '需提供相关病历资料' },
    { cat: '其他', name: '妇科（女）', std: '相关妇科疾病按标准判定', note: '' },
    { cat: '其他', name: '年龄', std: '应征年龄一般 18~24 岁，视学历放宽', note: '以当年征集政策为准' },
    { cat: '其他', name: '学历', std: '一般要求高中（中专）以上，大学生优先', note: '' }
  ];

  function render() {
    const wrap = App.el('<section class="page"></section>');
    wrap.innerHTML =
      '<div class="panel"><h2>🩺 体检标准查询</h2>' +
      '<p class="sub">常见体检项目的参考标准，支持关键词搜索与分类筛选。</p></div>' +
      '<div class="panel">' +
        '<div class="search-box"><input class="input" id="medSearch" placeholder="搜索：如 视力、身高、纹身…"></div>' +
        '<div class="likert" id="medCats" style="margin-bottom:16px"></div>' +
        '<div id="medList"></div>' +
      '</div>' +
      '<div class="note">⚠️ 以上均为<b>公开资料整理的参考值</b>，实际标准随地区、年度调整。请务必以当地武装部发布的正式体检标准为准，不要据此自行下结论。</div>';

    const list = wrap.querySelector('#medList');
    const catWrap = wrap.querySelector('#medCats');
    let curCat = '全部';

    cats.forEach(function (c) {
      const b = document.createElement('button');
      b.textContent = c;
      b.className = 'btn secondary';
      b.style.cssText = 'flex:0 0 auto;min-width:0;padding:8px 14px;font-size:13px';
      b.dataset.cat = c;
      if (c === '全部') b.classList.add('selected');
      b.addEventListener('click', function () {
        curCat = c;
        catWrap.querySelectorAll('button').forEach(function (x) { x.classList.toggle('selected', x === b); });
        paint();
      });
      catWrap.appendChild(b);
    });
    if (curCat === '全部') catWrap.querySelector('button').classList.add('selected');

    wrap.querySelector('#medSearch').addEventListener('input', paint);

    function paint() {
      const kw = wrap.querySelector('#medSearch').value.trim().toLowerCase();
      const filtered = items.filter(function (it) {
        const okCat = curCat === '全部' || it.cat === curCat;
        const okKw = !kw || it.name.toLowerCase().indexOf(kw) >= 0 || it.std.toLowerCase().indexOf(kw) >= 0;
        return okCat && okKw;
      });
      if (!filtered.length) {
        list.innerHTML = '<p style="color:var(--text-muted)">没有匹配的项目。</p>';
        return;
      }
      list.innerHTML = '<table class="table"><tr><th>项目</th><th>参考标准</th><th>备注</th></tr>' +
        filtered.map(function (it) {
          return '<tr><td><b>' + App.escapeHtml(it.name) + '</b><br><span class="badge gold" style="font-size:11px">' + it.cat + '</span></td>' +
            '<td>' + App.escapeHtml(it.std) + '</td><td style="color:var(--text-muted)">' + App.escapeHtml(it.note) + '</td></tr>';
        }).join('') + '</table>';
    }
    paint();
    return wrap;
  }

  return { render: render };
})();
