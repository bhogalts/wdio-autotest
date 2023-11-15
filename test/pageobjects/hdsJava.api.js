import { config } from '../../wdio.conf';
import { consoleError, consoleLog, expectStatusContains, expectStatusToBeOK, expectToBeEqual, expectToContainTextFF, getDateCurrent, getSharedStore, markAPITestFailed, markAPITestPassed, randomNum, randomText, setSharedStore } from '../helpers/customcommands';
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
            await markAPITestPassed(url + " api success response data " + response.data)
            consoleLog(url + "res.data: " + response.data)
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         consoleError("error.response.data: " + stringify(error.response.data))

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }

   async CW_getDesign(url, designId, areaUpgradeAmount = '') {

      //const rows = dt.dashes()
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

            if (areaUpgradeAmount) {
               consoleLog("areaUpgradeAmount: " + areaUpgradeAmount)
               // await expectToContainTextFF(JSON.stringify(response.data), areaUpgradeAmount)
            }
         }
      }

      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         throw new JAPIException(JSON.stringify(error))

      }

   }

   async CW_addDesign(url, dt) {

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
            "userEmail": rows[0].userEmail,
            "designName": rows[0].designName,
            "sourceDesignId": rows[0].sourceDesignId
         },
            callConfig
         )

         if (response.status == 200) {
            //consoleError("japi reponse: " + stringify(response))

            await setSharedStore("apiResponseStatus", response.status)
            await markAPITestPassed(url + " api success response " + response.status)
         }
      }

      catch (error) {
         consoleError("res.status: " + stringify(error.response.status))
         //         consoleError("res.config: " + stringify(error.response.config))

         consoleError("error.response.data: " + stringify(error.response.data))
         await setSharedStore("apiResponseStatus", error.response.status)

         throw new JAPIException(JSON.stringify(error.response.data))

      }

   }

   async CW_updateDesign(url, designId, designRoomId, areaUpgradeAmount) {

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
               "designID": designId,
               "rooms": [
                  {
                     "roomID": designRoomId,
                     "areas": [
                        {
                           "designAreaID": 112054,
                           "areaID": 1200736,
                           "designAreaName": "Primary Bath Walk-In Shower",
                           "areaUpgradeAmount": areaUpgradeAmount,
                           "globalGroutProductID": "E44DD369-399E-EB11-AFCB-0050568014E3",
                           "groutUpgradeInstallMethod": "PIM00017",
                           "patternID": "PAT00312",
                           "zones": [
                              {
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
                              },
                              {
                                 "zoneID": "ZN000035",
                                 "zoneName": "Horizontal Accent Liner 05",
                                 "globalProductID": null,
                                 "edgeDetailID": null,
                                 "selectedInstallMethods": null,
                                 "IsDesignElementWidthRequired": "false",
                                 "inchesDesignElementWidth": null,
                                 "IsDesignElementLengthRequired": "false",
                                 "inchesDesignElementLength": null,
                                 "isDesignElementWidthRequired": false,
                                 "isDesignElementLengthRequired": false
                              },
                              {
                                 "zoneID": "ZN000052",
                                 "zoneName": "Niche 02 Trim",
                                 "globalProductID": null,
                                 "edgeDetailID": null,
                                 "selectedInstallMethods": null,
                                 "IsDesignElementWidthRequired": "true",
                                 "inchesDesignElementWidth": null,
                                 "IsDesignElementLengthRequired": "true",
                                 "inchesDesignElementLength": null,
                                 "isDesignElementWidthRequired": true,
                                 "isDesignElementLengthRequired": true
                              },
                              {
                                 "zoneID": "ZN100001",
                                 "zoneName": "Zone 01 Full Field",
                                 "globalProductID": "DA6D2069-399E-EB11-AFCB-0050568014E3",
                                 "edgeDetailID": null,
                                 "selectedInstallMethods": [
                                    "PIM00010",
                                    "PIM00084"
                                 ],
                                 "IsDesignElementWidthRequired": "false",
                                 "inchesDesignElementWidth": null,
                                 "IsDesignElementLengthRequired": "false",
                                 "inchesDesignElementLength": null,
                                 "isDesignElementWidthRequired": false,
                                 "isDesignElementLengthRequired": false
                              },
                              {
                                 "zoneID": "ZN100009",
                                 "zoneName": "Zone 09 Shower Seat Front",
                                 "globalProductID": "DA6D2069-399E-EB11-AFCB-0050568014E3",
                                 "edgeDetailID": null,
                                 "selectedInstallMethods": [
                                    "PIM00010",
                                    "PIM00084"
                                 ],
                                 "IsDesignElementWidthRequired": "false",
                                 "inchesDesignElementWidth": null,
                                 "IsDesignElementLengthRequired": "false",
                                 "inchesDesignElementLength": null,
                                 "isDesignElementWidthRequired": false,
                                 "isDesignElementLengthRequired": false
                              },
                              {
                                 "zoneID": "ZN100010",
                                 "zoneName": "Zone 10 Shower Seat Top",
                                 "globalProductID": "DA6D2069-399E-EB11-AFCB-0050568014E3",
                                 "edgeDetailID": null,
                                 "selectedInstallMethods": [
                                    "PIM00010",
                                    "PIM00084"
                                 ],
                                 "IsDesignElementWidthRequired": "false",
                                 "inchesDesignElementWidth": null,
                                 "IsDesignElementLengthRequired": "false",
                                 "inchesDesignElementLength": null,
                                 "isDesignElementWidthRequired": false,
                                 "isDesignElementLengthRequired": false
                              },
                              {
                                 "zoneID": "ZN200000",
                                 "zoneName": "Zone 00 Dry Off Tile Pan",
                                 "globalProductID": "83C30369-399E-EB11-AFCB-0050568014E3",
                                 "edgeDetailID": null,
                                 "selectedInstallMethods": null,
                                 "IsDesignElementWidthRequired": "false",
                                 "inchesDesignElementWidth": null,
                                 "IsDesignElementLengthRequired": "false",
                                 "inchesDesignElementLength": null,
                                 "isDesignElementWidthRequired": false,
                                 "isDesignElementLengthRequired": false
                              }
                           ]
                        }
                     ]
                  }
               ]
            }
            ,
            callConfig
         )

         if (response.status == 200) {
            //consoleError("japi reponse: " + stringify(response))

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

      consoleLog('get authConfig.authToken.slice(-12): ' + (authJConfig.authToken).slice(-12))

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
            "builderReference": rows[0].builderReference,
            "builderRegionReference": rows[0].builderRegionReference,
            "communityReferenceNumber": rows[0].communityReferenceNumber,
            "buyerReferenceNumber": rows[0].buyerReferenceNumber,
            "scenarioName": rows[0].scenarioName
         },
            callConfig
         )

         if (response.status == 200) {
            //consoleError("japi reponse: " + stringify(response))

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


         const response = await axios.post(authJConfig.jApiUrlPart + url, {
            "scenarioName": rows[0].scenarioName,
            "srcScenarioId": rows[0].srcScenarioId,
            "userEmail": rows[0].userEmail,
            "doNotUseWHC": rows[0].doNotUseWHC,

         },
            callConfig
         )

         if (response.status == 200) {
            //consoleError("japi reponse: " + stringify(response))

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

   async updateScenario(url, dt) {

      try {

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };


         const response = await axios.post(authJConfig.jApiUrlPart + url + "/" + rows[0].srcScenarioId, {
            "scenarioName": rows[0].scenarioName,
            "userEmail": rows[0].userEmail,

         },
            callConfig
         )

         if (response.status == 200) {
            //consoleError("japi reponse: " + stringify(response))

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

   async deleteScenario(url, dt) {

      try {

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const response = await axios.delete(authJConfig.jApiUrlPart + url + "/" + rows[0].scenarioId, {
            "scenarioName": rows[0].scenarioName,
            "userEmail": rows[0].userEmail,

         },
            callConfig
         )

         if (response.status == 200) {
            //consoleError("japi reponse: " + stringify(response))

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


   /// end of the class
}
export default new Axiosj_API();