# ButtonGroup

`ButtonGroup`は`Button`や`IconButton`などを横一列に並べます。Material 3 Expressiveの標準レイアウトと連結レイアウトに対応し、追加の操作をオーバーフローメニューにまとめられます。

```tsx
import { Button, ButtonGroup } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<ButtonGroup aria-label="Text formatting">
  <Button variant="tonal">Bold</Button>
  <Button variant="tonal">Italic</Button>
  <Button variant="tonal">Underline</Button>
</ButtonGroup>
```

## 仕様 {#contract}

- `children`はflex行に直接描画されます。既定の役割は`group`です。`aria-label`または`aria-labelledby`でグループに名前を付けます。各子要素は自身のアクセシブルな名前とネイティブのTab順を保ちます。
- `variant="standard"`が既定です。間隔は12pxで、押した子要素が大きくなり、隣り合う要素が視覚的に縮小します。
- `variant="connected"`の間隔は2pxです。直下の`Button`と`IconButton`は外側が丸く、内側は小さな角丸になります。選択時は全体が丸くなり、押下中は内側の角丸が小さくなります。角丸の位置は読み方向に従います。
- `size`は連結時の内側の角丸とオーバーフローボタンの大きさを指定します。既定値は`small`です。各子要素のサイズは個別に指定できます。

## オーバーフロー {#overflow-actions}

```tsx
<ButtonGroup
  variant="connected"
  aria-label="表示オプション"
  overflowItems={[
    { value: 'reset', label: '表示をリセット', onSelect: resetView },
    { value: 'grid', label: 'グリッド線', checked: gridVisible, onCheckedChange: setGridVisible },
  ]}
>
  <Button toggle>ラベル</Button>
  <Button toggle defaultSelected>詳細</Button>
</ButtonGroup>
```

`overflowItems`に項目を指定すると行の末尾にメニューボタンが表示されます。`overflowLabel`の既定値は「More options」です。`overflowIcon`で三点アイコンを差し替えられます。各項目にはアイコンや無効状態を設定できます。`checked`を指定した項目はチェック可能になり、操作後もメニューは開いたままです。

表示状態を制御するには`overflowExpanded`と`onOverflowExpandedChange`を使います。初期状態だけを指定する場合は`defaultOverflowExpanded`を使います。Enter、Space、下矢印でメニューが開き、矢印キーで項目を移動します。Escapeでボタンにフォーカスが戻り、Tabはページの順序に従います。メニューの外をクリックしても閉じます。

## トークンと境界 {#tokens-and-boundaries}

間隔、押下時の拡縮率、連結時の角丸には`Material3Provider`でスコープされる`--m3e-comp-button-group-*`変数が使われます。標準レイアウトはExpressiveのFast Spatialモーションを、連結レイアウトは子要素の角丸トランジションを使います。どちらもモーションの低減設定に対応し、強制カラーモードの表示は各子要素が担います。
