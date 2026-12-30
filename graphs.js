'use strict';

const graphNodes = [
  { name: '刑事侦查学', level: 0, x: 50, y: 48, count: '96 个知识节点', desc: '以侦查理论与规范办案为基础，连接犯罪现场、证据、措施与案件办理。', tags: ['核心课程', '知识图谱'], resources: 42 },
  { name: '犯罪现场勘查', level: 1, x: 22, y: 25, count: '18 个知识点', desc: '理解犯罪现场勘查的基本任务、程序、记录与证据保护要求。', tags: ['重点', '程序性'], resources: 18 },
  { name: '侦查措施', level: 1, x: 78, y: 25, count: '22 个知识点', desc: '围绕法定侦查措施及其适用条件，建立规范办案的知识体系。', tags: ['重点', '考点'], resources: 15 },
  { name: '证据与证明', level: 1, x: 82, y: 69, count: '20 个知识点', desc: '从证据来源、属性和审查判断出发，形成完整证据链意识。', tags: ['难点', '关联'], resources: 14 },
  { name: '案件侦查实务', level: 1, x: 18, y: 69, count: '24 个知识点', desc: '结合典型案件情境，训练问题分析、方案制定与协作能力。', tags: ['实践', '能力导向'], resources: 12 },
  { name: '现场保护', level: 2, x: 8, y: 11, count: '6 项资源', desc: '掌握现场警戒、人员控制、原始状态保护的基本要求。', tags: ['基础', '课程思政'], resources: 6 },
  { name: '现场访问', level: 2, x: 40, y: 9, count: '8 项资源', desc: '了解现场访问的对象、时机、方法以及记录规范。', tags: ['程序性'], resources: 8 },
  { name: '实地勘验', level: 2, x: 8, y: 42, count: '12 项资源', desc: '按照先观察、后记录、再提取的顺序开展实地勘验。', tags: ['重点', '难点'], resources: 12 },
  { name: '痕迹物证', level: 2, x: 33, y: 86, count: '15 项资源', desc: '掌握常见痕迹物证的发现、提取、包装、标识与保管。', tags: ['实践', '考点'], resources: 15 },
  { name: '证据链审查', level: 2, x: 67, y: 86, count: '9 项资源', desc: '审查证据收集、流转、保管与检验过程，认识程序瑕疵的影响。', tags: ['难点', '拓展'], resources: 9 },
  { name: '侦查协作', level: 2, x: 93, y: 45, count: '7 项资源', desc: '理解侦查协作的主体、程序与信息共享要求。', tags: ['关联'], resources: 7 }
];
const graphForms = [['radial', '放射图谱'], ['tree', '树状图谱'], ['ring', '环形图谱'], ['matrix', '矩阵图谱'], ['flower', '思政图谱'], ['map', '知识地图'], ['network', '网络图谱'], ['3d', '立体图谱']];
const GRAPH_GEN_ROOT_DESCS = [
  '以侦查理论与规范办案为基础，连接犯罪现场、证据、措施与案件办理。',
  '围绕刑事案件办理流程构建知识网络，突出程序规范与证据意识。',
  '以能力培养为导向，将理论知识、实践技能与职业素养有机连接。',
  '聚焦侦查实务中的重点难点，形成结构化、可追溯的知识体系。'
];
const GRAPH_GEN_TAGS = ['重点', '难点', '考点', '实践', '能力导向', '关联', '程序性', '基础'];
const GRAPH_GEN_MODULES = ['犯罪现场勘查', '侦查措施', '证据与证明', '案件侦查实务', '现场保护', '现场访问', '实地勘验', '痕迹物证', '证据链审查', '侦查协作', '讯问与询问', '电子数据取证', '刑事技术鉴定', '立案与管辖', '强制措施', '侦查情报', '现场重建', '涉案财物处置', '刑事照相与录像', '侦查终结'];
const GRAPH_GEN_LEAVES = [
  ['现场警戒与人员控制', '掌握警戒区域划定、人员进出控制与原始状态保护要求。'],
  ['现场访问对象与方法', '了解现场访问的对象、时机、方法与记录规范。'],
  ['勘查笔录制作', '规范记录勘查过程、物证来源与提取位置。'],
  ['物证包装与标识', '掌握物证的分类包装、标识与保管要求。'],
  ['痕迹物证的发现与提取', '掌握常见痕迹物证的发现、提取与固定方法。'],
  ['潜在痕迹显现技术', '了解粉末、熏显与光学显现等方法原理。'],
  ['刑事照相与录像', '掌握方位、概览、中心与细目照相规范。'],
  ['现场绘图方法', '了解现场方位图与平面图的绘制要求。'],
  ['电子数据提取与固定', '掌握电子数据的完整性校验与固定流程。'],
  ['电子数据恢复与解析', '了解常见存储介质的数据恢复与解析方法。'],
  ['讯问策略与技巧', '掌握讯问的准备工作、提问方式与策略运用。'],
  ['询问技巧与证据审查', '了解询问技巧与言辞证据的审查方法。'],
  ['侦查措施的适用条件', '掌握法定侦查措施的适用条件与审批程序。'],
  ['强制措施适用规范', '理解拘传、取保候审等强制措施的适用要求。'],
  ['立案条件与管辖', '掌握立案条件、管辖分工与立案监督要求。'],
  ['证据审查判断', '从来源、合法性与关联性审查判断证据。'],
  ['非法证据排除规则', '理解非法证据排除的范围、程序与证明责任。'],
  ['证据相互印证', '掌握证据之间相互印证的审查方法。'],
  ['犯罪现场重建', '运用痕迹物证与实验分析重建现场过程。'],
  ['刑事技术鉴定', '了解鉴定委托、受理与鉴定意见审查要点。'],
  ['涉案财物查控', '掌握涉案财物的查封、扣押与处置规范。'],
  ['侦查协作机制', '理解侦查协作的主体、程序与信息共享要求。'],
  ['侦查情报研判', '掌握情报收集、分析与研判的基本方法。'],
  ['案件串并与并案侦查', '了解串并案的依据、程序与组织方式。'],
  ['追逃与布控', '掌握追逃措施与布控工作的基本流程。'],
  ['涉网犯罪侦查', '了解涉网犯罪的线索来源与取证要点。'],
  ['资金分析与查控', '掌握资金流向分析与账户查控方法。'],
  ['讯问笔录制作', '规范制作讯问笔录并核对确认。'],
  ['辨认程序规范', '掌握辨认的组织程序与笔录要求。'],
  ['勘验检查笔录审查', '审查勘验检查笔录的规范性与完整性。'],
  ['鉴定意见审查', '审查鉴定意见的合法性、科学性与关联性。'],
  ['侦查终结与移送起诉', '掌握侦查终结条件与案卷移送要求。'],
  ['程序瑕疵与证据能力', '理解程序瑕疵对证据能力的影响。'],
  ['证据保管链', '掌握物证流转交接记录与保管链完整性审查。'],
  ['未成年人案件办理', '了解未成年人刑事案件的特殊程序要求。'],
  ['跨区域案件办理', '了解跨区域案件的协调、协作与管辖。']
];
function graphRandInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function graphSample(arr, count) { const copy = arr.slice(); for (let i = copy.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy.slice(0, count); }
function currentGraphNodes() { return Demo.state.generatedGraph || graphNodes; }
function currentGraphResourceCount() { return currentGraphNodes().concat(Demo.state.customNodes).reduce((sum, n) => sum + (Number(n.resources) || 0), 0) + Demo.state.linkedResources.length; }
function createGeneratedGraph() {
  const rootName = currentCourse().name;
  const modules = graphSample(GRAPH_GEN_MODULES, graphRandInt(3, 5));
  const leaves = graphSample(GRAPH_GEN_LEAVES.filter(([name]) => !modules.includes(name)), 36);
  let leafIdx = 0;
  const nodes = [{ name: rootName, level: 0, x: 50, y: 48, count: `${graphRandInt(64, 100)} 个知识节点`, desc: GRAPH_GEN_ROOT_DESCS[graphRandInt(0, GRAPH_GEN_ROOT_DESCS.length - 1)], tags: ['核心课程', '知识图谱'], resources: 0, linkTo: -1 }];
  const mods = modules.map((name, i) => {
    const angle = -Math.PI / 2 + (i * Math.PI * 2) / modules.length + (Math.random() - 0.5) * 0.35;
    const resources = graphRandInt(8, 20);
    const node = { name, level: 1, x: Math.round((50 + Math.cos(angle) * 30) * 10) / 10, y: Math.round((48 + Math.sin(angle) * 29) * 10) / 10, count: `${resources} 个知识点`, desc: `围绕“${name}”梳理核心概念、程序规范与实践要点，形成可关联的知识模块。`, tags: graphSample(GRAPH_GEN_TAGS, graphRandInt(1, 2)), resources, linkTo: 0 };
    nodes.push(node);
    return node;
  });
  nodes[0].resources = mods.reduce((sum, m) => sum + m.resources, 0);
  mods.forEach((mod, mi) => {
    const count = graphRandInt(2, 4);
    for (let j = 0; j < count && leafIdx < leaves.length; j++) {
      const [name, desc] = leaves[leafIdx++];
      const baseAngle = Math.atan2(mod.y - 48, mod.x - 50);
      const angle = baseAngle + (j - (count - 1) / 2) * 0.42;
      const resources = graphRandInt(4, 15);
      nodes.push({ name, level: 2, x: Math.round((50 + Math.cos(angle) * (43 + j * 2)) * 10) / 10, y: Math.round((48 + Math.sin(angle) * (39 + j * 2)) * 10) / 10, count: `${resources} 项资源`, desc, tags: graphSample(GRAPH_GEN_TAGS, graphRandInt(1, 2)), resources, linkTo: 1 + mi });
    }
  });
  return nodes;
}

function graphImportExt(name) { const m = /\.([^.]+)$/.exec(String(name || '')); return m ? m[1].toLowerCase() : ''; }
function bindImportFile() {
  const input = $('#demo-file'); const drop = $('#import-drop'); const state = $('#import-file-state');
  if (!input || !drop) return;
  const show = file => {
    if (!file) { state.innerHTML = ''; drop.classList.remove('has-file'); return; }
    const ext = graphImportExt(file.name); const ok = ['doc', 'docx', 'ppt', 'pptx', 'pdf', 'xmind', 'mm', 'eddx', 'xlsx'].includes(ext);
    if (!ok) { toast('文件格式不支持，请选择 Word、PPT、PDF、脑图或 Excel 文件', 'info'); input.value = ''; state.innerHTML = ''; drop.classList.remove('has-file'); return; }
    const size = file.size ? `${(file.size / 1024).toFixed(1)} KB` : '大小未知';
    drop.classList.add('has-file');
    state.innerHTML = `<div class="import-file-item">${icon('file')}<div><strong>${esc(file.name)}</strong><small class="table-sub">${esc(ext.toUpperCase())} · ${size} · 已上传，等待解析</small></div><span class="badge badge-success">已选择</span></div>`;
  };
  input.addEventListener('change', () => show(input.files[0]));
  drop.addEventListener('click', () => input.click());
  drop.addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('dragging'); });
  drop.addEventListener('dragleave', () => drop.classList.remove('dragging'));
  drop.addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('dragging'); const file = e.dataTransfer?.files?.[0]; if (!file) return; try { const dt = new DataTransfer(); dt.items.add(file); input.files = dt.files; } catch (err) { /* 保持空文件列表 */ } show(file); });
}
function runGraphImport(file, input) {
  const kind = $('#import-kind')?.value || '智能识别';
  const body = $('#modal-root .modal-body');
  if (!body) return;
  body.innerHTML = loading(`正在解析“${esc(file.name)}”并生成知识图谱…`, ['上传文件', '文档解析', '知识提取', '关系构建', '资源关联']);
  const btn = $('.modal-foot .btn-primary'); if (btn) btn.disabled = true;
  later(() => {
    const nodes = createGeneratedGraph();
    Demo.state.generatedGraph = nodes;
    Demo.state.graphGenerated = true;
    Demo.state.selectedNode = 0;
    Demo.state.graphForm = Demo.state.graphForm || 'radial';
    Demo.state.linkedResources.push({ node: 0, name: `导入资源：${file.name}` });
    const modules = nodes.filter(n => n.level === 1); const leaves = nodes.filter(n => n.level === 2);
    const res = nodes.reduce((sum, n) => sum + (Number(n.resources) || 0), 0);
    closeModal(); logActivity(`智能导入知识图谱：${file.name}`); render();
    const rows = modules.map(m => { const sub = leaves.filter(l => l.linkTo === nodes.indexOf(m)); return `<tr><td>${esc(m.name)}</td><td>${sub.length} 个知识点</td><td>${m.resources} 项</td><td>${sub.map(x => esc(x.name)).join('、')}</td></tr>`; }).join('');
    showModal('智能导入结果', `<div class="success-box">${icon('check')}已解析“${esc(file.name)}”（${esc(kind)}），生成 <strong>${nodes.length}</strong> 个图谱节点、<strong>${res}</strong> 项关联资源，可在图谱中继续编辑。</div><div class="table-wrap mt"><table><thead><tr><th>导入模块</th><th>知识点</th><th>关联资源</th><th>生成的叶子知识点</th></tr></thead><tbody>${rows}</tbody></table></div><div class="info-box mt">${icon('spark')}以上节点由文件内容识别生成，可点击节点修改名称、说明与关联资源。</div>`, { size: 'lg', footer: `<button class="btn btn-primary" data-action="close-modal">查看图谱</button>` });
    toast(`导入成功：已生成 ${nodes.length} 个节点、${res} 项关联资源`);
  }, 1400);
}
function graphMarkup(question = false) {
  const s = Demo.state;
  let nodes = currentGraphNodes().concat(s.customNodes);
  if (question) nodes = [{ name: '如何保证证据链完整？', level: 0, x: 50, y: 50 }, { name: '证据如何规范收集？', level: 1, x: 19, y: 24 }, { name: '怎样审查保管过程？', level: 1, x: 80, y: 24 }, { name: '程序瑕疵有何影响？', level: 1, x: 81, y: 76 }, { name: '如何形成相互印证？', level: 1, x: 18, y: 76 }];
  const positions = question ? nodes : nodes.map((n, i) => {
    const p = { ...n };
    if (s.graphForm === 'tree') { const layout = [[50, 18], [18, 47], [40, 47], [62, 47], [83, 47], [7, 79], [23, 79], [37, 79], [52, 79], [67, 79], [83, 79]]; [p.x, p.y] = layout[i] || [50, 80]; }
    if (s.graphForm === 'ring' || s.graphForm === 'flower') { if (i === 0) { p.x = 50; p.y = 48; } else { const a = (i - 1) / (nodes.length - 1) * Math.PI * 2 - Math.PI / 2; p.x = 50 + Math.cos(a) * 39; p.y = 48 + Math.sin(a) * 35; } }
    if (s.graphForm === 'matrix') { p.x = 15 + (i % 4) * 23; p.y = 19 + Math.floor(i / 4) * 30; }
    if (s.graphForm === 'map') { p.x = 10 + (i % 4) * 26; p.y = 17 + ((i * 2) % 4) * 21; }
    if (s.graphForm === 'network') { if (i === 0) { p.x = 50; p.y = 49; } else { const a = i * 2.4; const r = 16 + i * 2; p.x = 50 + Math.cos(a) * Math.min(39, r); p.y = 49 + Math.sin(a) * Math.min(34, r); } }
    return p;
  });
  const lines = positions.slice(1).map((n, i) => {
    const target = question ? positions[0] : n.linkTo !== undefined ? (positions[n.linkTo] || positions[0]) : (s.generatedGraph ? positions[0] : (n.level === 2 ? positions[[1, 1, 1, 4, 3, 2][i] || 0] : positions[0]));
    return `<line x1="${target.x}%" y1="${target.y}%" x2="${n.x}%" y2="${n.y}%"/>`;
  }).join('');
  return `<div class="graph-canvas mode-${question ? 'radial' : s.graphForm} ${s.graphMode === '3d' ? 'mode-3d' : ''}" id="graph-canvas"><svg class="graph-lines" aria-hidden="true">${lines}</svg>${positions.map((n, i) => `<button class="graph-node ${n.level === 0 ? 'root' : `level-${n.level}`} ${question ? 'question' : ''} ${!question && s.selectedNode === i ? 'selected' : ''}" style="left:${n.x}%;top:${n.y}%" data-action="${question ? 'question-node' : 'select-node'}" data-id="${i}">${esc(n.name)}${n.count ? `<span class="node-count">${n.count}</span>` : ''}</button>`).join('')}<div class="graph-tools"><button data-action="graph-zoom" data-value="in" aria-label="放大图谱">＋</button><button data-action="graph-zoom" data-value="out" aria-label="缩小图谱">−</button><button data-action="graph-center">复位</button><button data-action="graph-fullscreen">全屏</button></div><div class="graph-legend"><span><i></i>核心课程</span><span><i></i>知识分类</span><span><i></i>关联节点</span></div></div>`;
}

function knowledgeGraph() {
  const s = Demo.state; const nodes = currentGraphNodes().concat(s.customNodes); const selected = nodes[s.selectedNode] || nodes[0];
  return `<div class="toolbar"><button class="btn btn-primary" data-action="generate-graph">${icon('spark')}AI 生成图谱</button><button class="btn" data-action="graph-source" data-source="chapter">${icon('layers')}章节生成</button><button class="btn" data-action="graph-source" data-source="import">${icon('upload')}智能导入</button><button class="btn" data-action="graph-source" data-source="sync">${icon('refresh')}同步其他课程</button><span class="spacer"></span><span class="badge">${nodes.length} 节点</span><span class="badge badge-primary">${currentGraphResourceCount()} 已关联资源</span></div><div class="flex-between mb" style="flex-wrap:wrap"><div class="subtabs" style="margin:0">${graphForms.map(([id, label]) => `<button class="subtab ${s.graphForm === id ? 'active' : ''}" data-action="graph-form" data-value="${id}">${label}</button>`).join('')}</div>${segmented([['2d', '2D'], ['3d', '3D']], s.graphMode, 'graph-mode')}</div><div class="graph-layout"><div>${graphMarkup()}<div class="flex-between mt"><span class="text-small text-muted">点击节点查看知识点、标签和资源；支持前置 / 后置 / 关联关系。</span><button class="btn btn-sm" data-action="beautify-graph">${icon('spark')}AI 图谱美化</button></div></div><aside class="card node-panel"><div class="flex-between"><span class="badge badge-primary">知识点详情</span><button class="icon-btn" data-action="add-node" aria-label="新增知识点">${icon('plus')}</button></div><h3 class="mt">${esc(selected.name)}</h3><div class="node-description">${esc(selected.desc || '自定义课程知识点，支持关联前置知识和教学资源。')}</div><div class="tag-list">${(selected.tags || ['自定义']).map(t => badge(t, t === '重点' || t === '难点' ? 'warn' : '')).join('')}</div><div class="form-field"><label>知识分类</label><select><option>程序性知识</option><option>概念性知识</option><option>事实性知识</option><option>元认知知识</option></select></div><div class="form-field mt"><label>节点关系</label><select><option>前置关系</option><option>后置关系</option><option>关联关系</option><option>＋ 自定义关系</option></select></div><div class="mt"><div class="flex-between mb"><strong class="text-small">关联教学资源</strong><span class="text-small text-muted">${selected.resources || 0} 项</span></div><div class="resource-item">${icon('video')}<span>知识点微课<small class="table-sub">08:35 · MP4</small></span></div><div class="resource-item">${icon('file')}<span>课程讲义与案例<small class="table-sub">PDF · 教案</small></span></div>${s.linkedResources.filter(x => x.node === s.selectedNode).map(x => `<div class="resource-item">${icon('check')}<span>${esc(x.name)}<small class="table-sub">刚刚关联</small></span></div>`).join('')}<button class="btn btn-soft" style="width:100%" data-action="link-resource">${icon('link')}关联资源</button></div><div class="flex mt"><button class="btn btn-sm" data-action="edit-node">${icon('edit')}编辑</button><button class="btn btn-sm" data-action="cross-course">${icon('graph')}跨课关联</button></div></aside></div>`;
}

function questionGraph() {
  const s = Demo.state;
  const questions = ['证据如何规范收集？', '怎样审查保管过程？', '程序瑕疵有何影响？', '如何形成相互印证？'];
  return `<div class="toolbar"><span class="badge badge-primary">三层问题体系</span><select><option>内容组：第三章 犯罪现场勘查</option><option>内容组：第四章 证据与证明</option></select><span class="spacer"></span><span class="text-small text-muted">探索模式 · 连接问题，构建知识网络</span><button class="btn btn-sm" data-action="reset-question">${icon('refresh')}重新探索</button></div><div class="grid-2"><div>${graphMarkup(true)}</div><div class="card"><div class="card-head"><div><h2>核心问题探索</h2><p>如何保证证据链完整？</p></div><span class="ai-label">学生自评</span></div><div class="card-body"><p class="text-small text-muted mb">选择你认为与核心问题直接相关的子问题，再提交与标准答案对比。</p><div class="question-options">${questions.map((q, i) => `<button class="question-option ${s.questionLinks.includes(i) ? 'selected connected' : ''}" data-action="toggle-question" data-id="${i}"><input type="checkbox" tabindex="-1" ${s.questionLinks.includes(i) ? 'checked' : ''} aria-label="选择${q}">${q}</button>`).join('')}</div><button class="btn btn-primary mt" style="width:100%" data-action="submit-question">提交并对比标准答案</button>${s.questionSubmitted ? `<div class="answer-compare mt"><div class="answer-box"><h4>我的问题网络（${s.questionLinks.length} 个关联）</h4><p>${s.questionLinks.length ? s.questionLinks.map(i => questions[i]).join('；') : '尚未关联子问题'}</p></div><div class="answer-box"><h4>标准答案 · 4 个关联</h4><p>证据规范收集、保管过程审查、程序瑕疵影响、证据相互印证均是保证证据链完整的重要维度。</p></div></div><div class="${s.questionLinks.length === 4 ? 'success-box' : 'warning-box'} mt">${icon('info')}${s.questionLinks.length === 4 ? '问题网络完整，四个维度均已覆盖。' : '还有可探索的关联维度，建议结合课程知识图谱继续思考。'}</div>` : ''}</div></div></div>`;
}

function abilityGraph() {
  const s = Demo.state; const role = s.abilityRole;
  return `<div class="toolbar"><span class="badge badge-primary">项目 ID：XM-XC-001</span><span class="text-small text-muted">已根据项目 ID 拉取任务引擎的分组与任务点</span><span class="spacer"></span><span class="text-small text-muted">当前身份</span>${badge(role === 'student' ? '学生端' : '教师端', 'primary')}</div><div class="card"><div class="card-head"><div><h2>岗位—能力—项目—任务—任务点</h2><p>五层图谱联动 · 点击后三层任意节点跳转至对应${role === 'teacher' ? '编辑' : '学习'}页面</p></div><button class="btn btn-sm" data-action="ability-import">${icon('upload')}批量导入</button></div><div class="card-body"><div class="ability-flow"><div class="ability-column"><div class="ability-column-title">第一层 · 岗位</div><button class="ability-node root" data-action="ability-info" data-name="刑事侦查岗位"><strong>刑事侦查岗位</strong><small>依法规范办理刑事案件</small></button></div><span class="ability-arrow">${icon('arrow')}</span><div class="ability-column"><div class="ability-column-title">第二层 · 岗位能力</div><button class="ability-node" data-action="ability-info" data-name="现场勘查与证据审查"><strong>现场勘查与证据审查</strong><small>勘查实施 · 证据意识</small></button></div><span class="ability-arrow">${icon('arrow')}</span><div class="ability-column"><div class="ability-column-title">第三层 · 项目</div><button class="ability-node project" data-action="ability-jump" data-kind="project"><strong>犯罪现场勘查项目</strong><small>XM-XC-001 · 点击跳转${icon('right')}</small></button></div><span class="ability-arrow">${icon('arrow')}</span><div class="ability-column"><div class="ability-column-title">第四层 · 任务</div><button class="ability-node task" data-action="ability-jump" data-kind="task"><strong>现场保护与勘验</strong><small>任务分组 01 · 点击跳转${icon('right')}</small></button></div><span class="ability-arrow">${icon('arrow')}</span><div class="ability-column"><div class="ability-column-title">第五层 · 任务点</div><button class="ability-node point" data-action="ability-jump" data-kind="point"><strong>勘查程序规范自测</strong><small>测验任务点 · 点击跳转${icon('right')}</small></button></div></div><div class="info-box">${icon('link')}<span>图谱与任务引擎数据已打通。项目 → 任务列表${role === 'teacher' ? '编辑' : '学习'}页；任务 → 项目${role === 'teacher' ? '编辑' : '分组学习'}页；任务点 → 任务点${role === 'teacher' ? '编辑' : '学习'}界面。</span></div><div class="flex mt"><button class="btn btn-sm" data-action="edit-ability">${icon('edit')}编辑层级类别</button><button class="btn btn-sm" data-action="download" data-filename="岗位能力图谱.csv" data-content="岗位,岗位能力,项目ID,项目名称,任务,任务点\n刑事侦查岗位,现场勘查与证据审查,XM-XC-001,犯罪现场勘查项目,现场保护与勘验,勘查程序规范自测">${icon('download')}导出图谱</button><span class="text-small text-muted">支持五层节点增删改与关系调整</span></div></div></div>`;
}

function otherGraph(type) {
  const content = {
    ideology: ['课程思政图谱', '以知识点为花苞、思政元素为花朵，将法治意识、职业伦理与证据规范自然融入课程。', [['忠诚法治', '规范执法与程序意识', '现场保护 · 证据审查'], ['客观严谨', '尊重事实与科学求证', '实地勘验 · 检验鉴定'], ['为民服务', '保障权益与责任意识', '现场访问 · 案件办理']]],
    objective: ['课程目标图谱', '知识、能力、素养、思政四维目标，支撑人才培养要求与课程评价。', [['知识目标', '掌握侦查基本理论', '关联 32 个知识点'], ['能力目标', '规范开展现场勘查', '关联 28 个知识点'], ['素养目标', '形成证据链思维', '关联 21 个知识点'], ['思政目标', '强化法治与责任', '关联 15 个知识点']]],
    group: ['智慧课程群', '跨课程知识聚合，形成横向融通、纵向贯通的专业知识链条。', courses.slice(0, 6).map((c, i) => [c.name, `${18 + i * 3} 个关联知识点`, `${32 + i * 11} 项资源`])]
  }[type];
  return `<div class="toolbar"><span class="badge badge-primary">${type === 'group' ? '课程群门户' : '多维图谱'}</span><span class="text-small text-muted">${content[1]}</span><span class="spacer"></span><button class="btn btn-sm" data-action="generic-save">${icon('plus')}自定义图谱</button></div><div class="grid-3">${content[2].map(([name, desc, count], i) => `<article class="card"><div class="card-body" style="padding-top:20px"><div class="kb-icon">${icon(type === 'objective' ? 'target' : type === 'group' ? 'book' : 'flower')}</div><h3 class="mt">${name}</h3><p class="text-small text-muted" style="margin:9px 0 15px">${desc}</p><div class="flex-between"><span class="badge">${count}</span><button class="btn btn-sm" data-action="other-graph-open" data-name="${name}">查看关联${icon('right')}</button></div></div></article>`).join('')}</div>${type === 'objective' ? `<div class="card mt"><div class="card-head"><h2>目标关联知识点数量</h2><button class="btn btn-sm" data-action="show-objective-table">数据表</button></div><div class="card-body">${barChart([['知识目标', 88], ['能力目标', 76], ['素养目标', 66], ['思政目标', 54]], '关联覆盖率')}</div></div>` : ''}${type === 'group' ? `<div class="stat-grid mt">${stat('课程群课程', '6', '门', '侦查学院专业课程', 'book')}${stat('知识图谱', '6', '套', '跨课知识点已关联', 'graph')}${stat('知识点总数', '386', '个', '虚构建设数据', 'layers')}${stat('教学资源', '412', '项', '视频 · 文档 · 题目 · 其他', 'folder')}</div>` : ''}`;
}

Demo.views.graphs = {
  render() {
    const tab = Demo.state.tab;
    let body = '';
    if (tab === 'knowledge') body = knowledgeGraph();
    if (tab === 'question') body = questionGraph();
    if (tab === 'ability') body = abilityGraph();
    if (['ideology', 'objective', 'group'].includes(tab)) body = otherGraph(tab);
    return pageHead('COURSE KNOWLEDGE GRAPH', '课程图谱', `${currentCourse().name} · 构建多维知识网络，让课程目标、内容与能力精准连接`, `<button class="btn" data-action="graph-import">${icon('upload')}导入 / 导出</button><button class="btn btn-primary" data-action="add-node">${icon('plus')}新增知识点</button>`) + tabs([['knowledge', '知识图谱'], ['question', '问题图谱'], ['ability', '岗位能力图谱'], ['ideology', '课程思政'], ['objective', '目标图谱'], ['group', '智慧课程群']], tab) + `<div class="mb"><span class="badge badge-warn">● 功能项 ${tab === 'ability' ? '02' : '01'}</span> <span class="text-small text-muted">${tab === 'ability' ? '岗位能力图谱与任务引擎无缝跳转' : 'AI 生成 · 多形态编辑 · 资源关联 · 探索自评'}</span></div>` + body;
  }
};

Object.assign(Demo.actions, {
  'generate-graph': () => { showModal('AI 生成课程知识图谱', `<div class="form-field"><label>生成依据</label><select><option>当前网络课程 · 8 章 36 个资源</option><option>课程大纲与教学设计</option></select></div><div class="info-box mt">${icon('spark')}AI 将解析课程章节，提取知识点、层级关系与标签，并自动关联已有资源。生成后可人工编辑。</div><div id="graph-generating" class="mt"></div>`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="run-graph-generation">开始生成</button>` }); },
  'run-graph-generation': () => { $('#graph-generating').innerHTML = loading('正在解析课程内容并构建图谱…', ['章节解析', '知识提取', '关系构建', '资源关联']); $('.modal-foot .btn-primary').disabled = true; later(() => { Demo.state.generatedGraph = createGeneratedGraph(); Demo.state.graphGenerated = true; Demo.state.selectedNode = 0; const nodes = currentGraphNodes(); const res = nodes.reduce((sum, n) => sum + (n.resources || 0), 0); closeModal(); logActivity('AI 生成知识图谱并完成资源关联'); render(); toast(`已生成知识图谱：${nodes.length} 个节点、${res} 项关联资源`); }, 1200); },
  'graph-source': el => { const type = el.dataset.source; const content = type === 'chapter' ? `<div class="form-field"><label>选择课程章节</label><label class="check-row"><input type="checkbox" checked>第一章 侦查学基础（8 个资源）</label><label class="check-row"><input type="checkbox" checked>第三章 犯罪现场勘查（18 个资源）</label><label class="check-row"><input type="checkbox" checked>第四章 证据与证明（14 个资源）</label></div>` : type === 'sync' ? `<div class="form-field"><label>选择来源课程</label><select><option>刑事案件侦查 · 已建图谱</option><option>侦查讯问 · 已建图谱</option></select></div><div class="check-grid mt"><label class="check-row"><input type="radio" name="sync" checked>全量同步</label><label class="check-row"><input type="radio" name="sync">部分选择同步</label></div>` : `<div class="form-field"><label>选择导入方式</label><select id="import-kind"><option>课程大纲 / 教材 / PPT 智能识别</option><option>XMind / MindManager / 亿图脑图</option><option>Excel 知识点批量导入</option></select></div><div class="form-field mt"><label>上传文件</label><div class="import-drop" id="import-drop"><div class="import-drop-main">${icon('upload')}<span><strong>点击选择文件</strong>，或将文件拖拽到此处</span><small class="text-muted">支持 .doc / .docx / .ppt / .pptx / .pdf / .xmind / .mm / .xlsx，单文件不超过 50 MB</small></div><input id="demo-file" type="file" accept=".doc,.docx,.ppt,.pptx,.pdf,.xmind,.mm,.eddx,.xlsx" aria-label="选择要导入的图谱文件"></div><div id="import-file-state" class="import-file-state"></div><div class="info-box mt">${icon('spark')}上传后系统将自动识别章节、知识点与层级关系，并生成可编辑的图谱节点与关联资源。</div>`; showModal({ chapter: '课程章节一键生成图谱', sync: '同步其他课程知识图谱', import: '智能导入知识图谱' }[type], content, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="confirm-graph-source" data-source="${type}">${type === 'import' ? '开始导入' : `确认${type === 'sync' ? '同步' : '生成'}`}</button>`, after: type === 'import' ? () => bindImportFile() : null }); },
  'confirm-graph-source': el => { const type = el.dataset.source; if (type === 'import') { const input = $('#demo-file'); const file = input?.files?.[0]; if (!file) { toast('请先选择要上传的文件', 'info'); return; } runGraphImport(file, input); return; } closeModal(); Demo.state.graphGenerated = true; Demo.state.linkedResources.push({ node: 0, name: type === 'chapter' ? '章节自动关联资源' : '跨课程同步资源' }); render(); toast(type === 'chapter' ? '章节已转换为图谱，并自动关联 18 项资源' : '课程图谱已同步，可在节点中继续编辑'); },
  'graph-form': el => { Demo.state.graphForm = el.dataset.value; if (el.dataset.value === '3d') Demo.state.graphMode = '3d'; render(); },
  'graph-mode': el => { Demo.state.graphMode = el.dataset.value; if (el.dataset.value === '3d') Demo.state.graphForm = '3d'; else if (Demo.state.graphForm === '3d') Demo.state.graphForm = 'radial'; render(); },
  'select-node': el => { Demo.state.selectedNode = Number(el.dataset.id); render(); },
  'add-node': () => showModal('新增知识点', `<div class="form-grid"><div class="form-field full"><label><span class="required">*</span>知识点名称</label><input id="new-node-name" placeholder="例如：勘查笔录制作" maxlength="30"></div><div class="form-field"><label>所属分类</label><select id="new-node-parent"><option>犯罪现场勘查</option><option>侦查措施</option><option>证据与证明</option></select></div><div class="form-field"><label>认知维度</label><select><option>程序性</option><option>概念性</option><option>事实性</option><option>元认知</option></select></div><div class="form-field full"><label>知识点说明</label><textarea id="new-node-desc" rows="3" placeholder="描述学习目标与知识内容"></textarea></div><div class="form-field full"><label>标签（可多选）</label><div class="check-grid"><label class="check-row"><input type="checkbox" checked>重点</label><label class="check-row"><input type="checkbox">难点</label><label class="check-row"><input type="checkbox">考点</label><label class="check-row"><input type="checkbox">课程思政</label></div></div></div>`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="save-node">保存知识点</button>` }),
  'save-node': () => { const name = val('new-node-name').trim(); if (!name) { toast('请输入知识点名称', 'info'); return; } Demo.state.customNodes.push({ name, level: 2, x: 44 + Demo.state.customNodes.length * 6, y: 72, count: '0 项资源', desc: val('new-node-desc').trim() || '自定义课程知识点，可继续编辑教学目标与关联资源。', tags: ['重点'], resources: 0 }); Demo.state.selectedNode = currentGraphNodes().length + Demo.state.customNodes.length - 1; closeModal(); render(); toast(`知识点“${name}”已添加`); },
  'edit-node': () => { const node = currentGraphNodes().concat(Demo.state.customNodes)[Demo.state.selectedNode]; showModal('编辑知识点', `<div class="form-field"><label>知识点名称</label><input id="edit-node-name" value="${esc(node.name)}"></div><div class="form-field mt"><label>知识点说明</label><textarea id="edit-node-desc" rows="4">${esc(node.desc || '')}</textarea></div><div class="info-box mt">${icon('info')}可调整前置、后置、关联及自定义关系，并标记多个标签。</div>`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="save-edit-node">保存修改</button>` }); },
  'save-edit-node': () => { const base = currentGraphNodes(); const nodes = base.concat(Demo.state.customNodes); const i = Demo.state.selectedNode; const name = val('edit-node-name').trim(); if (!name) { toast('名称不能为空', 'info'); return; } const updated = { ...nodes[i], name, desc: val('edit-node-desc') }; if (i < base.length) base[i] = updated; else Demo.state.customNodes[i - base.length] = updated; closeModal(); render(); toast('知识点已更新'); },
  'link-resource': () => { const node = currentGraphNodes().concat(Demo.state.customNodes)[Demo.state.selectedNode]; showModal('关联课程资源', `<p class="text-small text-muted mb">为“${esc(node.name)}”选择资源，支持本地上传、云盘、网络链接、在线资源与课程资料。</p>${['知识点微课：现场勘查规范', '教学案例：证据保管链审查', '章节测验：程序规范自测'].map((r, i) => `<label class="resource-item"><input type="radio" name="resource" value="${r}" ${i === 0 ? 'checked' : ''}><span>${r}<small class="table-sub">${['视频 · 08:35', 'PDF · 教学案例', '题目 · 5 道'][i]}</small></span></label>`).join('')}`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="confirm-resource">确认关联</button>` }); },
  'confirm-resource': () => { const name = $('input[name=resource]:checked')?.value; if (!name) return; Demo.state.linkedResources.push({ node: Demo.state.selectedNode, name }); closeModal(); render(); toast('资源已关联到当前知识点'); },
  'beautify-graph': () => showModal('AI 图谱美化', `<div class="form-field"><label>输入美化提示词</label><textarea id="beautify-prompt" rows="3">使用清爽的绿色系，突出核心课程和重点难点，保持知识层级清晰。</textarea></div><div class="info-box mt">${icon('spark')}仅调整图谱样式，不改变知识内容和关联关系。</div>`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="apply-beautify">一键美化</button>` }),
  'apply-beautify': () => { Demo.state.graphForm = 'flower'; closeModal(); render(); toast('已按提示词切换清爽的思政花朵样式'); },
  'graph-zoom': el => { const canvas = $('#graph-canvas'); const scale = Number(canvas.dataset.scale || 1) + (el.dataset.value === 'in' ? .1 : -.1); canvas.dataset.scale = Math.max(.7, Math.min(1.4, scale)); $$('.graph-node', canvas).forEach(n => n.style.scale = canvas.dataset.scale); },
  'graph-center': () => { $$('.graph-node').forEach(n => n.style.scale = 1); $('#graph-canvas').dataset.scale = 1; },
  'graph-fullscreen': () => { const canvas = $('#graph-canvas'); if (canvas.requestFullscreen) canvas.requestFullscreen().catch(() => toast('当前浏览器不支持全屏，请使用浏览器全屏', 'info')); else toast('请使用浏览器全屏查看', 'info'); },
  'question-node': el => { const i = Number(el.dataset.id) - 1; if (i >= 0) Demo.actions['toggle-question']({ dataset: { id: i } }); else toast('核心问题：请选择下方子问题建立关联', 'info'); },
  'toggle-question': el => { const i = Number(el.dataset.id); const s = Demo.state; s.questionLinks = s.questionLinks.includes(i) ? s.questionLinks.filter(x => x !== i) : [...s.questionLinks, i]; s.questionSubmitted = false; render(); },
  'submit-question': () => { Demo.state.questionSubmitted = true; render(); toast('已生成我的问题网络与标准答案对比'); },
  'reset-question': () => { Demo.state.questionLinks = []; Demo.state.questionSubmitted = false; render(); },
  'ability-jump': el => { const kind = el.dataset.kind; const student = Demo.state.abilityRole === 'student'; const titles = { project: student ? '项目任务列表 · 学习页' : '项目任务列表 · 编辑页', task: student ? '任务分组 · 学习界面' : '犯罪现场勘查项目 · 编辑页', point: student ? '任务点 · 学习界面' : '任务点 · 编辑界面' }; if (kind === 'project') { navigate('tasks', student ? 'learn' : 'design'); toast('已从岗位能力图谱的项目节点跳转'); } else showModal(titles[kind], `<div class="breadcrumb">课程图谱 / 岗位能力图谱 / <b>${kind === 'task' ? '任务节点' : '任务点节点'}</b></div><div class="card" style="box-shadow:none"><div class="card-body" style="padding-top:20px"><span class="badge badge-primary">项目 ID：XM-XC-001</span><h2 class="mt">${kind === 'task' ? '现场保护与勘验' : '勘查程序规范自测'}</h2><p class="text-small text-muted mt">${kind === 'task' ? '任务分组 01 · 组间闯关达到 80% 后解锁下一组。' : '测验任务点 · 5 道试题 · 正确率达到 80% 视为完成。'}</p>${student ? `<button class="btn btn-primary mt" data-action="ability-start-learning">进入学习${icon('arrow')}</button>` : `<div class="form-field mt"><label>${kind === 'task' ? '任务介绍' : '任务点设置'}</label><textarea rows="3">${kind === 'task' ? '掌握现场保护与勘验程序，能够规范记录证据来源。' : '完成条件：提交测验；达标条件：得分不低于 80 分。'}</textarea></div>`}</div></div>`, { footer: `<button class="btn" data-action="close-modal">关闭</button>${student ? '' : `<button class="btn btn-primary" data-action="save-task-node">保存${kind === 'task' ? '任务' : '任务点'}</button>`}` }); },
  'ability-start-learning': () => navigate('tasks', 'learn'),
  'save-task-node': () => { closeModal(); toast('任务节点设置已保存'); },
  'ability-info': el => toast(`${el.dataset.name}：支持节点编辑、关系调整与属性配置`, 'info'),
  'ability-import': () => showModal('岗位能力图谱批量导入', `<div class="help-steps"><div class="help-step"><div><strong>下载任务引擎项目列表</strong><p>Excel 模板包含项目名称与项目 ID。</p></div></div><div class="help-step"><div><strong>填写岗位与岗位能力</strong><p>关联项目 ID，系统自动拉取任务分组和任务点。</p></div></div><div class="help-step"><div><strong>生成五层图谱</strong><p>项目 → 任务 → 任务点关系可继续编辑。</p></div></div></div><div class="form-field mt"><label>选择填写好的 Excel（不读取文件）</label><input id="ability-file" type="file" accept=".xlsx,.xls"></div>`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="confirm-ability-import">模拟导入</button>` }),
  'confirm-ability-import': () => { closeModal(); toast('已根据项目 ID 模拟生成完整五层图谱'); },
  'edit-ability': () => toast('已进入层级编辑模式；可点击各层节点查看说明', 'info'),
  'graph-import': () => showModal('图谱导入与导出', `<div class="grid-2"><button class="quick-item" data-action="graph-source" data-source="import">${icon('upload')}<span><strong>智能导入</strong><small>大纲 · 教材 · PPT · 脑图</small></span></button><button class="quick-item" data-action="export-graph">${icon('download')}<span><strong>导出 Excel</strong><small>节点 · 标签 · 认知维度 · 关系</small></span></button></div>`),
  'export-graph': () => { closeModal(); downloadText('课程知识图谱.csv', '知识点名称,标签,认知维度,分类属性,教学目标,知识点说明\n' + currentGraphNodes().concat(Demo.state.customNodes).map(n => `${n.name},${(n.tags || []).join('/')},程序性,课程知识,掌握${n.name},${n.desc || ''}`).join('\n')); },
  'cross-course': () => showModal('跨课知识点关联', `<div class="form-field"><label>目标课程</label><select><option>刑事案件侦查</option><option>刑事诉讼法</option><option>公安情报学</option></select></div><div class="form-field mt"><label>关联知识点</label><select><option>证据收集与固定</option><option>犯罪现场保护</option><option>侦查协作机制</option></select></div><div class="info-box mt">${icon('link')}关联后可展示专业课程群知识关系，学生可跳转至相关微课学习。</div>`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="save-cross-course">建立关联</button>` }),
  'save-cross-course': () => { closeModal(); toast('跨课程知识点已关联，可跳转至微课学习'); },
  'generic-save': () => toast('自定义图谱样式与内容已保存'),
  'other-graph-open': el => { Demo.state.tab = 'knowledge'; Demo.state.selectedNode = 0; render(); toast(`正在查看“${el.dataset.name}”关联的知识点`); },
  'show-objective-table': () => showModal('课程目标数据表', `<table><thead><tr><th>目标名称</th><th>关联覆盖率</th><th>目标标签</th></tr></thead><tbody><tr><td>知识目标</td><td>88%</td><td>知识</td></tr><tr><td>能力目标</td><td>76%</td><td>能力</td></tr><tr><td>素养目标</td><td>66%</td><td>素养</td></tr><tr><td>思政目标</td><td>54%</td><td>思政</td></tr></tbody></table>`)
});
