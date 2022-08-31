import { selectByTxt, sendKeys, waitAndClick, waitForDisappear, isElmDisplayed, quitBrowser } from "../helpers/customcommands";
import BasePage from "./base.page";
let CREDENTIALS_FILE_NAME = 'credentials';

class LoginPage extends BasePage {

    get hdsUserNametxt() { return $('//input[@id="txtLogin"]') }
    get hdsPasswordtxt() { return $('//input[@id="txtPassword"]') }
    get ssoBtnSubmit() { return $('#_ctl0_full__ctl0_cmdSignin') }
    get subsciberDD() { return $('#ddlSubscriber') }
    get signoutLink() { return $('//a[text()="Sign Out"]') }
    get LoadingGif() { return $("//h3[contains(text(),'Loading')]") }
    get redUnsaveddv() { return $("//strong[normalize-space()='YOU HAVE UNSAVED CHANGES!']") }
    get homeLnk() { return $("//a[normalize-space()='Home']") }
    get loginFailedDiv() { return $("//span[@id='_ctl0_full__ctl0_Message']") }



    async loginHDS(userType) {
        //const elmExists = await isElmDisplayed(await this.signoutLink, "signOutLink");
        //if (!(elmExists)) {
            const uname = await this.getTestData()[userType]['username'];
            const passwrd = await this.getTestData()[userType]['password'];
            const subscriber = await this.getTestData()[userType]['subscriber']

            await sendKeys(await this.hdsUserNametxt, uname, 'Username');
            await sendKeys(await this.hdsPasswordtxt, passwrd, 'Password');
            await waitAndClick(await this.ssoBtnSubmit, "Submit button");


            if (await isElmDisplayed(await this.loginFailedDiv))
                await quitBrowser("loginFailed");
            else {
                await selectByTxt(await this.subsciberDD, subscriber, "Select a subscriber");
            }
        //}
    }

    async selectSubscriber() {
        await selectByTxt(await this.subsciberDD, await this.getTestData()["Admin"]['subscriber']);
    }

    async open() {
        //console.count('Snr');
        await waitForDisappear(await this.LoadingGif)
       // if (!(signoutLink)) {
            return await super.open();
       // }
    }

    async isLoggedIn() {
        console.count('Snr');
        return await isElmDisplayed(await this.signoutLink, "User logged-in, signOutLink");
    }
    getTestData() {
        return this.testDataJson(CREDENTIALS_FILE_NAME);
    }
}

export default new LoginPage();