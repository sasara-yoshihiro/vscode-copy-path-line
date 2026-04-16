# Copy Path and Line

ファイルパスと行番号をクリップボードにコピーするVS Code拡張機能です。

## 機能

現在開いているファイルのパスとカーソル位置（または選択範囲）の行番号をクリップボードにコピーします。

### コピーされる形式

- **単一行またはカーソル位置のみ**: `ファイルパス, 行番号`
  - 例: `C:\project\src\main.ts, 42`

- **複数行選択時**: `ファイルパス, 開始行~終了行`
  - 例: `C:\project\src\main.ts, 10~25`

## 使い方

### キーボードショートカット

- **Windows/Linux**: `Ctrl+Shift+C`（エディタにフォーカスがある時）

### コマンドパレットから実行

1. `Ctrl+Shift+P` でコマンドパレットを開く
2. `Copy Path And Line` を検索して実行

## インストール方法

### 開発版として実行

1. このリポジトリをクローン
2. ターミナルで `npm install` を実行して依存関係をインストール
3. VS Codeでこのフォルダを開く
4. `F5` キーを押してデバッグモードで拡張機能を起動
5. 新しいVS Codeウィンドウが開き、拡張機能が有効になります

## 開発

### ビルド

```bash
npm run compile
```

### 監視モード

```bash
npm run watch
```

### リント

```bash
npm run lint
```

## VS Code API

この拡張機能で使用しているAPI:

- [`commands.registerCommand`](https://code.visualstudio.com/api/references/vscode-api#commands.registerCommand)
- [`window.activeTextEditor`](https://code.visualstudio.com/api/references/vscode-api#window.activeTextEditor)
- [`env.clipboard.writeText`](https://code.visualstudio.com/api/references/vscode-api#env.clipboard)

### Contribution Points

- [`contributes.commands`](https://code.visualstudio.com/api/references/contribution-points#contributes.commands)
- [`contributes.keybindings`](https://code.visualstudio.com/api/references/contribution-points#contributes.keybindings)

## ライセンス

MIT
