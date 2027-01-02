# 動画用レースログ（hfgp-video-replay 形式 版1）

d164 で実装、d171 で見どころ（`formatFeatures: ["highlights-v1"]`）、d173 で `trim-pop-v1`、d175 で選手情報（`racer-profile-v1`）を追加。指示書 `HFGP_video_log_implementation_spec_v2.md`（動画制作用ログ強化・実装指示書【意見反映版】）に沿っています。リプレイ動画アプリはこのファイルを読みます。

## 1. 使い方（ゲーム側）

- 設定「動画用ログを記録する」がオンなら、各レースを裏で記録します（初期値オン、`localStorage honorGP.vlog` = on / off）。切り替えは次のレースから効きます。
- ファイルになるのは、結果画面かタイムアタックの結果カードで「リプレイ保存」を押したときだけです。押さずに次へ進むと、その記録は消えます。履歴はなく、localStorage や IndexedDB にも残しません。
- 6艇デモでは、上部の「結果で待つ：オン」にすると結果画面で止まり、保存できます。オフのときは結果画面に「次へ進むと、このリプレイは保存できません（N秒後に次のレース）」と出ます。保存ボタンを押すと自動進行は止まります。
- 対象：6艇デモ、進入ありのレース、レース練習、節間、タイムアタック。6艇スタート練習と挙動検証は対象外です。
- ファイル名：`hfgp_video_<版>_<日時>_<raceId>.json.gz`。gzip（CompressionStream）が使えない環境では `.json` になります。

## 2. 収録範囲

- 時刻 `t` は秒で、大時計が0になった瞬間（スタート合図）が0です。
- 開始は −20 秒です。待機行動がそれより短いときは、記録できた最初の時刻から始まります（6艇デモ（進入なし）は約 −15 秒、タイムアタックは約 −12 秒）。記録していない時間を作って書き足すことはしません。不足は `timing.actualStartSec` と `quality.missingLeadSec` で分かります。動画側は待機カットなどで補ってください。
- 終了は、レースが決まった時刻 `timing.decidedSec` の5秒後です。レースが決まる時刻は、全艇ゴール、事故後の着順確定から結果へのスキップ、不成立、タイムアタックのゴールか失敗のいずれかです。
- 後走の5秒は実際の物理計算のままです（`postRoll.source = "live"`）。タイムアタックは結果カードでゲームが止まるため、止まった後は、レバーを戻して惰性で減速する計算で埋めます（`"live+coast"`）。どこから埋めたかは `quality.coastFromSec` と、イベント `coast_start` / `coast_end` で分かります。
- 終了理由（`quality.endReason`）：`finished`、`skipped_after_accident`、`no_race`、`timeout`、`no_record`（TA失敗）、`partial`（未決着で保存）、`ram_limit`。

## 3. 60Hz の取り方

- 物理計算は毎ステップ（通常 1/120 秒、端末によって変わる）で全艇を写し取ります。それを `t = sampleOriginSec + i/60` の格子に直線補間で並べます。描画のFPS、倍速、停止には左右されません。
- 向き（heading）と横すべり（slip）は、±π をまたがない近い側で補間します。flags、lap、rank、fx、fy は補間せず、近い方の値を使います。
- 1ステップで艇が瞬間移動したとき（3m を超え、速度から見てありえない移動）は補間しません。flags に `jump`（256）を立て、イベント `discontinuity` を出します。

## 4. ファイルの中身

```
{ format: "hfgp-video-replay", formatVersion: 1, formatFeatures: ["highlights-v1"], gameVersion, raceId, createdAt,
  header: { mode, sg, setsu, entryResult, entries[], playerNo, conditions, venue, units, flags, model, audio, effectSeed },
  timing: { sampleHz: 60, requestedStartSec: -20, sampleOriginSec, actualStartSec, actualEndSec, samples, decidedSec, postRoll },
  boatOrder: [1,2,3,4,5,6], fields: [...27 項目（d573まで 26）], events: [...], results: {...}, highlights: {...}, terminalSnapshot, quality,
  frames: [ [t, [艇1の値], [艇2の値], …], … ] }
```

- `frames` の艇の並びは `boatOrder` の順です。値の並びは `fields` の順です。
- `entries[]` には、艇番、名前、級、色（`colors` = [艇体, 番号]）、コース、スロー/ダッシュ、プレイヤーかどうか、モーター（deashi / mawari / nobi）、チルト、体格 `body` が入ります。`body = {sex: "m"/"f", heightCm, weightKg, rideWeightKg}`（d172。`rideWeightKg` は最低体重に満たないとき重りを足した乗艇時の重さ）。身長と性別でレーサーモデルの見た目を変えてください（体重は見た目には使わなくて構いません）。タイムアタックと、節間以外のレースのプレイヤーは標準の体格（男子・165cm・52kg）です。
- `conditions` には、周回数（2周戦なら2）、風向き、風速、風ベクトル、潮流、波、雨、安定板、気温、潮位が入ります。
- d217 ナイトレース（formatFeatures `night-v1`）：`conditions.timeOfDay` が `"night"` か `"day"`、`conditions.lighting` が `"floodlights"`（照明）か `"daylight"`。レースの中身は昼と同じで、見た目だけの違いです。ゲーム内の夜は、水面を暗くし、コースの両岸に40m間隔で並ぶ照明の光が水面に落ちる描き方です（照明柱は岸から7m外、光の輪は半径約72m）。動画アプリは timeOfDay が night なら夜の表現にしてください。
- d229 夕方（formatFeatures `evening-v1`）：`conditions.timeOfDay` が `"evening"`、`conditions.lighting` が `"sunset"`。昼・夜と同じく見た目だけの違いで、レースの中身は変わりません。夕方になるのは、ゲームの設定「時間帯」＝夕方のとき、または節間の秋で発走15:30以降（11R・12R）・冬で発走15:00以降（10R〜12R）のとき（`race.startTime` に発走時刻、`race`/`setsu` に日とレース番号）。ナイター設定が優先されます。ゲーム内では画面に薄い橙色をかけるだけです。動画アプリは timeOfDay が evening なら夕方の表現にしてください。`evening-v1` の無い古いログには evening は出てきません（timeOfDay は day か night）。
- d235 コースの形（formatFeatures `venue-geometry-v1`、`venue.courseVersion` 2、`venue.venueId` "suminoe"）：住之江の図をもとにコースを作り直しました。座標の取り方は前と同じです（x はマーク線方向、1マーク +150・2マーク −150、y=0 がマーク線、+y がスタンド側＝スタートの直線、画面と同じく +y は下）。`venue.stand` / `venue.back` はマーク線から壁までの距離（m）を [x, 距離] で 2マーク・中央・1マークの3点（スタンド側 63/51/45、対岸側 67/75/85）。3点の間は直線、マークより外は端の区間をそのまま延ばします。`behind1` / `behind2` はマークの後ろの水面（70 / 120m）。`outline` は水面の外形（スタンド側を 2M→1M、続いて対岸側を 1M→2M の順に並べた多角形、y は対岸側が負）。スタートライン（スリット）はスタンドに直角なので、マーク線に対して少し斜めです：`x = startLineK × y`（startLineK 0.06、y>0 の側だけ）。`laneYAtSlit` は各コースがスリットを通る位置（マーク線から m）。各コースはスリットに直角（スタンドと平行）に走ります。`courseVersion` 1（d234 まで）のログは ±58m の長方形・スリットは x=0 の直線です。
- d236 コースが2つに：練習コース（`venue.venueId` "standard"、`courseVersion` 1、d234 までのコース：両側58mの長方形、`behind1` 50・`behind2` 160、スリットはまっすぐ `startLineK` 0）と住之江（"suminoe"、`courseVersion` 2、上の d235 の形）。どちらのログにも `stand`・`back`・`outline`・`startLineK`・`laneYAtSlit` が入るので、場の形はこれで描けます。`venue.name` は「練習コース」か「住之江」。`venueId` の無い古いログは練習コースです。
- d250 場の配置（formatFeatures `venue-layout-v1`。リプレイ側の要望書 2026-11-07 への回答）：`header.venue` に次を足しました。前からある項目（`markX`・`startLineX`・`stand`・`back`・`outline` など）はそのまま残しています。標準水面（練習コース）のログにも同じ項目が入ります。座標は走行フレームと同じです。
  - `marks`：`[{name, x, y}]`（1M・2M。今はどちらの場も x = ±150、y = 0）。
  - `startLine`：スタートラインの両端 `[[x, y], [x, y]]`。マーク線（y 0）からスタンド側の壁まで（なにわ `[[0,0],[3.05,50.88]]`、練習コース `[[0,0],[0,58]]`）。x = `startLineK` × y。
  - `course`：`{xMin, xMax, yMin, yMax}`。走れる水面を囲む四角（なにわ −270/220/−89.67/72.6、練習 −310/200/−58/58）。
  - `water`：水面の外形の多角形。`outline` と同じ点です（スタンド側を 2M→1M、対岸側を 1M→2M）。
  - `standsSide`：観客席の側。どちらの場も `"+y"`。`stands`：null（本編にスタンドの建物は無いので、リプレイ側で置いてください）。
  - `clock`：大時計 `{x, y, onBank: true}`。スタンド側の岸の真ん中（x 0、y はその岸の位置）。本編は画面の右上に出すだけで、水面には描いていません。
  - `pit`：`{x, y: [1〜6号艇の y], exitHeading: 0}`。ピットは2Mの後ろのスタンド側、艇は1M向き（heading 0）、1号艇がいちばん内側。
  - `lights`：ナイター照明の柱。`{spacing: 40, offset: 7, poles: [[x, y], …]}`。`poles` は本編が置いている柱の位置そのもの（両岸に40mごと・岸から7m外、両端に3本ずつ）。d250 で、コースを切り替えても柱が最初のコースの位置のままだった不具合を直しました。
  - `waterType`：`salt`（練習コース）／`fresh`（なにわ）。`scenery`：`suburban`（練習コース）／`urban`（なにわ）。
  - `distMarks`：水面の距離標識 `[[スタートラインまでの m, 色], …]`（200・150・100・45・40・30・5）。
  - `jikkyoStyle`：そのレースの実況の設定（`std` 標準 / `hot` 熱血 / `off` なし）。場ではなくプレイヤーの設定です。
  - d402〜: `conditions.tideFlowVec {cx, cy}`（潮の流れ m/s、+x ＝ 1M 向き、+y ＝ スタンド向き。`tideFlow` は従来どおり x 成分）。艇が実際に受ける流れは岸寄りほど弱い（フレームの位置に既に含まれる）。
  - d400〜: `conditions.waterTemp`（水温 ℃、無ければ null）。`conditions.temp` は気温。
  - 風と潮の向き（前からの項目）：`conditions.windVec {wx, wy}` は**風が吹いていく向き**（+x ＝ 1M へ向かう ＝ 追い風、+y ＝ スタンド側へ）。`conditions.tideFlow` は流れの向きで +x が正（1M へ流れる）。なにわは淡水で潮が無いので `tideFlow` 0、`tideLv` null。
- `effectSeed` は raceId から作ったハッシュです。しぶきなどの演出の乱数に使ってください（ゲームの乱数は進めていません）。
- `terminalSnapshot` は最後の時刻（決着の5秒後）の全艇の状態です。

### 4.1 フィールド（版1、27項目。26 は d574 から）

| # | 名前 | 単位・意味 | 小数 |
|---|---|---|---|
| 0 | x | m、+x = 2D画面の右（1M側） | 2 |
| 1 | y | m、+y = 2D画面の下 | 2 |
| 2 | heading | rad、0 = +x、+ は +y 側へ回る向き | 3 |
| 3 | v | m/s、艇首方向の速さ | 2 |
| 4 | bank | rad、艇の傾き（+ = 右下がり） | 3 |
| 5 | slip | rad、進行方向 − 艇首方向 | 3 |
| 6 | hop | m、跳ねの高さ | 3 |
| 7 | wil | ウィリーの艇首上げ量 | 3 |
| 8 | porp | ポーポイズの量 | 3 |
| 9 | roll | −1〜1、選手の体重移動（+ = 右） | 3 |
| 10 | pitch | −1〜1、選手の姿勢（+ = 前傾、− = 起こす） | 3 |
| 11 | steer | −1〜1、実際に効いたハンドル | 3 |
| 12 | thr | 0〜1、実際に効いたレバー | 3 |
| 13 | splashK | しぶきの強さ | 3 |
| 14 | rpm | 0〜1.15、エンジン音の高さの指標（回転数そのものではない） | 3 |
| 15 | vl | m/s、横方向の速さ | 2 |
| 16 | yaw | rad/s、回頭の速さ | 3 |
| 17 | wakeBump | 引き波を越えた衝撃 | 3 |
| 18 | flags | ビットの和（下表） | 整数 |
| 19 | lap | 周回数 | 整数 |
| 20 | rank | 現在の順位（0 = 順位なし） | 整数 |
| 21 | fx | 落水した選手の x（落水中以外は null） | 2 |
| 22 | fy | 落水した選手の y（落水中以外は null） | 2 |
| 23 | hv | m/s、上下の速さ | 3 |
| 24 | landV | m/s、最後の着水の強さ | 3 |
| 25 | progress | レースの進み具合の値（距離ではない。TAは null） | 2 |
| 26 | drawYaw | rad、描く艇の向き − heading（d574、`draw-yaw-v1`）。null にはならない | 3 |

位置の精度は 1cm、角度の精度は 0.001 rad（約 0.06 度）です。公式の時刻（ST・ゴール）はイベントの payload に丸めずに入れています。

### 4.2 flags

| ビット | 名前 | 意味 |
|---|---|---|
| 1 | capHull | 転覆（艇がひっくり返っている） |
| 2 | fallen | 落水（選手が水中にいる。位置は fx, fy） |
| 4 | retired | フライングで1M以降は返還・帰投 |
| 8 | dq | 失格 |
| 16 | flying | フライング |
| 32 | finished | 実際にゴールした（結果だけ割り当てられた艇は含まない） |
| 64 | relegated | 着順の繰り下げ |
| 128 | player | プレイヤーの艇 |
| 256 | jump | このサンプルで瞬間移動した（補間していない） |
| 512 | gone | d216：フライング艇が返還でコースの外側の端に着き、水面から消えた。以後この艇は描かないでください。x, y は消えた位置のまま、ほかの値は 0（fx, fy, progress は null）。イベント `gone` がその瞬間。結果（results）には F として残ります。formatFeatures `gone-v1` |

### 4.3 イベント

`{ t, type, no, payload }`。`no` は艇番で、全体にかかわるイベントは null です。並びは時刻順です。

| type | payload |
|---|---|
| clock_start / start_signal | なし（大時計の動き出し、0秒） |
| st | `{st, flying, late}`（t = 実際にスタートラインを越えた時刻） |
| mark | `{mark: "1M"/"2M", lap}` ターンマークに差しかかった |
| lap | `{lap}`（TAは `lapTime` も） |
| finish | `{dq, place}`（TAは `{time, place}`） |
| photo | `{place, other, dt, tie}` 写真判定 |
| contact | `{other, J, x, y}` 艇どうしの接触（同じ組は0.25秒に1件、強い方を残す） |
| rear_hit / dump | `{other, J}` / `{other}` |
| hit | `{what}` ブイ・壁など |
| inside_course | 内側航走 |
| push_out | 押し出し失格（d267）：その艇が相手（victim）を中央線の内側へ押し出した。続けて dq（why に理由）が出る。押し出された艇には inside_course は出ない |
| capsize / fall | `{why, x, y}` 転覆 / 落水 |
| foul | `{kind: 不良航法 / 待機行動違反, other, why}` |
| dq | `{why}` |
| retire | フライング艇の帰投 |
| gone | d216：返還中のフライング艇がコースの端に着いて水面から消えた（以後 flags に gone） |
| order_locked | `{order: [艇番…]}` 事故後の着順確定 |
| result_assigned | `{place}` 走らずに結果が割り当てられた |
| skip | 結果へスキップ |
| willie_start / willie_end | ウィリーの始まりと終わり |
| trim_pop | d173：後ろ重心で舳先を上げた瞬間（`push` 0〜1 = ターン出口の加速が乗った度合い。0 は直線で上げただけ）。舳先は約0.25秒で最大（約6°）、前傾に戻すとすぐ下がる。姿勢の前後（`pitch`）でも舳先の高さは変わる（後ろ＝少し上がる、前＝少し下がる）。formatFeatures `trim-pop-v1` |
| landing | `{v}` 着水（0.5 m/s 超） |
| bow_dig | 艇首が刺さった |
| wake_hit | `{bump}` 引き波の衝撃（0.3 超） |
| jikkyo | `{key, args, style, text}` 実況（実況オフでも key と args は記録） |
| fail | `{why}` TA の記録なし |
| discontinuity | `{dist}` 瞬間移動 |
| race_end | `{reason, note}` |
| postroll_start / coast_start / coast_end | 後走の区切り |
| slit | （d171）`{boats: [{no, course, dash, gapM, kmh, flying}]}` 先頭艇がスタートラインに届いた瞬間の隊形。`no` = 先頭艇、`gapM` = 先頭艇の艇首から何m後ろか |
| first_turn | （d171）`{kimarite, order}` 1周目1Mが終わった時点（結果画面の決まり手と同じ判定）。`no` = その時点の先頭 |
| pass | （d171）`{other, place, lead, where, lap}` 順位の入れ替わり（1秒続いたものだけ、t は入れ替わった時刻）。`no` = 抜いた艇、`place` = 抜いた後の順位、`where` = 1M / 2M / straight |
| bow_overlap | （d171）`{other, sec, depthM, level, where, lap}` 舳先がかかった（ターンの手前40mとターン中、内の艇の艇首が外の艇の艇尾より前）。`no` = 内の艇、`other` = 外の艇、`level` = bow / cockpit（操縦席まで入った）、t は始まり。d172 から `outerPlan`（外の艇：first 先に回る / sashi 内を先に回らせて差す / makuri まくる）と `innerPlan`（内の艇：early 先マイ / check けん制 / yield 引いて差す）、CPU でなければ null |
| duel | （d171）`{other, sec, bestPlace}` 横並びの競り合い（前後4m・左右7m以内が1.5秒以上）。t は始まり |

### 4.4 結果（results）

- レース：`order[]` = `{no, place, course, st, finishT, resultAssigned, dq, out, flying, relegated, fouls, finished}`、`kimarite`、`locked`、`caution`、`photo[]`、`winnerTime`。place は結果画面と同じ表記です（"1"〜、"F"、"L"、"転"、"落"、"失"）。
- タイムアタック：`{mode: "ta", st, laps[], time, rank, noRecord}`。

### 4.5 見どころ（highlights、d171）

`highlights = { version: 1, scoreScale, top, list: [...] }`。`list` の1件は `{id, kind, t0, t1, peak, score, boats, note?, top}` です。

| kind | 元になるイベント | 窓 | score |
|---|---|---|---|
| start | slit / st | −4 秒 〜 スリット+3 秒 | 7 |
| first_turn | 1周目1Mの mark 〜 first_turn | 最初の艇の1M −2 秒 〜 判定+1 秒（最長12秒） | 10（`note` = 決まり手） |
| pass | pass | −3 〜 +2 秒 | 先頭を奪う 9 / 2着争い 6 / 3着争い 5 / ほか 3 |
| bow_overlap | bow_overlap | 始まり−1 〜 終わり+1 秒 | cockpit 6 / bow 4 |
| duel | duel | 始まり−1 〜 終わり+1 秒 | 3 + 秒数/2（最大8）、2着以内の争いは+1 |
| accident | capsize / fall | −4 〜 +3 秒 | 8 |
| dump | dump | −2 〜 +2 秒 | 5 |
| willie | willie_start | −1.5 〜 +2.5 秒 | 4 |
| photo_finish | photo | −4 〜 +2 秒 | 9 |
| winner_finish | finish（1着） | −4 〜 +3 秒 | 6 |

- 1周目1Mの最中の pass は first_turn にまとめ、pass としては出しません（イベントには残ります）。
- 同じ種類で時間が重なるものは1件にまとめます（pass は同じ艇が抜いたもの、accident は全部、ほかは同じ組）。
- `top: true` は、score の高い順に時間が重ならないものを最大6件選んだものです（ダイジェスト用）。
- `peak` はカメラを寄せたりスローにしたりする中心の時刻です。
- 使い方の指示書：`REPLAY_HIGHLIGHTS.md`。

### 4.6 選手情報とレース情報（racer-profile-v1、d175）

リプレイ動画アプリからの依頼で、テロップ・出走表・架空オッズ・結果画面に使う値を入れました。`formatFeatures` に `racer-profile-v1` があるファイルに入っています（`formatVersion` は1のまま）。ゲームにまだ無い値は null です。

**`header.entries[]` に足したもの**

| 項目 | 内容 |
|---|---|
| `name` | 選手名（全艇に必ず入る）。節間は節の選手名。節間以外のCPUは、このレース限りの仮の名前（raceId と艇番から作る） |
| `nameKana` | 読み（ひらがな、姓と名の間に半角スペース）。名前の表に無い名前（プレイヤーが付けた名前など）は null |
| `racerId` | 登録番号（3001〜5300 の整数）。節間では節を通して同じ選手は同じ番号。節間以外は null |
| `profileScope` | `"setsu"`（節間の選手。racerId が使える）／`"race"`（このレース限りの選手） |
| `branch`, `term`, `age` | 支部・期・年齢。今のゲームには無いので null |
| `stats` | `{winRate, localWinRate, top2Rate, avgST, flying, late}`。全国・当地の成績は今のゲームには無いので全部 null |
| `motorNo`, `boatNo` | モーター・ボートの番号（節間のみ。11〜70） |
| `motorTop2Rate`, `boatTop2Rate` | モーター・ボートの2連対率（%、節間のみ） |
| `series` | 節間のこのレースより前の今節成績。`[{day, R, kind, waku, place, mark, st}]`（`place` は着順、`mark` は F・L・転・落・失 など、`st` は秒）。節間以外は null |

体格 `body` は以前から全艇に入っています（§4）。

**`header.race`**

| 項目 | 内容 |
|---|---|
| `title` | レース名（予選・ドリーム戦・一般戦・特別選抜・準優勝戦・優勝戦）。d250〜 節間以外は「6艇レース」「デモレース」「タイムアタック」（それより前は null） |
| `raceNo` | 何R。d250〜 6艇レース・デモにも入る（その日に走った順で1〜12R、夕方は10〜12R）。TAは null |
| `attempt` | d250〜 TAの何回目か（ほかは null） |
| `grade` | 節間：`"SG"` か `"一般"`。節間以外：SGモードなら `"SG"`、ほかは null |
| `venueName`, `venueId` | 場名の表示と場ID（d249〜 走った場：「練習コース」/`standard`・「なにわ競艇場」/`suminoe`。d248までは非節間で常に「標準水面」） |
| `date` | ゲーム内の日付。今のゲームには無いので null |
| `day`, `dayLabel` | 節の何日目（1〜6）と表示（初日・2日目…最終日（優勝戦））。d250〜 6艇レース・デモは 1・初日、TAは null |
| `startTime` | 発走時刻（例 `"15:10"`）。d250〜 全てのログ：節間も含めて場の番組表から（昼・夕方 1R 10:40・30分ごと、ナイター 1R 15:10。節間のナイターは d258 から。d257 までは昼の番組のままでした） |

**`header.view.trim`**（舳先の式と係数、d173 の値）

`{up, down, vRef, rate, k, c, snap, snapThr0, snapThrK, downK, min, max, degPerUnit, nose3dRadPerUnit, liftMPerUnit, formula}`。式は `formula` に文で入っています。

- 姿勢の舳先：`trimBase` は `(up×max(0,−pitch) − down×max(0,pitch)) × clamp(v/vRef, 0, 1)` へ毎秒 `rate` の速さで近づく。
- 跳ね上げ：`trim_pop` の時刻に `popV += snap × (snapThr0 + snapThrK × thr)`。毎ステップ `popV += (−k × (1 + downK×max(0,pitch)) × pop − c × popV) × dt`、`pop = max(0, pop + popV×dt)`。
- 合計：`trim = clamp(trimBase + pop, min, max)`。舳先の角度は `trim × degPerUnit` 度。

**`header.view.willie`**（d272〜、ウィリーの跳ね上げモーション）：`kick` 0.62 rad、`ride` 0.4 rad、`tKick` 0.16 秒、`tSettle` 0.45 秒、`wob` 0.05 rad、`wobHz` 2.6、`h` 0.3 m と式（`formula`）。`willie_start` を t=0 として舳先を跳ね上げ、乗る角度へ戻して揺らし、`willie_end` 後は `ride × wil` で落とします。無い古いログは `wil × 0.30 rad`。

ゲーム側で値を変えても、古いログはそのログに入っている値で昔の見た目を再現できます。`header.view` は d175 から常にオブジェクトで、`driftView` は描く向きの補正を切っているときだけ null です（以前は `view` 全体が null）。

**`header.hull`**（d187、`hull-size-v1`）：艇の実寸と当たり判定
- `lengthM` 3.15・`beamM` 1.3（実寸の艇）。`bowTipM` 2.25 は艇の位置 (x, y) から向き方向へ艇首の先まで、`sternM` 0.9 はトランサム（艇尾）まで。モーターはトランサムの後ろに付きます。
- `capsule` {r 0.65, aft 0.25, fwd 1.58}：接触の判定は、向き方向に −aft〜+fwd の線分を半径 r で太らせた形です。
- d187 からゲームは2D・軽量3D・新モデルのどれもこの大きさで描きます。動画もこの大きさで描けば、接触の場面で艇どうしがちょうど触れて見えます。
- これより前のログ（`hull` が無い）は当たり判定が全長約4.6m・幅1.6m（capsule r 0.8, aft 1.4, fwd 1.6、艇尾 2.2）で、ゲームは艇を約5m×1.6mで描いていました。古いログを描くときはこの大きさにしてください。

## 5. 音の作り直し

音は録音しません。`rpm`、`v`、`yaw`、`wakeBump`、`thr` から作り直します。

- `rpm = clamp(0.15 + 0.55*(IDLE + (1−IDLE)*thr) + 0.35*v/23 − 0.1*turnLoad, 0, 1.15)`、IDLE = 0.08。ゲームの音と同じ関数（`engineRpm`）で計算しています。音オフや AudioContext がない状態でも記録されます。
- ゲーム内の音の高さは `58 + 150*rpm + (艇番 % 6)*1.7` Hz です（`header.audio.voices`）。
- 音の作り方が変わったときは `header.audio.audioProfileId` が変わります。

## 5.5 描く向き（d166）

ゲームはターンの入りで尻の流れを大きく見せるため、艇を `heading` より内側に向けて描いています（物理と当たり判定は `heading` のまま）。式と値は `header.view.driftView` に入っています。動画もゲームと同じ見え方にするなら、次の順で描く向きを決めてください。

1. `fields` に `drawYaw` があるログ（d574〜、`draw-yaw-v1`）：描く向き = `heading + drawYaw`。式では計算しません。進む向きに対する見た目の横向きは `slip − drawYaw` です。
2. 無いログ：`header.view.driftView` の式で計算します（d571〜 は `turn` の数値と `formula`、それより前は `gain` ほか）。
3. `driftView.no3d` が true のときは、3Dでは `heading` のまま描きます。転覆中も振りません。

描く傾きは `bank × header.view.bankView.k`（d569〜、無いログは 1）です。しぶきや音には元の `bank` を使います。

## 6. 容量と負荷（d164 実測）

| レース | 収録 | JSON | gzip | 保存処理 | 記録用RAM |
|---|---|---|---|---|---|
| 6艇デモ（3周） | 156 秒 | 6.17MB | 1.16MB | 0.74 秒 | 5.7MB |
| 進入あり（3周） | 150 秒 | 5.87MB | 1.11MB | 0.79 秒 | 5.7MB |
| SG・事故スキップ | 101 秒 | 3.86MB | 0.70MB | 0.46 秒 | 3.9MB |
| 荒天（2周戦） | 112 秒 | 4.60MB | 0.90MB | 0.87 秒 | 4.3MB |
| タイムアタック | 127 秒 | 約 0.85MB | 約 0.14MB | — | 約 0.8MB |

- 測定はPCの Chromium（ヘッドレス）で、保存処理は JSON 化と gzip の合計です。記録の負荷は物理1ステップあたり約0.04ミリ秒です。
- Android の実機では未確認です。
- 記録用RAMの上限は32MiBです（`VLOG.maxMiB`）。上限に達すると、その時点で記録を終えます（`endReason: "ram_limit"`）。ゲームは続き、それまでの分は保存できます。

## 7. 確認済みのこと

- 競走に影響しないこと：記録オンで、通常384レース（8シード×48）と荒天192レースが d163 と全く同じ結果になりました。記録は乱数（simRandom / Math.random）を使いません。
- 60Hz の格子（1/60 秒刻み、時刻が戻らない）、全サンプルの配列の長さ、イベントの時刻順。
- 開始時刻：進入ありは −20 秒、デモは約 −15 秒、TA は約 −12 秒。
- 終了：通常、事故スキップ、TA のゴールと失敗（惰性で埋める場合も）で、5秒の後走と終了理由が入っていること。
- ブラウザでの確認：保存ボタン、ダウンロード、gzip、デコーダーでの読み込み、結果で待つ、カウントダウン表示、次へで記録が消えること、設定オフでボタンが消えること。

## 8. デコーダー

`node tools/vlog_check.js <file.json.gz|file.json> [--frame N]`

d171 から、見どころがあれば件数と top の一覧も表示します（窓の時刻の順番が正しいかも確認します）。

形式名、版、fields、全フレームの形、1/60 の時刻、イベントの順番、件数とサイズの上限を確認し、要約を表示します。壊れた gzip、JSON でないもの、版違い、配列の長さが合わないもの、時刻が戻るものは NG として止めます。

## 9. 版の決まり

- fields は**最後に足すだけ**です。並べ替え、削除、意味・単位・符号の変更はしません（するなら `formatVersion` を上げます）。
- 最後に足すときは `formatVersion` は上げず、`formatFeatures` に名前を足します（d574: `draw-yaw-v1`）。読む側は位置ではなく `fields` の名前で探し、知らない項目は無視し、無い項目は決めた代わりの値で動きます。
- null を入れてよいのは `fx`・`fy`・`progress` だけです。
- イベントの種類や `highlights` のように、読まなくても他が壊れない追加は版を上げず、`formatFeatures` に名前を足します（d171: `highlights-v1`）。読む側は知らない機能名とイベントの種類を無視してください。
- 読む側は、知らない版は読まずに止めます（項目数を推測しない）。
- 3Dモデルの仕様は `header.model.specId`（今は `boat3d-d163`、MODEL_3D.md 参照）、コースは `venue.venueId` と `courseVersion` です。
