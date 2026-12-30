'use strict';

/* 登录模拟：账号密码仅用于本地身份切换，不发送任何网络请求，也不持久化。 */
(function () {
  const accounts = [
    { account: 'teacher', password: '123456', role: 'teacher', name: '林老师', avatar: '林', title: '课程负责人 · 侦查学院' },
    { account: 'student', password: '123456', role: 'student', name: '李同学', avatar: '李', title: '侦查学 2401 班' }
  ];
  const roleLabel = { teacher: '教师端', student: '学生端' };
  const roleHint = {
    teacher: '教师账号可管理课程图谱、资源、任务与学情',
    student: '学生账号可参与任务闯关、实践与学习'
  };
  let activeRole = 'teacher';
  let busy = false;

  function byRole(role) { return accounts.find(a => a.role === role) || accounts[0]; }
  function byAccount(account) { return accounts.find(a => a.account === account); }
  function loginRoot() { return document.getElementById('login-root'); }

  function brandMark() {
    return '<svg viewBox="0 0 40 40"><path d="M7 10 20 4l13 6v14c0 7-13 12-13 12S7 31 7 24Z"/><path d="m12 14 8-4 8 4-8 4Z"/><path d="M12 19v6c4 3 12 3 16 0v-6M20 18v11"/></svg>';
  }

  function screenMarkup() {
    return `<div class="login-screen" role="dialog" aria-modal="true" aria-labelledby="login-title">
      <div class="login-shell">
        <section class="login-brand-panel">
          <div class="login-brand">
            <span class="login-brand-mark" aria-hidden="true">${brandMark()}</span>
            <span><strong>智慧课程</strong><small>云南警官学院</small></span>
          </div>
          <div class="login-hero">
            <div class="eyebrow">AI 赋能 · 智慧教学</div>
            <h1 id="login-title">智慧课程教学平台</h1>
            <p>以课程图谱为基础，连接资源建设、教学实践、学习评价与学情治理。</p>
          </div>
          <ul class="login-points">
            <li>${icon('graph')}<div><strong>课程图谱</strong><small>知识、问题、能力多图谱联动</small></div></li>
            <li>${icon('spark')}<div><strong>AI 教学应用</strong><small>知识库、助教、备课与实践</small></div></li>
            <li>${icon('task')}<div><strong>任务引擎</strong><small>分层闯关与多元评价</small></div></li>
            <li>${icon('chart')}<div><strong>学情治理</strong><small>精准预警与个性化督导</small></div></li>
          </ul>
          <div class="login-brand-foot">${icon('shield')}<span>统一身份认证 · 数据安全与隐私保护</span></div>
        </section>
        <section class="login-card">
          <div class="login-card-head">
            <h2>欢迎登录</h2>
            <p id="login-role-desc">${roleHint[activeRole]}</p>
          </div>
          <div class="login-role-tabs" role="tablist" aria-label="登录身份">
            <button type="button" role="tab" class="${activeRole === 'teacher' ? 'active' : ''}" aria-selected="${activeRole === 'teacher'}" data-action="login-role" data-role="teacher">${icon('users')}教师端</button>
            <button type="button" role="tab" class="${activeRole === 'student' ? 'active' : ''}" aria-selected="${activeRole === 'student'}" data-action="login-role" data-role="student">${icon('user')}学生端</button>
          </div>
          <div class="login-field">
            <label for="login-account">账号</label>
            <div class="login-input">${icon('user')}<input id="login-account" autocomplete="username" placeholder="请输入${roleLabel[activeRole]}账号" maxlength="32" aria-label="登录账号"></div>
          </div>
          <div class="login-field">
            <label for="login-password">密码</label>
            <div class="login-input">${icon('lock')}<input id="login-password" type="password" autocomplete="current-password" placeholder="请输入密码" maxlength="32" aria-label="登录密码"><button type="button" class="login-eye" data-action="login-eye" aria-label="显示密码">${icon('eye')}</button></div>
          </div>
          <div class="login-error" id="login-error" role="alert" aria-live="polite"></div>
          <button type="button" class="btn btn-primary login-submit" data-action="login-submit">登 录</button>
          <div class="login-divider"><span>快捷登录</span></div>
          <div class="login-quick">
            <button type="button" data-action="login-quick" data-role="teacher">${icon('users')}<span><strong>教师账号</strong><small>teacher</small></span></button>
            <button type="button" data-action="login-quick" data-role="student">${icon('user')}<span><strong>学生账号</strong><small>student</small></span></button>
          </div>
        </section>
      </div>
    </div>`;
  }

  function setError(message) {
    const el = document.getElementById('login-error');
    if (el) el.innerHTML = message ? `${icon('info')}<span>${esc(message)}</span>` : '';
  }

  function setRole(role, prefill = true) {
    if (!roleLabel[role]) return;
    activeRole = role;
    const root = loginRoot();
    if (!root) return;
    root.querySelectorAll('.login-role-tabs button').forEach(btn => {
      const on = btn.dataset.role === role;
      btn.classList.toggle('active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const account = document.getElementById('login-account');
    if (account) {
      const other = byRole(role === 'teacher' ? 'student' : 'teacher');
      if (prefill && (!account.value.trim() || account.value.trim().toLowerCase() === other.account)) account.value = byRole(role).account;
      account.placeholder = `请输入${roleLabel[role]}账号`;
    }
    const desc = document.getElementById('login-role-desc');
    if (desc) desc.textContent = roleHint[role];
    setError('');
  }

  function finishLogin(acc) {
    Demo.state.loggedIn = true;
    Demo.state.role = acc.role;
    Demo.state.abilityRole = acc.role;
    Demo.login.hide();
    navigate('home');
    toast(`欢迎回来，${acc.name}`);
  }

  function submit() {
    if (busy) return;
    const accountInput = document.getElementById('login-account');
    const passwordInput = document.getElementById('login-password');
    const account = (accountInput?.value || '').trim().toLowerCase();
    const password = passwordInput?.value || '';
    if (!account) { setError('请输入账号'); accountInput?.focus(); return; }
    if (!password) { setError('请输入密码'); passwordInput?.focus(); return; }
    const acc = byAccount(account);
    if (!acc || acc.password !== password) { setError('账号或密码不正确，请重新输入'); passwordInput?.select(); return; }
    if (acc.role !== activeRole) { setError(`该账号属于${roleLabel[acc.role]}，请切换身份后登录`); return; }
    setError('');
    busy = true;
    const btn = document.querySelector('[data-action="login-submit"]');
    if (btn) { btn.disabled = true; btn.innerHTML = '<span class="loading-spinner"></span>登录中…'; }
    setTimeout(() => { busy = false; finishLogin(acc); }, 480);
  }

  function quickLogin(role) {
    if (busy) return;
    const acc = byRole(role);
    setRole(role, true);
    const accountInput = document.getElementById('login-account');
    const passwordInput = document.getElementById('login-password');
    if (accountInput) accountInput.value = acc.account;
    if (passwordInput) passwordInput.value = acc.password;
    submit();
  }

  function toggleEye(btn) {
    const passwordInput = document.getElementById('login-password');
    if (!passwordInput) return;
    const show = passwordInput.type === 'password';
    passwordInput.type = show ? 'text' : 'password';
    btn.classList.toggle('active', show);
    btn.setAttribute('aria-label', show ? '隐藏密码' : '显示密码');
    passwordInput.focus();
  }

  Demo.login = {
    accounts,
    current() { return byRole(Demo.state.role); },
    show() {
      const root = loginRoot();
      if (!root) return;
      activeRole = 'teacher';
      busy = false;
      root.innerHTML = screenMarkup();
      document.body.classList.add('login-locked');
      const accountInput = document.getElementById('login-account');
      if (accountInput) accountInput.value = byRole(activeRole).account;
      setTimeout(() => document.getElementById('login-password')?.focus(), 60);
    },
    hide() {
      const root = loginRoot();
      if (root) root.innerHTML = '';
      document.body.classList.remove('login-locked');
    },
    sync() {
      if (Demo.state.loggedIn) this.hide();
      else this.show();
    }
  };

  Object.assign(Demo.actions, {
    'login-role': el => setRole(el.dataset.role, true),
    'login-eye': el => toggleEye(el),
    'login-submit': () => submit(),
    'login-quick': el => quickLogin(el.dataset.role),
    logout: () => {
      closeModal();
      Demo.state.loggedIn = false;
      Demo.state.role = 'teacher';
      Demo.state.abilityRole = 'teacher';
      Demo.clearSession?.();
      Demo.login.show();
      toast('已退出登录', 'info');
    }
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches?.('#login-account, #login-password')) {
      event.preventDefault();
      submit();
    }
  });
})();
