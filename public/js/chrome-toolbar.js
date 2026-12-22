(function () {
  if (document.getElementById('chrome-browser-toolbar')) return;

  var TOOLBAR_HEIGHT = 52;

  function getTabCount() {
    return 5;
  }

  function getDisplayPath() {
    var path = window.location.pathname || '/';
    if (path === '/' || path === '/index.html') return '/vtop/open/page';
    if (path === '/login.html' || path === '/login') return '/vtop/login';
    if (path === '/dashboard.html' || path === '/dashboard') return '/vtop/content';
    if (path === '/profile.html' || path === '/profile') return '/vtop/content';
    return path;
  }

  function getDisplayUrl() {
    return 'vtop.vitbhopal.ac.in' + getDisplayPath();
  }

  function isHttps() {
    return true;
  }

  function showToast(msg) {
    var toast = document.getElementById('chrome-tb-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'chrome-tb-toast';
      toast.className = 'chrome-tb-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove('show');
    }, 2200);
  }

  function adjustHeaderOffset() {
    var openHeader = document.getElementById('vtopOpenPageHeader');
    var appHeader = document.getElementById('vtopHeader');
    if (openHeader) {
      document.body.style.marginTop = (TOOLBAR_HEIGHT + openHeader.offsetHeight) + 'px';
    } else if (appHeader) {
      document.body.style.paddingTop = (TOOLBAR_HEIGHT + appHeader.offsetHeight) + 'px';
    } else {
      document.body.style.paddingTop = TOOLBAR_HEIGHT + 'px';
    }
  }

  function buildToolbar() {
    document.body.classList.add('has-chrome-toolbar');

    var toolbar = document.createElement('div');
    toolbar.id = 'chrome-browser-toolbar';
    toolbar.setAttribute('role', 'region');
    toolbar.setAttribute('aria-label', 'Browser toolbar');

    var securityIcon = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7" cy="8" r="2.5"></circle><line x1="12" y1="8" x2="20" y2="8"></line><line x1="4" y1="16" x2="12" y2="16"></line><circle cx="17" cy="16" r="2.5"></circle></svg>';

    var homeIcon = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V9.5z"></path></svg>';
    var sparkleIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C12.4 7.3 16.7 11.6 22 12C16.7 12.4 12.4 16.7 12 22C11.6 16.7 7.3 12.4 2 12C7.3 11.6 11.6 7.3 12 2Z"></path></svg>';
    var refreshIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"></polyline><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path></svg>';
    var moreIcon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="1.8"></circle><circle cx="12" cy="12" r="1.8"></circle><circle cx="12" cy="19" r="1.8"></circle></svg>';
    var copyIcon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';

    toolbar.innerHTML =
      '<button type="button" class="chrome-tb-btn" id="chromeTbHomeBtn" title="Home" aria-label="Home">' + homeIcon + '</button>' +
      '<div class="chrome-tb-url-bar" title="' + window.location.href + '">' +
        '<span class="chrome-tb-security-icon" title="Site information">' + securityIcon + '</span>' +
        '<input type="text" class="chrome-tb-url-input" id="chromeTbUrlInput" aria-label="Address bar" spellcheck="false" autocomplete="off">' +
      '</div>' +
      '<button type="button" class="chrome-tb-btn" id="chromeTbRefreshBtn" title="Reload" aria-label="Reload">' + sparkleIcon + '</button>' +
      '<button type="button" class="chrome-tb-btn" id="chromeTbTabsBtn" title="Tabs" aria-label="Open tabs">' +
        '<span class="chrome-tb-tab-box" id="chromeTbTabCount">' + getTabCount() + '</span>' +
      '</button>' +
      '<div class="chrome-tb-menu-wrap">' +
        '<button type="button" class="chrome-tb-btn" id="chromeTbMoreBtn" title="More options" aria-label="More options" aria-expanded="false">' + moreIcon + '</button>' +
        '<div class="chrome-tb-dropdown" id="chromeTbDropdown" role="menu">' +
          '<button type="button" class="chrome-tb-menu-item" id="chromeTbMenuReload" role="menuitem">' + refreshIcon + '<span>Reload</span></button>' +
          '<button type="button" class="chrome-tb-menu-item" id="chromeTbMenuHome" role="menuitem">' + homeIcon + '<span>Home</span></button>' +
          '<button type="button" class="chrome-tb-menu-item" id="chromeTbMenuCopy" role="menuitem">' + copyIcon + '<span>Copy Link</span></button>' +
        '</div>' +
      '</div>';

    document.body.insertBefore(toolbar, document.body.firstChild);
    var urlInput = document.getElementById('chromeTbUrlInput');
    urlInput.value = getDisplayUrl();

    urlInput.addEventListener('focus', function () {
      setTimeout(function () {
        urlInput.select();
      }, 0);
    });

    urlInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        urlInput.blur();
      }
    });

    urlInput.addEventListener('blur', function () {
      urlInput.value = getDisplayUrl();
    });

    function goHome() {
      window.location.href = '/';
    }

    function doReload() {
      var btn = document.getElementById('chromeTbRefreshBtn');
      if (btn) btn.classList.add('chrome-tb-refresh-spin');
      setTimeout(function () {
        window.location.reload();
      }, 180);
    }

    function copyLink() {
      var url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          showToast('Link copied');
        }).catch(function () {
          showToast(url);
        });
      } else {
        var inp = document.createElement('input');
        inp.value = url;
        document.body.appendChild(inp);
        inp.select();
        try { document.execCommand('copy'); showToast('Link copied'); } catch (e) {}
        document.body.removeChild(inp);
      }
    }

    document.getElementById('chromeTbHomeBtn').addEventListener('click', goHome);
    document.getElementById('chromeTbRefreshBtn').addEventListener('click', doReload);
    document.getElementById('chromeTbTabsBtn').addEventListener('click', function () {
      showToast(getTabCount() + ' active tab(s)');
    });

    var moreBtn = document.getElementById('chromeTbMoreBtn');
    var dropdown = document.getElementById('chromeTbDropdown');

    moreBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = dropdown.classList.toggle('open');
      moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    document.getElementById('chromeTbMenuReload').addEventListener('click', function () {
      dropdown.classList.remove('open');
      doReload();
    });
    document.getElementById('chromeTbMenuHome').addEventListener('click', function () {
      dropdown.classList.remove('open');
      goHome();
    });
    document.getElementById('chromeTbMenuCopy').addEventListener('click', function () {
      dropdown.classList.remove('open');
      copyLink();
    });

    document.addEventListener('click', function (e) {
      if (!toolbar.contains(e.target)) {
        dropdown.classList.remove('open');
        moreBtn.setAttribute('aria-expanded', 'false');
      }
    });

    adjustHeaderOffset();
    window.addEventListener('load', adjustHeaderOffset);
    window.addEventListener('resize', adjustHeaderOffset);
    setTimeout(adjustHeaderOffset, 150);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', buildToolbar);
  } else {
    buildToolbar();
  }
})();
