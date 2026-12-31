# NavigationSuite

`NavigationSuite`はビューポート幅に応じてナビゲーションを切り替えます。600px未満では`NavigationBar`、600px以上840px未満では折りたたんだ`NavigationRail`を表示します。840px以上では既定で常設の`NavigationDrawer`を表示し、`expandedNavigation="rail"`を指定すると展開した`NavigationRail`を表示します。

```tsx
import { Icon, NavigationSuite } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<NavigationSuite
  aria-label="Primary sections"
  expandedNavigation="rail"
  barItemLayout="horizontal"
  items={[
    { value: 'home', label: 'Home', icon: <Icon source="home" /> },
    { value: 'favorites', label: 'Favorites', icon: <Icon source="favorite" /> },
  ]}
/>
```

## 仕様 {#contract}

- `items`と`value`／`defaultValue`／`onValueChange`には`NavigationBar`と同じ`NavigationItem`形式を使います。幅が変わっても選択状態を保持します。`header`はレールの表示中に渡されます。
- `barItemLayout`はコンパクト幅の`NavigationBar`に渡されます。利用できる値は`NavigationBar`と同じで、既定値は`'vertical'`です。
- 独自のコンポーネントトークンは登録しません。表示中の`NavigationBar`／`NavigationRail`／`NavigationDrawer`が色、形状、モーションの値をすべて提供します。
- 実際のビューポート幅を測定できないため、サーバーレンダリング時とハイドレーション前のマークアップは常にコンパクト表示（`NavigationBar`）になります。マウント直後のクライアントエフェクトで実際の幅を測り、表示を調整します。

## 構造、バリアント、状態、アクセシビリティ {#anatomy-variants-states-and-accessibility}

一度にレンダーされる公開ナビゲーションコンポーネントは1つだけです。コンパクト幅ではバー、中程度の幅では折りたたんだレール、広い幅では常設ドロワーまたは展開したレールを表示します。選択、無効項目、任意のリンク、アイコンの形状、値の制御／非制御状態は、表示中のコンポーネントの公開仕様に従います。

`aria-label`などでアクセシブルネームを指定し、ナビゲーション領域を識別できるようにします。表示されるバー、レール、ドロワーはネイティブのナビゲーションリンク／ボタンと`aria-current`を使い、タブリストの矢印キー動作は採用しません。ビューポートに応じた調整が行われる前でも、サーバーのマークアップはコンパクトなバーとして完全に操作できます。

## トークンと境界 {#tokens-and-boundaries}

テーマの上書きは`Material3Provider`のスコープ内で適用されます。`NavigationSuite`は実行時スタイルを注入せず、Next.js、Vite、ルーター、アニメーションライブラリ、非公開のアプリケーションコードをインポートしません。
