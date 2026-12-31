# DateTimePicker

`DateTimePicker`は公開の`DatePicker`と`TimePicker`を1つの市民日時値へ合成します。暦の日付と壁時計の時刻を`YYYY-MM-DDTHH:mm`としてそのまま保持し、JavaScriptの`Date`オブジェクト生成やタイムゾーンオフセット適用は一切行いません。

```tsx
import { DateTimePicker } from '@language-lit/material3-expressive'
import '@language-lit/material3-expressive/styles.css'

<DateTimePicker
  label="Appointment"
  dateLabel="Appointment date"
  timeLabel="Appointment time"
  defaultValue="2026-09-18T09:30"
  min="2026-09-18T08:00"
  max="2026-09-22T17:00"
  name="startsAt"
  required
/>
```

## 値と境界 {#value-and-bounds}

制御状態には`value`と`onValueChange`を、非制御状態には`defaultValue`と任意のコールバックを使用します。値と境界は厳格な市民日時形式`YYYY-MM-DDTHH:mm`で、空文字列は完全な値が未選択であることを示します。

編集中に片方だけ入力されたフィールドテキストはそのまま保持され、日付と時刻の両方が揃うまでは空文字列を通知・送信し、欠けている部分を勝手に補完しません。親が同じ制御値で再レンダリングしても下書きは維持され、別の外部値が渡された場合のみ置き換えられます。

`min`と`max`は完全な市民日時文字列として比較されます。時刻部分の制約は、選択された日付が対応する境界日と一致するときにのみ時刻フィールドへ適用されます。そのため日付を変更すると、無関係な日に境界時刻を誤適用することなく保持中の時刻が再検証されます。

## モードと表示形式 {#modes-and-presentation}

`dateMode`と`timeMode`（非制御時は`defaultDateMode`と`defaultTimeMode`）で子ピッカーのモードを独立して指定できます。日付側は`calendar`と`input`、時刻側は`dial`、`input`、`scroll`に対応します。

`presentation="modal"`がコンパクトな既定表示で、各子ピッカーのネイティブダイアログと確定／キャンセル操作を使用します。`presentation="docked"`はピッカー内容をページ内に表示します。`locale`は日付表記・ロケール数字・12／24時間表示のみを変更し、`hour12`で12／24時間表記を上書きできます。保存される値はどのロケールでもASCIIのISO市民文字列のままです。

## フォームとアクセシビリティ {#forms-and-accessibility}

ルートは名前付きの`group`を描画し、それぞれ個別にラベル付けされた日付入力と時刻入力を含みます。両方の子コントロールが`required`、`disabled`、`readOnly`、`form`および統合検証結果を受け取ります。必須の未入力、片側のみの入力、無効な部分値、または境界外の完全値ではブラウザの`checkValidity()`が失敗します。

`name`が指定されている場合、1つの隠し入力が結合済みの完全値を送信します。いずれかのフィールドが空または不完全な間は空文字列となり、古い値が誤送信されることはありません。`form`で外部フォームと関連付けられ、キャンセルされないフォームリセットでは`defaultValue`が復元されます。

forwarded refは表示される日付トリガーを指し、`className`・`style`およびその他のネイティブ属性はグループコンテナーに適用されます。`onBlur`は両方の表示フィールドに渡されます。

## トークンとソース境界 {#tokens-and-source-boundary}

この合成コンポーネントが追加するのは公開`DatePicker`と`TimePicker`の間のレイアウトのみです。間隔にはdate-pickerの`input-spacing`トークンを使用し、フィールド・パネル・状態・色・形状・エレベーション・モーションの値はすべて各子ピッカーのトークン登録が所有します。

タイムゾーンや暦変換の層は含みません。AndroidXの日付ピッカーと時刻ピッカーAPIはそれぞれ独立した暦・壁時計状態を提供するため、Web合成コンポーネントも2つの公開子値を直接シリアライズします。市民値の境界、部分下書き契約、ネイティブフォーム適応、ロケール表示専用ルールはADR 0044に記録されています。
