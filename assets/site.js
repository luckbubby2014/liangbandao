// 《两班倒》官网共享脚本：下载弹窗（全站） + 滚动显现
(function () {
  document.documentElement.classList.add('js');

  // 底层漂移色团（液态玻璃的磨砂背景）
  var orbs = document.createElement('div');
  orbs.className = 'bg-orbs';
  orbs.setAttribute('aria-hidden', 'true');
  orbs.innerHTML = '<i></i><i></i><i></i>';
  document.body.prepend(orbs);

  // 全站极轻颗粒（呼应游戏的胶片颗粒）
  var grain = document.createElement('div');
  grain.className = 'grain';
  grain.setAttribute('aria-hidden', 'true');
  document.body.prepend(grain);

  // 顶栏滚动收紧 + 弹窗滚动锁
  var nav = document.querySelector('.topnav');
  window.addEventListener('scroll', function () {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  var RELEASE = 'https://github.com/luckbubby2014/liangbandao/releases/download/v0.3.4/';
  var ICON_PC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>';
  var ICON_MAC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>';
  var ITEMS = [
    { ic: ICON_PC, name: 'Windows 64 位', meta: 'v0.3.4 · 2026-12-07 · 约 110 MB · zip', url: RELEASE + 'liangbandao-v0.3.4-win64.zip' },
    { ic: ICON_MAC, name: 'macOS（Apple Silicon）', meta: 'v0.3.4 · 2026-12-07 · 约 94 MB · zip · M 系列芯片', url: RELEASE + 'liangbandao-v0.3.4-mac-arm64.zip' },
    { ic: ICON_MAC, name: 'macOS（Intel 芯片）', meta: 'v0.3.4 · 2026-12-07 · 约 95 MB · zip · Intel 机型', url: RELEASE + 'liangbandao-v0.3.4-mac-x64.zip' }
  ];

  var modal = document.createElement('div');
  modal.className = 'dl-modal';
  modal.id = 'dl-modal';
  modal.setAttribute('aria-hidden', 'true');
  modal.innerHTML =
    '<div class="dl-panel" role="dialog" aria-modal="true" aria-label="选择下载版本">' +
    '<button class="dl-close" aria-label="关闭">×</button>' +
    '<div class="eyebrow">DOWNLOAD · v0.3.4</div>' +
    '<h3>选择你的系统</h3>' +
    '<p class="dl-sub">三个版本内容完全相同，只是芯片架构不同。不确定自己的 Mac 是哪种？点左上角  → 关于本机 → 看“芯片”一行。</p>' +
    '<div class="dl-list">' +
    ITEMS.map(function (it) {
      return '<a class="dl-item" href="' + it.url + '" download>' +
        '<span class="dl-ic">' + it.ic + '</span>' +
        '<span><span class="dl-name">' + it.name + '</span><br><span class="dl-meta">' + it.meta + '</span></span>' +
        '<span class="dl-arrow">↓</span></a>';
    }).join('') +
    '</div>' +
    '<p class="dl-foot">免安装：下载 zip → 解压 → 双击运行。首次打开被拦截？见<a href="faq.html">常见问题</a>。历史版本见<a href="news.html">新鲜事</a>。</p>' +
    '</div>';
  document.body.appendChild(modal);

  function open() { modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('modal-open'); }
  function close() { modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('modal-open'); }

  document.querySelectorAll('[data-download]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); open(); });
  });
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  modal.querySelector('.dl-close').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  // 滚动显现
  var revs = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-revealed'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    revs.forEach(function (el) { io.observe(el); });
  } else revs.forEach(function (el) { el.classList.add('is-revealed'); });
})();
