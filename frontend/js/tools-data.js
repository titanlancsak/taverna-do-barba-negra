/* ============================================================================
   Catálogo de ferramentas + metadados (categoria, ícone, descrição).
   Fonte única consumida pelo dashboard (home) e pelo launcher ⌘K.
   A lista de label/href em si vem de session.js (window.TAVERNA_NAV), para não
   duplicar os nomes usados também na nav e nas chaves de i18n. Aqui só
   adicionamos a camada de apresentação (categoria/ícone/descrição), indexada
   pelo nome do arquivo (ex.: "qr-generator").
   Idempotente: pode ser carregado mais de uma vez (via tag direta na home e via
   session.js nas demais páginas) sem redefinir nada.
   ========================================================================== */
if (!window.TAVERNA_TOOLS_META) {
  // Categorias — rótulo (JP, também chave de i18n) + cor de acento sobre o indigo.
  window.TAVERNA_CATEGORIES = {
    image:   { label: '画像編集',       color: '#f2a65c' }, // apricot
    imgconv: { label: '画像変換',       color: '#e8894a' }, // laranja
    social:  { label: 'SNS画像',        color: '#ff8fb0' }, // rosa-coral
    media:   { label: 'メディア',       color: '#d2a679' }, // areia (A/V)
    network: { label: 'ネットワーク',   color: '#6c8cff' }, // azul
    dev:     { label: '開発・Linux',    color: '#b8f34a' }, // lima
    learn:   { label: '学習',           color: '#c9b24a' }, // olive
    utility:  { label: 'ユーティリティ', color: '#b8a7ff' }, // lavanda
    security: { label: 'セキュリティ',   color: '#34d399' }, // esmeralda
    text:     { label: 'テキスト',       color: '#4fd1c5' }, // teal
    data:     { label: 'データ',         color: '#38bdf8' }, // sky
    files:    { label: 'ファイル',       color: '#a855f7' }, // violeta
    design:   { label: 'デザイン',       color: '#ff8fc7' }, // rosa
    sns:      { label: 'コミュニティ',   color: '#ff7a6e' }, // coral
  };

  // Metadados por nome de arquivo (sem .html). cat precisa existir em CATEGORIES.
  window.TAVERNA_TOOLS_META = {
    'image-converter':   { cat: 'imgconv',   icon: '🖼️', desc: '画像フォーマットを変換' },
    'svg-viewer':        { cat: 'imgconv',   icon: '👁️', desc: 'SVGを安全に表示' },
    'svg-optimizer':     { cat: 'imgconv',   icon: '🧹', desc: 'SVGを軽量化' },
    'svg-to-png':        { cat: 'imgconv',   icon: '📸', desc: 'SVGを画像に変換' },
    'svg-inspector':     { cat: 'imgconv',   icon: '🔎', desc: 'SVGを解析' },
    'placeholder-image': { cat: 'imgconv',   icon: '🏞️', desc: 'ダミー画像を作成' },
    'favicon-letter':    { cat: 'imgconv',   icon: '🔠', desc: 'ファビコンを作成' },
    'css-formatter':     { cat: 'dev',     icon: '💅', desc: 'CSSを整形' },
    'css-playground':    { cat: 'dev',     icon: '🎛️', desc: 'HTMLとCSSを試す' },
    'code-to-image':     { cat: 'dev',     icon: '🖥️', desc: 'コードを画像に' },
    'font-pairing':      { cat: 'design',  icon: '🆎', desc: 'フォントの組み合わせ' },
    'font-preview':      { cat: 'design',  icon: '🔡', desc: 'フォントを確認' },
    'color-blindness-simulator': { cat: 'media', icon: '👓', desc: '色覚をシミュレート' },
    'video-downloader':  { cat: 'media',   icon: '🎬', desc: '動画・音声をダウンロード' },
    'audio-converter':   { cat: 'media',   icon: '🎵', desc: '音声フォーマットを変換' },
    'music-player':      { cat: 'media',   icon: '🎧', desc: '音楽を再生' },
    'image-to-base64':   { cat: 'imgconv',   icon: '🧷', desc: '画像をBase64に変換' },
    'image-resizer':     { cat: 'imgconv',   icon: '🔧', desc: '画像をリサイズ' },
    'image-compressor':  { cat: 'imgconv',   icon: '🗜️', desc: '画像を圧縮' },
    'image-color-extractor': { cat: 'image', icon: '💧', desc: '画像から色を抽出' },
    'image-metadata':    { cat: 'image',   icon: '🔎', desc: '画像の情報を表示' },
    'grayscale-image':   { cat: 'image',   icon: '🌑', desc: '画像を白黒に変換' },
    'sepia-filter':      { cat: 'image',   icon: '🟤', desc: 'セピア調にする' },
    'invert-colors':     { cat: 'image',   icon: '🔃', desc: '画像の色を反転' },
    'posterize-image':   { cat: 'image',   icon: '🖌️', desc: '色数を減らす' },
    'hue-shift':         { cat: 'image',   icon: '🌈', desc: '色相を回転' },
    'gamma-correction':  { cat: 'image',   icon: '💡', desc: '中間調を調整' },
    'bw-threshold':      { cat: 'image',   icon: '⬛', desc: '白と黒に二値化' },
    'duotone-effect':    { cat: 'image',   icon: '🎭', desc: '2色のデュオトーン' },
    'colorize-image':    { cat: 'image',   icon: '🎨', desc: '1色で染める' },
    'solarize':          { cat: 'image',   icon: '☀️', desc: '部分反転の効果' },
    'vignette':          { cat: 'image',   icon: '⭕', desc: '周辺を暗くする' },
    'film-grain':        { cat: 'image',   icon: '🎞️', desc: '粒子ノイズを追加' },
    'blur-image':        { cat: 'image',   icon: '🌫️', desc: '画像をぼかす' },
    'sharpen-image':     { cat: 'image',   icon: '✨', desc: '輪郭をくっきり' },
    'emboss-effect':     { cat: 'image',   icon: '🗿', desc: '浮き彫り効果' },
    'edge-detection':    { cat: 'image',   icon: '📐', desc: '輪郭を抽出' },
    'pencil-sketch':     { cat: 'image',   icon: '✏️', desc: '鉛筆画に変換' },
    'halftone-generator': { cat: 'image',  icon: '⚫', desc: '網点風に変換' },
    'image-rotator':     { cat: 'image',   icon: '🔄', desc: '回転・反転する' },
    'image-flipper':     { cat: 'image',   icon: '🪞', desc: '左右・上下に反転' },
    'image-cropper':     { cat: 'image',   icon: '✂️', desc: '比率で切り抜く' },
    'circle-crop':       { cat: 'image',   icon: '⚪', desc: '円形に切り抜く' },
    'rounded-corners':   { cat: 'image',   icon: '▢', desc: '角を丸くする' },
    'add-border':        { cat: 'image',   icon: '🖼️', desc: '枠と余白を付ける' },
    'image-combiner':    { cat: 'social',   icon: '🧩', desc: '複数画像を1枚に' },
    'image-splitter':    { cat: 'imgconv',   icon: '🔳', desc: 'タイルに分割' },
    'browser-mockup':    { cat: 'social',   icon: '🖥️', desc: 'ブラウザ枠に入れる' },
    'macos-frame':       { cat: 'social',   icon: '🪟', desc: 'macOS枠に入れる' },
    'phone-mockup':      { cat: 'social',   icon: '📱', desc: 'スマホ枠に入れる' },
    'add-caption':       { cat: 'social',   icon: '💬', desc: '説明バーを付ける' },
    'remove-metadata':   { cat: 'image',   icon: '🧹', desc: 'EXIF/GPSを除去' },
    'pixelate':          { cat: 'image',   icon: '🟦', desc: 'モザイクをかける' },
    'blur-redact':       { cat: 'image',   icon: '🙈', desc: '範囲を隠す' },
    'image-watermark':   { cat: 'image',   icon: '🔖', desc: '透かしを入れる' },
    'meme-generator':    { cat: 'social',   icon: '😂', desc: 'ミームを作成' },
    'image-to-ascii':    { cat: 'image',   icon: '🔡', desc: 'ASCIIアートに変換' },
    'jpg-to-png':         { cat: 'imgconv',   icon: '🔄', desc: 'JPGをPNGに変換' },
    'png-to-jpg':         { cat: 'imgconv',   icon: '🔄', desc: 'PNGをJPGに変換' },
    'jpg-to-webp':        { cat: 'imgconv',   icon: '🔄', desc: 'JPGをWebPに変換' },
    'png-to-webp':        { cat: 'imgconv',   icon: '🔄', desc: 'PNGをWebPに変換' },
    'webp-to-jpg':        { cat: 'imgconv',   icon: '🔄', desc: 'WebPをJPGに変換' },
    'webp-to-png':        { cat: 'imgconv',   icon: '🔄', desc: 'WebPをPNGに変換' },
    'avif-to-jpg':        { cat: 'imgconv',   icon: '🔄', desc: 'AVIFをJPGに変換' },
    'avif-to-png':        { cat: 'imgconv',   icon: '🔄', desc: 'AVIFをPNGに変換' },
    'bmp-to-png':         { cat: 'imgconv',   icon: '🔄', desc: 'BMPをPNGに変換' },
    'gif-to-png':         { cat: 'imgconv',   icon: '🔄', desc: 'GIFをPNGに変換' },
    'image-optimizer':   { cat: 'imgconv',   icon: '🗜️', desc: 'WebPで軽量化' },
    'image-to-ico':      { cat: 'imgconv',   icon: '🧊', desc: 'ICOに変換' },
    'palette-from-image': { cat: 'image',  icon: '🎨', desc: '画像から配色を作成' },
    'image-dimensions':  { cat: 'image',   icon: '📏', desc: '寸法と情報を表示' },
    'image-compare':     { cat: 'image',   icon: '🔍', desc: '2枚を比較' },
    'add-text-to-image': { cat: 'image',   icon: '🔤', desc: '画像に文字を入れる' },
    'remove-white-bg':   { cat: 'image',   icon: '🏳️', desc: '白背景を透過' },
    'green-screen-remover': { cat: 'image', icon: '🟩', desc: 'クロマキー合成' },
    'background-generator': { cat: 'design', icon: '🌅', desc: '壁紙を生成' },
    'noise-texture':     { cat: 'design',  icon: '🌫️', desc: 'ノイズ画像を生成' },
    'pattern-generator': { cat: 'design',  icon: '🔲', desc: 'パターン画像を生成' },
    'remove-solid-bg':   { cat: 'image',   icon: '🎭', desc: '単色背景を透過' },
    'signature-extractor': { cat: 'image', icon: '✒️', desc: '署名を切り出す' },
    'image-viewer':      { cat: 'media',   icon: '👁️', desc: 'ズーム・パン閲覧' },
    'photo-editor':      { cat: 'image',   icon: '🎚️', desc: '明るさ・彩度を調整' },
    'screenshot-studio': { cat: 'social',   icon: '🖼️', desc: 'スクショを装飾' },
    'image-filters':     { cat: 'image',   icon: '🎞️', desc: 'フィルムルック' },
    'windows-frame':     { cat: 'social',   icon: '🪟', desc: 'Windows枠に入れる' },
    'laptop-mockup':     { cat: 'social',   icon: '💻', desc: 'ノートPC枠に入れる' },
    'contact-sheet':     { cat: 'social',   icon: '🗂️', desc: '一覧シートを作成' },
    'sprite-sheet-generator': { cat: 'imgconv', icon: '🧷', desc: 'スプライトを作成' },
    'app-icon-generator': { cat: 'imgconv',  icon: '📲', desc: 'アプリアイコンを生成' },
    'favicon-generator': { cat: 'imgconv',   icon: '⭐', desc: 'ファビコンを生成' },
    'webcam-photo':      { cat: 'media',   icon: '📷', desc: 'カメラで撮影' },
    'images-to-pdf':     { cat: 'files',   icon: '📄', desc: '画像をPDFに' },
    'batch-resize':      { cat: 'imgconv',   icon: '📦', desc: '一括リサイズ' },
    'batch-converter':   { cat: 'imgconv',   icon: '📦', desc: '一括で形式変換' },
    'batch-compressor':  { cat: 'imgconv',   icon: '📦', desc: '一括圧縮' },
    'batch-rotate':      { cat: 'imgconv',   icon: '📦', desc: '一括で回転・反転' },
    'batch-crop-to-ratio': { cat: 'imgconv', icon: '📦', desc: '一括で比率トリミング' },
    'batch-image-processor': { cat: 'imgconv', icon: '⚙️', desc: 'まとめて画像処理' },
    'gif-maker':         { cat: 'media',   icon: '🎬', desc: 'アニメGIFを作成' },
    'gif-frame-extractor': { cat: 'media', icon: '🎞️', desc: 'GIFをフレーム分解' },
    'pdf-to-images':     { cat: 'files',   icon: '📄', desc: 'PDFを画像に変換' },
    'extract-pdf-images': { cat: 'files',  icon: '🖼️', desc: 'PDFの画像を抽出' },
    'fancy-text':        { cat: 'text',    icon: '✨', desc: '多数のUnicodeスタイル' },
    'bold-text':         { cat: 'text',    icon: '🅰️', desc: '太字のUnicode文字' },
    'italic-text':       { cat: 'text',    icon: '✍️', desc: '斜体のUnicode文字' },
    'cursive-text':      { cat: 'text',    icon: '🖋️', desc: '筆記体のUnicode文字' },
    'strikethrough-text': { cat: 'text',   icon: '✂️', desc: '打ち消し線付きの文字' },
    'upside-down-text':  { cat: 'text',    icon: '🙃', desc: '上下反転した文字' },
    'small-caps-text':   { cat: 'text',    icon: '🔡', desc: '小さな大文字' },
    'bubble-text':       { cat: 'text',    icon: '🫧', desc: '丸で囲んだ文字' },
    'social-character-counter': { cat: 'text', icon: '🔢', desc: 'プラットフォーム別の上限' },
    'caption-formatter': { cat: 'text',    icon: '📝', desc: '改行とタグを整える' },
    'line-break-formatter': { cat: 'text', icon: '↵', desc: '空行を保持する' },
    'hashtag-formatter': { cat: 'text',    icon: '#️⃣', desc: '#タグに整形する' },
    'thread-splitter':   { cat: 'text',    icon: '🧵', desc: '連番投稿に分割' },
    'utm-builder':       { cat: 'network', icon: '🔗', desc: '計測用URLを作成' },
    'url-cleaner':       { cat: 'network', icon: '🧼', desc: '追跡パラメータを除去' },
    'extract-hashtags':  { cat: 'text',    icon: '#️⃣', desc: '#タグを集める' },
    'extract-mentions':  { cat: 'text',    icon: '📣', desc: '@メンションを集める' },
    'text-redactor':     { cat: 'security', icon: '🖍️', desc: '機密情報を黒塗り' },
    'random-hex':        { cat: 'security', icon: '🎲', desc: '安全な16進文字列' },
    'pin-generator':     { cat: 'security', icon: '🔢', desc: '数字のPINを生成' },
    'encrypt-text':      { cat: 'security', icon: '🔒', desc: 'パスワードで暗号化' },
    'decrypt-text':      { cat: 'security', icon: '🔓', desc: '暗号文を復号' },
    'encrypt-file':      { cat: 'security', icon: '🔐', desc: 'ファイルをロック' },
    'decrypt-file':      { cat: 'security', icon: '🔓', desc: '.encを開く' },
    'totp-generator':    { cat: 'security', icon: '🔑', desc: '認証コードを生成' },
    'jwt-generator':     { cat: 'security', icon: '🎫', desc: 'JWTに署名' },
    'rsa-key-generator': { cat: 'security', icon: '🗝️', desc: 'RSA鍵をPEMで生成' },
    'key-pair-generator': { cat: 'security', icon: '🗝️', desc: 'PEM・JWK・OpenSSH' },
    'ssh-key-generator': { cat: 'security', icon: '🔑', desc: 'SSH鍵ペアを作成' },
    'file-inspector':    { cat: 'files',    icon: '🔬', desc: '種類・情報・16進' },
    'social-image-maker': { cat: 'social',  icon: '🎨', desc: '投稿画像を作成' },
    'social-image-resizer': { cat: 'social', icon: '📐', desc: 'プラットフォームサイズに合わせる' },
    'instagram-post':    { cat: 'social',   icon: '📷', desc: '正方形の投稿' },
    'instagram-story':   { cat: 'social',   icon: '📱', desc: 'ストーリー/リール' },
    'x-post-image':      { cat: 'social',   icon: '✖️', desc: '切れない投稿画像' },
    'x-header':          { cat: 'social',   icon: '🖼️', desc: 'プロフィールヘッダー' },
    'linkedin-post':     { cat: 'social',   icon: '💼', desc: 'フィード/記事カバー' },
    'linkedin-banner':   { cat: 'social',   icon: '🖼️', desc: 'プロフィール背景' },
    'youtube-thumbnail': { cat: 'social',   icon: '▶️', desc: '大きな文字で目立つ' },
    'youtube-banner':    { cat: 'social',   icon: '🎬', desc: 'TV/PC/モバイル安全域' },
    'open-graph-image':  { cat: 'social',   icon: '🔗', desc: 'リンクプレビュー画像' },
    'profile-picture-maker': { cat: 'social', icon: '🙂', desc: '四角や丸のアバター' },
    'protect-pdf':       { cat: 'security', icon: '🔒', desc: 'パスワードで暗号化' },
    'unlock-pdf':        { cat: 'security', icon: '🔓', desc: '制限を解除' },
    'change-pdf-password': { cat: 'security', icon: '🔑', desc: 'パスワードを変更' },
    'restrict-pdf-permissions': { cat: 'security', icon: '🛡️', desc: '印刷/コピーを制限' },
    'remove-pdf-metadata': { cat: 'security', icon: '🧹', desc: '作成者やXMPを除去' },
    'redact-pdf':        { cat: 'security', icon: '🖍️', desc: '本当に消える黒塗り' },
    'qr-generator':      { cat: 'utility', icon: '🔳', desc: 'QRコードを作成' },
    'subnet-calculator': { cat: 'network', icon: '🧮', desc: 'サブネットを計算' },
    'cisco-lab':         { cat: 'network', icon: '🔌', desc: 'Ciscoを練習' },
    'ip-converter':      { cat: 'network', icon: '📡', desc: 'IPアドレスを変換' },
    'url-parser':        { cat: 'network', icon: '🧭', desc: 'URLを分解' },
    'http-status':       { cat: 'network', icon: '🚦', desc: 'HTTPステータスを調べる' },
    'mime-lookup':       { cat: 'network', icon: '📎', desc: 'MIMEタイプを調べる' },
    'mac-generator':     { cat: 'network', icon: '📶', desc: 'MACアドレスを生成' },
    'user-agent-parser': { cat: 'network', icon: '🕵️', desc: 'UA文字列を解析' },
    'ulid-generator':    { cat: 'dev',     icon: '⏰', desc: 'ULIDを生成' },
    'random-number':     { cat: 'utility', icon: '🎰', desc: '乱数を生成' },
    'dice-roller':       { cat: 'utility', icon: '⚄', desc: 'サイコロを振る' },
    'list-shuffle':      { cat: 'utility', icon: '🎴', desc: 'リストをシャッフル' },
    'free-books':        { cat: 'learn',   icon: '📚', desc: '無料の本を探す' },
    'linux-distros':     { cat: 'learn',   icon: '🐧', desc: 'Linuxディストロ一覧' },
    'linux-lab':         { cat: 'dev',     icon: '💻', desc: 'ブラウザでLinux' },
    'scripts':           { cat: 'dev',     icon: '📜', desc: '便利なスクリプト集' },
    'password-generator':{ cat: 'security',icon: '🔑', desc: '安全なパスワードを生成' },
    'json-formatter':    { cat: 'dev',     icon: '🧩', desc: 'JSONを整形・検証' },
    'base64':            { cat: 'dev',     icon: '🔤', desc: 'Base64に変換' },
    'char-counter':      { cat: 'text',    icon: '📝', desc: '文字数・単語数を数える' },
    'color-picker':      { cat: 'design',  icon: '🎨', desc: 'HEX・RGB・HSLを取得' },
    'uuid-generator':    { cat: 'dev',     icon: '🆔', desc: 'UUIDを生成' },
    'timestamp-converter':{ cat: 'dev',    icon: '⏱️', desc: 'Unix時間を変換' },
    'hash-generator':    { cat: 'security',icon: '🔒', desc: 'SHAハッシュを生成' },
    'password-strength': { cat: 'security',icon: '🛡️', desc: 'パスワードの強度を測定' },
    'credit-card-validator': { cat: 'security', icon: '💳', desc: 'カード番号を検証' },
    'case-converter':    { cat: 'text',    icon: '🔡', desc: '大文字・小文字を変換' },
    'lorem-ipsum':       { cat: 'text',    icon: '📄', desc: 'ダミーテキストを生成' },
    'diff-checker':      { cat: 'dev',     icon: '🔀', desc: '2つのテキストを比較' },
    'slugify':           { cat: 'text',    icon: '🐌', desc: 'URLスラッグを生成' },
    'word-frequency':    { cat: 'text',    icon: '🗒️', desc: '単語の出現回数を集計' },
    'remove-accents':    { cat: 'text',    icon: '✍️', desc: 'アクセント記号を除去' },
    'text-repeat':       { cat: 'text',    icon: '🔁', desc: 'テキストを繰り返す' },
    'find-replace':      { cat: 'text',    icon: '♻️', desc: 'テキストを検索・置換' },
    'whitespace-cleaner':{ cat: 'text',    icon: '🧽', desc: '余分な空白を整理' },
    'morse-code':        { cat: 'text',    icon: '📻', desc: 'モールス信号に変換' },
    'binary-text':       { cat: 'text',    icon: '🔟', desc: 'テキストをバイナリに変換' },
    'rot13':             { cat: 'text',    icon: '🔄', desc: 'ROT13で変換' },
    'caesar-cipher':     { cat: 'text',    icon: '🎩', desc: 'シーザー暗号で変換' },
    'nato-phonetic':     { cat: 'text',    icon: '📢', desc: 'NATOフォネティックに変換' },
    'leetspeak':         { cat: 'text',    icon: '🤓', desc: 'Leetスピークに変換' },
    'unicode-inspector': { cat: 'text',    icon: '🔣', desc: '文字のコードポイントを表示' },
    'query-string':      { cat: 'dev',     icon: '❓', desc: 'クエリ文字列を解析' },
    'json-escape':       { cat: 'dev',     icon: '🪢', desc: '文字列をJSONエスケープ' },
    'html-to-text':      { cat: 'dev',     icon: '📰', desc: 'HTMLをテキストに変換' },
    'json-sort-keys':    { cat: 'dev',     icon: '📂', desc: 'JSONのキーをソート' },
    'color-converter':   { cat: 'design',  icon: '🖍️', desc: '色の形式を変換' },
    'color-shades':      { cat: 'design',  icon: '🪜', desc: '色の濃淡を生成' },
    'css-filter':        { cat: 'design',  icon: '🎛️', desc: 'CSSフィルターを調整' },
    'text-shadow':       { cat: 'design',  icon: '🅰️', desc: 'text-shadowを作成' },
    'neumorphism':       { cat: 'design',  icon: '🫧', desc: 'ニューモーフィズムを作成' },
    'glassmorphism':     { cat: 'design',  icon: '🧊', desc: 'グラスモーフィズムを作成' },
    'px-rem-converter':  { cat: 'design',  icon: '🔁', desc: 'PX・REMを変換' },
    'viewport-units':    { cat: 'design',  icon: '📱', desc: 'ビューポート単位をpxに変換' },
    'golden-ratio':      { cat: 'design',  icon: '🌀', desc: '黄金比で分割' },
    'grid-snap':         { cat: 'design',  icon: '▦', desc: 'グリッドに合わせる' },
    'css-clamp':         { cat: 'design',  icon: '🪟', desc: '流動的なclampを生成' },
    'spacing-scale':     { cat: 'design',  icon: '↔️', desc: '余白スケールを生成' },
    'css-button':        { cat: 'design',  icon: '🔘', desc: 'CSSボタンを作成' },
    'css-blob':          { cat: 'design',  icon: '🫠', desc: '有機的な形を作成' },
    'neo-brutalism':     { cat: 'design',  icon: '🟥', desc: 'ネオブルータリズムを作成' },
    'css-pattern':       { cat: 'design',  icon: '🔲', desc: 'CSSパターンを作成' },
    'mesh-gradient':     { cat: 'design',  icon: '🌃', desc: 'メッシュグラデーションを作成' },
    'css-noise':         { cat: 'design',  icon: '🌫️', desc: 'ノイズテクスチャを作成' },
    'hex-opacity':       { cat: 'design',  icon: '🫥', desc: '色に不透明度を追加' },
    'regex-tester':      { cat: 'dev',     icon: '🔍', desc: '正規表現をテスト' },
    'jwt-decoder':       { cat: 'dev',     icon: '🪪', desc: 'JWTをデコード' },
    'url-encoder':       { cat: 'dev',     icon: '🔗', desc: 'URLエンコード・デコード' },
    'html-encoder':      { cat: 'dev',     icon: '🏷️', desc: 'HTMLエンティティを変換' },
    'nano-id':           { cat: 'dev',     icon: '🔖', desc: 'Nano IDを生成' },
    'number-base':       { cat: 'dev',     icon: '🔢', desc: '基数を変換' },
    'gradient-generator':{ cat: 'design',  icon: '🌈', desc: 'CSSグラデーションを作成' },
    'palette-generator': { cat: 'design',  icon: '🖌️', desc: '配色を生成' },
    'shadow-generator':  { cat: 'design',  icon: '🌑', desc: 'box-shadowを作成' },
    'radius-generator':  { cat: 'design',  icon: '⬜', desc: 'border-radiusを作成' },
    'contrast-checker':  { cat: 'design',  icon: '🌗', desc: 'WCAGコントラスト比を確認' },
    'type-scale':        { cat: 'design',  icon: '📐', desc: 'タイプスケールを生成' },
    'sort-lines':        { cat: 'text',    icon: '🔠', desc: '行をソート' },
    'remove-duplicate-lines': { cat: 'text', icon: '🧹', desc: '重複行を削除' },
    'remove-empty-lines':{ cat: 'text',    icon: '✂️', desc: '空行を削除' },
    'reverse-lines':     { cat: 'text',    icon: '🔃', desc: '行を逆順に' },
    'extract-urls':      { cat: 'text',    icon: '🌐', desc: 'テキストからURLを抽出' },
    'extract-emails':    { cat: 'text',    icon: '📧', desc: 'テキストからメールを抽出' },
    'passphrase-generator': { cat: 'security', icon: '🔐', desc: '覚えやすいパスフレーズを生成' },
    'random-string':     { cat: 'security', icon: '🎲', desc: 'ランダムな文字列を生成' },
    'secret-key':        { cat: 'security', icon: '🗝️', desc: 'シークレットキーを生成' },
    'unit-converter':    { cat: 'utility', icon: '📏', desc: '単位を変換' },
    'length-converter':      { cat: 'utility', icon: '📏', desc: '長さの単位を変換' },
    'weight-converter':      { cat: 'utility', icon: '⚖️', desc: '重さの単位を変換' },
    'temperature-converter': { cat: 'utility', icon: '🌡️', desc: '温度の単位を変換' },
    'speed-converter':       { cat: 'utility', icon: '🏎️', desc: '速度の単位を変換' },
    'area-converter':        { cat: 'utility', icon: '🗺️', desc: '面積の単位を変換' },
    'volume-converter':      { cat: 'utility', icon: '🫗', desc: '体積の単位を変換' },
    'data-converter':        { cat: 'utility', icon: '💾', desc: 'データ量の単位を変換' },
    'aspect-ratio':      { cat: 'utility', icon: '🖥️', desc: 'アスペクト比を計算' },
    'compound-interest': { cat: 'utility', icon: '💰', desc: '複利を計算' },
    'percentage-calculator': { cat: 'utility', icon: '📊', desc: 'パーセントを計算' },
    'date-diff':         { cat: 'utility', icon: '📆', desc: '2つの日付の差を計算' },
    'roman-numeral':     { cat: 'utility', icon: '🏛️', desc: 'ローマ数字を変換' },
    'profit-margin':     { cat: 'utility', icon: '📈', desc: '利益率を計算' },
    'discount-calculator': { cat: 'utility', icon: '💸', desc: '割引後の価格を計算' },
    'vat-calculator':    { cat: 'utility', icon: '🪙', desc: '税込・税抜を計算' },
    'tip-calculator':    { cat: 'utility', icon: '🍽️', desc: 'チップと割り勘を計算' },
    'break-even':        { cat: 'utility', icon: '📉', desc: '損益分岐点を計算' },
    'loan-payment':      { cat: 'utility', icon: '🏦', desc: 'ローンの返済額を計算' },
    'age-calculator':    { cat: 'utility', icon: '🎂', desc: '生年月日から年齢を計算' },
    'date-add':          { cat: 'utility', icon: '📅', desc: '日付を足し引き' },
    'countdown':         { cat: 'utility', icon: '⏳', desc: '残り時間をカウント' },
    'bmi-calculator':    { cat: 'utility', icon: '🏋️', desc: 'BMIを計算' },
    'ratio-simplifier':  { cat: 'utility', icon: '➗', desc: '比を簡約' },
    'duration-converter':{ cat: 'utility', icon: '⌛', desc: '期間を変換' },
    'cagr-calculator':   { cat: 'utility', icon: '🌱', desc: 'CAGRを計算' },
    'inflation-calculator': { cat: 'utility', icon: '💹', desc: 'インフレの影響を計算' },
    'prime-checker':     { cat: 'utility', icon: '#️⃣', desc: '素数を判定' },
    'factorial-calculator': { cat: 'utility', icon: '❗', desc: '階乗を計算' },
    'proportion-calculator': { cat: 'utility', icon: '⚖️', desc: '比例を計算' },
    'running-pace-calculator': { cat: 'utility', icon: '🏃', desc: 'ペースを計算' },
    'calorie-calculator': { cat: 'utility', icon: '🍎', desc: 'カロリーを計算' },
    'fuel-cost-calculator': { cat: 'utility', icon: '⛽', desc: '燃料費を計算' },
    'electricity-cost-calculator': { cat: 'utility', icon: '💡', desc: '電気代を計算' },
    'dpi-calculator':    { cat: 'utility', icon: '🖨️', desc: '印刷サイズを計算' },
    'resolution-scaler': { cat: 'utility', icon: '⬛', desc: '解像度を変更' },
    'timezone-converter':{ cat: 'utility', icon: '🌍', desc: '時刻を変換' },
    'stopwatch':         { cat: 'utility', icon: '⏲️', desc: '時間を計測' },
    'countdown-timer':   { cat: 'utility', icon: '🔔', desc: 'カウントダウンタイマー' },
    'pomodoro-timer':    { cat: 'utility', icon: '🍅', desc: 'ポモドーロで集中' },
    'barcode-generator': { cat: 'utility', icon: '📇', desc: 'バーコードを生成' },
    'wifi-qr':           { cat: 'network', icon: '📲', desc: 'WiFiのQRを生成' },
    'csv-to-json':       { cat: 'data',    icon: '🧾', desc: 'CSVをJSONに変換' },
    'json-to-csv':       { cat: 'data',    icon: '📑', desc: 'JSONをCSVに変換' },
    'csv-viewer':        { cat: 'data',    icon: '🗂️', desc: 'CSVを表で表示' },
    'csv-to-markdown':   { cat: 'data',    icon: '📋', desc: 'CSVをMarkdown表に変換' },
    'json-to-yaml':      { cat: 'data',    icon: '🧬', desc: 'JSONをYAMLに変換' },
    'sql-insert':        { cat: 'data',    icon: '🛢️', desc: 'CSVをSQLに変換' },
    'json-flatten':      { cat: 'data',    icon: '🪺', desc: 'JSONをフラットにする' },
    'json-unflatten':    { cat: 'data',    icon: '🪆', desc: 'JSONをネストに戻す' },
    'json-to-query':     { cat: 'data',    icon: '⛓️', desc: 'JSONをクエリ文字列に変換' },
    'json-diff':         { cat: 'data',    icon: '🆚', desc: '2つのJSONを比較' },
    'number-stats':      { cat: 'data',    icon: '🧮', desc: '数値リストを集計' },
    'csv-transpose':     { cat: 'data',    icon: '🔄', desc: 'CSVの行と列を入れ替え' },
    'file-type-detector':{ cat: 'files',   icon: '🔬', desc: 'ファイルの形式を判定' },
    'file-hash':         { cat: 'files',   icon: '🔏', desc: 'ファイルのハッシュを計算' },
    'file-to-base64':    { cat: 'files',   icon: '📤', desc: 'ファイルをBase64に変換' },
    'base64-to-file':    { cat: 'files',   icon: '📦', desc: 'Base64をファイルに変換' },
    'text-to-file':      { cat: 'files',   icon: '💾', desc: 'テキストをファイルで保存' },
    'friends':           { cat: 'sns',     icon: '💬', desc: 'フレンドとチャット' },
    'events':            { cat: 'sns',     icon: '📅', desc: 'イベントを見る' },
    'campus':            { cat: 'sns',     icon: '🏫', desc: 'バーチャルキャンパス' },
    'typing':            { cat: 'learn',   icon: '⌨️', desc: 'タイピングゲーム' },
    'profile':           { cat: 'sns',     icon: '👤', desc: 'マイプロフィール' },
  };

  // Páginas que não são "ferramentas" e ficam de fora do catálogo/launcher.
  const EXCLUDE = new Set(['index', 'login', 'register', 'intro', 'admin', '']);

  // Extrai "qr-generator" de "pages/qr-generator.html" / "../qr-generator.html".
  window.tavernaBasename = function (href) {
    const file = String(href).split('/').pop() || '';
    return file.replace(/\.html(?:[?#].*)?$/i, '');
  };

  // Monta o catálogo juntando os links da nav (window.TAVERNA_NAV) com os
  // metadados acima. Retorna [{ label, href, base, cat, icon, desc }].
  window.tavernaGetCatalog = function () {
    const nav = window.TAVERNA_NAV || {};
    const rows = [...(nav.tools || []), ...(nav.snsItems || [])];
    const seen = new Set();
    const out = [];
    for (const [label, href] of rows) {
      const base = window.tavernaBasename(href);
      if (EXCLUDE.has(base) || seen.has(base)) continue;
      const meta = window.TAVERNA_TOOLS_META[base];
      if (!meta) continue; // sem metadados = não listamos (ex.: サイト紹介)
      seen.add(base);
      out.push({ label, href, base, cat: meta.cat, icon: meta.icon, desc: meta.desc });
    }
    return out;
  };

  /* ---- Favoritos e recentes (local-first, igual ao Jellykit) ---- */
  const FAV_KEY = 'taverna_fav_tools';
  const RECENT_KEY = 'taverna_recent_tools';
  const RECENT_MAX = 8;

  function readList(key) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(v) ? v : [];
    } catch (_) {
      return [];
    }
  }
  function writeList(key, list) {
    try {
      localStorage.setItem(key, JSON.stringify(list));
    } catch (_) {
      /* storage cheio/bloqueado: ignora silenciosamente */
    }
  }

  window.tavernaFavs = () => readList(FAV_KEY);
  window.tavernaIsFav = (base) => readList(FAV_KEY).includes(base);
  window.tavernaToggleFav = function (base) {
    const list = readList(FAV_KEY);
    const i = list.indexOf(base);
    if (i >= 0) list.splice(i, 1);
    else list.push(base);
    writeList(FAV_KEY, list);
    return i < 0; // true = agora é favorito
  };

  window.tavernaRecent = () => readList(RECENT_KEY);
  window.tavernaPushRecent = function (base) {
    if (!base || !window.TAVERNA_TOOLS_META[base]) return;
    const list = readList(RECENT_KEY).filter((b) => b !== base);
    list.unshift(base);
    writeList(RECENT_KEY, list.slice(0, RECENT_MAX));
  };
}
