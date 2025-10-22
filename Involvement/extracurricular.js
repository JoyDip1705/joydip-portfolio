// simple lightbox for gallery
document.addEventListener('DOMContentLoaded', function () {
  const gallery = document.querySelectorAll('.gallery-item');
  if (!gallery || gallery.length === 0) return;

  // create overlay
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.inset = 0;
  overlay.style.background = 'rgba(0,0,0,0.85)';
  overlay.style.display = 'none';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = 9999;

  const img = document.createElement('img');
  img.style.maxWidth = '90%';
  img.style.maxHeight = '90%';
  img.style.borderRadius = '8px';
  overlay.appendChild(img);
  document.body.appendChild(overlay);

  gallery.forEach(item => {
    item.addEventListener('click', () => {
      img.src = item.src;
      overlay.style.display = 'flex';
    });
  });

  overlay.addEventListener('click', () => {
    overlay.style.display = 'none';
  });
});
