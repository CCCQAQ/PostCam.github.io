const copyButton = document.getElementById('copy-bibtex');
const citation = document.getElementById('bibtex-code');
const copyLabel = copyButton.querySelector('[aria-live]');
let resetLabel;

copyButton.addEventListener('click', async () => {
  clearTimeout(resetLabel);
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyLabel.textContent = 'Copied!';
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(citation);
    copyLabel.textContent = 'Text selected';
  }
  resetLabel = setTimeout(() => { copyLabel.textContent = 'Copy'; }, 2500);
});
