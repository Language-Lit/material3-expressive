# リリースノート

## 1.3.1 — 2027-01-01 {#131-2027-01-01}

状態：npmの`latest`タグに昇格したパッチリリースです。4つの公開エクスポートパス（`.`、`./theme`、`./tokens`、`./styles.css`）、peer依存関係（`react`と`react-dom` 18/19）、ランタイム依存関係ゼロを維持しています。

### 修正 {#fixed}

- **`TimePicker`**：モーダルトリガーの生のUnicode文字`◷`を中央揃えの`24×24` SVG時計アイコン（`ClockGlyph`）に置き換え、円形のホバーステートレイヤーの中央にMaterialの時計アイコンが正しく描画されるようにしました（T81）。
- **`DatePicker`**：`EditGlyph`と`CalendarGlyph`を`viewBox="0 0 24 24"`の`(12, 12)`に再センタリングし、ヘッダーのモード切替および月移動の`IconButton`を標準`size="small"`（`40px`コンテナ／`24px`アイコン、AndroidX `DatePicker.kt`準拠）に統一し、コンテンツカラーを`--m3e-comp-date-picker-header-supporting-color`および`--m3e-comp-date-picker-navigation-content-color`経由で接続しました（T81）。
- **`IconButton`**：`.m3e-icon-button__icon`に`line-height: 1`を設定し、SVG以外のフォールバック子要素がボタンルートから`line-height: 0`を継承しないようにしました（T81）。
- **`ButtonGroup`**：フォールバックのオーバーフロー`<svg>`に`aria-hidden="true"`と`focusable="false"`を追加しました（T81）。

## 1.3.0 — 2027-01-01 {#130-2027-01-01}

状態：npmの`latest`タグに昇格したマイナーリリースです。4つの公開エクスポートパス（`.`、`./theme`、`./tokens`、`./styles.css`）、peer依存関係（`react`と`react-dom` 18/19）、ランタイム依存関係ゼロを維持しています。

### 追加 {#added}

- **Expressive版 `TextField`・`TextArea`・`Select`・`Chip`の刷新（T77、ADR 0046）。** Expressiveの16px角丸コンテナシェイプ、コンテナ内フローティングラベル行、フォーカスアウトライン／ステートレイヤーの更新、Expressive Chipのシェイプ・カラースタイル・コンテナスタイルを導入しました。
- **カタログ全体のMaterial 3 Expressive準拠スイープ（T78、ADR 0047）。** 既存コンポーネントを`androidx-main` HEAD（`8c90393d7a`、トークンバージョン`41.1.19`）および公開済みMaterial 3 Expressive仕様に整合させました：
  - **`Button`**：判別型トグルモード（`toggle`、`selected`、`defaultSelected`、`onSelectedChange`、`aria-pressed`、XS〜XLの丸↔四角選択シェイプ、選択／未選択のカラーロール）。
  - **`ButtonGroup`**：`variant="connected"`（`2px`ギャップ、XS〜XLの非対称外側／内側コーナーモーフ）および`overflowItems`メニュー対応。
  - **`FloatingActionButton`**：6種すべての`colorStyle`パレット（`primaryContainer`、`secondaryContainer`、`tertiaryContainer`、`primary`、`secondary`、`tertiary`）。
  - **`LoadingIndicator`**：`variant="contained"`（`48px`の`primaryContainer`円形コンテナと`38px`の`onPrimaryContainer`モーフシェイプ）。
  - **`Menu`**：Expressiveをデフォルト化（`appearance`、`colorStyle="standard" | "vibrant"`、グループ化された`groups`、`supportingText`、シェイプ付きアイテム）。
  - **`NavigationBar`**・**`NavigationRail`**・**`NavigationSuite`**：横並び／適応型`itemLayout`、展開可能な標準／モーダルワイドレール、`expandedNavigation="drawer" | "rail"`。
  - **`FloatingToolbar`**：`layout="floating" | "docked"`、統合`fab`スロット、`scrollContainer`対応の`scrollBehavior="none" | "exitAlways"`。
  - **実験的picker（`DatePicker`、`DateRangePicker`、`TimePicker`、`DateTimePicker`）**：追加エクスポートとして収録（インベントリ上の状態は`experimental`のまま、英語・日本語ドキュメントサイトに`Experimental`バッジ付きで掲載）。`TimePicker`には名前付き`radiogroup`グループ化とExpressiveの`mode="scroll"`を追加。

### 修正 {#fixed-1}

- **`TextField` / `TextArea`**：`.m3e-text-field__input`に`border-radius: 0`を設定し、外側の16px角丸がインライン先頭端のネイティブテキストキャレットや先頭グリフを切り取らないようにしました。
- **`Button` & `SplitButton`**：テキストバリアントのコンテンツカラー（`primary`）、`v41.1.19`無効状態のコンテンツカラー（`onSurface`）、先頭アイコンの間隔、48pxターゲットと視覚コンテナ高さ（`extra-small` / `small`）、末尾の`border-box`ジオメトリを修正しました。
- **`FabMenu`**：アイテムのエレベーション（`level0`）、`TitleMedium`アイテムラベル、ステートレイヤー、トリガーの`size` / `colorStyle`を整合させました。
- **`Switch`**：つまみ押下を`FastSpatial`でアニメーション化し、RTL対応のポインタードラッグ切替を追加しました。
- **`RangeSlider`**：重なったつまみのドラッグ時、スロップを超えた後のドラッグ方向で対象つまみを解決するようにしました（RTL対応）。
- **`BottomSheet`**・**`WavyProgress`**・**`DatePicker`**：モーダルの半高さ`partiallyExpanded`、不定↔確定プログレスの滑らかなクロスフェード、年切替の`navigationContentColor`を修正しました。

## 1.3.0-rc.1 — 2026-09-12 {#130-rc1-2026-09-12}

状態：npmの`next`タグで公開前リリース中です。`latest`は引き続き`1.2.2`です。これは追加のテストリリースです。pickerのインベントリは、別途昇格レビューが完了するまで実験的な扱いです。

### 追加 {#added}

- **DatePickerとDateRangePicker。** 厳密なGregorian ISO暦日、カレンダー／テキストモード、ドック表示／モーダル表示、範囲制限、選択不可の日付、ロケールに応じた書式、キーボード対応のグリッド、ネイティブフォーム検証、縦方向に移動できる月範囲を実装しました。
- **TimePicker。** 厳密な`HH:mm`暦時刻、ダイヤル／数値入力モード、縦／横のレイアウト、12／24時間表示、分単位の正確な選択、範囲制限、フォーム検証、ネイティブのモーダル下書きを実装しました。
- **DateTimePicker。** 公開されている日付・時刻コンポーネントを組み合わせ、暦時刻を保持し、境界時刻を検証して、1つのISO値として送信します。

このリリースにランタイム依存関係はなく、4つの公開エクスポートパスを維持し、既存コンポーネントのAPIも変更しません。ソースの固定リビジョンとWeb向けの調整については、ADR 0044とpickerコンポーネントのドキュメントをご覧ください。

## 1.2.2 — 2026-08-13 {#122-2026-08-13}

状態：パッチリリースとして準備済みです。エクスポート、prop、トークン、依存関係の変更はありません。公開APIは`1.2.1`と同一です。

### 修正 {#fixed}

- **`Switch`：トラックの見える両端をタップしても反応しませんでした。** ラベルのない`Switch`で報告されました。ルートは縦横ともにボックスを最小インタラクティブターゲットの48pxに設定する一方、トラックは幅52pxで描画されます。また、ネイティブの`<input>`は`position: absolute; inset: 0`のため、ヒット領域は48pxのボックスより広がりませんでした。その結果、両端の描画済みトラック各2pxが反応せず、クリックを転送する仕組みもありませんでした。トラックは`aria-hidden`でハンドラーを持たず、ルートも`<label>`ではなく`<span>`です。

  これは操作性だけでなく、準拠上の欠陥でした。固定されたAndroidXソースでは`minimumInteractiveComponentSize()`を使ってターゲットを合成し、軸ごとに`maxOf(placeable.width, sizePx)`を測定します。これは、大きな子要素を収めるためにターゲットを大きくする下限であり、子要素を切り取る上限ではありません。そのため、上流のSwitchターゲットは52×48となり、トラック全体をタップできます。CSSの`inline-size`は上限として働くため、このWebコントロールは52×32の表示に対して48×48で出荷されていました。現在のターゲットは`max(minimum-interactive-target, track-width)`×`max(minimum-interactive-target, track-height)`です。ソースは両軸でmaxを取るため、両軸に記述しています。いずれも利用側が上書きできるトークンです（T59）。

  すべての`SwitchTokens.kt`の寸法はすでに登録値と一致していました。欠陥はルートで`minimum-interactive-target`を使う方法にあり、トークン値は変わっていません。この欠陥は`1.0.0`より前から存在し、コンポーネントが最初に追加されたコミットにも含まれています。

  playgroundの例のように`Switch`を`<label>`で囲む利用側は影響を受けていません。ラベルは自身のボックス内のどこで発生したクリックも転送するためです。

## 1.2.1 — 2026-08-04 {#121-2026-08-04}

状態：パッチリリースとして準備済みです。エクスポート、prop、トークン、依存関係の変更はありません。公開APIは`1.2.0`と同一です。

### 修正 {#fixed-1}

- **`Tabs`：スクロールした行でスライドインジケーターの位置がずれていました。** モバイルだけで起きる欠陥として報告されました。インジケーターはスクロール可能なtablistの*内側*に絶対配置されるため、スクロールされたコンテンツの座標系にあります。しかし位置の測定にはビューポート座標系を使っていました。両者が一致するのは`scrollLeft === 0`の場合だけです。そのため、スクロールしていない状態での初回表示は正しく見えても、行をスクロールした後にタブを選ぶ、回転やキーボード表示で`ResizeObserver`が発火する、ウィンドウのサイズを変更するなどのタイミングで再測定すると、インジケーターがちょうど`scrollLeft`ピクセルだけ先頭方向にずれていました。測定値をコンテンツ座標系に変換して修正しました（T56）。

  同じ修正で関連する2つの欠陥も直しました。インジケーターの基準位置は論理プロパティの`inset-inline-start`でしたが、物理的な測定値で変換を駆動しているのに対し、RTLでは反対側の端に解決されて行全体から外れていました。物理的な測定値に合わせて、基準位置を物理プロパティの`left`に変更しました。また、タブ選択時には`scrollIntoView`を呼んでいましたが、これはスクロール可能な祖先すべてを移動させ、ページ全体をスクロールすることがありました。固定されたAndroidXの`ScrollableTabRow`に合わせ、タブ行だけをスクロールし、選択項目を中央に配置するようにしました。

  詳しい分析はADR 0019のCorrectionsセクションをご覧ください。

- **ページ独自のfixed／sticky領域の下でCarouselをスクロールすると、Carouselがその上に描画されていました。** 視差描画では、ソースの小数値のfocal `Modifier.zIndex`を変換するために、焦点項目へ最大1000の`z-index`を指定します。しかしCarousel自身はスタッキングコンテキストを作らなかったため、ソースと同じく自身のレイアウト内にレベルを保つのではなく、*ページの*スタッキングコンテキストに加わっていました。そのため報告されたstickyヘッダーなど、`z-index: 1000`未満のページ領域が、その下をスクロールするCarouselに隠れていました。`isolation: isolate`を1つ宣言して修正し、ソースの兄弟要素単位の`zIndex`修飾子と同様に、視差要素のスタッキングをCarousel内に収めました（T57）。ADR 0040のCorrectionsセクションをご覧ください。

### 検証対象 {#verification-target}

`1.2.0`と同じです。`npm run check:docs`と`npm run verify`を実行します。`1.2.1`の監査については[RELEASE_READINESS.md](RELEASE_READINESS.md)をご覧ください。

## 1.2.0 — 2026-07-26 {#120-2026-07-26}

状態：マイナーリリースとして準備済みです。追加のみです。新たに準拠する7つのファミリーで、公開済み`1.1.0`の34種類から41種類になります。また、既存コンポーネントのトークン値に出典訂正が1件あります。既存のエクスポート、prop、トークン名、依存関係、エクスポートマップのパスは削除も変更もされません。`1.1.0`を使う利用者は編集なしでアップグレードできます。

### 追加 {#added-1}

- **`ListItem`と`SegmentedListItem`。** 受動的な行、ネイティブボタンのアクション、radioを使った単一選択、checkboxを使った複数選択を、ネイティブセマンティクスを持つ1つのファミリーで扱います。固定されたAndroidXソースの56／72／88pxの行ジオメトリー、セグメントの間隔と角、選択／無効／ドラッグ中の状態解決、`ReorderListTokens`独自の管理を維持します（ADR 0032、T40）。制御／非制御の選択、ネイティブフォームとリセット、SSR、論理方向に沿ったRTLレイアウト、強制カラー、モーションの軽減、スコープ付きコンポーネントトークンの上書きを扱います。
- **`Divider`。** リストとレイアウト内のコンテンツを区切る細い線です。固定リビジョン`a90df2fc27e026b9ad2ed569f203a260c1041fab`のAndroidX `Divider.kt`を移植しました（ADR 0034、T42）。1つの`orientation` propでソースの両方のComposableに対応します。`as` propで`hr`（デフォルト）、`div`、`li`を選びます。`<ul>`／`<ol>`内ではコンテンツモデルが`hr`を許可しないため、`li`が必要です。`decorative` propを指定するとアクセシビリティツリーから線を除外し、デフォルトではネイティブのセパレーターとして公開します。太さと色はpropsではなくコンポーネントトークンのため、テーマと組み合わせて上書きでき、インラインスタイルも出力されません。生成されたトークンファイルに未読の残りがない初めてのファミリーです。
- **`Badge`と`BadgeAnchor`。** アイコンに重ねる通知マーカーです。固定リビジョン`a90df2fc27e026b9ad2ed569f203a260c1041fab`のAndroidX `Badge.kt`を移植しました（ADR 0035、T43）。ソースと同じく内容でバリアントが決まります。`<Badge />`は6pxのドット、`<Badge>3</Badge>`は数値に応じて大きくなる16pxのピルです。`BadgeAnchor`は内容に応じて変わるオフセット、RTLで反転する相対位置、アンカーが自身の内容だけを測定するフロー外サイズ処理など、ソースの配置を再現します。バッジを配置するコンポーネントはアイコンの領域をアクセシビリティツリーから隠します。そのためComposeソースにはない`label` propを設け、Webの支援技術向けにバッジ名を指定できるようにしています。
- **ナビゲーション項目とタブ項目の`badge`。** 固定ソースでバッジの領域が用意されている5つのコンポーネント、`NavigationBar`、`NavigationRail`、`NavigationDrawer`、`NavigationSuite`、`Tabs`に、各項目の任意の`badge`を追加しました。Bar、Rail、Tabsではアイコンにアンカーします。Drawerでは末尾側のラベルとして表示します。これは`NavigationDrawerItem`自身の`badge`とは別の見せ方で、そちらはエラー色のピルではなく、項目のテキスト色で表示する末尾のカウントです。
- **`BottomSheet`。** tranche Cで最初の複合コンポーネントです。固定リビジョン`a90df2fc27e026b9ad2ed569f203a260c1041fab`のAndroidX `BottomSheet.kt`、`ModalBottomSheet.kt`、`SheetDefaults.kt`を移植しました（ADR 0037、T45）。上流ではファミリーが「sheetかどうか」では分けられない3つの公開Composableに分かれています。そのため`variant` propでインラインサーフェスまたはモーダルを選び、スクリーン、フォーカスの閉じ込め、外側クリックと戻る操作による閉じ方も、別コンポーネントではなくバリアントに応じて設定します。ドラッグはソースと同じくハンドルだけで操作できます。`BottomSheetScaffold`はアプリシェルとしてエクスポートせず、`AppBar`とこのコンポーネントを使うレシピとして説明しています。新しいエクスポート：`BottomSheet`、`BottomSheetProps`、`BottomSheetState`、`BottomSheetVariant`。
- **`AppBar`。** ソースの6つのトップバーComposableを1つのエクスポートで扱います。同じ固定リビジョンの`AppBar.kt`を移植しました（ADR 0038、T46）。`size`でsmall／medium／largeの段階と2行形式を選び、`titleAlignment`で中央揃えの見本に対応します。Composeの`NestedScrollConnection`によるスクロール動作にはWeb上の同等機能がないため、Webネイティブのプリミティブを使って`scrollBehavior`を再構築します。固定表示には`position: sticky`、折りたたみ表示には名前付きコンテナーのスクロール位置を使い、出典に基づく色と高さの一覧を維持します。カタログ内の行は3つに分かれます。ボトムバーは対象外です（デザインカタログでToolbarsに移動し、`FlexibleBottomAppBar`はすでに`DockedToolbarTokens`を参照します）。また、Searchファミリーの出典に含まれる検索用app barはSearchファミリーから出荷します。新しいエクスポート：`AppBar`、`AppBarProps`、`AppBarScrollBehavior`、`AppBarSize`、`AppBarTitleAlignment`。
- **`SearchBar`と`SearchAppBar`。** デザインの2つの軸に対応する2つのエクスポートです。同じ固定リビジョンの`SearchBar.kt`を移植しました（ADR 0039、T47）。ソースにある現在の6つのComposableは、`appearance`（containedまたはdivided）と`layout`（dockedまたはfull-screen）で表現できます。上流では展開された検索を`Dialog`または`Popup`に表示しますが、その実装は移植できなくても構造は移植可能です。展開したサーフェスが自身のフィールドを持ち、折りたたんだバーは背後に残ります。`layout`のデフォルトはadaptiveで、dockedとfull-screenの形式を固定値ではなくビューポートに応じて選びます。`SearchAppBar`はapp barを上部に合成せず、`AppBarTokens`の色を使うapp-bar外観です。新しいエクスポート：`SearchBar`、`SearchBarAppearance`、`SearchBarLayout`、`SearchBarProps`、`SearchAppBar`、`SearchAppBarProps`、`SearchAppBarScrollBehavior`。
- **`Carousel`。** ソースの3つの公開Composableを1つのエクスポートで扱います。同じ固定リビジョンの19個のcarouselファイルを移植しました（ADR 0040、T48。決定6はT50、T54、T55で修正）。上流の3つのComposableはいずれも内部の`Carousel`に処理を委譲し、keylineリストと表示項目数だけが異なるため、`layout`で選びます。アスペクト比用の別エンジンもkeylineエンジンとともに移植しました。そのため`MultiAspectCarouselItem`は独立した項目型です。生成されたトークンファイルに同等項目がなかったトークンレジストリは仕様から取得しました。初期移植後、マスク形状、項目サイズの分類、アダプティブなコンテンツフェードを実際のChromiumで確認し、それぞれ修正しました。新しいエクスポート：`Carousel`、`CarouselItem`、`CarouselLayout`、`CarouselProps`、`CarouselScroll`、`MultiAspectCarouselItem`。

### 変更 {#changed}

- **プリミティブのtrancheが1つの上流スナップショットを共有します。** 15個のプリミティブファミリーは、散在する3つのリビジョングループに固定されていました。各ファミリーについて、固定されたソース、トークン、テストの各ファイルをファミリー固有のリビジョン、参照スナップショット`a90df2fc27e026b9ad2ed569f203a260c1041fab`、`androidx-main`のHEADから再取得して比較しました（ADR 0036、T44）。調査したすべてのプリミティブファイルで参照スナップショットとHEADが一致したため、このtrancheが現在の状態であることを確認し、比較可能な単一のスナップショットを記述するようになりました。コンポーネントの追加も、レンダリング出力の変更もありません。ソース台帳の出典情報を変更しました。上記の4つの複合コンポーネントも同じスナップショットを使うため、tranche Cはtranche Pと一貫したリビジョンに固定されています。

### 修正 {#fixed-2}

- **タブ行の区切り線を、ソースが実際に描画する色に変更しました。** `Tabs`は`SecondaryNavigationTabTokens.DividerColor`（`surfaceVariant`）から`divider-color`を登録していましたが、固定された`TabRow.kt`は生成されたこのロールを参照していません。両バリアント、両スクロール形式、非推奨のオーバーロードにある`divider`パラメーターはすべて`HorizontalDivider()`をデフォルトとし、これは`outlineVariant`です。T19の時点では`Divider`コンポーネントがなく、汎用Composableの出典を追えませんでした。T42で追加されたため、色を修正しました（ADR 0034）。タブ行下の線を`surfaceVariant`から`outlineVariant`に変更します。どちらも控えめなアウトラインのロールであり、他のすべてのMaterial dividerと一致します。`--m3e-comp-tabs-divider-color`と`-height`の名前は維持し、引き続き上書き可能です。テーマ設定のAPIは変わりません。

## 1.1.0 — 2026-07-23 {#110-2026-07-23}

状態：マイナーリリースとして準備済みです。追加のみです。新しいコンポーネントが2つあり、既存のエクスポート、prop、トークン、依存関係、エクスポートマップのパスに変更はありません。`1.0.3`を使う利用者は編集なしでアップグレードできます。

### 追加 {#added-2}

- **`Slider`と`RangeSlider`。** 固定リビジョン`225f50d42bf0adeb2abf4b6109befb5ab6ce4efc`のAndroidX Material 3 `Slider.kt`を移植した、ネイティブrangeのスライダーファミリーです（ADR 0031、T39）。`Slider`は`orientation`オプションで連続、段階式、中央基準、垂直の操作に対応し、従来の`reverseDirection`は`topToBottom`に置き換えました。`RangeSlider`は交差しないよう制約された、意味を持つ2つのサムを管理します。意味を持つサムはそれぞれ実際の`<input type="range">`で、role、値、名前、フォーカス、無効状態、フォーム参加、refを持ちます。その下には`aria-hidden`のMaterial描画ツリーがあります。ポインタージェスチャーとキーボードによる増減は、ブラウザー標準のrange増分ではなく、固定ソースのtap／slop／RTL／垂直／最寄りのサムに関する規則に従います。48pxのトラック全体がインタラクティブターゲットとなり、ルートには4pxのハンドルだけでなくターゲット全体に合う`cursor: pointer`を表示します。
- **`Chip`。** Assist、filter、input、suggestionの用途を、型レベルで無効なpropの組み合わせを拒否する判別可能なAPIで扱う小型のアクション／選択コントロールです。ネイティブの`<button>`としてレンダリングされます。

### 検証対象 {#verification-target-1}

`npm run verify`（13ゲート）です。`1.1.0`の監査については[RELEASE_READINESS.md](RELEASE_READINESS.md)をご覧ください。

## 1.0.3 — 2026-07-22 {#103-2026-07-22}

状態：パッチリリースとして準備済みです。エクスポート、prop、トークン、依存関係の変更はありません。公開APIは`1.0.0`と同一です。

### 修正 {#fixed-3}

- ポータルで表示されるオーバーレイがテーマを無視していました。`Menu`、`Select`のポップアップリストボックス、`Tooltip`、`Snackbar`は`document.body`にレンダリングされます。これは`Material3Provider`がレンダリングする要素の子孫ではなく兄弟要素のため、そのスコープを継承せず、すべてのカスタムプロパティが`:root`を基準に解決されていました。`:root`はJavaScriptがない場合の表示契約として常にライトスキームを持ちます。現在は各オーバーレイのポータルルートに周囲のスコープを再構成します（ADR 0029、T36）。

  その結果、ユーザーに見える次の3つの問題がありました。

  - **カラーモード。** ダークスコープで開いたメニューにライトスキームが描画されていました。修正前の測定値では、同じドキュメント内で`--m3e-sys-color-surface-container`がプロバイダー要素では`#211f26`、ポータル内のメニューでは`#f3edf7`として解決されていました。
  - **カスタムテーマ。** プロバイダーのインラインブロックは密度、タイポグラフィ、シェイプ、モーション、コンポーネントトークンの上書きも持つため、カスタムテーマではポータル内のオーバーレイに色だけでなく、すべての領域でデフォルトテーマが描画されていました。
  - **`Tooltip`と`Snackbar`の色が逆方向になっていました。** どちらも`inverseSurface`を描画するため、ダークページで明るく見えるのが正しい動作です。実際には誤ったスキームのinverseを使っていたため、ダークページにライトスキームの暗いチップが表示されていました。ロール自体は正しく、スキームが誤っていました。

  ネストしたスコープにも対応します。ネストしたプロバイダー内で開いたオーバーレイには、そのスコープが引き継がれます。上位にプロバイダーがない場合、オーバーレイはスコープを出力しません。そのため、アプリケーションが`.m3e-theme`と`data-m3e-color-mode`を`<html>`自体に設定していれば、引き続きその設定が`document.body`を制御します。

  この欠陥は`1.0.0`より前から存在し、これまでの公開済みバージョンすべてに含まれていました。

### 検証対象 {#verification-target-2}

`1.0.0`と同じです。`npm run check:docs`と`npm run verify`を実行します。`1.0.3`の監査については[RELEASE_READINESS.md](RELEASE_READINESS.md)をご覧ください。

## 1.0.2 — 2026-07-22 {#102-2026-07-22}

状態：パッチリリースとして準備済みです。エクスポート、prop、トークン、依存関係の変更はありません。公開APIは`1.0.0`と同一です。

`1.0.1`は準備・タグ付けされましたが、レジストリには公開されませんでした。そのため`1.0.2`には2件の修正が**両方とも**含まれます。`1.0.0`からアップグレードする利用者には、以下の`NavigationDrawer`修正に加えて`FabMenu`修正も適用されます。

### 修正 {#fixed-4}

- `NavigationDrawer`：`'modal'`バリアントをポインター操作で閉じられませんでした。`showModal()`／`close()`とネイティブの`close`リスナーを設定していましたが、外側クリックを処理せず、独自の閉じるコントロールも表示しませんでした。そのため、画面上に案内のないEscape操作だけが閉じる方法でした。現在はスクリーンをクリックすると閉じます。コンポーネントの説明する契約（「Escape／外側クリックで閉じる」）と、固定ソースのクリック可能なスクリーンに一致します。閉じる動作は常に行われます。無効にしたい利用者は、先に実行される`onClick`で`preventDefault()`を呼び出せます。
- `FabMenu`（未公開の`1.0.1`から引き継ぎ）：`.m3e-fab-menu__item-slot { overflow: hidden }`によって項目のエレベーションシャドウが矩形に切られ、角だけが残るため、角丸の項目に四角い光彩が見えていました。このスロットのクリップをなくしました。既定のモーション、`prefers-reduced-motion: reduce`、`forced-colors: active`のいずれでも、段階的な表示アニメーションは変わりません。

### 追加 {#added-3}

未公開の`1.0.1`から引き継いだ内容：`scripts/audit-rendering.mjs`（`npm run audit:rendering`）と`m3e.language-lit.com`のリポジトリ内ドキュメントサイト（ADR 0028）です。どちらも公開パッケージには含まれません。

### 検証対象 {#verification-target-3}

`1.0.0`と同じです。`npm run check:docs`と`npm run verify`を実行します。`1.0.2`の監査については[RELEASE_READINESS.md](RELEASE_READINESS.md)をご覧ください。

## 1.0.1 — 2026-07-21 {#101-2026-07-21}

状態：準備されましたが、公開されませんでした。`v1.0.1`タグは`main`にありますが、バージョンはレジストリにpushされていません。レジストリでは`1.0.0`から`1.0.2`へ直接移行し、このパッチの内容は後者に含まれます。エクスポート、prop、トークン、依存関係の変更はなく、公開APIは`1.0.0`と同一です。

### 修正 {#fixed-5}

- `FabMenu`：`.m3e-fab-menu__item-slot { overflow: hidden }`によって項目のエレベーションシャドウが矩形に切られ、角だけが残るため、角丸の項目に四角い光彩が見えていました。このスロットのクリップをなくしました。既定のモーション、`prefers-reduced-motion: reduce`、`forced-colors: active`のいずれでも、段階的な表示アニメーションは変わりません。

### 追加 {#added-4}

- `scripts/audit-rendering.mjs`（`npm run audit:rendering`）：ビルド済みplaygroundを対象とするブラウザーベースの監査です。祖先要素によるエレベーションシャドウのクリッピングと、WCAG 2.2 SC 2.5.8の最小値を下回るインタラクティブターゲットを確認します。コンパイルが成功し、jsdomベースの単体テストに合格しても、画面上では誤って見える欠陥を検出します。実ブラウザーが必要なため`npm run verify`には含まれません。`AGENTS.md`に記載されています。
- ライブラリ自身のコンポーネントを使い、公開エクスポートだけを利用するリポジトリ内ドキュメントサイト`m3e.language-lit.com`です（ADR 0028）。

### 検証対象 {#verification-target-4}

`1.0.0`と同じです。`npm run check:docs`と`npm run verify`を実行します。`1.0.1`の監査については[RELEASE_READINESS.md](RELEASE_READINESS.md)をご覧ください。

## 1.0.0 — 2026-07-21 {#100-2026-07-21}

状態：安定版リリースとして準備済みです。この切り替えでは0.3のAPIを置き換えますが、レジストリへの公開やリモートリリースの作成は行いません。

### 追加 {#added-5}

- 公開API全体として`.`、`/theme`、`/tokens`、`/styles.css`を追加しました。
- ライト、ダーク、システム、カスタム、ネストしたプロバイダースコープに対応する、検証可能でシリアライズ可能なテーマ／トークンシステムを追加しました。
- 生成された[サポート対象コンポーネントの一覧](SUPPORTED_COMPONENTS.md)に記載の、準拠する公開コンポーネント32種類を追加しました。
- コンポーネントの準拠ゲートで、ネイティブフォーム、キーボード操作、フォーカス、RTL、モーションの軽減、強制カラー、SSR、ハイドレーションの動作を検証します。
- フレームワークに依存しないViteおよびNext.jsのパッケージング済みフィクスチャを追加しました。
- インストール、テーマ、SSR、移行、Webでの相違に関する公開ガイドを追加しました。

### 削除 {#removed}

唯一の既知の利用者が先に移行を完了したため、0.3の実装は非推奨として残さず削除しました。移行の準備ができていないアプリケーション向けに、`0.3.x`は引き続き公開されています。

- 0.3のコンポーネント、フック、ユーティリティ、プロバイダー、ショーケース、トークンCSS。
- `components/*`、`hooks`、`utils`、`context/*`、`showcase`、`styles`、`tailwind-preset`のサブパスエクスポート。
- Tailwindプリセットと、任意のpeer依存関係`tailwindcss`。
- 14個すべてのランタイム依存関係。peer依存関係はReactとReact DOMのみです。

### 破壊的変更 {#breaking-changes}

`1.0.0`では新APIにパッケージルートを再利用するため、`0.3.x`からのアップグレードは単なるバージョン更新ではなく、意図的な移行が必要です。

- コンポーネントのimportパスと、多くのprop契約。
- スタイルシートとCSSカスタムプロパティの名前空間。
- プロバイダーの責任範囲とテーマ表現。
- アイコンソースの扱い。
- 複合コンポーネントの状態とセマンティックモデル。
- サポート対象の範囲。

公開概念の対応については[MIGRATION.md](MIGRATION.md)をご覧ください。

### 制限事項 {#limitations}

- サポート対象のスタイルシートは`/styles.css`全体です。コンポーネントCSSのサブパスとトークンのみのCSSは、公開パッケージのエクスポートではありません。
- サポートの保証範囲は生成された準拠コンポーネント一覧に限られます。Chip、slider、search、sheet、list item、app bar、carouselなど、1.xで追加される可能性のあるコンポーネントは含まれません。
- Material 3 Expressiveのソースは変化し続けます。各準拠記録には、このリリースで使ったソースリビジョンが固定されています。
- 公開、レジストリのdist-tag、リモートリリースの作成には、それぞれ別途明示的な承認が必要です。

### 検証対象 {#verification-target-5}

パッケージング済みVite／Nextビルド、リリース契約、バンドル容量の上限を含め、`npm run check:docs`と`npm run verify`に合格する必要があります。リリース準備の記録は[RELEASE_READINESS.md](RELEASE_READINESS.md)です。
