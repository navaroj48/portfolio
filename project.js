/* Project overview pages: screenshots open in a popup. Without script, each link opens the image itself. */
const shotDialog = document.getElementById('shotDialog');
if (shotDialog.showModal) {
  const frame = document.getElementById('shotFrame');
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-shot]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const image = link.querySelector('img');
    const large = new Image(image.getAttribute('width') || image.naturalWidth, image.getAttribute('height') || image.naturalHeight);
    large.alt = image.alt;
    large.src = link.href;
    frame.replaceChildren(large);
    shotDialog.style.setProperty('--shape', large.width / large.height);
    shotDialog.showModal();
  });
  document.getElementById('shotClose').addEventListener('click', () => shotDialog.close());
  /* The panel fills the dialog, so a click on the dialog itself is a click outside. */
  shotDialog.addEventListener('click', event => { if (event.target === shotDialog) shotDialog.close(); });
}
