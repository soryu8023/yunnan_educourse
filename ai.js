'use strict';

const KB_PUBLIC_SUBJECTS = ['公安学', '法学', '侦查学', '刑事技术', '治安学', '犯罪学', '网络安全', '心理学', '管理学', '教育学', '马克思主义理论', '体育学', '外国语言文学', '新闻传播学'];
const KB_PUBLIC_KINDS = ['教学讲义', '案例评析', '规范解读', '实务指南', '研究综述', '操作规程', '实训手册', '专题研究', '课程标准', '试题解析', '教学课件', '前沿进展', '法律释义', '实验指导'];
const KB_PUBLIC_TOPICS = {
  '刑事侦查学': ['现场保护', '现场访问', '实地勘验', '痕迹物证提取', '物证包装与标识', '证据保管链', '勘验笔录制作', '程序规范与证据能力', '典型案例分析', '数字证据提取与固定', '刑事照相', '现场绘图', '手印检验', '足迹检验', '工具痕迹检验', '微量物证检验', '法医学常识', '电子数据取证', '讯问策略', '询问技巧', '侦查措施', '立案与管辖', '证据审查判断', '刑事证据规则', '非法证据排除', '侦查协作', '犯罪现场重建', '侦查情报', '刑事技术', '侦查终结'],
  'default': ['课程教学设计', '课程思政融入', '实践教学组织', '教学评价改革', '典型案例分析', '规范解读', '学科前沿', '实验实训', '教学资源建设', '试题设计', '学术研究方法', '职业伦理']
};
const KB_PUBLIC_AUTHORS = ['林建成', '周明远', '陈思齐', '沈知行', '顾清和', '苏景行', '何知远', '陆承安', '方若水', '韩明哲', '程予安', '叶知秋', '秦思远', '许嘉木', '唐致远', '宋清言', '姜若谷', '罗景明', '魏知微', '贺云帆'];
const KB_PUBLIC_SOURCES = ['公安学研究', '法学论坛', '刑事技术', '中国刑警学院学报', '证据科学', '警务研究', '法商研究', '侦查学刊', '教育发展研究', '课程·教材·教法', '网络安全技术与应用', '中国人民公安大学学报'];
let _kbPublicItemsCache = {};
function kbPublicItems(courseName) {
  const key = courseName || '';
  if (_kbPublicItemsCache[key]) return _kbPublicItemsCache[key];
  const topics = KB_PUBLIC_TOPICS[key] || KB_PUBLIC_TOPICS['刑事侦查学'].concat(KB_PUBLIC_TOPICS['default']);
  const items = [];
  const target = 500;
  const suffixes = ['', '（修订版）', '（案例版）', '（专题版）'];
  let round = 0;
  while (items.length < target) {
    for (let i = 0; i < topics.length && items.length < target; i++) {
      for (let j = 0; j < KB_PUBLIC_KINDS.length && items.length < target; j++) {
        const n = items.length;
        const primary = ['公安学', '法学', '侦查学']; const others = KB_PUBLIC_SUBJECTS.filter(x => !primary.includes(x)); const type = n % 5 < 3 ? primary[n % 3] : others[n % others.length];
        items.push({
          id: 'P' + String(n + 1).padStart(3, '0'),
          title: `${topics[i]}：${KB_PUBLIC_KINDS[j]}${suffixes[round % suffixes.length]}`,
          type,
          author: KB_PUBLIC_AUTHORS[(i * 7 + j * 3 + round * 5) % KB_PUBLIC_AUTHORS.length],
          source: KB_PUBLIC_SOURCES[(i + j * 2 + round) % KB_PUBLIC_SOURCES.length],
          year: 2021 + ((i + j + round) % 6)
        });
      }
    }
    round++;
  }
  _kbPublicItemsCache[key] = items;
  return items;
}
const KB_PUBLIC_SUBJECT_TABS = ['all', '公安学', '法学', '侦查学', '刑事技术', '治安学'];
function knowledgeBase() {
  const s = Demo.state;
  const unitCards = `<div class="kb-grid"><article class="kb-card"><div class="kb-card-head"><span class="kb-icon">${icon('book')}</span>${badge('单位 AI 知识库', 'primary')}</div><h3>${currentCourse().name}专属知识库</h3><p>同步课程章节、讲义、题库与教学案例，支持知识切片和课程问答。</p><div class="kb-card-foot"><span>42 份文件 · 186,420 字符</span><button class="btn btn-sm" data-action="kb-slices">管理切片</button></div></article><article class="kb-card"><div class="kb-card-head"><span class="kb-icon">${icon('help')}</span>${badge('课程问答库')}</div><h3>常见问题与重点难点</h3><p>智能检索与语义理解，支持未知问题关键词聚类和批量导出。</p><div class="kb-card-foot"><span>126 组问答 · 8 个待补充</span><button class="btn btn-sm" data-action="unknown-questions">未知问题</button></div></article><article class="kb-card"><div class="kb-card-head"><span class="kb-icon">${icon('plus')}</span>${badge('新建')}</div><h3>新增课程知识库</h3><p>上传文档生成知识切片，或对接不超过 30 本文献的文献库。</p><div class="kb-card-foot"><span>文档 / 文献 / 课程</span><button class="btn btn-sm" data-action="new-kb">创建</button></div></article></div>`;
  const publicItems = kbPublicItems(currentCourse().name);
  const subj = s.kbSubject || 'all';
  const kw = (s.kbSearch || '').trim();
  const filtered = publicItems.filter(k => (subj === 'all' || k.type === subj) && (!kw || (k.title + ' ' + k.type + ' ' + k.author + ' ' + k.source).includes(kw)));
  const perPage = 24;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const page = Math.min(Math.max(1, Number(s.kbPage) || 1), totalPages);
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);
  const publicBody = `<div class="knowledge-stats mb"><div class="knowledge-stat"><small>公共库资源总数</small><strong>${publicItems.length}</strong></div><div class="knowledge-stat"><small>当前筛选结果</small><strong>${filtered.length}</strong></div><div class="knowledge-stat"><small>已订阅资源</small><strong>${s.kbSubscriptions.length}</strong></div></div><div class="flex-between mb" style="flex-wrap:wrap"><div class="segmented">${KB_PUBLIC_SUBJECT_TABS.map(id => `<button class="${subj === id ? 'active' : ''}" data-action="kb-subject" data-value="${id}">${id === 'all' ? '全部' : id}</button>`).join('')}</div><span class="text-small text-muted">按学科分类筛选 · 支持关键词检索</span></div>${pageItems.length ? `<div class="kb-grid">${pageItems.map(k => `<article class="kb-card"><div class="kb-card-head"><span class="kb-icon">${icon('book')}</span>${badge(k.type)}</div><h3>${esc(k.title)}</h3><p>${esc(k.author)} · ${esc(k.source)} · ${k.year} 年</p><div class="kb-card-foot"><span>编号 ${k.id.replace('P', '')}</span><button class="btn btn-sm ${s.kbSubscriptions.includes(k.id) ? 'btn-soft' : ''}" data-action="subscribe-kb" data-id="${k.id}">${s.kbSubscriptions.includes(k.id) ? '已订阅' : '订阅'}</button></div></article>`).join('')}</div>` : empty('暂无数据', '换个关键词或学科分类重试。', 'search')}<div class="flex-between mt"><span class="text-small text-muted">共 ${filtered.length} 条 · 第 ${page} / ${totalPages} 页</span><div class="flex"><button class="btn btn-sm" data-action="kb-page" data-value="-1" ${page <= 1 ? 'disabled' : ''}>上一页</button><button class="btn btn-sm" data-action="kb-page" data-value="1" ${page >= totalPages ? 'disabled' : ''}>下一页</button></div></div>`;
  return `<div class="toolbar"><div class="segmented">${[['unit', '单位 AI 知识库'], ['public', '公共 AI 知识库']].map(([id, label]) => `<button class="${s.kbType === id ? 'active' : ''}" data-action="kb-type" data-value="${id}">${label}</button>`).join('')}</div><span class="spacer"></span><input id="kb-search" placeholder="检索名称、作者或学科专业" aria-label="检索知识库" style="max-width:230px" value="${esc(kw)}"><button class="btn btn-sm" data-action="search-kb">${icon('search')}检索</button><button class="btn btn-primary" data-action="sync-kb">${icon('refresh')}同步课程并增量更新</button></div><div class="knowledge-stats mb"><div class="knowledge-stat"><small>总文件数</small><strong>${s.kbSync ? 46 : 42}</strong></div><div class="knowledge-stat"><small>总字符数</small><strong>${s.kbSync ? '20.8万' : '18.6万'}</strong></div><div class="knowledge-stat"><small>公共知识库资源</small><strong>${publicItems.length}</strong></div></div>${s.kbType === 'unit' ? unitCards + `<div class="mt">${card('知识切片二次编辑', `<div class="grid-2"><div class="slice-list">${s.kbSlices.map((slice, i) => `<button class="slice-item ${s.kbSlice === i ? 'active' : ''}" data-action="select-slice" data-id="${i}"><div class="flex-between"><strong>${esc(slice.title)}</strong>${badge(slice.edited ? '已编辑' : `切片 ${String(i + 1).padStart(3, '0')}`, slice.edited ? 'success' : '')}</div><p>${esc(slice.text)}</p></button>`).join('')}</div><div><div class="form-field"><label>切片标题</label><input id="slice-title" value="${esc(s.kbSlices[s.kbSlice].title)}"></div><div class="form-field mt"><label>切片内容（可人工编辑）</label><textarea id="slice-text" rows="5">${esc(s.kbSlices[s.kbSlice].text)}</textarea></div><div class="form-field mt"><label>召回参数</label><select><option>语义优先 · 返回 5 个相关切片</option><option>关键词优先 · 返回 3 个切片</option></select></div><button class="btn btn-primary mt" data-action="save-slice">保存切片</button></div></div>`, { icon: 'edit', desc: '课程资料解析 · 内容修订 · 召回设置' })}</div>` : publicBody}`;
}

function assistant() {
  const s = Demo.state;
  return `<div class="grid-2"><div>${card('课程专属 AI 助教', `<div class="chat-container"><div class="chat-messages">${renderChatWithThinking(s.assistantMessages, s.assistantThinking)}</div><div class="chat-suggestions"><button data-action="assistant-suggestion" data-text="现场勘查的基本程序是什么？">现场勘查的基本程序</button><button data-action="assistant-suggestion" data-text="推荐证据链相关学习资源">推荐证据链学习资源</button><button data-action="assistant-suggestion" data-text="我还不懂物证保管">我不懂物证保管</button><button data-action="assistant-suggestion" data-text="证据链审查有哪些要求？">证据链审查要求</button><button data-action="assistant-suggestion" data-text="怎么安排学习路径？">学习路径建议</button></div><div class="chat-input"><input id="assistant-input" data-chat-input="send-assistant" placeholder="输入课程问题，AI 助教将结合知识库回答…"><button class="btn btn-primary" data-action="send-assistant">${icon('send')}</button></div>`, { icon: 'spark', action: badge('课程知识库已连接', 'primary'), desc: '问答溯源 · 资源推荐 · 个性化学习' })}<div class="info-box mt">${icon('info')}本地模拟问答：按问题关键词匹配课程知识库，回复内容与参考依据为虚构示例，未连接真实大模型。</div></div><div>${card('课程智能体配置', `<div class="role-card"><span class="avatar">${icon('spark')}</span><div><p>侦查学 AI 助教</p><small>3D 数字人形象 · 形声动交互示意</small></div></div><div class="form-field mt"><label>通用模型适配</label><select><option>校内指定模型（示例配置）</option><option>DeepSeek（对接示意）</option><option>Kimi（对接示意）</option><option>豆包 / 文心一言（对接示意）</option></select></div><div class="form-field mt"><label>回答知识范围</label><select><option>课程知识库 + 已订阅公共库</option><option>仅课程专属知识库</option></select></div><div class="form-field mt"><label>工作流</label><select><option>意图识别 → 知识检索 → 回答 → 溯源推荐</option><option>课程引导 → 学情分析 → 路径推荐</option></select></div><div class="info-box mt">${icon('shield')}学生数据不用于第三方模型训练；此处仅展示隐私配置要求。</div><button class="btn btn-soft mt" data-action="test-agent">${icon('play')}测试智能体</button>`, { icon: 'settings', desc: '课程训练 · 工作流 · 多端适配' })}<div class="mt">${card('推荐学习资源', `<div class="resource-item">${icon('video')}<span>证据链完整性微课<small class="table-sub">根据当前学习进度推荐</small></span><button class="btn btn-sm" data-action="resource-study">学习</button></div><div class="resource-item">${icon('book')}<span>图书 / 期刊拓展<small class="table-sub">虚构条目 · 在线阅读示意</small></span><button class="btn btn-sm" data-action="open-reader">查看</button></div>`, { icon: 'book' })}</div></div>`;
}
function lessonTools() {
  return `<div class="grid-3">${[['AI 教案', '自定义 / 模板库 / 上传模板，生成后人工编辑并导出。', 'file'], ['AI 课件', '章节关键知识点 → PPT 大纲 → 在线编辑与下载。', 'screen'], ['AI 智能写作', '改写、扩写、续写、简写、翻译与文本纠错。', 'edit'], ['AI 出题', '按知识点、章节或文本生成试题，一键加入题库。', 'task'], ['AI 批阅', '主观题多维评分、逐句点评与教师复核。', 'check'], ['智能翻译', '双语阅读、同步滑动、查词定位与划词翻译。', 'book']].map(([name, desc, symbol]) => `<article class="card"><div class="card-body" style="padding-top:20px"><div class="kb-icon">${icon(symbol)}</div><h3 class="mt">${name} <span class="ai-label">AI</span></h3><p class="text-small text-muted mt" style="min-height:58px">${desc}</p><button class="btn btn-soft mt" data-action="open-ai-tool" data-tool="${name}">打开工具${icon('right')}</button></div></article>`).join('')}</div><div class="info-box mt">${icon('shield')}AI 生成内容支持人工审核、修改和导出，始终保留 AI 生成标识与操作记录。</div>`;
}
function hallView() {
  const s = Demo.state; const zones = { intro: ['课程简介', '以知识为起点 · 以能力为导向', '课程知识图谱', '本章精选资源'], team: ['师资团队', '专家引领 · 协同共建', '课程负责人', '教学团队'], result: ['成果展示', '智慧课程 · 持续生长', '建设成果', '学生作品'] }; const z = zones[s.hallZone];
  return `<div class="hall-layout"><div><div class="hall-view zone-${s.hallZone} ${s.hallTour ? 'tour' : ''}"><div class="hall-ceiling"></div><div class="hall-back-wall"><h3>${z[0]}</h3><small>${z[1]}</small></div><div class="exhibit-panel left"><h4>${z[2]}</h4><p>知识 · 问题 · 能力 · 思政</p><p>图文 / 视频 / 3D 模型</p></div><div class="exhibit-panel right"><h4>${z[3]}</h4><p>智慧课程建设示范</p><p>区域触发讲解示意</p></div><div class="hall-guide"><div class="guide-avatar"></div><span>AI 导览员 · ${s.hallVoice}</span></div><div class="hall-navigation">${[['intro', '课程简介'], ['team', '师资团队'], ['result', '成果展示']].map(([id, name]) => `<button class="${s.hallZone === id ? 'active' : ''}" data-action="hall-zone" data-value="${id}">${name}</button>`).join('')}<button data-action="hall-tour">${s.hallTour ? '■ 停止导览' : '▶ 自动导览'}</button></div></div><div class="flex-between mt"><span class="text-small text-muted">三维场景交互示意 · 非真实 WebGL 渲染</span><div class="flex"><button class="btn btn-sm" data-action="edit-hall">${icon('edit')}可视化布展</button><button class="btn btn-primary btn-sm" data-action="deploy-hall">${icon('link')}${s.hallDeployed ? '已部署课程门户' : '部署至课程门户'}</button></div></div></div><aside>${card('AI 一键生成展厅', `<div class="hall-steps">${[['素材', s.hallMaterial], ['空间', s.hallMaterial], ['导览', s.hallMaterial], ['部署', s.hallDeployed]].map(([name, done], i) => `<div class="hall-step ${done ? 'done' : ''}"><i>${done ? '✓' : i + 1}</i>${name}</div>`).join('')}</div><button class="btn btn-primary" style="width:100%" data-action="generate-hall">${icon('spark')}AI 生成课程素材</button>${s.hallMaterial ? `<div class="success-box mt">${icon('check')}课程简介、封面图片与片花文案已生成，可人工修改。</div>` : ''}<div class="form-field mt"><label>三维空间模板</label><select id="hall-template"><option>现代展厅 · 公安蓝</option><option>学术展厅 · 知识绿</option><option>成果展厅 · 典藏金</option></select></div><div class="form-field mt"><label>数字人讲解音色与风格</label><select id="hall-voice"><option>沉稳讲解</option><option>亲切伴学</option><option>普通话标准</option><option>英语讲解</option></select></div><div class="form-field mt"><label>区域触发机制</label><select><option>进入展区自动播放 · 离开停止</option><option>停留 3 秒触发讲解</option></select></div><div class="info-box mt">${icon('layers')}40+ 展板样式 · 公共素材库 · 图文/音视频/3D 拖拽布展</div><div class="form-field mt"><label>当前展板样式</label><select><option>图文展板 01 / 40+</option><option>视频播放面板 08 / 40+</option><option>3D 模型展台 16 / 40+</option></select></div>`, { icon: 'cube', desc: '课程素材 · 空间模板 · 数字人导览' })}</aside></div>`;
}
/* ---------- 作业查重 · 随机模拟结果 ---------- */
const CHECK_LIBRARY_NAMES = { all: '全部全文比对库', book: '图书全文比对库', nonbook: '非图书全文比对库', law: '法律法规比对库', custom: '课程自建库' };
const CHECK_LIBRARY_TYPES = {
  all: ['图书', '期刊', '报纸', '网络文档', '法律法规', '课程自建库'],
  book: ['图书'],
  nonbook: ['期刊', '报纸', '网络文档'],
  law: ['法律法规'],
  custom: ['课程自建库']
};
const CHECK_LITERATURE_POOL = [
  { type: '图书', title: '侦查学教学示例' },
  { type: '图书', title: '刑事证据法学教程（示例）' },
  { type: '图书', title: '犯罪现场勘查实务（示例）' },
  { type: '图书', title: '物证技术学基础（示例）' },
  { type: '期刊', title: '证据规范研究示例' },
  { type: '期刊', title: '现场勘查程序研究（示例）' },
  { type: '期刊', title: '电子数据取证综述（示例）' },
  { type: '期刊', title: '公安院校实践教学探索（示例）' },
  { type: '报纸', title: '警务实践专题报道示例' },
  { type: '报纸', title: '法治教育专栏示例' },
  { type: '网络文档', title: '公开课程讲义示例' },
  { type: '网络文档', title: '教学案例汇编示例' },
  { type: '法律法规', title: '程序规范条文示例' },
  { type: '法律法规', title: '证据收集与固定规范示例' },
  { type: '法律法规', title: '现场勘查工作规范示例' },
  { type: '课程自建库', title: '往届学生作业示例' },
  { type: '课程自建库', title: '课程自建案例库示例' },
  { type: '课程自建库', title: '课堂练习参考答案示例' }
];
function checkRandInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function checkRound1(n) { return Math.round(n * 10) / 10; }
function checkSample(arr, count) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; }
  return copy.slice(0, count);
}
function checkSplitClauses(text) { return (text.match(/[^，。！？；、,.!?;\n]+[，。！？；、,.!?;\n]?/g) || [text]).filter(x => x.trim()); }
function buildCheckResult(text, libraries, previous) {
  const typeSet = new Set(libraries.flatMap(id => CHECK_LIBRARY_TYPES[id] || []));
  const pool = CHECK_LITERATURE_POOL.filter(item => typeSet.has(item.type));
  const usable = pool.length ? pool : CHECK_LITERATURE_POOL;

  // 1. 命中相似文献：按相似比高低决定命中篇数，随机选取且尽量覆盖不同文献类型
  let result = null;
  for (let attempt = 0; attempt < 6; attempt++) {
    const total = checkRound1(2.6 + Math.pow(Math.random(), 1.25) * 30);
    const maxSources = total < 4 ? 1 : total < 8 ? 2 : total < 14 ? 3 : 4;
    const sourceCount = checkRandInt(1, maxSources);
    const shuffled = checkSample(usable, usable.length);
    const picked = []; const usedTypes = new Set();
    for (const item of shuffled) { if (picked.length >= sourceCount) break; if (!usedTypes.has(item.type)) { picked.push(item); usedTypes.add(item.type); } }
    for (const item of shuffled) { if (picked.length >= sourceCount) break; if (!picked.includes(item)) picked.push(item); }
    const weights = picked.map(() => 0.5 + Math.random());
    const weightSum = weights.reduce((a, b) => a + b, 0);
    let assigned = 0;
    const sources = picked.map((item, i) => {
      let ratio;
      if (i === picked.length - 1) ratio = Math.max(0.3, checkRound1(total - assigned));
      else { ratio = Math.max(0.3, checkRound1(total * weights[i] / weightSum)); assigned = checkRound1(assigned + ratio); }
      return { type: item.type, title: item.title, ratio };
    });
    const signature = total + '|' + sources.map(x => x.title + x.ratio).join(',');
    result = { total, sources, signature };
    const sameTotal = previous && previous.total === total;
    const sameTitles = previous && previous.sources.map(x => x.title).join(',') === sources.map(x => x.title).join(',');
    if (!previous || (!(sameTotal && sameTitles))) break;
  }

  // 2. 随机挑选文本片段并划分相似等级
  const clauses = checkSplitClauses(text);
  const candidates = clauses.map((c, i) => ({ c, i, len: c.replace(/[，。！？；、,.!?;\s]/g, '').length })).filter(x => x.len >= 4);
  const wantRange = result.total < 8 ? [1, 2] : result.total < 16 ? [2, 3] : result.total < 24 ? [3, 4] : [4, 6];
  const want = Math.min(candidates.length, checkRandInt(wantRange[0], wantRange[1]));
  const chosen = checkSample(candidates, want).sort((a, b) => a.i - b.i);
  const highCount = result.total >= 20 ? checkRandInt(1, Math.min(2, want)) : result.total >= 12 ? checkRandInt(0, Math.min(1, want)) : 0;
  const midCount = Math.min(want - highCount, result.total >= 8 ? checkRandInt(1, Math.min(3, want - highCount)) : checkRandInt(0, Math.min(1, want - highCount)));
  const levelClass = { high: 'similar-high', mid: 'similar-mid', low: 'similar-low' };
  const levelName = { high: '最密集相似段', mid: '密集相似段', low: '非密集相似段' };
  const counts = { high: 0, mid: 0, low: 0 };
  const marked = new Map();
  chosen.forEach((item, idx) => {
    const level = idx < highCount ? 'high' : idx < highCount + midCount ? 'mid' : 'low';
    const source = result.sources[checkRandInt(0, result.sources.length - 1)];
    marked.set(item.i, { level, levelName: levelName[level], class: levelClass[level], source, text: item.c.replace(/[，。！？；、,.!?;\s]+$/g, '') });
    counts[level]++;
  });
  const markedHtml = clauses.map((c, i) => marked.has(i) ? `<span class="${marked.get(i).class}">${esc(c)}</span>` : esc(c)).join('');
  const segments = chosen.map(item => marked.get(item.i));

  // 3. 相似程度判定与配色
  const verdict = result.total < 8 ? { label: '低相似度', badge: 'success', color: '#7fa08a' }
    : result.total < 18 ? { label: '轻度相似', badge: 'primary', color: '#c59a53' }
    : result.total < 28 ? { label: '中度相似', badge: 'warn', color: '#c07a45' }
    : { label: '较高相似', badge: 'danger', color: '#b65c51' };
  const now = new Date();
  const pad = n => String(n).padStart(2, '0');
  return {
    signature: result.signature,
    total: result.total,
    sources: result.sources,
    segments,
    counts,
    markedHtml,
    verdict,
    libraryNames: libraries.map(id => CHECK_LIBRARY_NAMES[id] || id),
    textLength: text.length,
    time: `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
  };
}
function plagiarismCheck() {
  const s = Demo.state;
  const r = s.checkResult;
  const report = r ? `${card('相似度检测报告', `<div class="check-chart"><div class="score-ring" style="--score:${r.total}%;background:conic-gradient(${r.verdict.color} var(--score),#f1ece1 0)"><div><strong>${r.total.toFixed(1)}%</strong><small>总文字复制比（模拟）</small></div></div><div class="similarity-legend"><span><i></i>最密集相似段<b>${r.counts.high} 处</b></span><span><i></i>密集相似段<b>${r.counts.mid} 处</b></span><span><i></i>非密集相似段<b>${r.counts.low} 处</b></span></div></div><div class="flex-between mb"><span class="text-small text-muted">比对库：${esc(r.libraryNames.join('、'))}</span><span class="text-small text-muted">检测时间：${r.time}</span></div><div class="table-wrap"><table><thead><tr><th>文献类型</th><th>典型相似文献（虚构）</th><th>相似比</th></tr></thead><tbody>${r.sources.map(x => `<tr><td>${esc(x.type)}</td><td>${esc(x.title)}</td><td>${x.ratio.toFixed(1)}%</td></tr>`).join('')}</tbody></table></div><div class="flex mt"><button class="btn btn-sm" data-action="compare-literature">两两文献比对</button><button class="btn btn-sm" data-action="download-check">${icon('download')}下载 PDF / HTML 报告</button></div>`, { icon: 'file', action: badge(r.verdict.label, r.verdict.badge) })}<div class="mt">${card('全文对照与相似片段', `<div class="check-report-text">${r.markedHtml}</div>${r.segments.map((seg, i) => `<div class="report-highlight">相似片段 ${String(i + 1).padStart(2, '0')} · ${seg.levelName} · 与《${esc(seg.source.title)}》相似（${esc(seg.source.type)}，${seg.source.ratio.toFixed(1)}%）· ${seg.level === 'high' ? '建议结合具体案例说明个人理解，并规范标注引用来源。' : '建议规范标注引用来源并改写表述。'}</div>`).join('') || '<p class="text-small text-muted">文本较短，未匹配到可高亮的相似片段。</p>'}<p class="text-small text-muted">报告分类、片段高亮与检测结论均为前端随机模拟，非真实查重结果；同一文本多次检测结果会有所变化。</p>`, { icon: 'copy' })}</div>` : card('等待检测', empty('生成相似度检测报告', '选择比对库并输入文本后，可查看全文对照、相似片段和报告导出流程。', 'file'), { icon: 'file' });
  return `<div class="grid-2"><div>${card('新建作业查重', `<div class="form-field"><span class="field-label">选择比对基础库</span><div class="check-grid">${[['all', '全部全文比对库'], ['book', '图书全文比对库'], ['nonbook', '非图书全文比对库'], ['law', '法律法规比对库'], ['custom', '课程自建库']].map(([id, name]) => `<label class="check-row"><input type="checkbox" name="check-library" value="${id}" ${s.checkLibraries.includes(id) ? 'checked' : ''}>${name}</label>`).join('')}</div></div><div class="form-field mt"><label>粘贴检测文本（50–10,000 字）</label><textarea id="check-text" rows="9" maxlength="10000">${esc(s.checkText)}</textarea><span class="hint">输入内容仅保留在当前页面，不执行真实文献检索或相似度计算。</span></div><div class="form-field mt"><label>或选择文档（不读取 / 不上传）</label><input id="check-file" type="file" accept=".txt,.doc,.docx,.pdf,.zip,.rar"></div><button class="btn btn-primary mt" data-action="run-check">${icon('search')}开始检测</button>`, { icon: 'search', desc: '图书 · 报纸 · 期刊 · 网络文档 · 法律法规' })}<div class="info-box mt">${icon('info')}界面支持文件上传与批量报告流程示意；静态原型不读取文档，不访问任何比对数据库。</div></div><div>${report}</div></div>`;
}
const readerChapters = [
  { title: '一、数字时代的证据审查', heading: '一、数字时代的证据审查', paragraphs: ['数字技术改变了信息的生成、存储与流转方式，也对证据审查提出了新的要求。面对多样化的电子材料，审查不仅关注内容本身，还应重视来源、形成过程和完整性。', '本示例文献围绕规范意识、技术辅助与教学应用展开讨论，所有内容均为虚构，仅用于说明文献阅读功能。'] },
  { title: '二、证据链与程序规范', heading: '二、证据链与程序规范', paragraphs: ['证据链强调不同证据之间的相互联系，也要求证据从收集、固定到保管、移交的过程具有可追溯性。程序规范是保证审查质量的重要基础。', '在课程学习中，可将知识图谱中的核心问题与文献章节关联，通过自测与情景实践检验理解程度。'] },
  { title: '三、人工智能辅助教学', heading: '三、人工智能辅助教学', paragraphs: ['人工智能可辅助提取文献结构、生成章节摘要和形成问题，但生成内容仍需人工审核。教师应结合课程目标审查知识准确性与适用性。', '通过溯源、引用与知识星链管理，可以将分散的文献转化为支持课程研究的结构化资源。'] }
];
function readerPanel() {
  const s = Demo.state; const chapter = readerChapters[s.readerChapter];
  return `<div class="toolbar"><span class="badge badge-primary">文献阅读</span><span class="text-small">数字时代侦查证据审查的机制研究（虚构文献）</span><span class="spacer"></span><button class="btn btn-sm" data-action="reader-search">${icon('search')}全文检索</button><button class="btn btn-sm" data-action="download" data-filename="虚构文献阅读摘要.txt" data-content="虚构文献阅读摘要\n1. 重视证据来源与形成过程。\n2. 保持证据链和程序规范。\n3. AI 生成内容须人工审核。">${icon('download')}导出摘要</button></div><div class="reader-layout"><aside class="reader-toc"><h3>目录 · 3 章</h3>${readerChapters.map((c, i) => `<button class="toc-item ${s.readerChapter === i ? 'active' : ''}" data-action="reader-chapter" data-id="${i}">${c.title}</button>`).join('')}</aside><div><div class="reader-tools"><input id="reader-search-input" placeholder="目录 / 全文检索" aria-label="文献全文检索"><button class="btn btn-sm" data-action="do-reader-search">查找</button><button class="btn btn-sm" data-action="reader-translate">中英对照</button></div><article class="reader-paper" id="reader-paper"><h2>数字时代侦查证据审查的机制研究</h2><div class="paper-author">虚构作者 · 教学示例文本 · 非真实出版文献</div><h3>${chapter.heading}</h3>${chapter.paragraphs.map(p => `<p>${p}</p>`).join('')}<h3>核心观点</h3><p>技术工具应当服务于课程目标和规范意识。对 AI 生成的摘要、问题与脑图，应保留来源并支持人工修改，避免将自动生成结果替代专业判断。</p><p>关键词：<span class="paper-highlight">${s.readerWord || '证据审查；知识图谱；人工智能；教学应用'}</span></p></article></div><aside class="reader-side"><div>${card('AI 文献问答', `<div class="chat-container" style="height:340px"><div class="chat-messages">${renderChatWithThinking(s.readerMessages, s.readerThinking, '点击默认问题，或输入自定义问题')}</div><div class="chat-suggestions"><button data-action="reader-question" data-text="本文的核心观点是什么？">核心观点</button><button data-action="reader-question" data-text="请用表格总结证据审查要点">表格总结</button><button data-action="reader-question" data-text="请概括本章主要内容">本章要点</button><button data-action="reader-question" data-text="本章有哪些关键词和概念？">关键词</button></div><div class="chat-input"><input id="reader-input" data-chat-input="send-reader" placeholder="基于原文提问…"><button class="btn btn-primary btn-sm" data-action="send-reader">${icon('send')}</button></div></div>`, { icon: 'spark', action: `<span class="ai-label">原文溯源</span>` })}</div><div>${card('文献智能解析', `<div class="subtabs">${[['summary', '章节摘要'], ['mind', '脑图'], ['markdown', 'Markdown'], ['quiz', '章节试题']].map(([id, name]) => `<button class="subtab ${s.readerView === id ? 'active' : ''}" data-action="reader-view" data-value="${id}">${name}</button>`).join('')}</div>${readerAnalysis()}<div class="word-cloud mt"><button data-action="word-locate" data-word="证据审查">证据审查</button><button data-action="word-locate" data-word="人工智能">人工智能</button><button data-action="word-locate" data-word="知识图谱">知识图谱</button><button data-action="word-locate" data-word="程序规范">程序规范</button></div><p class="text-small text-muted">点击词云查看出现次数与原文位置</p>`, { icon: 'brain' })}</div></aside></div>`;
}
function readerAnalysis() {
  const s = Demo.state;
  if (s.readerView === 'mind') return `<div class="mindmap"><strong>证据审查机制</strong><ul><li>证据来源与完整性</li><li>程序规范与证据链</li><li>AI 辅助与人工审核</li></ul></div>`;
  if (s.readerView === 'markdown') return `<div class="markdown-box"># ${readerChapters[s.readerChapter].title}\n\n## 核心观点\n- 重视证据来源与完整性\n- 保持证据链的程序规范\n- AI 生成内容须人工审核\n\n> 虚构文献 · 教学示例</div>`;
  if (s.readerView === 'quiz') return `<div class="form-field"><label>按章节筛选试题</label><select><option>${readerChapters[s.readerChapter].title}</option></select></div><div class="answer-box mt"><strong>单选题 · 关联当前章节</strong><p class="mt">对 AI 生成文献摘要的正确处理方式是？</p><p>A. 直接作为最终结论<br>B. 人工审核并核对原文<br>C. 删除全部来源<br>D. 不再阅读文献</p><button class="btn btn-sm mt" data-action="show-reader-answer">查看答案</button></div>`;
  return `<div class="answer-box"><strong>${readerChapters[s.readerChapter].title}</strong><p class="mt">本章从证据来源、程序规范和技术辅助三个方面展开，强调对 AI 生成内容进行人工审核与原文溯源。</p><div class="table-sub">摘要字数：78 · 自动提取关键信息（模拟）</div></div>`;
}

const ASSISTANT_ANSWERS = [
  { keys: ['基本程序', '勘查程序', '步骤', '流程', '顺序', '程序'], text: '现场勘查的基本程序可以概括为“观察—记录—提取—固定—审查”五步：先保护现场并记录原始状态，再依法发现和提取物证，规范包装标识并完整记录交接，最后结合来源与流转过程进行审查。建议先学习“现场勘查程序”微课，再完成章节自测。', source: '第三章 犯罪现场勘查 · 知识切片 003、007' },
  { keys: ['现场保护', '保护现场', '警戒', '区域'], text: '现场保护的重点是“划定区域、控制出入、保持原始状态”：先设置警戒范围，禁止无关人员进入，再在不妨碍抢救和勘验的前提下记录现场原始状态（拍照、绘图、笔录）。保护过程中要记录进出人员和时间，便于后续审查。', source: '第三章 犯罪现场勘查 · 知识切片 001、002' },
  { keys: ['物证', '保管', '保管链', '封存', '交接', '提取'], text: '物证提取后要分类包装、标识、封存，并完整记录“谁提取、何时、何地、交给谁、状态如何”，形成可追溯的保管链。每次交接都应记录时间、人员和物证状态，避免污染、替换或混淆。可结合“证据链完整性微课”进一步学习。', source: '第三章 犯罪现场勘查 · 知识切片 005、008' },
  { keys: ['证据链', '审查', '证据能力', '规范'], text: '证据链审查要同时关注三个层面：① 来源是否合法、真实；② 收集和流转过程是否规范、可追溯；③ 程序瑕疵是否影响证据能力。对 AI 生成的归纳要逐条核对原文依据，标注出处。', source: '第三章 犯罪现场勘查 · 证据链审查评分规则' },
  { keys: ['资源', '推荐', '学习资源', '微课', '资料'], text: '结合当前学习进度，推荐先学习“现场保护与勘验程序”知识点微课（5 秒演示），再阅读“现场勘查规范化与证据链完整性”文献，并完成对应章节自测与“证据链审查”情景实践。', source: '课程知识库 · 学习路径推荐' },
  { keys: ['学习路径', '怎么学', '如何学', '安排', '计划', '路径'], text: '建议按“先基础后探究”的路径学习：① 复习现场保护（掌握率 88%）；② 学习现场勘查程序（预计 15 分钟）；③ 完成章节自测，达到 80 分进入“深入探究”路径，未达到则进入“巩固练习”路径；④ 完成证据链审查情景实践并获得多维评价。', source: 'AI 学情分析 · 分层路径规则' },
  { keys: ['痕迹', '物证提取', '指纹', '足迹'], text: '痕迹物证的发现与提取要遵循“先观察记录、后规范提取”的顺序：使用适当方法发现、观察并记录现场遗留痕迹，提取时分类包装、规范标识，并记录来源、提取人和状态，保证后续检验可追溯。', source: '第三章 犯罪现场勘查 · 知识切片 004' },
  { keys: ['笔录', '记录'], text: '勘查笔录应客观记录现场的原始状态、勘验过程、提取物证及人员进出情况，做到时间、地点、人员、事项清晰，与照片、绘图相互印证，避免主观推断和遗漏关键细节。', source: '第三章 犯罪现场勘查 · 知识切片 006' }
];
const ASSISTANT_FALLBACKS = [
  '这个问题可以结合第三章“犯罪现场勘查”来理解：先回顾现场保护与勘验程序的知识切片，再从“来源—流转—审查”三个角度梳理要点。你可以换一种问法，或直接点击下方推荐问题。',
  '我暂时没有在课程知识切片中匹配到该问题的直接依据。建议先说明你想了解的具体知识点（如现场保护、物证提取、证据链审查、学习路径），我会结合课程知识库给出回答。',
  '已按课程知识库进行本地模拟检索：相关内容可在第三章微课与文档资源中找到。请补充关键词（如“物证保管”“勘查程序”“痕迹提取”）以获得更准确的回答。'
];
function assistantAnswer(question) {
  const hit = lookupAnswer(question, ASSISTANT_ANSWERS, ASSISTANT_FALLBACKS);
  return hit;
}
const READER_ANSWERS = [
  { keys: ['核心观点', '主要观点', '观点', '结论'], text: '本文的核心观点是：数字技术改变了证据生成、存储与流转方式，证据审查不仅要关注内容本身，还应重视来源、形成过程和完整性；AI 可辅助提取结构、生成摘要，但不能替代教师的专业判断与人工审核。', source: '一、数字时代的证据审查 · 第 3–5 页（虚构页码）' },
  { keys: ['表格', '总结', '要点'], text: '要点表格：① 来源审查——关注证据形成过程；② 程序审查——保证证据链流转可追溯；③ 技术辅助——保留原文依据并人工复核。', source: '一、数字时代的证据审查 · 第 3–5 页（虚构页码）' },
  { keys: ['本章', '主要内容', '概括', '讲了什么'], text: '本章从证据来源、程序规范和技术辅助三个方面展开：强调证据来源与形成过程的完整性、证据链流转的程序规范，以及 AI 生成内容必须人工审核并保留原文依据。', source: '当前章节 · 第 3–5 页（虚构页码）' },
  { keys: ['关键词', '概念', '术语'], text: '本章关键词：证据审查、知识图谱、人工智能、教学应用、程序规范、证据链完整性。其中“证据审查”与“程序规范”出现频率最高。', source: '关键词索引 · 第 5 页（虚构页码）' },
  { keys: ['人工智能', 'AI', '技术'], text: '关于人工智能，本文认为技术工具应服务于课程目标和规范意识：AI 可辅助提取文献结构、生成章节摘要和问题，但生成内容需保留来源、支持人工修改并逐条核对原文，不能替代专业判断。', source: '三、人工智能辅助教学 · 第 1–2 页（虚构页码）' },
  { keys: ['证据链', '完整性', '程序规范'], text: '证据链强调不同证据之间的相互联系，也要求证据从收集、固定到保管、移交的过程具有可追溯性；程序规范是证据审查的重要基础。', source: '二、证据链与程序规范 · 第 2–3 页（虚构页码）' }
];
const READER_FALLBACKS = [
  '基于原文进行本地模拟检索：本文围绕证据审查、程序规范与技术辅助展开论述。你可以点击“核心观点 / 表格总结 / 本章要点 / 关键词”获取更具体的回答。',
  '未在所选章节中找到与该问题直接对应的段落。建议换用原文中的关键词（如“证据审查”“程序规范”“人工智能”）提问，或切换左侧章节后重试。',
  '本文强调证据来源、程序规范与证据链完整性；AI 只能辅助提取结构，生成结论仍需人工审核并核对原文依据。'
];
function readerAnswer(question) {
  return lookupAnswer(question, READER_ANSWERS, READER_FALLBACKS, () => readerChapters[Demo.state.readerChapter].title);
}
Demo.views.ai = {
  render() {
    const tab = Demo.state.tab;
    const body = { knowledge: knowledgeBase, assistant, lesson: lessonTools, hall: hallView, check: plagiarismCheck, reader: readerPanel }[tab]?.() || knowledgeBase();
    const demoNo = { knowledge: 8, hall: 9, check: 10, reader: 11 }[tab];
    return pageHead('AI TEACHING WORKBENCH', 'AI 工作台', `${currentCourse().name} · 课程专属智能环境，覆盖备课、资源、学习与评价`, `<button class="btn" data-action="ai-audit">${icon('shield')}内容审核</button><button class="btn btn-primary" data-action="new-agent">${icon('plus')}创建智能体</button>`) + tabs([['knowledge', 'AI 知识库'], ['assistant', 'AI 助教'], ['lesson', 'AI 备课与测评'], ['hall', '虚拟展厅'], ['check', '作业查重'], ['reader', '文献阅读']], tab) + `<div class="mb">${demoNo ? `<span class="badge badge-warn">● 功能项 ${String(demoNo).padStart(2, '0')}</span>` : `<span class="badge badge-primary">AI 教学应用</span>`} <span class="text-small text-muted">模拟生成与检索结果 · AI 内容支持人工审核并保留标识</span></div>` + body;
  }
};
Object.assign(Demo.actions, {
  'kb-type': el => { Demo.state.kbType = el.dataset.value; Demo.state.kbPage = 1; render(); },
  'kb-subject': el => { Demo.state.kbSubject = el.dataset.value; Demo.state.kbPage = 1; render(); },
  'kb-page': el => { Demo.state.kbPage = Math.max(1, (Number(Demo.state.kbPage) || 1) + Number(el.dataset.value)); render(); },
  'sync-kb': () => { showModal('同步在线课程', `<div class="form-field"><label>同步范围</label><label class="check-row"><input type="checkbox" checked>课程章节与富媒体资源</label><label class="check-row"><input type="checkbox" checked>课程讲义与题库</label><label class="check-row"><input type="checkbox" checked>已更新文档（增量同步）</label></div><div class="form-field mt"><label>对接文献库（最多 30 本）</label><select><option>暂不添加文献</option><option>课程指定文献库 · 12 本（虚构）</option></select></div><div id="kb-sync-loading"></div>`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="confirm-kb-sync">一键同步并增量更新</button>` }); },
  'confirm-kb-sync': () => { $('#kb-sync-loading').innerHTML = loading('正在同步课程并解析文档…', ['同步资源', '文档切片', '向量索引']); $('.modal-foot .btn-primary').disabled = true; later(() => { Demo.state.kbSync = true; closeModal(); render(); toast('课程知识库已增量更新，可编辑新生成的知识切片'); }, 1000); },
  'kb-slices': () => { if (Demo.state.kbType !== 'unit') return; $('#slice-title')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); toast('请选择切片并进行二次编辑', 'info'); },
  'select-slice': el => { Demo.state.kbSlice = Number(el.dataset.id); render(); },
  'save-slice': () => { const title = val('slice-title').trim(); const text = val('slice-text').trim(); if (!title || !text) { toast('切片标题与内容不能为空', 'info'); return; } const i = Demo.state.kbSlice; Demo.state.kbSlices[i] = { title, text, edited: true }; render(); toast('知识切片已更新，后续问答将使用新内容'); },
  'search-kb': () => { Demo.state.kbSearch = val('kb-search').trim(); Demo.state.kbPage = 1; if (Demo.state.kbType !== 'public') { Demo.state.kbType = 'public'; toast('已在公共知识库中按名称与学科检索', 'info'); } else toast(Demo.state.kbSearch ? `已在公共知识库检索“${Demo.state.kbSearch}”` : '已显示全部公共知识库资源', 'info'); render(); },
  'subscribe-kb': el => { const id = el.dataset.id; const arr = Demo.state.kbSubscriptions; Demo.state.kbSubscriptions = arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id]; render(); toast(arr.includes(id) ? '已取消订阅该公共资源' : '订阅成功，已加入课程 AI 助教知识范围'); },
  'unknown-questions': () => showModal('未知问题关键词聚类', `<div class="table-wrap"><table><thead><tr><th>关键词</th><th>问答频率</th><th>处理建议</th></tr></thead><tbody><tr><td>证据保管链</td><td>18 次</td><td>${badge('建议补充问答', 'warn')}</td></tr><tr><td>现场保护范围</td><td>12 次</td><td>${badge('已关联课程资源', 'primary')}</td></tr><tr><td>电子证据固定</td><td>8 次</td><td>${badge('建议拓展学习', 'warn')}</td></tr></tbody></table></div><button class="btn mt" data-action="download" data-filename="未知问题.csv" data-content="关键词,问答频率\n证据保管链,18\n现场保护范围,12\n电子证据固定,8">${icon('download')}批量导出未知问题</button>`),
  'new-kb': () => showModal('新增 AI 知识库', `<div class="form-field"><label>知识库名称</label><input id="new-kb-name" placeholder="例如：侦查措施专题库"></div><div class="form-field mt"><label>上传文档生成知识切片（不读取文件）</label><input id="new-kb-file" type="file" multiple></div><div class="form-field mt"><label>可见范围</label><select><option>本单位教师可见</option><option>仅自己可见</option></select></div>`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="create-kb">创建知识库</button>` }),
  'create-kb': () => { if (!val('new-kb-name').trim()) { toast('请输入知识库名称', 'info'); return; } closeModal(); toast('知识库已创建，文档切片过程为模拟展示'); },
  'send-assistant': () => sendChat('assistant-input', 'assistantMessages', assistantAnswer, q => `课程知识库 · 匹配问题：${q.slice(0, 24)}${q.length > 24 ? '…' : ''}（本地模拟）`, status => {
    const box = $('.chat-messages'); if (box) box.scrollTop = box.scrollHeight;
  }),
  'assistant-suggestion': el => { $('#assistant-input').value = el.dataset.text; Demo.actions['send-assistant'](); },
  'test-agent': () => { Demo.state.tab = 'assistant'; render(); $('#assistant-input')?.focus(); toast('智能体测试环境已就绪（本地模拟）'); },
  'new-agent': () => showModal('创建个性化教学智能体', `<div class="form-grid"><div class="form-field full"><label>智能体名称</label><input id="agent-name" value="证据审查实训智能体"></div><div class="form-field"><label>应用场景</label><select><option>情景实训</option><option>课程答疑</option><option>编程助手</option><option>案例生成</option></select></div><div class="form-field"><label>终端</label><select><option>PC / 移动端 / 平板</option></select></div><div class="form-field full"><label>工作流</label><select><option>角色引导 → 多轮对话 → 规则评分 → 个性化反馈</option><option>意图识别 → 课程检索 → 溯源回答</option></select></div></div>`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="create-agent">保存并进入测试</button>` }),
  'create-agent': () => { closeModal(); navigate('practice', 'scene'); toast('智能体已创建，进入实训测试'); },
  'open-ai-tool': el => { const tool = el.dataset.tool; if (tool === 'AI 批阅') { navigate('resources', 'exam'); later(() => Demo.actions['grade-paper'](), 60); return; } if (tool === '智能翻译') { navigate('ai', 'reader'); toast('文献阅读已开启，可点击“中英对照”体验翻译流程'); return; } showModal(tool, `<div class="form-field"><label>教学材料或创作要求</label><textarea id="ai-tool-prompt" rows="4">围绕犯罪现场勘查程序，面向本科二年级学生，设计理论结合实践的课堂内容，突出规范意识。</textarea></div><div class="form-grid mt"><div class="form-field"><label>创作方式</label><select><option>${tool === 'AI 教案' ? '模板库选择 · 学校教案模板' : '自定义内容'}</option><option>${tool === 'AI 教案' ? '手动上传模板 · 原文档仿写' : '按课程章节生成'}</option></select></div><div class="form-field"><label>教学风格</label><select><option>案例探究式</option><option>任务驱动式</option><option>讲授互动式</option></select></div></div><div id="ai-tool-result" class="mt"></div>`, { size: 'lg', footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="generate-ai-tool" data-tool="${tool}">${icon('spark')}AI 生成</button>` }); },
  'generate-ai-tool': el => { $('#ai-tool-result').innerHTML = loading('正在根据教学要求生成内容…', ['解析要求', '生成内容', '保留标识']); el.disabled = true; later(() => { const tool = el.dataset.tool; const result = $('#ai-tool-result'); if (!result) return; result.innerHTML = `<div class="answer-box"><div class="flex-between"><h4>${tool}生成结果 <span class="ai-label">AI 生成</span></h4><button class="btn btn-sm" data-action="download" data-filename="${tool}.txt" data-content="${tool}生成示例\n教学目标：理解现场勘查程序，形成规范意识。\n一、案例导入\n二、知识讲解\n三、小组探究\n四、课堂评价\n（虚构示例，需教师审核）">${icon('download')}导出</button></div><p class="mt"><strong>教学目标：</strong>理解现场勘查程序，形成规范意识与证据链思维。</p><p>一、案例导入：从现场保护的典型问题出发，引导学生提出解决思路。<br>二、知识讲解：观察、记录、提取、固定与审查。<br>三、小组探究：结合模拟案例完成任务，交流不同方案。<br>四、课堂评价：自评、互评与教师评价相结合。</p></div><div class="info-box mt">${icon('check')}内容已生成，可在线修改、复制或导出；教师审核后方可使用。</div>`; }, 800); },
  'generate-hall': () => { showModal('AI 生成课程展厅素材', loading('生成课程简介、封面图片与片花文案…', ['课程信息', '视觉素材', '讲解文稿']), { footer: '' }); later(() => { Demo.state.hallMaterial = true; closeModal(); render(); toast('展厅基础素材已生成，可选择模板与音色并导览'); }, 900); },
  'hall-zone': el => { Demo.state.hallZone = el.dataset.value; Demo.state.hallVoice = val('hall-voice', Demo.state.hallVoice); render(); },
  'hall-tour': () => { Demo.state.hallTour = !Demo.state.hallTour; Demo.state.hallStep = 0; render(); if (Demo.state.hallTour) { const zones = ['intro', 'team', 'result']; const advance = () => { if (!Demo.state.hallTour || Demo.state.page !== 'ai') return; Demo.state.hallStep++; if (Demo.state.hallStep >= zones.length) { Demo.state.hallTour = false; render(); toast('自动导览已完成，可部署到课程门户'); return; } Demo.state.hallZone = zones[Demo.state.hallStep]; render(); later(advance, 1500); }; later(advance, 1500); } },
  'edit-hall': () => showModal('展厅可视化布展', `<div class="grid-2"><div><strong class="text-small">素材库 · 点击添加</strong><div class="quick-grid mt" style="grid-template-columns:1fr 1fr">${[['图片', 'file'], ['视频', 'video'], ['文字', 'edit'], ['网页', 'link'], ['3D 模型', 'cube'], ['讲解音频', 'mic']].map(([name, symbol]) => `<button class="quick-item" data-action="add-exhibit" data-name="${name}"><span class="icon-box">${icon(symbol)}</span><span><strong>${name}</strong><small>拖拽布展示意</small></span></button>`).join('')}</div></div><div><strong class="text-small">展板样式 · 40+</strong><div class="subtabs mt">${['图文展板', '视频面板', '模型展台', '成果墙', '师资卡片'].map(x => `<button class="subtab" data-action="add-exhibit" data-name="${x}">${x}</button>`).join('')}</div><div class="info-box mt">${icon('info')}支持实时替换多媒体素材、调整展板位置、设置区域触发和协同维护。</div></div></div>`, { size: 'lg', footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="save-hall">保存布展</button>` }),
  'add-exhibit': el => toast(`${el.dataset.name}已添加到当前展区`),
  'save-hall': () => { closeModal(); toast('展厅布展与区域触发设置已保存'); },
  'deploy-hall': () => { Demo.state.hallDeployed = true; render(); toast('展厅已一键部署并嵌入课程门户'); },
  'run-check': () => { const libraries = $$('input[name=check-library]:checked').map(x => x.value); const text = val('check-text').trim(); if (!libraries.length) { toast('请至少选择一个比对库', 'info'); return; } if (text.length < 50) { toast('检测文本至少需要 50 个字', 'info'); return; } Demo.state.checkLibraries = libraries; Demo.state.checkText = text; showModal('正在进行相似度检测', loading('模拟文档解析与多库比对…', ['文本预处理', '多库比对', '报告生成']), { footer: '' }); later(() => { Demo.state.checkResult = buildCheckResult(text, libraries, Demo.state.checkResult); Demo.state.checkDone = true; closeModal(); render(); toast('相似度报告已生成（本次为随机模拟结果，非真实检测）'); }, 1000); },
  'compare-literature': () => { const r = Demo.state.checkResult; if (!r || !r.segments.length) { toast('请先完成一次检测，再查看文献比对', 'info'); return; } const seg = r.segments[0]; showModal('两两文献比对 · 模拟结果', `<div class="answer-compare"><div class="answer-box"><h4>待检测文本</h4><p><span class="${seg.class}">${esc(seg.text)}</span></p></div><div class="answer-box"><h4>相似文献 · ${esc(seg.source.title)}（${esc(seg.source.type)}）</h4><p>${esc(seg.text)}<span class="text-muted">（示意片段，来源为虚构示例）</span></p></div></div><div class="report-highlight">相似片段长度：${seg.text.replace(/[，。！？；、,.!?;\s]/g, '').length} 字 · 该文献相似比 ${seg.source.ratio.toFixed(1)}% · 建议规范标注引用并结合课程内容进行阐释。</div>`); },
  'download-check': () => { const r = Demo.state.checkResult; if (!r) { toast('请先完成一次检测，再导出报告', 'info'); return; } const lines = ['作业相似度检测报告（模拟）', '============================', `检测时间：${r.time}`, `比对库：${r.libraryNames.join('、')}`, `检测文本：${r.textLength} 字`, `总文字复制比：${r.total.toFixed(1)}%`, `相似程度：${r.verdict.label}`, `相似片段：最密集 ${r.counts.high} 处 / 密集 ${r.counts.mid} 处 / 非密集 ${r.counts.low} 处`, '', '一、典型相似文献（虚构）', ...r.sources.map((x, i) => `${i + 1}. [${x.type}] ${x.title} —— ${x.ratio.toFixed(1)}%`), '', '二、相似片段对照', ...r.segments.map((seg, i) => `片段 ${String(i + 1).padStart(2, '0')}（${seg.levelName}，与《${seg.source.title}》相似）：${seg.text}`), '', '三、修改建议', '1. 对高亮片段规范标注引用来源，避免直接照搬。', '2. 结合课程案例和个人理解改写表述，提升原创性。', '', '说明：本报告由纯前端原型随机模拟生成，未访问任何比对数据库，不构成真实查重结论。']; downloadText('作业查重报告.txt', lines.join('\n')); },
  'reader-chapter': el => { Demo.state.readerChapter = Number(el.dataset.id); render(); },
  'reader-view': el => { Demo.state.readerView = el.dataset.value; render(); },
  'reader-question': el => { $('#reader-input').value = el.dataset.text; Demo.actions['send-reader'](); },
  'send-reader': () => sendChat('reader-input', 'readerMessages', readerAnswer, text => `${readerChapters[Demo.state.readerChapter].title} · 第 ${Demo.state.readerChapter + 3}–${Demo.state.readerChapter + 5} 页（虚构页码）· 问题：${text.slice(0, 20)}${text.length > 20 ? '…' : ''}`, status => { const box = $('.chat-messages'); if (box) box.scrollTop = box.scrollHeight; }),
  'reader-search': () => { $('#reader-search-input')?.focus(); toast('请输入关键词，可检索目录与全文', 'info'); },
  'do-reader-search': () => { const text = val('reader-search-input').trim(); if (!text) { toast('请输入检索关键词', 'info'); return; } const index = readerChapters.findIndex(c => (c.title + c.paragraphs.join('')).includes(text)); if (index < 0) { toast('未在当前虚构文献中找到该关键词', 'info'); return; } Demo.state.readerChapter = index; Demo.state.readerWord = text; render(); toast(`已定位到${readerChapters[index].title}，共 1 处示例匹配`); },
  'word-locate': el => { const word = el.dataset.word; Demo.state.readerWord = word; render(); toast(`“${word}”在示例原文出现 2 次 · 当前章 · 第 ${Demo.state.readerChapter + 3} 页（虚构）`); },
  'reader-translate': () => showModal('双语对照阅读', `<div class="answer-compare"><div class="answer-box"><h4>原文</h4><p>程序规范是证据审查的重要基础，人工智能生成内容需要人工审核。</p></div><div class="answer-box"><h4>English（模拟翻译）</h4><p>Procedural standards provide an important basis for evidence review. AI-generated content requires human review.</p></div></div><div class="flex mt"><button class="btn btn-sm" data-action="translation-settings">同步滑动：已开启</button><button class="btn btn-sm" data-action="translation-settings">适合页宽</button><button class="btn btn-sm" data-action="translation-settings">划词翻译</button></div>`),
  'translation-settings': () => toast('阅读设置已更新'),
  'show-reader-answer': () => toast('正确答案：B。AI 生成内容需要人工审核并核对原文。', 'info'),
  'ai-audit': () => {
    const s = Demo.state;
    const filter = s.auditFilter || 'all';
    const filters = [['all', '全部'], ['pending', '待审核'], ['passed', '已通过'], ['rejected', '已退回'], ['fix', '需修改']];
    const statusOf = x => x.status === '待教师审核' ? 'pending' : x.status === '已通过' || x.status === '已发布' ? 'passed' : x.status === '已退回' ? 'rejected' : 'fix';
    const list = (s.auditItems || []).filter(x => filter === 'all' || statusOf(x) === filter);
    const badgeOf = x => x.status === '待教师审核' ? badge('待教师审核', 'warn') : x.status === '需修改' ? badge('需修改', 'serious') : x.status === '已退回' ? badge('已退回', 'danger') : badge(x.status, 'success');
    const rows = list.map(x => `<tr><td>${esc(x.name)}</td><td><span class="ai-label">${esc(x.tag)}</span></td><td>${badgeOf(x)}</td><td>${x.updated ? `<span class="text-small text-muted">刚刚更新</span>` : `<span class="text-small text-muted">${esc(x.note || '已记录')}</span>`}</td><td><button class="btn btn-sm" data-action="audit-detail" data-id="${x.id}">查看详情</button>${x.status === '待教师审核' ? `<button class="btn btn-sm btn-primary" data-action="approve-content" data-id="${x.id}">审核通过</button><button class="btn btn-sm" data-action="reject-content" data-id="${x.id}">退回修改</button>` : x.status === '需修改' || x.status === '已退回' ? `<button class="btn btn-sm" data-action="approve-content" data-id="${x.id}">复核通过</button>` : `<button class="btn btn-sm" data-action="review-text" data-id="${x.id}">内容审查</button>`}</td></tr>`).join('');
    const counts = { all: s.auditItems.length, pending: s.auditItems.filter(x => statusOf(x) === 'pending').length, passed: s.auditItems.filter(x => statusOf(x) === 'passed').length, rejected: s.auditItems.filter(x => statusOf(x) === 'rejected').length, fix: s.auditItems.filter(x => statusOf(x) === 'fix').length };
    showModal('AI 内容审核与文本纠错', `<div class="subtabs mb">${filters.map(([id, name]) => `<button class="subtab ${filter === id ? 'active' : ''}" data-action="audit-filter" data-value="${id}">${name}（${counts[id]}）</button>`).join('')}</div><div class="table-wrap"><table><thead><tr><th>资源</th><th>AI 标识</th><th>审核状态</th><th>说明</th><th>操作</th></tr></thead><tbody>${rows || `<tr><td colspan="5" class="text-small text-muted" style="text-align:center;padding:18px">当前筛选下暂无内容</td></tr>`}</tbody></table></div><div class="form-field mt"><label>敏感关键词与忽略词配置</label><textarea rows="3">关键词：示例词 1、示例词 2\n忽略词：课程专用术语（示例）</textarea></div><div class="info-box mt">${icon('shield')}支持文本、图片、文档和课程多维审核，所有 AI 生成内容可追溯。当前为虚构审核记录，审核操作只更新页面状态。</div>`, { size: 'lg' });
  },
  'audit-filter': el => { Demo.state.auditFilter = el.dataset.value; closeModal(); Demo.actions['ai-audit'](); },
  'audit-detail': el => { const item = (Demo.state.auditItems || []).find(x => x.id === Number(el.dataset.id)); if (!item) return; showModal(`审核详情 · ${esc(item.name)}`, `<div class="audit-list"><div class="audit-item">${icon('file')}资源名称：${esc(item.name)}<span class="badge ${item.status === '待教师审核' ? 'badge-warn' : item.status === '需修改' ? 'badge-serious' : 'badge-success'}">${esc(item.status)}</span></div><div class="audit-item">${icon('spark')}AI 标识：${esc(item.tag)}</div><div class="audit-item">${icon('info')}审核说明：${esc(item.note || '暂无说明')}</div><div class="audit-item">${icon('check')}审核记录：触发规则 敏感词扫描·结构完整性检查·来源标识检查（模拟）</div></div><div class="info-box mt">${icon('info')}当前为虚构审核详情，点击“返回列表”可继续处理待审核内容。</div>`, { footer: `<button class="btn" data-action="audit-back">返回列表</button>${item.status === '待教师审核' || item.status === '需修改' ? `<button class="btn" data-action="reject-content" data-id="${item.id}">退回修改</button><button class="btn btn-primary" data-action="approve-content" data-id="${item.id}">审核通过</button>` : `<button class="btn btn-primary" data-action="review-text" data-id="${item.id}">内容审查</button>`}` }); },
  'audit-back': () => { closeModal(); Demo.actions['ai-audit'](); },
  'approve-content': el => {
    const item = (Demo.state.auditItems || []).find(x => x.id === Number(el.dataset.id));
    if (item) { item.status = '已通过'; item.note = `教师审核通过 · ${tsLabel()} · AI 标识继续保留`; item.updated = true; logActivity(`人工审核通过：${item.name}`); }
    closeModal(); Demo.actions['ai-audit'](); toast('内容已由教师审核通过，AI 标识继续保留');
  },
  'reject-content': el => {
    const item = (Demo.state.auditItems || []).find(x => x.id === Number(el.dataset.id));
    if (item) { item.status = '已退回'; item.note = `教师退回修改 · ${tsLabel()} · 请修订后重新提交`; item.updated = true; logActivity(`退回修改：${item.name}`); }
    closeModal(); Demo.actions['ai-audit'](); toast('已退回修改，审核状态已更新');
  },
  'review-text': el => {
    const item = (Demo.state.auditItems || []).find(x => x.id === Number(el.dataset.id));
    if (item) { item.note = `已完成模拟文本纠错与敏感内容检查 · ${tsLabel()}`; item.updated = true; logActivity(`内容审查：${item.name}`); toast('已完成模拟文本纠错与敏感内容检查，未发现示例问题'); Demo.actions['ai-audit'](); return; }
    toast('已完成模拟文本纠错与敏感内容检查，未发现示例问题');
  }
});
