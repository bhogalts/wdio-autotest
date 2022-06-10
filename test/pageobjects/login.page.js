import { waitUntilElementExist, pauseBrowser, selectByTxt, sendKeys, switchToNewWindow, switchWindowOnTitle, waitAndClick, waitForDisplay } from "../helpers/customcommands";
import BasePage from "./base.page";
let CREDENTIALS_FILE_NAME = 'credentials';

class LoginPage extends BasePage {

    get hdsUserNametxt() { return $('//input[@id="txtLogin"]') }
    get hdsPasswordtxt() { return $('//input[@id="txtPassword"]') }
    get ssoBtnSubmit() { return $('#_ctl0_full__ctl0_cmdSignin') }
    get subsciberDD() { return $('#ddlSubscriber') }
    get signoutLink() { return $('//a[text()="Sign Out"]') }

    async loginHDS(userType) {
        const elmExists = await waitUntilElementExist(await this.signoutLink);
        if (!(elmExists)) {
            const uname = await this.getTestData()[userType]['username'];
            const passwrd = await this.getTestData()[userType]['password'];
            const subscriber = await this.getTestData()[userType]['subscriber']

            await sendKeys(await this.hdsUserNametxt, uname, 'UserName txt');
            await sendKeys(await this.hdsPasswordtxt, passwrd, 'Password TXT');
            await waitAndClick(await this.ssoBtnSubmit, "submit button");
            await selectByTxt(await this.subsciberDD, subscriber, "subscriber Dropdown");
        }
    }

    async selectSubscriber() {
        selectByTxt(await this.subsciberDD, await this.getTestData()["Admin"]['subscriber']);
    }

    async open() {

        const signoutLink = await waitUntilElementExist(await this.signoutLink);
        console.log('signOutBtn -------------------' + signoutLink)
        if (!(signoutLink)) {
            return await super.open();
        }
    }

    getTestData() {
        return this.testDataJson(CREDENTIALS_FILE_NAME);
    }
}

export default new LoginPage();