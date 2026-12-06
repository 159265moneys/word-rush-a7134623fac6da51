# 作業メモ

2026-12-06 / 完成・公開済み。作業場所 `/Users/shabutarou/Desktop/ドパTOEIC`。

ユーザーの最終方針: ポップなカートゥーン。パチンコは演出の雰囲気のみ。GitHub Pages公開、Safariホーム追加。100秒と4連正解抽選開始の解釈は伝達済み。スケジュール/heartbeat/自動再開は作成しない。

- 120語、4択、100秒、確変R1〜R5、特殊抽選、ミス消灯、BGM/SE、対応端末振動、復習、PWAを実装。
- 公式参考資料をreferences/へDL。配布対象から除外。
- 最新追加依頼: 特殊出現率を半減。銀7.5%、金4%、虹1.5%、合計13%。倍率は変更なし。
- 16ロジックテスト（2万回答耐久含む）、Chromium/WebKitの7画面サイズ、両ブラウザのオフライン起動・ゲーム実行を通過。
- 評価agent: gameplay_review / uiux_review / effects_review。初回A→指摘修正→再評価で全担当AA（詳細QA.md）。
- 無読解連打対策の200点減点（0下限）、近義語排除、安全領域重なり、44px操作ボタン、粒子による文字遮蔽、BGMの早期飽和、ミス時射撃、加算文字スプライト化を修正。
- WebKitでリサイズ時の中央位置がずれるバグを明示的なfixed中央配置で修正。
- GitHub: https://github.com/159265moneys/dopa-toeic
- Pages: https://159265moneys.github.io/dopa-toeic/
- GitHub Pagesは初回設定前の失敗とartifactメタデータ反映待ちの失敗を解消し、公開成功を確認済み。公開画面の実操作も確認。
- 実機iPhoneの物理タッチ/音の聴感は未確認。Safari振動は非対応、対応ブラウザのみ動作。
- 残タスクなし。将来の変更は同じmainへpushすると検証・再公開される。定期スケジュールなし。
