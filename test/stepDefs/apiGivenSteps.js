import { Given } from "@cucumber/cucumber";
import { consoleError, consoleLog, pauseBrowser } from "../helpers/customcommands";
import apiPage from "../pageobjects/hds.api";

let jsonData = require('../data/api/getToken.json')

Given(/^create a community using hds-api$/, async function () {
    try {
        let token = await browser.call(async () => {
            await apiPage.validateToken();
        })
        consoleLog("token api wait0")
        await pauseBrowser(8000) // required
        consoleLog("token api wait1")

        let res = await browser.call(async () => {
            return await apiPage.createCommunity();
        })
        consoleLog("resGiven: " + res);
    } catch (error) {
        consoleError("error:  " + error)
    }
})

Given(/^update an ([^"].+) community api request$/, async function (existing) {

    let token = await browser.call(async () => {
        await apiPage.validateToken();
    })
    consoleLog("token api wait0")
    await pauseBrowser(8000) // required
    consoleLog("token api wait1")

    await browser.call(async () => {
        const res = await apiPage.updateCommunity("community", existing)
        consoleLog(res);
    }, existing)
})

Given(/^create a floor plan for a community using hds-api$/, async function () {
    await browser.call(async () => {
        const res = await apiPage.createFloorPlanForCommunity("floorplan")
        consoleLog(res);
    })
})

Given(/^create a new authtoken with Token api$/, async function () {
    const res = await browser.call(async () => {
        return await apiPage.createToken()
    })

    //  console.log(res);
})
