# FloatingToolbar

`FloatingToolbar`はツールバー項目をフローティングのピル型コンテナー、または全幅のドッキングバーにまとめます。WAI-ARIA APGのtoolbarパターンに沿ったロービングtabindexのキーボード操作に対応します。

```tsx
import { FloatingActionButton, FloatingToolbar, Icon, IconButton } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<FloatingToolbar
  aria-label="書式設定"
  fab={<FloatingActionButton aria-label="追加" icon={<Icon source="add" />} />}
>
  <IconButton aria-label="Bold"><BoldIcon /></IconButton>
  <IconButton aria-label="Italic"><ItalicIcon /></IconButton>
  <IconButton aria-label="Underline"><UnderlineIcon /></IconButton>
</FloatingToolbar>
```

## 仕様 {#contract}

- `children`は直接描画され、通常は`IconButton`を渡します。既定の`orientation="horizontal"`では左右の矢印キー、`orientation="vertical"`では上下の矢印キーで項目間を折り返しながら移動できます。`Home`／`End`で先頭／末尾に移動します。現在の項目のみがページのTab順に含まれて`tabindex="0"`となり、ほかの項目は`tabindex="-1"`になります。
- `variant`（`'standard' | 'vibrant'`、既定値`'standard'`）でコンテナーとコンテンツの色の組み合わせを選びます。
- 既定の`layout="floating"`は横向きと縦向きに対応します。`fab`は横向きでは末尾、縦向きでは下側に配置されます。
- `layout="docked"`は高さ64pxの全幅バーで、項目を横方向の中央に配置します。`fab`はフローティングレイアウトで使用できます。
- `expanded`／`defaultExpanded`でツールバー項目の表示を切り替えます。折りたたんだ場合も、`fab`は表示され、Tabキーでフォーカスできます。
- `scrollBehavior="exitAlways"`では、下にスクロールするとFABを含むツールバー全体がスライドしながら非表示になります。上にスクロールするか、ツールバーやFABにフォーカスが入ると再表示されます。`scrollContainer`にスクロール要素のrefを渡せます。既定値はウィンドウです。
- `role="toolbar"`と`aria-orientation`を設定します。必須のアクセシブルな名前は`aria-label`または`aria-labelledby`で指定します。
- `ref`、`className`、`style`はツールバー要素に適用されます。ツールバーとFABをまとめて固定する場合は、親要素に`position: fixed`または`sticky`を指定します。

## トークンと境界 {#tokens-and-boundaries}

`Material3Provider`で`--m3e-comp-floating-toolbar-*`トークンをスコープできます。FABとの間隔は8pxで、展開したピルにはレベル1のエレベーションを適用します。画面端からのオフセットには`screen-offset`（16px）と`vertical-screen-offset`（24px）を使用できます。視覚効果を減らす設定では、表示が即座に切り替わります。
