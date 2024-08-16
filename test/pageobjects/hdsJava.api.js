import { config } from '../../wdio.conf';
import { consoleError, consoleLog, expectResponseTimeToBeLessThanX, expectToContainText, expectToContainTextFF, getDateCurrent, getSharedStore, markAPITestFailed, markAPITestPassed, markTestFailed, randomNum, randomText, setSharedStore } from '../helpers/customcommands';
const axios = require('axios')
const fs = require('fs')
const path = require('path')
import authJConfig from '../data/api/hdsJ_API.json';
import data from "../../test/utility/appData";
const envUrl = new data().getUrl()

const jwt = require('jsonwebtoken');
const { stringify } = require('flatted');

////AXIOS GLOBALS
axios.defaults.headers.common['Content-Type'] = 'application/json'
axios.defaults.headers.common['connection'] = 'keep-alive'

// class JAPIException extends Error {
//    constructor(message) {
//       super(message);
//       this.name = "JAPI_error";
//    }
// }

class Axiosj_API {

   async checkJaccessToken(url = "auth/check") {
      //{{HDS_API_URL}}/hds/api/v1/auth/check
      const startTime = Date.now();
      try {
         const response = await axios.get(envUrl.apiBaseUrl + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed(url + " api response.status " + response.status)
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.statusText: " + stringify(error.statusText))

         throw new Error(stringify(error))
      }
   }

   async validateJAPIToken() {
      let jsonDoc = "";

      //if (process.env === "HDSJAVADEV")
      jsonDoc = path.join(__dirname, '../data/api/hdsJ_API.json');
      // else
      //    jsonDoc = path.join(__dirname, '../data/api/hdsJ_API_UAT.json');


      return this.jsonReader(jsonDoc, async (err, fileData) => {

         let currentime = parseInt(new Date().getTime() / 1000);

         consoleLog("currentime: " + currentime + " fileData.expires_in: " + parseInt(fileData.expires_in))

         if (err) {
            consoleLog(err);
         } else {
            // let authTokenExpirationTime = 7140 ///119*60  //29*60 1740;  // 29 min- 30min - - 1 min
            // in sec // 1679402757
            if (currentime > (parseInt(fileData.tokenGenetrateTime) + parseInt(fileData.expires_in))) {
               await this.createJaccessToken("auth/token")

            } else {
               consoleLog("JAPI_token_Not_Expired");
               await markAPITestPassed("JAPI_auth_Jtoken_is_valid");
               return await setSharedStore("apiResponseStatus", 199)   /// 199 dummy status
            }

         }
      })
   }

   //       curl --location 'https://dev-hdsapi.interiorlogicgroup.com/hds/api/v1/auth/token' \
   // --header 'Content-Type: application/json' \
   // --data '{"assertion":"{{jwtSigned}}"}'

   async createJaccessToken(url = "auth/token") {
      try {
         await this.createJToken()
         consoleError("api endpoint: " + envUrl.apiBaseUrl + url + " | stored_jwt: " + await getSharedStore("auth_Jtoken"));
         const startTime = Date.now();
         let response = await axios.post(envUrl.apiBaseUrl + url, {
            //  grant_type: apiToken.grant_type, //"urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: await getSharedStore("auth_Jtoken")
         })
         const resTime = Date.now() - startTime;

         if (parseInt(response.status) == 200) {
            await markAPITestPassed(url + " api response.status " + response.status)

            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
         }
      } catch (error) {
         consoleError("108L: " + stringify(error))

      }
   }

   async createJToken() {
      try {

         /// create JWT
         const token = this.createJWT()

         //consoleError("J_token: " + token)
         if (token) {
            await markAPITestPassed("HDS_Java_API JWT created")

            this.jsonDocfn(token)
         } else {
            await markTestFailed("token undefined")
         }
         // if (parseInt(response.status) == 200) {
         //    this.jsonDocfn(response);
         // } else {
         //    return response.status; /// non-200 
         // }

      } catch (error) {
         consoleError(stringify(error))
      }
   }

   jsonDocfn(response) {

      let jsonDoc;

      jsonDoc = path.join(__dirname, '../data/api/hdsJ_API.json');

      consoleLog('114L jsondoc: ' + jsonDoc);

      this.jsonReader(jsonDoc, async (err, fileData) => {
         if (err) {
            consoleError(err);
         } else {
            if (response) {
               fileData.authToken = response;
               authJConfig.authToken = response; /// required 

               await setSharedStore("auth_Jtoken", authJConfig.authToken)

               consoleLog("jsonDocfn authConfig.slice(-12)--- " + (authJConfig.authToken).slice(-12));
            }

            fileData.tokenGenetrateTime = parseInt((new Date().getTime() / 1000)); // in sec

            fs.writeFile(jsonDoc, JSON.stringify(fileData, null, 2), (err) => {
               if (err)
                  consoleError(err);
               else {
                  consoleLog("writeFile hdsJ_API.json done");
               }
            });
         }
      });
   }

   createJWT() {
      // JWT generation code 
      const clientId = authJConfig.clientId;
      const clientSecret = authJConfig.clientSecret;
      const issuer = authJConfig.issuer;
      const hdsApiUrl = authJConfig.hdsJapiUrl;

      // Set headers for JWT
      // const header = {
      //    'typ': 'JWT',
      //    'alg': 'HS256'
      // };

      // Prepare timestamp in seconds
      const currentTimestamp = Math.floor(Date.now() / 1000)

      const data = {
         // see https://jwt.io/introduction
         'typ': 'JWT',
         'sub': clientId,
         'iss': issuer,
         'aud': hdsApiUrl,
         'iat': currentTimestamp,
         'exp': currentTimestamp + authJConfig.expires_in, // expiry time is 300 seconds from time of creation

      }

      return jwt.sign(data, clientSecret, { algorithm: 'HS256' })
   }

   jsonReader(filePath, cback) {
      consoleLog("jsonReader filePath --- " + filePath)
      fs.readFile(filePath, 'utf-8', (err, fileData) => {
         if (err) {
            return cback && cback(err)
         }
         try {
            const obj = JSON.parse(fileData);
            return cback && cback(null, obj);
         } catch (error) {
            return cback && cback(err)
         }
      })
   }

   async CW_getDesignMetadata(url, srcDesignId) {
      //{{HDS_API_URL}}/hds/api/v1/cw/design/{{sourceDesignId}}/metadata?designExternalId=toll
      try {
         const startTime = Date.now();
         const response = await axios.get(envUrl.apiBaseUrl + url + "/" + srcDesignId + "/metadata?designExternalId=toll", {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            //consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }
      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         //consoleError("error.response.data: " + stringify(error.response.data))

         throw new Error(stringify(error))

      }
   }

   async CW_validateCWdesign() {
      try {
         if (parseInt(await getSharedStore("newCWdesignId")))
            await this.CW_getDesign("cw/design", await getSharedStore("newCWdesignId"))
         else
            consoleLog("L243 invalid CWdesignId")
      } catch (error) {
         consoleError(error)

      }
   }

   async CW_getDesign(url = "cw/design", designId, areaUpgradeAmount = '') {

      //const rows = dt.hashes()
      //   {{HDS_API_URL}}/hds/api/v1/cw/design/{{designId}}
      try {
         const startTime = Date.now();
         const response = await axios.get(envUrl.apiBaseUrl + url + "/" + designId, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
         }
      }
      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         throw new Error(stringify(error))
      }
   }

   async CW_addDesign(url = 'cw/design', dt) {

      try {
         const startTime = Date.now();

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const response = await axios.post(envUrl.apiBaseUrl + url, {
            "userEmail": rows[0].userEmail,
            "designName": rows[0].designName,
            "sourceDesignId": rows[0].sourceDesignId
         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            //consoleError("response: " + stringify(response))

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + response.status + " " + JSON.stringify(response.data))

            await setSharedStore("newCWdesignId", (response.data)["designId"])
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error.response.status))
         // consoleError("res.config: " + stringify(error.response.config))

         consoleError("error.response.data: " + stringify(error.response.data))
         await setSharedStore("apiResponseStatus", error.response.status)

         throw new Error(stringify(error))

      }
   }

   async CW_updateDesign(url, designId, designRoomId, installedMethod) {
      try {
         const startTime = Date.now();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const response = await axios.put(envUrl.apiBaseUrl + url + "/" + designId,
            {
               "designID": designId, //99920,
               "rooms": [{
                  "roomID": "927417",
                  "areas": [{
                     "designAreaID": 113642,
                     "areaID": 1195632,
                     "designAreaName": "KITCHEN COUNTERTOP & BACKSPLASH",
                     "areaUpgradeAmount": 242,
                     "groutUpgradeInstallMethod": "PIM00017",
                     "patternID": "PAT01740",
                     "zones": [{
                        "zoneID": "ZN000001",
                        "zoneName": "Trim",
                        "globalProductID": null,
                        "edgeDetailID": null,
                        "selectedInstallMethods": null,
                        "IsDesignElementWidthRequired": "false",
                        "inchesDesignElementWidth": null,
                        "IsDesignElementLengthRequired": "false",
                        "inchesDesignElementLength": null,
                        "isDesignElementWidthRequired": false,
                        "isDesignElementLengthRequired": false
                     }, {
                        "zoneID": "ZN100400",
                        "zoneName": "Zone 400 C-Top",
                        "globalProductID": null,
                        "edgeDetailID": null,
                        "selectedInstallMethods": null,
                        "IsDesignElementWidthRequired": "false",
                        "inchesDesignElementWidth": null,
                        "IsDesignElementLengthRequired": "false",
                        "inchesDesignElementLength": null,
                        "isDesignElementWidthRequired": false,
                        "isDesignElementLengthRequired": false
                     }, {
                        "zoneID": "ZN100407",
                        "zoneName": "Zone 407 Full Backsplash",
                        "globalProductID": "376CAF79-D2B5-4787-BFDF-940547714B5E",
                        "edgeDetailID": null,
                        "selectedInstallMethods":
                           [
                              installedMethod, //"PIM00033",
                              "PIM00087"
                           ],
                        "IsDesignElementWidthRequired": "false",
                        "inchesDesignElementWidth": null,
                        "IsDesignElementLengthRequired": "false",
                        "inchesDesignElementLength": null,
                        "isDesignElementWidthRequired": false,
                        "isDesignElementLengthRequired": false
                     }
                     ]
                  }]
               }]
            }

            ,
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            //consoleError("response: " + stringify(response))

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + response.status)
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error))
         //         consoleError("res.config: " + stringify(error.response.config))

         consoleError("error.response.data: " + stringify(error.response.data))
         await setSharedStore("apiResponseStatus", error.response.status)

         throw new Error(stringify(error))

      }
   }

   async getauthorizeToken() {

      let authorizationToken = '';

      //consoleLog('get authConfig.authToken.slice(-12): ' + (authJConfig.authToken).slice(-12))

      if (await getSharedStore("auth_Jtoken"))
         authorizationToken = await getSharedStore("auth_Jtoken")
      else
         authorizationToken = authJConfig.authToken;

      consoleLog("authorizationToken returned: " + authorizationToken.slice(-12))

      return "Bearer " + authorizationToken;  /// "Bearer" requred
   }

   async callPost(url, payloadJson) {

      const callConfig = {
         headers: {
            Authorization: await this.getauthorizeToken()
         }
      };
      consoleLog("api endpoint: " + url);

      const response = await axios.post(config.v2apiEndPoint + url, {
         payloadJson
      },
         callConfig
      );
      return response;
   }

   async addScenarioProspect(url, dt) {
      try {

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const randTxt = randomNum()
         const scenarioName = rows[0].scenarioName + '-' + randTxt;

         const startTime = Date.now();
         const response = await axios.post(envUrl.apiBaseUrl + url, {
            "builderReference": rows[0].builderReference, // Toll Brothers
            "builderRegionReference": rows[0].builderRegionReference, // NVR
            "communityReferenceNumber": rows[0].communityReferenceNumber,
            "buyerReferenceNumber": rows[0].buyerReferenceNumber,  // 
            "scenarioName": scenarioName,
            "comment": scenarioName + new data().getComment2k()

         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.status == 200) {

            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            // consoleError("response: " + stringify(response))

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response statusText" + response.statusText)
         }
      }

      catch (error) {
         consoleError(url + " error: " + stringify(error))

         await setSharedStore("apiResponseStatus", error.status)
         throw new Error(stringify(error))

      }
   }

   async addScenario(url, dt) {
      try {
         const startTime = Date.now();

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         const userEmail = rows[0].userEmail

         const response = await axios.post(envUrl.apiBaseUrl + url, {
            "scenarioName": rows[0].scenarioName,
            "srcScenarioId": rows[0].srcScenarioId,
            "userEmail": userEmail,
            "doNotUseWHC": rows[0].doNotUseWHC,
            "comment": rows[0].scenarioName + new data().getComment2k()

         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            consoleError(url + " response - scenarioId : " + (response.data)["scenarioId"])

            await setSharedStore("buyerEmailID", userEmail)
            await setSharedStore("scenarioId", (response.data)["scenarioId"])
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + response.status + " " + (JSON.stringify(response.data)))
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error))

         await setSharedStore("apiResponseStatus", error.status)
         throw new Error(stringify(error))

      }
   }

   async updateScenario(url, dt) {
      try {
         const startTime = Date.now();

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const scenarioId = await getSharedStore("scenarioId") ? await getSharedStore("scenarioId") : rows[0].scenarioId;
         const userEmail = await getSharedStore("buyerEmailID") ? await getSharedStore("buyerEmailID") : rows[0].userEmail;

         const response = await axios.put(envUrl.apiBaseUrl + url + "/" + scenarioId, {
            "scenarioName": rows[0].scenarioName + randomNum(),
            "userEmail": userEmail
         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            //consoleError("response: " + stringify(response))

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error))

         await setSharedStore("apiResponseStatus", error.response.status)
         throw new Error(stringify(error))

      }
   }
   async updateScenarioRooms(url, roomId, scenarioId, installMethod) {
      try {
         const startTime = Date.now();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const comment = "MyComment edit_" + randomNum();

         const response = await axios.put(envUrl.apiBaseUrl + url + "/" + scenarioId + "/rooms",
            [
               {
                  "roomId": roomId,
                  "installMethods": [
                     installMethod, // "PIM00002",  PIM00028
                     "PIM00011"
                  ],
                  "selectedPadProductId": null,
                  "selectedGroutProductId": null,
                  "comment": installMethod + " modified PIM00002 tan-" + randomText(),
                  "productId": "FE89BEC4-90C2-4851-B08C-6BD9A4B656B8"
               }
            ]
            ,
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            //consoleError("response: " + stringify(response))

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + response.status)
         }
      }

      catch (error) {
         consoleError("error : " + JSON.stringify(error))

         await setSharedStore("apiResponseStatus", error.status)
         throw new Error(JSON.stringify(error.message))

      }
   }

   async createLot(url = "lot", dt) {

      const rows = dt.hashes()

      const lotNum = getDateCurrent() + randomNum(10000, 1000)
      const lotBuilderReferenceNumber = rows[0].lotBuilderReferenceNumber + lotNum;

      await this.lot(url, lotNum, lotBuilderReferenceNumber, rows);
   }

   async modifyLot(url = "lot", dt) {

      const rows = dt.hashes()

      const lotNum = await getSharedStore("lotNumber") ? await getSharedStore("lotNumber") : rows[0].lotNumber
      const lotBuilderReferenceNumber = await getSharedStore("lotBuilderRefNumber") ? await getSharedStore("lotBuilderRefNumber") : rows[0].lotBuilderReferenceNumber;

      consoleLog("623LlotNumber: " + await getSharedStore("lotNumber"))

      await this.lot(url, lotNum, lotBuilderReferenceNumber, rows);
   }

   async lot(url, lotNum, lotBuilderReferenceNumber, rows) {

      try {
         const startTime = Date.now();
         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const response = await axios.post(envUrl.apiBaseUrl + url, {
            "address": {
               "streetAddress": "23 Sierra Nevada Road",
               "city": "Mammoth Lakes",
               "state": "CA",
               "zipCode": "93546",
               "country": "USA"
            },
            "lotNumber": lotNum, // 1700479988
            "lotBuilderReferenceNumber": lotBuilderReferenceNumber, // WBPEUP01700479988
            "communityLotTypeID": 6,
            "communityBuilderReferenceNumber": rows[0].communityBuilderReferenceNumber, //"64690000",
            "globalBuilderReference": rows[0].globalBuilderReference, //"Toll Brothers",
            "globalBuilderRegion": rows[0].globalBuilderRegion, //"NVR"
            "disable": rows[0].disable /// false
         },
            callConfig
         );

         const resTime = Date.now() - startTime;

         if (response.status === 200) {
            await markAPITestPassed(url + " api response.status " + response.status + " | lot builderReferenceNumber: " + (response.data).builderReferenceNumber);
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("lotBuilderRefNumber", lotBuilderReferenceNumber);
            await setSharedStore("lotNumber", lotNum);

            await setSharedStore("apiResponseStatus", response.status);
         }
         else
            await markAPITestFailed(url + " api response.status " + response.status + " | lot builderReferenceNumber: " + (response.data).builderReferenceNumber);

      } catch (error) {
         consoleError(url + " error: " + stringify(error));
         consoleError(url + " errors message: " + JSON.stringify(error.message));

         error = JSON.parse(JSON.stringify(error));

         await setSharedStore("apiResponseStatus", error.status);
         throw new Error(stringify(error));
      }
   }

   async createBuyer(url = 'user', dt) {
      try {
         const startTime = Date.now();
         consoleLog(url + " lotBuilderRefNumber: " + await getSharedStore("lotBuilderRefNumber"))
         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         const randnum = randomNum();
         const buyerEmailID = randnum + rows[0].buyerEmailID//"autotestan@sogetthis.com"
         const ranText = randomText();
         const lotRefNo = (await getSharedStore("lotBuilderRefNumber")) ? await getSharedStore("lotBuilderRefNumber") : rows[0].lotBuilderReferenceNumber;

         const response = await axios.post(envUrl.apiBaseUrl + url, {

            "firstName": rows[0].firstName + ranText, // getDummyName() + randomText(),
            "lastName": rows[0].lastName + rows[0].userType,
            "email": buyerEmailID,
            "login": buyerEmailID,
            "phoneNumber": "919-801-4" + randnum,
            "address": {
               "streetAddress": randnum + " Sierra Nevada Road",
               "city": "Mammoth Lakes",
               "state": "California",
               "zipCode": "93546"
            },
            "userType": rows[0].userType, //"HomeBuyer",
            "applications": [
               "Apollo"
            ],
            "role": rows[0].userType, //"HomeBuyer",
            "buyerInfo": {
               "builderGRID": rows[0].globalBuilderReference,  //"Toll Brothers",
               "builderRegion": rows[0].globalBuilderRegion, //"NVR",
               "designerEmail": "",
               "floorPlanNumber": rows[0].builderFloorplanReferenceNumber, //"32Y44",
               "buyerInfoType": "Home Buyer",
               "designCompletionDate": rows[0].designCompletionDate,
               "price": "4567890",
               "communityNumber": rows[0].communityNumber, //"64690000",
               "lotBuilderRefNumber": lotRefNo //"WBPEUP01700151803"
            },
            "active": true,
            "reactivateBuyer": false
         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.status === 200) {
            await markAPITestPassed(url + " api response.status " + response.status + " | responseTime: " + resTime + " | hdsJobId: " + (response.data).hdsJobId + " | buyerEmailID: " + buyerEmailID)

            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            consoleError(url + " reponse.data: " + JSON.stringify(response.data))
            await setSharedStore("buyerEmailID", buyerEmailID)
            await setSharedStore("apiResponseStatus", response.status)
         }
         else {
            await markAPITestFailed(url + " api response " + response.status + " | hdsJobId: " + (response.data).hdsJobId + " | buyerEmailID: " + buyerEmailID)
         }
      }

      catch (error) {
         consoleError("error.res: " + JSON.stringify(error))
         consoleError("error.code: " + error["message"])

         error = JSON.parse(JSON.stringify(error))

         await markAPITestFailed(url + " api " + JSON.stringify(error.message) + " | " + (error["code"]))

         await setSharedStore("apiResponseStatus", JSON.stringify(error["status"]))

         throw new Error(stringify(error))

      }
   }

   async createFlooringScenario(url = 'user/flooring-scenario', dt) {
      try {
         const startTime = Date.now();

         consoleLog(url + " lotBuilderRefNumber: " + await getSharedStore("lotBuilderRefNumber"))

         consoleLog("L762 buyerEmail: " + await getSharedStore("buyerEmailID"))
         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         const randnum = randomNum();

         const buyerEmailID = await getSharedStore("buyerEmailID") ? await getSharedStore("buyerEmailID") : randnum + rows[0].buyerEmailID; //"autotestan@sogetthis.com";
         const lotRefNo = (await getSharedStore("lotBuilderRefNumber")) ? await getSharedStore("lotBuilderRefNumber") : rows[0].lotBuilderReferenceNumber;

         const sceName = "flooring DgnScenario " + getDateCurrent() + "-" + randnum;

         const response = await axios.post(envUrl.apiBaseUrl + url, {

            "email": buyerEmailID,
            "firstName": "JAPI " + randnum, ///optional
            "lastName": "byr-" + rows[0].userType, /// optional feild
            "userType": rows[0].userType,  ///optional

            "buyerInfo": {
               "builderGRID": rows[0].globalBuilderReference,  //"Toll Brothers",
               "builderRegion": rows[0].globalBuilderRegion, //"NVR",
               "designerEmail": "",
               "floorPlanNumber": rows[0].builderFloorplanReferenceNumber,//"32Y44",
               "buyerInfoType": "Home Buyer",
               "designCompletionDate": rows[0].designCompletionDate,
               "price": "4567890",
               "communityNumber": rows[0].communityNumber, //"64690000",
               "lotBuilderRefNumber": lotRefNo //"WBPEUP01700151803"
            },
            "designScenario": {
               "flooringScenario": {
                  "designerEmail": "",
                  "scenarioName": sceName,
                  "comment": sceName + new data().getComment2k(),
                  "effectiveDate": "2024-07-19T14:14:00",
                  "effectiveDateType": "custom",
                  "alternateRoomSelections": [
                     "189441",
                     "189443"
                  ],
                  "optionalRoomSelections": [
                     "928979",
                     "928978"
                  ]
               }
            }
         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.status === 200) {
            await markAPITestPassed(url + " api response.status " + response.status + " | scenarioId: " + (response.data).scenarioId + " | buyerEmailID: " + buyerEmailID)

            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            consoleError(url + " reponse.data: " + JSON.stringify(response.data))
            await setSharedStore("scenarioId", JSON.stringify(response.data).scenarioId)
            await setSharedStore("apiResponseStatus", response.status)
         }
         else {
            await markAPITestFailed(url + " api response.status " + response.status + " | scenarioId: " + (response.data).scenarioId + " | buyerEmailID: " + buyerEmailID)
         }

      }
      catch (error) {

         consoleError(url + " error: " + (JSON.stringify(error)))

         await markAPITestFailed(url + " api " + JSON.stringify(error.message) + " | " + error["code"])

         await setSharedStore("apiResponseStatus", 500)

         throw new Error(stringify(error))
      }
   }

   async createCWScenario(url = 'user/cw-design-scenario', dt) {
      try {
         const startTime = Date.now();

         consoleLog(url + " call lotBuilderRefNumber: " + await getSharedStore("lotBuilderRefNumber"))
         consoleLog(url + " call buyerEmailID: " + await getSharedStore("buyerEmailID"))
         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         const randnum = randomNum();

         const buyerEmailID = await getSharedStore("buyerEmailID") ? await getSharedStore("buyerEmailID") : randnum + rows[0].buyerEmail
         const lotRefNo = await getSharedStore("lotBuilderRefNumber") ? await getSharedStore("lotBuilderRefNumber") : rows[0].lotBuilderReferenceNumber;
         const communityNumber = rows[0].communityNumber
         const scenarioName = "cwDesScenario " + getDateCurrent() + '-' + randnum

         const response = await axios.post(envUrl.apiBaseUrl + url, {
            "email": buyerEmailID,//"viswanath.palutla+home.buyerr4@ilginc.com",
            // "firstName": "Nature Cruise",
            // // "lastName": "Sheesham Forest " + rows[0].userType, // optional feild
            // "userType": rows[0].userType,

            "buyerInfo": {
               "builderGRID": rows[0].globalBuilderReference,  //"Toll Brothers",
               "builderRegion": rows[0].globalBuilderRegion, //"NVR",
               "designerEmail": "",
               "floorPlanNumber": rows[0].builderFloorplanReferenceNumber, //"32Y44",
               "buyerInfoType": "Home Buyer",
               "designCompletionDate": rows[0].designCompletionDate,
               "price": "4567890",
               "communityNumber": communityNumber, //"64690000",
               "lotBuilderRefNumber": lotRefNo //"WBPEUP01700151803"
            },

            "designScenario": {
               "flooringScenario": {
                  "designerEmail": "",
                  "scenarioName": scenarioName,
                  "comment": scenarioName + new data().getComment2k(),
                  "effectiveDate": "2024-11-21T14:14:00",
                  "effectiveDateType": "custom"
               }
            }
         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.status === 200) {
            await markAPITestPassed(url + " api response.status " + response.status + "  | scenarioId: " + (response.data).scenarioId + " | buyerEmailID: " + buyerEmailID)

            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            consoleError(url + " reponse.data: " + JSON.stringify(response.data))
            await setSharedStore("scenarioId", JSON.stringify(response.data).scenarioId)
            await setSharedStore("apiResponseStatus", response.status)
            await setSharedStore("communityNummber", communityNumber)
            await setSharedStore("buyerEmailID", buyerEmailID)

         }
         else {
            await markAPITestFailed(url + " api response.status " + response.status + " | scenarioId: " + (response.data).scenarioId)
         }

      }
      catch (error) {

         // consoleError("err000- : " + stringify(error))

         error = JSON.parse(JSON.stringify(error))

         consoleError("error.res: " + JSON.stringify(error))

         await markAPITestFailed(url + " api error " + error.status + " " + JSON.stringify(error.message) + " | error-code: " + error["code"])
         await setSharedStore("apiResponseStatus", error.status)

         throw new Error(stringify(error))
      }
   }

   async deleteScenario(url = "scenario", dt) {

      try {
         const startTime = Date.now();

         const rows = dt.hashes()

         const scenarioId = await getSharedStore("scenarioId") ? await getSharedStore("scenarioId") : rows[0].scenarioId;
         const userEmail = await getSharedStore("buyerEmailID") ? await getSharedStore("buyerEmailID") : rows[0].userEmail;

         const response = await axios.delete(envUrl.apiBaseUrl + url + "/" + scenarioId, {
            headers: {
               Authorization: await this.getauthorizeToken()
            },
            data: {
               "userEmail": userEmail,
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            //consoleError("response: " + stringify(response))
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error))
         await setSharedStore("apiResponseStatus", error.status)
         throw new Error(stringify(error))
      }
   }

   async getUserDesignScenario(url, dt) {
      //// {{HDS_API_URL}}/hds/api/v1/user/119autotestan@sogetthis.com/design-scenario
      try {
         const startTime = Date.now();
         const rows = dt.hashes()

         const buyerEmail = (await getSharedStore("buyerEmailID")) ? await getSharedStore("buyerEmailID") : rows[0].buyerEmail;
         const lotBuilderReferenceNumber = await getSharedStore("lotBuilderRefNumber") ? await getSharedStore("lotBuilderRefNumber") : rows[0].lotBuilderReferenceNumber;
         const communityBuilderReferenceNumber = await getSharedStore("communityBuilderRefNum") ? await getSharedStore("communityNumber") : rows[0].communityBuilderReferenceNumber

         const callConfig = {
            data: {
               "lotBuilderReferenceNumber": lotBuilderReferenceNumber,
               "communityBuilderReferenceNumber": communityBuilderReferenceNumber,//"WBPEUP0000",
               "builderRegion": rows[0].builderRegion, // "NVR",
               "builderReference": rows[0].builderReference //"Toll Brothers"
            },
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         }

         url = "user/" + buyerEmail + "/" + url;

         const response = await axios.get(envUrl.apiBaseUrl + url,
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))

            expectToContainText(JSON.stringify(response.data), "flooringScenario")

         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error))
         await setSharedStore("apiResponseStatus", error.status)

         await markAPITestFailed(url + " api error: " + JSON.stringify(error))

         throw new Error(stringify(error))
      }

   }

   async geScenarioPrice(url, scenarioId) {
      // {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/price
      try {
         const startTime = Date.now();
         const response = await axios.get(envUrl.apiBaseUrl + "scenario/" + scenarioId + "/" + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            //consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }
      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.response.data: " + stringify(error.response.data))

         throw new Error(stringify(error))

      }

   }

   async getScenarioInstallMethods(url, scenarioId) {
      // {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/install-methods
      try {
         const startTime = Date.now();
         const response = await axios.get(envUrl.apiBaseUrl + "scenario/" + scenarioId + "/" + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            // consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new Error(stringify(error))

      }
   }

   async getScenarioRooms(url, scenarioId) {

      try {
         const startTime = Date.now();
         const response = await axios.get(envUrl.apiBaseUrl + "scenario/" + scenarioId + "/" + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            //consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " error: " + stringify(error))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new Error(stringify(error))

      }
   }

   async getScenarioDiagrams(url, scenarioId) {
      // {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/install-methods
      try {
         const startTime = Date.now();
         const response = await axios.get(envUrl.apiBaseUrl + "scenario/" + scenarioId + "/" + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            // consoleLog("1095L: response: " + stringify(response))
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            // consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new Error(stringify(error))

      }
   }

   async floorplan_diagrams(url, fp_grid) {
      /// /hds/api/v1/diagram/flooring/floorplan-diagrams/<FloorPlan GRID>
      try {
         const startTime = Date.now();
         const response = await axios.get(envUrl.apiBaseUrl + url + "/" + fp_grid, {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())

            await setSharedStore("apiResponseStatus", response.status)
            await expectToContainTextFF(JSON.stringify(response.data), "diagrams")

            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            // consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         throw new Error(stringify(error))

      }
   }

   async floorplan_diagram0Details(url, FPDiagramID, graphID) {
      /// /hds/api/v1/diagram/flooring/floorplan-diagram?floorPlanDiagramId=<FPDiagramID>&graphId=<graphID>
      try {
         const startTime = Date.now();

         const response = await axios.get(envUrl.apiBaseUrl + url + "?floorPlanDiagramId=" + FPDiagramID + "&graphId=" + graphID, {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())

            //consoleLog(url + " response: " + stringify(response))
            await setSharedStore("apiResponseStatus", response.status)

            await expectToContainTextFF(JSON.stringify(response.data), "RoomGraphID")

            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            // consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error))
         //consoleError("res.config: " + stringify(error.response.config))
         throw new Error(stringify(error))

      }
   }

   async getSubscribers(url = 'subscribers', param) {
      // {{HDS_API_URL}}/hds/api/v1/community/subscribers?region=NVR

      try {
         const startTime = Date.now();
         const response = await axios.get(envUrl.apiBaseUrl + "community/" + url + "?region=" + param, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new Error(stringify(error))

      }
   }

   async searchCommunity(url = 'search', param1, param2, checkChars = false) {
      ////{{HDS_API_URL}}/hds/api/v1/community/search?communityName=Crest&subscriberName=Meritage
      try {
         const startTime = Date.now();

         const response = await axios.get(envUrl.apiBaseUrl + "community/" + url + "?communityName=" + param1 + "&subscriberName=" + param2, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            consoleLog(url + " response.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + error)

         error = JSON.parse(JSON.stringify(error))

         //consoleError("res.config: " + stringify(error.response.config))
         //  consoleError("error.data: " + stringify(error.data))

         await setSharedStore("apiResponseStatus", error.status)

         if (checkChars)
            await markAPITestPassed(url + " api response  " + error.status + ' | ' + error.code)

         if (!checkChars)
            throw new Error(stringify(error))

      }
   }

   async getCommunity(url = 'community', commGrid) {
      // # {{HDS_API_URL}}/hds/api/v1/floorplan/{{flpGrid}} 


      try {
         const startTime = Date.now();
         const response = await axios.get(envUrl.apiBaseUrl + url + "/" + commGrid, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            //   consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new Error(stringify(error))

      }
   }

   async getRegions(url = 'regions') {
      try {
         const startTime = Date.now();
         const response = await axios.get(envUrl.apiBaseUrl + "community/" + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            // consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error))
         consoleError("error.data: " + stringify(error.data))
         await setSharedStore("apiResponseStatus", error.status)

         throw new Error(stringify(error))

      }
   }

   async getFloorplan(url = 'floorplan', flrGrid) {
      // # {{HDS_API_URL}}/hds/api/v1/floorplan/{{flpGrid}} 
      try {
         const startTime = Date.now();
         const response = await axios.get(envUrl.apiBaseUrl + url + "/" + flrGrid, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await markAPITestPassed("response.status: " + response.status, "", 'passed');
            await expectResponseTimeToBeLessThanX(resTime, new data().getResTimeAllowed())
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response.status " + JSON.stringify(response.data))
            //consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new Error(stringify(error))
      }
   }

   /// end of the class
}
export default new Axiosj_API();