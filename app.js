'use strict';

/* 离线应用：不发送网络请求，不调用摄像头，不读取真实文件。 */
const Demo = window.Demo = {
  views: {},
  actions: {},
  timers: [],
  currentAfter: null,
  state: {
    loggedIn: false, role: 'teacher', course: 0, page: 'home', tab: 'knowledge',
    graphForm: 'radial', graphMode: '2d', selectedNode: 0, graphGenerated: false, generatedGraph: null,
    customNodes: [], linkedResources: [], questionLinks: [], questionSubmitted: false,
    abilityRole: 'teacher', videoStart: 0, videoEnd: 5, videoDuration: 5, videoPlaying: false, videoReplaced: false, clipSegments: [],
    captureFailure: 'continue', captures: [{ event: '进入课程', result: '识别通过', time: '09:00:12', name: '示例学生' }],
    richResources: ['video'], richDrafts: [], activeRichDraftId: null, activeRichDraftHtml: null, ebookStart: 12, ebookEnd: 28, examCount: 3, examRepeat: 0,
    examCode: '826415', examCreated: false, gradeSubmitted: false, peerTeacher: 50, peerStudent: 30,
    modelType: 'text', modelCreated: false, modelRotation: 0, modelZoom: 1, modelBackground: 0,
    hotspot: 0, hotspotAuto: false, hotspotNames: ['现场保护', '痕迹发现', '物证提取'], hotspotDescription: '进入现场后首先划定保护区域，避免无关人员破坏原始状态。',
    kbType: 'unit', kbSync: false, kbSubscriptions: [], kbSlice: 0, kbSubject: 'all', kbPage: 1,
    kbSlices: [
      { title: '现场勘查的基本程序', text: '现场勘查应当按照先观察、后记录、再提取的顺序组织。', edited: false },
      { title: '证据关联与审查', text: '对物证的审查应结合来源、保管过程及检验结果综合判断。', edited: false },
      { title: '常见知识问答', text: '课程问答库包含常见问题、重点难点问题和拓展问题。', edited: false }
    ],
    assistantMessages: [{ role: 'ai', text: '同学你好，我是本课程的 AI 助教。你可以询问课程概念、学习路径或相关资源，我会标注参考依据。', source: '刑事侦查学 · 课程专属知识库' }], assistantThinking: false,
    hallMaterial: false, hallTemplate: '现代展厅', hallVoice: '沉稳讲解', hallZone: 'intro', hallTour: false, hallStep: 0, hallDeployed: false,
    checkLibraries: ['all', 'law'], checkText: '现场勘查是侦查活动的重要起点，应当依法全面、客观、及时地收集证据。勘查过程中需要保护现场，规范记录物证的来源和状态，保持证据保管链的完整。', checkDone: false, checkResult: null,
    readerChapter: 0, readerView: 'summary', readerMessages: [], readerThinking: false, readerWord: '', readerTestChapter: 0,
    practiceCreated: false, practiceRole: '现场勘查员', practiceMessages: [], practiceThinking: false, practiceTalking: false, practiceFocus: '', practiceAngle: 0, practiceDone: false,
    chainName: '侦查证据研究', chainType: '个人星链', chainDocuments: [
      { id: 0, title: '数字时代侦查证据审查的机制研究', author: '示例作者 · 公安学研究（虚构文献）', selected: true },
      { id: 1, title: '现场勘查规范化与证据链完整性', author: '示例作者 · 法学实践（虚构文献）', selected: true },
      { id: 2, title: '人工智能辅助警务教学模式探索', author: '示例作者 · 教育数字化研究（虚构文献）', selected: false }
    ], researchMessages: [], researchThinking: false, researchProduct: null,
    taskPublished: false, publishedTasks: [], taskOptional: true, advanced: true, groupGate: 80, taskAdded: false,
    taskProgress: 0, taskScore: 0, taskBranch: '', taskAnswers: {}, taskCompleted: [],
    analyticsScope: '2026 春季学期', analyticsClass: '侦查学 2401 班', analyticsFactor: 1, reminded: [], analyticsTab: 'board',
    classroomActivity: '签到', mobileMode: '图谱', studentCourseTab: '学习任务', classroomLive: null, classroomRecords: [], classroomTool: '',
    auditFilter: 'all', auditItems: [
      { id: 1, name: '第三章 AI 教案', tag: 'AI 生成', status: '待教师审核', note: '内容完整，敏感词检测未命中，需教师确认教学目标表述。' },
      { id: 2, name: '知识点微课讲义', tag: '人工创建', status: '已发布', note: '已通过人工校验，保留来源标识。' },
      { id: 3, name: 'AI 生成课件：现场保护', tag: 'AI 生成', status: '待教师审核', note: '含 2 处 AI 生成案例，建议核对案例来源。' },
      { id: 4, name: '章节测验题（5 题）', tag: 'AI 生成', status: '需修改', note: '第 4 题选项表述可能有歧义，建议修订后重新提交。' },
      { id: 5, name: '侦查学 2401 班学习提醒文案', tag: 'AI 生成', status: '已通过', note: '教师已审核通过，AI 标识继续保留。' }
    ],
    activityLog: [
      { text: '完成「犯罪现场勘查」知识图谱资源关联', time: '今天 09:32' },
      { text: '发布第三章节知识点微课', time: '昨天 16:20' },
      { text: '完成侦查学 2401 班作业批阅', time: '昨天 14:05' },
      { text: '更新课程专属 AI 问答库', time: '周一 10:40' }
    ]
  }
};
const SESSION_KEY = 'yncpc-smart-demo-session';
function sessionStore() { try { const t = '__yncpc_probe__'; sessionStorage.setItem(t, '1'); sessionStorage.removeItem(t); return sessionStorage; } catch (e) { try { return localStorage; } catch (e2) { return null; } } }
function saveSession() { try { const store = sessionStore(); if (store) store.setItem(SESSION_KEY, JSON.stringify(Demo.state)); } catch (e) {} }
function loadSession() { try { const store = sessionStore(); if (!store) return false; const raw = store.getItem(SESSION_KEY); if (!raw) return false; const saved = JSON.parse(raw); if (saved && typeof saved === 'object') { Demo.state = Object.assign(Demo.state, saved); return true; } } catch (e) {} return false; }
function clearSession() { try { const store = sessionStore(); if (store) store.removeItem(SESSION_KEY); } catch (e) {} }
Demo.saveSession = saveSession; Demo.loadSession = loadSession; Demo.clearSession = clearSession;

const courses = [
  ['刑事侦查学', '侦查学院'], ['侦查讯问', '侦查学院'], ['刑事案件侦查', '侦查学院'],
  ['资金分析与鉴定', '侦查学院'], ['涉企犯罪案件侦查', '侦查学院'], ['食药环犯罪案件侦查与取证技术', '侦查学院'],
  ['公共安全应急管理', '治安学院'], ['社区警务', '治安学院'], ['安检与防排爆技术', '治安学院'], ['治安安检查处', '治安学院'],
  ['公安情报学', '反恐学院'], ['易制毒化学品识别与检验', '禁毒学院'],
  ['刑法', '法学院'], ['刑事诉讼法', '法学院'], ['行政法与行政诉讼法', '法学院']
].map(([name, college], index) => ({ name, college, id: `YNPC-${String(index + 1).padStart(3, '0')}` }));

const navItems = [
  { id: 'home', label: '课程工作台', student: '学习首页', icon: 'home' },
  { id: 'graphs', label: '课程图谱', student: '图谱学习', icon: 'graph', badge: '8+' },
  { id: 'resources', label: '资源中心', student: '课程资源', icon: 'video' },
  { id: 'ai', label: 'AI 工作台', student: 'AI 学习助手', icon: 'spark' },
  { id: 'tasks', label: '任务引擎', student: '任务闯关', icon: 'task' },
  { id: 'practice', label: 'AI 实践空间', student: '沉浸式实践', icon: 'cube', badge: '3D' },
  { id: 'research', label: 'AI 科研助手', student: '知识星链', icon: 'research' },
  { id: 'classroom', label: '多端课堂', student: '移动学习', icon: 'screen' },
  { id: 'analytics', label: '学情治理', student: '我的学情', icon: 'chart' }
];

const demoItems = [
  { n: 1, title: '知识图谱构建与多形态编辑', desc: 'AI 生成 · 8 种形态 · 问题探索', page: 'graphs', tab: 'knowledge' },
  { n: 2, title: '岗位能力图谱与任务引擎联动', desc: '五层图谱 · 双端无缝跳转', page: 'graphs', tab: 'ability' },
  { n: 3, title: '视频虚拟剪辑', desc: '起止点剪辑 · 替换保留记录', page: 'resources', tab: 'video' },
  { n: 4, title: '人脸识别抓拍', desc: '多场景配置 · 失败策略 · 记录', page: 'resources', tab: 'capture' },
  { n: 5, title: '富媒体课程制作', desc: '电子书 · PPT · 图文混排', page: 'resources', tab: 'rich' },
  { n: 6, title: '自动随机组卷', desc: '多套试卷 · 监考 · 在线批阅', page: 'resources', tab: 'exam' },
  { n: 7, title: 'AI 生成 3D 模型与知识热点', desc: '文生/图生 · 热点编辑 · 嵌入课程', page: 'resources', tab: 'model' },
  { n: 8, title: '课程专属 AI 知识库建设', desc: '增量同步 · 知识切片 · 公共订阅', page: 'ai', tab: 'knowledge' },
  { n: 9, title: '课程虚拟展厅', desc: 'AI 素材 · 自动导览 · 门户部署', page: 'ai', tab: 'hall' },
  { n: 10, title: '作业智能查重', desc: '多比对库 · 相似片段 · 检测报告', page: 'ai', tab: 'check' },
  { n: 11, title: '文献阅读', desc: '问答 · 词云 · 摘要 · 脑图 · 试题', page: 'ai', tab: 'reader' },
  { n: 12, title: 'AI 实践空间 3D 交互与评价', desc: '场景生成 · 角色对话 · 智能评价', page: 'practice', tab: 'scene' },
  { n: 13, title: '知识星链与文献深度管理', desc: '文献管理 · 星链问答 · 成果生成', page: 'research', tab: 'chain' },
  { n: 14, title: '任务闯关与分层教学', desc: '组间闯关 · 选学 · 高阶分层', page: 'tasks', tab: 'design' }
];

const iconPaths = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
  graph: '<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="12" cy="18" r="2.5"/><circle cx="19" cy="14" r="2"/><path d="m7.4 6.8 9.1-1M6.5 8.2l4.3 7.4m6.1-8.4.1 5M14.5 17l3-1.8"/>',
  video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3M8 9l4 3-4 3Z"/>',
  spark: '<path d="m12 3 2.2 6.3L21 12l-6.8 2.7L12 21l-2.2-6.3L3 12l6.8-2.7ZM20 2v4m-2-2h4"/>',
  task: '<rect x="5" y="3" width="15" height="18" rx="2"/><path d="M9 3v3h6V3M8 10h7m-7 4h4m-5 4 2 2 4-4"/>',
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5M12 12 3 7m9 5v10M7.5 4.5l9 5"/>',
  research: '<path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0 0 4h13M7 7h8M7 11h5"/>',
  screen: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4m-3-9 3 2-3 2"/>',
  chart: '<path d="M3 3v18h18M7 16v-5m5 5V7m5 9V4"/>',
  shield: '<path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6Z"/><path d="m8 12 3 3 5-6"/>',
  book: '<path d="M12 5v16M3 3h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v16h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3Z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', down: '<path d="m6 9 6 6 6-6"/>', bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>', right: '<path d="m9 5 7 7-7 7"/>',
  check: '<path d="m5 12 4 4L19 6"/>', close: '<path d="m6 6 12 12M6 18 18 6"/>',
  edit: '<path d="m15 4 5 5M4 20l4-1L21 6a2 2 0 0 0-3-3L5 16ZM13 20h8"/>',
  upload: '<path d="M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6"/>', download: '<path d="M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5"/>',
  link: '<path d="m10 14 4-4m-6 6-1 1a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m2 2 1-1a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" transform="translate(1 0)"/>',
  file: '<path d="M6 2h8l5 5v15H6ZM14 2v6h5M9 13h6m-6 4h4"/>',
  folder: '<path d="M3 6h7l2 3h9v11H3Z"/>', search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2m1-17a4 4 0 0 1 0 8m1 4a6 6 0 0 1 4 6v3"/>',
  play: '<path d="m8 4 12 8-12 8Z"/>', pause: '<path d="M8 5v14m8-14v14"/>',
  refresh: '<path d="M20 7a9 9 0 1 0 1 8M20 2v6h-6"/>', settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v2"/>',
  certificate: '<circle cx="12" cy="9" r="6"/><path d="m8 14-2 8 6-3 6 3-2-8M9 9l2 2 4-4"/>',
  brain: '<path d="M9 4a4 4 0 0 0-4 4 4 4 0 0 0-2 7 4 4 0 0 0 5 5 4 4 0 0 0 4 2V2a4 4 0 0 0-3 2m6 0a4 4 0 0 1 4 4 4 4 0 0 1 2 7 4 4 0 0 1-5 5 4 4 0 0 1-4 2M7 10h5m0 6h4m0-9h3"/>',
  send: '<path d="m3 3 19 9-19 9 4-9Zm4 9h15"/>', location: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  eye: '<path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8-10-8-10-8Z"/><circle cx="12" cy="12" r="3"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  camera: '<path d="M3 7h4l2-3h6l2 3h4v13H3Z"/><circle cx="12" cy="13" r="4"/>',
  mic: '<rect x="8" y="2" width="8" height="13" rx="4"/><path d="M4 10a8 8 0 0 0 16 0m-8 8v4m-4 0h8"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7Zm-9 10 9 5 9-5M3 17l9 5 9-5"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 8a3 3 0 0 1 6 0c0 3-3 3-3 5m0 4v.1"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  flag: '<path d="M5 22V3c5-3 9 3 15 0v11c-6 3-10-3-15 0"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
  export: '<path d="M14 3h7v7m0-7-9 9M9 3H3v18h18v-6"/>'
};
function icon(name, cls = '') { return `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || iconPaths.file}</svg>`; }
function esc(value) { return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }
function currentCourse() { return courses[Demo.state.course]; }
function $(selector, root = document) { return root.querySelector(selector); }
function $$(selector, root = document) { return [...root.querySelectorAll(selector)]; }
function val(id, fallback = '') { const el = document.getElementById(id); return el ? el.value : fallback; }
function checked(id) { return !!document.getElementById(id)?.checked; }
function later(fn, ms = 700) { const id = setTimeout(fn, ms); Demo.timers.push(id); return id; }
function toast(message, type = 'success') { const el = document.createElement('div'); el.className = 'toast'; el.innerHTML = icon(type === 'success' ? 'check' : 'info') + `<span>${esc(message)}</span>`; $('#toast-root').append(el); setTimeout(() => el.remove(), 3600); }
function logActivity(text) { Demo.state.activityLog.unshift({ text, time: '刚刚' }); Demo.state.activityLog = Demo.state.activityLog.slice(0, 5); }
function pageHead(eyebrow, title, subtitle, actions = '') { return `<div class="page-head"><div><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><p>${subtitle}</p></div><div class="head-actions">${actions}</div></div>`; }
function card(title, body, options = {}) { return `<section class="card ${options.class || ''}"><div class="card-head"><div><h2>${options.icon ? icon(options.icon) : ''}${title}</h2>${options.desc ? `<p>${options.desc}</p>` : ''}</div>${options.action || ''}</div><div class="card-body">${body}</div></section>`; }
function stat(label, value, unit, foot, symbol) { return `<div class="stat-card"><div class="stat-label">${label}${icon(symbol)}</div><div class="stat-value">${value}<small>${unit}</small></div><div class="stat-foot">${foot}</div></div>`; }
function badge(text, type = '') { return `<span class="badge ${type ? `badge-${type}` : ''}">${text}</span>`; }
function switchControl(id, value, action, extra = '') { return `<label class="switch"><input id="${id}" type="checkbox" data-action="${action}" ${value ? 'checked' : ''} ${extra}><span></span></label>`; }
function tabs(items, active, action = 'set-tab') { return `<div class="tabs" role="tablist">${items.map(([id, name, count]) => `<button class="tab ${id === active ? 'active' : ''}" role="tab" aria-selected="${id === active}" data-action="${action}" data-tab="${id}">${name}${count !== undefined ? `<span class="num">${count}</span>` : ''}</button>`).join('')}</div>`; }
function segmented(items, active, action) { return `<div class="segmented">${items.map(([id, label]) => `<button class="${id === active ? 'active' : ''}" data-action="${action}" data-value="${id}">${label}</button>`).join('')}</div>`; }
function empty(title, text, symbol = 'folder') { return `<div class="empty-state">${icon(symbol)}<h3>${title}</h3><p>${text}</p></div>`; }
function loading(title, steps = []) { return `<div class="loading-state"><span class="loading-spinner"></span><strong>${title}</strong><div class="loading-steps">${steps.map((x, i) => `<span class="${i === 0 ? 'active' : ''}">${x}</span>`).join('')}</div><p class="mt text-small">本地模拟 AI 处理过程，不会发送任何数据</p></div>`; }
function showModal(title, body, options = {}) {
  const footer = options.footer === undefined ? `<button class="btn" data-action="close-modal">关闭</button>` : options.footer;
  Demo._modalAfter = options.after || null;
  $('#modal-root').innerHTML = `<div class="modal-overlay" data-action="overlay-close"><section class="modal ${options.size ? `modal-${options.size}` : ''} ${options.class || ''}" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div class="modal-head"><div><h2 id="modal-title">${title}</h2>${options.subtitle ? `<p>${options.subtitle}</p>` : ''}</div><button class="icon-btn" data-action="close-modal" aria-label="关闭弹窗">${icon('close')}</button></div><div class="modal-body">${body}</div>${footer ? `<div class="modal-foot">${footer}</div>` : ''}</section></div>`;
  document.body.style.overflow = 'hidden';
  later(() => $('.modal-body input:not([type=checkbox]):not([type=radio]), .modal-body button')?.focus(), 80);
  later(() => { const fn = Demo._modalAfter; Demo._modalAfter = null; if (typeof fn === 'function') fn(); }, 0);
}
function closeModal() { $('#modal-root').innerHTML = ''; document.body.style.overflow = ''; }
function confirmModal(title, text, action, confirmText = '确认') { showModal(title, `<div class="info-box">${icon('info')}<span>${text}</span></div>`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="${action}">${confirmText}</button>` }); }
function downloadText(filename, content) { const blob = new Blob(['﻿' + content], { type: 'text/plain;charset=utf-8' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); toast(`已生成文件：${filename}`); }
function chatMessages(messages, defaultText = '请输入问题，开始对话') { return messages.length ? messages.map(m => `<div class="chat-message ${m.role === 'user' ? 'user' : ''}"><div class="chat-avatar">${m.role === 'user' ? '我' : icon('spark')}</div><div><div class="chat-bubble">${esc(m.text)}${m.source ? `<div class="source-box">${icon('book')} 参考依据：${esc(m.source)}</div>` : ''}</div></div></div>`).join('') : `<div class="empty-state" style="padding:25px 12px">${icon('spark')}<p>${defaultText}</p></div>`; }
function renderChatWithThinking(messages, thinking, defaultText = '请输入问题，开始对话') {
  if (!thinking) return chatMessages(messages, defaultText);
  return messages.map(m => `<div class="chat-message ${m.role === 'user' ? 'user' : ''}"><div class="chat-avatar">${m.role === 'user' ? '我' : icon('spark')}</div><div><div class="chat-bubble">${esc(m.text)}${m.source ? `<div class="source-box">${icon('book')} 参考依据：${esc(m.source)}</div>` : ''}</div></div></div>`).join('') + `<div class="chat-message"><div class="chat-avatar">${icon('spark')}</div><div><div class="chat-bubble chat-thinking"><span class="typing-dots"><i></i><i></i><i></i></span>AI 正在结合课程知识库生成回答…</div></div></div>`;
}
const CHAT_THINKING_KEYS = { assistantMessages: 'assistantThinking', readerMessages: 'readerThinking', researchMessages: 'researchThinking', practiceMessages: 'practiceThinking' };
function chatThinkingKey(stateKey) { return CHAT_THINKING_KEYS[stateKey] || (stateKey + 'Thinking'); }
function sendChat(inputId, stateKey, response, source = '', after = null, options = {}) {
  const input = document.getElementById(inputId); const text = input?.value.trim();
  if (!text) { toast('请先输入内容', 'info'); input?.focus(); return; }
  const tKey = chatThinkingKey(stateKey);
  if (Demo.state[tKey]) return;
  Demo.state[stateKey].push({ role: 'user', text });
  const answer = typeof response === 'function' ? response(text) : response;
  const isObj = answer && typeof answer === 'object';
  const outText = isObj ? (answer.text || '') : answer;
  const src = typeof source === 'function' ? source(text) : source;
  const outSource = isObj && answer.source ? answer.source : src;
  Demo.state[tKey] = true;
  render();
  if (after) after('thinking');
  later(() => { const box = $('.chat-messages'); if (box) box.scrollTop = box.scrollHeight; }, 30);
  later(() => {
    Demo.state[tKey] = false;
    Demo.state[stateKey].push({ role: 'ai', text: outText, source: outSource });
    render();
    if (after) after('done');
    later(() => { const box = $('.chat-messages'); if (box) box.scrollTop = box.scrollHeight; }, 40);
  }, options.delay || 520);
}
function tsLabel() { return new Date().toLocaleTimeString('zh-CN', { hour12: false }); }
function lookupAnswer(question, table, fallback, selected = () => []) {
  const q = String(question || '').toLowerCase();
  const hits = table.filter(row => row.keys.some(k => q.includes(String(k).toLowerCase())));
  const pool = hits.length ? hits : fallback;
  const picked = pool[Math.floor(Math.random() * pool.length)];
  return { text: typeof picked === 'string' ? picked : picked.text, source: typeof picked === 'string' ? '' : picked.source, focus: typeof picked === 'string' ? '' : (picked.focus || ''), matched: hits.length > 0 };
}
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
function barChart(items, label = '掌握率') { return `<div class="bar-chart">${items.map(([name, value]) => `<div class="bar-row"><span>${name}</span><div class="bar-track"><span class="bar-fill" tabindex="0" role="img" aria-label="${name} ${label} ${value}%" data-chart-label="${name}" data-chart-value="${value}%" style="width:${value}%"></span></div><span class="bar-value">${value}%</span></div>`).join('')}</div>`; }
function columnChart(items) { return `<div class="flex" style="align-items:stretch"><div class="chart-y-labels"><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><div class="chart-area" style="flex:1"><div class="chart-gridlines"><span></span><span></span><span></span><span></span><span></span></div>${items.map(([name, value]) => `<div class="chart-column"><span class="bar-label">${value}%</span><div class="bar" tabindex="0" role="img" aria-label="${name} 完成率 ${value}%" data-chart-label="${name}" data-chart-value="${value}%" style="height:${Math.max(2, value * .73)}%"></div><span class="category-label">${name}</span></div>`).join('')}</div></div>`; }
function attachChartTooltips() {
  let tip;
  const hide = () => { tip?.remove(); tip = null; };
  const show = el => { hide(); tip = document.createElement('div'); tip.className = 'chart-tooltip'; const strong = document.createElement('strong'); strong.textContent = el.dataset.chartValue; const small = document.createElement('small'); small.textContent = el.dataset.chartLabel; tip.append(strong, small); document.body.append(tip); const r = el.getBoundingClientRect(); tip.style.left = `${Math.min(innerWidth - 180, Math.max(8, r.left + r.width / 2 - 55))}px`; tip.style.top = `${Math.max(8, r.top - 59)}px`; };
  $$('[data-chart-label]').forEach(el => { el.addEventListener('pointerenter', () => show(el)); el.addEventListener('pointerleave', hide); el.addEventListener('focus', () => show(el)); el.addEventListener('blur', hide); });
}

function renderNav() {
  $('#main-nav').innerHTML = navItems.map(item => `<button class="nav-item ${Demo.state.page === item.id ? 'active' : ''}" data-action="navigate" data-page="${item.id}">${icon(item.icon)}<span>${Demo.state.role === 'student' ? item.student : item.label}</span>${item.badge ? `<span class="nav-badge">${item.badge}</span>` : ''}</button>`).join('');
  const roleEl = $('#role-current'); if (roleEl) roleEl.textContent = Demo.state.role === 'student' ? '学生端' : '教师端';
  const user = Demo.login?.current?.() || { name: Demo.state.role === 'teacher' ? '林老师' : '李同学', avatar: Demo.state.role === 'teacher' ? '林' : '李' };
  $('#user-name').textContent = user.name;
  $('#user-avatar').textContent = user.avatar;
}
function navigate(page, tab = null) {
  Demo.timers.forEach(clearTimeout); Demo.timers = [];
  Demo.state.page = page;
  if (tab) Demo.state.tab = tab;
  else Demo.state.tab = ({ graphs: 'knowledge', resources: 'video', ai: 'knowledge', tasks: Demo.state.role === 'teacher' ? 'design' : 'learn', practice: 'scene', research: 'chain' })[page] || '';
  if (location.hash !== `#${page}`) history.pushState(null, '', `#${page}`);
  closeModal(); render(); $('#sidebar').classList.remove('open'); $('.mobile-overlay')?.remove(); window.scrollTo({ top: 0, behavior: 'instant' });
}
let _sessionSkip = false;
function render() {
  renderNav();
  const view = Demo.views[Demo.state.page] || Demo.views.home;
  $('#main-content').innerHTML = view.render();
  document.title = `${navItems.find(n => n.id === Demo.state.page)?.label || '智慧课程'} · 智慧课程`;
  attachChartTooltips();
  if (view.after) view.after();
  if (!_sessionSkip) saveSession();
}
function selectDemo(n) { const item = demoItems.find(i => i.n === Number(n)); if (!item) return; if (item.n === 14 && Demo.state.role === 'student') item.tab = 'learn'; navigate(item.page, item.tab); toast(`功能项 ${item.n}：${item.title}`); }
function openGuide(tab = 'demos') {
  let body = `<div class="guide-intro"><strong>智慧课程 · 全流程交互说明</strong><br>以《刑事侦查学》为例，覆盖招标文件第五章的 14 项功能。所有数据均为虚构，AI 生成和识别仅模拟过程，不代表真实产品能力。</div>${tabs([['demos', '14 项功能导航'], ['functions', '采购需求功能点'], ['flow', '业务闭环']], tab, 'guide-tab')}`;
  if (tab === 'demos') body += `<div class="guide-grid">${demoItems.map(i => `<button class="guide-item" data-action="select-demo" data-id="${i.n}"><span class="guide-no">${String(i.n).padStart(2, '0')}</span><span><h3>${i.title}</h3><p>${i.desc}</p></span>${icon('right')}</button>`).join('')}</div>`;
  if (tab === 'functions') body += `<div class="function-summary"><article><h3>01 系统对接与基础服务</h3><ul><li>统一认证、教务同步、角色权限</li><li>课程创建、断点续学、作业测试</li><li>导航配置、表单审批、操作日志</li><li>AI 审核标识、隐私与等保要求</li></ul></article><article><h3>02 课程内容智慧化重构</h3><ul><li>顶层设计、课程对标、四维目标</li><li>知识/问题/能力/思政/目标图谱</li><li>微课、富媒体、题库与虚拟剪辑</li><li>AI 知识库、问答库、数字人展厅</li></ul></article><article><h3>03 智能教学应用与工具</h3><ul><li>AI 教案、课件、写作与内容审查</li><li>AI 出题、批阅、查重、试卷分析</li><li>文献/视频解析、翻译与学情</li><li>AI 实践、科研、17 类任务点</li></ul></article><article><h3>04 多端与个性化学习</h3><ul><li>跨网投屏、签到、选人、抢答</li><li>iOS / Android / 鸿蒙数据同步</li><li>图谱/大纲/学习地图、自测</li><li>智能体、3D 助教、拓展资源</li></ul></article><article><h3>05 数据驱动教学治理</h3><ul><li>全流程教学行为数据采集</li><li>知识点完成率与掌握率分析</li><li>AI 报告、自定义报表、学情画像</li><li>多元评价、教学预警与督学</li></ul></article><article><h3>06 服务与成果验收</h3><ul><li>5 个学院、15 门课程、13 类服务</li><li>专家工作坊、课程运行推广</li><li>课程申报与成果培育</li><li>初验 → 试运行 → 竣工验收 → 归档</li></ul></article></div><div class="warning-box mt">${icon('info')}<span>完整功能分析、14 项映射与逐步操作说明，请查阅同目录的 <strong>功能点与操作流程.md</strong>。</span></div>`;
  if (tab === 'flow') body += `<div class="help-steps"><div class="help-step"><div><strong>课程与图谱</strong><p>选择课程 → AI 生成图谱 → 选择 8 种形态 → 添加知识点 → 关联资源 → 问题探索 → 能力图谱联动。</p></div></div><div class="help-step"><div><strong>资源建设</strong><p>虚拟剪辑 → 替换视频保留记录 → 抓拍配置 → 富媒体编辑 → 随机组卷 → 在线批阅 → 3D 热点。</p></div></div><div class="help-step"><div><strong>AI 教学应用</strong><p>同步知识库 → 编辑切片 → 订阅公共库 → AI 助教 → 展厅导览 → 查重 → 文献阅读 → 知识星链。</p></div></div><div class="help-step"><div><strong>任务发布与学生闯关</strong><p>教师设计任务 → 开启组间闯关、选学、高阶分层 → 发布 → 使用学生账号登录 → 完成学习和测试 → 查看证书。</p></div></div><div class="help-step"><div><strong>数据治理闭环</strong><p>使用教师账号登录 → 学情治理 → 查看掌握率与预警 → 勾选学生 → 批量督学 → 生成 AI 学情报告。</p></div></div></div>`;
  showModal('采购需求 · 功能导航', body, { size: 'lg', class: 'guide-modal' });
}
function openHelp() {
  showModal('功能点与操作指南', `<div class="help-steps"><div class="help-step"><div><strong>开始使用</strong><p>右上角“导航”可直达 14 项功能；顶部课程下拉框可切换 15 门课程。</p></div></div><div class="help-step"><div><strong>图谱与资源建设</strong><p>先点击 AI 生成图谱，切换图谱形态，添加节点与资源；再完成剪辑、富媒体、组卷和 3D 热点编辑。</p></div></div><div class="help-step"><div><strong>知识库与智能应用</strong><p>在 AI 工作台依次体验知识同步、公共库订阅、AI 助教、虚拟展厅、查重和文献阅读。</p></div></div><div class="help-step"><div><strong>完整任务闭环</strong><p>任务引擎 → 发布任务 → 使用学生账号登录 → 任务闯关 → 完成学习和测试 → 查看证书 → 使用教师账号登录 → 学情治理 → 批量督学。</p></div></div><div class="help-step"><div><strong>恢复初始状态</strong><p>页面顶部“重置数据”可恢复全部示例。刷新浏览器也会恢复，不保存个人信息。</p></div></div></div>`, { size: 'lg' });
}

Object.assign(Demo.actions, {
  navigate: el => navigate(el.dataset.page),
  'set-tab': el => { Demo.state.tab = el.dataset.tab; render(); },
  'open-guide': () => openGuide(),
  'guide-tab': el => openGuide(el.dataset.tab),
  'select-demo': el => selectDemo(el.dataset.id),
  'open-help': () => openHelp(),
  'close-modal': () => closeModal(),
  'overlay-close': (el, event) => { if (event.target === el) closeModal(); },
  'toggle-sidebar': () => { $('#sidebar').classList.toggle('open'); if ($('#sidebar').classList.contains('open')) { const overlay = document.createElement('div'); overlay.className = 'mobile-overlay show'; overlay.dataset.action = 'toggle-sidebar'; document.body.append(overlay); } else $('.mobile-overlay')?.remove(); },
  'reset-demo': () => confirmModal('重置数据', '将清除本次页面操作状态，恢复全部虚构示例。不会删除任何本地文件。', 'do-reset', '确认重置'),
  'do-reset': () => { _sessionSkip = true; clearSession(); Demo.state.loggedIn = false; Demo.state.role = 'teacher'; Demo.state.abilityRole = 'teacher'; location.hash = ''; location.reload(); },
  notifications: () => showModal('教学通知', `<div class="alert-list"><div class="alert-item">${icon('info')}<div><p>侦查学 2401 班有 3 名学生触发学习预警</p><small>虚构数据 · 今天 09:30</small></div><button class="btn btn-sm" data-action="goto-analytics">查看</button></div><div class="alert-item">${icon('task')}<div><p>“现场勘查规范”任务待发布</p><small>示例任务 · 昨天 16:20</small></div><button class="btn btn-sm" data-action="goto-tasks">去处理</button></div></div>`),
  'goto-analytics': () => navigate('analytics'), 'goto-tasks': () => navigate('tasks'),
  'user-info': () => { const user = Demo.login?.current?.() || { name: '林老师', avatar: '林', role: Demo.state.role, title: '课程负责人 · 侦查学院', account: '' }; showModal('当前登录身份', `<div class="role-card"><span class="avatar">${user.avatar}</span><div><p>${esc(user.name)} · ${esc(user.title)}</p><small>${user.role === 'teacher' ? '教师账号' : '学生账号'}${user.account ? ` · 登录账号 ${esc(user.account)}` : ''}</small></div></div><div class="audit-list mt"><div class="audit-item">${icon('shield')}统一身份认证<span class="badge">已登录</span></div><div class="audit-item">${icon('refresh')}教务数据同步</div><div class="audit-item">${icon('lock')}隐私与数据保护</div></div>`, { footer: `<button class="btn" data-action="close-modal">关闭</button><button class="btn btn-primary" data-action="logout">退出登录</button>` }); },
  'show-table': () => showModal('学情数据表', `<p class="text-small text-muted mb">图表数据的等价表格视图 · 虚构数据</p><div class="table-wrap"><table><thead><tr><th>知识点</th><th>完成率</th><th>掌握率</th><th>关联资源</th></tr></thead><tbody>${[['犯罪现场保护', 92, 88, 12], ['现场勘查程序', 85, 76, 18], ['痕迹物证提取', 72, 64, 15], ['勘查笔录制作', 68, 59, 9], ['证据链审查', 81, 72, 14]].map(r => `<tr><td>${r[0]}</td><td>${r[1]}%</td><td>${r[2]}%</td><td>${r[3]} 项</td></tr>`).join('')}</tbody></table></div>`),
  download: el => downloadText(el.dataset.filename || '智慧课程导出.txt', el.dataset.content || '云南警官学院智慧课程教学平台\n本文件由纯前端原型生成，内容为虚构示例，不代表真实系统输出。')
});

Demo.views.home = {
  render() {
    const c = currentCourse(); const s = Demo.state;
    if (s.role === 'student') return pageHead('STUDENT WORKSPACE', '同学，继续你的学习旅程', `${c.college} · ${c.name} · 学习数据为虚构示例`, `<button class="btn" data-action="navigate" data-page="graphs">${icon('graph')}图谱学习</button><button class="btn btn-primary" data-action="continue-learning">${icon('play')}继续学习</button>`) + `<section class="hero-card"><div class="hero-copy"><div class="eyebrow">个性化学习路径</div><h1>${c.name}</h1><p>依据知识图谱与学习行为，为你推荐下一项学习任务。先巩固现场保护知识，再进入证据链探究。</p><div class="flex mt"><button class="btn btn-primary" data-action="navigate" data-page="tasks">进入任务闯关${icon('arrow')}</button><button class="btn" style="background:#ffffff12;border-color:#ffffff33;color:#fff" data-action="student-ai">向 AI 助教提问</button></div><div class="hero-meta"><span><b>${s.taskProgress}%</b>当前任务进度</span><span><b>76%</b>平均掌握率</span><span><b>3</b>待巩固知识点</span></div></div><div class="hero-visual"><div class="orbit">${heroGraph()}</div></div></section><div class="stat-grid">${stat('本周学习时长', '6.5', '小时', '<strong>较上周 +1.2 小时</strong>', 'clock')}${stat('已完成任务点', String(12 + s.taskCompleted.length), '个', '连续学习 5 天', 'task')}${stat('知识点自测', '82', '分', '<strong>较好 · 继续巩固</strong>', 'target')}${stat('拓展学习资源', '16', '项', '基于薄弱知识点推荐', 'book')}</div><div class="grid-2"><div>${card('为你推荐的学习路径', `<div class="help-steps"><div class="help-step"><div><strong>① 复习：犯罪现场保护</strong><p>推荐微课 08:35 · 已掌握 88%</p></div></div><div class="help-step"><div><strong>② 学习：现场勘查程序</strong><p>前置知识已满足 · 预计 15 分钟</p></div></div><div class="help-step"><div><strong>③ 探究：证据链完整性</strong><p>AI 情景实践 · 完成后获得多维评价</p></div></div></div><button class="btn btn-soft mt" data-action="navigate" data-page="tasks">按推荐路径学习${icon('right')}</button>`, { icon: 'graph' })}</div><div>${card('薄弱点与拓展资源', `<div class="resource-item">${icon('video')}<span>微课：痕迹物证提取规范<small class="table-sub">掌握率 64% · 8 分钟</small></span><button class="btn btn-sm" data-action="resource-study">学习</button></div><div class="resource-item">${icon('file')}<span>案例：证据保管链审查<small class="table-sub">关联错题 2 道 · 图文</small></span><button class="btn btn-sm" data-action="open-reader">阅读</button></div><div class="resource-item">${icon('book')}<span>图书 / 期刊智能推荐<small class="table-sub">仅展示虚构文献条目</small></span><button class="btn btn-sm" data-action="open-reader">查看</button></div><div class="info-box mt">${icon('spark')}相似题与变式题会根据错题和掌握率推送，仅抽取当前及前置知识点。</div>`, { icon: 'spark' })}</div></div>`;
    return pageHead('COURSE WORKSPACE', `${c.name} · 课程工作台`, `${c.college} · 课程编号 ${c.id} · 2026 春季学期`, `<button class="btn" data-action="course-settings">${icon('settings')}课程设置</button><button class="btn btn-primary" data-action="open-guide">${icon('play')}开始</button>`) + `<section class="hero-card"><div class="hero-copy"><div class="eyebrow">AI 赋能 · 智慧教学</div><h1>让知识连接，让学习发生</h1><p>以课程图谱为基础，以智能应用为支撑，构建“资源建设—教学实践—学习评价—精准治理”的一体化课程生态。</p><div class="flex mt"><button class="btn btn-primary" data-action="navigate" data-page="graphs">完善课程图谱${icon('arrow')}</button><button class="btn" style="background:#ffffff12;border-color:#ffffff33;color:#fff" data-action="navigate" data-page="resources">建设课程资源</button></div><div class="hero-meta"><span><b>96</b>知识节点</span><span><b>328</b>教学资源</span><span><b>86</b>选课学生</span></div></div><div class="hero-visual"><div class="orbit">${heroGraph()}</div></div></section><div class="stat-grid">${stat('课程建设完成度', '82', '%', '<strong>较上周 +6%</strong> · 持续建设', 'layers')}${stat('知识点平均掌握率', '76.8', '%', '<strong>较上周 +2.4%</strong> · 班级均值', 'target')}${stat('本周学习活跃度', '91.2', '%', '86 名学生 · 虚构数据', 'users')}${stat('待处理教学预警', '3', '项', '<span class="status-warn">进度 1 项 · 薄弱点 2 项</span>', 'bell')}</div><div class="grid-2 mb"><div class="span-2"><div class="quick-grid"><button class="quick-item" data-action="navigate" data-page="graphs"><span class="icon-box">${icon('graph')}</span><span><strong>构建课程图谱</strong><small>AI 生成 · 多形态编辑</small></span></button><button class="quick-item" data-action="quick-ai-lesson"><span class="icon-box">${icon('spark')}</span><span><strong>AI 智能备课</strong><small>教案 · 课件 · 出题</small></span></button><button class="quick-item" data-action="navigate" data-page="tasks"><span class="icon-box">${icon('task')}</span><span><strong>设计能力任务</strong><small>闯关 · PBL · 分层教学</small></span></button><button class="quick-item" data-action="navigate" data-page="analytics"><span class="icon-box">${icon('chart')}</span><span><strong>洞察班级学情</strong><small>画像 · 预警 · 精准督学</small></span></button></div></div></div><div class="grid-2"><div>${card('近期教学动态', `<ul class="activity-list">${s.activityLog.map(a => `<li><span class="timeline-dot"></span><div class="activity-text">${esc(a.text)}<small>${a.time} · AI 生成内容已保留标识</small></div></li>`).join('')}</ul>`, { icon: 'clock', action: `<button class="btn btn-ghost btn-sm" data-action="view-logs">操作日志${icon('right')}</button>` })}</div><div>${card('教学关注', `<div class="alert-list"><div class="alert-item">${icon('bell')}<div><p>3 名学生学习进度低于 60%</p><small>建议查看学习行为并发送督学提醒</small></div><button class="btn btn-sm" data-action="navigate" data-page="analytics">去督学</button></div><div class="alert-item">${icon('target')}<div><p>“痕迹物证提取”掌握率较低</p><small>班级平均掌握率 64% · 可推送巩固资源</small></div><button class="btn btn-sm" data-action="navigate" data-page="graphs">查看图谱</button></div><div class="alert-item">${icon('task')}<div><p>“现场勘查规范”任务尚未发布</p><small>完成分层闯关配置后发布到班级</small></div><button class="btn btn-sm" data-action="navigate" data-page="tasks">去发布</button></div></div>`, { icon: 'flag' })}</div></div>`;
  }
};
function heroGraph() { return `<svg viewBox="0 0 400 220" fill="none" aria-hidden="true"><g stroke="#a0c4b866" stroke-width="1"><path d="m197 107-88-49m88 49 92-56m-92 56-96 62m96-62 104 57m-104-57 3-77m-3 77 1 103"/><path d="m109 58 100-28 80 21M91 169l111-39 97 34M109 58 91 169m198-91 7 56"/></g><g fill="#173d4b" stroke="#aecdb5" stroke-width="1.2"><circle cx="197" cy="107" r="28"/><circle cx="109" cy="58" r="13"/><circle cx="289" cy="51" r="12"/><circle cx="91" cy="169" r="12"/><circle cx="299" cy="164" r="14"/><circle cx="209" cy="30" r="8"/><circle cx="198" cy="210" r="8"/></g><circle cx="197" cy="107" r="19" fill="#afcbaa" fill-opacity=".12"/><path d="m188 106 6 6 13-14" stroke="#d1ddbb" stroke-width="2"/><g fill="#c2d6c7" font-family="sans-serif" font-size="9" text-anchor="middle"><text x="109" y="80">知识</text><text x="289" y="73">能力</text><text x="91" y="191">实践</text><text x="299" y="188">评价</text></g></svg>`; }

Object.assign(Demo.actions, {
  'continue-learning': () => navigate('tasks', 'learn'),
  'student-ai': () => navigate('ai', 'assistant'),
  'resource-study': () => { showModal('知识点微课', `<div class="video-stage"><div class="video-content"><span class="chapter-no">KNOWLEDGE POINT 03</span><h3>痕迹物证提取规范</h3><p>虚构教学视频 · 本地播放示意</p><button class="video-play" data-action="simulate-play">${icon('play')}</button></div></div><div class="info-box mt">${icon('info')}学习至 06:30，再次进入时可从断点继续。此处仅展示界面。</div>`); },
  'simulate-play': el => { el.innerHTML = icon('pause'); toast('正在模拟播放 · 不加载真实视频'); },
  'open-reader': () => navigate('ai', 'reader'),
  'course-settings': () => showModal('课程设置', `<div class="form-grid"><div class="form-field full"><label>课程名称</label><input value="${currentCourse().name}" readonly></div><div class="form-field"><label>所属学院</label><input value="${currentCourse().college}" readonly></div><div class="form-field"><label>开课学期</label><select><option>2026 春季学期</option></select></div><div class="form-field full"><label>课程简介（AI 辅助生成，可人工修改）</label><textarea rows="4">本课程以能力培养为导向，依托课程知识图谱和 AI 教学应用，构建理论与实践相结合的学习路径。</textarea></div></div><div class="info-box mt">${icon('shield')}AI 生成内容须经教师审核，系统保留 AI 标识与操作记录。</div>`, { footer: `<button class="btn" data-action="close-modal">取消</button><button class="btn btn-primary" data-action="save-settings">保存设置</button>` }),
  'save-settings': () => { closeModal(); logActivity('更新课程设置并完成人工审核'); toast('课程设置已保存'); },
  'quick-ai-lesson': () => navigate('ai', 'lesson'),
  'view-logs': () => showModal('操作日志 · 可追溯', `<div class="audit-list">${Demo.state.activityLog.map(a => `<div class="audit-item">${icon('check')}${esc(a.text)}<time>${a.time}</time></div>`).join('')}</div><p class="text-small text-muted mt">查询用户登录及操作信息 · 虚构示例记录</p>`)
});

$('#course-select').innerHTML = courses.map((c, i) => `<option value="${i}">${c.name}</option>`).join('');
$('#course-select').addEventListener('change', e => { Demo.state.course = Number(e.target.value); Demo.state.selectedNode = 0; render(); toast(`已切换课程：${currentCourse().name}`); });
document.addEventListener('click', event => {
  const el = event.target.closest('[data-action]');
  if (!el || el.disabled) return;
  const action = Demo.actions[el.dataset.action];
  if (action) { event.preventDefault(); action(el, event); }
});
document.addEventListener('change', event => {
  const el = event.target.closest('[data-change]');
  if (el && Demo.actions[el.dataset.change]) Demo.actions[el.dataset.change](el, event);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { closeModal(); $('#sidebar').classList.remove('open'); $('.mobile-overlay')?.remove(); }
  if (event.key === 'Enter' && event.target.matches('[data-chat-input]')) { event.preventDefault(); $(`[data-action="${event.target.dataset.chatInput}"]`)?.click(); }
});
window.addEventListener('popstate', () => { const page = location.hash.slice(1); Demo.state.page = Demo.views[page] ? page : 'home'; render(); });
