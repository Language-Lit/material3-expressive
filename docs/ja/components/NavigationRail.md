# NavigationRail

`NavigationRail`はサイドナビゲーションを表示します。折りたたみ時の幅は96pxで、ラベルはアイコンの下に並びます。項目の上には任意の`header`を置けます。

```tsx
import { FloatingActionButton, Icon, NavigationRail } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<NavigationRail
  aria-label="Primary sections"
  defaultExpanded
  header={<FloatingActionButton aria-label="Compose" icon={<Icon source="add" />} size="medium" />}
  items={[
    { value: 'home', label: 'Home', icon: <Icon source="home" /> },
    { value: 'favorites', label: 'Favorites', icon: <Icon source="favorite" /> },
  ]}
/>
```

## 仕様 {#contract}

- `items`と`value`／`defaultValue`／`onValueChange`の仕様は`NavigationBar`と同じです。`NavigationItem`の全形式とリンク対応の`href`動作はそちらの説明を参照してください。
- `header`は利用側が用意する領域で、通常は`FloatingActionButton`やメニューボタンを置きます。固定されたソースの`header`スロットに対応し、項目の上に表示されます。
- `expanded`で展開状態を制御します。非制御の場合、`defaultExpanded`で初期状態を指定できます。既定値は`false`です。ナビゲーション要素には`data-m3e-expanded`と`data-m3e-variant`が付きます。
- 展開時の幅は内容に応じて220〜360pxです。高さ56pxのピル内にアイコンと`labelLarge`のラベルを並べます。左右の余白は16px、アイコンとラベルの間隔は8pxです。ヘッダーは論理方向の先頭にそろい、バッジはアイコンに付きます。
- `variant="standard"`（既定値）の展開レールはページのレイアウト内に表示されます。利用側のボタンで`expanded`を切り替えられます。
- `variant="modal"`では展開時に論理方向の先頭からネイティブの`<dialog>`が開きます。Escapeキーまたはスクリーンのクリックで`onExpandedChange(false)`が呼ばれます。`dismissOnEscape={false}`または`dismissOnScrimClick={false}`でそれぞれの操作を無効化できます。`aria-label`または`aria-labelledby`でアクセシブルネームを指定してください。表示中はダイアログ内にフォーカスが保たれ、背後のページは操作できません。

## トークンと境界 {#tokens-and-boundaries}

両方の幅で`--m3e-comp-navigation-rail-*`のトークンを使います。展開したレールの選択ラベルは`onSecondaryContainer`です。モーダル面には`surfaceContainer`、レベル2の影、論理方向の末尾に大きな角丸、不透明度32%のスクリーンを使います。テーマの上書きは`Material3Provider`のスコープ内で適用されます。
