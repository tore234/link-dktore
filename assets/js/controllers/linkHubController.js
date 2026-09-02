export class LinkHubController {
  constructor(model, view) { this.model = model; this.view = view; }
  async init() {
    try { await this.model.load(); this.view.render(this.model.getLinks()); }
    catch (error) {
      console.error(error);
      this.view.container.innerHTML = `<div class="link-card is-disabled"><div class="link-icon"><i class="fa-solid fa-triangle-exclamation"></i></div><div class="link-content"><span class="link-tag">Error</span><span class="link-name">No se pudieron cargar los enlaces</span><span class="link-desc">Actualiza la página para volver a intentarlo.</span></div></div>`;
    }
  }
}
