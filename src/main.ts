import './style.css';
import { PROFILE, PROJECTS, SOCIALS } from './data';

const app = document.querySelector<HTMLDivElement>('#app')!;

const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

app.innerHTML = `
  <div class="container">
    <header class="topbar">
      <div class="brand">
        <span class="dot"></span>
        <span>${PROFILE.handle}</span>
      </div>
      <button id="theme-toggle" class="theme-btn" aria-label="Toggle theme">
        <span class="material-symbols-outlined" id="theme-icon">
          ${savedTheme === 'dark' ? 'light_mode' : 'dark_mode'}
        </span>
      </button>
    </header>

    <section class="hero">
      <h1>${PROFILE.name}</h1>
      <p class="role">${PROFILE.role}</p>
      <p class="bio">${PROFILE.bio}</p>
      <div class="socials">
        ${SOCIALS.map(
          (s) => `
          <a href="${s.url}" target="_blank" rel="noopener" class="chip">
            <span class="material-symbols-outlined">${s.icon}</span>
            <span>${s.label}</span>
          </a>`
        ).join('')}
      </div>
    </section>

    <section class="projects-section">
      <h2>Featured Work</h2>
      <div class="grid">
        ${PROJECTS.map(
          (p) => `
          <a href="${p.link}" target="_blank" rel="noopener" class="card">
            <div class="card-head">
              <span class="material-symbols-outlined card-icon">${p.icon}</span>
              <span class="material-symbols-outlined arrow">north_east</span>
            </div>
            <h3>${p.title}</h3>
            <p>${p.description}</p>
            <div class="tags">
              ${p.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
            </div>
          </a>`
        ).join('')}
      </div>
    </section>

    <footer class="footer">
      <span>Built with TypeScript • <a href="https://t.me/imsahilansarii" target="_blank" rel="noopener">@imsahilansarii</a></span>
    </footer>
  </div>
`;

const toggleBtn = document.getElementById('theme-toggle')!;
const themeIcon = document.getElementById('theme-icon')!;

toggleBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  themeIcon.textContent = next === 'dark' ? 'light_mode' : 'dark_mode';
});
