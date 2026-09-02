export class LinksModel {
  constructor(source = '/data/links.json') { this.source = source; this.data = null; }
  async load() {
    const response = await fetch(this.source, { cache: 'no-store' });
    if (!response.ok) throw new Error(`No se pudo cargar ${this.source}`);
    this.data = await response.json();
    return this.data;
  }
  getLinks() { return this.data?.links ?? []; }
}
