const ASSERT = require('assert')
const allureReporter = require('@wdio/allure-reporter').default
const WAIT_FOR_TIMEOUT   = 45000;
const WAIT_UNTIL_TIMEOUT = 120000;
const WAIT_UNTIL_FILE_DOWNLOAD = 300000;
const WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE = 3000000;
const moment = require('moment');
const fs = require('fs');
const chaiExpect = require('chai').use(require('chai-as-promised')).expect;

class ElementNotFoundError extends Error{
    constructor(message){
        super(message);
        this.name = "ElementNotFoundError";
    }
}

class WDIOAssertionError extends ASSERT.AssertionError{
    constructor(message){
        super(message);
        this.name = "ElementNotFoundError";
    }
}

function getScreenshot() {
    browser.saveScreenshot('./Reports/screenshots/'+moment().format('DD-MMM-YYYY-HH-mm-ss')+'.png');
}

module.exports = {
    closeWindow : function() { 
        browser.window.close();
    } ,
    waitAndClick: async function(element, elementLabel = '') { 
        let eleStatus = false;
        try {
            await element.waitForClickable({timeout:WAIT_FOR_TIMEOUT});
            eleStatus = await expect(element).toBeClickable();
            await element.click();
            allureReporter.addStep("Clicked on Webelement "+elementLabel, 'passed'); 
        } catch (Error) {
            await browser.refresh();
            allureReporter.addStep(elementLabel+' Webelement is not Clickable after waiting for '+WAIT_FOR_TIMEOUT/1000+' seconds', getScreenshot(), 'failed');
            ASSERT(eleStatus,'WebElement '+elementLabel+' is not clickable');
            throw new ElementNotFoundError(elementLabel+ ' Element is not clickable')
        }
    },

    movetTowebelm: function(elm){
           elm.moveTo();
    },

    scrollIntoViewfn: function(elm){
           elm.scrollIntoView();
    },
    
    doubleClickOnElement(element,elementLabel){
        let eleStatus = false;
        try {
            element.waitForClickable({timeout:WAIT_FOR_TIMEOUT});
            eleStatus = expect(element).toBeClickable();
            element.doubleClick();
            allureReporter.addStep("Clicked on Webelement "+elementLabel, 'passed'); 
        } catch (Error) {
            allureReporter.addStep(elementLabel+' Webelement is not Clickable after waiting for '+WAIT_FOR_TIMEOUT/1000+' seconds', getScreenshot(), 'failed');
            ASSERT(eleStatus,'WebElement '+elementLabel+' is not clickable');
            throw new ElementNotFoundError(elementLabel+ ' Element is not clickable')
        } 
    },

    javaScriptClick(element,elementLabel){
        var selector = "document.querySelector("+element+").click()";
        console.log(selector);
        try {
            browser.executeScript(selector);
            allureReporter.addStep("Clicked on Webelement "+elementLabel, 'passed'); 
        } catch (Error) {
            allureReporter.addStep(elementLabel+' Webelement is not Clickable after waiting for '+WAIT_FOR_TIMEOUT/1000+' seconds', getScreenshot(), 'failed');
            throw new ElementNotFoundError(elementLabel+ ' Element is not clickable')
        } 
    },

    sendKeys: async (element, value, elementLabel ='') => {
        let eleStatus = false;
       try {
            await element.waitForExist({timeout : WAIT_FOR_TIMEOUT});
            eleStatus = await expect(element).toBeEnabled()
            await element.setValue(value);
            allureReporter.addStep("Set value for "+elementLabel+" as "+value, 'passed'); 
        } catch (Error) {
            allureReporter.addStep('unable to set value to'+elementLabel, getScreenshot() ,'failed');
            ASSERT(eleStatus, 'Unable to set value to webelement '+elementLabel+' as the element is not enabled');
            throw new ElementNotFoundError(elementLabel+' Element not found ')
        }
       
    },

    clearTextBox : function (element) {
        element.waitForExist();
        element.doubleClick();
        browser.keys("Delete")
    },

    sendTab: function (element) {
        element.waitForExist()
        browser.keys('Tab')
    },

    sendKeyStroke: function(value){
        browser.keys(value);
    },

    switchToNewWindow: function(windowName){
        browser.switchWindow(windowName);
        console.log("switched to window>>>"+windowName)
        allureReporter.addStep("switched to window"+windowName)
    },

    acceptAlert: function(){
        browser.acceptAlert();
    },

    assertTextPresentOnElement: function(element , expectedText){
        try {
            const assertionElement = element;
            assertionElement.waitForDisplayed({timeout : WAIT_FOR_TIMEOUT})
            expect(assertionElement).toHaveTextContaining(expectedText)
            allureReporter.addStep('Verified that '+expectedText+' successfully ', getScreenshot() ,'passed');
        } catch (Error) {
            allureReporter.addStep(expectedText+' not present ', getScreenshot() ,'failed');
        }
    },

    selectByTxt: async function(element ,visibleTxt, elementLabel){
        try {
            const ddElement = element;
           await ddElement.waitForEnabled({timeout: WAIT_FOR_TIMEOUT});
            var  eleStatus = await expect(element).toBeEnabled();
            await ddElement.selectByVisibleText(visibleTxt);  
            allureReporter.addStep('Selected value '+visibleTxt+' from dropdown '+elementLabel, getScreenshot() ,'passed');
        } catch (error) {
            allureReporter.addStep('unable to set value to dropdown '+elementLabel, getScreenshot() ,'failed');
            ASSERT(eleStatus, 'Unable to set value to webelement '+elementLabel+' as the element is not enabled');
        }
       
    },

    expectToBeEnabled: function(element ,elementLabel){
        var status = false;
       try {
        const ele = element;
        status = expect(ele).toBeEnabled();
        allureReporter.addStep(elementLabel+' is Enabled', 'passed');
       } catch (Error) {
        allureReporter.addStep(elementLabel+' is not Enabled',getScreenshot(), 'failed');
        throw new ElementNotFoundError(elementLabel+' Element is not enabled');
       }
       return status;
    },

    expectToBeClickable: function(element ,elementLabel){
        var status = false;
        try {
         const ele = element;
         status = expect(ele).toBeClickable();
         allureReporter.addStep(elementLabel+' is clickable', 'passed');
        } catch (Error) {
         allureReporter.addStep(elementLabel+' is not clickable',getScreenshot(), 'failed');
         throw new ElementNotFoundError(elementLabel+' Element is not clickable');
        }
        return status;
     },

    expectToBePresent: function(element, elementLabel){
        try {
            const ele = element;
            expect(ele).toBePresent();
            allureReporter.addStep(elementLabel+' is Present', 'passed');
        } catch (Error) {   
            allureReporter.addStep(elementLabel+' is not Present',getScreenshot(), 'failed');   
            throw new ElementNotFoundError(elementLabel+' Element Is Not Present ');
        }
    },

    expectToBeDisabled: function(element, elementLabel){
        try {
            expect(element).toBeDisabled();
            allureReporter.addStep(elementLabel+' is Disabled', 'passed');
        } catch (Error) {
            allureReporter.addStep(elementLabel+' is not Disabled', getScreenshot(), 'failed');
        }
    },

    expectToBeDisplayed: function(element, elementLabel){
        try {
            expect(element).toBeDisplayed();
            allureReporter.addStep(elementLabel+' is displayed', getScreenshot(), 'passed');
        } catch (Error) {
            allureReporter.addStep(elementLabel+' is not displayed', getScreenshot(), 'failed');
        }
    },

    markTestPassed: function(elementLabel){
        try {
            allureReporter.addStep(elementLabel+' is displayed', getScreenshot(), 'passed');
        } catch (Error) {
            allureReporter.addStep(elementLabel+' is not displayed', getScreenshot(), 'failed');
        }
    },

    markTestFailed: function(elementLabel){
        try {
            allureReporter.addStep(elementLabel+' not displayed', getScreenshot(), 'failed');
        } catch (Error) {
            allureReporter.addStep(elementLabel+' is not displayed', getScreenshot(), 'failed');
        }
    },

    expectNotToBeDisplayed: function(element, elementLabel){
        try {
            const ele = element;
            expect(ele).not.toBeDisplayed();
            allureReporter.addStep(elementLabel+' is not displayed',getScreenshot(), 'passed');
        } catch (Error) {   
            allureReporter.addStep(elementLabel+' is  Present',getScreenshot(), 'failed');   
            throw new ElementNotFoundError(elementLabel+' Element Is Present ');
        }
    }, 

    expectToNotToHaveText: function(title){
        
        try {
            if(title == undefined){
            allureReporter.addStep('Validated that '+title+' is successfully displayed', getScreenshot(),'passed');
            }
            else{
                chaiExpect(title).to.not.contains('504');
                allureReporter.addStep('Validated that '+title+' is successfully displayed', getScreenshot(),'passed');
            }
            
        } catch (Error) {
            allureReporter.addStep('Expected page '+title+' is not displayed', getScreenshot(), 'failed');
        }
    },
    


    expectToHaveTitle: function(title){
        try {
            expect(browser).toHaveTitle(title);
            allureReporter.addStep('Validated that '+title+' is successfully displayed', getScreenshot(),'passed');
        } catch (Error) {
            allureReporter.addStep('Expected page '+title+' is not displayed', getScreenshot(), 'failed');
        }
    },
    
    expectToHaveUrlContaining : function(contains) { 
        try {
            expect(browser).toHaveUrlContaining(contains);
            allureReporter.addStep('Validated that URL contains '+contains+' is successfully displayed', getScreenshot(),'passed');
        } catch (error) {
            allureReporter.addStep('Expected URL contains '+contains+' is not displayed', getScreenshot(), 'failed');

        }
    },


    getAttributeValue: function(element, attribute){
        try {
           const ele = element;
           ele.waitForExist();
           const value = ele.getAttribute(attribute); 
           return value;
        } catch (Error) {
            
        }
    },

    getTextOfElement: function(element){
        try {
            const ele = element;
           return ele.getText();
        } catch (Error) {
            
        }
    },

    pauseBrowser: function(time){
        browser.pause(time)
    },

    reloadPage: function () {
        browser.reload();
    },

    waitForDisplay: function (element, elementLabel) {
        try {
            element.waitForDisplayed({timeout : WAIT_FOR_TIMEOUT})
            allureReporter.addStep(elementLabel +' is displayed', 'passed');
        } catch (Error) {
            allureReporter.addStep(elementLabel +' is NOT displayed',getScreenshot(), 'failed');
        }
       
    },

    waitForDisappear: function (element, elementLabel = '') {
        try {
            element.waitForDisplayed( {reverse: true},)
            //allureReporter.addStep(elementLabel +' is Displayed', 'passed');
        } catch (Error) {
            allureReporter.addStep(elementLabel +' is NOT displayed',getScreenshot(), 'failed');
        }
       
    },

     waitUntilElementExist : async function (element, elementLabel) {
        try {
            await browser.waitUntil(async () => {
             await element.waitForExist(), WAIT_UNTIL_TIMEOUT,'**= ELEMENT IS NOT DISPLAYED AFTER WAITING FOR=** '+ WAIT_UNTIL_TIMEOUT
        });
            allureReporter.addStep(elementLabel+' element is displayed', 'passed');
           // return true;

        } catch (Error) {
            allureReporter.addStep('Element is not Displayed',getScreenshot(), 'failed');
        }
        return false
        
    },

    waitUntilElementIsClickable : function(element, elementLabel) {
        try {
            browser.waitUntil(
                () => element.waitForClickable(), 
                WAIT_UNTIL_TIMEOUT, 
                '**=ELEMENT IS NOT CLICKABLE AFTER WAITING FOR=** '+WAIT_UNTIL_TIMEOUT);
                allureReporter.addStep('clicked on element '+elementLabel, 'passed');
        } catch (Error) {
            allureReporter.addStep('Element is not clickable', getScreenshot(), 'failed');
        }
    },

    waitUntilElementIsEnabled : function (element, elementLabel) {
       
        try {
            browser.waitUntil(
                () => element.isEnabled(),
                {
                    timeout : WAIT_UNTIL_TIMEOUT,
                    timeoutMsg : "Element"+elementLabel+" is not enabled even after "+WAIT_UNTIL_TIMEOUT
                }
            )
        } catch (Error) {
            
        }
        return element;
    },

    isElmDispalyed(elm){
        try{
             return elm.isDisplayed();
        }
        catch(err){
            return false;
        }

    },
    isElmDisplayed(elm){
        try{
             return elm.isDisplayed();
        }
        catch(err){
            return false;
        }

    },

    waitUntilElementIsDisplayed : function (element, elementLabel = '') {
       
        try {
            browser.waitUntil(() => element.isDisplayed(),{timeout : WAIT_UNTIL_TIMEOUT,
                timeoutMsg : "Element"+elementLabel+" is not enabled even after "+WAIT_UNTIL_TIMEOUT
            }
            
            
            
            )
            allureReporter.addStep(elementLabel+' Element is displayed',getScreenshot(), 'passed');
        } catch (Error) {
            allureReporter.addStep(elementLabel+' Element is not enabled after '+WAIT_UNTIL_TIMEOUT, getScreenshot(), 'failed'); 
        }
        return element;
    },

    waitUntilElementIsDisabled : async function (element) {
        try {
            // console.log("IN WAIT UNTIL");
            await browser.waitUntil(async () => await element.isDisplayed() === false,{
                timeout : WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE,
                timeoutMsg : 'ELEMENT IS STILL ENABLED AFTER '+WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE});
        } catch (Error) {
            console.log('Element is still displayed after '+WAIT_FOR_TIMEOUT_UNTIL_ELEMENT_GONE);
        }
            
        },

    waitForFileToDownload : function(fileName){
        try {
            browser.waitUntil(
                () => fs.existsSync('./Reports/downloads/'+fileName) === true,{
                timeout : WAIT_UNTIL_FILE_DOWNLOAD,
                timeoutMsg : "FIle "+fileName+" not downloaded within "+WAIT_UNTIL_FILE_DOWNLOAD/1000+" seconds"
                }
            )
            allureReporter.addStep("successfully downloaded the fileName "+fileName,getScreenshot(), 'passed')
        } catch (Error) {
            allureReporter.addStep(fileName+" not downloaded within "+WAIT_UNTIL_FILE_DOWNLOAD/1000+" seconds" ,getScreenshot(), 'failed')
        }
    },
    assertEquals : function(actual, expected){
        try {
            ASSERT.equal(actual, expected);
            allureReporter.addStep(actual+ ' and ' +expected+ ' are equal');
        } catch (error) {
            allureReporter.addStep(actual+ ' and ' +expected+ ' are Not equal');
        }
    },

    validateDownloadedFilesFor(expectedFileName){
        pauseBrowser(10000)
        fs.readdirSync('./Reports/downloads/').forEach(file=>{
            if(file.includes(expectedFileName)){  
                allureReporter.addStep('Validated that the Quote Reports '+file+ ' is downloaded succesfully', 'passed')
            }else{ 
                pauseBrowser(10000)     
            }
        })
    },

    getTheWindowHandles() {
        try {
          return browser.getWindowHandles();
        } catch (err) {
          console.log("getWindowHandles()--- " + err);
          return browser.getWindowHandle();
        }
      },

    switchToNextWindowArray() {
        try {
            browser.pause(5000)
            browser.switchToWindow(browser.getWindowHandles()[1])
            allureReporter.addStep("switched to next window", getScreenshot(), 'passed')    
        } catch (error) {
            allureReporter.addStep("switch to next window", getScreenshot(), 'failed')
        }
    },
    switchToPreviousWindow () {
        try {
            browser.pause(5000)
            browser.switchToWindow(browser.getWindowHandles()[0])
            allureReporter.addStep("switched to previous window", getScreenshot(), 'passed')    
        } catch (error) {
            allureReporter.addStep("switch to previous window", getScreenshot(), 'failed')
        }

    }


}