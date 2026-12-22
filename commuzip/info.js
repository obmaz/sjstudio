const COMMUZIP = {
  id: 'commuzip',
  name: 'CommuZip',
  icon: './commuzip/assets/app-icon.png',
  assetDir: './commuzip/assets',
  banner: communityBanner,
  playUrl: 'https://play.google.com/store/apps/details?id=com.all.community',
  screenshots: [
    '01-home', '02-reading', '03-bookmarks', '04-history', '05-alerts', '06-filter', '07-collection',
    '08-swipe', '09-communities', '10-theme', '11-list-layout', '12-text-search', '13-backup'
  ],
  communities: [
    'SLR클럽', '개드립', '네이버 카페', '다모앙', '더쿠', '디시인사이드',
    '딴지일보', '루리웹', '보드라이프', '보배드림', '뽐뿌', '아카라이브',
    '어미새', '에펨코리아', '오늘의유머', '웃긴대학', '이토랜드', '익스트림무비',
    '인벤', '인스티즈', '쿨엔조이', '퀘이사존', '클리앙', '투데이스피피씨'
  ],
  i18n: {
    ko: {
      name: '커뮤집', headline: ['여러 커뮤니티를', '한곳에서 편하게.'],
      tagline: '자주 찾는 게시판을 모아 보는 커뮤니티 앱',
      lead: '게시판을 한곳에 모으고 관심 글은 알림으로 받아 보세요.',
      featuresTitle: '내 방식대로 모아 읽기',
      features: [
        ['커뮤니티 둘러보기', '앱 하나로 여러 커뮤니티의 새 글을 확인하세요.'],
        ['게시판 모아보기', '자주 찾는 게시판을 골라 새 글을 한 목록에서 읽어 보세요.'],
        ['나만의 읽기 환경', '글자 크기, 여백, 테마를 내 취향에 맞게 조절하세요.'],
        ['관심 키워드 알림', '선택한 게시판에 관심 키워드가 담긴 글이 올라오면 알려드려요.'],
        ['게시판 잠금', '나만 보고 싶은 게시판은 생체 인증이나 기기 잠금으로 보호하세요.']
      ],
      shots: ['즐겨찾기', '본문과 댓글', '북마크', '읽은 글', '관심 키워드 알림', '차단 설정', '게시판 모아보기', '제스처 이동', '커뮤니티 탐색', '화면 스타일 설정', '목록 레이아웃 설정', '글 안 검색', '백업과 복원'],
      sites: '지원 커뮤니티', nextCommunity: ['다음엔 어디를', '담아볼까요?']
    },
    en: {
      headline: ['Your communities,', 'all in one place.'],
      tagline: 'A reader for your favorite Korean forums',
      lead: 'Bring your favorite boards together and get alerts for posts that match your interests.',
      featuresTitle: 'Your forums, your way',
      features: [
        ['One home for your forums', 'Check the communities you visit most in one place.'],
        ['Favorite boards', 'Combine just the boards you want into a single feed.'],
        ['Reading preferences', 'Adjust text size, spacing and theme.'],
        ['Keyword alerts', 'Get notified when new posts on selected boards match your keywords.'],
        ['Board lock', 'Protect selected boards with biometrics or your device lock.']
      ],
      shots: ['Favorites', 'Posts and comments', 'Bookmarks', 'Reading history', 'Keyword alerts', 'Filters', 'Combined boards', 'Swipe gestures', 'Browse communities', 'Themes', 'List layout', 'Search in a post', 'Backup and restore'],
      sites: 'Supported communities', nextCommunity: ['Which community', 'is next?']
    },
    ja: {
      headline: ['いろんなコミュニティを', 'ひとつのアプリで。'],
      tagline: '韓国の掲示板をまとめて読めるアプリ',
      lead: 'お気に入りの掲示板をひとまとめに。気になるキーワードを含む新着投稿は通知でお知らせします。',
      featuresTitle: '自分好みにまとめ読み',
      features: [
        ['ひとつの画面でチェック', 'よく見るコミュニティを一か所にまとめられます。'],
        ['お気に入りの掲示板', '好きな掲示板だけを選んで一覧にできます。'],
        ['読みやすく調整', '文字の大きさや余白、テーマをお好みで変更できます。'],
        ['キーワード通知', '選択した掲示板でキーワードを含む新着投稿をお知らせします。'],
        ['掲示板のロック', '生体認証や端末のロックで掲示板を保護できます。']
      ],
      shots: ['お気に入り', '本文とコメント', 'ブックマーク', '閲覧履歴', 'キーワード通知', 'ブロック設定', '掲示板のまとめ読み', 'スワイプ操作', 'コミュニティ検索', 'テーマ', '一覧のレイアウト', '本文内検索', 'バックアップと復元'],
      sites: '対応コミュニティ', nextCommunity: ['次はどこを', '追加しましょう？']
    },
    es: {
      headline: ['Tus comunidades,', 'en un solo lugar.'],
      tagline: 'Un lector para tus foros coreanos favoritos',
      lead: 'Reúne tus foros favoritos y recibe avisos de las publicaciones que te interesan.',
      featuresTitle: 'Lee tus foros a tu manera',
      features: [
        ['Todo en un lugar', 'Consulta tus comunidades habituales desde la misma aplicación.'],
        ['Foros favoritos', 'Combina los foros que sigues en una sola lista.'],
        ['Lectura a tu gusto', 'Ajusta el tamaño de letra, los márgenes y el tema.'],
        ['Alertas por palabra clave', 'Recibe un aviso si aparecen tus palabras clave en los foros elegidos.'],
        ['Bloqueo de foros', 'Protege tus foros con la biometría o el bloqueo del dispositivo.']
      ],
      shots: ['Favoritos', 'Publicación y comentarios', 'Marcadores', 'Historial de lectura', 'Alertas', 'Filtros', 'Foros combinados', 'Gestos', 'Explorar comunidades', 'Temas', 'Diseño de lista', 'Buscar en la publicación', 'Copia de seguridad y restauración'],
      sites: 'Comunidades disponibles', nextCommunity: ['¿Qué comunidad', 'sumamos ahora?']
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
  return '<div class="hero-banner commu-banner">' +
    '<div class="commu-title"><span>COMMUZIP</span><strong>' + t.headline.map(esc).join('<br>') + '</strong></div>' +
    '<div class="phones" aria-hidden="true">' +
      '<div><img src="./commuzip/assets/10-theme.jpg" alt=""></div>' +
      '<div><img src="./commuzip/assets/01-home.jpg" alt=""></div>' +
    '</div></div>';
}

function communityList(t) {
  return '<section class="supported"><h2 class="section-title">' + esc(t.sites) + ' <span class="site-count">' + COMMUZIP.communities.length + '</span></h2>' +
    '<ul lang="ko">' + COMMUZIP.communities.map(name => '<li>' + esc(name) + '</li>').join('') + '</ul>' +
    '<div class="community-next">' +
      '<p>' + t.nextCommunity.map(esc).join('<br>') + '</p>' +
      '<img src="./commuzip/assets/community-folder.svg" width="170" height="122" alt="">' +
    '</div></section>';
}
