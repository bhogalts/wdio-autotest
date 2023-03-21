import { Given } from "@cucumber/cucumber";
import { consoleLog } from "../helpers/customcommands";
import apiPage from "../pageobjects/hds.api";

let jsonData = require('../data/api/getToken.json')

Given(/^create a community using hds-api$/, async function () {
    try {
        await browser.call(async () => {
            let res = await apiPage.createCommunity();
            // res = res.json();
            console.log("res000data-----------------------------------:" + res);
        })
    } catch (error) {
        console.error("error------------------------: " + error)
    }
})

Given(/^update an (.+) community api request$/, async function (existing) {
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

    console.log(res);
})
