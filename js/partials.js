/* ===================================================================
   共通 Header / Drawer / Footer / Back-to-top を注入するヘルパー
   data-partial="header|drawer|footer|backtotop" 属性をもつ
   プレースホルダ要素に、起動時に HTML を挿入する。
   main.js より先に読み込まれる想定（イベント委譲はmain.js側でdocument階層に委ねる）。
   =================================================================== */

(function () {
  'use strict';

  const NAV_SECTIONS = [
    {
      label: '入口',
      items: [
        { href: 'index.html', num: 'TOP', title: 'トップページ' },
        { href: 'summary.html', num: '要約', title: 'エグゼクティブ・サマリー' },
        { href: 'corrections.html', num: '訂正', title: 'ファクトチェック訂正レポート' },
        { href: 'dashboard.html', num: 'データ', title: '統計ダッシュボード' },
        { href: 'glossary.html', num: '用語', title: '用語集' },
      ],
    },
    {
      label: '第一部〜第七部：本編',
      items: [
        { href: 'part-01.html', num: 'I',   title: '所得──食べていけない収入の壁' },
        { href: 'part-02.html', num: 'II',  title: '教育レベル──抜け出せない貧困' },
        { href: 'part-03.html', num: 'III', title: '生活自由度──時間と空間の喪失' },
        { href: 'part-04.html', num: 'IV',  title: 'QOL──寿命まで奪う貧困' },
        { href: 'part-05.html', num: 'V',   title: '生活困窮度──さらに深い層' },
        { href: 'part-06.html', num: 'VI',  title: '総人口──貧困の真の規模' },
        { href: 'part-07.html', num: 'VII', title: '困っていること──四大苦難と政策' },
      ],
    },
    {
      label: '第八部〜第十一部：追補I',
      items: [
        { href: 'part-08.html', num: 'VIII', title: '先住民居留地──パインリッジ' },
        { href: 'part-09.html', num: 'IX',   title: '退役軍人ホームレス──55.6％の奇跡と反転' },
        { href: 'part-10.html', num: 'X',    title: '移民──強制送還マシンと440万人の子ども' },
        { href: 'part-11.html', num: 'XI',   title: '大量投獄──200万人の刑罰国家' },
      ],
    },
    {
      label: '第十二部〜第十四部：追補II',
      items: [
        { href: 'part-12.html', num: 'XII',  title: 'アパラチア──絶望死と石炭帝国の黄昏' },
        { href: 'part-13.html', num: 'XIII', title: 'ミシシッピ・デルタとブラックベルト' },
        { href: 'part-14.html', num: 'XIV',  title: '医療費破産──保険があっても貧困に' },
      ],
    },
  ];

  const headerHTML = `
  <header class="site-header">
    <div class="header-inner">
      <a href="index.html" class="brand" aria-label="ホームへ">
        <span class="brand-mark">真</span>
        <span class="brand-text">
          <span class="brand-title">アメリカの貧困家庭の真実</span>
          <span class="brand-sub">THE TRUTH OF U.S. POVERTY / 2026</span>
        </span>
      </a>
      <div class="header-actions">
        <button class="icon-btn theme-toggle" data-action="toggle-theme" aria-label="テーマ切替">
          <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
          <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
        </button>
        <button class="icon-btn" data-action="open-drawer" aria-label="メニューを開く">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>
      </div>
    </div>
  </header>`;

  function buildDrawer() {
    let html = '<aside class="nav-drawer" aria-label="ナビゲーション"><div class="nav-drawer-header"><span class="nav-drawer-title">目次</span>';
    html += '<button class="icon-btn" data-action="close-drawer" aria-label="閉じる"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button></div>';
    html += '<nav class="nav-drawer-body">';
    NAV_SECTIONS.forEach(function (sec) {
      html += '<div class="nav-section-label">' + sec.label + '</div>';
      sec.items.forEach(function (item) {
        html += '<a class="nav-link" href="' + item.href + '"><span class="nav-link-num">' + item.num + '</span><span>' + item.title + '</span></a>';
      });
    });
    html += '</nav></aside><div class="nav-backdrop" aria-hidden="true"></div>';
    return html;
  }

  const footerHTML = `
  <footer class="site-footer">
    <div class="container">
      <p class="footer-title">アメリカの貧困家庭の真実</p>
      <p>2025年9月公表の米国勢調査局『Income in the United States: 2024』、USDA ERS、HUD、KFF、CBPP、Pew Research、Prison Policy Initiative 等の最新公開データ（2024年〜2026年4月）に依拠して構成されたロングリードです。</p>
      <nav class="footer-nav" aria-label="フッターナビゲーション">
        <a href="index.html">ホーム</a>
        <a href="summary.html">要約</a>
        <a href="corrections.html">訂正レポート</a>
        <a href="dashboard.html">統計ダッシュボード</a>
        <a href="glossary.html">用語集</a>
        <a href="sources.html">出典リスト</a>
      </nav>
      <p class="footer-note">
        ⚠️ 本サイトはジャーナリスティックな整理を目的とした非営利の静的コンテンツです。数値は発表主体・算出時点・算出手法により揺らぐため、一次資料（米国勢調査局、USDA、HUD、CBO、CBPP、KFF、PEW等）の最新版を随時確認してください。本サイトでは「ファクトチェック訂正レポート」の指摘を最優先の訂正情報として反映しています。
        <br/>© <span data-current-year>2026</span> The Truth of U.S. Poverty — Static long-form essay site.
      </p>
    </div>
  </footer>`;

  const backToTopHTML = `
  <button class="back-to-top" aria-label="ページトップへ戻る">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
  </button>`;

  function inject(selector, html) {
    document.querySelectorAll(selector).forEach(function (el) { el.outerHTML = html; });
  }

  // Inject on DOMContentLoaded
  function run() {
    inject('[data-partial="header"]', headerHTML);
    inject('[data-partial="drawer"]', buildDrawer());
    inject('[data-partial="footer"]', footerHTML);
    inject('[data-partial="backtotop"]', backToTopHTML);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
