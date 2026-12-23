/** Blocks the browser's own ways to save lesson pictures and videos: right-click, dragging out, Ctrl+S and Ctrl+P. */
export function blockMediaSaving(): void {
  document.addEventListener('contextmenu', e => {
    // text boxes keep their menu so students can still paste
    if (!(e.target as Element).closest?.('input, textarea')) e.preventDefault();
  });
  document.addEventListener('dragstart', e => {
    if ((e.target as Element).closest?.('img, video, a')) e.preventDefault();
  });
  document.addEventListener('keydown', e => {
    // e.code, not e.key: on an Arabic keyboard the S key types "س"
    if ((e.ctrlKey || e.metaKey) && (e.code === 'KeyS' || e.code === 'KeyP')) e.preventDefault();
  });
}
