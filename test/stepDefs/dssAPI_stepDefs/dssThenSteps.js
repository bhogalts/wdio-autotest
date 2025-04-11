import { Then } from "@cucumber/cucumber";
import dss_api from "../../pageObjects/dssAPI_pageObjects/dss.api.js";

Then(/^retrieve the material details using Get-Material Api and validate the Post-Material api operation for the materialNumber (.+)$/, async function (materialNumber) {

  await dss_api.validateMaterial("material", materialNumber)

})
