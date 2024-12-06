import { Given } from "@cucumber/cucumber";
import { markAPITestPassed, consoleLog } from "../helpers/customcommands.js";
import apiPage from "../pageobjects/hds.api.js";
import jApiPage from "../pageobjects/hdsJava.api.js"

//let jsonData = require('../data/api/getToken.json')

Given(/^create a community using hds-api$/, async function (dt) {

    if ((process.env.ENV).trim() == "UAT")
        await apiPage.createCommunity("communities", dt);
    else
        await apiPage.createCommunity("community", dt);

})

Given(/^create a community using hds-api for Taylor Morrison - NC subscriber$/, async function (dt) {

    const statusFORBIDDEN = true;

    if ((process.env.ENV).trim() == "UAT")
        await apiPage.createCommunity("communities", dt, statusFORBIDDEN);
    else
        await apiPage.createCommunity("community", dt);
})


Given(/^create a new community using hds-api$/, async function (dt) {

    if ((process.env.ENV).trim() == "UAT")
        await apiPage.newCommunity("communities", dt);
    else
        await apiPage.newCommunity("community", dt);

})

Given(/^update community name of an ([^"].+) community using the api$/, async function (existingComm, dt) {

    if ((process.env.ENV).trim() == "UAT")
        await apiPage.updateCommunity("communities", dt, existingComm)
    else
        await apiPage.updateCommunity("community", dt, existingComm)

    // await markAPITestPassed("update " + existingComm + " community")

})

//update community existing community name api request
Given(/^update community name of a community for a subscriber$/, async function (dt) {

    if ((process.env.ENV).trim() == "UAT")
        await apiPage.updateCommunityDt("communities", dt)
    else
        await apiPage.updateCommunityDt("community", dt)

})

Given(/^update ([^"].+) builder ([^"].+) for a community$/, async function (existingComm, nameRegion, dt) {
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.updateCommunity("communities", dt, existingComm, nameRegion)
    else
        await apiPage.updateCommunity("community", dt, existingComm, nameRegion)

    await markAPITestPassed("update  " + existingComm + " + community with region " + nameRegion)

})

Given(/^create (.+) floorplan for ([^"].+) community using hds-api$/, async function (fpNum, commStatus, dt) {
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.createFloorplanForCommunity('floorplans', dt, commStatus)
    else
        await apiPage.createFloorplanForCommunity('floorplan', dt, commStatus)
})

Given(/^create a new floorplan for a community with given attributes$/, async function (dt) {
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.createFloorplan('floorplans', dt)
    else
        await apiPage.createFloorplan('floorplan', dt)

})

Given(/^create ([^"].+) floorplan for the community with given attributes$/, async function (fpCount, dt) {
    const multipleBRN = true
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.createFloorplanMuiltiBRN('floorplans', dt, multipleBRN)
    else
        await apiPage.createFloorplanMuiltiBRN('floorplan', dt, multipleBRN)

})

Given(/^update floorplan name and Square Footage of a floorplan$/, async function (dt) {
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.updateFloorplan('floorplans', dt)
    else
        await apiPage.updateFloorplan('floorplan', dt)

    await markAPITestPassed("update floorplan completed")
})

Given(/^Add a new builderFloorplanReferenceNumber BRN to an existing floorplan$/, async function (dt) {

    const builderFloorplanRefNum = true
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.updateFloorplan('floorplans', dt, builderFloorplanRefNum)
    else
        await apiPage.updateFloorplan('floorplan', dt, builderFloorplanRefNum)
})

Given(/^update builderRefNumber of a floor plan$/, async function () {
    const buildRefName = true
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.updateFloorplan('floorplan', buildRefName)
    else
        await apiPage.updateFloorplan('floorplans', buildRefName)

    await markAPITestPassed("update floorplan completed")
})

Given(/^validate and create access token with auth-token api$/, async function () {
    await apiPage.validateToken()
    await new Promise(resolve => setTimeout(resolve, 7000))  /// delay for 7 sec for token api to complete

})

Given(/^validate and create access token with auth-token java_api$/, async function () {
    await jApiPage.validateJAPIToken()
    await new Promise(resolve => setTimeout(resolve, 7000))

})

Given(/^call auth-check api to validate access_token$/, async function () {
    await jApiPage.checkJaccessToken("auth/check")

})

Given(/^create a lot for the community with given attributes using api$/, async function (dt) {
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.createLot('lots', dt)
    else
        await apiPage.createLot('lot', dt)
})

Given(/^create a lot for the community with communityLotType as (.+)$/, async function (communityLotTypeId, dt) {
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.createLot('lots', dt)
    else
        await apiPage.createLot('lot', dt)
})

Given(/^a lot is created for a community with given attributes$/, async function (dt) {
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.createLotSA('lots', dt)
    else
        await apiPage.createLotSA('lot', dt)

    // await markAPITestPassed("LOT api completed")

})

Given(/^make a request to lot api to modify ([^"].+) of the lot with given attributes$/, async function (modifyCase, dt) {
    consoleLog("modifyCase " + modifyCase)
    if (modifyCase == "address") {
        if ((process.env.ENV).trim() == "UAT")
            await apiPage.createLot('lots', dt, true, false)
        else
            await apiPage.createLot('lot', dt, true, false)

    }
    if (modifyCase == "LotBRN") {
        if ((process.env.ENV).trim() == "UAT")
            await apiPage.createLot('lots', dt, false, true)
        else
            await apiPage.createLot('lot', dt, false, true)
    }

})

Given(/^create a buyer on the lot and floorplan BRN with given attributes$/, async function (dt) {

    if ((process.env.ENV).trim() == "UAT")
        await apiPage.buyerActionLot('buyers', dt)
    else
        await apiPage.buyerActionLot('buyer', dt)

})
Given(/^create a buyer on the lot and floorplan with given attributes$/, async function (dt) {

    if ((process.env.ENV).trim() == "UAT")
        await apiPage.buyerActionLot('buyers', dt)
    else
        await apiPage.buyerActionLot('buyer', dt)

})

Given(/^create a buyer on a floorplan and lot for a given community$/, async function (dt) {

    if ((process.env.ENV).trim() == "UAT")
        await apiPage.buyerSA_comm('buyers', dt)
    else
        await apiPage.buyerSA_comm('buyer', dt)

})

Given(/^update a buyer with a same lot and different floorplan with given attributes$/, async function (dt) {

    if ((process.env.ENV).trim() == "UAT")
        await apiPage.updateBuyer('buyers', dt)
    else
        await apiPage.updateBuyer('buyer', dt)

})

Given(/^create a buyer on a floorplan BRN with Community Not Ready for Buyers$/, async function (dt) {

    if ((process.env.ENV).trim() == "UAT")
        await apiPage.newBuyerSA('buyers', dt, "NotReady")
    else
        await apiPage.newBuyerSA('buyer', dt, "NotReady")

})

Given(/^create a new buyer on a lot assigned to an active job$/, async function (dt) {

    if ((process.env.ENV).trim() == "UAT")
        await apiPage.newBuyer('buyers', dt)
    else
        await apiPage.newBuyer('buyer', dt)
})

Given(/^call buyer api to create a buyer on a floorplan ([^"].+)$/, async function (reuseLot, dt) {
    consoleLog('resuse - ' + reuseLot)
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.buyerActionReused('buyers', dt, reuseLot)
    else
        await apiPage.buyerActionReused('buyer', dt, reuseLot)
})

Given(/^call buyer api to create a buyer on multiple floorplan BRNs with given attributes$/, async function (dt) {
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.buyerAction('buyers', dt)
    else
        await apiPage.buyerAction('buyer', dt)
})

Given(/^call buyer api to update buyer_name, address, buyer_type and base_price$/, async function (dt) {
    const isEdit = true;
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.buyerEdit('buyers', dt, isEdit)
    else
        await apiPage.buyerEdit('buyer', dt, isEdit)
})

Given(/^call buyer api to update a buyer name, address and buyer_type having a design$/, async function (dt) {
    const isEdit = true;
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.buyerWithDesignEdit('buyers', dt, isEdit)
    else
        await apiPage.buyerWithDesignEdit('buyer', dt, isEdit)
})

Given(/^call buyer api to ([^"].+) a buyer$/, async function (projectStatus, dt) {
    const isEdit = true;
    //const projectStatus = "Cancel";
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.buyerStored('buyers', dt, isEdit, projectStatus)
    else
        await apiPage.buyerStored('buyer', dt, isEdit, projectStatus)
})

Given(/^Update buyer info created on a reused lot with ([^"].+) floorplan$/, async function (fpType, dt) {
    const isEdit = true;
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.buyerActionLot('buyers', dt, isEdit, fpType)
    else
        await apiPage.buyerActionLot('buyer', dt, isEdit, fpType)
})

Given(/^call buyer api to create a buyer on a non-existing ([^"].+)$/, async function (module, dt) {
    if ((process.env.ENV).trim() == "UAT")
        await apiPage.buyerActionDT('buyers', dt, module)
    else
        await apiPage.buyerActionDT('buyer', dt, module)
})

Given(/^get buyer selections data returned for the selected LOD$/, async function (dt) {

    await apiPage.buyerSelections('selections', dt)

})

Given(/^get buyer selections data with the given LOD$/, async function (dt) {
    const isLODNumeric = true  /// for integration api - its false
    await apiPage.buyerSelections('selections', dt,isLODNumeric)

})


Given(/^Create a lifestyle option for the buyer using api$/, async function (dt) {

    await apiPage.lifestyleOptions('lifestyle/options', dt)

})

Given(/^Create quote for a buyer having (.+) service offering with the given attributes$/, async function (service, dt) {

    await apiPage.quoteStatusUpdate('quote/statusupdate', dt, service)

})

Given(/^Create quote for a buyer having both (.+) service offerings with the given attributes$/, async function (service, dt) {

    await apiPage.quoteStatusUpdate_Fr_CW('quote/statusupdate', dt, service)

})

Given(/^Create quote for a buyer having non-quotable service offerings for (.+)$/, async function (service, dt) {

    await apiPage.quoteStatusUpdate_Fr_CW('quote/statusupdate', dt, service)

})

Given(/^Create quote for a buyer having quotable Flooring and non-quotable CW service offerings for (.+)$/, async function (service, dt) {

    await apiPage.quoteStatusUpdate_Fr_CW('quote/statusupdate', dt, service)

})

Given(/^Create quote for a buyer having quotable CW and non-quotable Flooring service offerings for (.+)$/, async function (service, dt) {

    await apiPage.quoteStatusUpdate_Fr_CW('quote/statusupdate', dt, service)

})

Given(/^Create quote for a buyer having CW_Flooring_LSO service offerings with the given attributes$/, async function (dt) {

    await apiPage.quoteStatusUpdate_Fr_CW_LS('quote/statusupdate', dt)

})

Given(/^validate quotability status for (.+) scenario with given attributes$/, async function (scene, dt) {

    await apiPage.quotabilityValidation('quote/QuotabilityValidation', dt, scene)

})

Given(/^Quote_ServiceOfferings api is called to receive service offerings for lot_grid (.+) of a buyer for which quote can be created$/, async function (Lot_GRID) {

    await apiPage.getQuoteServiceOfferings('quote/ServiceOfferings', Lot_GRID)
})

Given(/^CWDesign-AreaDetails api is called to get a list of all areas within a CW design (.+)$/, async function (designId) {

    await apiPage.CW_DesignAreaDetails('CWDesign/AreaDetails', designId)
})

Given(/^CWDesign-OptionalZones api is called to get a list of all DTOs for the area (.+)$/, async function (designAreaId) {

    await apiPage.CW_DesignOptionalZones('CWDesign/OptionalZones', designAreaId)
})

Given(/^CWDesign-OptionalZones api is called to validate no DTO is retured for the area (.+)$/, async function (designAreaId) {

    await apiPage.CW_DesignOptionalZones('CWDesign/OptionalZones', designAreaId)
})

Given(/^CWDesign-OptionalZones api is called to get a list of Alternate area DTOs for the area (.+)$/, async function (designAreaId) {

    await apiPage.CW_DesignOptionalZones('CWDesign/OptionalZones', designAreaId)
})

Given(/^CWDesign-OptionalZones api is called to get a list of mix of active and inactive DTOs for the area (.+)$/, async function (designAreaId) {

    await apiPage.CW_DesignOptionalZones('CWDesign/OptionalZones', designAreaId)

})

Given(/^CWDesign-AddOptionalArea api is called to Add an Optional_Area_Id (.+) to a CW design_Id (.+)$/, async function (areaId, designId) {

    await apiPage.CW_DesignAddOptionalArea('CWDesign/AddOptionalArea', areaId, designId)

})

Given(/^CWDesign-RemoveOptionalArea api is called to remove an Optional_Area_Id (.+) to a CW design_Id (.+)$/, async function (areaId, designId) {

    await apiPage.CW_DesignRemoveOptionalArea('CWDesign/RemoveOptionalArea', areaId, designId)

})

Given(/^create a new CW design for an existing buyer using hds api with the given attributes$/, async function (dt) {

    await apiPage.CW_DesignCreate('CWDesign/create', dt)

})

Given(/^HDS flooringdesign-ProductCategories API called to get Additional Items$/, async function () {

    await apiPage.flooringdesign_ProductCategories('flooringdesign/ProductCategories')

})
Given(/^CWDesign-AltAreas-update API called to select (.+) Alternate area (.+) to the design (.+)$/, async function (isSelected, groupHistoryId, designId) {

    await apiPage.CW_DesignAltAreasUpdate('CWDesign/AltAreas/update', isSelected, groupHistoryId, designId)

})

Given(/^Floorplan-reversible api is called to get reversible status for a floorplan (.+) which is "([^"]*)?"$/, async function (floorGRID, isReversible) {

    await apiPage.floorplan_reversible('floorplan/reversible', floorGRID, isReversible)

})

Given(/^buyer-reverse-plan API is called to turn the Reverse-Plan flag (.+) for the buyer with lot_grid (.+)$/, async function (reversePlanFlag, lotGrid) {
    const expectedError = true;
    await apiPage.buyer_reversePlan('buyer/reverse-plan', lotGrid, reversePlanFlag, expectedError)

})

Given(/^cwdesign-crossrounding get the list of areas and their state in regards to crossrounding for the design_id (.+)$/, async function (designId) {

    await apiPage.cwdesign_getCrossrounding('cwdesign/crossrounding', designId)

})
Given(/^cwdesign-crossrounding get the list of areas and their crossrounding state for the design_id (.+)$/, async function (designId) {
    await apiPage.cwdesign_undoCrossrounding('cwdesign/undocrossrounding', designId)
    await apiPage.cwdesign_getCrossrounding('cwdesign/crossrounding', designId)

})


Given(/^cwdesign-applycrossrounding api to apply crossrounding for a design (.+) which has "([^"]*)?" cross-roundable areas$/, async function (designId, areas) {

    await apiPage.cwdesign_applyCrossrounding('cwdesign/applycrossrounding', designId, areas)

})

Given(/^cwdesign-undocrossrounding api to apply crossrounding for a design (.+)$/, async function (designId) {

    await apiPage.cwdesign_undoCrossrounding('cwdesign/undocrossrounding', designId)

})

Given(/^journal api returns all the journal entries for the job_id (.+)$/, async function (jobId) {

    await apiPage.getJournal('journal', jobId)

})


Given(/^FlooringDesign_adjustment api is called to add a new Adjustment to the room (.+) of a Flooring_Design (.+)$/, async function (roomGrid, designId) {

    await apiPage.flooringDesign_adjustment('flooringDesign/adjustment', designId, roomGrid)

})


Given(/^FlooringDesign_adjustment api is called to modify an Adjustment (.+) to a room (.+) of a Flooring_Design (.+)$/, async function (adjustmentid, roomGrid, designId) {

    await apiPage.flooringDesign_adjustment('flooringDesign/adjustment', designId, roomGrid, adjustmentid)

})


Given(/^(.+) api is called to get the Adjustments applied to a Design_Id (.+)$/, async function (adjustments, designId) {

    if (adjustments === "CWDesign_adjustments")
        await apiPage.design_adjustments('cwdesign/adjustments', designId, true)
    else
        await apiPage.design_adjustments('flooringDesign/adjustments', designId, false)

})

Given(/^make a call to CW_Design api to add a new design to a buyer with the given attributes$/, async function (dt) {

    await jApiPage.CW_addDesign('cw/design', dt)

})

// Given(/^make a call to CW_Design api to add a CW design to a buyer with sourceDesignId (.+)$/, async function (sourceDesignId) {

//     await jApiPage.CW_addDesign('cw/design', sourceDesignId)

// })


Given(/^get metadata of cw_design_sourceDesignId (.+)$/, async function (sourceDesignId) {

    await jApiPage.CW_getDesignMetadata('cw/design', sourceDesignId)

})


Given(/^get the details of a community (.+)$/, async function (commGrid) {

    await jApiPage.getCommunity('community', commGrid)

})

Given(/^get subscriber of a region (.+)$/, async function (param) {

    await jApiPage.getSubscribers('subscribers', param)

})

Given(/^get details of a community (.+) in a subscriber (.+)$/, async function (communityName, subscriberName) {

    await jApiPage.searchCommunity('search', communityName, subscriberName)

})

Given(/^attempt to get details of a community (.+) with less than 3 charactors in the communityName for a subscriber (.+)$/, async function (communityName, subscriberName) {
    const checkChars = true
    await jApiPage.searchCommunity('search', communityName, subscriberName, checkChars)

})

Given(/^get the list of the regions$/, async function () {

    await jApiPage.getRegions('regions')

})

Given(/^get the details of a floorplan (.+)$/, async function (flrGrid) {

    await jApiPage.getFloorplan('floorplan', flrGrid)

})

Given(/^get a CW design details for a cw design_id (.+)$/, async function (designId) {

    await jApiPage.CW_getDesign('cw/design', designId)

})

Given(/^make a call to CW_UpdateDesign api to update a CW design (.+) with designRoomId (.+) and installedMethod (.+)$/, async function (design_id, designRoomId, installedMethod) {
    ////{{HDS_API_URL}}/hds/api/v1/cw/design/{{designId}}
    await jApiPage.CW_updateDesign('cw/design', design_id, designRoomId, installedMethod)

})

Given(/^make a call to flooring-scenario_prospect api with given attributes$/, async function (dt) {

    await jApiPage.addScenarioProspect('flooring-scenario/prospect', dt)

})

Given(/^make a call to scenario api with given attributes to add a scenario$/, async function (dt) {

    await jApiPage.addScenario('scenario', dt)

})

Given(/^make a call to scenario api modify a scenario with given attributes$/, async function (dt) {

    await jApiPage.updateScenario('scenario', dt)

})

Given(/^make a call to scenario-rooms api to modify a room (.+) for scenario (.+) and installMethod (.+)$/, async function (roomId, scenarioId, installMethod) {

    await jApiPage.updateScenarioRooms('scenario', roomId, scenarioId, installMethod)

})

Given(/^make a call to scenario api to Delete a scenario$/, async function (dt) {

    await jApiPage.deleteScenario('scenario', dt)

})
Given(/^make a request to Lot api to create a new lot for a community$/, async function (dt) {

    await jApiPage.createLot('lot', dt)

})
Given(/^make a request to Lot api to modify the lot$/, async function (dt) {

    await jApiPage.modifyLot('lot', dt)

})

Given(/^make a request to User api to create a new buyer on the lot$/, async function (dt) {

    await jApiPage.createBuyer('user', dt)

})

Given(/^make a request to flooring-scenario api to create a new flooring-scenario for the buyer$/, async function (dt) {

    await jApiPage.createFlooringScenario('user/flooring-scenario', dt)

})

Given(/^make a request to cw-design-scenario api to create a new CW-scenario for the buyer$/, async function (dt) {

    await jApiPage.createCWScenario('user/cw-design-scenario', dt)

})

Given(/^make a request to user_buyerEmail_design-scenario api to get details of the design-scenario for the buyer$/, async function (dt) {

    await jApiPage.getUserDesignScenario('design-scenario', dt)

})

Given(/^get Scenario Price of scenarioId (.+)$/, async function (scenarioId) {

    await jApiPage.geScenarioPrice('price', scenarioId)

})

Given(/^get scenario-install-methods of scenarioId (.+)$/, async function (scenarioId) {

    await jApiPage.getScenarioInstallMethods('install-methods', scenarioId)

})

Given(/^get Scenario Rooms of scenarioId (.+)$/, async function (scenarioId) {

    await jApiPage.getScenarioRooms('rooms', scenarioId)

})

Given(/^get Scenario diagrams of scenarioId (.+)$/, async function (scenarioId) {

    await jApiPage.getScenarioDiagrams('diagrams', scenarioId)

})

Given(/^get diagrams of an area of a floorplan (.+)$/, async function (fp_grid) {

    await jApiPage.floorplan_diagrams('diagram/flooring/floorplan-diagrams', fp_grid)

})

Given(/^get diagram details of an area for a FloorplanDiagramID (.+) and RoomGraphID (.+)$/, async function (FloorplanDiagramID, RoomGraphID) {

    await jApiPage.floorplan_diagram0Details('diagram/flooring/floorplan-diagram', FloorplanDiagramID, RoomGraphID)

})


Given(/^call (.+) CopyScenario api to copy a (.+) Design Scenario from source to target_scenario$/, async function (service, flr, dt) {
    if (service == "flooringdesign")
        await apiPage.copyFlooringDesignScenario('flooringdesign/CopyScenario', dt)
    else
        await apiPage.copyCWdesignScenario('cwdesign/CopyScenario', dt)

})

Given(/^call (.+) CopyScenario api to validate-only copy a Design Scenario$/, async function (service, dt) {
    if (service == "flooringdesign")
        await apiPage.copyFlooringDesignScenario('flooringdesign/CopyScenario', dt)
    else
        await apiPage.copyCWdesignScenario('cwdesign/CopyScenario', dt)

})

Given(/^CWDesign Extras api is called to get the details of a Design_Area (.+)$/, async function (designExtraId) {

    await apiPage.getCWDesignExtras('CWDesign/DesignExtras', designExtraId)

})

Given(/^CWDesign Extras api is called to (.+) a Design_Area for the scenarioID$/, async function (isSelected, dt) {

    await apiPage.saveCWDesignExtra('CWDesign/DesignExtras', dt)

})

Given(/^CWDesign Extras api is called to (.+) Design_Areas for the scenarioID$/, async function (isSelected, dt) {

    await apiPage.saveCWDesignExtra('CWDesign/DesignExtras', dt)

})

Given(/^get flooring design adjustment reasons using flooringDesign-adjustmentReasons api$/, async function () {

    await apiPage.getflooringDesign_adjustmentReasons('flooringdesign/adjustmentReasons')

})

Given(/^call the flooringDesign-adjustmentReasons api to get flooring design adjustment reasons$/, async function () {

    await jApiPage.get_flooringDesign_adjustmentReasons('flooring/flooringdesign/adjustmentreasons')

})

Given(/^call the flooringDesign-adjustment api to get flooring design adjustments for a designId (.+)$/, async function (designId) {

    await jApiPage.get_flooringDesign_adjustments('flooring/flooringdesign/adjustments', designId)

})

Given(/^create an adjustment for a product of a room in the flooring design with given attributes$/, async function (dt) {

    await jApiPage.post_flooringDesign_adjustments('flooring/flooringdesign/adjustments', dt)

})

Given(/^modify the amount of an adjustment of a room in the flooring design with given attributes$/, async function (dt) {

    await jApiPage.post_flooringDesign_adjustments('flooring/flooringdesign/adjustments', dt)

})

Given(/^call the flooringDesign-adjustments api to delete an adjustment of a room$/, async function (dt) {

    await jApiPage.del_flooringDesign_adjustment('flooring/flooringdesign/adjustment', dt)

})

Given(/^call the flooring_product-categories api to get product-categories$/, async function () {

    await jApiPage.get_flooring_product_categories('flooring/product-categories')

})

Given(/^call the flooring_additional-items api to get additional-items applied to the design_id (.+)$/, async function (design_id) {

    await apiPage.getflooring_additional_items('flooringdesign/additionalItems', design_id)

})

Given(/^call the flooring_additional-items api to get additional-items for the design_id (.+)$/, async function (design_id) {

    await jApiPage.get_flooring_additional_items('flooring/additional-items', design_id)

})

Given(/^(.+) an additional-item of a room in the flooring design with given attributes$/, async function (action, dt) {

    await jApiPage.post_flooring_additional_items('flooring/additional-items', dt)

})

Given(/^call the flooring_additional-item api to delete an additional-item of a room$/, async function (dt) {

    await jApiPage.del_flooring_additional_item('flooring/additional-item', dt)

})


Given(/^an adjustment of a room is deleted using flooringDesign-adjustment api$/, async function (dt) {

    await apiPage.flooringDesign_del_adjustment('flooringdesign/adjustment', dt)

})