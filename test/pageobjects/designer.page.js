const { waitAndClick, pauseBrowser } = require("../helpers/customcommands");
const { default: BasePage } = require("./base.page");


class DesignerPage extends BasePage {


    get buyersLink() { return $('=Buyers') }

    async navigateToBuyersPage() {
        await pauseBrowser(1000);
        await waitAndClick(await this.buyersLink);
    }
}

export default new DesignerPage();