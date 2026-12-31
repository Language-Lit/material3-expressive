# Menu

`Menu`は、利用側で用意したトリガーを基準にアクションメニューをポータル表示します。項目はフラットな一覧として表示することも、関連する操作ごとにグループ化することもできます。

```tsx
import { useRef, useState } from 'react'
import { Button, Icon, Menu } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

const anchorRef = useRef<HTMLButtonElement>(null)
const [open, setOpen] = useState(false)

<Button id="document-actions" ref={anchorRef} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(true)}>
  操作
</Button>
<Menu
  anchorRef={anchorRef}
  aria-labelledby="document-actions"
  open={open}
  onOpenChange={setOpen}
  colorStyle="vibrant"
  groups={[
    {
      id: 'editing',
      label: '編集',
      items: [
        { value: 'copy', label: 'コピー', leadingIcon: <Icon source="content_copy" />, onSelect: handleCopy },
        { value: 'paste', label: '貼り付け', supportingText: 'クリップボードから', onSelect: handlePaste },
      ],
    },
    { id: 'sharing', label: '共有', items: [{ value: 'share', label: '共有する', onSelect: handleShare }] },
  ]}
/>
```

## 仕様 {#contract}

- `open`／`defaultOpen`／`onOpenChange`は、ほかの状態を持つコンポーネントと同じ制御／非制御の形式です。
- `anchorRef`は利用側で用意し、完全に管理するトリガーを参照します。`Menu`はトリガーをレンダーしません。トリガー側で`aria-haspopup="menu"`／`aria-expanded`とクリック時の処理を設定します。これは、開閉状態を利用側が管理する`Dialog`と同様、トリガーに依存しない仕様です。
- 一覧には`items: readonly MenuItem[]`、グループ化する場合は`groups: readonly MenuGroup[]`を指定します。各グループには`items`、任意の安定した`id`、任意の`label`を指定できます。`label`は`role="group"`のアクセシブルネームになります。
- 項目には安定した`value`と`label`を指定します。補足文の`supportingText`、アイコン、`disabled`も指定できます。補足文は項目の説明として読み上げられます。通常の項目を選択すると`onSelect`が呼ばれ、メニューが閉じます。`checked`を指定した項目は`menuitemcheckbox`となり、選択すると`onCheckedChange`が呼ばれ、メニューは開いたままになります。

## 外観と配色 {#appearance-and-color}

- 既定値の`appearance="expressive"`では、一覧を角丸のサーフェスに表示します。グループはそれぞれ影のあるカードとなり、全体の上下端の角は大きく丸まります。項目の形状はホバー、押下、選択に応じて変化します。
- `appearance="standard"`では、ポップアップの角が4px、ブロック方向の余白が8pxのベースライン形状を使います。グループのアクセシブルネームも利用できます。
- 配色の既定値は`colorStyle="standard"`です。Expressiveのサーフェスには`surfaceContainerLow`を使用します。`colorStyle="vibrant"`では、サーフェスに`tertiaryContainer`、チェック済み項目の背景に`tertiary`を使用します。

## キーボード操作 {#keyboard}

| キー | 動作 |
| --- | --- |
| 開く | 有効な最初の項目に実際のフォーカスを移動 |
| ArrowDown / ArrowUp | グループをまたいで有効な項目間を移動し、末尾と先頭を循環 |
| Home / End | 有効な最初／最後の項目に移動 |
| 文字入力 | 入力した文字で始まるラベルを持つ次の項目に移動 |
| Enter / Space | フォーカス中の項目を選択 |
| Escape | 閉じてアンカーにフォーカスを戻す |
| Tab / Shift+Tab | メニューを閉じ、アンカーを起点にブラウザー標準の順序で移動 |

無効な項目はキーボード移動で飛ばされ、クリックもできません。フォーカストラップや背景のinert化は行いません。これは`Dialog`のモーダルパターンではなく、APGのメニューボタンパターンに合わせています。

## 位置決め {#positioning}

ポップアップはまずアンカーと開始辺をそろえ、次に終了辺を試し、それでも収まらなければビューポート内に留めます。縦方向も同様で、アンカーの下、上の順に試してから位置を調整します。アンカーの幅にかかわらず幅は112〜280pxに収まります。表示中はスクロールとウィンドウのサイズ変更に応じて位置を更新します。

## トークンと境界 {#tokens-and-boundaries}

`Material3Provider`で`--m3e-comp-menu-expressive-*`と`--m3e-comp-menu-vibrant-*`のトークンを調整できます。ベースラインの`--m3e-comp-menu-*`は`Select`のポップアップにも使われます。項目はLabel Large、補足文はBody Small、グループのラベルはLabel Mediumで表示します。モーションの低減が有効な場合は形状やポップアップの遷移を省きます。強制カラー表示では境界や状態の表示にシステム色を使います。
