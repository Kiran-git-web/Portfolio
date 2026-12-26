// Opens screens in a viewer. Without JavaScript the links still open the image file.
{
  const viewer = document.getElementById('viewer');
  const full = document.getElementById('full');
  const cap = document.getElementById('cap');
  document.addEventListener('click', e => {
    const link = e.target.closest('a.zoom');
    if (!link || e.ctrlKey || e.metaKey || e.shiftKey || !viewer.showModal) return;
    e.preventDefault();
    const alt = link.querySelector('img').alt;
    full.src = link.getAttribute('href');
    full.alt = alt;
    cap.textContent = alt;
    viewer.showModal();
  });
  // A click on the dark area outside the viewer closes it
  viewer.addEventListener('click', e => { if (e.target === viewer) viewer.close(); });
}
