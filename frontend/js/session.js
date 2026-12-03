function getToken() {
  return localStorage.getItem('taverna_token');
}

function getUser() {
  const raw = localStorage.getItem('taverna_user');
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch (err) {
    // taverna_user corrompido: não deixa o JSON.parse quebrar a montagem da nav
    // (e, por tabela, a página inteira). Limpa e trata como deslogado.
    console.warn('taverna_user inválido no localStorage; limpando.', err);
    localStorage.removeItem('taverna_user');
    return null;
  }
}

function logout() {
  localStorage.removeItem('taverna_token');
  localStorage.removeItem('taverna_user');
  window.location.reload();
}

// Monta o cabeçalho: menu "SNS" à esquerda, título no centro, menu "ツール" (ferramentas) à direita.
function buildNav() {
  const header = document.querySelector('header');
  if (!header) return;

  const isInPages = window.location.pathname.includes('/pages/');
  const prefix = isInPages ? '' : 'pages/';   // caminho para páginas em /pages/
  const rootPrefix = isInPages ? '../' : '';   // caminho para a home

  // Remove qualquer nav antigo (links hardcoded no HTML) e evita duplicar em recarga
  header.querySelectorAll('nav, .nav-side').forEach(n => n.remove());

  const token = getToken();
  const user = getUser();

  // Ferramentas (menu da direita) — sempre disponíveis
  const tools = [
    ['画像コンバーター', `${prefix}image-converter.html`],
    ['SVGビューア', `${prefix}svg-viewer.html`],
    ['SVG最適化', `${prefix}svg-optimizer.html`],
    ['SVGをPNGに変換', `${prefix}svg-to-png.html`],
    ['SVGインスペクター', `${prefix}svg-inspector.html`],
    ['プレースホルダー画像', `${prefix}placeholder-image.html`],
    ['文字・絵文字ファビコン', `${prefix}favicon-letter.html`],
    ['CSS整形', `${prefix}css-formatter.html`],
    ['CSSプレイグラウンド', `${prefix}css-playground.html`],
    ['コードを画像に', `${prefix}code-to-image.html`],
    ['フォントの組み合わせ', `${prefix}font-pairing.html`],
    ['フォントプレビュー', `${prefix}font-preview.html`],
    ['色覚シミュレーター', `${prefix}color-blindness-simulator.html`],
    ['動画・音声ダウンローダー', `${prefix}video-downloader.html`],
    ['音声コンバーター', `${prefix}audio-converter.html`],
    ['音楽プレーヤー', `${prefix}music-player.html`],
    ['QRコードジェネレーター', `${prefix}qr-generator.html`],
    ['サブネット計算機', `${prefix}subnet-calculator.html`],
    ['無料の本', `${prefix}free-books.html`],
    ['Linuxディストロ', `${prefix}linux-distros.html`],
    ['便利なスクリプト', `${prefix}scripts.html`],
    ['Linuxラボ', `${prefix}linux-lab.html`],
    ['Ciscoラボ', `${prefix}cisco-lab.html`],
    ['パスワードジェネレーター', `${prefix}password-generator.html`],
    ['JSONフォーマッター', `${prefix}json-formatter.html`],
    ['Base64エンコーダー', `${prefix}base64.html`],
    ['文字数カウンター', `${prefix}char-counter.html`],
    ['カラーピッカー', `${prefix}color-picker.html`],
    ['UUIDジェネレーター', `${prefix}uuid-generator.html`],
    ['タイムスタンプ変換', `${prefix}timestamp-converter.html`],
    ['ハッシュジェネレーター', `${prefix}hash-generator.html`],
    ['大文字・小文字変換', `${prefix}case-converter.html`],
    ['Lorem Ipsum ジェネレーター', `${prefix}lorem-ipsum.html`],
    ['差分チェッカー', `${prefix}diff-checker.html`],
    ['正規表現テスター', `${prefix}regex-tester.html`],
    ['JWTデコーダー', `${prefix}jwt-decoder.html`],
    ['URLエンコーダー', `${prefix}url-encoder.html`],
    ['HTMLエンティティ変換', `${prefix}html-encoder.html`],
    ['Nano ID ジェネレーター', `${prefix}nano-id.html`],
    ['基数変換', `${prefix}number-base.html`],
    ['グラデーション・ジェネレーター', `${prefix}gradient-generator.html`],
    ['パレット・ジェネレーター', `${prefix}palette-generator.html`],
    ['ボックスシャドウ・ジェネレーター', `${prefix}shadow-generator.html`],
    ['角丸ジェネレーター', `${prefix}radius-generator.html`],
    ['コントラストチェッカー', `${prefix}contrast-checker.html`],
    ['タイプスケール', `${prefix}type-scale.html`],
    ['行の並べ替え', `${prefix}sort-lines.html`],
    ['重複行の削除', `${prefix}remove-duplicate-lines.html`],
    ['空行の削除', `${prefix}remove-empty-lines.html`],
    ['行の逆順', `${prefix}reverse-lines.html`],
    ['URL抽出', `${prefix}extract-urls.html`],
    ['メールアドレス抽出', `${prefix}extract-emails.html`],
    ['パスフレーズ・ジェネレーター', `${prefix}passphrase-generator.html`],
    ['ランダム文字列ジェネレーター', `${prefix}random-string.html`],
    ['シークレットキー・ジェネレーター', `${prefix}secret-key.html`],
    ['単位変換', `${prefix}unit-converter.html`],
    ['長さ変換', `${prefix}length-converter.html`],
    ['重さ変換', `${prefix}weight-converter.html`],
    ['温度変換', `${prefix}temperature-converter.html`],
    ['速度変換', `${prefix}speed-converter.html`],
    ['面積変換', `${prefix}area-converter.html`],
    ['体積変換', `${prefix}volume-converter.html`],
    ['データ量変換', `${prefix}data-converter.html`],
    ['アスペクト比計算機', `${prefix}aspect-ratio.html`],
    ['複利計算機', `${prefix}compound-interest.html`],
    ['パーセント計算機', `${prefix}percentage-calculator.html`],
    ['日付の差', `${prefix}date-diff.html`],
    ['ローマ数字変換', `${prefix}roman-numeral.html`],
    ['CSV→JSON変換', `${prefix}csv-to-json.html`],
    ['JSON→CSV変換', `${prefix}json-to-csv.html`],
    ['CSVビューア', `${prefix}csv-viewer.html`],
    ['CSV→Markdown変換', `${prefix}csv-to-markdown.html`],
    ['JSON→YAML変換', `${prefix}json-to-yaml.html`],
    ['CSV→SQL変換', `${prefix}sql-insert.html`],
    ['画像→Base64変換', `${prefix}image-to-base64.html`],
    ['画像リサイザー', `${prefix}image-resizer.html`],
    ['画像圧縮', `${prefix}image-compressor.html`],
    ['画像カラー抽出', `${prefix}image-color-extractor.html`],
    ['画像情報', `${prefix}image-metadata.html`],
    ['グレースケール画像', `${prefix}grayscale-image.html`],
    ['セピアフィルター', `${prefix}sepia-filter.html`],
    ['色反転', `${prefix}invert-colors.html`],
    ['ポスタライズ', `${prefix}posterize-image.html`],
    ['色相シフト', `${prefix}hue-shift.html`],
    ['ガンマ補正', `${prefix}gamma-correction.html`],
    ['白黒しきい値', `${prefix}bw-threshold.html`],
    ['デュオトーン', `${prefix}duotone-effect.html`],
    ['単色化', `${prefix}colorize-image.html`],
    ['ソラリゼーション', `${prefix}solarize.html`],
    ['ビネット', `${prefix}vignette.html`],
    ['フィルムグレイン', `${prefix}film-grain.html`],
    ['画像をぼかす', `${prefix}blur-image.html`],
    ['シャープ化', `${prefix}sharpen-image.html`],
    ['エンボス', `${prefix}emboss-effect.html`],
    ['エッジ検出', `${prefix}edge-detection.html`],
    ['鉛筆画風', `${prefix}pencil-sketch.html`],
    ['ハーフトーン', `${prefix}halftone-generator.html`],
    ['画像回転', `${prefix}image-rotator.html`],
    ['画像反転', `${prefix}image-flipper.html`],
    ['画像クロップ', `${prefix}image-cropper.html`],
    ['丸く切り抜き', `${prefix}circle-crop.html`],
    ['角を丸く', `${prefix}rounded-corners.html`],
    ['枠を追加', `${prefix}add-border.html`],
    ['画像結合', `${prefix}image-combiner.html`],
    ['画像分割', `${prefix}image-splitter.html`],
    ['ブラウザモックアップ', `${prefix}browser-mockup.html`],
    ['macOSウィンドウ枠', `${prefix}macos-frame.html`],
    ['スマホモックアップ', `${prefix}phone-mockup.html`],
    ['キャプション追加', `${prefix}add-caption.html`],
    ['メタデータ除去', `${prefix}remove-metadata.html`],
    ['モザイク化', `${prefix}pixelate.html`],
    ['ぼかし・黒塗り', `${prefix}blur-redact.html`],
    ['ウォーターマーク', `${prefix}image-watermark.html`],
    ['ミーム作成', `${prefix}meme-generator.html`],
    ['画像をASCIIアートに', `${prefix}image-to-ascii.html`],
    ['JPG→PNG変換', `${prefix}jpg-to-png.html`],
    ['PNG→JPG変換', `${prefix}png-to-jpg.html`],
    ['JPG→WebP変換', `${prefix}jpg-to-webp.html`],
    ['PNG→WebP変換', `${prefix}png-to-webp.html`],
    ['WebP→JPG変換', `${prefix}webp-to-jpg.html`],
    ['WebP→PNG変換', `${prefix}webp-to-png.html`],
    ['AVIF→JPG変換', `${prefix}avif-to-jpg.html`],
    ['AVIF→PNG変換', `${prefix}avif-to-png.html`],
    ['BMP→PNG変換', `${prefix}bmp-to-png.html`],
    ['GIF→PNG変換', `${prefix}gif-to-png.html`],
    ['画像最適化', `${prefix}image-optimizer.html`],
    ['画像をICOに', `${prefix}image-to-ico.html`],
    ['画像からパレット', `${prefix}palette-from-image.html`],
    ['画像の寸法', `${prefix}image-dimensions.html`],
    ['画像比較', `${prefix}image-compare.html`],
    ['画像に文字入れ', `${prefix}add-text-to-image.html`],
    ['白背景を透過', `${prefix}remove-white-bg.html`],
    ['グリーンバック除去', `${prefix}green-screen-remover.html`],
    ['背景ジェネレーター', `${prefix}background-generator.html`],
    ['ノイズテクスチャ', `${prefix}noise-texture.html`],
    ['パターンジェネレーター', `${prefix}pattern-generator.html`],
    ['単色背景を透過', `${prefix}remove-solid-bg.html`],
    ['署名抽出', `${prefix}signature-extractor.html`],
    ['画像ビューアー', `${prefix}image-viewer.html`],
    ['フォトエディター', `${prefix}photo-editor.html`],
    ['スクリーンショットスタジオ', `${prefix}screenshot-studio.html`],
    ['画像フィルター', `${prefix}image-filters.html`],
    ['Windowsウィンドウ枠', `${prefix}windows-frame.html`],
    ['ノートPCモックアップ', `${prefix}laptop-mockup.html`],
    ['コンタクトシート', `${prefix}contact-sheet.html`],
    ['スプライトシート', `${prefix}sprite-sheet-generator.html`],
    ['アプリアイコン生成', `${prefix}app-icon-generator.html`],
    ['ファビコン生成', `${prefix}favicon-generator.html`],
    ['ウェブカメラ撮影', `${prefix}webcam-photo.html`],
    ['画像をPDFに', `${prefix}images-to-pdf.html`],
    ['一括リサイズ', `${prefix}batch-resize.html`],
    ['一括変換', `${prefix}batch-converter.html`],
    ['一括圧縮', `${prefix}batch-compressor.html`],
    ['一括回転', `${prefix}batch-rotate.html`],
    ['一括トリミング', `${prefix}batch-crop-to-ratio.html`],
    ['一括画像処理', `${prefix}batch-image-processor.html`],
    ['GIFメーカー', `${prefix}gif-maker.html`],
    ['GIFフレーム抽出', `${prefix}gif-frame-extractor.html`],
    ['PDFを画像に', `${prefix}pdf-to-images.html`],
    ['PDFの画像を抽出', `${prefix}extract-pdf-images.html`],
    ['ファンシーテキスト', `${prefix}fancy-text.html`],
    ['太字テキスト', `${prefix}bold-text.html`],
    ['斜体テキスト', `${prefix}italic-text.html`],
    ['筆記体テキスト', `${prefix}cursive-text.html`],
    ['取り消し線テキスト', `${prefix}strikethrough-text.html`],
    ['逆さ文字', `${prefix}upside-down-text.html`],
    ['スモールキャップ', `${prefix}small-caps-text.html`],
    ['丸文字', `${prefix}bubble-text.html`],
    ['ソーシャル文字数カウンター', `${prefix}social-character-counter.html`],
    ['キャプション整形', `${prefix}caption-formatter.html`],
    ['改行フォーマッター', `${prefix}line-break-formatter.html`],
    ['ハッシュタグ整形', `${prefix}hashtag-formatter.html`],
    ['スレッド分割', `${prefix}thread-splitter.html`],
    ['UTMリンク作成', `${prefix}utm-builder.html`],
    ['URLクリーナー', `${prefix}url-cleaner.html`],
    ['ハッシュタグ抽出', `${prefix}extract-hashtags.html`],
    ['メンション抽出', `${prefix}extract-mentions.html`],
    ['テキスト墨消し', `${prefix}text-redactor.html`],
    ['ランダムHEX', `${prefix}random-hex.html`],
    ['PINジェネレーター', `${prefix}pin-generator.html`],
    ['テキスト暗号化', `${prefix}encrypt-text.html`],
    ['テキスト復号', `${prefix}decrypt-text.html`],
    ['ファイル暗号化', `${prefix}encrypt-file.html`],
    ['ファイル復号', `${prefix}decrypt-file.html`],
    ['2FAコード生成 (TOTP)', `${prefix}totp-generator.html`],
    ['JWT生成・署名', `${prefix}jwt-generator.html`],
    ['RSA鍵生成', `${prefix}rsa-key-generator.html`],
    ['鍵ペア生成', `${prefix}key-pair-generator.html`],
    ['SSH鍵生成', `${prefix}ssh-key-generator.html`],
    ['ファイルインスペクター', `${prefix}file-inspector.html`],
    ['ソーシャル画像メーカー', `${prefix}social-image-maker.html`],
    ['ソーシャル画像リサイザー', `${prefix}social-image-resizer.html`],
    ['インスタ投稿（1080×1080）', `${prefix}instagram-post.html`],
    ['インスタストーリー（1080×1920）', `${prefix}instagram-story.html`],
    ['X/Twitter投稿画像（1600×900）', `${prefix}x-post-image.html`],
    ['X/Twitterヘッダー（1500×500）', `${prefix}x-header.html`],
    ['LinkedIn投稿（1200×627）', `${prefix}linkedin-post.html`],
    ['LinkedInバナー（1584×396）', `${prefix}linkedin-banner.html`],
    ['YouTubeサムネ（1280×720）', `${prefix}youtube-thumbnail.html`],
    ['YouTubeバナー（2560×1440）', `${prefix}youtube-banner.html`],
    ['OGP画像（1200×630）', `${prefix}open-graph-image.html`],
    ['プロフィール画像メーカー', `${prefix}profile-picture-maker.html`],
    ['PDFを保護', `${prefix}protect-pdf.html`],
    ['PDFのロック解除', `${prefix}unlock-pdf.html`],
    ['PDFパスワード変更', `${prefix}change-pdf-password.html`],
    ['PDF権限を制限', `${prefix}restrict-pdf-permissions.html`],
    ['PDFメタデータ除去', `${prefix}remove-pdf-metadata.html`],
    ['PDF墨消し（安全）', `${prefix}redact-pdf.html`],
    ['利益率計算機', `${prefix}profit-margin.html`],
    ['割引計算機', `${prefix}discount-calculator.html`],
    ['消費税計算機', `${prefix}vat-calculator.html`],
    ['チップ計算機', `${prefix}tip-calculator.html`],
    ['損益分岐点計算機', `${prefix}break-even.html`],
    ['ローン返済計算機', `${prefix}loan-payment.html`],
    ['ファイル形式判定', `${prefix}file-type-detector.html`],
    ['ファイルハッシュ', `${prefix}file-hash.html`],
    ['ファイル→Base64', `${prefix}file-to-base64.html`],
    ['Base64→ファイル', `${prefix}base64-to-file.html`],
    ['テキスト→ファイル', `${prefix}text-to-file.html`],
    ['スラッグ生成', `${prefix}slugify.html`],
    ['単語頻度', `${prefix}word-frequency.html`],
    ['アクセント除去', `${prefix}remove-accents.html`],
    ['テキスト繰り返し', `${prefix}text-repeat.html`],
    ['検索と置換', `${prefix}find-replace.html`],
    ['空白の整理', `${prefix}whitespace-cleaner.html`],
    ['カラー変換', `${prefix}color-converter.html`],
    ['クエリ文字列パーサー', `${prefix}query-string.html`],
    ['JSONエスケープ', `${prefix}json-escape.html`],
    ['HTML→テキスト', `${prefix}html-to-text.html`],
    ['Unicodeインスペクター', `${prefix}unicode-inspector.html`],
    ['JSONキーのソート', `${prefix}json-sort-keys.html`],
    ['カラーシェード', `${prefix}color-shades.html`],
    ['CSSフィルター', `${prefix}css-filter.html`],
    ['テキストシャドウ', `${prefix}text-shadow.html`],
    ['ニューモーフィズム', `${prefix}neumorphism.html`],
    ['グラスモーフィズム', `${prefix}glassmorphism.html`],
    ['PX・REM変換', `${prefix}px-rem-converter.html`],
    ['ビューポート単位', `${prefix}viewport-units.html`],
    ['黄金比計算機', `${prefix}golden-ratio.html`],
    ['グリッドスナップ', `${prefix}grid-snap.html`],
    ['CSS clamp生成', `${prefix}css-clamp.html`],
    ['スペーシングスケール', `${prefix}spacing-scale.html`],
    ['CSSボタン生成', `${prefix}css-button.html`],
    ['CSSブロブ生成', `${prefix}css-blob.html`],
    ['ネオブルータリズム生成', `${prefix}neo-brutalism.html`],
    ['CSSパターン生成', `${prefix}css-pattern.html`],
    ['メッシュグラデーション生成', `${prefix}mesh-gradient.html`],
    ['CSSノイズ生成', `${prefix}css-noise.html`],
    ['HEX不透明度', `${prefix}hex-opacity.html`],
    ['IPアドレス変換', `${prefix}ip-converter.html`],
    ['URLパーサー', `${prefix}url-parser.html`],
    ['HTTPステータスコード', `${prefix}http-status.html`],
    ['MIMEタイプ検索', `${prefix}mime-lookup.html`],
    ['MACアドレス生成', `${prefix}mac-generator.html`],
    ['ユーザーエージェント解析', `${prefix}user-agent-parser.html`],
    ['パスワード強度', `${prefix}password-strength.html`],
    ['クレジットカード検証', `${prefix}credit-card-validator.html`],
    ['ULIDジェネレーター', `${prefix}ulid-generator.html`],
    ['乱数ジェネレーター', `${prefix}random-number.html`],
    ['ダイスローラー', `${prefix}dice-roller.html`],
    ['リストシャッフル', `${prefix}list-shuffle.html`],
    ['JSONフラット化', `${prefix}json-flatten.html`],
    ['JSONネスト化', `${prefix}json-unflatten.html`],
    ['JSON→クエリ文字列', `${prefix}json-to-query.html`],
    ['JSON差分', `${prefix}json-diff.html`],
    ['数値統計', `${prefix}number-stats.html`],
    ['CSV転置', `${prefix}csv-transpose.html`],
    ['モールス信号', `${prefix}morse-code.html`],
    ['バイナリ変換', `${prefix}binary-text.html`],
    ['ROT13', `${prefix}rot13.html`],
    ['シーザー暗号', `${prefix}caesar-cipher.html`],
    ['NATOフォネティック', `${prefix}nato-phonetic.html`],
    ['Leet変換', `${prefix}leetspeak.html`],
    ['年齢計算', `${prefix}age-calculator.html`],
    ['日付計算', `${prefix}date-add.html`],
    ['カウントダウン', `${prefix}countdown.html`],
    ['BMI計算機', `${prefix}bmi-calculator.html`],
    ['比の簡約', `${prefix}ratio-simplifier.html`],
    ['期間変換', `${prefix}duration-converter.html`],
    ['CAGR計算機', `${prefix}cagr-calculator.html`],
    ['インフレ計算機', `${prefix}inflation-calculator.html`],
    ['素数判定', `${prefix}prime-checker.html`],
    ['階乗計算機', `${prefix}factorial-calculator.html`],
    ['比例計算機', `${prefix}proportion-calculator.html`],
    ['ランニングペース計算機', `${prefix}running-pace-calculator.html`],
    ['カロリー計算機', `${prefix}calorie-calculator.html`],
    ['燃料費計算機', `${prefix}fuel-cost-calculator.html`],
    ['電気代計算機', `${prefix}electricity-cost-calculator.html`],
    ['DPI計算機', `${prefix}dpi-calculator.html`],
    ['解像度スケーラー', `${prefix}resolution-scaler.html`],
    ['タイムゾーン変換', `${prefix}timezone-converter.html`],
    ['ストップウォッチ', `${prefix}stopwatch.html`],
    ['タイマー', `${prefix}countdown-timer.html`],
    ['ポモドーロタイマー', `${prefix}pomodoro-timer.html`],
    ['WiFi QRコード', `${prefix}wifi-qr.html`],
    ['バーコード生成', `${prefix}barcode-generator.html`]
  ];

  // SNS (menu da esquerda) — depende de estar logado
  const snsItems = token && user
    ? [
        ['ホーム', `${rootPrefix}index.html`],
        ['フレンド・チャット', `${prefix}friends.html`],
        ['イベント', `${prefix}events.html`],
        ['キャンパス', `${prefix}campus.html`],
        ['タイピングゲーム', `${prefix}typing.html`],
        ['マイプロフィール', `${prefix}profile.html`],
        ['サイト紹介', `${rootPrefix}intro.html`]
      ]
    : [
        ['ホーム', `${rootPrefix}index.html`],
        ['ログイン', `${prefix}login.html`],
        ['新規登録', `${prefix}register.html`]
      ];

  // Link do painel de admin, só pra conta admin
  if (token && user && (user.email || '').toLowerCase() === 'g024c1025@g.neec.ac.jp') {
    snsItems.push(['管理', `${prefix}admin.html`]);
  }

  // Fonte única da lista de links (consumida pelo dashboard da home e pelo
  // launcher ⌘K, via tools-data.js). Setado de forma síncrona aqui.
  window.TAVERNA_NAV = { tools, snsItems };

  function buildPanel(items) {
    const panel = document.createElement('div');
    panel.className = 'nav-panel';
    panel.setAttribute('role', 'menu');
    items.forEach(([label, href]) => {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      a.setAttribute('role', 'menuitem');
      panel.appendChild(a);
    });
    return panel;
  }

  // ----- Lado esquerdo: SNS -----
  const left = document.createElement('div');
  left.className = 'nav-side nav-left';

  const snsBtn = document.createElement('button');
  snsBtn.className = 'nav-menu-btn';
  snsBtn.textContent = 'SNS ▾';
  snsBtn.setAttribute('aria-haspopup', 'true');
  snsBtn.setAttribute('aria-expanded', 'false');

  const snsPanel = buildPanel(snsItems);

  if (token && user) {
    const acct = document.createElement('span');
    acct.className = 'nav-account';
    acct.textContent = `👤 ${user.email}`;
    snsPanel.appendChild(acct);

    const logoutLink = document.createElement('a');
    logoutLink.href = '#';
    logoutLink.textContent = 'ログアウト';
    logoutLink.setAttribute('role', 'menuitem');
    logoutLink.addEventListener('click', (e) => {
      e.preventDefault();
      logout();
    });
    snsPanel.appendChild(logoutLink);
  }

  left.appendChild(snsBtn);
  left.appendChild(snsPanel);

  // Caixa de pesquisa global (só logado) — o comportamento fica no search.js
  if (token && user) {
    const search = document.createElement('div');
    search.id = 'global-search';
    search.innerHTML = `
      <input type="text" id="global-search-input" placeholder="検索" autocomplete="off">
      <div id="global-search-results"></div>
    `;
    left.appendChild(search);
  }

  // ----- Lado direito: Ferramentas -----
  const right = document.createElement('div');
  right.className = 'nav-side nav-right';

  const toolsBtn = document.createElement('button');
  toolsBtn.className = 'nav-menu-btn';
  toolsBtn.textContent = 'ツール ▾';
  toolsBtn.setAttribute('aria-haspopup', 'true');
  toolsBtn.setAttribute('aria-expanded', 'false');

  const toolsPanel = buildPanel(tools);

  right.appendChild(toolsBtn);
  right.appendChild(toolsPanel);

  // Insere: esquerda antes do título, direita depois
  const h1 = header.querySelector('h1');
  if (h1) header.insertBefore(left, h1);
  else header.prepend(left);
  header.appendChild(right);

  // Abrir/fechar os menus
  function syncAria() {
    snsBtn.setAttribute('aria-expanded', String(snsPanel.classList.contains('open')));
    toolsBtn.setAttribute('aria-expanded', String(toolsPanel.classList.contains('open')));
  }
  function closeMenus() {
    snsPanel.classList.remove('open');
    toolsPanel.classList.remove('open');
    syncAria();
  }
  function toggle(panel, other) {
    return (e) => {
      e.stopPropagation();
      other.classList.remove('open');
      panel.classList.toggle('open');
      syncAria();
    };
  }
  snsBtn.addEventListener('click', toggle(snsPanel, toolsPanel));
  toolsBtn.addEventListener('click', toggle(toolsPanel, snsPanel));
  [snsPanel, toolsPanel].forEach(p => p.addEventListener('click', (e) => e.stopPropagation()));
  document.addEventListener('click', closeMenus);
  // Esc fecha os menus e devolve o foco ao botão correspondente
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const snsWasOpen = snsPanel.classList.contains('open');
    const toolsWasOpen = toolsPanel.classList.contains('open');
    if (!snsWasOpen && !toolsWasOpen) return;
    closeMenus();
    if (snsWasOpen) snsBtn.focus();
    else if (toolsWasOpen) toolsBtn.focus();
  });
}

buildNav();

// A11y: faz leitores de tela anunciarem status e resultados das ferramentas.
// Uma passada única cobre as caixas estáticas de todas as páginas de tool.
function enhanceToolA11y() {
  document.querySelectorAll('.tool-status').forEach((el) => {
    if (!el.hasAttribute('role')) el.setAttribute('role', 'status');
    if (!el.hasAttribute('aria-live')) el.setAttribute('aria-live', 'polite');
  });
  document.querySelectorAll('.tool-result, #ct-results, #im-info').forEach((el) => {
    if (!el.hasAttribute('aria-live')) el.setAttribute('aria-live', 'polite');
  });
}
enhanceToolA11y();


// Fundo de vídeo (taverna) em loop — só na página de perfil, atrás de tudo e escurecido pelo CSS
function addSiteBackground() {
  if (!window.location.pathname.includes('profile.html')) return; // só no perfil
  if (document.getElementById('site-bg')) return;

  // Pula o vídeo de fundo (pesado) no mobile, com movimento reduzido ou em
  // economia de dados — o CSS já cai num fundo escuro estático nesses casos.
  const mq = (q) => typeof window.matchMedia === 'function' && window.matchMedia(q).matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  if (mq('(max-width: 700px)') || mq('(prefers-reduced-motion: reduce)') || saveData) return;

  const isInPages = window.location.pathname.includes('/pages/');
  const src = (isInPages ? '../' : '') + 'assets/img/tavern-bg.mp4';

  const bg = document.createElement('div');
  bg.id = 'site-bg';

  const video = document.createElement('video');
  video.autoplay = true;
  video.muted = true;         // obrigatório pro autoplay não ser bloqueado
  video.loop = true;
  video.setAttribute('playsinline', ''); // iOS não abre em tela cheia
  video.src = src;

  bg.appendChild(video);
  document.body.prepend(bg);
}
addSiteBackground();


// Carrega o sistema de notificações (sino) se o usuário estiver logado
if (localStorage.getItem('taverna_token')) {
  const isInPages = window.location.pathname.includes('/pages/');

  const loadNotifScript = () => {
    const notifScript = document.createElement('script');
    notifScript.src = isInPages ? '../js/notifications.js' : 'js/notifications.js';
    document.body.appendChild(notifScript);
  };

  // Páginas como chat/groups já incluem o socket.io. Só carrega do CDN se ainda não existir.
  if (typeof io !== 'undefined') {
    loadNotifScript();
  } else {
    const socketIoScript = document.createElement('script');
    socketIoScript.src = 'https://cdn.socket.io/4.7.5/socket.io.min.js';
    socketIoScript.onload = loadNotifScript;
    document.body.appendChild(socketIoScript);
  }

  // Pesquisa global
  const searchScript = document.createElement('script');
  searchScript.src = isInPages ? '../js/search.js' : 'js/search.js';
  document.body.appendChild(searchScript);
}

// i18n (tradução da UI + seletor de idioma) — em todas as páginas com nav,
// logado ou não. Carregado após buildNav() para traduzir o menu já montado.
(function () {
  const isInPages = window.location.pathname.includes('/pages/');
  const i18nScript = document.createElement('script');
  i18nScript.src = isInPages ? '../js/i18n.js' : 'js/i18n.js';
  document.body.appendChild(i18nScript);
})();

// Reorganiza o menu ツール (direita) agrupado por categoria, usando os
// metadados de tools-data.js. Reconstrói só os filhos do painel (preserva o
// elemento e seus listeners). Rótulos ficam em nós de texto limpos para o
// i18n traduzir. Se não houver metadados, mantém a lista plana original.
function groupToolsPanel() {
  const META = window.TAVERNA_TOOLS_META;
  const CATS = window.TAVERNA_CATEGORIES;
  const NAV = window.TAVERNA_NAV;
  if (!META || !CATS || !NAV) return;
  const panel = document.querySelector('.nav-right .nav-panel');
  if (!panel) return;

  const order = ['image', 'imgconv', 'social', 'design', 'media', 'text', 'utility', 'dev', 'security', 'data', 'network', 'files', 'learn', 'sns'];
  const byCat = {};
  NAV.tools.forEach(([label, href]) => {
    const b = window.tavernaBasename ? window.tavernaBasename(href) : href;
    const meta = META[b] || {};
    const cat = meta.cat || 'utility';
    (byCat[cat] = byCat[cat] || []).push({ label, href, icon: meta.icon || '' });
  });

  panel.innerHTML = '';
  panel.classList.add('grouped');
  order.forEach((cat) => {
    const items = byCat[cat];
    if (!items) return;
    const c = CATS[cat] || {};
    const h = document.createElement('div');
    h.className = 'nav-cat-header';
    const dot = document.createElement('span');
    dot.className = 'nav-cat-dot';
    if (c.color) { dot.style.background = c.color; dot.style.color = c.color; }
    h.appendChild(dot);
    h.appendChild(document.createTextNode(c.label || cat));
    panel.appendChild(h);
    items.forEach((it) => {
      const a = document.createElement('a');
      a.href = it.href;
      a.setAttribute('role', 'menuitem');
      if (it.icon) {
        const ic = document.createElement('span');
        ic.className = 'nav-ico';
        ic.textContent = it.icon;
        a.appendChild(ic);
      }
      a.appendChild(document.createTextNode(it.label)); // nó limpo p/ i18n
      panel.appendChild(a);
    });
  });
}

// Catálogo de ferramentas + command palette (⌘K) — em todas as páginas.
// tools-data.js primeiro (define o catálogo/favoritos), launcher.js depois.
(function () {
  const base = window.location.pathname.includes('/pages/') ? '../js/' : 'js/';
  const dataScript = document.createElement('script');
  dataScript.src = base + 'tools-data.js';
  dataScript.onload = () => {
    groupToolsPanel(); // agrupa o menu ツール assim que os metadados chegam
    const launcher = document.createElement('script');
    launcher.src = base + 'launcher.js';
    document.body.appendChild(launcher);
  };
  document.body.appendChild(dataScript);
})();

// Arrastar-e-soltar em qualquer input de arquivo das ferramentas, com realce.
// Cada .tool-field é uma zona de drop independente (mapeia ao seu próprio input),
// então páginas com dois inputs (ex.: comparar imagens) funcionam certo.
(function () {
  document.querySelectorAll('.tool-field').forEach((field) => {
    const input = field.querySelector('input[type="file"]');
    if (!input) return;
    field.classList.add('drop-zone');
    ['dragenter', 'dragover'].forEach((ev) => field.addEventListener(ev, (e) => {
      e.preventDefault(); field.classList.add('drag-over');
    }));
    ['dragleave', 'dragend', 'drop'].forEach((ev) => field.addEventListener(ev, () => field.classList.remove('drag-over')));
    field.addEventListener('drop', (e) => {
      e.preventDefault();
      const files = e.dataTransfer && e.dataTransfer.files;
      if (!files || !files.length) return;
      const dt = new DataTransfer();
      const max = input.multiple ? files.length : 1;
      for (let i = 0; i < max && files[i]; i++) dt.items.add(files[i]);
      input.files = dt.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });
})();

// Clicar numa saída somente-leitura seleciona todo o texto (copiar mais fácil).
(function () {
  document.querySelectorAll('.tool-out[readonly]').forEach((el) => {
    el.addEventListener('focus', () => { try { el.select(); } catch (e) {} });
    el.addEventListener('click', () => { try { el.select(); } catch (e) {} });
  });
})();
