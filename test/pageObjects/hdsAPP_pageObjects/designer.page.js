import { waitAndClick, pauseBrowser } from '../../helpers/customCommands.js';
import BasePage from './base.page.js';

class DesignerPage extends BasePage {


    get buyersLink() { return $('=Buyers') }

    async navigateToBuyersPage() {
        await pauseBrowser(1000);
        await waitAndClick(await this.buyersLink);
    }
}

export default new DesignerPage();