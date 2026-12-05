# CSEnter for AI Chat

A Chrome extension that lets you change the send trigger key in AI chat services.

## Supported Services

- Claude (claude.ai)
- ChatGPT (chatgpt.com)
- Gemini (gemini.google.com)
- Gemini Notebook (notebook.google.com)
- Microsoft Copilot (copilot.cloud.microsoft)
- GitHub Copilot (github.com/copilot, and the Copilot chat input on the dashboard and in the side panel)
- Grok (grok.com)
- Grok on X (x.com/i/grok, and the Grok chat window opened from posts)
- Muse (muse.ai)
- Figma AI chat (the AI chat window in FigJam, Figma Design, Figma Make, and Figma Slides)
- Notion AI (the Notion AI chat input on app.notion.com)
- Venice (venice.ai)
- AI Mode in Google Search (google.com/search)

## Installation

### Chrome Web Store

https://chromewebstore.google.com/detail/csenter-for-ai-chat/glkdanbnmpbdmljmcglcadpcdkehgfpn

> The Chrome Web Store version may lag behind the repository during the review process.

### Developer Mode (Manual Install)

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable **Developer mode** (toggle in the top right)
4. Click **Load unpacked** and select the repository folder

## How to Use

1. Click the extension icon to open the popup
2. Check any combination of Shift, Ctrl, and Alt to set the key combination that sends your message (on macOS these are shown as Shift, Command, and Option)
3. Changes take effect immediately — no page reload required

## Options

With no modifiers checked (default), Enter sends and Shift+Enter inserts a new line, following each service's own default behavior.

Once you check one or more modifiers, that exact combination becomes the send key — pressing Enter alone, or Enter with any other combination, inserts a new line instead.

## IME Support

Enter key presses during IME composition (e.g. Japanese input) are ignored and pass through as normal.

## Changelog

### v1.11.1 — 2026-12-05

#### Added

- Allow cancelling a message edit in Gemini with the Esc key, which Gemini itself does not support

#### Fixed

- Fix Ctrl+Enter (Command+Enter on macOS) not sending the message in the ChatGPT message edit field. The edit field now also sends with the send key set in CSEnter
- Fix CSEnter not working in the Microsoft Copilot chat input after a change to the Copilot page

See [CHANGELOG.md](CHANGELOG.md) for full history.

---

# CSEnter for AI Chat（日本語）

AIチャットサービスの入力欄における送信トリガーキーを変更するChrome拡張です。

## 対応サービス

- Claude (claude.ai)
- ChatGPT (chatgpt.com)
- Gemini (gemini.google.com)
- Gemini Notebook (notebook.google.com)
- Microsoft Copilot (copilot.cloud.microsoft)
- GitHub Copilot（github.com/copilot、およびダッシュボードやサイドパネルのCopilotチャット欄）
- Grok (grok.com)
- X の Grok（x.com/i/grok、およびポストのGrokボタンで開くチャット欄）
- Muse (muse.ai)
- Figma の AIチャット（FigJam・Figma Design・Figma Make・Figma SlidesのAIチャット欄）
- Notion AI（app.notion.com の Notion AI のチャット欄）
- Venice (venice.ai)
- Google検索 AIモード (google.com/search)

## インストール

### Chrome ウェブストア

https://chromewebstore.google.com/detail/csenter-for-ai-chat/glkdanbnmpbdmljmcglcadpcdkehgfpn

> Chrome ウェブストア版は、審査中のため最新リリースより古い場合があります。

### デベロッパーモード（手動インストール）

1. このリポジトリをダウンロードまたはクローン
2. Chromeで `chrome://extensions/` を開く
3. 右上の **デベロッパーモード** を有効にする
4. **パッケージ化されていない拡張機能を読み込む** をクリックし、リポジトリのフォルダを選択

## 使い方

1. 拡張アイコンをクリックしてポップアップを開く
2. Shift・Ctrl・Altのチェックボックスを組み合わせて、送信に使うキーの組み合わせを設定する（macOSではShift・Command・Optionと表示されます）
3. 設定はリアルタイムで反映されます（リロード不要）

## 選択肢

何もチェックしていない場合（デフォルト）は、各サービス本来の挙動どおり Enter で送信、Shift+Enter で改行されます。

いずれかの修飾キーをチェックすると、そのキーの組み合わせだけが送信キーになります。Enter単体やそれ以外の組み合わせでは、代わりに改行が入力されます。

## IME対応

変換中のEnterキー（確定操作）には反応しません。

## 更新履歴

### v1.11.1 — 2026-12-05

#### 追加

- Gemini の送信済みメッセージの編集欄で、Esc キーで編集をキャンセルできるようにした（Gemini 自体は Esc に対応していない）

#### 修正

- ChatGPT の送信済みメッセージの編集欄で、Ctrl+Enter（macOS では Command+Enter）で送信できなくなっていた問題を修正。編集欄でも、CSEnter で設定した送信キーで送信できるようにした
- Copilot のページの変更により、Microsoft Copilot の入力欄で CSEnter が効かなくなっていた問題を修正

全履歴は [CHANGELOG.md](CHANGELOG.md) を参照。
