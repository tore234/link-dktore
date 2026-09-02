import { LinksModel } from './models/linksModel.js';
import { LinkHubView } from './views/linkHubView.js';
import { LinkHubController } from './controllers/linkHubController.js';
import { initInteractions } from './utils/interactions.js';

const container = document.querySelector('#links-container');
const controller = new LinkHubController(new LinksModel(), new LinkHubView(container));
await controller.init();
initInteractions();
