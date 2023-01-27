import { selectByTxt, sendKeys, waitAndClick, waitForDisappear, isElmDisplayed, quitBrowser, pauseBrowser, markTestFailed } from "../helpers/customcommands";
import homeLocators from "../locators/home.locators";
import BasePage from "./base.page";
let CREDENTIALS_FILE_NAME = 'credentials';

class LoginPage extends BasePage {

    get hdsUserNametxt() { return $('//input[@id="txtLogin"]') }
    get hdsPasswordtxt() { return $('//input[@id="txtPassword"]') }
    get ssoBtnSubmit() { return $('#_ctl0_full__ctl0_cmdSignin') }
    get subsciberDD() { return $('#ddlSubscriber') }
    get signoutLink() { return $('//a[text()="Sign Out"]') }
    // get LoadingGif() { return $("//h3[contains(text(),'Loading')]") }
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
            markTestFailed("-LoginPageNotOpened-")
        }

        if (await isElmDisplayed(await this.loginFailedDiv))
            await quitBrowser("loginFailed");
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
            //console.time('Excution_time');
            console.count('Scenario');
            //await waitForDisappear(await homeLocators.LoadingGif)
            return await isElmDisplayed(await this.signoutLink, "User logged-in, signOutLink");
        } catch (error) {
            console.error(error);
        }
    }
    getTestData() {
        return this.testDataJson(CREDENTIALS_FILE_NAME);
    }
}

export default new LoginPage();