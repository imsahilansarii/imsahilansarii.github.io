import './style.css';
import { BLOGS, BlogPost, PROFILE, PROJECTS, SOCIALS } from './data';

const app = document.querySelector<HTMLDivElement>('#app')!;

const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);

let activeTab: 'all' | 'projects' | 'blog' = 'all';

function renderHome() {
  const showProjects = activeTab === 'all' || activeTab === 'projects';
  const showBlogs = activeTab === 'all' || activeTab === 'blog';

  app.innerHTML = `
    <div class="container">
      <header class="topbar">
        <a href="#" class="brand" id="home-link">
          <span class="dot"></span>
          <span>${PROFILE.handle}</span>
        </a>
        <div class="nav-right">
          <nav class="tabs" aria-label="Content filter">
            <button class="tab ${activeTab === 'all' ? 'active' : ''}" data-tab="all">All</button>
            <button class="tab ${activeTab === 'projects' ? 'active' : ''}" data-tab="projects">Projects</button>
            <button class="tab ${activeTab === 'blog' ? 'active' : ''}" data-tab="blog">Blog</button>
          </nav>
          <button id="theme-toggle" class="theme-btn" aria-label="Toggle theme">
            <span class="material-symbols-outlined" id="theme-icon">
              ${document.documentElement.getAttribute('data-theme') === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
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

      ${
        showProjects
          ? `
      <section class="section">
        <div class="section-head">
          <h2>Projects &amp; Tools</h2>
          <span class="count">${PROJECTS.length}</span>
        </div>
        <div class="grid">
          ${PROJECTS.map(
            (p) => `
            <a href="${p.link}" target="_blank" rel="noopener" class="card">
              <div class="card-head">
                <div class="icon-wrap">
                  <span class="material-symbols-outlined card-icon">${p.icon}</span>
                  ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
                </div>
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
      </section>`
          : ''
      }

      ${
        showBlogs
          ? `
      <section class="section">
        <div class="section-head">
          <h2>Latest Writing</h2>
          <span class="count">${BLOGS.length}</span>
        </div>
        <div class="blog-list">
          ${BLOGS.map(
            (b) => `
            <article class="blog-card" data-slug="${b.slug}" tabindex="0" role="button">
              <div class="blog-meta">
                <span>${b.date}</span>
                <span>•</span>
                <span>${b.readTime}</span>
              </div>
              <h3>${b.title}</h3>
              <p>${b.summary}</p>
              <div class="blog-foot">
                <div class="tags">
                  ${b.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
                </div>
                <span class="read-more">Read post →</span>
              </div>
            </article>`
          ).join('')}
        </div>
      </section>`
          : ''
      }

      <footer class="footer">
  <div class="footer-links">
    ${SOCIALS.map(
      (s) => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`
    ).join(' • ')}
  </div>
  <p style="margin-top: 8px;">Built with TypeScript • <a href="https://t.me/imsahilansarii" target="_blank" rel="noopener">@imsahilansarii</a></p>
</footer>

    </div>
  `;

  attachCommonEvents();

  document.querySelectorAll<HTMLButtonElement>('.tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab as 'all' | 'projects' | 'blog';
      renderHome();
    });
  });

  document.querySelectorAll<HTMLElement>('.blog-card').forEach((card) => {
    const openPost = () => {
      const slug = card.dataset.slug!;
      window.location.hash = `blog/${slug}`;
    };
    card.addEventListener('click', openPost);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPost();
      }
    });
  });
}

function renderBlogPost(post: BlogPost) {
  window.scrollTo({ top: 0, behavior: 'smooth' });

  app.innerHTML = `
    <div class="container">
      <header class="topbar">
        <button id="back-btn" class="chip">
          <span class="material-symbols-outlined">arrow_back</span>
          <span>Back</span>
        </button>
        <div class="nav-right">
          <button id="copy-link" class="chip">
            <span class="material-symbols-outlined">share</span>
            <span id="copy-text">Copy link</span>
          </button>
          <button id="theme-toggle" class="theme-btn" aria-label="Toggle theme">
            <span class="material-symbols-outlined" id="theme-icon">
              ${document.documentElement.getAttribute('data-theme') === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
      </header>

      <article class="post-view">
        <div class="blog-meta">
          <span>${post.date}</span>
          <span>•</span>
          <span>${post.readTime}</span>
        </div>
        <h1>${post.title}</h1>
        <div class="tags post-tags">
          ${post.tags.map((t) => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="post-body">
          ${post.content.map((para) => `<p>${para}</p>`).join('')}
        </div>
      </article>

      <footer class="footer">
        <span>Written by ${PROFILE.name} • <a href="https://t.me/imsahilansarii" target="_blank" rel="noopener">@imsahilansarii</a></span>
      </footer>
    </div>
  `;

  attachCommonEvents();

  document.getElementById('back-btn')!.addEventListener('click', () => {
    history.pushState('', document.title, window.location.pathname + window.location.search);
    renderHome();
  });

  document.getElementById('copy-link')!.addEventListener('click', async () => {
    await navigator.clipboard.writeText(window.location.href);
    const label = document.getElementById('copy-text')!;
    label.textContent = 'Copied!';
    setTimeout(() => (label.textContent = 'Copy link'), 1800);
  });
}

function attachCommonEvents() {
  const toggleBtn = document.getElementById('theme-toggle')!;
  const themeIcon = document.getElementById('theme-icon')!;

  toggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeIcon.textContent = next === 'dark' ? 'light_mode' : 'dark_mode';
  });
}

function router() {
  const hash = window.location.hash;
  if (hash.startsWith('#blog/')) {
    const slug = hash.replace('#blog/', '');
    const post = BLOGS.find((b) => b.slug === slug);
    if (post) {
      renderBlogPost(post);
      return;
    }
  }
  renderHome();
}

window.addEventListener('hashchange', router);
router();
