import { config } from '../../wdio.conf';
import { consoleError, consoleLog, expectStatusContains, expectStatusToBeOK, expectToBeEqual, expectToBeNotEmpty, expectToBeTrue, expectToContainText, expectToContainTextFF, getDateCurrent, getDummyName, getSharedStore, markAPITestFailed, markAPITestPassed, randomNum, randomText, setSharedStore } from '../helpers/customcommands';
const axios = require('axios')
const fs = require('fs')
const path = require('path')
import authJConfig from '../data/api/hdsJ_API.json';
const jwt = require('jsonwebtoken');
const { parse, stringify, toJSON, fromJSON } = require('flatted');

////AXIOS GLOBALS
axios.defaults.headers.common['Content-Type'] = 'application/json'
axios.defaults.headers.common['connection'] = 'keep-alive'

class JAPIException extends Error {
   constructor(message) {
      super(message);
      this.name = "JAPI_error";
   }
}

class Axiosj_API {

   async checkJaccessToken(url = "auth/check") {
      //{{HDS_API_URL}}/hds/api/v1/auth/check
      try {
         const response = await axios.get(authJConfig.jApiUrlPart + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response " + response.status)
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.response.data: " + stringify(error.response.data))

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }


   async validateJAPIToken() {

      let jsonDoc = "";

      jsonDoc = path.join(__dirname, '../data/api/hdsJ_API.json');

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
         consoleError("api endpoint: " + authJConfig.jApiUrlPart + url + " | jwt: " + await getSharedStore("auth_Jtoken"));

         let response = await axios.post(authJConfig.jApiUrlPart + url, {
            //  grant_type: apiToken.grant_type, //"urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: await getSharedStore("auth_Jtoken")
         })

         // consoleLog("JApi response: " + stringify(response))

         if (parseInt(response.status) == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " API success ")
         }
      } catch (error) {
         consoleError(stringify(error))

      }
   }


   async createJToken() {
      try {

         /// create JWT
         const token = this.createJWT()

         // consoleError("J_token: " + token)

         await markAPITestPassed("HDS_Java_API JWT created")

         this.jsonDocfn(token)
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

      consoleLog('jsondoc1: ' + jsonDoc);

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
         const response = await axios.get(authJConfig.jApiUrlPart + url + "/" + srcDesignId + "/metadata?designExternalId=toll", {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
            //consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }
      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.response.data: " + stringify(error.response.data))

         throw new JAPIException(JSON.stringify(error.response.data))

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
         const response = await axios.get(authJConfig.jApiUrlPart + url + "/" + designId, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
         }
      }
      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         throw new JAPIException(JSON.stringify(error))
      }
   }

   async CW_addDesign(url = 'cw/design', dt) {

      try {

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         // consoleError("authToken : " + authToken)

         const response = await axios.post(authJConfig.jApiUrlPart + url, {
            "userEmail": rows[0].userEmail,
            "designName": rows[0].designName,
            "sourceDesignId": rows[0].sourceDesignId
         },
            callConfig
         )

         if (response.status == 200) {
            //consoleError("japi response: " + stringify(response))

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response " + response.status + " " + JSON.stringify(response.data))

            await setSharedStore("newCWdesignId", (response.data)["designId"])
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error.response.status))
         // consoleError("res.config: " + stringify(error.response.config))

         consoleError("error.response.data: " + stringify(error.response.data))
         await setSharedStore("apiResponseStatus", error.response.status)

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }

   async CW_updateDesign(url, designId, designRoomId, installedMethod) {

      //consoleError('author-- ' + await this.getauthorizeToken());
      try {

         // const rows = dt.hashes()
         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const response = await axios.put(authJConfig.jApiUrlPart + url + "/" + designId,

            {
               "designID": 99920,
               "rooms": [
                  {
                     "areas": [
                        {
                           "areaID": 1195632,
                           "areaUpgradeAmount": 1694,
                           "designAreaID": 113004,
                           "designAreaName": "KITCHEN COUNTERTOP & BACKSPLASH",
                           "globalGroutProductID": null,
                           "groutUpgradeInstallMethod": "PIM00017",
                           "patternID": "PAT01740",
                           "zones": [
                              {
                                 "edgeDetailID": null,
                                 "globalProductID": "FFEFBE00-A068-4061-8E18-DA0E94F22C03",
                                 "inchesDesignElementLength": null,
                                 "inchesDesignElementWidth": null,
                                 "IsDesignElementLengthRequired": false,
                                 "IsDesignElementWidthRequired": false,
                                 "selectedInstallMethods": [
                                    "PIM00090"
                                 ],
                                 "zoneID": "ZN000001",
                                 "zoneName": "Trim"
                              },
                              {
                                 "edgeDetailID": null,
                                 "globalProductID": "51BC4FCF-CC95-4C20-A7ED-4D4862B43189",
                                 "inchesDesignElementLength": null,
                                 "inchesDesignElementWidth": null,
                                 "IsDesignElementLengthRequired": false,
                                 "IsDesignElementWidthRequired": false,
                                 "selectedInstallMethods": [
                                    "PIM00065"
                                 ],
                                 "zoneID": "ZN100400",
                                 "zoneName": "Zone 400 C-Top"
                              },
                              {
                                 "edgeDetailID": null,
                                 "globalProductID": "B4B4BAE5-C74C-4676-827D-9269FC843D91",
                                 "inchesDesignElementLength": null,
                                 "inchesDesignElementWidth": null,
                                 "IsDesignElementLengthRequired": false,
                                 "IsDesignElementWidthRequired": false,
                                 "selectedInstallMethods": [
                                    installedMethod,
                                    "PIM00087"
                                 ],
                                 "zoneID": "ZN100407",
                                 "zoneName": "Zone 407 Full Backsplash"
                              }
                           ]
                        }
                     ],
                     "roomID": "927417"
                  }
               ]
            }
            ,
            callConfig
         )

         if (response.status == 200) {
            //consoleError("japi response: " + stringify(response))

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response " + response.status)
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error))
         //         consoleError("res.config: " + stringify(error.response.config))

         consoleError("error.response.data: " + stringify(error.response.data))
         await setSharedStore("apiResponseStatus", error.response.status)

         //throw new JAPIException(JSON.stringify(error.response.data))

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

      //consoleError('author-- ' + await this.getauthorizeToken());
      try {

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         // consoleError("authToken : " + authToken)

         const response = await axios.post(authJConfig.jApiUrlPart + url, {
            "builderReference": rows[0].builderReference, // Toll Brohers
            "builderRegionReference": rows[0].builderRegionReference, // NVR
            "communityReferenceNumber": rows[0].communityReferenceNumber,
            "buyerReferenceNumber": rows[0].buyerReferenceNumber,  // 
            "scenarioName": rows[0].scenarioName
         },
            callConfig
         )

         if (response.status == 200) {
            //consoleError("japi response: " + stringify(response))

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response " + response.status)
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error))

         await setSharedStore("apiResponseStatus", error.response.status)
         // throw new JAPIException(JSON.stringify(error.response.data))

      }
   }

   async addScenario(url, dt) {

      try {

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         const userEmail = rows[0].userEmail

         const response = await axios.post(authJConfig.jApiUrlPart + url, {
            "scenarioName": rows[0].scenarioName,
            "srcScenarioId": rows[0].srcScenarioId,
            "userEmail": userEmail,
            "doNotUseWHC": rows[0].doNotUseWHC,

         },
            callConfig
         )

         if (response.status == 200) {
            consoleError("japi response - scenarioId : " + (response.data)["scenarioId"])

            await setSharedStore("buyerEmailID", userEmail)
            await setSharedStore("scenarioId", (response.data)["scenarioId"])
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response " + response.status + " " + (JSON.stringify(response.data)))
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error))

         await setSharedStore("apiResponseStatus", error.response.status)
         throw new JAPIException(stringify(error))

      }
   }

   async updateScenario(url, dt) {

      try {

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const scenarioId = await getSharedStore("scenarioId") ? await getSharedStore("scenarioId") : rows[0].scenarioId;
         const userEmail = await getSharedStore("buyerEmailID") ? await getSharedStore("buyerEmailID") : rows[0].userEmail;

         const response = await axios.put(authJConfig.jApiUrlPart + url + "/" + scenarioId, {
            "scenarioName": rows[0].scenarioName,
            "userEmail": userEmail,
         },
            callConfig
         )

         if (response.status == 200) {
            //consoleError("japi response: " + stringify(response))

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api response data: " + response.data)
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error))

         await setSharedStore("apiResponseStatus", error.response.status)
         throw new JAPIException(JSON.stringify(error.response.data))

      }
   }
   async updateScenarioRooms(url, scenarioId) {

      try {

         //const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const comment = "MyComment edit_" + randomNum();

         const response = await axios.put(authJConfig.jApiUrlPart + url + "/" + scenarioId + "/rooms",
            [
               {
                  "roomId": 8214107,
                  "installMethods": [
                     "PIM00056"
                  ],
                  "selectedPadProductId": "B01BCC69-399E-EB11-AFCB-0050568014E3",
                  "selectedGroutProductId": null,
                  "comment": comment,
                  "productId": "FD100502-47B4-49AA-AAF0-ED4657887EB3"
               }
            ]
            ,
            callConfig
         )

         if (response.status == 200) {
            //consoleError("japi response: " + stringify(response))

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response " + response.status)
         }
      }

      catch (error) {
         consoleError("res.status: " + JSON.stringify(error))

         await setSharedStore("apiResponseStatus", error.status)
         throw new JAPIException(JSON.stringify(error.message))

      }
   }


   async createLot(url = "lot", dt) {

      try {

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const lotNum = getDateCurrent() + randomNum(10000, 1000)
         const builderReferenceNumber = rows[0].builderReferenceNumber + lotNum;

         const response = await axios.post(authJConfig.jApiUrlPart + url, {

            "address": {
               "streetAddress": "23 Sierra Nevada Road",
               "city": "Mammoth Lakes",
               "state": "CA",
               "zipCode": "93546",
               "country": "USA"
            },
            "lotNumber": lotNum, // 1700479988
            "builderReferenceNumber": builderReferenceNumber, // WBPEUP01700479988  // lotBuilderRefNumber
            "communityLotTypeID": 6,
            "builderCommunityReferenceNumber": "64690000",
            "globalBuilderReference": "Toll Brothers",
            "globalBuilderRegion": "NVR"

         },
            callConfig
         )

         consoleError(url + " response data: " + JSON.stringify(response.data))

         if (response.status === 200) {
            await setSharedStore("lotBuilderRefNumber", builderReferenceNumber)
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response " + response.status + " | lot builderReferenceNumber: " + (response.data).builderReferenceNumber)
         }
         else
            await markAPITestFailed(url + " api success response " + response.status + " | lot builderReferenceNumber: " + (response.data).builderReferenceNumber)
      }

      catch (error) {
         //consoleError(url + " res.data: " + stringify(error))
         error = JSON.parse(JSON.stringify(error))

         await setSharedStore("apiResponseStatus", error.status)
         throw new JAPIException(JSON.stringify(error.message))

      }
   }

   async createBuyer(url = 'user', dt) {

      try {

         consoleLog(url + " lotBuilderRefNumber: " + await getSharedStore("lotBuilderRefNumber"))
         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         const randnum = randomNum();
         const buyerEmailID = randnum + "autotestan@sogetthis.com"

         const lotRefNo = (await getSharedStore("lotBuilderRefNumber")) ? await getSharedStore("lotBuilderRefNumber") : rows[0].lotBuilderRefNumber;

         const response = await axios.post(authJConfig.jApiUrlPart + url, {

            "firstName": getDummyName() + randomText(),
            "lastName": randomText() + rows[0].userType,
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
               "builderGRID": "Toll Brothers",
               "builderRegion": "NVR",
               "designerEmail": "",
               "floorPlanNumber": "32Y44",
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

         consoleError(url + " api response: " + stringify(response))

         //consoleError(url + " response: " + (response.status))

         if (response.status === 200) {
            consoleError(url + " reponse.data: " + JSON.stringify(response.data))
            await setSharedStore("buyerEmailID", buyerEmailID)
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response " + response.status + " | hdsJobId: " + (response.data).hdsJobId + " | buyerEmailID: " + buyerEmailID)
         }
         else {
            await markAPITestFailed(url + " api success response " + response.status + " | hdsJobId: " + (response.data).hdsJobId + " | buyerEmailID: " + buyerEmailID)
         }
      }

      catch (error) {
         consoleError("error.res: " + JSON.stringify(error))
         consoleError("error.code: " + error["message"])

         error = JSON.parse(JSON.stringify(error))

         await markAPITestFailed(url + " api " + JSON.stringify(error.message) + " | " + (error["code"]))

         await setSharedStore("apiResponseStatus", JSON.stringify(error["status"]))

         // throw new JAPIException(JSON.stringify(error.message))

      }
   }

   async createFlooringScenario(url = 'user/flooring-scenario', dt) {

      try {

         consoleLog(url + " lotBuilderRefNumber: " + await getSharedStore("lotBuilderRefNumber"))

         consoleLog("L765 buyerEmail: " + await getSharedStore("buyerEmailID"))
         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         const randnum = randomNum();

         const buyerEmailID = await getSharedStore("buyerEmailID") ? await getSharedStore("buyerEmailID") : randnum + "autotestan@sogetthis.com";
         const lotRefNo = (await getSharedStore("lotBuilderRefNumber")) ? await getSharedStore("lotBuilderRefNumber") : rows[0].lotBuilderRefNumber;

         const response = await axios.post(authJConfig.jApiUrlPart + url, {

            "email": buyerEmailID,
            // "firstName": "Nature Cruise", ///optional
            // "lastName": "Sheesham Forest " + rows[0].userType, /// optional feild
            // "userType": rows[0].userType,  ///optional

            "buyerInfo": {
               "builderGRID": "Toll Brothers",
               "builderRegion": "NVR",
               "designerEmail": "",
               "floorPlanNumber": "32Y44",
               "buyerInfoType": "Home Buyer",
               "designCompletionDate": rows[0].designCompletionDate,
               "price": "4567890",
               "communityNumber": rows[0].communityNumber, //"64690000",
               "lotBuilderRefNumber": lotRefNo //"WBPEUP01700151803"
            },
            "designScenario": {
               "flooringScenario": {
                  "designerEmail": "",
                  "comment": "",
                  "scenarioName": "autoTest flooring Scenario " + getDateCurrent() + "-" + randnum,
                  "effectiveDate": "2023-10-06T14:14:00",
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

         //consoleError(url + " response: " + stringify(response))
         consoleError(url + " response: " + (response.status))

         if (response.status === 200) {
            consoleError(url + " reponse.data: " + JSON.stringify(response.data))
            await setSharedStore("scenarioId", JSON.stringify(response.data).scenarioId)
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response " + response.status + " | scenarioId: " + (response.data).scenarioId + " | buyerEmailID: " + buyerEmailID)

         }
         else {
            await markAPITestFailed(url + " api success response " + response.status + " | scenarioId: " + (response.data).scenarioId + " | buyerEmailID: " + buyerEmailID)
         }

      }
      catch (error) {


         consoleError(url + " error: " + (JSON.stringify(error)))

         await markAPITestFailed(url + " api " + JSON.stringify(error.message) + " | " + error["code"])

         await setSharedStore("apiResponseStatus", 500)

         throw new JAPIException(JSON.stringify(error.message))
      }
   }

   async createCWScenario(url = 'user/cw-design-scenario', dt) {

      try {

         consoleLog(url + " call lotBuilderRefNumber: " + await getSharedStore("lotBuilderRefNumber"))
         consoleLog(url + " call buyerEmailID: " + await getSharedStore("buyerEmailID"))
         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         const randnum = randomNum();

         const buyerEmailID = await getSharedStore("buyerEmailID") ? await getSharedStore("buyerEmailID") : randnum + "autotestan@sogetthis.com";
         const lotRefNo = await getSharedStore("lotBuilderRefNumber") ? await getSharedStore("lotBuilderRefNumber") : rows[0].lotBuilderRefNumber;
         const communityNumber = rows[0].communityNumber
         const response = await axios.post(authJConfig.jApiUrlPart + url, {

            "email": buyerEmailID,//"viswanath.palutla+home.buyerr4@ilginc.com",
            // "firstName": "Nature Cruise",
            // // "lastName": "Sheesham Forest " + rows[0].userType, // optional feild
            // "userType": rows[0].userType,

            "buyerInfo": {
               "builderGRID": "Toll Brothers",
               "builderRegion": "NVR",
               "designerEmail": "",
               "floorPlanNumber": "32Y44",
               "buyerInfoType": "Home Buyer",
               "designCompletionDate": rows[0].designCompletionDate,
               "price": "4567890",
               "communityNumber": communityNumber, //"64690000",
               "lotBuilderRefNumber": lotRefNo //"WBPEUP01700151803"
            },

            "designScenario": {
               "flooringScenario": {
                  "designerEmail": "",
                  "comment": "",
                  "scenarioName": "autoTestScenario " + randnum,
                  "effectiveDate": "2024-11-21T14:14:00",
                  "effectiveDateType": "custom"
               }
            }
         },
            callConfig
         )
         //consoleError(url + " response: " + stringify(response))

         consoleError(url + " response: " + (response.status))

         if (response.status === 200) {
            consoleError(url + " reponse.data: " + JSON.stringify(response.data))
            await setSharedStore("scenarioId", JSON.stringify(response.data).scenarioId)
            await setSharedStore("apiResponseStatus", response.status)
            await setSharedStore("communityNummber", communityNumber)
            await setSharedStore("buyerEmailID", buyerEmailID)
            await markAPITestPassed(url + " api success response " + response.status + "  | scenarioId: " + (response.data).scenarioId + " | buyerEmailID: " + buyerEmailID)

         }
         else {
            await markAPITestFailed(url + " api success response " + response.status + " | scenarioId: " + (response.data).scenarioId)
         }

      }
      catch (error) {

         // consoleError("err000- : " + stringify(error))

         error = JSON.parse(JSON.stringify(error))

         consoleError("error.res: " + JSON.stringify(error))

         await markAPITestFailed(url + " api error " + error.status + " " + JSON.stringify(error.message) + " | error-code: " + error["code"])
         await setSharedStore("apiResponseStatus", error.status)

         throw new JAPIException(JSON.stringify(error))
      }
   }


   async deleteScenario(url = "scenario", dt) {

      try {

         const rows = dt.hashes()

         const scenarioId = await getSharedStore("scenarioId") ? await getSharedStore("scenarioId") : rows[0].scenarioId;

         const response = await axios.delete(authJConfig.jApiUrlPart + url + "/" + scenarioId, {
            headers: {
               Authorization: await this.getauthorizeToken()
            },
            data: {
               "userEmail": rows[0].userEmail,
            }
         })

         if (response.status == 200) {
            //consoleError("japi response: " + stringify(response))
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response " + response.status)
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error))
         await setSharedStore("apiResponseStatus", error.status)
         // throw new JAPIException(JSON.stringify(error.response.data))
      }
   }

   async getUserDesignScenario(url, dt) {
      //// {{HDS_API_URL}}/hds/api/v1/user/119autotestan@sogetthis.com/design-scenario
      try {
         const rows = dt.hashes()
         let buyerEmail;

         if (await getSharedStore("buyerEmailID")) {
            buyerEmail = await getSharedStore("buyerEmailID")
         } else
            buyerEmail = rows[0].buyerEmail;
         // throw new JAPIException("buyerEmailID-Not-Found")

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

         const response = await axios.get(authJConfig.jApiUrlPart + url,
            callConfig
         )

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))

            expectToContainText(JSON.stringify(response.data), "flooringScenario")

         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error))
         await setSharedStore("apiResponseStatus", error.status)

         await markAPITestFailed(url + " api error: " + JSON.stringify(error))

         throw new JAPIException(JSON.stringify(error))
      }

   }

   async geScenarioPrice(url, scenarioId) {
      // {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/price
      try {
         const response = await axios.get(authJConfig.jApiUrlPart + "scenario/" + scenarioId + "/" + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
            //consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }
      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.response.data: " + stringify(error.response.data))

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }

   async getScenarioInstallMethods(url, scenarioId) {
      // {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/install-methods
      try {
         const response = await axios.get(authJConfig.jApiUrlPart + "scenario/" + scenarioId + "/" + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
            // consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }

   async getScenarioRooms(url, scenarioId) {
      // {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/install-methods
      try {
         const response = await axios.get(authJConfig.jApiUrlPart + "scenario/" + scenarioId + "/" + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
            //consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }

   async getScenarioDiagrams(url, scenarioId) {
      // {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/install-methods
      try {
         const response = await axios.get(authJConfig.jApiUrlPart + "scenario/" + scenarioId + "/" + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
            // consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }

   async getSubscribers(url = 'subscribers', param) {
      try {
         // {{HDS_API_URL}}/hds/api/v1/community/subscribers?region=NVR
         const response = await axios.get(authJConfig.jApiUrlPart + "community/" + url + "?region=" + param, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
            consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }

   async searchCommunity(url = 'search', param1, param2, checkChars = false) {
      try {
         ////{{HDS_API_URL}}/hds/api/v1/community/search?communityName=Crest&subscriberName=Meritage
         const response = await axios.get(authJConfig.jApiUrlPart + "community/" + url + "?communityName=" + param1 + "&subscriberName=" + param2, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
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
            await markAPITestPassed(url + " api response data " + error.status + ' | ' + error.code)

         if (!checkChars)
            throw new JAPIException(JSON.stringify(error))

      }

   }

   async getCommunity(url = 'community', commGrid) {
      // # {{HDS_API_URL}}/hds/api/v1/floorplan/{{flpGrid}} 
      try {
         const response = await axios.get(authJConfig.jApiUrlPart + url + "/" + commGrid, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
            //   consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }

   async getRegions(url = 'regions') {
      try {
         const response = await axios.get(authJConfig.jApiUrlPart + "community/" + url, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
            // consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error))
         consoleError("error.data: " + stringify(error.data))
         await setSharedStore("apiResponseStatus", error.status)

         throw new JAPIException(JSON.stringify(error.data))

      }

   }

   async getFloorplan(url = 'floorplan', flrGrid) {
      // # {{HDS_API_URL}}/hds/api/v1/floorplan/{{flpGrid}} 
      try {
         const response = await axios.get(authJConfig.jApiUrlPart + url + "/" + flrGrid, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
            //consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }

   async getCWDesignExtras(url = 'CWDesign/DesignExtras', designExtraId) {
      /// GET /hds/api/v2/CWDesign/DesignExtras?DesignAreaId=129585

      try {
         const response = await axios.get(authJConfig.jApiUrlPart + url + "?designExtraId=" + designExtraId, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response data " + JSON.stringify(response.data))
            consoleLog(url + " res.data: " + JSON.stringify(response.data))
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.data: " + stringify(error.response.data))

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }

   async saveCWDesignExtras(url = 'CWDesign/DesignExtras', dt) {

      try {

         // consoleLog(url + " call lotBuilderRefNumber: " + await getSharedStore("lotBuilderRefNumber"))
         // consoleLog(url + " call buyerEmailID: " + await getSharedStore("buyerEmailID"))
         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         const randnum = randomNum();

         const response = await axios.post(authJConfig.jApiUrlPart + url, {
            "designId": 102022,
            "designExtras": [{
               "designExtraHistoryID": 10203,
               "designAreaID": 129585,
               "isSelected": true
            }, {
               "designExtraHistoryID": 10204,
               "designAreaID": 129585,
               "isSelected": true
            }
            ]
         },
            callConfig
         )
         //consoleError(url + " response: " + stringify(response))

         consoleError(url + " response: " + (response.status))

         if (response.status === 200) {
            consoleError(url + " reponse.data: " + JSON.stringify(response.data))
            await setSharedStore("scenarioId", JSON.stringify(response.data).scenarioId)
            await setSharedStore("apiResponseStatus", response.status)
            await setSharedStore("communityNummber", communityNumber)
            await setSharedStore("buyerEmailID", buyerEmailID)
            await markAPITestPassed(url + " api success response " + response.status + "  | scenarioId: " + (response.data).scenarioId + " | buyerEmailID: " + buyerEmailID)

         }
         else {
            await markAPITestFailed(url + " api success response " + response.status + " | scenarioId: " + (response.data).scenarioId)
         }

      }
      catch (error) {

         // consoleError("err000- : " + stringify(error))

         error = JSON.parse(JSON.stringify(error))

         consoleError("error.res: " + JSON.stringify(error))

         await markAPITestFailed(url + " api error " + error.status + " " + JSON.stringify(error.message) + " | error-code: " + error["code"])
         await setSharedStore("apiResponseStatus", error.status)

         throw new JAPIException(JSON.stringify(error))
      }
   }


   /// end of the class
}
export default new Axiosj_API();