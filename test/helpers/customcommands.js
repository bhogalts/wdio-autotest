const ASSERT = require('assert')
const allureReporter = require('@wdio/allure-reporter').default
const WAIT_FOR_TIMEOUT = 48000;  // 45000
const WAIT_UNTIL_TIMEOUT = 48000;
const WAIT_UNTIL_FILE_DOWNLOAD = 30000;
const WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE = 30000; // 45000
const moment = require('moment');
const fs = require('fs');
const chaiExpect = require('chai').use(require('chai-as-promised')).expect;
const { DateTime } = require("luxon");

class ElementNotFoundError extends Error {
    constructor(message) {
        super(message);
        this.name = "ElementNotFoundError";
    }
}

// class ResponseTimeAssertionError extends Error {
//     constructor(message) {
//         super(message);
//         this.name = "ResponseTimeAssertionError";
//     }
// }

class WDIOAssertionError extends ASSERT.AssertionError {
    constructor(message) {
        super(message);
        this.name = "ElementNotFoundError";
    }
}

async function getScreenshot() {
    await browser.saveScreenshot('./Reports/screenshots/' + moment().format('DD-MMM-YYYY-HH-mm-ss') + '.png');
}

module.exports = {

    closePageWindow: async function (title = "", isClose = true) {
        const handles = await browser.getWindowHandles();
        try {
            // console.log('winhandles-------------' + handles.length)
            if (handles.length > 1) {
                await browser.switchToWindow(handles[1]);

                chaiExpect(await browser.getTitle()).to.include(title);
                allureReporter.addStep('Page title displayed: ' + title, await getScreenshot(), 'passed');

                if (isClose) {
                    await browser.closeWindow();
                    // console.log('closePageWindow ------------- ' + isClose)
                    await browser.switchToWindow(handles[0]);
                    allureReporter.addStep("switched to parent window", await getScreenshot(), 'passed')
                }

            } else {
                allureReporter.addStep("new window is closed", await getScreenshot(), 'passed')
                await browser.switchToWindow(handles[0]);
            }
        } catch (error) {
            await browser.switchToWindow(handles[0]);
            allureReporter.addStep("switched window - error: " + error.message, "", 'failed')
        }
    },


    closePageWindowUrl: async function (title = "", isClose = true) {
        const handles = await browser.getWindowHandles();
        try {
            // console.log('handles-------------' + handles.length)
            if (handles.length > 1) {
                await browser.switchToWindow(handles[1]);

                const url = await browser.getUrl()
                chaiExpect(url).to.include(title);
                allureReporter.addStep('Page url displayed: ' + url, await getScreenshot(), 'passed');

                if (isClose) {
                    await browser.closeWindow();
                    //console.log('closePageWindowUrl ------------- ' + isClose)
                    await browser.switchToWindow(handles[0]);
                    allureReporter.addStep("switched to parent window", await getScreenshot(), 'passed')
                }
            } else
                allureReporter.addStep("new window is closed", await getScreenshot(), 'passed')

        } catch (error) {
            await browser.switchToWindow(handles[0]);
            allureReporter.addStep("switched window - error: " + error.message, "", 'failed')
        }
    },

    async getTheURL() {
        try {
            return await browser.getUrl();
        } catch (err) {
            console.error(err)
        }
    },

    async setSharedStore(key, val) {
        try {
            await browser.sharedStore.set(key, val)  // share-store service - added community name    
        } catch (error) {
            console.error(error);
        }
    },

    async getSharedStore(key) {
        try {
            return await browser.sharedStore.get(key)
        } catch (error) {
            console.error(error);
        }
    },

    async urlContainStr(str) {
        return ((await browser.getUrl()).indexOf(str) != -1);
    },

    async isElmExisting(element) {
        try {
            if (await element.isExisting()) {
                return true;
            } else
                return false;
        } catch (err) {
            console.error(err);
        }
    },

    waitAndClick: async function (element, elementLabel = '') {

        try {
            await element.waitForClickable({ timeout: WAIT_FOR_TIMEOUT / 3 });
            await expect(element).toBeEnabled();
            await element.click();
            allureReporter.addStep(elementLabel + " webelement clicked | " + new Date().getTime(), "", 'passed');
        } catch (error) {
            try {
                console.log("error00: " + error);
                await browser.keys("Escape");
                await browser.refresh();
                await browser.acceptAlert();
            }
            catch (err) {
                allureReporter.addStep("waitAndClick - error.mgs: " + err, "", 'failed');
            }

            allureReporter.addStep(elementLabel + ' webelement is not Clickable after ' + WAIT_FOR_TIMEOUT / 3000 + ' seconds, error: ' + error.message, await getScreenshot(), 'failed');
            throw new ElementNotFoundError(elementLabel + ' element not clicked - error: ' + error.message)
        }
    },

    waitExtraAndClick: async function (element, elementLabel = '', wait = (2 * WAIT_FOR_TIMEOUT)) {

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
    },

    moveToElm: async function (elm) {
        try {
            await elm.moveTo();
        }
        catch (error) {
            allureReporter.addStep("moveToElm - error.message: " + error.message, "", 'failed');
        }
    },

    scrollIntoViewfn: async function (elm) {
        try {
            await elm.scrollIntoView();
        }
        catch (error) {
            allureReporter.addStep("scrollIntoView - error.message: " + error.message, "", 'failed');
            throw new ElementNotFoundError('error: ' + error.message)
        }
    },

    async doubleClickOnElement(element, elementLabel) {
        try {
            await element.waitForClickable({ timeout: WAIT_FOR_TIMEOUT / 4 });
            await expect(element).toBeClickable();
            await element.doubleClick();
            allureReporter.addStep(elementLabel + " webelement double-clicked", "", 'passed');
        } catch (Error) {
            allureReporter.addStep(elementLabel + ' Webelement is not Clickable after waiting for ' + WAIT_FOR_TIMEOUT / 1000 + ' seconds', await getScreenshot(), 'failed');
            throw new ElementNotFoundError(elementLabel + ' not clickable')
        }
    },

    async executeJS(elm) {
        const result = await browser.execute((elm) => {
            return elm.indexOf("NO PRODUCT")
        }, elm)
        // node.js context - client and console are available
        console.log(result) // outputs: 10
    },
    async javaScriptClick(element, elementLabel) {
        let jscpt = "document.querySelector(" + element + ").click()";
        try {
            browser.executeScript(jscpt);
            allureReporter.addStep(elementLabel + " webelement clicked | " + new Date().getTime(), "", 'passed');
        } catch (Error) {
            allureReporter.addStep(elementLabel + ' Webelement is not Clickable after waiting for ' + WAIT_FOR_TIMEOUT / 1000 + ' seconds', await getScreenshot(), 'failed');
            throw new ElementNotFoundError(elementLabel + ' element is not clickable')
        }
    },

    // sendKeys: async (element, value, elementLabel = '') => {
    //     // let eleStatus = false;
    //     try {
    //         await element.waitForClickable({ timeout: WAIT_FOR_TIMEOUT });
    //         await element.setValue(value); // setvalue clears the textbox
    //         await expect(element).toBeEnabled()
    //         allureReporter.addStep(value + " entered for " + elementLabel + " | " + new Date().getTime(), "", 'passed');
    //     } catch (error) {
    //         allureReporter.addStep('unable to set value to ' + elementLabel + " error.message: " + error.message, "", 'failed');
    //         throw new ElementNotFoundError(elementLabel + ' not found error-msg: ' + error.message)
    //     }
    // },

    sendKeys: async (element, value, elementLabel = '') => {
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
    },

    sendKeysSetValue: async (element, value, elementLabel = '') => {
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
    },

    clearTextBox: async function (element) {
        try {
            await element.waitForExist();
            await element.clearValue();
        } catch (error) {
            throw new ElementNotFoundError(element + ' not found error msg: ' + error)
        }
    },

    sendTab: async function (element) {

        try {
            await element.waitForExist()
            await browser.keys('Tab');
        } catch (error) {
            throw new ElementNotFoundError(element + ' not found error msg: ' + error.message)
        }
    },

    sendKeyStroke: async function (value, str = '') {
        //"Enter"
        try {
            await browser.keys(value);
        } catch (error) {
            throw new ElementNotFoundError(str + ' error msg: ' + error.message)
        }
    },

    switchToNewWindow: async function (windowName) {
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
                    throw new ElementNotFoundError(windowName + ' not found error msg: ' + error.message)
                }
            }
        } catch (error) {
            throw new ElementNotFoundError(windowName + ' not found error msg: ' + error.message)
        }
    },

    acceptTheAlert: async function (str = '') {
        try {
            await browser.acceptAlert()

            // allureReporter.addStep("Alert accepted " + str, await getScreenshot(), 'passed');

        } catch (err) {
            allureReporter.addStep(str + ' Alert not accepted - ' + err.message, await getScreenshot(), 'failed');
            console.error(err.message)
        }
    },

    dismissTheAlert: async function (str = '') {
        try {
            await browser.dismissAlert()
        } catch (err) {
            allureReporter.addStep(str + ' Alert not dismissed - ' + err.message, await getScreenshot(), 'failed');
            // throw new ElementNotFoundError('error: ' + err.message)
        }
    },

    isAlertPresent: async function () {
        try {
            return (await browser.getAlertText() ? true : false);
        } catch (error) {
            if (error.name === 'no such alert') {
                return false;
            } else {
                allureReporter.addStep('Alert - error: ' + err.message);
            }
        }
    },

    assertTextPresentOnElement: async function (element, expectedText) {
        try {
            await element.waitForDisplayed({ timeout: WAIT_FOR_TIMEOUT / 3 })
            await expect(element).toHaveTextContaining(expectedText)
            //chaiExpect(await browser.getUrl()).to.include(str)

            allureReporter.addStep('Verified that ' + expectedText + ' successfully ', await getScreenshot(), 'passed');
        } catch (error) {
            allureReporter.addStep(expectedText + ' not present ', await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)
        }
    },

    selectByTxt: async function (element, visibleTxt, elementLabel = "") {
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
    },

    selectBytheIndex: async function (element, index = 1, elementLabel = "") {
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
    },

    selectOptionDD: async function (ddElement, index = null, attribute = null, value = null) {
        try {
            await ddElement.waitForEnabled({ timeout: WAIT_FOR_TIMEOUT });

            if (index)
                await ddElement.selectByIndex(index);
            else
                ddElement.selectByAttribute(attribute, value)

        } catch (error) {
            allureReporter.addStep("selectOptionDD -- error.message: " + error.message, await getScreenshot(), 'failed');
        }

    },

    elmIsChecked: async function (element, elementLabel) {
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
    },

    isElmSelected: async function (element) {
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
    },

    isElementClickable: async function (element) {
        try {
            if (await element.isClickable())
                return true
            else
                return false
        } catch (error) {
            console.error(error);
            return false
        }
    },

    isChecked: async function (element, elementLabel) {
        //// Will return true or false whether or not an <option> or <input> element of type checkbox or radio is currently selected.
        try {
            await element.waitForEnabled({ timeout: WAIT_FOR_TIMEOUT });
            if (await element.isSelected())
                allureReporter.addStep(elementLabel + "-- is checked | " + new Date().getTime(), "", 'passed');
            else {
                allureReporter.addStep(elementLabel + "-- is not checked | " + new Date().getTime(), "", 'failed');
            }
        } catch (error) {
            allureReporter.addStep("isChecked() -- error.message: " + error.message, await getScreenshot(), 'failed');

        }
    },

    // expectApiRetrunSuccessStatus: async function (res, num) {
    //     try {
    //         chaiExpect(res).to.have(num)
    //         allureReporter.addStep("api response: " + res.status, "", 'passed');
    //     } catch (error) {
    //         allureReporter.addStep(error + " | api response: " + res.status, "", 'failed');
    //     }
    // },

    expectToBeEnabled: async function (element, elementLabel) {
        let status = false;
        try {
            status = await expect(element).toBeEnabled();
            allureReporter.addStep(elementLabel + ' is enabled', "", 'passed');
        } catch (Error) {
            allureReporter.addStep(elementLabel + ' is not enabled', await getScreenshot(), 'failed');
            throw new ElementNotFoundError(elementLabel + ' element is not enabled');
        }
        return status;
    },

    expectToBeClickable: async function (element, elementLabel) {
        let status = false;
        try {
            status = await expect(element).toBeClickable();
            allureReporter.addStep(elementLabel + ' is clickable', "", 'passed');
        } catch (Error) {
            allureReporter.addStep(elementLabel + ' is not clickable', await getScreenshot(), 'failed');
            throw new ElementNotFoundError(elementLabel + ' element is not clickable');
        }
        return status;
    },

    expectToBePresent: async function (element, elementLabel) {
        try {
            await expect(element).toBePresent();
            allureReporter.addStep(elementLabel + ' is displayed ' + new Date().getTime(), "", 'passed');
        } catch (Error) {
            allureReporter.addStep(elementLabel + ' is not Present', await getScreenshot(), 'failed');
            throw new ElementNotFoundError(elementLabel + ' Element Is Not Present ');
        }
    },

    expectToBeDisabled: async function (element, elementLabel) {
        try {
            await expect(element).toBeDisabled();
            allureReporter.addStep(elementLabel + ' is disabled', "", 'passed');
        } catch (error) {
            allureReporter.addStep(elementLabel + ' is not disabled', await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)
        }
    },

    expectToBeDisplayed: async function (element, elementLabel = '') {
        try {
            await element.waitForDisplayed({ timeout: WAIT_FOR_TIMEOUT / 2 })
            await expect(element).toBeDisplayed();
            allureReporter.addStep(elementLabel + ' is displayed ' + new Date().getTime(), await getScreenshot(), 'passed');
        } catch (error) {
            allureReporter.addStep(elementLabel + ' is not displayed', await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    expectToBeGreaterThanZero: async function (val, str) {
        try {
            chaiExpect(val).to.be.greaterThan(0)
            allureReporter.addStep(val + " displayed for " + str, await getScreenshot(), 'passed');
        } catch (error) {
            allureReporter.addStep('value not greater than zero' + error, "", 'failed');
            throw new ElementNotFoundError('error: ' + error.message)
        }
    },

    expectToBeEmpty: async function (element, elementLabel) {
        try {
            chaiExpect(element).to.be.empty
            allureReporter.addStep(elementLabel + ' is empty', await getScreenshot(), 'passed');
        } catch (error) {
            allureReporter.addStep(elementLabel + ' is not empty - error: ' + error, "", 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },
    expectToBeNotEmpty: async function (element, elementLabel) {
        try {

            chaiExpect(element).to.not.empty

            allureReporter.addStep(elementLabel + ' is not empty', await getScreenshot(), 'passed');
        } catch (error) {
            allureReporter.addStep(elementLabel + ' is empty - error: ' + error, await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    async expectToHaveNonZero(val) {

        try {
            chaiExpect(val).to.be.above(0)
            allureReporter.addStep(val + ' displayed', await getScreenshot(), 'passed');
        } catch (error) {
            allureReporter.addStep(+ error, "", 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    async expectResponseTimeToBeLessThanX(responseTime, allowedTime = 7000) {
        try {
            await chaiExpect(responseTime).to.be.lessThan(allowedTime);
            await allureReporter.addStep("responseTime: " + responseTime + "ms", "", 'passed');

        } catch (error) {
            // console.error(error + " | responseTime: " + responseTime + "ms")
            allureReporter.addStep("responseTime " + error, "", 'failed');
            throw ("responseTime " + error)
        }
    },

    async skiptheStep(elementLabel) {
        try {
            allureReporter.addStep(elementLabel, '', 'skipped');

        } catch (error) {
            allureReporter.addStep(elementLabel, "", 'failed');
        }
    },

    markTestPassed: async function (elementLabel = '', isScreenshot = true) {
        try {
            chaiExpect(true).to.be.true;
            if (isScreenshot)
                allureReporter.addStep(elementLabel + ' displayed | ' + new Date().getTime(), await getScreenshot(), 'passed');
            else
                allureReporter.addStep(elementLabel + ' displayed | ' + new Date().getTime(), '', 'passed');

        } catch (error) {
            allureReporter.addStep(elementLabel + ' not displayed', await getScreenshot(), 'failed');

        }
    },

    markTestFailed: async function (elementLabel, isScreenshot = true) {
        try {
            chaiExpect(false).to.be.true;
            if (isScreenshot)
                allureReporter.addStep(elementLabel, await getScreenshot(), 'failed');
            allureReporter.addStep(elementLabel + ' | ' + new Date().getTime(), '', 'failed');
        } catch (error) {
            allureReporter.addStep(elementLabel + " | error: " + error.message, await getScreenshot(), 'failed');
            // throw new ElementNotFoundError('error: ' + error.message)
        }
    },


    markAPITestPassed: async function (elementLabel = '') {
        try {
            chaiExpect(true).to.be.true;
            allureReporter.addStep(elementLabel, '', 'passed');

        } catch (error) {
            allureReporter.addStep(elementLabel, "", 'failed');
        }
    },

    markAPITestFailed: async function (elementLabel = '') {
        try {
            chaiExpect(true).to.be.true;
            allureReporter.addStep(elementLabel, '', 'failed');

        } catch (error) {
            allureReporter.addStep(elementLabel + " error: " + Error, "", 'failed');

        }
    },

    expectNotToBeDisplayed: async function (element, elementLabel) {
        try {
            await expect(element).not.toBeDisplayed();
            allureReporter.addStep(elementLabel + ' - not displayed as expected', await getScreenshot(), 'passed');
        } catch (error) {
            allureReporter.addStep(elementLabel + ' is present', await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    expectToNotToHaveText: async function (title) {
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
    },

    expectToContainText: async function (text, textPart) {
        try {
            chaiExpect(text).to.include(textPart);
            allureReporter.addStep(text + " displayed | " + new Date().getTime(), await getScreenshot(), 'passed');


        } catch (error) {
            allureReporter.addStep('expectToContainText, error.message: ' + error.message, await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    expectToNotToContainText: async function (text, strPart) {
        try {
            chaiExpect(text).to.not.include(strPart);
            allureReporter.addStep(strPart + " is not displayed as expected", await getScreenshot(), 'passed');
        } catch (error) {
            allureReporter.addStep('expectToNotToContainText, error.message: ' + error, "", 'failed');
            throw (error.message)

        }
    },

    expectToNotToContainTextF: async function (text, strPart) {
        try {
            chaiExpect(text).to.not.include(strPart);
            allureReporter.addStep(strPart + " is not displayed as expected", "", 'passed');
        } catch (error) {
            allureReporter.addStep('error.message: ' + error, "", 'failed');
            throw (error)

        }
    },

    expectStatusToBeOK: async function (status, str) {
        try {
            chaiExpect(status).to.be.equal(str);
            allureReporter.addStep('Response Status: ' + status, "", 'passed');
        } catch (error) {
            allureReporter.addStep('expectStatusToBeOK, error.message: ' + error.message, "", 'failed');
            throw ('error: ' + error)
        }
    },

    expectStatusContains: async function (status, str) {
        try {
            chaiExpect(status).contains(str);
            allureReporter.addStep(str + ' validated', "", 'passed');
        } catch (error) {
            allureReporter.addStep('expectStatusToContain, error.message: ' + error.message, await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    expectToBeEqual: async function (title, str) {
        try {
            chaiExpect(title).to.be.equal(str);
            allureReporter.addStep(title + '=' + str + ' validated', "", 'passed');
        } catch (error) {
            allureReporter.addStep('expectToContainText, error.message: ' + error.message, await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    expectToNotBeEqual: async function (val1, val2) {
        try {
            chaiExpect(val1).to.not.equal(val2);
            allureReporter.addStep(val1 + ',  ' + val2 + ' not equal, as expected', "", 'passed');
        } catch (error) {
            allureReporter.addStep(' error.message: ' + error.message, await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)
        }
    },

    expectToBeTrue: async function (boolVal, elmLabel = '') {
        try {
            chaiExpect(boolVal).to.true;
            allureReporter.addStep(boolVal + ' ' + elmLabel + ' validated to \'true\'', await getScreenshot(), 'passed');
        } catch (error) {
            allureReporter.addStep(boolVal + ' | error.message: ' + error.message, await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    expectToBeFalse: async function (boolVal) {
        try {
            chaiExpect(boolVal).to.false;
            allureReporter.addStep(boolVal + ' validated \'false\'', await getScreenshot(), 'passed');
        } catch (error) {
            allureReporter.addStep(boolVal + ' | error.message: ' + error.message, await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    /// expectToContainText with no screenshot or text
    expectToContainTextFF: async function (title, text) {
        try {
            chaiExpect(title).to.include(text);
            allureReporter.addStep(text + " is dispalyed", "", 'passed');
        } catch (error) {
            allureReporter.addStep('error: ' + error.message, '', 'failed');
            throw (error.message)
        }
    },

    expectPromiseToContainText: async function (title, text) {
        try {
            chaiExpect(title).to.eventually.contain(text);
            allureReporter.addStep('Text displayed: ' + text, 'passed');
        } catch (error) {
            allureReporter.addStep('text not faund, error.message: ' + error.message, 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    expectPromiseToHaveStatus: async function (res, status) {
        try {
            chaiExpect(res).to.eventually.contain(status);
            allureReporter.addStep('displayed: ' + status, 'passed');
        } catch (error) {
            allureReporter.addStep('text not faund, error.message: ' + error.message, 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    getTheTitle: async function () {
        try {
            await browser.getTitle()

        } catch (err) {
            console.error(err)
        }
    },

    expectToHaveTitle: async function (title) {
        try {
            chaiExpect(await browser.getTitle()).to.include(title)

            allureReporter.addStep('Page title displayed: ' + title, await getScreenshot(), 'passed');

        } catch (error) {
            allureReporter.addStep('Expected text: ' + title + ' | Displayed text: ' + await browser.getTitle() + " | error: " + error.message, await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)
        }
    },

    expectToHaveUrlContaining: async function (str) {
        try {
            // await expect(browser).toHaveUrlContaining(str);
            chaiExpect(await browser.getUrl()).to.include(str)
            allureReporter.addStep('URL contains: ' + str, "", 'passed');
        } catch (error) {
            allureReporter.addStep('error.message ' + error.message, "", 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    getAttributeValue: async function (element, attribute) {
        try {
            await element.waitForExist();
            const value = element.getAttribute(attribute);
            return value;
        } catch (error) {
            allureReporter.addStep('getAttributeValue error.message: ' + error.message, "", 'failed');
        }
    },

    ///Get the value of a <textarea>, <select> or text <input> 
    getValueOfElement: async function (element) {
        try {
            if (await element.isExisting())
                return await element.getValue();
            else
                return "-elementNotExisting-";
        } catch (error) {
            console.error(error)
            //allureReporter.addStep('getTextOfElement () - error: ' + error.message,"", 'failed');        
        }
    },
    ///Get the text content from a DOM-element
    getTextOfElement: async function (element) {
        try {
            if (await element.isExisting())
                return await element.getText();
            else
                return "element_not_existing";
        } catch (error) {
            console.error(error)
            //allureReporter.addStep('getTextOfElement () - error: ' + error.message,"", 'failed');
        }
    },

    getTextSeletectedOption: async function (element, opt = 'checked') {
        try {

            console.log(`'option:${opt}'`)

            return await element.getText(`'option:${opt}'`);
        } catch (error) {
            allureReporter.addStep('getTextOfElement () - error: ' + error.message, "", 'failed');
        }
    },

    // await $(`${loc}`)
    async getWebElement(loc, replaceStr) {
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
    },

    randomIntFromInterval(min, max) { // min and max included 
        return Math.floor(Math.random() * (max - min + 1) + min)
    },

    randomNum(max = 1000, min = 0) {
        return Math.floor(Math.random() * (max - min + 1) + min)
    },

    randomText: function (chars = 4) {
        return Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, chars);   // abja
    },

    pauseBrowser: async function (time = 4000) {
        await browser.pause(time)
    },

    reloadPage: async function () {
        await browser.refresh();
    },

    waitForDisplay: async function (element, elementLabel = "webelement") {
        try {
            await element.waitForDisplayed({ timeout: WAIT_FOR_TIMEOUT / 2 })
            allureReporter.addStep(elementLabel + ' displayed ' + new Date().getTime(), "", 'passed');
            return true
        } catch (error) {
            allureReporter.addStep(elementLabel + ' element NOT displayed', await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }

    },
    waitExtraForDisplay: async function (element, elementLabel = "webelement", WAIT_TIME = WAIT_FOR_TIMEOUT) {
        try {
            await element.waitForDisplayed({ timeout: WAIT_FOR_TIMEOUT })
            allureReporter.addStep(elementLabel + '  displayed', "", 'passed');
            return true
        } catch (error) {
            allureReporter.addStep(elementLabel + ' is NOT displayed', await getScreenshot(), 'failed');
            throw new ElementNotFoundError('error: ' + error.message)

        }

    },

    waitForDisappear: async function (element, elementLabel = 'Loading') {
        try {
            await (element).waitForExist({ timeout: 1500 }) // required
            await element.waitForDisplayed({ timeout: WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE, reverse: true })
            //allureReporter.addStep(elementLabel +' is Displayed',"", 'passed');
        } catch (error) {
            allureReporter.addStep(elementLabel + " waitForDisappear error: " + error, "", 'failed');
            //  throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    waitUntilElementExist: async function (element, elementLabel) {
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
    },

    waitUntilElementIsClickable: async function (element, elementLabel) {
        try {
            await browser.waitUntil(async () => await element.waitForClickable(), WAIT_UNTIL_TIMEOUT,
                '**=ELEMENT IS NOT CLICKABLE AFTER WAITING FOR=** ' + WAIT_UNTIL_TIMEOUT);
            allureReporter.addStep('clicked on element ' + elementLabel + " | " + new Date().getTime(), "", 'passed');
        } catch (error) {
            allureReporter.addStep('Element is not clickable - error: ' + error.name, await getScreenshot(), 'failed');

        }
    },
    /// 240324
    getDateCurrent() {
        const today = new Date();
        const yyyy = today.getFullYear();
        let mm = today.getMonth() + 1; // Months start at 0!
        let dd = today.getDate();

        if (dd < 10) dd = '0' + dd;
        if (mm < 10) mm = '0' + mm;
        return (yyyy % 2000) + "" + mm + "" + dd;  //230328
    },

    getDateTimeTZ() {
        ///2024-11-11T18:52:21.649Z
        return DateTime.utc().toISO()
    },

    getDateMonth() {
        const date = new Date(Date.now());
        return date.getDate() + date.toLocaleString('en-US', { month: 'short' }); ///24mar
    },
    //// console.log('\x1b[33m%s\x1b[0m', stringToMakeYellow);  //yellow
    consoleLog(text = "") {
        console.log(new Date().getTime() + ' - ' + '\x1b[36m%s\x1b[0m', text)  /// in cyan collor
    },

    consoleError(text = "") {
        console.error(new Date().getTime() + ' - ' + '\x1b[33m%s\x1b[0m', text) // yellow color
    },

    getTimeStamp() {
        return new Date().getTime();
    },

    getReqdMonthShort() {
        let date = new Date(Date.now());
        // date.getMonth()
        date.setMonth(date.getMonth() - 1)  //current month for production - devops
        // date.setMonth(date.getMonth() - 2) // for dev-local
        return date.toLocaleString('en-US', { month: 'short' }); // {month:'long'}  // Feb
    },

    waitUntilElementIsEnabled: async function (element, elementLabel, wait = (2 * WAIT_UNTIL_TIMEOUT)) {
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
    },

    async isElmDisplayed(elm, elementLabel = '') {
        try {
            if (await elm.isDisplayed()) {
                allureReporter.addStep(elementLabel + ' - element displayed | ' + new Date().getTime(), await getScreenshot(), 'passed');
                return true;
            }
            else
                return false
        }
        catch (error) {
            allureReporter.addStep('isElmDisplayed - error: ' + error.message, await getScreenshot(), 'failed');
        }

    },

    waitUntilElementIsDisplayedTime: async function (element, elementLabel = '', WAIT_TIMEOUT = WAIT_UNTIL_TIMEOUT, takeScreenshot = true) {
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

    },

    waitUntilElementIsDisplayed: async function (element, elementLabel = '', takeScreenshot = true) {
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
    },

    waitUntilElementIsDisabled: async function (element) {
        try {
            await browser.waitUntil(async () => await element.isDisplayed() === false, {
                timeout: WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE,
                timeoutMsg: 'ELEMENT NOT DISAPPEARED AFTER ' + WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE
            });

        } catch (err) {
            allureReporter.addStep('Element is still displayed after ' + WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE / 1000 + "s error.message: " + err.message, await getScreenshot(), 'failed');
        }
    },

    waitForFileToDownload: async function (fileName) {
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
    },

    assertEquals: async function (actual, expected) {
        try {
            ASSERT.equal(actual, expected);
            allureReporter.addStep(actual + ' and ' + expected + ' are equal', await getScreenshot(), 'passed');
        } catch (error) {
            allureReporter.addStep(actual + ' and ' + expected + ' are Not equal - error: ' + error.message, "failed");
            throw new ElementNotFoundError('error: ' + error.message)

        }
    },

    async validateDownloadedFilesFor(expectedFileName) {
        await pauseBrowser(1000)
        fs.readdirSync('./Reports/downloads/').forEach(file => {
            if (file.includes(expectedFileName)) {
                allureReporter.addStep('Validated that the Quote Reports ' + file + ' is downloaded succesfully', "", 'passed')
            } else {
                pauseBrowser(10000)
            }
        })
    },

    async getTheWindowHandles() {
        try {
            //await browser.pause(2000)
            const handles = await browser.getWindowHandles();
            return handles.length;

        } catch (err) {
            console.error(err);
            // return await browser.getWindowHandle();
        }
    },

    async switchToNextWindowArray() {
        try {
            await browser.pause(500)
            const handles = await browser.getWindowHandles();
            console.log("handles: " + handles.length)

            if (handles.length > 1) {
                await browser.switchToWindow(handles[1])

                allureReporter.addStep("switched to next window", await getScreenshot(), 'passed')
            } else {
                console.log("windows handles length 0")
            }

        } catch (error) {
            console.log("switchToNextWindowArray:: " + error.message)
            allureReporter.addStep("switchToNextWindowArray - error: ", "", 'failed')
            //await browser.switchToWindow(handles[0])
        }
    },

    async switchToParentWindow() {
        let handles = await browser.getWindowHandles();
        try {
            await browser.pause(500)
            if (handles.length > 1)
                await browser.closeWindow();

            await browser.switchToWindow(handles[0])
            allureReporter.addStep("switched to previous window", await getScreenshot(), 'passed')

        } catch (error) {
            console.log("switchToParentWindow:: " + error.message)
            allureReporter.addStep("switchToParentWindow - error: " + error.message, "", 'failed')
        }

    },

    async switchToParentNoClosing() {
        try {
            await browser.switchToWindow((await browser.getWindowHandles())[0])

        } catch (error) {
            await browser.switchToWindow((await browser.getWindowHandles())[0])
            console.error(error)
        }
    },

    async switchToIframe(id) {
        try {
            await browser.switchToFrame(id)
        } catch (err) {
            console.error(err)
        }
    },

    async switchCloseWindow(urlText) {
        const handles = await browser.getWindowHandles();
        try {
            await browser.switchToWindow(handles[1]); // switch to new tab
            chaiExpect(await browser.getUrl()).to.include(urlText)
            allureReporter.addStep('URL contains: ' + urlText, await getScreenshot(), 'passed');
            await browser.closeWindow();
            await browser.switchToWindow(handles[0]);

        } catch (error) {
            console.error("switchCloseWindow:: " + error)
            await browser.switchToWindow(handles[0]);
        }
    },

    async switchBackParentWindow(urlText) {
        const handles = await browser.getWindowHandles();
        try {
            await browser.closeWindow();
            await browser.switchToWindow(handles[0]);

        } catch (error) {
            console.error("switchBackParentWindow:: " + error)
            await browser.switchToWindow(handles[0]);
        }
    },

    async switchToNewWindow(urlText) {
        const handles = await browser.getWindowHandles();
        try {
            await browser.switchToWindow(handles[1]); // switch to new tab
            allureReporter.addStep('URL contains: ' + urlText, await getScreenshot(), 'passed');
            chaiExpect(await browser.getUrl()).to.include(urlText)
        } catch (error) {
            console.error("switchCloseWindow:: " + error)
            await browser.switchToWindow(handles[0]);
        }
    },

    ////The Close Window command closes the current top-level browsing context
    async closeBrowser(label = "") {
        try {
            console.log("winHandles: " + (await browser.getWindowHandles()).length)
            if ((await browser.getWindowHandles()).length > 0)
                await browser.closeWindow();

        } catch (error) {
            console.log("error----browserclosed---: " + error)
        }

    },

    getDummyName() {
        const myArray = ['apple', 'banana', 'cherry', 'date', 'elderberry', 'fig', 'grape', 'Plums', 'Sloes', 'Pomegranates', 'Tamarind', 'Sapota', 'Sitafal', 'Custard ', 'Apple', 'Figs', 'Avocados', 'Mango', 'Strawberry', 'Raspberry, ', 'Blackberry, ', 'Mulberry', 'Gooseberry', 'Lichi', 'Melons', 'Peaches', 'Sheesham', 'Mahogini'];
        return myArray[Math.floor(Math.random() * myArray.length)]
    },

    async getIdsfromQueryParams(str) {

        const params = str.split('=');
        // '420663&bResexxx'
        const param = params[1] // str.substring(0,str.indexOf('&')) 

        if (param.indexOf('&') > 0)
            return param.substring(0, param.indexOf('&'))
        else
            return param;
    },
    async waituntillPageLoadCompletes() {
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
}