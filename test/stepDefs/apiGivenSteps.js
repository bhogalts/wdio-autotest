import { Given } from "@cucumber/cucumber";
import { consoleError, markAPITestPassed, markAPITestFailed, consoleLog } from "../helpers/customcommands";
import apiPage from "../pageobjects/hds.api";
import { stringify } from "flatted";

//let jsonData = require('../data/api/getToken.json')

Given(/^create a community using hds-api$/, async function (dt) {
    try {
        await apiPage.createCommunity("community", dt);
        await markAPITestPassed("create community api completed")
    } catch (error) {
        consoleError("community api - error: " + error)
    }
})
//update community existing community name api request
Given(/^update community name in ([^"].+) community$/, async function (existingComm, dt) {
    try {
        await apiPage.updateCommunity("community", dt, existingComm)
        await markAPITestPassed("update " + existingComm + " community")
    } catch (error) {
        consoleError(error)
    }

})

Given(/^update ([^"].+) builder ([^"].+) for a community$/, async function (existingComm, nameRegion, dt) {
    try {
        await apiPage.updateCommunity("community", dt, existingComm, nameRegion)
        await markAPITestPassed("update  " + existingComm + " + community with region " + nameRegion)
    } catch (error) {
        consoleError("update community - error: " + error)
    }
})

Given(/^create a floorplan for ([^"].+) community using hds-api$/, async function (commStatus, dt) {

    await apiPage.createFloorPlanForCommunity('floorplan', dt, commStatus)
    await markAPITestPassed("create floorplan for " + commStatus + " community completed")
    // } catch (error) {
    //     consoleError("create floorplan error: " + error)
    //     await markAPITestFailed("create floorplan for " + commStatus + " community failed | error: " + error)
    // }

})

Given(/^update floorplan name and Square Footage of a floor plan$/, async function (dt) {
    try {
        await apiPage.updateFloorPlanForCommunity('floorplan', dt)
        await markAPITestPassed("update floorplan completed")
    } catch (error) {
        consoleError("update floorplan - error: " + stringify(error))
    }
})

Given(/^Add a new builderFloorplanReferenceNumber BRN to an existing floorplan$/, async function (dt) {
    try {
        const builderFloorplanRefNum = true
        await apiPage.updateFloorPlanForCommunity('floorplan', dt, builderFloorplanRefNum)
    } catch (error) {
        consoleError("update floorplan - error: " + stringify(error))
    }
})

Given(/^update builderRefNumber of a floor plan$/, async function () {
    try {
        const buildRefName = true
        await apiPage.updateFloorPlanForCommunity('floorplan', buildRefName)
        await markAPITestPassed("update floorplan BRN completed")
    } catch (error) {
        consoleError("update floorplan BRN - error" + stringify(error))
    }
})

Given(/^create a new authtoken with Token api$/, async function () {
    try {
        await apiPage.validateToken()
        await new Promise(resolve => setTimeout(resolve, 7000))  /// delay for 7 sec for token api to complete
        await markAPITestPassed("create token api completed")
    } catch (error) {
        consoleError(stringify(error))
    }
})

Given(/^make a request to lot api to create a lot for a community with given attributes$/, async function (dt) {
    try {
        await apiPage.createLot('lot', dt)
        await markAPITestPassed("LOT api completed")
    } catch (error) {
        consoleError(stringify(error))
    }
})

Given(/^make a request to lot api to modify ([^"].+) of the lot with given attributes$/, async function (modifyCase, dt) {
    consoleLog("modifyCase " + modifyCase)
    try {
        if (modifyCase == "address") {
            await apiPage.createLot('lot', dt, true, false)
        }
        if (modifyCase == "LotBRN") {
            await apiPage.createLot('lot', dt, false, true)
        }
        // await markAPITestPassed(`upadte ${modifyCase} - lot api completed`)
    } catch (error) {
        consoleError(stringify(error))
    }
})

Given(/^make a request to buyer api to create a buyer on a floorplan BRN with given attributes$/, async function (dt) {
    await apiPage.buyerAction('buyer', dt)
})

Given(/^make a request to buyer api to create a buyer on multiple floorplan BRNs with given attributes$/, async function (dt) {
    await apiPage.buyerAction('buyer', dt)
})

Given(/^make a request to buyer api to update a buyer name, address and buyer_type$/, async function (dt) {
    const isEdit = true;
    await apiPage.buyerAction('buyer', dt, isEdit)
})
Given(/^make a request to buyer api to ([^"].+) a buyer Project Status$/, async function (projectStatus, dt) {
    const isEdit = true;
    //const cancelProject = true;
    await apiPage.buyerAction('buyer', dt, isEdit, projectStatus)
})

Given(/^Update buyer info created on a reused lot with same floorplan$/, async function (dt) {
    const isEdit = true;
    await apiPage.buyerActionLot('buyer', dt, isEdit)
})

Given(/^make a request to buyer api to create a buyer on a non-existing community$/, async function (dt) {
    await apiPage.buyerAction('buyer', dt)
})
