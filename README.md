# kenjineer-code.github.io
法的文書用（規約・プライバシーポリシー）

## ゲーム紹介ページ

`nova-and-the-sky-palace.html` は『ノヴァと空の宮殿』の静的な紹介ページ。Android版は2026年10月10日、iPhone版は2026年11月7日に配信を開始した。スクロール演出・アニメーション・独自JavaScriptは使用しない。PVは公開版 `https://youtu.be/YwXzgvj_kXY` を手動再生する。トップページと紹介ページの製品情報欄に、App StoreとGoogle Playの日本語バッジ付きリンクを掲載する。プライバシーポリシーとデータ削除の案内は、紹介ページの製品情報欄から既存の `/privacy` と `/delete-request.html` にリンクする。

紹介文・製品情報・キービジュアル・宣伝文字なしのゲーム画面は、Google Driveの「ノヴァと空の宮殿｜報道用素材」を参照。`assets/nova/release/` にWebPとして保存し、Driveへの画像直リンクは使わない。仲間紹介の4点はオーナー提供の2026年9月30日のイラスト。公式YouTubeと公式Xはオーナー指定のURLを使用する。キャラクターの名前・年齢・セリフ・バックストーリーは、`celestial_bastion` の `CharacterStatusWindow` が参照する `assets/l10n/app_ja.arb` の `characterName/Age/Quote/Desc` を掲載する。

## privacy.html の多言語基盤

`privacy.html` は GitHub Pages 標準の Jekyll ビルドで多言語ルーティング（`?lang=<locale>` 選択・英語フォールバック・switcher）を提供する。設計判断の詳細は `kenjineer-code/celestial_bastion` リポジトリの `docs/adr/0018-privacy-html-jekyll-per-locale-routing.md` を参照。

- 公開/計画中のロケール一覧: `_data/locales.yml`
- バージョン・最終更新日（全ロケール共有）: `_data/legal_meta.yml`
- ローカル検証（依存ライブラリ不要、bash + jekyll のみ）:
  ```
  jekyll build
  bash scripts/check-privacy-locales.sh
  ```

Google Playバッジ：`assets/google-play-badge-ja.png`。Google公式配布元：`https://play.google.com/intl/en_us/badges/static/images/badges/ja_badge_web_generic.png`。加工せず縦横比を維持して使用する。

App Storeバッジ：`assets/app-store-badge-ja.svg`。Apple公式配布元：`https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/ja-jp`。


## Cruxevo：ナンバープレース 紹介ページ

`cruxevo-nanpure.html` は、2026年10月24日に正式リリースしたCruxevoシリーズ第一弾の紹介ページ。ホームのゲーム紹介からリンクし、両ページにGoogle Playへの導線を設置。シリーズ名の由来、サポートモード、36種類の解法解説、プレイ画面、製品情報を掲載する。既存の `/cruxevo/nanpure/` は法務情報の入口として維持する。

画像はオーナー提供の日本語画面4点と、アプリの既存日本語タイトル・アイコンをWebP化して `assets/cruxevo/nanpure/` に保存。元の縦横比を保ち、画面画像から拡大表示できる。画像内の文字を含め、紹介には「ナンプレ」「ナンバープレース」を使用する。法務ページは変更対象外。

## Cruxevo: 光のロジック - 美術館 紹介ページ

cruxevo-lumen-grid.html はCruxevoシリーズ第二弾の紹介ページ。ホームのゲーム紹介からリンクし、両ページにGoogle Playへの導線を設置。基本ルール、サポートモード、段階ヒント、仮置き、難易度と製品情報を掲載する。

画像はオーナー提供の日本語のゲーム画面4点、タイトル画像、アプリアイコンを assets/cruxevo/lumen-grid/ に保存。法務情報は既存の /cruxevo/lumengrid/ へリンクする。

## Cruxevo: 橋かけパズル 紹介ページ

`cruxevo-hashi.html` はCruxevoシリーズ第三弾の紹介ページ。ホームのゲーム紹介からリンクし、両ページにGoogle Playへの導線を設置する。基本ルール、サポートモード、段階ヒント、仮置き、難易度と製品情報を掲載する。

オーナー提供の日本語ゲーム画面4点と、アプリの日本語タイトル画像・アイコンを `assets/cruxevo/hashi/` に保存する。プライバシーポリシーと利用規約は既存の `/cruxevo/bridgegrid/` 配下へリンクする。

## 対戦！ドボンじゃく プライバシーポリシー

正本はアプリ側の `dobon_concentration/docs/site/dobon-privacy.html`。修正は正本で行い、サイト直下の `dobon-privacy.html` にそのままコピーする。アプリから参照する固定URL `https://kenjineergames.com/dobon-privacy.html` を維持し、既存の多言語基盤とは分けて管理する。

## 対戦！ドボンじゃく 紹介ページ

`dobon-concentration.html` は開発中の『対戦！ドボンじゃく』（Dobon! Memory Duel）の紹介ページ。ホームのゲーム紹介からリンクし、基本ルール、気配とみやぶる、3つの遊び方、製品情報を掲載する。イラストはアプリの既存素材から切り出し、`assets/dobon/` にWebPで保存。配信後はホームの作品欄と紹介ページの製品情報欄にストアリンクを追加する。

Cloudflare Pages の `functions/dobon-privacy.html.js` は専用ポリシーだけを内部で読み出し、拡張子付きの固定URLを維持する。

ゲーム画面はAndroid内部テスト版（1.0.10、ビルド19）をエミュレーターで撮影し、OSの上下のバーを除いて `assets/dobon/screens/` に保存。ホーム、CPU対戦、練習中の強い気配・見破り成功・ドボン、レートランキングの6枚を掲載する。

## 無料ブラウザゲーム

トップページの「すぐに遊べる無料ブラウザゲーム」欄（`#browser-games`）から、`/mitsuo/` の『フーデリ黙示録　みつお』へ直接リンクする。画像は `assets/mitsuo/title.webp`（ゲーム画面）。
