const { waitAndClick, sendKeys } = require("../helpers/customcommands");
const { default: BasePage } = require("./base.page");


class BuyersPage extends BasePage {

    get searchKeyWordTxt() { return $('#txtSearchPhrase') }
    get cmdSearchbtn() { return $('#cmdSearch') }
    get openBuyer() { return $('//a[text()="Open"]') }
    get openSearchedRecord() { return $('//a[text()="Open"]') }
    get buyersReportsPage() { return $('//a[text()="Reports"]') }

    async searchBuyer(buyerName) {
        await sendKeys(await this.searchKeyWordTxt, buyerName);
        await waitAndClick(await this.cmdSearchbtn, 'search buyer');

    }

    async openActiveBuyer() {
        await waitAndClick(await this.openBuyer, 'open searched buyer')
    }

    async navigateToServiceOffering(svcOfferingName) {
        await waitAndClick(await this.getServiceOffering(svcOfferingName), svcOfferingName);
    }

    async openSVCRecord() {
        await waitAndClick(await this.openSearchedRecord, "Open Searched Record")

    }

    async navigateToBuyersReportsPage() {
        await waitAndClick(await this.buyersReportsPage, "Buyers Reports")
    }

    async getServiceOffering(svcName) {
        return await $('//strong[text()="Design Center"]/../following-sibling::div//a[text()="' + svcName + '"]')
    }
}

export default new BuyersPage();