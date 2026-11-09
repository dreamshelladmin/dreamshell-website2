/*
 * <project-card> — one product card on the homepage.
 *
 * Usage:
 *   <project-card name="Retrocodex" status="live" tags="web-app, education"
 *                 url="https://theretrocodex.com"
 *                 image="assets/images/retrocodex.png" image-alt="Retrocodex homepage">
 *     <p>Description paragraph…</p>
 *   </project-card>
 *
 * Leave out `image` to show the grey placeholder. `url` turns the app name into a link.
 * `status` is a key from STATUSES below. `tags` is a comma-separated list of keys from TAGS.
 * `image-fit="contain"` shows the whole image, centered beside the description, instead of
 * cropping it to fill the space. `image-still` is a still frame shown instead of an
 * animated `image` to visitors who turn off motion.
 */

// Icons are from Lucide (lucide.dev, ISC license).
const ICONS = {
  globe:
    '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  presentation:
    '<path d="M2 3h20"/><path d="M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"/><path d="m7 21 5-5 5 5"/>',
  smartphone: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
};

const TAGS = {
  'web-app': { label: 'Web app', icon: 'globe' },
  education: { label: 'Education', icon: 'presentation' },
  'mobile-app': { label: 'Mobile app', icon: 'smartphone' },
  productivity: { label: 'Productivity', icon: 'target' },
};

// Dot colors are the product status colors from the design system (set in styles.css).
const STATUSES = {
  live: 'Live',
  waitlist: 'Waitlist',
  'on-hold': 'On hold',
};

function iconSvg(name) {
  return `<svg class="tag__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] ?? ''}</svg>`;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

class ProjectCard extends HTMLElement {
  connectedCallback() {
    if (this.dataset.rendered) return;
    this.dataset.rendered = 'true';

    const name = this.getAttribute('name') ?? '';
    const url = this.getAttribute('url');
    const status = this.getAttribute('status');
    const image = this.getAttribute('image');
    const imageStill = this.getAttribute('image-still');
    const fit = this.getAttribute('image-fit') === 'contain' ? 'contain' : 'cover';
    const imageAlt = this.getAttribute('image-alt') ?? `${name} screenshot`;
    const tagKeys = (this.getAttribute('tags') ?? '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    // Keep whatever description markup was written inside the element.
    const description = this.innerHTML;

    const img = image
      ? `<img class="project-card__image project-card__image--${fit}" src="${escapeHtml(image)}" alt="${escapeHtml(imageAlt)}">`
      : '';
    const media = !image
      ? `<div class="project-card__image project-card__image--placeholder" role="img" aria-label="Screenshot coming soon"></div>`
      : imageStill
        ? `<picture><source srcset="${escapeHtml(imageStill)}" media="(prefers-reduced-motion: reduce)">${img}</picture>`
        : img;

    const statusHtml = STATUSES[status]
      ? `<span class="status-pill status-pill--${status}"><span class="status-pill__dot" aria-hidden="true"></span>${STATUSES[status]}</span>`
      : '';

    const tags = tagKeys
      .map((key) => {
        const tag = TAGS[key] ?? { label: key };
        return `<li class="tag">${tag.icon ? iconSvg(tag.icon) : ''}<span>${escapeHtml(tag.label)}</span></li>`;
      })
      .join('');

    const nameHtml = url
      ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(name)}</a>`
      : escapeHtml(name);

    this.innerHTML = `
      <article class="project-card">
        <div class="project-card__media project-card__media--${fit}">${media}</div>
        <div class="project-card__content">
          <h3 class="project-card__name">${nameHtml}</h3>
          <div class="project-card__meta">
            ${statusHtml}
            ${tags ? `<ul class="project-card__tags" aria-label="App type">${tags}</ul>` : ''}
          </div>
          <div class="project-card__description">${description}</div>
        </div>
      </article>`;
  }
}

customElements.define('project-card', ProjectCard);
