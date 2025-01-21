import ASSERT from 'assert';
import allureReporter from '@wdio/allure-reporter';
import moment from 'moment';
import fs from 'fs';
import { DateTime } from 'luxon';
// import { chai } from "chai";
// import chaiAsPromised from 'chai-as-promised';
// chai.use(chaiAsPromised);
// const chaiExpect = expect();


import * as chai from 'chai';
import chaiAsPromised from 'chai-as-promised';

chai.use(chaiAsPromised);
const chaiExpect = chai.expect;

const WAIT_FOR_TIMEOUT = 48000;  // 45000
const WAIT_UNTIL_TIMEOUT = 48000;
const WAIT_UNTIL_FILE_DOWNLOAD = 30000;
const WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE = 30000; // 45000

class ElementNotFoundError extends Error {
    constructor(message) {
        super(message);
        this.name = "ElementNotFoundError";
    }
}

class WDIOAssertionError extends ASSERT.AssertionError {
    constructor(message) {
        super(message);
        this.name = "ElementNotFoundError";
    }
}

async function getScreenshot() {
    await browser.saveScreenshot(`./Reports/screenshots/${moment().format('DD-MMM-YYYY-HH-mm-ss')}.png`);
}

export async function closePageWindow(title = "", isClose = true) {
    const handles = await browser.getWindowHandles();
    try {
        if (handles.length > 1) {
            await browser.switchWindow(handles[1]);

            chaiExpect(await browser.getTitle()).to.include(title);
            allureReporter.addStep(`Page title displayed: ${title}`, await getScreenshot(), 'passed');

            if (isClose) {
                await browser.closeWindow();
                await browser.switchWindow(handles[0]);
                allureReporter.addStep("switched to parent window", await getScreenshot(), 'passed');
            }

        } else {
            allureReporter.addStep("new window is closed", await getScreenshot(), 'passed');
            await browser.switchWindow(handles[0]);
        }
    } catch (error) {
        await browser.switchWindow(handles[0]);
        allureReporter.addStep(`switched window - error: ${error.message}`, "", 'failed');
    }
}

export async function closePageWindowUrl(title = "", isClose = true) {
    const handles = await browser.getWindowHandles();
    try {
        if (handles.length > 1) {
            await browser.switchWindow(handles[1]);

            const url = await browser.getUrl();
            chaiExpect(url).to.include(title);
            allureReporter.addStep(`Page url displayed: ${url}`, await getScreenshot(), 'passed');

            if (isClose) {
                await browser.closeWindow();
                await browser.switchWindow(handles[0]);
                allureReporter.addStep("switched to parent window", await getScreenshot(), 'passed');
            }
        } else {
            allureReporter.addStep("new window is closed", await getScreenshot(), 'passed');
        }
    } catch (error) {
        await browser.switchWindow(handles[0]);
        allureReporter.addStep(`switched window - error: ${error.message}`, "", 'failed');
    }
}

export async function getTheURL() {
    try {
        return await browser.getUrl();
    } catch (err) {
        console.error(err);
    }
}

export async function setSharedStore(key, val) {
    try {
        await browser.sharedStore.set(key, val)  // share-store service - added community name    
    } catch (error) {
        console.error(error);
    }
}

export async function getSharedStore(key) {
    try {
        return await browser.sharedStore.get(key)
    } catch (error) {
        console.error(error);
    }
}

export async function urlContainStr(str) {
    //console.log("url: " + await browser.getUrl(), "urlContainStr: " + str)
    return ((await browser.getUrl()).indexOf(str) != -1);
}

export async function isElmExisting(element) {
    try {
        if (await element.isExisting()) {
            return true;
        } else
            return false;
    } catch (err) {
        console.error(err);
    }
}

export async function waitAndClick(element, elementLabel = '') {

    try {
        await element.waitForClickable({ timeout: WAIT_FOR_TIMEOUT / 3 });
        await expect(element).toBeEnabled();
        await element.click();
        allureReporter.addStep(elementLabel + " webelement clicked | " + new Date().getTime(), "", 'passed');
    } catch (error) {
        try {
            console.log("click(): " + error);
            await browser.keys("Escape");
            await browser.refresh();
            // await browser.acceptAlert();
        } catch (err) {
            allureReporter.addStep("waitAndClick - error.mgs: " + err, "", 'failed');
        }

        allureReporter.addStep(elementLabel + ' webelement is not Clickable after ' + WAIT_FOR_TIMEOUT / 3000 + ' seconds, error: ' + error.message, await getScreenshot(), 'failed');
        throw new ElementNotFoundError(elementLabel + ' element not clicked - error: ' + error.message)
    }
}

export async function waitExtraAndClick(element, elementLabel = '', wait = (2 * WAIT_FOR_TIMEOUT)) {

    try {
        await element.waitForClickable({ timeout: wait });
        await expect(element).toBeEnabled();
        await element.click();
        allureReporter.addStep(elementLabel + " webelement clicked | " + new Date().getTime(), "", 'passed');
    } catch (error) {
        try {
            await browser.keys("Escape");
            await browser.refresh();
            await browser.acceptAlert();

        }
        catch (err) {
            allureReporter.addStep("waitAndClick Catch - error.message: " + err.message, "", 'failed');
        }
        allureReporter.addStep(elementLabel + ' webelement is not clickable after waiting for ' + wait / 1000 + ' seconds , waitMoreAndClick - error: ' + error.message, await getScreenshot(), 'failed');
        throw new ElementNotFoundError(elementLabel + ' element is not clicked - error: ' + error.message)
    }
}

export async function moveToElm(elm) {
    try {
        await elm.moveTo();
    }
    catch (error) {
        allureReporter.addStep("moveToElm - error.message: " + error.message, "", 'failed');
    }
}

export async function scrollIntoViewfn(elm) {
    try {
        await elm.scrollIntoView();
    }
    catch (error) {
        allureReporter.addStep("scrollIntoView() - error.message: " + error.message, "", 'failed');
        throw new ElementNotFoundError('error: ' + error.message)
    }
}

export async function doubleClickOnElement(element, elementLabel) {
    try {
        await element.waitForClickable({ timeout: WAIT_FOR_TIMEOUT / 4 });
        await expect(element).toBeClickable();
        await element.doubleClick();
        allureReporter.addStep(elementLabel + " webelement double-clicked", "", 'passed');
    } catch (Error) {
        allureReporter.addStep(elementLabel + ' Webelement is not Clickable after waiting for ' + WAIT_FOR_TIMEOUT / 1000 + ' seconds', await getScreenshot(), 'failed');
        throw new ElementNotFoundError(elementLabel + ' not clickable')
    }
}

export async function executeJS(elm) {
    const result = await browser.execute((elm) => {
        return elm.indexOf("NO PRODUCT")
    }, elm)
    // node.js context - client and console are available
    console.log(result) // outputs: 10
}
async function javaScriptClick(element, elementLabel) {
    let jscpt = "document.querySelector(" + element + ").click()";
    try {
        browser.executeScript(jscpt);
        allureReporter.addStep(elementLabel + " webelement clicked | " + new Date().getTime(), "", 'passed');
    } catch (Error) {
        allureReporter.addStep(elementLabel + ' Webelement is not Clickable after waiting for ' + WAIT_FOR_TIMEOUT / 1000 + ' seconds', await getScreenshot(), 'failed');
        throw new ElementNotFoundError(elementLabel + ' element is not clickable')
    }
}

export async function sendKeys(element, value, elementLabel = '') {
    // let eleStatus = false;
    try {
        await element.waitForClickable({ timeout: WAIT_FOR_TIMEOUT / 2 });
        await element.addValue(value); // setvalue clears the textbox
        await expect(element).toBeEnabled()
        allureReporter.addStep(value + " entered for " + elementLabel + " | " + new Date().getTime(), "", 'passed');
    } catch (error) {
        allureReporter.addStep('unable to set value to ' + elementLabel + " error.message: " + error.message, "", 'failed');
        throw new ElementNotFoundError(elementLabel + ' not found error-msg: ' + error.message)
    }
}

export async function sendKeysSetValue(element, value, elementLabel = '') {
    // let eleStatus = false;
    try {
        await element.waitForClickable({ timeout: WAIT_FOR_TIMEOUT / 2 });
        await element.setValue(value); // setvalue clears the textbox
        await expect(element).toBeEnabled()
        allureReporter.addStep(value + " entered for " + elementLabel + " | " + new Date().getTime(), "", 'passed');
    } catch (error) {
        allureReporter.addStep('unable to set value to ' + elementLabel + " error.message: " + error.message, "", 'failed');
        throw new ElementNotFoundError(elementLabel + ' not found error-msg: ' + error.message)
    }
}

export async function clearTextBox(element) {
    try {
        await element.waitForExist();
        await element.clearValue();
    } catch (error) {
        throw new ElementNotFoundError(element + ' not found error msg: ' + error)
    }
}

export async function sendTab(element) {

    try {
        await element.waitForExist()
        await browser.keys('Tab');
    } catch (error) {
        throw new ElementNotFoundError(element + ' not found error msg: ' + error.message)
    }
}

export async function sendKeyStroke(value, str = '') {
    //"Enter"
    try {
        await browser.keys(value);
    } catch (error) {
        throw new ElementNotFoundError(str + ' error msg: ' + error.message)
    }
}

export async function switchToNewWindow(windowName) {
    const windows = await browser.getWindowHandles().length;
    try {
        if (windows > 1) {
            await browser.switchWindow(windowName);
            allureReporter.addStep("switched to window" + windowName, await getScreenshot(), 'passed')
        } else {
            if (await (await $("//h1[normalize-space()='504 Gateway Time-out']")).isDisplayed()) {
                allureReporter.addStep("windows_count" + windows + " || 504 Gateway Time-out", await getScreenshot(), 'failed');
                await browser.back(); /// navigated to previous window
            } else {
                throw new ElementNotFoundError(windowName + ' not found')
            }
        }
    } catch (error) {
        throw new ElementNotFoundError(windowName + ' not found error msg: ' + error.message)
    }
}

export async function acceptTheAlert(str = '') {
    try {
        await browser.acceptAlert()
        // allureReporter.addStep("Alert accepted " + str, await getScreenshot(), 'passed');
    } catch (err) {
        allureReporter.addStep(str + ' Alert not accepted - ' + err.message, await getScreenshot(), 'failed');
        console.error(err.message)
    }
}

export async function dismissTheAlert(str = '') {
    try {
        await browser.dismissAlert()
    } catch (err) {
        allureReporter.addStep(str + ' Alert not dismissed - ' + err.message, await getScreenshot(), 'failed');
        // throw new ElementNotFoundError('error: ' + err.message)
    }
}

export async function isAlertPresent() {
    try {
        return (await browser.getAlertText() ? true : false);
    } catch (error) {
        if (error.name === 'no such alert') {
            return false;
        } else {
            allureReporter.addStep('Alert - error: ' + err.message);
        }
    }
}

export async function assertTextPresentOnElement(element, expectedText) {
    try {
        await element.waitForDisplayed({ timeout: WAIT_FOR_TIMEOUT / 3 })

        await chaiExpect(element).contains(expectedText)

        allureReporter.addStep('Verified that ' + expectedText + ' successfully ', await getScreenshot(), 'passed');
    } catch (error) {
        allureReporter.addStep(expectedText + ' not present ', await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)
    }
}

export async function selectByTxt(element, visibleTxt, elementLabel = "") {
    try {
        // await element.waitForEnabled({ timeout: WAIT_FOR_TIMEOUT });
        // await expect(element).toBeEnabled();
        await element.waitForDisplayed({ timeout: 5000 })
        await element.selectByVisibleText(visibleTxt);
        allureReporter.addStep('Selected the option: ' + visibleTxt + ' from dropdown ' + elementLabel, "", 'passed');

    } catch (error) {
        allureReporter.addStep('selectByTxt dropdown - error.message ' + elementLabel + "-" + error.message, await getScreenshot(), 'failed');
        ASSERT(element, 'Unable to set option to element ' + elementLabel);
    }
}

export async function selectBytheIndex(element, index = 1, elementLabel = "") {
    try {
        //await element.waitForEnabled({ timeout: WAIT_FOR_TIMEOUT });
        //await expect(element).toBeEnabled();
        await element.waitForDisplayed({ timeout: 3000 })
        await element.selectByIndex(index);
        //chaiExpect(element).to.exist;
        allureReporter.addStep('Selected the option at ' + index + ' INDEX from dropdown' + elementLabel, "", 'passed');

    } catch (error) {
        allureReporter.addStep('selectByIndex dropdown - error.message -' + error.message, await getScreenshot(), 'failed');
        ASSERT(element, 'Unable to set value to webelement ' + elementLabel + ' as the element is not enabled');
    }
}

export async function selectOptionDD(ddElement, index = null, attribute = null, value = null) {
    try {
        await ddElement.waitForEnabled({ timeout: WAIT_FOR_TIMEOUT });

        if (index)
            await ddElement.selectByIndex(index);
        else
            ddElement.selectByAttribute(attribute, value)

    } catch (error) {
        allureReporter.addStep("selectOptionDD -- error.message: " + error.message, await getScreenshot(), 'failed');
    }

}

export async function elmIsChecked(element, elementLabel) {
    try {
        if (await element.isSelected()) {
            expect(element).toBeChecked();
            allureReporter.addStep(elementLabel + " -- is checked", "", 'passed');
            return true
        } else {
            return false
        }
    } catch (error) {
        allureReporter.addStep("elmIsChecked() -- error.message: " + error.message, "", 'failed');
    }
}


export async function isElmSelected(element) {
    try {
        if (await element.isSelected())
            return true
        else {
            return false
        }

    } catch (error) {
        console.error(error);
        return false
    }
}

export async function isElementClickable(element) {
    try {
        if (await element.isClickable())
            return true
        else
            return false
    } catch (error) {
        console.error(error);
        return false
    }
}

export async function expectToBeEnabledByTime(element, elementLabel) {
    try {
        await element.waitForEnabled({ timeout: WAIT_FOR_TIMEOUT });
        if (await element.isSelected())
            allureReporter.addStep(elementLabel + "-- is checked | " + new Date().getTime(), "", 'passed');
        else {
            allureReporter.addStep(elementLabel + "-- is not checked | " + new Date().getTime(), "", 'failed');
        }
    } catch (error) {
        allureReporter.addStep("expectToBeEnabledByTime() -- error.message: " + error.message, await getScreenshot(), 'failed');

    }
}

export async function expectToBeEnabled(element, elementLabel) {
    //// Will return true or false whether or not an <option> or <input> element of type checkbox or radio is currently selected.

    let status = false;
    try {
        status = await expect(element).toBeEnabled();
        allureReporter.addStep(elementLabel + ' is enabled', "", 'passed');
    } catch (Error) {
        allureReporter.addStep(elementLabel + ' is not enabled', await getScreenshot(), 'failed');
        throw new ElementNotFoundError(elementLabel + ' element is not enabled');
    }
    return status;
}

export async function expectToBeClickable(element, elementLabel) {
    let status = false;
    try {
        status = await expect(element).toBeClickable();
        allureReporter.addStep(elementLabel + ' is clickable', "", 'passed');
    } catch (Error) {
        allureReporter.addStep(elementLabel + ' is not clickable', await getScreenshot(), 'failed');
        throw new ElementNotFoundError(elementLabel + ' element is not clickable');
    }
    return status;
}

export async function expectToBePresent(element, elementLabel) {
    try {
        await expect(element).toBePresent();
        allureReporter.addStep(elementLabel + ' is displayed ' + new Date().getTime(), "", 'passed');
    } catch (Error) {
        allureReporter.addStep(elementLabel + ' is not Present', await getScreenshot(), 'failed');
        throw new ElementNotFoundError(elementLabel + ' Element Is Not Present ');
    }
}

export async function expectToBeDisabled(element, elementLabel) {
    try {
        await expect(element).toBeDisabled();
        allureReporter.addStep(elementLabel + ' is disabled', "", 'passed');
    } catch (error) {
        allureReporter.addStep(elementLabel + ' is not disabled', await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)
    }
}

export async function expectToBeDisplayed(element, elementLabel = '') {
    try {
        await element.waitForDisplayed({ timeout: WAIT_FOR_TIMEOUT / 2 })
        await expect(element).toBeDisplayed();
        allureReporter.addStep(elementLabel + ' is displayed ' + new Date().getTime(), await getScreenshot(), 'passed');
    } catch (error) {
        allureReporter.addStep(elementLabel + ' is not displayed', await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectToBeGreaterThanZero(val, str) {
    try {
        chaiExpect(val).to.be.greaterThan(0)
        allureReporter.addStep(val + " displayed for " + str, await getScreenshot(), 'passed');
    } catch (error) {
        allureReporter.addStep('value not greater than zero' + error, "", 'failed');
        throw new ElementNotFoundError('error: ' + error.message)
    }
}

export async function expectToBeEmpty(element, elementLabel) {
    try {
        chaiExpect(element).to.be.empty
        allureReporter.addStep(elementLabel + ' is empty', await getScreenshot(), 'passed');
    } catch (error) {
        allureReporter.addStep(elementLabel + ' is not empty - error: ' + error, "", 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectToBeNotEmpty(element, elementLabel) {
    try {

        chaiExpect(element).to.not.empty

        allureReporter.addStep(elementLabel + ' is not empty', await getScreenshot(), 'passed');
    } catch (error) {
        allureReporter.addStep(elementLabel + ' is empty - error: ' + error, await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectToHaveNonZero(val) {

    try {
        chaiExpect(val).to.be.above(0)
        allureReporter.addStep(val + ' displayed', await getScreenshot(), 'passed');
    } catch (error) {
        allureReporter.addStep(+ error, "", 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectResponseTimeToBeLessThanX(responseTime, allowedTime = 7000) {
    try {
        await chaiExpect(responseTime).to.be.lessThan(allowedTime);
        await allureReporter.addStep("responseTime: " + responseTime + "ms", "", 'passed');

    } catch (error) {
        // console.error(error + " | responseTime: " + responseTime + "ms")
        allureReporter.addStep("responseTime " + error, "", 'failed');
        throw ("responseTime " + error)
    }
}

export async function skiptheStep(elementLabel) {
    try {
        allureReporter.addStep(elementLabel, '', 'skipped');

    } catch (error) {
        allureReporter.addStep(elementLabel, "", 'failed');
    }
}

export async function markTestPassed(elementLabel = '', isScreenshot = true) {
    try {
        chaiExpect(true).to.be.true;
        // if (isScreenshot)
        //     allureReporter.addStep(elementLabel + ' displayed | ' + new Date().getTime(), await getScreenshot(), 'passed');
        // else
        allureReporter.addStep(elementLabel + ' displayed | ' + new Date().getTime(), '', 'passed');

    } catch (error) {
        allureReporter.addStep(elementLabel + ' not displayed', await getScreenshot(), 'failed');

    }
}

export async function markTestPassed_NoSS(elementLabel = '') {
    try {
        chaiExpect(true).to.be.true;
        allureReporter.addStep(elementLabel + ' displayed | ' + new Date().getTime(), '', 'passed');

    } catch (error) {
        allureReporter.addStep(elementLabel + ' not displayed', await getScreenshot(), 'failed');

    }
}

export async function markTestFailed(elementLabel, isScreenshot = true) {
    try {
        chaiExpect(false).to.be.true;
        
        // if (isScreenshot)
        //     allureReporter.addStep(elementLabel, await getScreenshot(), 'failed');

        allureReporter.addStep(elementLabel + ' | ' + new Date().getTime(), '', 'failed');

    } catch (error) {
        allureReporter.addStep(elementLabel + " | error: " + error.message, await getScreenshot(), 'failed');
        // throw new ElementNotFoundError('error: ' + error.message)
    }
}

export async function markAPITestPassed(elementLabel = '') {
    try {
        chaiExpect(true).to.be.true;
        allureReporter.addStep(elementLabel, '', 'passed');

    } catch (error) {
        allureReporter.addStep(elementLabel, "", 'failed');
    }
}

export async function markAPITestFailed(elementLabel = '') {
    try {
        chaiExpect(true).to.be.true;
        allureReporter.addStep(elementLabel, '', 'failed');

    } catch (error) {
        allureReporter.addStep(elementLabel + " error: " + Error, "", 'failed');

    }
}

export async function expectNotToBeDisplayed(element, elementLabel) {
    try {
        await expect(element).not.toBeDisplayed();
        allureReporter.addStep(elementLabel + ' - not displayed as expected', await getScreenshot(), 'passed');
    } catch (error) {
        allureReporter.addStep(elementLabel + ' is present', await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectToNotToHaveText(title) {
    console.log("expectToNotToHaveText ---------- title: " + title);
    try {
        if (title == undefined) {
            chaiExpect(title).to.be.undefined;
            allureReporter.addStep('Validated successfully', await getScreenshot(), 'passed');
        }
        else if ((title.indexOf('504') == -1)) {
            chaiExpect(title).to.not.contains('504');
            allureReporter.addStep('Validated that ' + title + ' is successfully displayed', await getScreenshot(), 'passed');
        }

    } catch (error) {
        allureReporter.addStep('Expected page ' + title + ' is not displayed error: ' + error.message, await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectToContainText(text, textPart) {
    try {
        chaiExpect(text).to.include(textPart);
        allureReporter.addStep(text + " displayed | " + new Date().getTime(), await getScreenshot(), 'passed');

    } catch (error) {
        allureReporter.addStep('expectToContainText, error.message: ' + error.message, await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectToNotToContainText(text, strPart) {
    try {
        chaiExpect(text).to.not.include(strPart);
        allureReporter.addStep(strPart + " is not displayed as expected", await getScreenshot(), 'passed');
    } catch (error) {
        allureReporter.addStep('expectToNotToContainText, error.message: ' + error, "", 'failed');
        throw (error.message)

    }
}

export async function expectToNotToContainTextF(text, strPart) {
    try {
        chaiExpect(text).to.not.include(strPart);
        allureReporter.addStep(strPart + " is not displayed as expected", "", 'passed');
    } catch (error) {
        allureReporter.addStep('error.message: ' + error, "", 'failed');
        throw (error)

    }
}

export async function expectStatusToBeOK(status, str) {
    try {
        chaiExpect(status).to.be.equal(str);
        allureReporter.addStep('Response Status: ' + status, "", 'passed');
    } catch (error) {
        allureReporter.addStep('expectStatusToBeOK, error.message: ' + error.message, "", 'failed');
        throw ('error: ' + error)
    }
}

export async function expectStatusContains(status, str) {
    try {
        chaiExpect(status).contains(str);
        allureReporter.addStep(str + ' validated', "", 'passed');
    } catch (error) {
        allureReporter.addStep('expectStatusToContain, error.message: ' + error.message, await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectToBeEqual(title, str) {
    try {
        chaiExpect(title).to.be.equal(str);
        allureReporter.addStep(title + '=' + str + ' validated', "", 'passed');
    } catch (error) {
        allureReporter.addStep('expectToContainText, error.message: ' + error.message, await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectToNotBeEqual(val1, val2) {
    try {
        chaiExpect(val1).to.not.equal(val2);
        allureReporter.addStep(val1 + ',  ' + val2 + ' not equal, as expected', "", 'passed');
    } catch (error) {
        allureReporter.addStep(' error.message: ' + error.message, await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)
    }
}

export async function expectToBeTrue(boolVal, elmLabel = '') {
    try {
        chaiExpect(boolVal).to.true;
        allureReporter.addStep(boolVal + ' ' + elmLabel + ' validated to \'true\'', await getScreenshot(), 'passed');
    } catch (error) {
        allureReporter.addStep(boolVal + ' | error.message: ' + error.message, await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectToBeFalse(boolVal) {
    try {
        chaiExpect(boolVal).to.false;
        allureReporter.addStep(boolVal + ' validated \'false\'', await getScreenshot(), 'passed');
    } catch (error) {
        allureReporter.addStep(boolVal + ' | error.message: ' + error.message, await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectToContainTextFF(title, text) {
    /// expectToContainText with no screenshot or text
    try {
        chaiExpect(title).to.include(text);
        allureReporter.addStep(text + " is dispalyed", "", 'passed');
    } catch (error) {
        allureReporter.addStep('error: ' + error.message, '', 'failed');
        throw (error.message)
    }
}

export async function expectPromiseToContainText(title, text) {
    try {
        chaiExpect(title).to.eventually.contain(text);
        allureReporter.addStep('Text displayed: ' + text, 'passed');
    } catch (error) {
        allureReporter.addStep('text not faund, error.message: ' + error.message, 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function expectPromiseToHaveStatus(res, status) {
    try {
        chaiExpect(res).to.eventually.contain(status);
        allureReporter.addStep('displayed: ' + status, 'passed');
    } catch (error) {
        allureReporter.addStep('text not faund, error.message: ' + error.message, 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function getTheTitle() {
    try {
        await browser.getTitle()

    } catch (err) {
        console.error(err)
    }
}

export async function expectToHaveTitle(title) {
    try {
        chaiExpect(await browser.getTitle()).to.include(title)

        allureReporter.addStep('Page title displayed: ' + title, await getScreenshot(), 'passed');

    } catch (error) {
        allureReporter.addStep('Expected text: ' + title + ' | Displayed text: ' + await browser.getTitle() + " | error: " + error.message, await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)
    }
}

export async function expectToHaveUrlContaining(str) {
    try {
        // await expect(browser).toHaveUrlContaining(str);
        chaiExpect(await browser.getUrl()).to.include(str)
        allureReporter.addStep('URL contains: ' + str, "", 'passed');
    } catch (error) {
        allureReporter.addStep('error.message ' + error.message, "", 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function getAttributeValue(element, attribute) {
    try {
        await element.waitForExist();
        const value = element.getAttribute(attribute);
        return value;
    } catch (error) {
        allureReporter.addStep('getAttributeValue error.message: ' + error.message, "", 'failed');
    }
}

export async function getValueOfElement(element) {
    ///Get the value of a <textarea>, <select> or text <input> 
    try {
        if (await element.isExisting())
            return await element.getValue();
        else
            return "-elementNotExisting-";
    } catch (error) {
        console.error(error)
        //allureReporter.addStep('getTextOfElement () - error: ' + error.message,"", 'failed');        
    }
}

export async function getTextOfElement(element) {
    ///Get the text content from a DOM-element
    try {
        if (await element.isExisting())
            return await element.getText();
        else
            return "element_not_existing";
    } catch (error) {
        console.error(error)
        //allureReporter.addStep('getTextOfElement () - error: ' + error.message,"", 'failed');
    }
}

export async function getTextSeletectedOption(element, opt = 'checked') {
    try {

        console.log(`'option:${opt}'`)

        return await element.getText(`'option:${opt}'`);
    } catch (error) {
        allureReporter.addStep('getTextOfElement () - error: ' + error.message, "", 'failed');
    }
}

// await $(`${loc}`)
export async function getWebElement(loc, replaceStr) {
    try {
        //loc = loc.replace('xx', replaceStr);
        // console.log("L838CC " + loc, replaceStr)
        if (replaceStr)
            return await $(`${loc.replace('xx', replaceStr)}`);
        else
            return await $(`${loc}`);
    } catch (error) {
        console.error('getWebElement error: ' + error);

    }
}

export function randomIntFromInterval(min, max) { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min)
}

export function randomNum(max = 1000, min = 0) {
    return Math.floor(Math.random() * (max - min + 1) + min)
}

export function randomText(chars = 4) {
    return Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, chars);   // abja
}

export async function pauseBrowser(time = 4000) {
    await browser.pause(time)
}

export async function reloadPage() {
    await browser.refresh();
}

export async function waitForDisplay(element, elementLabel = "webelement") {
    try {
        await element.waitForDisplayed({ timeout: WAIT_FOR_TIMEOUT / 2 })
        allureReporter.addStep(elementLabel + ' displayed ' + new Date().getTime(), "", 'passed');
        return true
    } catch (error) {
        allureReporter.addStep(elementLabel + ' element NOT displayed', await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }

}

export async function waitExtraForDisplay(element, elementLabel = "webelement", WAIT_TIME = WAIT_FOR_TIMEOUT) {
    try {
        await element.waitForDisplayed({ timeout: WAIT_FOR_TIMEOUT })
        allureReporter.addStep(elementLabel + '  displayed', "", 'passed');
        return true
    } catch (error) {
        allureReporter.addStep(elementLabel + ' is NOT displayed', await getScreenshot(), 'failed');
        throw new ElementNotFoundError('error: ' + error.message)

    }

}

export async function waitForDisappear(element, elementLabel = 'Loading') {
    try {
        await (element).waitForExist({ timeout: 1500 }) // required
        await element.waitForDisplayed({ timeout: WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE, reverse: true })
        //allureReporter.addStep(elementLabel +' is Displayed',"", 'passed');
    } catch (error) {
        allureReporter.addStep(elementLabel + " waitForDisappear error: " + error, "", 'failed');
        //  throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function waitUntilElementExist(element, elementLabel) {
    try {
        if (await element.waitForExist()) {
            allureReporter.addStep(elementLabel + 'element exists' + new Date().getTime(), "", 'passed');
            return true;
        } else {
            allureReporter.addStep(elementLabel + 'element not existing' + new Date().getTime(), 'failed');
            return false;
        }

    } catch (error) {
        allureReporter.addStep('Element does not exist - error: ' + error.message, await getScreenshot(), 'failed');

    }
}

export async function waitUntilElementIsClickable(element, elementLabel) {
    try {
        await browser.waitUntil(async () => await element.waitForClickable(), WAIT_UNTIL_TIMEOUT,
            '**=ELEMENT IS NOT CLICKABLE AFTER WAITING FOR=** ' + WAIT_UNTIL_TIMEOUT);
        allureReporter.addStep('clicked on element ' + elementLabel + " | " + new Date().getTime(), "", 'passed');
    } catch (error) {
        allureReporter.addStep('Element is not clickable - error: ' + error.name, await getScreenshot(), 'failed');

    }
}

export function getDateCurrent() {
    const today = new Date();
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1; // Months start at 0!
    let dd = today.getDate();

    if (dd < 10) dd = '0' + dd;
    if (mm < 10) mm = '0' + mm;
    return (yyyy % 2000) + "" + mm + "" + dd;  //230328
}

export function getDateTimeTZ() {
    ///2025-11-13T18:52:21.649Z
    return DateTime.utc().toISO()
}

export function getlastDateOfYearTZ() {
    return DateTime.utc().endOf('year').toISO();
}

export function getDateMonth() {
    const date = new Date(Date.now());
    return date.getDate() + date.toLocaleString('en-US', { month: 'short' }); ///24mar
}
//// console.log('\x1b[33m%s\x1b[0m', stringToMakeYellow);  //yellow
export function consoleLog(text = "") {
    console.log(new Date().getTime() + ' - ' + '\x1b[36m%s\x1b[0m', text)  /// in cyan collor
}

export function consoleError(text = "") {
    console.error(new Date().getTime() + ' - ' + '\x1b[33m%s\x1b[0m', text) // yellow color
}

export function getTimeStamp() {
    return new Date().getTime();
}

export function getReqdMonthShort() {
    let date = new Date(Date.now());
    // date.getMonth()
    date.setMonth(date.getMonth() - 1)  //current month for production - devops
    // date.setMonth(date.getMonth() - 2) // for dev-local
    return date.toLocaleString('en-US', { month: 'short' }); // {month:'long'}  // Feb
}

export async function waitUntilElementIsEnabled(element, elementLabel, wait = (2 * WAIT_UNTIL_TIMEOUT)) {
    try {
        await browser.waitUntil(async () => {
            (await element.isEnabled())
        },
            {
                timeout: wait,
                timeoutMsg: "Element" + elementLabel + " is not enabled even after " + wait
            })
    } catch (error) {
        allureReporter.addStep('waitUntilElementIsEnabled - error: ' + error.message, await getScreenshot());
    }
    return element;
}

export async function isElmDisplayed(elm, elementLabel = '') {
    try {
        if (await elm.isDisplayed()) {
            allureReporter.addStep(elementLabel + ' - element displayed | ' + new Date().getTime(), "", 'passed');
            return true;
        }
        else
            return false
    }
    catch (error) {
        allureReporter.addStep('isElmDisplayed - error: ' + error.message, await getScreenshot(), 'failed');
    }

}

export async function waitUntilElementIsDisplayedTime(element, elementLabel = '', WAIT_TIMEOUT = WAIT_UNTIL_TIMEOUT, takeScreenshot = true) {
    try {
        await browser.waitUntil(async () => await element.isDisplayed(), {
            timeout: WAIT_TIMEOUT,
            timeoutMsg: "Element: " + elementLabel + " is not enabled even after " + WAIT_TIMEOUT
        })
        if (takeScreenshot)
            allureReporter.addStep(elementLabel + ' element is displayed', await getScreenshot(), 'passed');
        else
            allureReporter.addStep(elementLabel + ' element is displayed', "", 'passed');

        return true

    } catch (error) {
        allureReporter.addStep("waitUntilElementIsDisplayedTime - Error.message: " + error.message + '| elm not enabled after ' + WAIT_TIMEOUT, await getScreenshot(), 'failed');
        ASSERT(elementLabel, 'the element is not enabled');
        throw new ElementNotFoundError('error: ' + error.message)
    }

}

export async function waitUntilElementIsDisplayed(element, elementLabel = '', takeScreenshot = true) {
    try {
        await browser.waitUntil(async () => await element.isDisplayed(), {
            timeout: WAIT_UNTIL_TIMEOUT / 2,
            timeoutMsg: "Element " + elementLabel + " is not enabled in " + WAIT_UNTIL_TIMEOUT / 2
        })

        if (takeScreenshot)
            allureReporter.addStep(elementLabel + ' element is displayed', await getScreenshot(), 'passed');
        else
            allureReporter.addStep(elementLabel + ' element is displayed', "", 'passed');
    } catch (error) {
        allureReporter.addStep("waitUntilElementIsDisplayed - Error.message: " + error + ' | elm not displayed in ' + WAIT_UNTIL_TIMEOUT / 2, await getScreenshot(), 'failed');
        ASSERT(elementLabel, 'the element is not enabled');

        throw new ElementNotFoundError('error: ' + error.message)
    }
    // return element;
}

export async function waitUntilElementIsDisabled(element) {
    try {
        await browser.waitUntil(async () => await element.isDisplayed() === false, {
            timeout: WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE,
            timeoutMsg: 'ELEMENT NOT DISAPPEARED AFTER ' + WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE
        });

    } catch (err) {
        allureReporter.addStep('Element is still displayed after ' + WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE / 1000 + "s error.message: " + err.message, await getScreenshot(), 'failed');
    }
}

export async function waitForFileToDownload(fileName) {
    try {
        await browser.waitUntil(
            async () => fs.existsSync('./Reports/downloads/' + fileName) === true, {
            timeout: WAIT_UNTIL_FILE_DOWNLOAD,
            timeoutMsg: "FIle " + fileName + " not downloaded within " + WAIT_UNTIL_FILE_DOWNLOAD / 1000 + " seconds"
        }
        )
        allureReporter.addStep("successfully downloaded the fileName " + fileName, await getScreenshot(), 'passed')
    } catch (error) {
        allureReporter.addStep(fileName + " not downloaded within " + WAIT_UNTIL_FILE_DOWNLOAD / 1000 + " seconds", await getScreenshot(), 'failed')
    }
}

export async function assertEquals(actual, expected) {
    try {
        ASSERT.equal(actual, expected);
        allureReporter.addStep(actual + ' and ' + expected + ' are equal', await getScreenshot(), 'passed');
    } catch (error) {
        allureReporter.addStep(actual + ' and ' + expected + ' are Not equal - error: ' + error.message, "failed");
        throw new ElementNotFoundError('error: ' + error.message)

    }
}

export async function validateDownloadedFilesFor(expectedFileName) {
    await pauseBrowser(1000)
    fs.readdirSync('./Reports/downloads/').forEach(file => {
        if (file.includes(expectedFileName)) {
            allureReporter.addStep('Validated that the Quote Reports ' + file + ' is downloaded succesfully', "", 'passed')
        } else {
            pauseBrowser(10000)
        }
    })
}

export async function getTheWindowHandles() {
    try {
        //await browser.pause(2000)
        const handles = await browser.getWindowHandles();
        return handles.length;

    } catch (err) {
        console.error(err);
        // return await browser.getWindowHandle();
    }
}

export async function switchToNextWindowArray() {
    try {
        await browser.pause(500)
        const handles = await browser.getWindowHandles();
        console.log("handles: " + handles.length + " handles[1]: " + handles[1])

        if (handles.length > 1) {
            await browser.switchWindow(handles[1])

            allureReporter.addStep("switched to next window", await getScreenshot(), 'passed')
        } else {
            console.log("windows handles length 0")
        }

    } catch (error) {
        console.log("switchToNextWindowArray:: " + error.message)
        allureReporter.addStep("switchToNextWindowArray - error: ", "", 'failed')
        //await browser.switchWindow(handles[0])
    }
}

export async function switchToParentWindow() {
    let handles = await browser.getWindowHandles();
    try {
        await browser.pause(500)
        if (handles.length > 1)
            await browser.closeWindow();

        await browser.switchWindow(handles[0])
        allureReporter.addStep("switched to previous window", await getScreenshot(), 'passed')

    } catch (error) {
        console.log("switchToParentWindow:: " + error.message)
        allureReporter.addStep("switchToParentWindow - error: " + error.message, "", 'failed')
    }

}

export async function switchToParentNoClosing() {
    try {
        await browser.switchWindow((await browser.getWindowHandles())[0])

    } catch (error) {
        await browser.switchWindow((await browser.getWindowHandles())[0])
        console.error(error)
    }
}

export async function switchToIframe(id) {
    try {
        await browser.switchFrame(id)
    } catch (err) {
        console.error(err)
    }
}

export async function switchCloseWindow(urlText) {
    const handles = await browser.getWindowHandles();
    try {
        await browser.switchWindow(handles[1]); // switch to new tab
        chaiExpect(await browser.getUrl()).to.include(urlText)
        allureReporter.addStep('URL contains: ' + urlText, await getScreenshot(), 'passed');
        await browser.closeWindow();
        await browser.switchWindow(handles[0]);

    } catch (error) {
        console.error("switchCloseWindow:: " + error)
        await browser.switchWindow(handles[0]);
    }
}

export async function switchBackParentWindow(urlText) {
    const handles = await browser.getWindowHandles();
    try {
        await browser.closeWindow();
        await browser.switchWindow(handles[0]);

    } catch (error) {
        console.error("switchBackParentWindow:: " + error)
        await browser.switchWindow(handles[0]);
    }
}

export async function switchToNewWindowURL(urlText) {
    const handles = await browser.getWindowHandles();
    try {
        await browser.switchWindow(handles[1]); // switch to new tab
        allureReporter.addStep('URL contains: ' + urlText, await getScreenshot(), 'passed');
        chaiExpect(await browser.getUrl()).to.include(urlText)
    } catch (error) {
        console.error("switchCloseWindow:: " + error)
        await browser.switchWindow(handles[0]);
    }
}

////The Close Window command closes the current top-level browsing context
export async function closeBrowser(label = "") {
    // try {
    //console.log("winHandles: " + (await browser.getWindowHandles()).length)
    // if ((await browser.getWindowHandles()).length > 0)
    await browser.closeWindow();

    // } catch (error) {
    //     console.log("error--browserclosed--: " + error)
    // }

}

export function getDummyName() {
    const myArray = ['apple', 'banana', 'cherry', 'date', 'elderberry', 'fig', 'grape', 'Plums', 'Sloes', 'Pomegranates', 'Tamarind', 'Sapota', 'Sitafal', 'Custard ', 'Apple', 'Figs', 'Avocados', 'Mango', 'Strawberry', 'Raspberry, ', 'Blackberry, ', 'Mulberry', 'Gooseberry', 'Lichi', 'Melons', 'Peaches', 'Sheesham', 'Mahogini'];
    return myArray[Math.floor(Math.random() * myArray.length)]
}

export async function getIdsfromQueryParams(str) {

    const params = str.split('=');
    // '420663&bResexxx'
    const param = params[1] // str.substring(0,str.indexOf('&')) 

    if (param.indexOf('&') > 0)
        return param.substring(0, param.indexOf('&'))
    else
        return param;
}
async function waituntillPageLoadCompletes() {
    await browser.setTimeout({ script: 30000 })
    await browser.waitUntil(
        async () => browser.executeAsync(

            async () => document.readyState === 'complete'),
        {
            timeout: 1000, // 30 seconds
            timeoutMsg: "page did not load in " + WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE / 1000 + "seconds"
        }
    );
}

// export async function handleAlert() {
//     consoleLog("1182L: " + await browser.getWindowHandles())

//     //await browser.url('https://webdriver.io')
//     await browser.on('dialog', async (dialog) => {
//         console.log(dialog.message()) // outputs: "Hello Dialog"

//         consoleLog(await browser.getWindowHandles())
//         // await getTheWindowHandles()
//         // await dialog.accept()
//     })
//     await browser.switchWindow((await browser.getWindowHandles())[0])
//     // consoleLog("1205L: " + await browser.getWindowHandles())
//     await acceptTheAlert('1193')
//     // consoleLog("1207L: " + await browser.getWindowHandles())
// }

export async function handleAlert(str = '') {
    const winHandle = await browser.getWindowHandles();
    consoleLog(str + " handleAlert: " + winHandle[0])

    await browser.on('dialog', async (dialog) => {
        console.log(dialog.message()) // outputs: "Hello Dialog"
        //consoleLog("str: " + str + " | " + winHandle[0])

        await browser.switchWindow(winHandle[0]);
        //await dialog.accept()
        //await acceptTheAlert("1195L handleAlert");
    })
}
