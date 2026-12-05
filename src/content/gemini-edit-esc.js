// Gemini の送信済みメッセージの編集欄で、Esc キーで編集をキャンセルできるようにする。
// Gemini 本来の編集欄は Esc に反応しないため、編集欄の「キャンセル」ボタンを押す。
// CSEnter の送信キーの設定とは関係なく、常に有効
(() => {
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (e.isComposing || e.keyCode === 229) return;
    if (!e.isTrusted) return;
    // Gemini 側が Esc を処理した場合（候補の一覧を閉じたときなど）は何もしない
    if (e.defaultPrevented) return;

    // 編集欄は、発言（user-query-container）の内側にある rich-textarea.edit-rich-textarea
    if (!(e.target instanceof Element)) return;
    if (!e.target.closest('rich-textarea.edit-rich-textarea')) return;

    const cancelButton = e.target
      .closest('.user-query-container')
      ?.querySelector('.cancel-button button');
    if (!cancelButton) return;

    e.preventDefault();
    cancelButton.click();
  });
})();
