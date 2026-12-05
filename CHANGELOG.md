# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.11.1] - 2026-12-05

### Added

- Allow cancelling a message edit in Gemini with the Esc key, which Gemini itself does not support

### Fixed

- Fix Ctrl+Enter (Command+Enter on macOS) not sending the message in the ChatGPT message edit field. The edit field now also sends with the send key set in CSEnter
- Fix CSEnter not working in the Microsoft Copilot chat input after a change to the Copilot page

## [1.11.0] - 2026-11-24

### Added

- Add support for Venice (venice.ai)

## [1.10.2] - 2026-11-24

### Fixed

- Fix CSEnter not working in Microsoft Copilot, which has moved from copilot.com to copilot.cloud.microsoft
- Fix line breaks being inserted twice when two copies of CSEnter are enabled at the same time (for example, the Chrome Web Store version and an unpacked one)

## [1.10.1] - 2026-11-09

### Changed

- Move the source files under `src/`

## [1.10.0] - 2026-11-09

### Added

- Add support for Notion AI, covering the Notion AI chat input on app.notion.com

## [1.9.0] - 2026-11-07

### Added

- Add support for the Figma AI chat, covering the AI chat input in FigJam, Figma Design, Figma Make, and Figma Slides (including the prompt input shown when starting Figma Make and Figma Slides)

## [1.8.0] - 2026-11-05

### Added

- Add support for Muse (muse.ai)

## [1.7.1] - 2026-10-18

### Changed

- Shorten the extension description and drop AI Mode in Google Search from the services it names

## [1.7.0] - 2026-10-18

### Added

- Add support for Grok (grok.com)
- Add support for Grok on X, covering the Grok page (x.com/i/grok) and the Grok chat window opened from the Grok button on posts

### Changed

- Add Grok to the services named in the extension description

## [1.6.0] - 2026-10-17

### Added

- Add support for Microsoft Copilot (copilot.com)
- Add support for GitHub Copilot, covering the Copilot pages (github.com/copilot) and the Copilot chat input on other GitHub pages such as the dashboard and the side panel

### Changed

- Describe the supported services in the extension description as "major AI chat services" instead of listing them all; the full list is in the README
- Write the `<meta charset>` declaration in lowercase (`utf-8`) in the popup and options pages, following the HTML Standard
- Remove the trailing slashes from void elements (`<meta>`, `<input>`) in the popup and options pages
- Remove `rel="noopener"` from the bug report link on the options page, since browsers already treat `target="_blank"` links as noopener

### Removed

- Remove the workaround for the missing text caret in Google Search's AI Mode (`google-caret-fix.css`), as Google has fixed the issue

## [1.5.0] - 2026-10-04

### Added

- Add support for Gemini Notebook (notebook.google.com)

## [1.4.0] - 2026-09-03

### Added

- Add Alt (Option on macOS) as a selectable send-key modifier, so any combination of Shift, Ctrl (Cmd), and Alt (Option) up to Shift+Ctrl+Alt+Enter can now be used to send messages

### Changed

- Replace the popup's four fixed send-key options with independent checkboxes for each modifier; checkbox labels and the current setting automatically match the detected OS (Ctrl/Alt on Windows, Command/Option on macOS)

## [1.3.1] - 2026-08-15

### Added

- Work around a display bug in Google Search's AI Mode where the text caret doesn't appear on blank lines or at the end of a line

## [1.3.0] - 2026-08-09

### Added

- Add Japanese UI translation for the popup and options pages
- Add a UI Language setting on the options page, defaulting to Japanese or English based on the browser's language
- Add Japanese localization for the extension name and description via `_locales`

## [1.2.2] - 2026-07-04

### Fixed

- Exclude elements with `role="combobox"` from key handling, preventing CSEnter from interfering with search inputs such as Claude.ai's command palette (also replaces the Google Search-specific exclusion with this more general approach)

## [1.2.1] - 2026-06-29

### Changed

- Increase minimum font size to 14px in popup and options pages for improved accessibility

## [1.2.0] - 2026-06-19

### Added

- Add Advanced Settings page with per-service enable/disable toggles

## [1.1.3] - 2026-06-19

### Changed

- Improve Google Search targeting: exclude the search box by `name="q"` instead of matching an obfuscated class name

## [1.1.2] - 2026-06-19

### Fixed

- Fix detection of AI Mode input in Google Search (Google changed the attribute from `id="ITIRGe"` to `class="ITIRGe"`)

## [1.1.1] - 2026-06-17

### Fixed

- Limit Google Search integration to AI Mode input only

## [1.1.0] - 2026-06-17

### Added

- Added support for AI Mode in Google Search

## [1.0.2] - 2026-05-14

### Fixed

- Fixed radio button visibility in dark theme

## [1.0.1] - 2026-05-11

### Fixed

- Improved accessibility: added `<legend>` to the popup `<fieldset>`

## [1.0.0] - 2026-05-07

- Initial release

---

# 更新履歴

## [1.11.1] - 2026-12-05

### 追加

- Gemini の送信済みメッセージの編集欄で、Esc キーで編集をキャンセルできるようにした（Gemini 自体は Esc に対応していない）

### 修正

- ChatGPT の送信済みメッセージの編集欄で、Ctrl+Enter（macOS では Command+Enter）で送信できなくなっていた問題を修正。編集欄でも、CSEnter で設定した送信キーで送信できるようにした
- Copilot のページの変更により、Microsoft Copilot の入力欄で CSEnter が効かなくなっていた問題を修正

## [1.11.0] - 2026-11-24

### 追加

- Venice（venice.ai）に対応

## [1.10.2] - 2026-11-24

### 修正

- Microsoft Copilot が copilot.com から copilot.cloud.microsoft に移ったため、CSEnter が効かなくなっていた問題を修正
- CSEnter が2つ同時に有効になっている場合（Chrome ウェブストア版と、パッケージ化されていない版など）に、改行が2回入る問題を修正

## [1.10.1] - 2026-11-09

### 変更

- ソースファイルを `src/` の下に移動

## [1.10.0] - 2026-11-09

### 追加

- Notion AIに対応（app.notion.com の Notion AI のチャット欄）

## [1.9.0] - 2026-11-07

### 追加

- FigmaのAIチャットに対応（FigJam・Figma Design・Figma Make・Figma SlidesのAIチャット欄。Figma Make・Figma Slidesの起動時に表示されるプロンプト入力欄を含む）

## [1.8.0] - 2026-11-05

### 追加

- Muse（muse.ai）に対応

## [1.7.1] - 2026-10-18

### 変更

- 拡張機能の説明文を短くし、例示するサービスからGoogle検索のAIモードを削除

## [1.7.0] - 2026-10-18

### 追加

- Grok（grok.com）に対応
- X の Grok に対応。Grokのページ（x.com/i/grok）と、ポストのGrokボタンで開くチャット欄で動作する

### 変更

- 拡張機能の説明文で例示するサービスに、Grokを追加

## [1.6.0] - 2026-10-17

### 追加

- Microsoft Copilot（copilot.com）に対応
- GitHub Copilot に対応。Copilotのページ（github.com/copilot）と、ダッシュボードやサイドパネルなど他のページにあるCopilotのチャット欄で動作する

### 変更

- 拡張機能の説明文で、対応サービスを全て列挙するのをやめ、「主要なAIチャットサービス」と表現するように変更（全サービスの一覧はREADMEに掲載）
- ポップアップと詳細設定ページの `<meta charset>` を、HTML Standard にならって小文字（`utf-8`）に変更
- ポップアップと詳細設定ページの空要素（`<meta>`・`<input>`）から、末尾のスラッシュを削除
- 詳細設定ページのバグ報告リンクから `rel="noopener"` を削除（`target="_blank"` のリンクは、ブラウザが既定で noopener として扱うため）

### 削除

- Google検索のAIモードで、テキストキャレットが表示されない不具合への回避策（`google-caret-fix.css`）を削除。Google側で修正されたため

## [1.5.0] - 2026-10-04

### 追加

- Gemini Notebook（notebook.google.com）に対応

## [1.4.0] - 2026-09-03

### 追加

- 送信キーの修飾キーとしてAlt（macOSではOption）を追加。Shift・Ctrl（Cmd）・Altを自由に組み合わせられるようになり、最大 Shift+Ctrl+Alt+Enter まで設定可能に

### 変更

- ポップアップの送信キー選択を、従来の4択ラジオボタンから、各修飾キーごとの独立したチェックボックス方式に変更。チェックボックスのラベルや現在の設定表示は、検出したOSに応じて自動的にWindows表記（Ctrl/Alt）とmacOS表記（Command/Option）を切り替える

## [1.3.1] - 2026-08-15

### 追加

- Google検索のAIモード自体の表示不具合（改行のみの行や行末でキャレットが表示されない）を回避する処理を追加

## [1.3.0] - 2026-08-09

### 追加

- ポップアップおよび設定ページの日本語UIを追加
- 設定ページに「UI言語」設定を追加（ブラウザの言語設定が日本語かどうかに応じて、初期値は日本語または英語になる）
- `_locales` による拡張機能名・説明文の日本語ローカライズを追加

## [1.2.2] - 2026-07-04

### 修正

- `role="combobox"` を持つ要素（Claude.aiのコマンドパレットなど）をキー処理の対象外にし、チャット以外の検索入力欄での誤動作を防止（Google検索の個別除外ロジックもこの汎用的な方式に置き換え）

## [1.2.1] - 2026-06-29

### 変更

- アクセシビリティ改善のため、ポップアップおよび設定ページのフォントサイズを14px以上に統一

## [1.2.0] - 2026-06-19

### 追加

- サービスごとに有効/無効を切り替えられる「上級者向け設定」ページを追加

## [1.1.3] - 2026-06-19

### 変更

- Google検索の対象判定を改善：難読化クラス名への依存をやめ、`name="q"` で通常の検索窓を除外する方式に変更

## [1.1.2] - 2026-06-19

### 修正

- Google検索のAIモード入力欄の検出を修正（Googleが `id="ITIRGe"` を `class="ITIRGe"` に変更した影響）

## [1.1.1] - 2026-06-17

### 修正

- Google検索との連携をAIモードの入力欄のみに限定

## [1.1.0] - 2026-06-17

### 追加

- Google検索 AIモードに対応

## [1.0.2] - 2026-05-14

### 修正

- ダークテーマでのラジオボタンの表示を修正

## [1.0.1] - 2026-05-11

### 修正

- アクセシビリティ改善：ポップアップの `<fieldset>` に `<legend>` を追加

## [1.0.0] - 2026-05-07

- 初回リリース
