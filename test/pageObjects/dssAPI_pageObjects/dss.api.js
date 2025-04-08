import { consoleError, consoleLog, expectNotToBeNullorEmpty, expectResponseTimeToBeLessThanX, expectToBeGreaterThanZero, expectToContainTextFF, getSharedStore, markAPITestFailed, markAPITestPassed, setSharedStore } from '../../helpers/customCommands.js';
import axios from 'axios';
import { stringify } from 'flatted';
// import fs from 'fs';
import path from 'path';
import data from "../../utility/appData.js";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
//const __dirname = path.dirname(__filename);

const envUrl = new data().getUrl();

////AXIOS GLOBALS
axios.defaults.headers.common['Content-Type'] = 'application/json';
axios.defaults.headers.common['Accept'] = 'application/json';

class APIException extends Error {
    constructor(message) {
        super(message);
        this.name = "API_response_status";
    }
}

class DSSAPI {

    async postMaterial(endPoint, dt) {
        try {
            const rows = dt.hashes();

            consoleLog("post endpoint: " + envUrl.apiBaseUrl + endPoint);
            const startTime = Date.now();

            const materialSource = rows[0].materialSource;
            const materialNumber = rows[0].materialNumber;
            const Contract = rows[0].Contract;
            const Cut_Cost = rows[0].Cut_Cost;
            const Contract_Valid_To = rows[0].Contract_Valid_To;

            const response = await axios.post(envUrl.apiBaseUrl + endPoint,
                [{
                    "materialSource": materialSource,
                    "materialNumber": materialNumber,
                    "materialData": {
                        "Record_ID": rows[0].Record_ID,  // 53460944,
                        "Material_Number": rows[0].Material_Number,  // "10620746",
                        "Branch": rows[0].Branch, //"3003",
                        "Builder_Code": null,
                        "Contract": Contract, //"4600020475",
                        "Vendor": rows[0].Vendor, // "10854",
                        "Purchasing_Doc_Type": rows[0].Purchasing_Doc_Type, ///"ILG Vnd Price List",
                        "Purchasing_Group": rows[0].Purchasing_Group, //"TX Tile",
                        "Reference": null,
                        "Cost": rows[0].Cost, /// 0.0000,
                        "Cut_Cost": Cut_Cost, /// 1.5100,
                        "Scale_Quantity": rows[0].Scale_Quantity, /// 0.00,
                        "Market_Cost": rows[0].Market_Cost, /// 1.6600,
                        "Freight_Cost": rows[0].Freight_Cost, /// 0.0000,
                        "Contract_Valid_From": rows[0].Contract_Valid_From, /// "2024-08-16",
                        "Contract_Valid_To": Contract_Valid_To, /// "9999-12-31",
                        "Deletion_Flag": null,
                        "Change_Date": null,
                        "Change_Time": rows[0].Change_Time, ///"000000",
                        "erp_ReceivedDate": "2025-04-04T14:07:45.553Z", /// dataenow
                        "erp_ProcessedDate": "2025-04-04T14:08:26.116Z",
                        "erp_ProcessedStatus": rows[0].erp_ProcessedStatus, ///"UPD",
                        "erp_Comment": null,
                        "Drop_Eff_Date": null
                    }
                }],
            );

            const resTime = Date.now() - startTime;

            consoleError(endPoint + " api | response.data: " + JSON.stringify(response.data))
            consoleLog("respomse.id: " + response.data[0].id);
            consoleLog("respomse.materialNumber: " + response.data[0].materialNumber);

            if (response.status == 201) {
                await this.assertResponse(response, resTime)
                await markAPITestPassed(endPoint + " api POST response data: " + JSON.stringify(response.data[0]));
                await expectNotToBeNullorEmpty(JSON.stringify(response.data[0].id))

                await setSharedStore("material_id_res", response.data[0].id);
                await setSharedStore("materialNumber_res", response.data[0].materialNumber);
                await setSharedStore("materialSource_res", materialSource);
                await setSharedStore("materialContract_res", Contract);
            }
        }
        catch (error) {
            consoleError("Error response status: " + stringify(error.response));
            await markAPITestFailed(endPoint + " api response message: " + stringify(error.response));
            throw new APIException("API error: " + error);
        }
    }

    async getMaterial(endPoint, materialNumber) {

        consoleLog("endpoint: " + envUrl.apiBaseUrl + endPoint + "/" + materialNumber);

        const startTime = Date.now();
        const response = await axios.get(envUrl.apiBaseUrl + endPoint + "/" + materialNumber);
        const resTime = Date.now() - startTime

        // consoleLog(endPoint + " api | GET response.data: " + stringify(response));
        if (response.data)
            consoleError(endPoint + " api | GET response.data: " + JSON.stringify(response.data))

        if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await markAPITestPassed(endPoint + " api GET response: " + JSON.stringify(response.data));
        }

    }

    async validateMaterial(endPoint, materialNumber) {

        consoleLog("endpoint: " + envUrl.apiBaseUrl + endPoint + "/" + materialNumber);

        const startTime = Date.now();
        const response = await axios.get(envUrl.apiBaseUrl + endPoint + "/" + materialNumber);
        const resTime = Date.now() - startTime

        // consoleLog(endPoint + " api | response.data: " + stringify(response));
        if (response.data)
            consoleError(endPoint + " api | response data: " + JSON.stringify(response.data))

        if (response.status == 200) {
            await this.assertResponse(response, resTime)

            await expectToContainTextFF(JSON.stringify(response.data), await getSharedStore("material_id_res"))
            await expectToContainTextFF(JSON.stringify(response.data.materials[0].materialNumber), await getSharedStore("materialNumber_res"))
            await expectToBeGreaterThanZero(parseInt(JSON.stringify(response.data.totalRecords)), "totalRecords")
            
            await markAPITestPassed(endPoint + " api GET response data: " + JSON.stringify(response.data));
        }

    }


    async assertResponse(response, resTime) {
        await markAPITestPassed("response status: " + response.status, "", 'passed');
        await setSharedStore("apiResponseStatus", response.status);
        await setSharedStore("apiResponseTime", resTime);
        await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed());
    }
}
export default new DSSAPI();