

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", navLinks.classList.contains("open"));
    navToggle.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
  });
}


const loadClips = document.querySelector('#load');
loadClips?.addEventListener('click', () => {
  const panel = document.querySelector('#clips');
  panel.hidden = !panel.hidden;
  loadClips.setAttribute('aria-expanded', String(!panel.hidden));
  loadClips.querySelector('span').textContent = panel.hidden ? '＋' : '−';
  if (!panel.hidden && !document.querySelector('#creator-script')) {
    const script = document.createElement('script');
    script.src = 'https://www.tiktok.com/embed.js';
    script.id = 'creator-script';
    document.body.append(script);
  }
});
