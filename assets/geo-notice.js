// 日本国内向け案内: アクセス元の国を判定し、日本以外ではポップアップを表示する（緩い制限）
// 確認用: URLに ?geo-preview=1 を付けると日本国内でも表示される
(function () {
  function showNotice() {
    var overlay = document.createElement('div');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'アクセスに関するご案内');
    overlay.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(24,36,56,0.55);display:flex;align-items:center;justify-content:center;padding:24px;';
    overlay.innerHTML =
      '<div style="background:#ffffff;border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,0.25);max-width:560px;width:100%;padding:48px 40px;text-align:center;font-family:\'Noto Serif JP\',serif;color:#2d3a50;">' +
      '<p style="font-size:13px;letter-spacing:.2em;color:#2952b8;margin:0 0 20px;">株式会社 業務の改善</p>' +
      '<p style="font-size:21px;line-height:1.9;margin:0;">当サイトは日本国内向けです。<br>国境の向こうからは、そっと見守っていただけると助かります。</p>' +
      '</div>';
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
  }
  if (new URLSearchParams(location.search).get('geo-preview') === '1') {
    showNotice();
    return;
  }
  fetch('https://api.country.is/', { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (data) {
      if (data && data.country && data.country !== 'JP') showNotice();
    })
    .catch(function () { /* 判定できない場合はそのまま表示 */ });
})();
