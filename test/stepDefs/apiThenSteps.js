import { Then } from "@cucumber/cucumber";
import { consoleLog } from "../helpers/customcommands";
import apiPage from "../pageobjects/hds.api";


Then(/^the api response status is success-200$/, async function () {
await apiPage.validateAapiResponseStatus()
  // 
})
