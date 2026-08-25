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