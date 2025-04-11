import { Given } from "@cucumber/cucumber";
import dss_api from "../../pageObjects/dssAPI_pageObjects/dss.api"


Given(/^make a POST request to the Material api with the given payload data$/, async function (dt) {

        await dss_api.postMaterial("material", dt);

})

Given(/^make a GET request to the Material api to get details of the materialNumber (.+)$/, async function (materialNumber) {

        await dss_api.getMaterial("material", materialNumber)
})
