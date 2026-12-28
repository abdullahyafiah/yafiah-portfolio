// Reveal each case study as it scrolls into view
const cases = document.querySelectorAll('.case');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

cases.forEach((el) => revealObserver.observe(el));

// Highlight the active nav link based on which section is in view
const navLinks = document.querySelectorAll('nav.sitenav a');
const sections = document.querySelectorAll('section[id], .case[id], footer[id]');

const navObserver = new IntersectionObserver((entries) => {
  if (window.scrollY < 10) return;
  entries.forEach((entry) => {
    const id = entry.target.getAttribute('id');
    const link = document.querySelector(`nav.sitenav a[href="#${id}"]`);
    if (!link) return;
    if (entry.isIntersecting) {
      navLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}, { rootMargin: '-64px 0px -70% 0px', threshold: 0 });

sections.forEach((el) => navObserver.observe(el));

// Click-to-expand lightbox for case study screenshots and diagrams
const overlay = document.createElement('div');
overlay.className = 'lightbox-overlay';
overlay.setAttribute('role', 'dialog');
overlay.setAttribute('aria-modal', 'true');
overlay.setAttribute('aria-label', 'Expanded view');
overlay.innerHTML = '<button class="lightbox-close" aria-label="Close expanded view">&times;</button><div class="lightbox-content"></div>';
document.body.appendChild(overlay);

const lightboxContent = overlay.querySelector('.lightbox-content');
const lightboxClose = overlay.querySelector('.lightbox-close');
let lastTrigger = null;

function openLightbox(el) {
  lastTrigger = el;
  lightboxContent.innerHTML = '';
  const clone = el.cloneNode(true);
  clone.removeAttribute('tabindex');
  clone.style.cursor = 'default';
  lightboxContent.appendChild(clone);
  overlay.classList.add('open');
  lightboxClose.focus();
  document.addEventListener('keydown', onLightboxKeydown);
}

function closeLightbox() {
  overlay.classList.remove('open');
  document.removeEventListener('keydown', onLightboxKeydown);
  if (lastTrigger) lastTrigger.focus();
}

function onLightboxKeydown(e) {
  if (e.key === 'Escape') closeLightbox();
  // The close button is the only control in the dialog, so keep focus on it.
  if (e.key === 'Tab') {
    e.preventDefault();
    lightboxClose.focus();
  }
}

overlay.addEventListener('click', (e) => {
  if (e.target === overlay) closeLightbox();
});
lightboxClose.addEventListener('click', closeLightbox);

const expandable = document.querySelectorAll('.artifact-slot img, .artifact-slot svg[role="img"]');
expandable.forEach((el) => {
  el.setAttribute('tabindex', '0');
  el.setAttribute('role', 'button');
  const baseLabel = el.tagName.toLowerCase() === 'img'
    ? (el.getAttribute('alt') || 'image')
    : (el.getAttribute('aria-label') || 'diagram');
  el.setAttribute('aria-label', 'Expand: ' + baseLabel);
  el.addEventListener('click', () => openLightbox(el));
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(el);
    }
  });
});