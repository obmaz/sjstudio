const COMMUZIP = {
  id: 'commuzip',
  name: 'CommuZip',
  icon: './commuzip/assets/app-icon.png',
  assetDir: './commuzip/assets',
  playUrl: 'https://play.google.com/store/apps/details?id=com.all.community',
  screenshots: [
    '01-home', '02-reading', '03-bookmarks', '04-history', '05-alerts', '06-filter', '07-collection',
    '08-swipe', '09-communities', '10-theme', '11-list-layout', '12-text-search', '13-backup'
  ],
  communities: [
    '클리앙', '다모앙', '뽐뿌', '보배드림', '어미새', '쿨엔조이', '퀘이사존', '루리웹', '오늘의유머', '웃긴대학',
    '개드립', '인벤', '보드라이프', 'SLR클럽', '에펨코리아', '투데이스피피씨', '인스티즈', '이토랜드', '더쿠',
    '익스트림무비', '네이버 카페', '디시인사이드', '아카라이브'
  ],
  i18n: {
    ko: {
      name: '커뮤집', headline: ['여러 커뮤니티를', '한곳에서 편하게.'],
      tagline: '자주 찾는 게시판을 모아 보는 커뮤니티 앱',
      lead: '자주 찾는 커뮤니티와 게시판을 한곳에 모아 빠르고 편하게 읽어보세요.',
      featuresTitle: '커뮤니티를 더 편하게 읽는 방법',
      features: [
        ['여러 커뮤니티를 한곳에서', '자주 보는 커뮤니티를 한곳에서 빠르게 확인하세요.'],
        ['즐겨찾는 게시판만 모아서', '자주 보는 게시판만 골라 깔끔하게 모아보세요.'],
        ['내가 편한 읽기 환경', '글자 크기, 여백, 테마를 내 취향에 맞게 조절하세요.'],
        ['관심 키워드 새 글 알림', '선택한 게시판에 관심 키워드 새 글이 올라오면 알려줍니다.'],
        ['게시판 잠금', '잠근 게시판은 생체인증이나 기기 잠금으로 보호합니다.']
      ],
      shots: ['즐겨찾기', '본문과 댓글', '북마크', '읽은 글', '관심 키워드 알림', '차단 설정', '게시판 모아보기', '제스처 이동', '커뮤니티 탐색', '화면 스타일 설정', '목록 레이아웃 설정', '글 안 검색', '백업과 복원'],
      sites: '지원 커뮤니티', more: '더 많은 커뮤니티를 차례로 지원할 예정입니다.',
      ios: 'App Store 출시 준비 중', notice: 'iOS 버전은 출시를 준비하고 있습니다. 조금만 기다려 주세요.', ok: '확인'
    },
    en: {
      headline: ['Your communities,', 'all in one place.'],
      tagline: 'A reader for your favorite Korean forums',
      lead: 'Bring your favorite Korean communities and boards together for easy reading.',
      featuresTitle: 'A better way to read your forums',
      features: [
        ['One home for your forums', 'Check the communities you visit most in one place.'],
        ['Favorite boards', 'Combine just the boards you want into a single feed.'],
        ['Reading preferences', 'Adjust text size, spacing and theme.'],
        ['Keyword alerts', 'Get notified when new posts on selected boards match your keywords.'],
        ['Board lock', 'Protect selected boards with biometrics or your device lock.']
      ],
      shots: ['Favorites', 'Posts and comments', 'Bookmarks', 'Reading history', 'Keyword alerts', 'Filters', 'Combined boards', 'Swipe gestures', 'Browse communities', 'Themes', 'List layout', 'Search in a post', 'Backup and restore'],
      sites: 'Supported communities', more: 'More communities are on the way.',
      ios: 'Coming to the App Store', notice: 'The iOS version is still in development.', ok: 'OK'
    },
    ja: {
      headline: ['いろんなコミュニティを', 'ひとつのアプリで。'],
      tagline: '韓国の掲示板をまとめて読めるアプリ',
      lead: 'よく見る韓国のコミュニティや掲示板をまとめて、手軽に読めます。',
      featuresTitle: '掲示板をもっと読みやすく',
      features: [
        ['ひとつの画面でチェック', 'よく見るコミュニティを一か所にまとめられます。'],
        ['お気に入りの掲示板', '好きな掲示板だけを選んで一覧にできます。'],
        ['読みやすく調整', '文字の大きさや余白、テーマをお好みで変更できます。'],
        ['キーワード通知', '選択した掲示板でキーワードを含む新着投稿をお知らせします。'],
        ['掲示板のロック', '生体認証や端末のロックで掲示板を保護できます。']
      ],
      shots: ['お気に入り', '本文とコメント', 'ブックマーク', '閲覧履歴', 'キーワード通知', 'ブロック設定', '掲示板のまとめ読み', 'スワイプ操作', 'コミュニティ検索', 'テーマ', '一覧のレイアウト', '本文内検索', 'バックアップと復元'],
      sites: '対応コミュニティ', more: '対応コミュニティは順次追加予定です。',
      ios: 'App Store で公開予定', notice: 'iOS 版は現在準備中です。公開までお待ちください。', ok: '閉じる'
    },
    es: {
      headline: ['Tus comunidades,', 'en un solo lugar.'],
      tagline: 'Un lector para tus foros coreanos favoritos',
      lead: 'Reúne las comunidades y los foros de Corea que más visitas para leerlos con comodidad.',
      featuresTitle: 'Lee tus foros a tu manera',
      features: [
        ['Todo en un lugar', 'Consulta tus comunidades habituales desde la misma aplicación.'],
        ['Foros favoritos', 'Combina los foros que sigues en una sola lista.'],
        ['Lectura a tu gusto', 'Ajusta el tamaño de letra, los márgenes y el tema.'],
        ['Alertas por palabra clave', 'Recibe un aviso si aparecen tus palabras clave en los foros elegidos.'],
        ['Bloqueo de foros', 'Protege tus foros con la biometría o el bloqueo del dispositivo.']
      ],
      shots: ['Favoritos', 'Publicación y comentarios', 'Marcadores', 'Historial de lectura', 'Alertas', 'Filtros', 'Foros combinados', 'Gestos', 'Explorar comunidades', 'Temas', 'Diseño de lista', 'Buscar en la publicación', 'Copia de seguridad y restauración'],
      sites: 'Comunidades disponibles', more: 'Iremos añadiendo más comunidades.',
      ios: 'Próximamente en el App Store', notice: 'Estamos preparando la versión para iOS.', ok: 'Aceptar'
    }
  }
};

const COMMUZIP_ICONS = [
  '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="4" y="4" width="6" height="6" rx="1.5"></rect><rect x="14" y="4" width="6" height="6" rx="1.5"></rect><rect x="4" y="14" width="6" height="6" rx="1.5"></rect><rect x="14" y="14" width="6" height="6" rx="1.5"></rect></svg>',
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3.8l2.5 5.1 5.6.8-4 3.9.9 5.5-5-2.7-5 2.7.9-5.5-4-3.9 5.6-.8z"></path></svg>',
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19h14"></path><path d="M7 6h10"></path><path d="M9 6L7 19"></path><path d="M15 6l2 13"></path></svg>',
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"></path><path d="M10 21h4"></path></svg>',
  '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 1 1 8 0v3"></path></svg>'
];

function communityBanner(t) {
  return '<div class="commu-banner">' +
    '<div class="commu-title"><span>COMMUZIP</span><strong>' + t.headline.map(esc).join('<br>') + '</strong></div>' +
    '<div class="phones" aria-hidden="true">' +
      '<div><img src="./commuzip/assets/10-theme.jpg" alt=""></div>' +
      '<div><img src="./commuzip/assets/01-home.jpg" alt=""></div>' +
    '</div></div>';
}

function communityList(t) {
  return '<section class="supported"><h2 class="section-title">' + esc(t.sites) + '</h2>' +
    '<ul lang="ko">' + COMMUZIP.communities.map(name => '<li>' + esc(name) + '</li>').join('') + '</ul>' +
    '<p>' + esc(t.more) + '</p></section>';
}

function iosBadge(t, lang) {
  const locale = { ko:'ko-kr', en:'en-us', ja:'ja-jp', es:'es-es' }[lang];
  return '<button class="ios-badge" type="button" aria-haspopup="dialog" aria-controls="ios-notice" title="' + esc(t.ios) + '">' +
    '<img alt="' + esc(t.ios) + '" src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/' +
    locale + '?size=250x83"></button>';
}

function setupIOSNotice(root, t) {
  const dialog = document.createElement('dialog');
  dialog.id = 'ios-notice';
  dialog.setAttribute('aria-labelledby', 'notice-title');
  dialog.innerHTML = '<h2 id="notice-title">' + esc(t.ios) + '</h2><p>' + esc(t.notice) +
    '</p><form method="dialog"><button autofocus>' + esc(t.ok) + '</button></form>';
  root.appendChild(dialog);
  root.querySelector('.ios-badge').onclick = () => dialog.showModal();
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
}
