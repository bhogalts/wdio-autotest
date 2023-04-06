import { Given } from "@cucumber/cucumber";
import { consoleError, markTestFailed, markTestPassed } from "../helpers/customcommands";
import apiPage from "../pageobjects/hds.api";
import { stringify } from "flatted";

//let jsonData = require('../data/api/getToken.json')

Given(/^create a community using hds-api$/, async function (dt) {
    try {
        await apiPage.createCommunity("community", dt);
        await markTestPassed("create community api completed")
    } catch (error) {
        consoleError("community api - error: " + error)
    }
})
//update community existing community name api request
Given(/^update community name in ([^"].+) community$/, async function (existingComm, dt) {
    try {
        await apiPage.updateCommunity("community", dt, existingComm)
        await markTestPassed("update " + existingComm + " community")
    } catch (error) {

    }

})

Given(/^update ([^"].+) builder ([^"].+) for a community$/, async function (existingComm, nameRegion, dt) {
    try {
        await apiPage.updateCommunity("community", dt, existingComm, nameRegion)
        await markTestPassed("update  " + existingComm + " + community with region " + nameRegion)
    } catch (error) {
        consoleError("update community - error: " + error)
    }
})

Given(/^create a floorplan for ([^"].+) community using hds-api$/, async function (commStatus, dt) {
    try {
        await apiPage.createFloorPlanForCommunity('floorplan', dt, commStatus)
        await markTestPassed("create floorplan for " + commStatus + " community completed")
    } catch {
        consoleError("create floorplan error: " + error)
        await markTestFailed("create floorplan for " + commStatus + " community failed | error: " + stringify(error))
    }

})

Given(/^update floorplan name and Square Footage of a floor plan$/, async function (dt) {
    try {
        await apiPage.updateFloorPlanForCommunity('floorplan', dt)
        await markTestPassed("update floorplan completed")
    } catch (error) {
        consoleError("update floorplan - error: " + stringify(error))
    }
})


Given(/^update builderRefNumber of a floor plan$/, async function () {
    try {
        const buildRefName = true
        await apiPage.updateFloorPlanForCommunity('floorplan', buildRefName)
        await markTestPassed("update floorplan BRN completed")
    } catch (error) {
        consoleError("update floorplan BRN - error" + stringify(error))
    }
})

Given(/^create a new authtoken with Token api$/, async function () {
    try {
        await apiPage.validateToken()
        await new Promise(resolve => setTimeout(resolve, 7000))  /// delay for 7 sec for token api to complete
        await markTestPassed("create token api completed")
    } catch (error) {
        consoleError(stringify(error))
    }
})


Given(/^make a request to lot api to create a lot for a community with given attributes$/, async function (dt) {
    try {
        await apiPage.createLot('lot', dt)
        await markTestPassed("create lot api completed")
    } catch (error) {
        consoleError(stringify(error))
    }
})

Given(/^make a request to lot api to modify ([^"].+) of the lot for the community with given attributes$/, async function (address, dt) {
    try {
        if(address=="address"){
            await apiPage.createLot('lot', dt, true)
        }        
        await markTestPassed("upadte lot api completed")
    } catch (error) {
        consoleError(stringify(error))
    }
})
        

