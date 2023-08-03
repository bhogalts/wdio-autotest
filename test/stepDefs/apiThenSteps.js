import { Then } from "@cucumber/cucumber";
import apiPage from "../pageobjects/hds.api";


Then(/^the (.+) api returns a success status-(.+)$/, async function (api, status) {
  await apiPage.validateApiResponseStatus(api, status)
  // 
})

Then(/^the (.+) api returns a success status-200 for (.+)$/, async function (api, str) {
  await apiPage.validateApiResponseStatus(api)
  // 
})

Then(/^initialize common params for api tests$/, async function (dt) {
  await apiPage.initializeParams(dt)
})

Then(/^the buyer api returns an error message$/, async function () {
  await apiPage.validateApiErrorResponse('another active job')
})

Then(/^the buyer api returns an error message for Community Not Ready for Buyers$/, async function () {
  await apiPage.validateApiErrorResponse("NOT READY for users")
})
