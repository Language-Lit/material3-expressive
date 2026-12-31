# TextField

`TextField`は、Materialのラベル、コンテナー／アウトライン、アイコンスロット、補足／エラーテキストを備えたネイティブの`input`です。`filled`と`outlined`のバリアントを使えます。既定ではMaterial 3 Expressiveスタイル（`appearance="expressive"`）を描画し、M3ベースライン互換のために`appearance="standard"`も指定できます。フィールド装飾は`TextArea`と`Select`と共有します。固定されたソースでも単一行と複数行のフィールドで同じ装飾レイヤーを使っています。

```tsx
import { TextField } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<TextField
  label="Email"
  variant="outlined"
  type="email"
  value={email}
  onChange={(event) => setEmail(event.currentTarget.value)}
/>
```

## 仕様 {#contract}

- レンダーされるのはネイティブの`input`1つで、`htmlFor`／`id`でネイティブの`label`に関連付けられます（呼び出し側がIDを渡さない場合は`useId()`で生成します）。ref、`name`、`value`／`defaultValue`、`form`、`required`、ARIA／data属性、ネイティブのイベントハンドラーはこの入力に渡されます。
- `className`と`style`はフィールドのルートに適用されます。
- `variant`は`filled`（既定）または`outlined`を選びます。
- `appearance`は`expressive`（既定）または`standard`（M3ベースラインの下側インジケーターとoutlinedの切れ込みノッチ）を選びます。
- 任意の`prefix`／`suffix`はラベルが浮いたときに入力の前後に表示されます。任意の`counter`は補足テキスト行の末尾側に配置され、`aria-describedby`に含まれます。
- `leadingIcon`／`trailingIcon`に`IconButton`などのインタラクティブ要素（クリアボタンやパスワード表示切替など）を渡した場合もそのままクリックおよびフォーカスできます。装飾アイコンは引き続きフィールド全体のクリック対象へ透過します。
- 値の状態管理はネイティブの制御／非制御`input`動作に任せます。このコンポーネントは派生値を管理しないため、`value`と`defaultValue`の競合に対するReactの開発時警告もそのまま働きます。
- `type`にはテキスト形式の値（`text`、`email`、`password`、`search`、`tel`、`url`、`number`）を指定できます。ブラウザー固有の表示と両立しない型は型定義で除外されています。
- `error`を指定すると（呼び出し側がすでに独自の値を設定している場合を除いて）`aria-invalid`が設定され、コンテナー／アウトライン、ラベル、末尾アイコン、補足テキストの色が変わります。`supportingText`の内容は変更されないため、メッセージは呼び出し側で用意します。

## フローティングラベル {#floating-label}

ラベルは大きな通常位置／文字サイズと、小さく上揃えの位置／文字サイズの間を移動します。この状態判定にはReactのレンダー状態ではなく、入力自身のネイティブな`:focus`／`:placeholder-shown`疑似クラスを使います。そのため、ブラウザーの自動入力、フォームリセット、refを使った直接書き込みなど、通常の入力イベント外で値が変わってもラベルが正しく移動します。これはRadioのチェック状態に使われているネイティブ状態優先の方法と同じです。

呼び出し側が指定した`placeholder`は、ラベルが入力の初期位置から離れたときだけ表示されます。固定されたソースのplaceholderスロットに合わせた動作です。`placeholder`を指定しない場合でも、`:placeholder-shown`を機能させるため内部ではネイティブ属性に空白1文字を設定します。画面には表示されません。

## バリアント {#variants}

| 外観 | バリアント | コンテナー | 境界線／フォーカスの見え方 |
| --- | --- | --- | --- |
| `expressive`（既定） | `filled`（既定） | `surface-container`（エラー時は`error-container`）、16px角丸 | 下側インジケーターなし。内側3pxの`primary`フォーカス境界線とステートレイヤー |
| `expressive`（既定） | `outlined` | 透明、16px角丸、内側フローティングラベル | 1pxの`outline-variant`境界線、内側3pxの`primary`フォーカス境界線とステートレイヤー |
| `standard`（ベースライン） | `filled` | `surface-container-highest`、上側のみ4px角丸 | 下側インジケーター1px、フォーカス時2px |
| `standard`（ベースライン） | `outlined` | 透明、4px角丸 | ラベル幅の切れ込みがある`outline`境界線1px、フォーカス時2px |

`appearance="expressive"`では、filledとoutlinedのどちらもフローティングラベルをコンテナー内に配置し、フォーカス時もラベル文字色を`on-surface-variant`のまま維持します。補足テキストの上余白は2px（`standard`では4px）です。

`appearance="standard"`のoutlinedの切れ込みは3つのCSS flexパネルで構成します。非表示のbody-smallラベル複製から中央パネルの固有幅を取得し、表示中のラベルが浮いたときに中央パネルの上辺の線を縮小することで、JSで測定せずにラベル幅の隙間を作ります。

### 連結テキストフィールド {#connected-text-fields}

Material 3 Expressiveでは、連結テキストフィールド（関連する最大3つのフィールド）を独立したコンポーネントではなくコンポジションとして扱います。Expressiveなフィールドを`2px`間隔で縦に並べ、`--m3e-comp-text-field-expressive-container-shape`を先頭`16px 16px 4px 4px`、中間`4px`、末尾`4px 4px 16px 16px`に上書きし、エラー表示時は`16px`に戻します。

## アイコンと補足テキスト {#icons-and-supporting-text}

```tsx
<TextField
  variant="outlined"
  label="Search"
  leadingIcon={<Icon source="search" />}
  supportingText="Press enter to search"
/>
```

`leadingIcon`／`trailingIcon`はフィールド端にある48pxのタッチ領域に表示されます。フィールドは論理方向の先頭、ネイティブ入力、末尾の各領域を個別に管理します。通常の端には16px、アイコンのある端には48pxの操作領域とコンテンツ間隔4pxを確保します。入力要素は中央領域だけを占めるため、利用側のCSSがネイティブ入力の余白をリセットしても、カーソル、placeholder、文字、ブラウザー標準の表示がアイコンの下に入りません。透明なネイティブラベルにより入力自体をその領域の下まで広げずに、フィールド全体をクリック可能にします。`supportingText`はフィールドの下に表示し、`aria-describedby`で関連付けます。呼び出し側の`aria-describedby`がある場合は置き換えずに組み合わせます。

縦方向の配置にも、ネイティブコントロールのブロック余白ではなく、上、入力内容、下の各行を明示的に使います。Expressiveのfilled／outlinedおよびベースラインのfilledでは24／24／8px（上余白8pxと縮小時のラベル16px、入力行24px、下余白8px）、ベースラインのoutlinedでは16／24／16pxです。そのため、レイヤー外からネイティブコントロールの余白をリセットしても、入力済みの値やカーソルがラベル領域に入りません。

## トークンと境界 {#tokens-and-boundaries}

`TextField`、`TextArea`、`Select`は共通の`--m3e-comp-text-field-*`登録を使います。Expressive既定値（`expressive-container-shape`、`expressive-filled-container-color`、`expressive-filled-error-container-color`、`expressive-disabled-container-opacity`、`expressive-disabled-outline-opacity`、`expressive-outlined-outline-color`、`expressive-focus-outline-color`、`expressive-focus-outline-width`、`expressive-state-layer-color`、`expressive-error-state-layer-color`、`expressive-affix-color`、`expressive-supporting-text-top-gap`、`supporting-text-gap`、`prefix-color`）とベースライン`standard`トークンの両方を収録しています。

テーマの上書きは`Material3Provider`のスコープ内で適用されます。`TextField`は実行時スタイルを注入せず、Next.js、Vite、ルーター、アニメーションライブラリ、非公開のアプリケーションコードをインポートしません。
