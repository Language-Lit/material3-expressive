# NavigationBar

`NavigationBar`は、選択中の項目をピル形の背景で強調する画面下部のナビゲーションバーです。Web標準の`<nav>`と`aria-current`を使います。

```tsx
import { Icon, NavigationBar } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<NavigationBar
  aria-label="Primary sections"
  itemLayout="adaptive"
  items={[
    { value: 'home', label: 'Home', icon: <Icon source="home" /> },
    { value: 'favorites', label: 'Favorites', icon: <Icon source="favorite" /> },
  ]}
/>
```

## 仕様 {#contract}

- `items: readonly NavigationItem[]`でバーの項目を定義します。形式は`{ value, label, icon, selectedIcon?, disabled?, href?, badge? }`です。`NavigationRail`、`NavigationDrawer`、`NavigationSuite`でも同じ`NavigationItem`型を使います。
- `value`／`defaultValue`／`onValueChange`は、ほかの状態を持つコンポーネントと同じ制御／非制御の形式です。`defaultValue`を省略すると最初の項目の値が使われます。
- `itemLayout`は`'vertical'`（既定値）、`'horizontal'`、`'adaptive'`のいずれかです。縦配置では56×32pxのピルの下にラベルを置きます。横配置では高さ40pxのピル内にアイコンとラベルを並べ、アイコンを論理方向の先頭に置きます。横配置の操作領域は両軸とも48px以上です。適応配置ではサーバーレンダリング時に縦配置を使い、ビューポート幅が600px以上になると横配置に切り替わります。解決後の配置は`data-m3e-item-layout`で確認できます。
- `href`を持つ項目は`<button>`ではなく実際の`<a href>`をレンダーします。これは`Tabs`と同じリンク対応の方法で、ルーターによるナビゲーションに使えます。`href`付きの無効項目はアンカーにネイティブの無効状態がないため`href`を省略しますが、支援技術から判別できるよう`role="link"`は維持します。
- `selectedIcon`を指定すると、その項目の選択中に`icon`を置き換えます。どちらのアイコンも同じ24×24pxの枠に収まり、選択時には中央の背景が広がります。`badge`はどちらの配置でもアイコンに付きます。

## トークンと境界 {#tokens-and-boundaries}

色と寸法は`--m3e-comp-navigation-bar-*`で設定できます。選択時のラベル色は縦配置で`secondary`、ピル内にラベルがある横配置では`onSecondaryContainer`です。テーマの上書きは`Material3Provider`のスコープ内で適用されます。
