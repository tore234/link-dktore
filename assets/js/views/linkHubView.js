export class LinkHubView {
  constructor(container) { this.container = container; }
  render(links) { this.container.innerHTML = links.map((link) => this.card(link)).join(''); }
  card(link) {
    const disabled = !link.url;
    const badge = link.badge ? `<span class="link-badge">${this.escape(link.badge)}</span>` : '';
    const common = `class="link-card reveal ${disabled ? 'is-disabled' : ''}" data-reveal data-tilt style="--accent:${link.accent};--accent-light:${link.accentLight}"`;
    const inside = `${badge}<div class="link-icon"><i class="${this.escape(link.icon)}" aria-hidden="true"></i></div><div class="link-content"><span class="link-tag">${this.escape(link.group ?? 'Link')}</span><span class="link-name">${this.escape(link.name)}</span><span class="link-desc">${this.escape(link.description)}</span></div><span class="link-arrow"><i class="fa-solid ${disabled ? 'fa-minus' : 'fa-arrow-up-right-from-square'}"></i></span>`;
    return disabled ? `<div ${common} aria-disabled="true">${inside}</div>` : `<a ${common} href="${this.escape(link.url)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${this.escape(link.name)}">${inside}</a>`;
  }
  escape(value = '') {
    return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#039;');
  }
}
