const projectGrid = document.querySelector('#project-grid');
const modal = document.querySelector('#project-modal');
const modalContent = document.querySelector('#modal-content');
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');

function localAssetUrl(project, file) {
  return `public/assets/${project.localFolder || project.id}/${file}`;
}
function cloudinaryUrl(project, file) {
  const links = typeof CLOUDINARY_LINKS !== 'undefined' ? CLOUDINARY_LINKS : {};
  const value = links[project.id] && links[project.id][file];
  const url = typeof value === 'string' ? value.trim() : '';
  return /^(https?:)?\/\//i.test(url) ? url : '';
}
function assetUrl(project, file) {
  return cloudinaryUrl(project, file) || localAssetUrl(project, file);
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c])); }
function renderProjects() {
  projectGrid.innerHTML = projects.map((project, index) => `
    <article class="project-card">
      <div class="project-visual" data-source="${cloudinaryUrl(project, project.coverImage) ? 'cloudinary' : 'local'}"><img src="${escapeHtml(assetUrl(project, project.coverImage))}" alt="${escapeHtml(project.title)} project screenshot preview" loading="lazy"></div>
      <div class="project-body"><span class="project-kicker">0${index + 1} / ${escapeHtml(project.folder)}</span><h3 class="project-title">${escapeHtml(project.title)}</h3>
      <p>${escapeHtml(project.description)}</p><div class="badges">${project.tech.map(t => `<span class="badge">${escapeHtml(t)}</span>`).join('')}</div>
      <button class="details-button" type="button" data-project="${project.id}">View Details <span>↗</span></button></div>
    </article>`).join('');
}
function openProject(id) {
  const project = projects.find(item => item.id === id); if (!project) return;
  const gallery = project.screenshots.map((file, i) => {
    const src = escapeHtml(assetUrl(project, file));
    return `<button type="button" data-image="${src}" data-alt="${escapeHtml(project.title)} screenshot ${i + 1}"><img src="${src}" alt="${escapeHtml(project.title)} screenshot ${i + 1}" loading="lazy"></button>`;
  }).join('');
  modalContent.innerHTML = `<div class="modal-header"><span class="project-kicker">${escapeHtml(project.folder)} / PROJECT DETAIL</span><h2 id="modal-title">${escapeHtml(project.title)}</h2><div class="badges">${project.tech.map(t => `<span class="badge">${escapeHtml(t)}</span>`).join('')}</div></div>
    <section class="modal-section"><h3>OVERVIEW</h3><p>${escapeHtml(project.overview)}</p></section>
    <section class="modal-section"><h3>KEY FEATURES</h3><ul>${project.features.map(f => `<li>${escapeHtml(f)}</li>`).join('')}</ul></section>
    <section class="modal-section"><h3>TECHNOLOGY STACK</h3><p>${project.tech.map(escapeHtml).join(' · ')}</p></section>
    <section class="modal-section"><h3>RESPONSIBILITIES</h3><p>${escapeHtml(project.responsibilities)}</p></section>
    <section class="modal-section"><h3>SCREENSHOT GALLERY</h3><div class="gallery">${gallery}</div></section>`;
  modal.showModal(); document.body.classList.add('modal-open');
}
function closeDialog(dialog) { if (dialog.open) dialog.close(); document.body.classList.remove('modal-open'); }
renderProjects();
projectGrid.addEventListener('click', e => { const button = e.target.closest('[data-project]'); if (button) openProject(button.dataset.project); });
document.querySelector('.modal-close').addEventListener('click', () => closeDialog(modal));
modal.addEventListener('click', e => { if (e.target === modal) closeDialog(modal); const button = e.target.closest('[data-image]'); if (button) { lightboxImage.src = button.dataset.image; lightboxImage.alt = button.dataset.alt; lightbox.showModal(); } });
document.querySelector('.lightbox-close').addEventListener('click', () => closeDialog(lightbox));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeDialog(lightbox); });
document.querySelectorAll('[data-placeholder-link]').forEach(link => link.addEventListener('click', e => { e.preventDefault(); alert('Replace this placeholder with your profile URL in index.html.'); }));
const menuToggle = document.querySelector('.menu-toggle'); const nav = document.querySelector('#site-nav');
menuToggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', open); });
nav.addEventListener('click', e => { if (e.target.matches('a')) { nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); } });
const sections = document.querySelectorAll('main section[id]'); const navLinks = document.querySelectorAll('nav a');
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`)); }), { rootMargin: '-35% 0px -55% 0px' });
sections.forEach(section => observer.observe(section));
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeDialog(lightbox); closeDialog(modal); } });
