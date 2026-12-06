# ドパTOEIC — WORD RUSH

100秒で単語を撃ち抜く、カートゥーンの4択アーケード。

**プレイ:** https://159265moneys.github.io/dopa-toeic/

Safariで開き、共有 →「ホーム画面に追加」で縦画面のアプリとして起動できます。

## 開発

```sh
npm ci
npm run dev
```

`http://localhost:4173`。ランタイムはHTML/CSS/JavaScript/Web Audioのみ。ビルド後の`dist/`を静的配信します。

```sh
npm test
npx playwright install chromium webkit
npm run test:browser
npm run build
```

テストは抽選率、確変、倍率、時計停止、2万回答耐久、二重入力、近義語排除、ブラウザの画面・操作・サイズ変更を対象にしています。

## ゲーム

- 100秒 / 通常5秒、確変3秒。
- 4連続正解から確変抽選、10連続で確定。
- 5問中3・4・5正解で、50・60・75%の継続抽選。
- 赤 → 青 → 銀 → 金 → 虹のRUSH。通常得点に対し2・2.4・3・3.4・4倍。
- スペシャルは銀7.5%、金4%、虹1.5%。正解時2・5・10倍と確変保証。
- ミスでコンボ・演出を即リセット。連打対策の200点減点（0点下限）。
- カットイン・回答演出・一時停止中はタイマー停止。

[詳細ルール](docs/GAME_RULES.md) / [評価・検証](docs/QA.md) / [参考資料](references/README.md)

## 素材

キャラはオリジナル生成画像。文字と効果はオリジナルPNGスプライトで、`scripts/sprites.mjs`から再生成可能です（日本語フォントのある環境が必要）。音楽・SEはWeb Audioによるオリジナル合成音。

## 配信と端末

mainへのpushでテスト・ビルド後GitHub Pagesに反映。定期実行の仕組みはありません。

PWAの初回オンライン起動後はオフラインでも起動できます。iOS Safariは振動API非対応のため、振動は対応端末のみ。実機iPhoneのスピーカー・タッチ・切り欠きの最終確認は別途必要です。
