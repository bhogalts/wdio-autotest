import { selectByTxt, sendKeys, waitAndClick, isElmDisplayed, closeBrowser, markTestFailed, consoleError, consoleLog, urlContainStr } from "../../helpers/customCommands.js";
import BasePage from "../hdsAPP_pageObjects/base.page.js"
// "../ /pageObjects/base.page.js";

let CREDENTIALS_FILE_NAME = 'credentials';

class LoginPage extends BasePage {

    get hdsUserNametxt() { return $('//input[@id="txtLogin"]') }
    get hdsPasswordtxt() { return $('//input[@id="txtPassword"]') }
    get ssoBtnSubmit() { return $('#_ctl0_full__ctl0_cmdSignin') }
    get subsciberDD() { return $('#ddlSubscriber') }
    get signoutLink() { return $('//a[text()="Sign Out"]') }
    get LoadingGif() { return $("div[class='modal-header'] h3"); }
    get redUnsaveddv() { return $("//strong[normalize-space()='YOU HAVE UNSAVED CHANGES!']") }
    get homeLnk() { return $("//a[normalize-space()='Home']") }
    get loginFailedDiv() { return $("//span[@id='_ctl0_full__ctl0_Message']") }

    async loginHDS(userType) {

        if (await (await this.hdsUserNametxt).isDisplayed()) {
            const un = await this.getTestData()[userType]['username'];
            const pass = await this.getTestData()[userType]['password'];

            await this.hdsUserNametxt.clearValue()
            await sendKeys(await this.hdsUserNametxt, un, 'Username');
            await sendKeys(await this.hdsPasswordtxt, pass, 'Password');
            await waitAndClick(await this.ssoBtnSubmit, "Submit button");
        } else {
            await markTestFailed("-LoginPageNotOpened-")
        }


        if (await isElmDisplayed(await this.loginFailedDiv))
            await closeBrowser("loginFailed");
        else {
            const subscriber = await this.getTestData()[userType]['subscriber']
            await selectByTxt(await this.subsciberDD, subscriber, "Select a subscriber");
        }

    }

    async selectSubscriber() {
        await selectByTxt(await this.subsciberDD, await this.getTestData()["Admin"]['subscriber']);
    }

    async open() {
        return await super.open();
    }

    async isLoggedIn() {
        try {
            console.count('Scenario');
            consoleLog()

            if (!await urlContainStr("other_ErrorPage.aspx"))
                return await isElmDisplayed(await this.signoutLink, "User logged-in, Sign Out");
            else {
                await waitAndClick(await this.signoutLink, 'Sign Out link')
                return false;
            }

        } catch (error) {
            consoleError(error);
        }
    }
    getTestData() {
        return this.testDataJson(CREDENTIALS_FILE_NAME);
    }
}

export default new LoginPage();