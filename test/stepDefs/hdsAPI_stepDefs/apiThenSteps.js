import { Then } from "@cucumber/cucumber";
import apiPage from "../../pageObjects/hdsAPI_pageObjects/hds.api.js";
import jApiPage from "../../pageObjects/javaAPI_pageObjects/hdsJava.api.js";

Then(/^(.+) api returns a response status ([\d+g]+)$/, async function (api, status) {
  await apiPage.validateApiResponseStatus(api, status)
})

Then(/^(.+) api responded with a status of ([\d+g]+) for (.+)$/, async function (api, status, grid) {
  await apiPage.expectedAPIResponseStatus(api, status, grid)
})

Then(/^the (.+) API returns response status ([\d+g]+) to (.+)$/, async function (api, status, str) {
  await apiPage.validateApiResponseStatus(api, status)
})

Then(/^(.+) api returns response status of ([\d+g]+) for (.+)$/, async function (api, status, str) {
  await apiPage.validateApiResponseStatus(api, status)
})

Then(/^the (.+) API returns a response status ([\d+g]+) to (.+)$/, async function (api, status, pid) {
  await apiPage.validateApiResponseStatus(api, status)
})

Then(/^(.+) API returns a success status ([\d+g]+) to (.+)$/, async function (api, status, action) {
  await apiPage.validateApiResponseStatus(api, status)
})

Then(/^(.+) API returns a response status ([\d+g]+)$/, async function (api, status) {
  await apiPage.validateApiResponseStatus(api, status)
})

Then(/^the (.+) api returns a response status ([\d+g]+) to (.+)$/, async function (api, status, str) {
  await apiPage.validateApiResponseStatus(api, status)
})

Then(/^the (.+) api returns a response status ([\d+g]+) for (.+)$/, async function (api, status, str) {
  await apiPage.validateApiResponseStatus(api, status)
})

Then(/^validate the design (.+) having groupHistoryId (.+) is set to (.+)$/, async function (designId, groupHistoryId, isSelected) {
  await apiPage.selectAltArea(designId, groupHistoryId, isSelected)
})

Then(/^initialize common params for api tests$/, async function (dt) {
  await apiPage.initializeParams(dt)
})

Then(/^the buyer api returns an error message$/, async function () {
  await apiPage.validateApiErrorResponse('active job')
})

Then(/^the buyer is not created and api returns an error message$/, async function () {
  await apiPage.validateApiErrorResponse('active job')
})

Then(/^the buyer api returns an error message for Community Not Ready for Buyers$/, async function () {
  await apiPage.validateApiErrorResponse("NOT READY")
})

Then(/^validate areas are not crossrounded for the design_id (.+)$/, async function (designId) {

  const crossroundStr = await apiPage.cwdesign_getCrossrounding('cwdesign/crossrounding', designId)

  await apiPage.validateResData(crossroundStr, `"canApplyCrossRounding":false`)

})

Then(/^validate crossrounding is applied for the design_id (.+)$/, async function (designId) {

  const crossroundStr = await apiPage.cwdesign_getCrossrounding('cwdesign/crossrounding', designId)

  await apiPage.validateResData(crossroundStr, `"canApplyCrossRounding":false`)

})

Then(/^a pause is given to get token_api call completed$/, async function () {
  await new Promise(resolve => setTimeout(resolve, 10000)) /// delay for 7 sec given for avoid cuncurrent call
})

Then(/^validate CW design details for the cw design_id (.+)$/, async function (design_id) {
  await jApiPage.CW_getDesign('cw/design', design_id)
})

Then(/^validate CW design details for the cw design_id (.+) having areaUpgradeAmount (.+)$/, async function (design_id, areaUpgradeAmount) {
  await jApiPage.CW_getDesign('cw/design', design_id, areaUpgradeAmount)
})

Then(/^make a request to user_buyerEmail_design-scenario api to get details of the design-scenario$/, async function (dt) {
  await jApiPage.getUserDesignScenario('design-scenario', dt)

})

Then(/^validate scenario Rooms of scenarioId (.+)$/, async function (scenarioId) {

  await jApiPage.getScenarioRooms('rooms', scenarioId)

})

Then(/^validate the details of the new CW-design$/, async function () {

  await jApiPage.CW_validateCWdesign('cw/design')

})

Then(/^the Job_updateCosts API is run to update the cost of CW scenario (.+) with current product cost$/, async function (scneId) {

  await apiPage.Job_updadeCosts("Job/updateCosts", scneId)
})

Then(/^CWDesign Extras api is called to validate if Design_Area (.+) is (.+)ed$/, async function (DesignAreaId, isSelected, dt) {

  await apiPage.validateGetCWDesignExtras('CWDesign/DesignExtras', DesignAreaId, dt)

})

Then(/^validate the flooring design adjustments of the designId (.+) for the amount (.+)$/, async function (designId, amt) {

  await jApiPage.get_flooringDesign_adjustments('flooring/flooringdesign/adjustments', designId, amt)

})

Then(/^validate the adjustment (.+) is deleted from FlooringDesign_adjustments list for the Design_Id (.+)$/, async function (adjustmentId, designId) {

  await apiPage.design_adjustments('flooringDesign/adjustments', designId, false, adjustmentId)

})


