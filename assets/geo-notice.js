// 日本国内向け案内: アクセス元の国を判定し、日本以外では案内画面を表示する（緩い制限）
(function () {
  function showNotice() {
    var overlay = document.createElement('div');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'アクセスに関するご案内');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#f5f8fd;display:flex;align-items:center;justify-content:center;padding:24px;';
    overlay.innerHTML =
      '<div style="max-width:560px;text-align:center;font-family:\'Noto Serif JP\',serif;color:#2d3a50;">' +
      '<p style="font-size:13px;letter-spacing:.2em;color:#2952b8;margin-bottom:20px;">株式会社 業務の改善</p>' +
      '<p style="font-size:22px;line-height:1.9;margin:0;">当サイトは日本国内向けです。<br>国境の向こうからは、そっと見守っていただけると助かります。</p>' +
      '</div>';
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
  }
  fetch('https://api.country.is/', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (data && data.country && data.country !== 'JP') showNotice();
    })
    .catch(function () { /* 判定できない場合はそのまま表示 */ });
})();
