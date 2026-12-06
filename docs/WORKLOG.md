# 作業メモ

2026-12-06 / 初版実装済み。作業場所 `/Users/shabutarou/Desktop/ドパTOEIC`。

ユーザーの最終方針: ポップなカートゥーン。パチンコは演出の雰囲気のみ。GitHub Pages公開、Safariホーム追加。100秒と4連正解抽選開始の解釈は伝達済み。スケジュール/heartbeat/自動再開は作成しない。

- 120語、4択、100秒、確変R1〜R5、特殊抽選、ミス消灯、BGM/SE、対応端末振動、復習、PWAを実装。
- 公式参考資料をreferences/へDL。配布対象から除外。
- 14ロジックテスト（2万回答耐久含む）通過。
- Chromium/WebKitのブラウザ検証中。リサイズ直後のテスト同期を修正。
- 評価agent: gameplay_review / uiux_review / effects_review。製品コードは親だけ編集。
- ローカルサーバ: `npm run dev`、port4173。
- 次: レビュー問題修正→再検証→GitHub Pages初回公開→評価継続・修正版push。
