import { Then } from "@cucumber/cucumber";
import apiPage from "../pageobjects/hds.api";


Then(/^the (.+) api response status is success-200$/, async function (api) {
  await apiPage.validateAapiResponseStatus(api)
  // 
})

Then(/^initialize common params for api tests$/, async function (dt) {
  try {
    await apiPage.initializeParams(dt)
  } catch (error) {
    consoleError(error)
  }
})