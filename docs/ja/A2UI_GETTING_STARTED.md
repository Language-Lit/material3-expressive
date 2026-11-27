# A2UIを使い始める

`@language-lit/material3-expressive-a2ui`は、Google A2UI v1.0のサーフェスをMaterial 3 Expressiveで表示します。A2UIは、エージェントがデータバインディングを持つカタログコンポーネントのツリーとしてUIを記述し、それをJSONメッセージとしてストリーミングするプロトコルです。この連携パッケージはA2UI v1.0基本カタログの全18コンポーネントと9種類のMaterial拡張をMaterial 3 Expressiveのコンポーネントに対応づけるため、エージェントが生成したUIもアプリの他の部分と同じテーマを使います。

このガイドはReact 18または19、`@language-lit/material3-expressive` 1.2.xまたは1.3.0-rc.1、`@a2ui/web_core` 0.16.xを通じたA2UIプロトコルv1.0を対象とします。この連携パッケージは独立したコミュニティ実装であり、Googleとは提携していません。

## エージェントに接続する前に試す {#try-it-before-connecting-an-agent}

[インタラクティブデモ](https://m3e.language-lit.com/a2ui/)はすべてブラウザー内で動作します。スクリプトで用意したA2UI v1.0メッセージを一つずつレンダラーにストリーミングするため、プレースホルダーが埋まる様子、バインドしたフィールドの編集、検証の通過、エージェントに返されるアクションを確認できます。LLMは呼び出されず、APIキーも必要ありません。

## インストール {#install}

既存のReactアプリに連携パッケージと必須peer依存関係をインストールします。

```bash
npm install @language-lit/material3-expressive-a2ui @language-lit/material3-expressive @a2ui/web_core
```

`@a2ui/web_core`はGoogleのプロトコルランタイムです。メッセージを検証し、サーフェスとデータモデルを管理し、バインディング、カタログ関数、双方向RPCを処理します。この連携パッケージ自体にランタイム依存関係はありません。

## スタイルを読み込む {#load-the-styles}

アプリケーションのルートで、次の順に両方のスタイルシートを一度だけ読み込みます。

```tsx
import '@language-lit/material3-expressive/styles.css'
import '@language-lit/material3-expressive-a2ui/styles.css'
```

両パッケージは同じMaterialテーマを使います。既存の`Material3Provider`で、アプリの他の部分とエージェントのサーフェスをまとめて囲めます。カスタムカラーとネストしたスコープについては[テーマガイド](THEMING.md)をご覧ください。

## サーフェスをレンダリングする {#render-a-surface}

`useA2ui`でメッセージプロセッサを管理し、エージェントから届くメッセージを渡して、各サーフェスを`A2uiSurface`でレンダリングします。

```tsx
'use client'

import { Material3Provider } from '@language-lit/material3-expressive'
import { A2uiSurface, useA2ui } from '@language-lit/material3-expressive-a2ui'
import type { ActionPayload } from '@a2ui/web_core'
import type { AgentToRendererMessage } from '@a2ui/web_core/v1_0'

export function AgentPanel({ send }: { send: (payload: ActionPayload | unknown) => void }) {
  const { surfaces, processMessages } = useA2ui({
    onAction: (action) => send(action),
    outboundListener: (message) => send(message),
    onError: (error, surfaceId) => console.warn(surfaceId, error),
  })

  // Call this with each batch your transport delivers.
  const receive = (messages: AgentToRendererMessage[]) => processMessages(messages)

  return (
    <Material3Provider>
      {surfaces.map((surface) => (
        <A2uiSurface key={surface.id} surface={surface} />
      ))}
    </Material3Provider>
  )
}
```

この連携パッケージはトランスポートを提供しません。エージェントのフレームワークからA2A、HTTP、WebSocketなどの経路でA2UI v1.0メッセージを届けてください。JSONの各行を解析し、1件ずつ、またはまとめて`processMessages`（`callRendererFunction`を処理する場合は`processMessagesAsync`）に渡します。`createSurface`メッセージの到着時にサーフェスが表示され（初期の`components`と`dataModel`を1件のメッセージに含めることもできます）、`deleteSurface`で削除されます。

`useA2ui`は安定した関数（`processMessages`、`processMessagesAsync`、`callAgentFunction`、`clear`、`getRendererCapabilities`、`getRendererDataModel`）と、サーフェスに変更があるたびに変わる`surfaces`配列を返します。結果オブジェクト全体ではなく、関数をエフェクトの依存関係にしてください。

## レンダリング可能な内容をエージェントに伝える {#tell-the-agent-what-you-can-render}

最初のリクエストとともにレンダラーの対応機能を送信し、エージェントが基本カタログやMaterial拡張カタログを選択または混在できるようにします。

```ts
const { getRendererCapabilities, getRendererDataModel } = useA2ui()

const capabilities = getRendererCapabilities()
// {
//   '1.0': {
//     supportedCatalogIds: [
//       'https://a2ui.org/specification/v1_0/catalogs/basic/catalog.json',
//       'https://m3e.language-lit.com/a2ui/catalogs/material3/catalog.json',
//     ],
//   },
// }

const dataModel = getRendererDataModel()
// The data model of every surface created with sendDataModel, or undefined.
```

エージェントが完全なv1.0カタログスキーマをインラインで必要とする場合は、`getRendererCapabilities({ includeInlineCatalogs: true })`を渡します。

## アクションを返す {#send-actions-back}

`action`を持つ`Button`を押すと、アクションが送信されます。アクションには、サーフェス、送信元コンポーネント、タイムスタンプ、エージェントが要求した解決済みの`context`が含まれます。これをエージェントに送信します。

```json
{
  "name": "reserve",
  "surfaceId": "table",
  "sourceComponentId": "reserve_button",
  "timestamp": "2026-11-27T10:00:00.000Z",
  "context": { "name": "Ada", "guests": 2 }
}
```

`@checks`を持つボタンは、すべてのチェックに合格するまで無効です。そのため、アクションは有効なデータでのみ送信されます。デモには送信される各アクションが表示されます。

## 双方向RPC関数 {#bidirectional-rpc-functions}

エージェントが`callRendererFunction`を送信した場合は、`await processMessagesAsync(messages)`にバッチを渡します。`allowedCallers`でエージェントからの呼び出しを許可したレンダラー関数が実行され、`rendererFunctionResponse`が`outboundListener`に送られます。レンダラーからエージェント側の関数を呼び出すには、`callAgentFunction(surfaceId, { '@call': '...', args })`を呼び、対応する`agentFunctionResponse`を`processMessages`に渡します。

## 表示されるエラー {#errors-you-will-see}

`onError`は2種類の報告を受け取ります。検証に失敗したメッセージはプロセッサエラーであり、エージェントがプロトコルで許可されていない内容を送信したことを示します。サーフェスからの`EXPRESSION_ERROR`は、`formatCurrency`や`required`などのカタログ関数が、必要な値がまだない状態で実行されたことを示します。サーフェスのストリーミング中や必須フィールドが未入力の間に起きる通常の現象で、データが届くと解消されます。2つ目は診断情報として扱ってください。`onError`がない場合、プロセッサエラーは`processMessages`からスローされます。

## 次のステップ {#next-steps}

- [コンポーネントとレンダリング規則](A2UI_COMPONENTS.md)：各カタログコンポーネントの表示、9種類のMaterial拡張、バインディングと検証、テンプレート、テーマ設定、カタログの拡張方法、Google独自のReactサーフェスでの利用方法を説明します。
- [A2UI仕様](https://a2ui.org)：プロトコル、基本カタログ、メッセージ形式を確認できます。
