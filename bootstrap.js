'use strict';

// 最后启动：所有视图和动作注册完成后渲染，保证 file:// 双击可用。
$$('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });
const restored = Demo.loadSession?.() || false;
const initialPage = location.hash.slice(1);
if (Demo.views[initialPage]) Demo.state.page = initialPage;
else if (restored && Demo.views[Demo.state.page]) { /* 刷新时无 hash 则恢复上次页面 */ }
else Demo.state.page = 'home';
if (!Demo.views[Demo.state.page]) Demo.state.page = 'home';
render();
Demo.login?.sync(true);
