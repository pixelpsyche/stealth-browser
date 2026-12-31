(() => {
  // The HTML is the English source, including when scripts are disabled.
  const zh = {
    skip: '跳至正文', 'nav.arch': '架构', 'nav.agents': '智能体', 'nav.compare': '对比',
    'nav.download': '下载', 'nav.docs': '文档',
    'hero.titleMain': 'AI 智能体的', 'hero.titleEnd': '专属 Chrome',
    'hero.sub': '让原版 Chrome 在 Mac 的虚拟显示器上运行。从菜单栏查看智能体的进度，需要时随时接管。',
    'hero.ctaDownload': '下载 Mac 版', 'hero.ctaGithub': 'GitHub',
    'hero.meta': 'Apple 芯片　·　免费开源',
    'hero.try': '试一试，切换配置或点击「Show on Desktop」将 Chrome 移到桌面。',
    'agents.compatible': '支持以下工具',
    'intro.title': '让智能体和你本人走同一条路。',
    'intro.body': '智能体直接驱动你 Mac 上未经修改的原版 Google Chrome——与你亲自操作共享同一套 Metal 渲染、原生窗口与真实会话环境，告别易触发风控误判的无头外壳与仿真浏览器。',
    'intro.extra': '实时画面由 ScreenCaptureKit 被动采集、零 CDP 侵入；遇到登录或 Touch ID 验证时一键接管，全程透明、用得放心。',
    'gate.heading': '50 / 50 项发版指纹与风控门禁实测通过',
    'gate.env': '原版 Chrome 159.0.8154.108 · Apple M4 Metal · 1440×900@2x P3',
    'gate.sannyBadge': '✓ 58 / 58 全过',
    'gate.sannyDesc': 'bot.sannysoft.com 0 警告 · 0 失败项',
    'gate.rebrowserBadge': '✓ 15 / 15 全绿',
    'gate.rebrowserDesc': '0 红 · 0 黄 · runtimeEnableLeak / headless / nativeTampering 全绿',
    'gate.dabiDesc': 'are_you_a_bot 判定非机器人 · 0 自动化异常标记',
    'gate.creepDesc': '0% 无头 · 0% 伪装痕迹，ServiceWorker 与 Client Hints 均为原版 Chrome 159',
    'gate.leaksDesc': 'HTTP Sec-CH-UA、后台标签页与 Dedicated / Shared Worker 全链路一致',
    'gate.hwTitle': '原生硬件与地理',
    'gate.hwDesc': 'webdriver 为 false · 5 上下文时区全一致 · 0 非代理 WebRTC UDP 泄露',
    'gate.viewShot': '查看实测截图 ↗',
    'gate.close': '关闭 ×',
    'local.title': '一台 Mac，共享一块 ', 'local.end': '。',
    'local.sub': '每个配置都有独立的 Chrome 会话。多个会话共享同一块离屏视网膜显示器，编辑器始终保留输入焦点。',
    'local.pool': '共享虚拟显示池',
    'local.poolBody': '协调器按需创建 1440×900 @2x 的 Display P3 显示器。每个配置持有一份租约，断开时释放。最后一份租约结束后，显示器自动关闭。',
    'local.chrome': '未经修改的原生 Chrome',
    'local.chromeBody': 'Chrome 使用 Metal 渲染，保留原生窗口、用户代理和 macOS 权限。ScreenCaptureKit 直接传输窗口画面，无需连接开发者工具。',
    'local.note': '了解虚拟屏、浏览器与监控窗口如何协同工作。', 'local.link': '查看架构 ↗',
    'script.title': '智能体和脚本都能驱动的浏览器。',
    'script.tab1': '在虚拟屏上打开网页。', 'script.tab2': '读取精简的页面快照。',
    'script.tab3': '点击、填写表单、执行 JavaScript。', 'script.tab4': '并行运行多个隔离配置。',
    'script.tab5': '人工接管，完成双重验证或通行密钥登录。', 'script.tab6': '保存标签页，内存占用归零。',
    'script.sub': '每个配置都有独立的 Unix 套接字。修改页面的命令按顺序执行。',
    'script.docs': '命令行文档 →', 'script.copy': '复制 CLAUDE.md',
    'pair1.title': '每个账号，独立配置。',
    'pair1.body': '分别设置代理、语言和窗口大小。时区可根据 IP 地址自动调整，也可手动指定。',
    menu: '菜单栏', float: '悬浮窗', watch: '终端监看',
    'pair2.title': 'Chrome 保留 Google 原始签名。',
    'pair2.body': '用 Touch ID 验证 iCloud 钥匙串中的通行密钥。空闲三分钟后，Stealth Pilot 保存标签页并关闭浏览器与守护进程。',
    'pair2.idle': '下一条命令到来前，内存占用为 0 MB。',
    'caps.title': '多个会话并行运行。',
    'caps.body': '一个智能体在某个地区测试结账，另一个可以同时在其他地区测试登录。每个配置的凭据、浏览器数据和网络设置都独立保存在 Mac 上。',
    'caps.c1Title': '原生引擎守卫',
    'caps.c1Body': '守护进程崩溃时，kqueue 看门狗只清理对应的 Chrome 进程，其他配置和共享显示器继续运行。',
    'caps.c2Title': '配置隔离与地理位置同步',
    'caps.c2Body': '各配置独享密码与 TOTP 凭据库。时区和位置随出口 IP 同步，WebRTC 会阻止未经代理的 UDP 流量。',
    'cmp.title': '方案对比', 'cmp.sub': '比较浏览器的运行位置、监控方式和接管体验。',
    'cmp.hCap': '核心能力', 'cmp.hPw': '无头 Playwright', 'cmp.hCloud': '云端浏览器 SaaS',
    'cmp.r1k': '浏览器与 GPU 渲染', 'cmp.r1a': '原版 Google Chrome + Metal Display P3（DPR=2）',
    'cmp.r1b': '默认使用 Chromium 无头外壳', 'cmp.r1c': '由服务商托管浏览器',
    'cmp.r2k': '桌面焦点', 'cmp.r2a': '离屏虚拟显示器', 'cmp.r2b': '无可见窗口', 'cmp.r2c': '仅在远端',
    'cmp.r3k': '实时监控', 'cmp.r3a': 'ScreenCaptureKit 被动预览，无需 CDP 连接',
    'cmp.r3b': '手动截图或连接开发者工具', 'cmp.r3c': 'WebRTC / VNC 推流',
    'cmp.r4k': '通行密钥、Touch ID 与麦克风', 'cmp.r4a': '原生 iCloud 钥匙串、Touch ID、麦克风与摄像头',
    'cmp.r4b': '使用虚拟验证器测试', 'cmp.r4c': '无本机 Touch ID 或 iCloud',
    'cmp.r5k': '人工接管', 'cmp.r5a': '一键移至桌面或在虚拟屏中接管',
    'cmp.r5b': '需要有界面会话或自定义工具', 'cmp.r5c': '存在远程中继延迟',
    'cmp.r6k': '空闲内存与隐私', 'cmp.r6a': '自动休眠至 0 MB · 本地运行 · MIT 开源',
    'cmp.r6b': '取决于进程生命周期', 'cmp.r6c': '远端会话，按服务商方案计费',
    'cta.title': '为你的智能体下载新浏览器。',
    'foot.brand': 'Stealth Pilot · MIT 许可证 · Apple 芯片 Mac',
    'foot.releases': '版本发布', 'foot.docs': '完整文档', 'foot.issues': '问题反馈',
  };

  const $ = selector => document.querySelector(selector);
  let chinese = false;
  const localize = (en, cn) => chinese ? cn : en;
  const desktop = $('.desktop');
  const host = $('#monitor');
  const engine = $('.engine');
  const status = $('#status');
  const inside = selector => host.querySelector(selector);
  const template = id => $(id).content.firstElementChild.cloneNode(true);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function arrive(element) {
    if (reduced.matches || !element.animate) return;
    element.animate([
      { opacity: .3, transform: 'translateY(4px) scale(.97)' },
      { opacity: 1, transform: 'none' },
    ], { duration: 330, easing: 'cubic-bezier(.2,1.3,.4,1)' });
  }

  // Illustrative sessions. No commands, credentials or profile data leave the page.
  const profiles = [
    { name: 'default', region: 'Seattle, US', active: true, memory: 312, agent: 'Claude Code',
      site: 'Orbit', title: 'Overview', color: '#5459eb', values: ['$48,252', '1,284', '+18.6%'],
      graph: 'M0 66 15 53 26 59 43 41 56 47 72 39 86 44 102 26 119 40 131 36 145 47 165 28 174 34 194 14 208 26 221 21 232 29 248 15 259 19 270 4' },
    { name: 'work', region: 'London, GB', memory: 284, agent: 'Codex CLI',
      site: 'Atlas', title: 'Reports', color: '#00846f', values: ['$21,493', '826', '+7.2%'],
      graph: 'M0 45 22 48 46 18 63 36 85 27 97 32 120 62 130 50 153 57 182 31 199 45 212 31 228 36 253 9 270 19' },
    { name: 'jp-shop', region: 'Tokyo, JP', memory: 306,
      site: 'Nori', title: 'Orders', color: '#e45c29', values: ['¥126,500', '312', '+9.7%'],
      graph: 'M0 68 10 58 28 70 44 48 63 60 87 32 111 42 128 27 155 45 169 38 181 46 197 42 216 13 227 20 242 7 260 18 270 10' },
  ];
  let current = profiles[0];
  let virtual = false;
  const manual = p => Boolean(p.desktop || (virtual && p === current));
  const state = p => manual(p) ? 'manual' : p.asleep ? 'sleeping' : p.agent ? 'working' : 'idle';
  const domain = p => p.site.toLowerCase() + '.example';
  function browser(p) {
    const view = template('#browser-view');
    const find = selector => view.querySelector(selector);
    view.style.setProperty('--chart', p.color);
    find('.tab-title').textContent = p.title;
    find('.address span').textContent = '☷　' + domain(p) + '/' + p.title.toLowerCase();
    find('.sidebar b').textContent = p.site;
    find('.overview strong').textContent = p.title;
    for (const row of view.querySelectorAll('.sidebar span')) {
      row.classList.toggle('current', row.textContent.endsWith(p.title));
    }
    ['Revenue', 'Orders', 'Growth'].forEach((key, index) => {
      const metric = document.createElement('span');
      const value = document.createElement('strong');
      value.textContent = p.values[index];
      metric.append(key, value);
      find('.metrics').append(metric);
    });
    find('.graph b').textContent = p.title === 'Orders' ? 'Orders' : 'Revenue';
    find('.graph path').setAttribute('d', p.graph + 'V80H0Z');
    find('.graph path + path').setAttribute('d', p.graph);
    return view;
  }

  host.append($('#monitor-view').content.cloneNode(true));
  const action = inside('.action button');
  const pin = inside('.pin');
  const gear = inside('.gear');
  const placeholder = inside('.placeholder');
  const activity = inside('.activity button');
  const pinLabel = 'Pin as Floating Window';
  const unpinLabel = 'Unpin to Menu Bar';
  const virtualLabel = 'Take Over on Virtual Display';
  const desktopLabel = 'Show on Desktop';
  const hint = action.title;

  function addTab(p) {
    const button = document.createElement('button');
    button.title = 'Right-click for profile actions';
    button.innerHTML = '<i></i><span></span>';
    button.onclick = () => {
      if (p === current) return;
      current = p;
      render();
      if (placeholder.hidden) arrive(inside('.feed'));
      arrive(inside('.caller'));
      arrive($('.shell dl'));
    };
    button.oncontextmenu = event => {
      event.preventDefault();
      popup(button, [
        ...(!manual(p) ? [[virtualLabel, () => takeVirtual(p)], null] : []),
        ['Edit…'], ['Clone…'], ['Delete…'], null,
        p.asleep ? ['Wake / Start', () => wake(p)] : ['Stop', () => stop(p)],
        ['Set Active Default', p.active ? null : () => setDefault(p)],
      ]);
    };
    inside('.profiles').append(button);
    p.tab = button;
  }
  function renderTab(p) {
    const label = p.tab.querySelector('span');
    label.textContent = p.name + (p.active ? ' ★' : '');
    const geo = document.createElement('small');
    geo.textContent = p.region;
    label.append(geo);
    p.tab.dataset.state = state(p);
    p.tab.setAttribute('aria-pressed', String(p === current));
    p.tab.setAttribute('aria-label', [label.firstChild.textContent, p.region, state(p)].join(', '));
  }

  // The status item reports the highest-priority state across *all* profiles.
  function renderStatus() {
    const active = profiles.find(p => state(p) === 'working');
    const sleeping = profiles.every(p => p.asleep);
    const takeover = profiles.some(manual);
    const icon = takeover ? 'hand' : active ? 'bolt' : 'north';
    const label = takeover ? 'Takeover' : active?.agent || '';
    const description = sleeping ? 'Sleeping' : label || 'Browser Running';
    status.querySelector('use').setAttribute('href', '#' + icon);
    status.classList.toggle('sleeping', sleeping);
    status.querySelector('b').textContent = label;
    status.setAttribute('aria-label', 'Stealth Pilot · ' + description);
  }
  function renderCaller(p) {
    const [icon, title, workspace, detail] = {
      manual: ['hand', 'Human Takeover', '', 'Manual input active — automation paused'],
      working: ['bolt', p.agent, workspaceName(p), 'snapshot'],
      idle: ['terminal', 'Idle', '', '1 open tab(s)'],
      sleeping: ['moon', 'Sleeping', '', 'Starts on demand'],
    }[state(p)];
    inside('.caller use').setAttribute('href', '#' + icon);
    inside('.caller b').textContent = title;
    inside('.caller code').hidden = !workspace;
    inside('.caller code').textContent = workspace;
    inside('.caller span').textContent = detail;
    inside('.caller small').hidden = Boolean(p.asleep);
    const history = inside('.history');
    history.replaceChildren();
    if (p.asleep || !p.agent) {
      history.textContent = 'No commands recorded in this session yet.';
      return;
    }
    for (const [time, summary, ms] of [['09:41:05', 'text h1', 28], ['09:41:03', 'open https://' + domain(p), 642]]) {
      const row = document.createElement('div');
      row.innerHTML = '<i></i><time></time><b></b><code></code><span></span>';
      row.querySelector('time').textContent = time;
      row.querySelector('b').textContent = p.agent;
      row.querySelector('code').textContent = '[' + workspaceName(p) + '] ' + summary;
      row.querySelector('span').textContent = ms + 'ms';
      history.append(row);
    }
  }
  function workspaceName(p) {
    return p.site.toLowerCase();
  }
  function render() {
    const p = current;
    const controlled = manual(p);
    profiles.forEach(renderTab);
    renderStatus();
    renderCaller(p);
    host.dataset.state = state(p);
    if (host.classList.contains('virtual') !== virtual) {
      host.classList.toggle('virtual', virtual);
      arrive(host);
    }
    engine.disabled = virtual;
    inside('.feed').replaceChildren(browser(p));
    placeholder.hidden = !p.desktop && !p.asleep;
    if (!placeholder.hidden) {
      placeholder.querySelector('use').setAttribute('href', p.asleep ? '#moon' : '#hand');
      placeholder.querySelector('b').textContent = p.asleep ? 'Profile Sleeping' : 'Browser Window on Main Screen';
      placeholder.querySelector('span').textContent = p.asleep ? 'Wake this profile here or open a page with the sb command.' : 'Automation paused for manual login, 2FA, or QR Passkey.';
      placeholder.querySelector('button').textContent = p.asleep ? 'Wake Browser' : 'Release';
      arrive(placeholder);
    }
    inside('.action span').textContent = virtual ? 'Move into the preview to control Chrome' : controlled ? 'You have control' : 'Stealth Pilot has control';
    action.textContent = controlled ? 'Release' : desktopLabel;
    action.title = controlled ? 'Return control to the Agent' : hint;
    action.setAttribute('aria-pressed', String(controlled));

    const visible = p.desktop ? p : profiles.find(item => item.desktop);
    desktop.classList.toggle('show-chrome', Boolean(visible));
    if (visible) $('.onscreen').replaceChildren(browser(visible));
    $('.menubar strong').textContent = visible ? 'Chrome' : 'Terminal';
    $('.shell .url').textContent = domain(p);
    $('.shell .page-name').textContent = p.title;
    $('.shell .profile').textContent = p.name + (p.active ? ' ★' : '');
    $('.shell .region').textContent = p.region || '—';
    $('.shell .event').textContent = controlled ? 'Automation paused' : p.asleep ? 'Profile Sleeping' : 'Snapshot ready';
    const display = p.asleep ? 'Sleeping' : p.desktop ? 'Main screen' : virtual ? 'Manual input' : 'Offscreen';
    const memory = (p.asleep ? 0 : p.memory + (p.desktop ? 34 : 0)) + ' MB';
    $('.shell .display').textContent = display;
    $('.shell .memory').textContent = memory;
    $('#announcement').textContent = [p.name, p.region, display, memory, inside('.action span').textContent].join(', ');
  }
  function setDefault(p) {
    profiles.forEach(item => { item.active = item === p; });
    render();
  }
  function stop(p) {
    p.asleep = true;
    p.desktop = false;
    render();
  }
  function wake(p) {
    p.asleep = false;
    render();
  }
  function takeVirtual(p) {
    current = p;
    virtual = true;
    wake(p);
    action.focus({ preventScroll: true });
  }
  function showDesktop(show) {
    virtual = false;
    current.desktop = show;
    wake(current);
    action.focus({ preventScroll: true });
  }
  action.onclick = () => showDesktop(!manual(current));
  placeholder.querySelector('button').onclick = () => showDesktop(false);
  inside('.action').oncontextmenu = event => {
    event.preventDefault();
    if (current.desktop) return;
    popup(action, [virtual ? [desktopLabel, () => showDesktop(true)] : [virtualLabel, () => takeVirtual(current)]]);
  };
  inside('.viewport').onpointerenter = () => {
    if (virtual) inside('.action span').textContent = 'Chrome active · Move to an edge to exit';
  };
  inside('.viewport').onpointerleave = () => {
    if (virtual) inside('.action span').textContent = 'Move into the preview to control Chrome';
  };
  activity.onclick = () => {
    const history = inside('.history');
    history.hidden = !history.hidden;
    activity.setAttribute('aria-expanded', String(!history.hidden));
    if (!history.hidden) arrive(history);
  };

  function toggleMonitor() {
    if (virtual || inside('.sheet')) return;
    closePopup();
    host.inert = !host.inert;
    status.setAttribute('aria-expanded', String(!host.inert));
    if (host.inert) status.focus({ preventScroll: true });
  }
  status.onclick = toggleMonitor;
  inside('.utility button').onclick = () => virtual ? showDesktop(false) : toggleMonitor();
  desktop.addEventListener('click', event => {
    if (!host.inert && !host.classList.contains('pinned') && !event.composedPath().includes(host) && !event.composedPath().includes(status)) toggleMonitor();
  });
  function setPinned(pinned) {
    host.classList.toggle('pinned', pinned);
    pin.title = pinned ? unpinLabel : pinLabel;
    pin.setAttribute('aria-label', pin.title);
    arrive(host);
  }
  pin.onclick = () => setPinned(!host.classList.contains('pinned'));
  engine.onclick = () => {
    if (inside('.sheet')) return;
    closePopup();
    if (host.inert) toggleMonitor();
    setPinned(true);
    pin.focus({ preventScroll: true });
  };

  const titlebar = inside('.utility');
  let drag;
  titlebar.onpointerdown = event => {
    if (event.target !== titlebar || event.button !== 0) return;
    const rect = host.getBoundingClientRect();
    drag = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    titlebar.setPointerCapture(event.pointerId);
  };
  titlebar.onlostpointercapture = () => { drag = null; };
  titlebar.onpointermove = event => {
    if (!drag) return;
    const bounds = desktop.getBoundingClientRect();
    const x = Math.min(bounds.width - host.offsetWidth, Math.max(0, event.clientX - bounds.left - drag.x));
    const y = Math.min(bounds.height - host.offsetHeight, Math.max(status.offsetHeight, event.clientY - bounds.top - drag.y));
    host.style.setProperty('--x', x - host.offsetLeft + 'px');
    host.style.setProperty('--y', y - host.offsetTop + 'px');
  };
  window.addEventListener('resize', () => {
    host.style.removeProperty('--x');
    host.style.removeProperty('--y');
  });

  // Only actions that can be demonstrated locally are enabled.
  let opener;
  function closePopup() {
    inside('.popup')?.remove();
    gear.setAttribute('aria-expanded', 'false');
  }
  function popup(button, entries) {
    closePopup();
    opener = button;
    const menu = document.createElement('div');
    menu.className = button === action ? 'popup context' : 'popup';
    for (const entry of entries) {
      if (!entry) {
        menu.append(document.createElement('hr'));
        continue;
      }
      const [label, run] = entry;
      const item = document.createElement('button');
      item.textContent = label;
      item.disabled = !run;
      item.onclick = () => {
        closePopup();
        button.focus({ preventScroll: true });
        run();
      };
      menu.append(item);
    }
    host.append(menu);
    gear.setAttribute('aria-expanded', String(button === gear));
    arrive(menu);
    menu.querySelector(':enabled')?.focus({ preventScroll: true });
  }
  host.addEventListener('click', event => {
    if (!event.target.closest('.popup,.gear')) closePopup();
  });
  function checkKernel() {
    const check = inside('.check');
    check.disabled = true;
    check.textContent = 'Checking…';
    inside('.verified').hidden = true;
    setTimeout(() => {
      check.textContent = 'Check';
      check.disabled = false;
      inside('.verified').hidden = false;
      arrive(inside('.verified'));
    }, 650);
  }
  inside('.check').onclick = checkKernel;
  gear.onclick = () => {
    if (inside('.popup')) return closePopup();
    popup(gear, [
      ['Re-link sb CLI (/usr/local/bin/sb)'], ['Set as Default Web Browser'], ['Open Profiles & Data Folder'], null,
      ['Reinstall Chrome Kernel'], ['Verify Chrome Kernel Integrity', checkKernel], ['Uninstall Chrome Kernel…'], null,
      ['Check for Updates…'], ['✓ Automatically Check for Updates'], ['Version 2.2.0'], null,
      ['Stop All Browsers (0 RAM)', () => {
        for (const p of profiles) Object.assign(p, { asleep: true, desktop: false });
        render();
      }], ['Quit Stealth Pilot'],
    ]);
  };

  function closeEditor() {
    inside('.sheet').remove();
    inside('.monitor-body').inert = false;
    inside('.utility').inert = false;
    inside('.create').focus({ preventScroll: true });
  }
  inside('.create').onclick = () => {
    const sheet = document.createElement('div');
    sheet.className = 'sheet';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-label', 'Create Profile');
    const form = template('#editor-view');
    const { profile, geo, zone, active } = form.elements;
    form.oninput = () => {
      const invalid = !profile.validity.valid || profiles.some(p => p.name === profile.value);
      form.querySelector('small').hidden = !profile.value || !profile.validity.patternMismatch;
      form.querySelector('.blue').disabled = invalid;
      const manualGeo = geo.value === 'manual';
      zone.previousElementSibling.textContent = geo.value === 'auto' ? 'Detected from IP address' : 'System setting';
      form.querySelectorAll('label span').forEach(span => {
        span.hidden = manualGeo;
        span.nextElementSibling.hidden = !manualGeo;
      });
    };
    form.querySelector('button').onclick = closeEditor;
    form.onsubmit = event => {
      event.preventDefault();
      const region = geo.value === 'off' ? '' : geo.value === 'manual' ? 'Manual · ' + zone.value : 'Seattle, US';
      const p = { ...profiles[2], active: false, name: profile.value, region, desktop: false, asleep: true };
      profiles.push(p);
      addTab(p);
      current = p;
      closeEditor();
      if (active.checked) setDefault(p);
      else render();
      p.tab.focus({ preventScroll: true });
      inside('.profiles').scrollLeft = p.tab.offsetLeft;
    };
    inside('.monitor-body').inert = true;
    inside('.utility').inert = true;
    sheet.append(form);
    host.append(sheet);
    arrive(form);
    profile.focus({ preventScroll: true });
  };
  desktop.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (inside('.sheet')) closeEditor();
    else if (inside('.popup')) {
      closePopup();
      opener.focus();
    } else if (virtual) showDesktop(false);
    else if (!host.inert) toggleMonitor();
  });

  profiles.forEach(addTab);
  render();

  // Keep the architecture illustration independent of visitor actions in the hero.
  const stage = $('.architecture-stage');
  const illustration = stage.querySelector('.monitor');
  illustration.replaceChildren(...host.cloneNode(true).children);
  const watch = $('.terminal').cloneNode(true);
  watch.className = 'window watch';
  watch.querySelector('.titlebar').lastChild.textContent = 'sb watch --fps 6 --proto kitty';
  const watchStatus = document.createElement('div');
  watchStatus.className = 'watch-status';
  watchStatus.textContent = '[sb watch] profile=default | tab 1/1 | Overview — https://orbit.example | q: quit';
  watch.querySelector('.shell').replaceWith(watchStatus, browser(current));
  watch.hidden = true;
  stage.append(watch);
  const views = document.querySelectorAll('[data-preview]');
  for (const button of views) {
    button.onclick = () => {
      const mode = button.dataset.preview;
      for (const item of views) item.setAttribute('aria-pressed', String(item === button));
      illustration.classList.toggle('pinned', mode === 'float');
      illustration.hidden = mode === 'watch';
      watch.hidden = !illustration.hidden;
      arrive(watch.hidden ? illustration : watch);
    };
  }
  const exampleForm = template('#editor-view');
  exampleForm.elements.profile.value = 'work';
  exampleForm.querySelector('.blue').disabled = false;
  $('.profile-stage').append(exampleForm);

  const labels = Array.from(document.querySelectorAll('[data-i18n]'), el => [el, el.textContent]);
  const switches = document.querySelectorAll('[data-lang-toggle]');
  function applyLanguage(lang) {
    chinese = /^zh/i.test(lang);
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    for (const [el, original] of labels) el.textContent = localize(original, zh[el.dataset.i18n] ?? original);
    for (const button of switches) {
      (button.querySelector('span') || button).textContent = localize('中文', 'EN');
      button.lang = localize('zh-CN', 'en');
      button.setAttribute('aria-label', localize('切换至中文', 'Switch to English'));
    }
    desktop.setAttribute('aria-label', localize('Interactive Mac desktop demo', 'Mac 桌面交互演示'));
    $('.nav-links').ariaLabel = localize('Primary sections', '主要章节');
    $('.footer-nav').ariaLabel = localize('Footer links', '页脚链接');
    const caskBtn = $('.cask-copy');
    if (caskBtn) caskBtn.setAttribute('aria-label', localize('Copy Homebrew Cask command', '复制 Homebrew Cask 安装命令'));
    $('#copy-feedback').textContent = '';
  }
  for (const button of switches) {
    button.addEventListener('click', () => {
      const url = new URL(location.href);
      url.searchParams.set('lang', chinese ? 'en' : 'zh');
      applyLanguage(url.searchParams.get('lang'));
      if (location.protocol !== 'file:') history.replaceState(null, '', url);
    });
  }
  applyLanguage(new URLSearchParams(location.search).get('lang') || navigator.language);

  const examples = [
    ['open https://example.com', 'Start Chrome on demand',
      '✓ default ★   ·   1440×900 @2x   ·   Display P3\n✓ Example Domain', 'status', 'default   running   ·   1 tab'],
    ['snapshot --max-chars 1500', 'Read visible content and controls',
      'Example Domain\n  heading   Example Domain\n  link      Learn more', 'text "h1"', 'Example Domain'],
    ['fill "input[name=q]" "apple silicon"', 'On a page with a search form',
      '✓ Filled input[name=q]', 'press Enter', '✓ Submitted', 'eval "document.title"', 'Search results'],
    ['-p work,jp-shop open https://example.com', 'Open the same page in two profiles',
      '✓ work      Example Domain\n✓ jp-shop   Example Domain', 'ps', 'work      US · New York   284 MB\njp-shop   JP · Tokyo      306 MB'],
    ['show', 'Hand the browser to a person',
      '✓ Main screen   ·   automation paused\n\n# Complete sign-in with Touch ID', 'hide', '✓ Virtual display   ·   automation resumed'],
    ['stop --all', 'Save tabs and release the display',
      '✓ Stopped default\n✓ Stopped work', 'ps', 'No running profiles   ·   0 MB'],
  ];
  function command(args) {
    const line = document.createElement('span');
    const name = document.createElement('b');
    name.textContent = 'sb ';
    line.append('$ ', name, args);
    return line;
  }
  const steps = [...document.querySelectorAll('.step')];
  function selectStep(index) {
    steps.forEach((button, i) => {
      button.setAttribute('aria-expanded', String(index === i));
      button.nextElementSibling.hidden = index !== i;
    });
    const [args, comment, ...lines] = examples[index];
    const output = $('#script-code-view');
    const note = document.createElement('small');
    note.textContent = '# ' + comment;
    output.replaceChildren(note, command(args));
    lines.forEach((text, i) => {
      if (i % 2) output.append(command(text));
      else {
        const result = document.createElement('span');
        result.className = 'ok';
        result.textContent = text;
        output.append(result);
      }
    });
  }
  steps.forEach((button, i) => {
    button.nextElementSibling.append(command(examples[i][0]));
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-expanded') === 'true') {
        button.setAttribute('aria-expanded', 'false');
        button.nextElementSibling.hidden = true;
      } else selectStep(i);
    });
  });
  selectStep(0);

  const feedback = $('#copy-feedback');
  const snippet = $('#agent-snippet-text');
  let timer;
  $('#copy-snippet-btn').addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(snippet.textContent);
      snippet.hidden = true;
      feedback.textContent = localize('Copied to clipboard', '已复制到剪贴板');
      timer = setTimeout(() => { feedback.textContent = ''; }, 2200);
    } catch {
      snippet.hidden = false;
      window.getSelection()?.selectAllChildren(snippet);
      feedback.textContent = localize('Copy the selected text below.', '请复制下方选中的文本。');
    }
  });

  const copyTimers = new WeakMap();
  let lastCopyAnnouncement = '';

  function reportCopy(button, ok) {
    const tip = button.nextElementSibling;
    if (!tip) return;
    clearTimeout(copyTimers.get(button));
    button.removeAttribute('data-copied');
    button.removeAttribute('data-failed');
    let msg = ok ? localize('Copied', '已复制') : localize('Copy failed', '复制失败');
    if (msg === lastCopyAnnouncement) msg += '\u00A0';
    lastCopyAnnouncement = msg;
    tip.textContent = '';
    void button.offsetWidth;
    button.setAttribute(ok ? 'data-copied' : 'data-failed', '');
    requestAnimationFrame(() => { tip.textContent = msg; });
    copyTimers.set(button, setTimeout(() => {
      button.removeAttribute('data-copied');
      button.removeAttribute('data-failed');
      tip.textContent = '';
    }, 2000));
  }

  async function copyCommandTarget(button, target) {
    const text = target.innerText.trim();
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      reportCopy(button, true);
    } catch {
      reportCopy(button, false);
    }
  }

  if ('CommandEvent' in window) {
    document.addEventListener('command', (event) => {
      if (event.command === '--copy' && event.source instanceof Element && event.target instanceof Element) {
        copyCommandTarget(event.source, event.target);
      }
    }, true);
  } else {
    document.addEventListener('click', (event) => {
      if (event.defaultPrevented) return;
      const button = event.target instanceof Element ? event.target.closest('button[command="--copy"]') : null;
      if (!button) return;
      const target = document.getElementById(button.getAttribute('commandfor') || '');
      if (target) copyCommandTarget(button, target);
    });
  }

})();
