# 共通コンポーネント一覧

すべてのコンポーネントは css/components.css（Header/Footerはlayout.css）に定義。
STUDIO移植時は、この一覧の単位でコンポーネント登録すると全ページで使い回せる。

| # | コンポーネント | クラス | 使用ページ | 仕様 |
|---|---|---|---|---|
| 1 | Header | `.site-header` | 全ページ | ロゴ左 / ナビ右5項目 / お問い合わせのみボタン型 / 白背景・下線 / sticky / SPハンバーガー |
| 2 | Footer | `.site-footer` | 全ページ | ブランド左 + リンク6項目（会社概要 / サービス / 初めての方へ / 移転の考え方 / プロフィール / お問い合わせ）+ コピーライト |
| 3 | CTA Section（split型） | `.cta.cta--split` | TOP / BEGINNER / PROFILE | ネイビー帯。左タイトル / 中リード / 右白ボタン |
| 4 | CTA Section（center型） | `.cta.cta--center` | SERVICE / COLUMN / 記事 | ネイビー帯。中央寄せ |
| 5 | Primary Button | `.btn.btn--primary` | 全ページ | ネイビー地 × 白文字 / 高さ56px / 角丸8px |
| 6 | Secondary Button | `.btn.btn--secondary` | TOP / SERVICE / 記事ほか | 白地 × ネイビー枠 / 高さ56px / 角丸8px |
| 7 | White Button | `.btn.btn--white` | CTA内 | 白地 × ネイビー文字（ネイビー背景用） |
| 8 | Section Title | `.section-title` (`--center`) | 全ページ | H2 36px Bold / 左揃え基本・中央は修飾クラス |
| 9 | 2カラムセクション | `.split` (`--reverse`) | TOP / SERVICE / BEGINNER / PROFILE | 左右50%・gap64px / SP縦積み |
| 10 | 3カードセクション | `.card-row` + `.card` | SERVICE / BEGINNER / PROFILE | 白カード・線画アイコン・中央揃え / SP1列 |
| 11 | 特徴3項目 | `.feature-list` + `.feature-item` | TOP | アイコン円 + タイトル + 説明文 |
| 12 | 記事カード（縦型） | `.article-card` | COLUMN | 角丸12px / 画像16:9 / 全体リンク / ホバー1.02倍 |
| 13 | 記事カード（横型） | `.article-card.article-card--h` | TOP | 左画像42% + 右タイトル + 矢印 |
| 14 | 公開予定リスト | `.upcoming-list` | COLUMN | アイコン円 + タイトル + シェブロン（リンクなし） |
| 15 | チェックリスト | `.check-list` | BEGINNER / CONTACT | 2列 / ネイビー丸チェック / SP1列 |
| 16 | 条件4項目カード | `.cond-card` | BEGINNER | 白カード内に4行（アイコン + 項目名） |
| 17 | STEPフロー（番号型） | `.steps` + `.step` | BEGINNER(5STEP) | 白カード + 番号円 + 矢印 / SP縦 |
| 18 | STEPフロー（アイコン型） | `.steps.steps--icon` | CONTACT(4STEP) | アイコン大円 + STEP番号 + ラベル |
| 19 | プロフィールブロック | `.profile-list` | PROFILE | 白カード内リスト（アイコン + 経歴4項目） |
| 20 | 経験リスト | `.dash-list` | PROFILE | ネイビーダッシュ付き縇条書き |
| 21 | Contact Form | `.contact-form` | CONTACT | 幅700px / 枠線ボックス / ラベル左・入力右 / 入力欄角丸8px / エラー赤文字 |
| 22 | Simple Diagram Block | `.flow-chart` | SERVICE | ご希望条件→市場の状況→ご提案→ご判断（最終のみネイビー反転） |
| 23 | 約束ブロック | `.promise` + `.promise-copy` | TOP / SERVICE / PROFILE / CONTACT | 中央寄せ・余白大・行間2.3 |
| 24 | Hero（2カラム） | `.hero--top` / `.hero--sub` | TOP(850px) / SERVICE・PROFILE(700px) | 左コピー / 右写真（右端まで） |
| 25 | Hero（中央） | `.hero--center-tall` / `--center-short` | BEGINNER(500px) / COLUMN・CONTACT(450px) | 中央寄せテキストのみ |

## アイコン（assets/icons/ / 線画・ネイビー#00204E・stroke2）

clipboard（条件整理）/ chat（対話）/ handshake(契約・案内) / people(社員数) / recruit(採用) /
workstyle(働き方) / pin(立地) / area(広さ) / yen(予算) / calendar(時期・経営年数) /
mail(問い合わせ) / building(物件・会社) / building-tree(この場所) / person(人物) /
doc(記事) / rocket(スタートアップ) / check-circle / guide
