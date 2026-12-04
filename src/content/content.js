(() => {
  // macOS判定
  const isMac = navigator.platform.toUpperCase().includes('MAC');

  const DEFAULT_MODIFIERS = { shift: false, ctrl: false, alt: false };
  let currentModifiers = { ...DEFAULT_MODIFIERS };
  const DEFAULT_SERVICES = { claude: true, chatgpt: true, gemini: true, google: true, notebook: true, copilot: true, github: true, grok: true, grokx: true, muse: true, figma: true, notion: true, venice: true };
  let enabledServices = { ...DEFAULT_SERVICES };

  // 旧バージョン（ラジオ選択式）からの移行用
  function legacySendKeyToModifiers(sendKey) {
    switch (sendKey) {
      case 'Ctrl+Enter':       return { shift: false, ctrl: true,  alt: false };
      case 'Shift+Enter':      return { shift: true,  ctrl: false, alt: false };
      case 'Ctrl+Shift+Enter': return { shift: true,  ctrl: true,  alt: false };
      default:                 return { shift: false, ctrl: false, alt: false };
    }
  }

  function isDefaultModifiers(modifiers) {
    return !modifiers.shift && !modifiers.ctrl && !modifiers.alt;
  }

  chrome.storage.sync.get({ modifiers: null, sendKey: 'Default', services: DEFAULT_SERVICES }, ({ modifiers, sendKey, services }) => {
    currentModifiers = modifiers ?? legacySendKeyToModifiers(sendKey);
    // 保存済みの設定に後から追加したサービスのキーが無い場合は、デフォルト値で補う
    enabledServices = { ...DEFAULT_SERVICES, ...services };
  });

  chrome.runtime.onMessage.addListener((message) => {
    if (message.type === 'sendKeyChanged') {
      currentModifiers = message.modifiers;
    }
  });

  chrome.storage.onChanged.addListener((changes) => {
    if (changes.services) {
      enabledServices = { ...DEFAULT_SERVICES, ...changes.services.newValue };
    }
  });

  function getCurrentService(target) {
    const h = location.hostname;
    if (h === 'claude.ai') return 'claude';
    if (h === 'chatgpt.com') return 'chatgpt';
    if (h === 'gemini.google.com') return 'gemini';
    if (h === 'www.google.com') return 'google';
    if (h === 'notebook.google.com') return 'notebook';
    // copilot.cloud.microsoft は Microsoft 365 Copilot のアプリで、チャット以外の入力欄も
    // あるため、チャット欄（Lexicalエディタ）に限定する。チャット欄は data-chat-input-root の
    // 要素の内側にある（以前はIDで見分けていたが、IDが付かなくなったので両方で判定する）
    if (h === 'copilot.cloud.microsoft') {
      if (target.id === 'm365-chat-editor-target-element') return 'copilot';
      if (target.closest('[data-chat-input-root]')) return 'copilot';
      return null;
    }
    // GitHubはIssue・PRのコメント欄などを除外するため、Copilotのページと、
    // ダッシュボード（github.com/）などにあるCopilotのチャット欄に限定する
    // （ページ遷移でスクリプトが再注入されないことがあるため、manifestではなくここで判定する）
    if (h === 'github.com') {
      if (/^\/copilot(\/|$)/.test(location.pathname)) return 'github';
      if (target.id === 'copilot-chat-textarea') return 'github';
      return null;
    }
    if (h === 'grok.com') return 'grok';
    // Xはポストの入力欄などを除外するため、Grokのページと、ポストのGrokボタンで開く
    // チャット欄に限定する（判定はGitHubと同じ理由でここで行う）。
    // Grokの入力欄はLexicalエディタ、ポストの入力欄はDraft.jsなので、Lexicalかどうかで見分ける
    if (h === 'x.com') {
      if (/^\/i\/grok(\/|$)/.test(location.pathname)) return 'grokx';
      if (target.dataset?.lexicalEditor === 'true') return 'grokx';
      return null;
    }
    if (h === 'muse.ai') return 'muse';
    // FigmaはキャンバスやテキストツールでもEnterを使うため、FigJam（/board/）・
    // Figma Design（/design/）・Figma Make（/make/）・Figma Slides（/slides/）の
    // AIチャット欄（Lexicalエディタ）に限定する（判定はGitHubと同じ理由でここで行う）
    if (h === 'www.figma.com') {
      if (!/^\/(board|design|make|slides)\//.test(location.pathname)) return null;
      if (target.dataset?.testid === 'code-chat-chat-box') return 'figma';
      return null;
    }
    // Notionはページ本文のブロックもcontenteditableなので、Notion AIのチャット欄に限定する。
    // チャット欄は数階層上の要素に送信ボタンを含むので、それで見分ける
    if (h === 'app.notion.com') {
      if (isNotionAiInput(target)) return 'notion';
      return null;
    }
    // Veniceはチャット以外の画面もあるため、チャット欄（トップページと会話ページの両方で
    // name="prompt-textarea"）に限定する
    if (h === 'venice.ai') {
      if (target.name === 'prompt-textarea') return 'venice';
      return null;
    }
    return null;
  }

  function isNotionAiInput(target) {
    let el = target.parentElement;
    for (let i = 0; el && i < 4; i++) {
      if (el.querySelector('[data-testid="agent-chat-send-button"]')) return true;
      el = el.parentElement;
    }
    return false;
  }

  // ChatGPTの発言の編集欄。会話中の発言（data-content-search-unit-key）の内側にあり、
  // 通常の入力欄はその外にあるので、それで見分ける
  function isChatGptEditField(target) {
    return !!target.closest('[data-content-search-unit-key]');
  }

  // ChatGPTの編集欄は、Enter単体で改行・Ctrl（macOSではCommand）+Enterで送信と、
  // 通常の入力欄とキーの意味が逆なので、Enterを作り直して送る方式は使えない。
  // 送信は編集欄の送信ボタンを押して行い、改行は編集欄本来のEnter単体に任せる
  function handleChatGptEditField(e) {
    if (isSendKey(e)) {
      const submitButton = e.target.closest('form')?.querySelector('button[type="submit"]');
      if (!submitButton) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      submitButton.click();
    } else if (isNewlineKey(e) && (e.ctrlKey || e.metaKey)) {
      // 送信キーに設定していない Ctrl/Command+Enter は、編集欄本来では送信になるので改行に置き換える
      e.preventDefault();
      e.stopImmediatePropagation();
      fireEnter(e.target);
    }
  }

  function isSendKey(e) {
    if (e.key !== 'Enter') return false;
    if (isDefaultModifiers(currentModifiers)) return false;
    const ctrl = isMac ? e.metaKey : e.ctrlKey;
    return e.shiftKey === currentModifiers.shift &&
      ctrl === currentModifiers.ctrl &&
      e.altKey === currentModifiers.alt;
  }

  function isNewlineKey(e) {
    if (e.key !== 'Enter') return false;
    if (isDefaultModifiers(currentModifiers)) return false;
    return !isSendKey(e);
  }

  function fireEnter(target) {
    target.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'Enter', code: 'Enter', keyCode: 13, which: 13,
      bubbles: true, cancelable: true,
      ctrlKey: false, shiftKey: false, metaKey: false, altKey: false,
    }));
  }

  function fireShiftEnter(target) {
    target.dispatchEvent(new KeyboardEvent('keydown', {
      key: 'Enter', code: 'Enter', keyCode: 13, which: 13,
      bubbles: true, cancelable: true,
      ctrlKey: false, shiftKey: true, metaKey: false, altKey: false,
    }));
  }

  function insertNewlineIntoTextarea(el) {
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const val = el.value;
    el.value = val.slice(0, start) + '\n' + val.slice(end);
    el.selectionStart = el.selectionEnd = start + 1;
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function handleKeydown(e) {
    if (e.key !== 'Enter') return;
    if (e.isComposing || e.keyCode === 229) return;
    if (!e.isTrusted) return;
    if (isDefaultModifiers(currentModifiers)) return;

    const service = getCurrentService(e.target);
    if (!service || !enabledServices[service]) return;

    // comboboxロール（検索窓・コマンドパレットなど）は除外
    if (e.target.getAttribute('role') === 'combobox') return;

    if (service === 'chatgpt' && isChatGptEditField(e.target)) {
      handleChatGptEditField(e);
      return;
    }

    // stopImmediatePropagation で、同じ document に登録された他のリスナーも止める。
    // CSEnter が2つ（ストア版と開発版など）有効になっていると、stopPropagation では
    // もう一方の CSEnter も同じキー入力を処理し、改行が2回入ってしまうため
    if (isSendKey(e)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      fireEnter(e.target);
    } else if (isNewlineKey(e)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      // textareaの場合は直接改行を挿入、それ以外はShift+Enterを再発火
      if (e.target.tagName === 'TEXTAREA') {
        insertNewlineIntoTextarea(e.target);
      } else {
        fireShiftEnter(e.target);
      }
    }
  }

  document.addEventListener('keydown', handleKeydown, true);
})();
