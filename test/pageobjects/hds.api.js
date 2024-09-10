import { config } from '../../wdio.conf';
import { consoleError, consoleLog, expectResponseTimeToBeLessThanX, expectStatusContains, expectStatusToBeOK, expectToBeEqual, expectToBeFalse, expectToBeTrue, expectToContainTextFF, expectToNotToContainTextF, getDateCurrent, getSharedStore, markAPITestFailed, markAPITestPassed, randomNum, randomText, setSharedStore } from '../helpers/customcommands';
const axios = require('axios')
const fs = require('fs')
const path = require('path')
import authConfig from '../data/api/hdsAPI.json';
import extAuthConfig from '../data/api/hdsExtAPI.json';
import dmhUATAuthConfig from '../data/api/dmhUATAPI.json';
const { parse, stringify, toJSON, fromJSON } = require('flatted');

import data from "../../test/utility/appData";
//import { error, log } from 'console';

const envUrl = new data().getUrl()

////AXIOS GLOBALS
axios.defaults.headers.common['Content-Type'] = 'application/json'
axios.defaults.headers.common['Connection'] = 'keep-alive'

class APIException extends Error {
   constructor(message) {
      super(message);
      this.name = "API_response_status";
   }
}

class AxiosAPI {

   async assertResponse(response, resTime, factor = 1) {
      await markAPITestPassed("response.status: " + response.status, "", 'passed');
      await expectResponseTimeToBeLessThanX(resTime, (new data().getResTimeAllowedN()) * factor);
      await setSharedStore("apiResponseStatus", response.status);
   }

   async validateToken() {

      let jsonDoc = path.join(__dirname, '../data/api/dmhUATAPI.json');

      if ((process.env.ENV).trim() == "UAT") {
         consoleLog("validateToken-env : " + process.env.ENV)
         jsonDoc = path.join(__dirname, '../data/api/hdsExtAPI.json');
         //consoleLog("authConfig.authToken 00: " + (authConfig.authToken).slice(-10));
      } else if ((process.env.ENV).trim() == "HDSAPIQA") {
         consoleLog("validateToken-env: " + process.env.ENV)
         jsonDoc = path.join(__dirname, '../data/api/hdsAPIQA.json');
      } else if ((process.env.ENV).trim() == "QA") {
         consoleLog("validateToken-env: " + (process.env.ENV).trim())
         jsonDoc = path.join(__dirname, '../data/api/hdsAPI.json');
      }

      return this.jsonReader(jsonDoc, async (err, fileData) => {

         let currentime = parseInt(new Date().getTime() / 1000);

         consoleLog("currentime: " + currentime + " fileData.expires_in: " + parseInt(fileData.expires_in))

         if (err) {
            consoleLog(err);
         } else {
            if ((process.env.ENV).trim() == "QA") {
               // let authTokenExpirationTime = 7140 ///119*60  //29*60 1740;  // 29 min- 30min - - 1 min
               // in sec // 1679402757
               if (currentime > (parseInt(fileData.tokenGenetrateTime) + parseInt(fileData.expires_in))) {
                  return await this.createToken('auth/token', "QA_token_expired")
               } else {
                  consoleLog("QA_token_Not_Expired");
                  await markAPITestPassed("QA_auth_token_is_valid");
                  return await setSharedStore("apiResponseStatus", 199)   /// 199 dummy status
               }

            } else if ((process.env.ENV).trim() == "DMH") {
               if (currentime > (parseInt(fileData.tokenGenetrateTime) + parseInt(fileData.expires_in))) {
                  return await this.createTokenDMH('auth/token', "DMH_token_expired")
               } else {
                  consoleLog("DMH_token_Not_Expired");
                  await markAPITestPassed("DMH_auth_token_is_valid");
                  return await setSharedStore("apiResponseStatus", 199)   /// 199 dummy status
               }
            } else if ((process.env.ENV).trim() == "UAT") {

               consoleLog("UAT parseInt(fileData.tokenGenetrateTime): " + (parseInt(fileData.tokenGenetrateTime)))

               if (currentime > (parseInt(fileData.tokenGenetrateTime) + parseInt(fileData.expires_in))) {
                  return await this.createTokenExt()
               } else {
                  consoleLog("UAT_Token_Not_Expired");
                  await markAPITestPassed("UAT_access_token_is_valid");
                  return await setSharedStore("apiResponseStatus", 199)
               }
            } else if ((process.env.ENV).trim() == "HDSAPIQA") {

               consoleLog("UAT parseInt(fileData.tokenGenetrateTime): " + (parseInt(fileData.tokenGenetrateTime)))

               if (currentime > (parseInt(fileData.tokenGenetrateTime) + parseInt(fileData.expires_in))) {
                  return await this.createTokenQA()
               } else {
                  consoleLog("HDSAPIQA_Token_Not_Expired");
                  await markAPITestPassed("HDSAPIQA_access_token_is_valid");
                  return await setSharedStore("apiResponseStatus", 199)
               }
            }
         }
      })
   }

   async initializeParams(dt) {
      const rows = dt.hashes();
      //temp for communityRefNum
      // await setSharedStore("communityRefNum", rows[0].builderCommunityReferenceNumber)
      await setSharedStore("communityNameFixed", rows[0].communityNameFixed)
      await setSharedStore("builderReferenceNumber", rows[0].builderReferenceNumber)
      await setSharedStore("builderRegionReference", rows[0].builderRegionReference)
      await setSharedStore("nonExistingBuilderCommunityRefNum", rows[0].nonExistingBuilderCommunityRefNum)
      await setSharedStore("communityNameFixed", rows[0].communityNameFixed)
      await setSharedStore("closedCommunityName", rows[0].closedCommunityName)
      await setSharedStore("builderFloorplanReferenceNumberIn", rows[0].builderFloorplanReferenceNumber)

   }

   ///////// community api = communities 
   async createCommunity(url = "community", dt, statusForbidden = 'false') {

      try {

         const rows = dt.hashes();

         //consoleLog("getauthorizeToken(): " + this.getauthorizeToken().slice(-12))
         //consoleLog("getSharedStore(authToken)120--: " + await getSharedStore("auth_token"))

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const commRefNum = rows[0].builderCommunityReferenceNumber + getDateCurrent() + "_" + randomNum(1000, 100)  /// CRN - range [10-99]
         const rndText = randomText(3)
         const commName = ((process.env.ENV).trim() == "UAT") ? rndText + rows[0].communityName + '_ext ' + commRefNum : rndText + rows[0].communityName + ' ' + commRefNum  // xxxComm apitest CRN2343423

         const builderReferenceNumber = ((process.env.ENV).trim() == "DMH") ? "BLD0001" : rows[0].builderReferenceNumber;  /// "Taylor Morrison",

         consoleLog("api endpoint: " + url + " CommunityName: " + commName)
         //consoleLog("authConfig.authToken saved: " + (authConfig.authToken).slice(-12))

         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": builderReferenceNumber, // rows[0].builderReferenceNumber, /// "Taylor Morrison",
            "builderRegionReference": rows[0].builderRegionReference,
            "communityName": commName,  // apiTest TanComm_20230328_989
            "builderCommunityReferenceNumber": commRefNum
         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            // consoleLog(url + "response: " + stringify(response))
            await setSharedStore("commTitleSmall", commName)
            await setSharedStore("communityNamefp", commName)
            await setSharedStore("communityRefNum", commRefNum)
            await setSharedStore("createCommunityCRN", commRefNum)  /// CRNoftheDay == the value to be used in subseqent tests in the test-suite

            await markAPITestPassed(url + " API success response - builderCommunityRefNum: " + commRefNum)

            consoleLog(url + " success - CRN: " + await getSharedStore("communityRefNum"))
            await this.assertResponse(response, resTime, 2) /// factor = 2 

         }
         //  else {
         //    throw new Error(stringify(error.response.data))
         // }

      } catch (error) {
         consoleError("error: " + stringify(error.response))

         await setSharedStore("apiResponseStatus", error.status);

         consoleLog("statusForbidden: " + statusForbidden)
         if (!statusForbidden) {
            await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText) + " - " + JSON.stringify(error.data))
            throw new Error(stringify(error.response.data))
         }
         else
            throw new Error(stringify(error.response.data))
      }
   }

   async getauthorizeToken() {

      ///      Authorization: ((process.env.ENV).trim() == "UAT") ? 'Bearer ' + extAuthConfig.authToken : authConfig.authToken

      let authorizationToken = '';

      //consoleLog("getSharedStore(auth_token): " + await getSharedStore("auth_token"))

      if ((process.env.ENV).trim() == "UAT") {
         consoleLog('get extAuthConfig.authToken.slice(-12): ' + (extAuthConfig.authToken).slice(-12))

         if (await getSharedStore("auth_access_Token"))
            authorizationToken = await getSharedStore("auth_access_Token")
         else
            authorizationToken = 'Bearer ' + extAuthConfig.authToken;

      } else if ((process.env.ENV).trim() == "DMH") {
         //         consoleLog('get dmhUATAuthConfig.authToken.slice(-12): ' + (dmhUATAuthConfig.authToken).slice(-12))

         if (await getSharedStore("auth_token"))
            authorizationToken = await getSharedStore("auth_token")
         else
            authorizationToken = dmhUATAuthConfig.authToken;
      }
      else {
         consoleLog('get authConfig.authToken.slice(-12): ' + (authConfig.authToken).slice(-12))

         if (await getSharedStore("auth_token"))
            authorizationToken = await getSharedStore("auth_token")
         else
            authorizationToken = authConfig.authToken;
      }

      consoleLog("authorizationToken returned: " + authorizationToken.slice(-12))

      return authorizationToken;
   }

   async updateCommunity(url = 'community', dt, existingComm = '', nameOrRegion = '') {

      consoleLog('update existing communiity: ' + existingComm)
      try {
         const rows = dt.hashes();

         let communityName = rows[0].communityName + ' edt_' + randomNum(100)

         if (await getSharedStore("communityNamefp")) {
            communityName = await getSharedStore("communityNamefp") + ' edt_' + randomNum(100)
         }

         consoleLog("new communityName: " + communityName)
         await setSharedStore("commTitleSmall", communityName)

         let builderReferenceNumber = ((process.env.ENV).trim() == "DMH") ? "BLD0001" : rows[0].builderReferenceNumber;  /// "Taylor Morrison",

         let builderRegionReference = rows[0].builderRegionReference // NC

         if (existingComm == "nonexisting" && nameOrRegion == "Name")
            builderReferenceNumber = builderReferenceNumber + "AA";
         if (existingComm == "nonexisting" && nameOrRegion == "Region")
            builderRegionReference = builderRegionReference + "AA";

         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber;

         if (await getSharedStore("communityRefNum")) {
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")
         }

         return await this.modifyCommunity(url, builderReferenceNumber, builderRegionReference, communityName, builderCommunityReferenceNumber, existingComm);

      } catch (error) {
         consoleError("Err_response.status: " + stringify(error.response));

         throw new Error(stringify(error.response.data))
      }
   }

   async updateCommunityDt(url = 'community', dt) {

      try {
         const rows = dt.hashes();

         const communityName = rows[0].communityName + ' edt_' + randomNum(100)
         const builderReferenceNumber = ((process.env.ENV).trim() == "DMH") ? "BLD0001" : rows[0].builderReferenceNumber;  /// "Taylor Morrison",
         const builderRegionReference = rows[0].builderRegionReference // NC
         const builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber;

         return await this.modifyCommunity(url, builderReferenceNumber, builderRegionReference, communityName, builderCommunityReferenceNumber, 'existing');

      } catch (error) {
         consoleError("Err_response.status: " + stringify(error.response));

         throw new Error(stringify(error.response.data))
      }
   }

   async modifyCommunity(url, builderReferenceNumber, builderRegionReference, communityName, builderCommunityReferenceNumber, existingComm) {

      consoleLog("api endpoint: " + url + " CommunityName: " + communityName)

      try {
         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": builderReferenceNumber,
            "builderRegionReference": builderRegionReference,
            "communityName": communityName,
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber
         },
            callConfig
         )

         const resTime = Date.now() - startTime;

         await setSharedStore("commTitleSmall", communityName)
         // await setSharedStore("communityRefNum", builderCommunityReferenceNumber) // not required

         if (existingComm == "nonexisting")
            await expectStatusContains(response.data.errorMessage, "Unable to find HDS Subscriber/Builder");

         await markAPITestPassed(url + " API success | modified Community-Name: " + communityName);

         consoleLog("updateCommunity res.status: " + response.status);

         await this.assertResponse(response, resTime)

         //return response.statusText;

      } catch (error) {
         consoleError("Err_response.status: " + stringify(error.response));

         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async updateFloorplan(url = 'floorplan', dt, builderRefNum = false) {

      try {
         const rows = dt.hashes();
         let
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,  /// "TM_BuildRefNo_2023032700102",
            planNumber = rows[0].planNumber, //"2023032701",
            planName = rows[0].planName,  //"apitest Plan2023032701 edit01",
            squareFootage = rows[0].squareFootage,
            builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber // 20230327001

         if (await getSharedStore("builderCommunityReferenceNumber"))
            builderCommunityReferenceNumber = await getSharedStore("builderCommunityReferenceNumber")

         if (await getSharedStore("builderFloorplanReferenceNumber"))
            builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")

         if (builderRefNum)
            builderFloorplanReferenceNumber = builderFloorplanReferenceNumber + randomNum(100)

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         consoleLog("api endpoint: " + url + " | update floorplan")
         const builderReferenceNumber = ((process.env.ENV).trim() == "DMH") ? "BLD0001" : rows[0].builderReferenceNumber;  /// "Taylor Morrison",

         const startTime = Date.now();
         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": builderReferenceNumber, /// "Taylor Morrison",
            "builderRegionReference": rows[0].builderRegionReference,
            "builderFloorplanReferenceNumber": builderFloorplanReferenceNumber,
            "planNumber": planNumber,
            "planName": planName,
            "squareFootage": squareFootage,
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber
         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         await markAPITestPassed(url + " api success response - builderFloorplanRefNum: " + builderFloorplanReferenceNumber)
         await this.assertResponse(response, resTime)
         consoleLog("builderFloorplanRefNum: " + builderFloorplanReferenceNumber)
         consoleLog("builderCommunityRefNum: " + builderCommunityReferenceNumber)
         //consoleLog(JSON.stringify(response.data))

      } catch (error) {
         // await markAPITestFailed("FLOORPLAN api status" + error.status)
         // consoleLog(stringify())
         // consoleError(stringify(error))

         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async createFloorplanForCommunity(url = 'floorplan', dt) {
      try {

         let rows = dt.hashes();

         const randNum = randomNum();

         const
            planNumber = rows[0].planNumber + getDateCurrent() + "_" + randNum, // "2023032701",
            planName = rows[0].planName + getDateCurrent() + "_" + randNum, //"apitest Plan2023032701",
            squareFootage = rows[0].squareFootage, // 200
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber + getDateCurrent() + "_" + randNum // "TM_BuildRefNo_2023032700101 added01",

         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber

         if (await getSharedStore("communityRefNum"))
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")
         else if (builderCommunityReferenceNumber == 'BFP')
            throw new Error('communityRefNum is not found!');

         consoleLog("communityRefNum: | builderCRN: " + await getSharedStore("communityRefNum") + " | " + builderCommunityReferenceNumber)

         await this.floorplan(url, rows, builderFloorplanReferenceNumber, planNumber, planName, squareFootage, builderCommunityReferenceNumber);

      } catch (error) {
         consoleError(stringify(error))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + JSON.stringify(error.statusText))
         await setSharedStore("apiResponseStatus", error.status);
         throw new Error(stringify(error.response.data))
      }
   }

   async createFloorplan(url = 'floorplan', dt) {
      try {

         let rows = dt.hashes();

         const
            randNum = randomNum(),
            planNumber = rows[0].planNumber + getDateCurrent() + "_" + randNum, // "FP230327_124",
            planName = rows[0].planName + getDateCurrent() + "_" + randNum,
            squareFootage = rows[0].squareFootage,
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber + getDateCurrent() + "_" + randNum // "TM_BuildRefNo_2023032700101 added01",

         await this.floorplan(url, rows, builderFloorplanReferenceNumber, planNumber, planName, squareFootage, rows[0].builderCommunityReferenceNumber);

      } catch (error) {
         consoleError(stringify(error))
         //await markAPITestFailed("FLOORPLAN api status" + )

         consoleError("error.res: " + (error.status))
         //consoleError("(error.res.stText): " + (error.statusText))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);
         throw new Error(stringify(error.response.data))
      }
   }

   async createFloorplanMuiltiBRN(url = 'floorplan', dt, multipleBRN = "false") {
      try {
         let rows = dt.hashes();

         const
            randNum = randomNum(),
            planName = (rows[0].planName === "PN") ? rows[0].planName + getDateCurrent() + "_" + randNum : rows[0].planName,
            squareFootage = rows[0].squareFootage,
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber == "BFP" ? rows[0].builderFloorplanReferenceNumber + getDateCurrent() + "_" + randNum : rows[0].builderFloorplanReferenceNumber  // "TM_BuildRefNo_2023032700101 added01",

         consoleLog("createFloorplanMuiltiBRN() createCommunityCRN | communityRefNum : " + await getSharedStore("createCommunityCRN") + " | " + await getSharedStore("communityRefNum"))

         let builderCommunityReferenceNumber = '';

         let planNumber = (rows[0].planNumber === "FP") ? rows[0].planNumber + getDateCurrent() + "_" + randNum : rows[0].planNumber // "FP230327_124",

         if (await getSharedStore("createCommunityCRN") != "createCommunityCRN")
            builderCommunityReferenceNumber = await getSharedStore("createCommunityCRN")
         else
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         if (multipleBRN && await getSharedStore("FPNumForMultipleBRN"))
            planNumber = await getSharedStore("FPNumForMultipleBRN")

         consoleLog("FPNumForMultipleBRN: " + await getSharedStore("FPNumForMultipleBRN"))

         await this.floorplan(url, rows, builderFloorplanReferenceNumber, planNumber, planName, squareFootage, builderCommunityReferenceNumber);

      } catch (error) {
         //await markAPITestFailed("FLOORPLAN api status" + )

         consoleError("error.res: " + stringify(error.response))
         //consoleError("(error.res.stText): " + (error.statusText))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText) + " - " + JSON.stringify(error.data))
         await setSharedStore("apiResponseStatus", error.status);
         throw new Error(stringify(error.response.data))
      }
   }

   async floorplan(url, rows, builderFloorplanReferenceNumber, planNumber, planName, squareFootage, builderCommunityReferenceNumber) {

      try {
         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const builderReferenceNumber = ((process.env.ENV).trim() == "DMH") ? "BLD0001" : rows[0].builderReferenceNumber;  /// "Taylor Morrison",

         consoleError('api endpoint: ' + url);

         const startTime = Date.now()

         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": builderReferenceNumber,
            "builderRegionReference": rows[0].builderRegionReference,
            "builderFloorplanReferenceNumber": builderFloorplanReferenceNumber,
            "planNumber": planNumber,
            "planName": planName,
            "squareFootage": squareFootage,
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber
         },
            callConfig
         )

         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await setSharedStore("builderFloorplanReferenceNumber", builderFloorplanReferenceNumber);
            await setSharedStore("communityRefNum", builderCommunityReferenceNumber);

            await setSharedStore("FPNumForMultipleBRN", planNumber);

            await markAPITestPassed(url + " api success response, Floorplan BRN: " + builderFloorplanReferenceNumber + " CRN: " + builderCommunityReferenceNumber)
            consoleLog("512L CRN: " + await getSharedStore("communityRefNum"));
            consoleLog("floorplan() completed - BFP: " + await getSharedStore("builderFloorplanReferenceNumber") + "\n response.data: " + JSON.stringify(response.data));

         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }
      } catch (error) {

         consoleError("error: " + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async createTokenExt() {

      // consoleLog("envUrl.ssoUrl: " + envUrl.UAT_Oauth2_URL)

      const callConfig = {
         headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            /// the username-password object used from postman request, the encoded form used here
            // auth: {
            //    username: '0oa31n39sddzUxusE1d7',
            //    password: 'Gxx6Ud-LODvhC8B-iqBN7XyiVXb9imCBy61ptdPR'
            // }
            Authorization: "Basic MG9hMzFuMzlzZGR6VXh1c0UxZDc6R3h4NlVkLUxPRHZoQzhCLWlxQk43WHlpVlhiOWltQ0J5NjFwdGRQUg=="
         }
      };

      //envUrl.UAT_Oauth2_URL, 
      //

      const startTime = Date.now()

      const response = await axios.post(
         envUrl.UAT_Oauth2_URL,
         {},
         callConfig
      )
      // .then(function (response) {
      //    console.log(response);
      // }) 
      // .catch(function (error) {
      //    console.error((error))
      // });


      await this.assertResponse(response, Date.now() - startTime)
      await setSharedStore("apiResponseStatus", response.status)

      await markAPITestPassed("AUTH-TOKEN API Success Response")

      if (response.status == 200) {
         this.jsonDocfn(response)
      } else {
         return response.status; /// non-200 
      }
   }

   async createTokenDMH(url = "auth/token", token) {
      try {

         const apiToken = require('../data/api/dmhUATAPI.json');
         consoleError(url + " endpoint" + " | " + token + " process.env.ENV: " + process.env.ENV);
         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url, {
            grant_type: apiToken.grant_type, //"urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: apiToken.assertion
         },
            //callConfig
         )
         const resTime = Date.now() - startTime;
         consoleLog(url + " api response.status: " + response.status)

         await setSharedStore("apiResponseStatus", response.status)

         await markAPITestPassed(url + " API success response-env: " + process.env.ENV)

         if (response.status == 200) {
            await this.assertResponse(response, resTime)

            this.jsonDocfn(response);
         } else {
            return response.status; /// non-200 
         }

      } catch (error) {
         consoleError(stringify(error))

         consoleError("(error): " + JSON.stringify(error.message))
         await markAPITestFailed(url + " respnse status: " + (error.status) + " - error message: " + (error.message))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async createToken(url = "auth/token", token) {
      try {

         const apiToken = require('../data/api/hdsAPI.json');
         consoleError("api endpoint: " + url + " | " + token + " process.env.ENV:  " + process.env.ENV);
         const startTime = Date.now()

         const response = await axios.post(config.v2apiEndPoint + url, {
            grant_type: apiToken.grant_type, //"urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: apiToken.assertion
         },
         )
         await this.assertResponse(response, Date.now() - startTime)
         consoleLog(url + " api response.status: " + response.status)

         await setSharedStore("apiResponseStatus", response.status)

         await markAPITestPassed(url + " API success response-env:" + process.env.ENV)

         if (response.status == 200) {
            this.jsonDocfn(response);
         } else {
            return response.status; /// non-200 
         }

      } catch (error) {
         consoleError("613L error" + stringify(error.response))

         consoleError("(error): " + JSON.stringify(error.response.message))
         await markAPITestFailed(url + " API status: " + (error.status) + " - response message" + (error.response.message))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async createTokenQA(url = "auth/token", token) {
      try {

         const apiToken = require('../data/api/hdsAPIQA.json');
         consoleError("api endpoint: " + url + " | " + token + " process.env.ENV:  " + process.env.ENV);
         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url, {
            grant_type: apiToken.grant_type, //"urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: apiToken.assertion
         },
         )
         await this.assertResponse(response, Date.now() - startTime)
         await markAPITestPassed(url + " API success response-env:" + process.env.ENV)

         if (response.status == 200) {
            this.jsonDocfn(response);
         } else {
            return response.status; /// non-200 
         }

      } catch (error) {
         consoleError("613L error" + stringify(error.response))
         consoleError("(error): " + JSON.stringify(error.message))

         //throw new APIException(error.status);
      }
   }

   jsonDocfn(response) {

      //consoleLog("jsonDocfn(response): " + JSON.stringify(response.status.))

      let jsonDoc;

      if ((process.env.ENV).trim() == "QA")
         jsonDoc = path.join(__dirname, '../data/api/hdsAPI.json');

      if ((process.env.ENV).trim() == "UAT")
         jsonDoc = path.join(__dirname, '../data/api/hdsExtAPI.json');

      if ((process.env.ENV).trim() == "DMH")
         jsonDoc = path.join(__dirname, '../data/api/dmhUATAPI.json');

      if ((process.env.ENV).trim() == "HDSAPIQA")
         jsonDoc = path.join(__dirname, '../data/api/hdsAPIQA.json');

      consoleLog('jsondoc-env: ' + jsonDoc);

      this.jsonReader(jsonDoc, (err, fileData) => {
         if (err) {
            consoleError(err);
         } else {
            //const authTokenExpirationTime = 1800;
            ///const currentime = (new Date().getTime() / 1000)  // in sec

            if (response.data.token) {
               fileData.authToken = response.data.token;
               authConfig.authToken = response.data.token; /// required 

               setSharedStore("auth_token", authConfig.authToken)

               consoleLog("jsonDocfn authConfig.slice(-12) : " + (authConfig.authToken).slice(-12));
               consoleLog("jsonDocfn response.data.token.slice(-12) : " + (response.data.token).slice(-12));
            }
            if (response.data.access_token) {
               fileData.authToken = response.data.access_token;
               fileData.expires_in = response.data.expires_in;
               extAuthConfig.authToken = response.data.access_token;

               setSharedStore("auth_access_token", authConfig.authToken)

               consoleLog("extAuthConfig.slice(-12) : " + (extAuthConfig.authToken).slice(-12));
            }

            fileData.tokenGenetrateTime = parseInt((new Date().getTime() / 1000)); // in sec

            fs.writeFile(jsonDoc, JSON.stringify(fileData, null, 2), (err) => {
               if (err)
                  consoleError(err);
               else {
                  consoleLog('writeFile done - env: ' + (process.env.ENV).trim());
                  return response.status;
               }
            });
         }
      });
   }

   async validateApiErrorResponse(text) {
      /// await expectToContainTextFF(JSON.stringify(), "Cannot change floorplan for a lot that has any design scenarios in any jobs")
      if (await getSharedStore("apiResponseData"))
         await expectToContainTextFF(await getSharedStore("apiResponseData"), text)
      else {
         await markAPITestFailed('error message not found')
      }
   }

   async validateApiResponseStatus(api, status = 200) {

      consoleError(api + " | " + status + " status - apiResponseStatus " + await getSharedStore('apiResponseStatus'))

      if (status)
         status = parseInt(status);

      if (await getSharedStore('apiResponseStatus') === status)
         await expectStatusToBeOK(await getSharedStore('apiResponseStatus'), status)  // 200 OK
      else if (await getSharedStore('apiResponseStatus') === 199)
         await markAPITestPassed("TOKEN api skipped")
      else if (await getSharedStore('apiResponseStatus') >= 400)
         await markAPITestFailed(api + " response status " + await getSharedStore('apiResponseStatus'))
      else
         await markAPITestFailed(api + " response status: " + await getSharedStore('apiResponseStatus'))

   }

   async expectedAPIResponseStatus(api, status = 200) {

      try {
         status = parseInt(status);

         if (await getSharedStore('apiResponseStatus') === 200) {
            await expectStatusToBeOK(await getSharedStore('apiResponseStatus'), status)  // 200 OK
         } else if (await getSharedStore('apiResponseStatus') === 400) {
            await expectToBeEqual(await getSharedStore('apiResponseStatus'), status)  // 200 OK
         } else {
            await markAPITestFailed(api + " response status: " + await getSharedStore("apiResponseStatus"))
            if (await getSharedStore('apiResponseStatus') != 400)
               throw new APIException(await getSharedStore("apiResponseStatusText"))
         }

      } catch (error) {
         await markAPITestFailed(api + " response error_status: " + error)
         throw new Error(stringify(error.response.data))
      }
   }

   jsonReader(filePath, cback) {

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

   async createLot(url = "lot", dt, address = false, lotBRN = false) {

      try {
         const rows = dt.hashes();
         const rndNum = randomNum();
         let
            builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber, // 20230327001
            street = rndNum + " London Lane lot",
            builderLotReferenceNumber = "", //rows[0].builderLotReferenceNumber + getDateCurrent() + "_" + rndNum,
            lotNumber = '';

         if (await getSharedStore("communityRefNum"))
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         if ((rows[0].lotNumber).indexOf("xx") > 0)
            lotNumber = (rows[0].lotNumber).replace('xx', '') + getDateCurrent() + "_" + rndNum
         else
            lotNumber = rows[0].lotNumber

         if ((rows[0].builderLotReferenceNumber).indexOf("xx") > 0)
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber.replace('xx', '') + getDateCurrent() + "_" + rndNum;
         else
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber

         if (address) {
            street = rndNum + " NEW LONDON EDT"
         }

         const builderReferenceNumber = ((process.env.ENV).trim() == "DMH") ? "BLD0001" : rows[0].builderReferenceNumber;  /// "Taylor Morrison",

         consoleError(url + " api response")

         // await this.lot(url, builderReferenceNumber, rows, builderCommunityReferenceNumber, lotNumber, street, builderLotReferenceNumber, callConfig, lotBRN);

         await this.newLot(url, builderReferenceNumber, rows, builderCommunityReferenceNumber, lotNumber, street, builderLotReferenceNumber, lotBRN);

      } catch (error) {

         //consoleError("(error.res.data): " + JSON.stringify(error.data))
         consoleError("error: " + stringify(error.response))
         await markAPITestFailed(url + " api response: " + (error.status) + " - " + (error.statusText) + " - " + JSON.stringify(error.data))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async newLot(url, builderReferenceNumber, rows, builderCommunityReferenceNumber, lotNumber, street, builderLotReferenceNumber, lotBRN) {
      try {

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         const startTime = Date.now();
         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": builderReferenceNumber, /// "Taylor Morrison",
            "builderRegionReference": rows[0].builderRegionReference, //"NC"
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber, // "2023040499",
            "lotNumber": lotNumber, // "LN2023040511",
            "lotAddress": {
               "street": street.toUpperCase(),
               "street2": "BUCKINGHAM PALACE ROAD",
               "city": "ILGLI CITY",
               "state": "CA",
               "zipCode": "95086"
            },
            "communityLotTypeId": rows[0].communityLotTypeId, // "HOMEBUYER_SPEC",
            "builderLotReferenceNumber": builderLotReferenceNumber, // "LRN040401",
            "active": rows[0].active
         },
            callConfig
         )

         const resTime = Date.now() - startTime;

         consoleLog((url + " api success, LRN: " + builderLotReferenceNumber + " CRN: " + builderCommunityReferenceNumber))

         if (response.status == 200) {

            await setSharedStore("communityRefNum", builderCommunityReferenceNumber);
            await setSharedStore("builderLotReferenceNumber", builderLotReferenceNumber);

            await markAPITestPassed(url + " api success, LRN: " + builderLotReferenceNumber + " CRN: " + builderCommunityReferenceNumber);

            if (!(await getSharedStore("commTitleSmall")))
               await setSharedStore("commTitleSmall", rows[0].communityName);

            if (lotBRN)
               await expectStatusContains(response.data.errorMessage, "Detected existing active lot for lot number");
            await this.assertResponse(response, resTime)
            consoleLog("builderLotReferenceNumber: " + builderLotReferenceNumber);
            //consoleLog(stringify(response))
         } else {
            await markAPITestFailed("LOT api errorMessage: " + JSON.stringify(response.data.errorMessage) + " - Status: " + response.status + " error.response.message: " + JSON.stringify(error.status));
         }

      } catch (error) {

         //consoleError("(error.res.data): " + JSON.stringify(error.data))
         consoleError("error: " + stringify(error.response))
         await markAPITestFailed(url + " api response: " + JSON.stringify(error.name) + " - " + JSON.stringify(error.message))
         await setSharedStore("apiResponseStatus", JSON.stringify(error.status));

         throw new Error(stringify(error.response.data))
      }
   }

   async createLotSA(url = "lot", dt, address = false, lotBRN = false) {
      try {
         const rows = dt.hashes();
         const rndNum = randomNum();

         let
            builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber, // 20230327001
            street = rndNum + " London LotSA",
            builderLotReferenceNumber = "", //rows[0].builderLotReferenceNumber + getDateCurrent() + "_" + rndNum,
            lotNumber = '';

         if ((rows[0].lotNumber).indexOf("xx") > 0)
            lotNumber = (rows[0].lotNumber).replace('xx', '') + getDateCurrent() + "_" + rndNum
         else
            lotNumber = rows[0].lotNumber

         if ((rows[0].builderLotReferenceNumber).indexOf("xx") > 0)
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber.replace('xx', '') + getDateCurrent() + "_" + rndNum
         else
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber

         if (address) {
            street = rndNum + " NEW LONDON EDT"
         }

         const builderReferenceNumber = ((process.env.ENV).trim() == "DMH") ? "BLD0001" : rows[0].builderReferenceNumber;  /// "Taylor Morrison",

         consoleError('api endpoint: ' + url)

         await this.newLot(url, builderReferenceNumber, rows, builderCommunityReferenceNumber, lotNumber, street, builderLotReferenceNumber, lotBRN);

      } catch (error) {

         consoleError("error.res: " + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText) + " - " + JSON.stringify(error.data))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }


   async buyerActionReused(url = "buyer", dt, reuseLot = 'reuseLot') {
      try {
         const rows = dt.hashes();
         const rndTxt = randomText(3)
         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,  // 'crn'  
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // 'lrn'
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber, // 'bpf'

            builderBuyerReferenceNumber = 'BYR' + getDateCurrent() + "_" + randomNum(100), // new

            addStreet = randomNum(100) + " Buyer Ave Str",
            buyerType = rows[0].type,
            lastName = rndTxt + rows[0].lastName,
            firstName = (rows[0].firstName).replace('xx', rndTxt)

         if (await getSharedStore("communityRefNum"))
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         if (await getSharedStore("builderLotReferenceNumber"))
            builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber")

         if (await getSharedStore("builderFloorplanReferenceNumber"))
            builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")

         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, false, buyerType, reuseLot);

      } catch (error) {

         await markAPITestFailed("buyer api failed: " + error)
         consoleError(stringify(error))
      }
   }

   async newBuyer(url = "buyer", dt) {
      try {
         const rows = dt.hashes();
         consoleLog("newBuyer")
         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // "LRN040401"
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,

            builderBuyerReferenceNumber = rows[0].builderBuyerReferenceNumber,

            addStreet = randomNum(100) + " Buyer Ave Str",
            buyerType = rows[0].type,
            lastName = rows[0].lastName,
            firstName = (rows[0].firstName).replace('xx', randomText(3))

         if (await getSharedStore("builderLotReferenceNumber"))
            builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber")

         if (await getSharedStore("communityRefNum"))
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         if (await getSharedStore("builderFloorplanReferenceNumber"))
            builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")

         if (builderBuyerReferenceNumber == "BYR")
            builderBuyerReferenceNumber = 'BYR' + getDateCurrent() + "_" + randomNum(100);

         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, false, buyerType, "buyerAction");

      } catch (error) {
         consoleError(error)
      }
   }

   async newBuyerSA(url = "buyer", dt, errExpected = '') {
      try {
         const rows = dt.hashes();
         // consoleLog("newBuyer")
         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // "LRN040401"
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,

            builderBuyerReferenceNumber = rows[0].builderBuyerReferenceNumber,

            addStreet = randomNum(100) + " Standalone Buyer Enclave",
            buyerType = rows[0].type,
            lastName = rows[0].lastName,
            firstName = (rows[0].firstName).replace('xx', randomText(3))


         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, false, buyerType, "newBuyerSA", errExpected);

      } catch (error) {
         consoleError(error)
      }
   }

   async buyerStored(url = "buyer", dt, isEdit = false, cancelProject = '') {
      try {
         const rows = dt.hashes();
         consoleLog("buyerAction -- isEdit: " + isEdit)
         let builderCommunityReferenceNumber,
            builderLotReferenceNumber, // "LRN040401"
            builderFloorplanReferenceNumber,

            builderBuyerReferenceNumber,

            addStreet = randomNum(100) + " Buyer Ave Str",
            buyerType = rows[0].type,
            lastName = rows[0].lastName,
            firstName = (rows[0].firstName).replace('xx', randomText(3)),
            buyerAction = "buyer Cancel";

         if (await getSharedStore("communityRefNum"))
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         if (await getSharedStore("builderLotReferenceNumber"))
            builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber")

         if (await getSharedStore("builderFloorplanReferenceNumber"))
            builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")

         if (await getSharedStore("builderBuyerReferenceNumber"))
            builderBuyerReferenceNumber = await getSharedStore("builderBuyerReferenceNumber")

         if (isEdit) {
            if (cancelProject == '') {
               buyerType = 'Spec Home'  /// Home Buyer, Spec Home, Spec Home Buyer, Model Buyer
               const ranTxt = randomText(2);
               firstName = firstName + 'edt' + ranTxt
               lastName = rows[0].lastName + ranTxt
               addStreet = addStreet + ranTxt
            }

         }
         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, isEdit, buyerType, buyerAction);

      } catch (error) {
         consoleError(error)
      }
   }

   async buyerEdit(url = "buyer", dt, isEdit = false) {
      try {

         consoleLog("buyerAction -- isEdit: " + isEdit)

         const rows = dt.hashes();
         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // "LRN040401"
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,
            builderBuyerReferenceNumber = rows[0].builderBuyerReferenceNumber,

            addStreet = randomNum(100) + " Buyer Ave Str",
            buyerType = rows[0].type,
            lastName = rows[0].lastName,
            firstName = (rows[0].firstName).replace('xx', randomText(3)),

            buyerAction = "buyerEdit";

         if (await getSharedStore("builderLotReferenceNumber"))
            builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber")

         if (await getSharedStore("communityRefNum"))
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         if (await getSharedStore("builderFloorplanReferenceNumber"))
            builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")

         if (await getSharedStore("builderBuyerReferenceNumber"))
            builderBuyerReferenceNumber = await getSharedStore("builderBuyerReferenceNumber")

         if (isEdit) {
            buyerType = 'Spec Home'  /// Home Buyer, Spec Home, Spec Home Buyer, Model Buyer
            const ranTxt = randomText(2);
            firstName = firstName + ' Edt' + ranTxt
            lastName = rows[0].lastName + " " + ranTxt
            addStreet = addStreet + ranTxt
         }

         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, isEdit, buyerType, buyerAction);

      } catch (error) {
         consoleError(error)
      }
   }

   async buyerEditFixed(url = "buyer", dt, isEdit = false) {
      try {

         consoleLog("buyerEditFixed -- isEdit: " + isEdit)

         const rows = dt.hashes();
         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // "LRN040401"
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,
            builderBuyerReferenceNumber = rows[0].builderBuyerReferenceNumber,

            addStreet = randomNum(100) + " Buyer Ave Str",
            buyerType = rows[0].type,
            lastName = rows[0].lastName,
            firstName = (rows[0].firstName).replace('xx', randomText(3)),

            buyerAction = "buyerEditFixed";

         // if (await getSharedStore("builderLotReferenceNumber"))
         //    builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber")

         // if (await getSharedStore("communityRefNum"))
         //    builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         // if (await getSharedStore("builderFloorplanReferenceNumber"))
         //    builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")

         // if (await getSharedStore("builderBuyerReferenceNumber"))
         //    builderBuyerReferenceNumber = await getSharedStore("builderBuyerReferenceNumber")

         if (isEdit) {
            buyerType = 'Spec Home'  /// Home Buyer, Spec Home, Spec Home Buyer, Model Buyer
            const ranTxt = randomText(2);
            firstName = firstName + ' Edt' + ranTxt
            lastName = rows[0].lastName + " " + ranTxt
            addStreet = addStreet + ranTxt
         }

         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, isEdit, buyerType, buyerAction);

      } catch (error) {
         consoleError(error)
      }
   }

   async buyerWithDesignEdit(url = "buyer", dt, isEdit = false) {
      try {

         consoleLog("buyerWithDesignEdit -- isEdit: " + isEdit)

         const rows = dt.hashes();
         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // "LRN040401"
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,
            builderBuyerReferenceNumber = rows[0].builderBuyerReferenceNumber,

            addStreet = randomNum(100) + " Buyer Ave Str",
            buyerType = rows[0].type,
            lastName = rows[0].lastName,
            firstName = (rows[0].firstName).replace('xx', randomText(3)),

            buyerAction = "buyerWithDesignEdit";

         // if (await getSharedStore("builderLotReferenceNumber"))
         //    builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber")

         // if (await getSharedStore("communityRefNum"))
         //    builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         // if (await getSharedStore("builderFloorplanReferenceNumber"))
         //    builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")

         // if (await getSharedStore("builderBuyerReferenceNumber"))
         //    builderBuyerReferenceNumber = await getSharedStore("builderBuyerReferenceNumber")

         if (isEdit) {
            buyerType = 'Spec Home'  /// Home Buyer, Spec Home, Spec Home Buyer, Model Buyer
            const ranTxt = randomText(2);
            firstName = firstName + ' Edt' + ranTxt
            lastName = rows[0].lastName + " " + ranTxt
            addStreet = addStreet + ranTxt
         }
         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, isEdit, buyerType, buyerAction);

      } catch (error) {
         consoleError(error)
      }
   }

   async buyerAction(url = "buyer", dt, isEdit = false, cancelProject = '') {
      try {
         const rows = dt.hashes();
         consoleLog("buyerAction -- isEdit: " + isEdit)
         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // "LRN040401"
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,

            builderBuyerReferenceNumber = rows[0].builderBuyerReferenceNumber,

            addStreet = randomNum(100) + " Buyer Ave Str",
            buyerType = rows[0].type,
            lastName = rows[0].lastName,
            firstName = (rows[0].firstName).replace('xx', randomText(3)),

            buyerAction = "buyer";

         if (await getSharedStore("builderLotReferenceNumber"))
            builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber")

         if (await getSharedStore("communityRefNum"))
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         if (await getSharedStore("builderFloorplanReferenceNumber"))
            builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")

         // if (await getSharedStore("builderBuyerReferenceNumber"))
         //    builderBuyerReferenceNumber = await getSharedStore("builderBuyerReferenceNumber")

         if (builderBuyerReferenceNumber == "BYR")
            builderBuyerReferenceNumber = 'BYR' + getDateCurrent() + "_" + randomNum(100);

         if (isEdit) {
            if (cancelProject == '') {
               buyerType = 'Spec Home'  /// Home Buyer, Spec Home, Spec Home Buyer, Model Buyer
               const ranTxt = randomText(2);
               firstName = firstName + 'edt' + ranTxt
               lastName = rows[0].lastName + ranTxt
               addStreet = addStreet + ranTxt
            }
            buyerAction = cancelProject;

         } else {
            if (!await getSharedStore("builderBuyerReferenceNumber"))
               builderBuyerReferenceNumber = 'BYR' + getDateCurrent() + "_" + randomNum(100);
         }

         await setSharedStore("BFP_canceled", builderFloorplanReferenceNumber)

         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, isEdit, buyerType, buyerAction);

      } catch (error) {
         consoleError(error)
      }
   }

   async buyerActionDT(url = "buyer", dt, isEdit = false, cancelProject = '') {
      try {
         const rows = dt.hashes();
         consoleLog("buyerActionDT() -- isEdit: " + isEdit)
         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // "LRN040401"
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,

            builderBuyerReferenceNumber = rows[0].builderBuyerReferenceNumber,

            addStreet = randomNum(100) + " Buyer Ave Str",
            buyerType = rows[0].type,
            lastName = rows[0].lastName,
            firstName = (rows[0].firstName).replace('xx', randomText(3))

         if (isEdit) {
            if (cancelProject == '') {
               buyerType = 'Spec Home'  /// Home Buyer, Spec Home, Spec Home Buyer, Model Buyer
               const ranTxt = randomText(2);
               firstName = firstName + 'edt' + ranTxt
               lastName = rows[0].lastName + ranTxt
               addStreet = addStreet + ranTxt
            }
         } else {
            if (!await getSharedStore("builderBuyerReferenceNumber"))
               builderBuyerReferenceNumber = 'BYR' + getDateCurrent() + "_" + randomNum(100);
         }

         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, isEdit, buyerType, "buyerActionDT");

      } catch (error) {
         consoleError(error)
      }
   }

   async buyerSA_comm(url = "buyer", dt,) {

      try {
         const rows = dt.hashes();
         const isEdit = false;
         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // "LRN040401"
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,
            builderBuyerReferenceNumber = rows[0].builderBuyerReferenceNumber,
            addStreet = randomNum(100) + " Buyer Ave Str",
            buyerType = rows[0].type,
            lastName = rows[0].lastName,
            firstName = (rows[0].firstName).replace('xx', randomText(3))

         if (builderBuyerReferenceNumber == "BYR")
            builderBuyerReferenceNumber = 'BYR' + getDateCurrent() + "_" + randomNum(100);

         if (await getSharedStore("builderFloorplanReferenceNumber")) {
            builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")
         }

         if (await getSharedStore("builderLotReferenceNumber"))
            builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber")

         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, isEdit, buyerType, "buyerLot");

      } catch (error) {
         await markAPITestFailed("buyer api failed: " + error)
         consoleError(stringify(error))
      }
   }

   async buyerActionLot(url = "buyer", dt, isEdit = false, fpType = 'same') {

      // consoleLog("api endpoint: " + url + " | edit: " + isEdit + " fpType: " + fpType)

      const rows = dt.hashes();

      let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,
         builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // "LRN040401"
         builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,
         builderBuyerReferenceNumber = rows[0].builderBuyerReferenceNumber,
         addStreet = randomNum(100) + " Buyer Plane",
         buyerType = rows[0].type,
         lastName = rows[0].lastName,
         firstName = (rows[0].firstName).replace('xx', randomText(3))

      if (isEdit) {
         buyerType = 'Spec Home'  /// Home Buyer, Spec Home, Spec Home Buyer, Model Buyer
         const ranTxt = randomText(2);
         firstName = firstName + 'edt' + ranTxt
         lastName = rows[0].lastName + ranTxt
         addStreet = addStreet + ranTxt
      }

      if (builderBuyerReferenceNumber == "BYR")
         builderBuyerReferenceNumber = 'BYR' + getDateCurrent() + "_" + randomNum(100);

      if (await getSharedStore("builderFloorplanReferenceNumber")) {
         builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")
      }

      if (fpType == "different") {
         builderFloorplanReferenceNumber = await getSharedStore("BFP_canceled")
      }

      if (await getSharedStore("communityRefNum")) {
         builderCommunityReferenceNumber = await getSharedStore("communityRefNum")
      }

      if (await getSharedStore("builderLotReferenceNumber"))
         builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber")

      await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, isEdit, buyerType, "buyerLot");

      // } catch (error) {
      //    await markAPITestFailed("buyer api failed: " + error)
      //    consoleError(stringify(error))
      // }
   }

   async updateBuyer(url = "buyer", dt, isEdit = false) {

      // consoleLog("api endpoint: " + url + " | edit: " + isEdit + " fpType: " + fpType)

      const rows = dt.hashes();

      let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,
         builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // "LRN040401"
         builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,
         builderBuyerReferenceNumber = rows[0].builderBuyerReferenceNumber,
         addStreet = randomNum(100) + " Buyer Ave Street",
         buyerType = rows[0].type,
         lastName = rows[0].lastName,
         firstName = (rows[0].firstName).replace('xx', randomText(3))

      // if (await getSharedStore("builderBuyerReferenceNumber"))
      //    builderBuyerReferenceNumber = await getSharedStore("builderBuyerReferenceNumber")

      if (await getSharedStore("builderFloorplanReferenceNumber")) {
         builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")
      }

      // if (await getSharedStore("communityRefNum")) {
      //    builderCommunityReferenceNumber = await getSharedStore("communityRefNum")
      // }

      builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber") ? await getSharedStore("builderLotReferenceNumber") : builderLotReferenceNumber;

      await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, isEdit, buyerType, "updateBuyer");

   }

   async buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, street, isEdit = false, buyerType = '', buyerMethod = 'buyer', errExpected = '') {

      try {
         let rndNum = randomNum(10000)

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         consoleError("api endpoint: " + url + " Scenario: " + buyerMethod);

         const builderReferenceNumber = ((process.env.ENV).trim() == "DMH") ? "BLD0001" : rows[0].builderReferenceNumber;  /// "Taylor Morrison",
         const startTime = Date.now()

         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": builderReferenceNumber,
            "builderRegionReference": rows[0].builderRegionReference,
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber,
            "builderLotReferenceNumber": builderLotReferenceNumber,
            "builderFloorplanReferenceNumber": builderFloorplanReferenceNumber,
            "builderBuyerReferenceNumber": builderBuyerReferenceNumber,
            "address": {
               "street": street,
               "street2": "Middle Street",
               "city": "Leavesden City",
               "state": "CA",
               "zipCode": "95088"
            },
            "firstName": firstName,
            "lastName": lastName + buyerType,
            "active": rows[0].active,
            "designCompleteByDate": rows[0].designCompleteByDate,
            "salesContractDate": rows[0].salesContractDate,
            "type": buyerType,
            "basePrice": 500000.00,
            "designer": '',
            "homePhone": "425-222-" + rndNum,
            "workPhone": "425-333-" + rndNum,
            "otherPhone": "425-444-" + rndNum
         },
            callConfig
         )

         const resTime = Date.now() - startTime;

         //consoleError("buyer() response: " + stringify(response))
         if (response.status == 200) {
            consoleError("buyer() response: " + JSON.stringify(response.data))

            await expectStatusToBeOK(response.status, 200)

            // await setSharedStore("apiResponseStatus", response.status);

            await setSharedStore("communityRefNum", builderCommunityReferenceNumber)
            await setSharedStore("builderFpRefNum", builderFloorplanReferenceNumber)
            await setSharedStore("builderLotRefNum", builderLotReferenceNumber)
            await setSharedStore("builderBuyerReferenceNumber", builderBuyerReferenceNumber);
            await setSharedStore("BuyerTypeOption", buyerType)
            await setSharedStore("buyerLastName", lastName + buyerType)

            await setSharedStore("apiResponseStatus", response.status)
            await setSharedStore("apiResponseData", response.status + ' -- ' + JSON.stringify(response.statusText) + ' -- ' + JSON.stringify(response.data.errorMessage));
            await this.assertResponse(response, resTime)
            consoleLog("apiResponseStatus: " + await getSharedStore("apiResponseStatus"))

            if (isEdit)
               await markAPITestPassed(url + " api success ByrRN: " + builderBuyerReferenceNumber + " | CRN: " + builderCommunityReferenceNumber + " | LRN: " + builderLotReferenceNumber + " | FBRN: " + builderFloorplanReferenceNumber + " | lastName : " + lastName + buyerType + " | active: " + rows[0].active + ", isUpdate " + isEdit + " buyerMethod: " + buyerMethod);
            else {
               await markAPITestPassed(url + " api success ByrRN: " + builderBuyerReferenceNumber + " | CRN: " + builderCommunityReferenceNumber + " | LRN: " + builderLotReferenceNumber + " | FBRN: " + builderFloorplanReferenceNumber + " | lastName : " + lastName + buyerType + " | buyerMethod: " + buyerMethod);
            }
            consoleLog("CRN: " + builderCommunityReferenceNumber)
            consoleLog("FBRN: " + builderFloorplanReferenceNumber)
            consoleLog("LRN: " + builderLotReferenceNumber)
            consoleLog("ByrRN: " + builderBuyerReferenceNumber);
            consoleLog("BuyerFirstName : " + lastName + buyerType)
            consoleLog("BuyerFirstName : " + firstName)

         } else {
            //consoleError("buyer() response: " + stringify(response))
            // consoleError("buyer() response.message: " + JSON.stringify(response.statusText))
            consoleError("Buyer not created - status: " + response.status);
            await markAPITestFailed(url + " api response: " + response.status + " - " + JSON.stringify(response.errorMessage) + " buyer_action: " + buyerMethod);

            consoleLog("CommunityRefNum: " + builderCommunityReferenceNumber)
            consoleLog("FloorplanRefNum: " + builderFloorplanReferenceNumber)
            consoleLog("LotRefNum: " + builderLotReferenceNumber)
            consoleLog("BuyerRefNum: " + builderBuyerReferenceNumber);
            //consoleLog("response.data.errorMessage: " + response.data.errorMessage);
            consoleError("Buyer not created | buyer() completed----");
         }

      } catch (error) {
         consoleError("response: " + stringify(error.response))
         consoleError("(error.message): " + JSON.stringify(error.message))
         // consoleError("(error.res.data): " + JSON.stringify(error.response.config)) /// error.response.message is verified
         if (errExpected)
            await markAPITestPassed(url + " api response: " + error.status + " - " + JSON.stringify(error.message));
         else
            await markAPITestFailed(url + " api response: " + error.status + " - " + JSON.stringify(error.message));

         await setSharedStore("apiResponseStatus", error.status)
         await setSharedStore("apiResponseData", error.status + " | " + JSON.stringify(error.message))

      }
   }

   async buyerSelections(url, dt) {

      try {
         const rows = dt.hashes();
         consoleError("api endpoint: " + url);

         // const lod = ((process.env.ENV).trim() == "UAT") ? rows[0].UAT_LOD : rows[0].lod
         const lod = rows[0].UAT_LOD

         const builderReferenceNumber = ((process.env.ENV).trim() == "DMH") ? "BLD0001" : rows[0].builderReferenceNumber;  /// "Taylor Morrison",
         const startTime = Date.now();

         const response = await axios.get(config.v2apiEndPoint + url, {
            params: {
               "builderReferenceNumber": builderReferenceNumber,
               "builderRegionReference": rows[0].builderRegionReference,
               "builderCommunityReferenceNumber": rows[0].builderCommunityReferenceNumber,
               "builderLotReferenceNumber": rows[0].builderLotReferenceNumber,
               "lod": lod,
               "partialSelections": rows[0].partialSelections
            },
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         });


         const resTime = Date.now() - startTime;

         // consoleLog(url + " api response " + stringify(response))

         consoleLog(url + " api response " + JSON.stringify(response.data) + " CRN: " + await getSharedStore("communityRefNum"));

         if (response.status == 200) {

            consoleLog(url + " response " + JSON.stringify(response.data))

            await setSharedStore("communityRefNum", rows[0].builderCommunityReferenceNumber);
            await markAPITestPassed(url + " api success, CRN: " + await getSharedStore("communityRefNum") + " response.data: " + JSON.stringify(response.data));
            await this.assertResponse(response, resTime)
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }
      } catch (error) {
         consoleError("error - " + stringify(error.response))
         // consoleError("error.message - " + stringify(error.message))
         // await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         //await setSharedStore("apiResponseStatus", error.status);         
         throw new Error(stringify(error.response.data))
      }
   }

   async lifestyleOptions(url = 'lifestyle/options', dt) {
      try {
         const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         let today = new Date().toISOString().slice(0, 10)

         consoleError("api endpoint: " + url)
         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url, {
            "Lot_GRID": rows[0].LOT_GRID,  // "204203_test1", //Trina Test-CW1//// this is manually 
            "Options": [
               {
                  "quantity": rows[0].quantity, //1,
                  "itemNumber": rows[0].itemNumber,  // "FN09.340ddsd",
                  "itemName": rows[0].itemName,  //"Chrome Hardware Finish Package - Delta Woodhurst",
                  "transactionDate": today,  // "2022-12-12 16:12:05",
                  "deposit": 0.0,
                  "comments": null,
                  "buyerPrice": rows[0].buyerPrice, // 0
                  "serviceBalance": rows[0].serviceBalance, //0
                  "categoryName": rows[0].categoryName, //"Plumbing",
                  "categoryGroupName": rows[0].categoryGroupName,// "Bath Faucets",
                  "tag": null,
                  "roomGrid": rows[0].roomGrid, //"109",
                  "isUpgrade": rows[0].isUpgrade, // false,
                  "components": [
                     {
                        "modelNumber": null,
                        "skuNumber": "73224",
                        "brand": "Delta Faucet Company",
                        "componentName": rows[0].componentName, // "Woodh",
                        "styleName": null
                     }
                  ]
               }
               , {
                  "quantity": 1,
                  "itemNumber": "DHMFN09.340",
                  "itemName": "TanChrome Finish - Omega Woodhurst DMH",
                  "transactionDate": today,
                  "deposit": 0.0,
                  "comments": null,
                  "buyerPrice": 0.0,
                  "serviceBalance": 0.0,
                  "categoryName": "Plumbing",
                  "categoryGroupName": "Bath Faucets",
                  "tag": null,
                  "roomGrid": "102",
                  "isUpgrade": false,
                  "components": [
                     {
                        "modelNumber": null,
                        "skuNumber": "P2168-15",
                        "brand": "Progress Lighting II",
                        "componentName": "Fleet Collection Four-Light Bath & Vanity",
                        "styleName": null
                     }
                  ]
               }
            ]
         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         //consoleError(url + " api | errMsg: " + stringify(response))
         consoleError(url + " api | errMsg: " + JSON.stringify(response.data))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));

            await setSharedStore("LSOitemNumber", rows[0].itemNumber)
            await setSharedStore("LSOitemName", rows[0].itemName)

         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res: " + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + JSON.stringify(error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async quoteStatusUpdate_Fr_CW_LS(url = 'quote/statusupdate', dt) {

      try {

         const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         //let designId = rows[0].designId_CW;


         let signedOn = new Date().toISOString().slice(0, 10);
         consoleLog("api endpoint: " + url)
         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url, {
            "jobId": rows[0].JobId,
            "LOT_GRID": rows[0].LOT_GRID,
            "DesignDetails": [{
               "id": rows[0].designId_Fr,
               "DMH_Status": rows[0].DMH_Status,
               "serviceOfferingId": 4,
               "signedOn": signedOn,
               "designerEmail": ''
            },
            {
               "id": rows[0].designId_CW,
               "DMH_Status": rows[0].DMH_Status,
               "serviceOfferingId": 2,
               "signedOn": signedOn,
               "designerEmail": ''
            },
            {
               "id": rows[0].designId_Fr,
               "serviceOfferingId": 1,
               "DMH_Status": rows[0].DMH_Status,
               "signedOn": signedOn,
               "designerEmail": null
            }]
         },
            callConfig
         )
         const resTime = Date.now() - startTime;
         consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data.errorMessage));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res: " + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }


   async quoteStatusUpdate_Fr_CW(url = 'quote/statusupdate', dt, service) {

      try {

         const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         let signedOn = new Date().toISOString().slice(0, 10);
         consoleLog("api endpoint: " + url)

         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url, {
            "jobId": rows[0].JobId,
            "LOT_GRID": rows[0].LOT_GRID,
            "DesignDetails": [{
               "id": rows[0].designId_Fr,
               "DMH_Status": rows[0].DMH_Status,
               "serviceOfferingId": 4,
               "signedOn": signedOn,
               "designerEmail": ''
            },
            {
               "id": rows[0].designId_CW,
               "DMH_Status": rows[0].DMH_Status,
               "serviceOfferingId": 2,
               "signedOn": signedOn,
               "designerEmail": ''
            }]
         },
            callConfig
         )
         const resTime = Date.now() - startTime;
         consoleError(url + " api | response.data: " + JSON.stringify(response.data))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res: " + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async quoteStatusUpdate(url = 'quote/statusupdate', dt, service) {

      try {

         const rows = dt.hashes();
         // import qs from 'qs';

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         let designId = rows[0].designId;

         let signedOn = new Date().toISOString().slice(0, 10);
         console.log('signedOn ' + signedOn);

         if (service == 'CW_and_Flooring')
            designId = [rows[0].designId + rows[0].designId1]

         consoleLog("service: " + service + " scenarioIds: " + designId)
         consoleLog("api endpoint: " + url)
         const startTime = Date.now();


         const response = await axios.post(config.v2apiEndPoint + url, {
            "jobId": rows[0].JobId,
            "LOT_GRID": rows[0].LOT_GRID,
            "DesignDetails": [{
               "id": designId,
               "DMH_Status": rows[0].DMH_Status,
               "serviceOfferingId": rows[0].serviceOfferingId,
               "signedOn": signedOn,
               "designerEmail": ''
            }]
         },
            callConfig
         )
         const resTime = Date.now() - startTime;
         consoleError(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data))
         // consoleError(url + " api | response: " + stringify(response))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await setSharedStore("apiResponseStatus", response.status);

            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("error.res: " + stringify(error.response.data))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + JSON.stringify(error.response.data))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response))
      }
   }


   async quotabilityValidation(url = 'quote/quotabilityvalidation', dt, scene) {

      try {

         const rows = dt.hashes();
         // import qs from 'qs';

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         let designId = rows[0].designId;

         consoleLog("scenario: " + scene + " scenarioIds: " + designId)

         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url, {
            "jobId": rows[0].JobId,
            "LOT_GRID": rows[0].LOT_GRID,
            "DesignDetails": [{
               "id": designId,
               "serviceOfferingId": rows[0].serviceOfferingId,
            }]
         },
            callConfig
         )
         const resTime = Date.now() - startTime;
         consoleError(url + " api | errMsg: " + JSON.stringify(response.data))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await expectToContainTextFF(JSON.stringify(response.data), "quotabilityCheck")
            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));

         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err: " + stringify(error.response))
         await markAPITestFailed(url + " API response: " + JSON.stringify(error.response.status))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async CW_DesignCreate(url = "CWDesign/create", dt) {
      try {
         const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         consoleLog("api endpoint: " + url)

         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url, {
            "buyerBuilderReferenceNumber": rows[0].buyerBuilderReferenceNumber,
            "DesignName": rows[0].DesignName + " " + getDateCurrent(),
         },
            callConfig
         )

         const resTime = Date.now() - startTime;
         consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res: " + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async CW_DesignAltAreasUpdate(url = "CWDesignAltAreas/update", isSelected, groupHistoryId, designId) {

      try {
         // const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         consoleLog("api endpoint: " + url)

         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url, {

            "designId": designId,
            "altAreas": [
               {
                  "groupHistoryId": groupHistoryId,
                  "isSelected": isSelected
               }]
         },
            callConfig
         )
         const resTime = Date.now() - startTime;
         consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            const altAreasUpdateJSON = JSON.stringify(response.data)
            await markAPITestPassed(url + " api response message: " + altAreasUpdateJSON);
            await setSharedStore("altAreasJSON", altAreasUpdateJSON);

         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res " + (error.statusText) + "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async CW_DesignAreaDetails(url = 'CWDesign/AreaDetails', designId) {

      try {

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         consoleLog("api endpoint: " + url)
         const startTime = Date.now();

         const response = await axios.get(config.v2apiEndPoint + url + '?designId=' + designId,
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.data.errorMessage)
            consoleError(api + " api | errMsg: " + JSON.stringify(response.data.errorMessage))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await expectToContainTextFF(JSON.stringify(response.data), "scenarioName")

            await setSharedStore("apiResponseJson", JSON.stringify(response.data))

            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));

         } else {
            await markAPITestFailed(url + " api NoOK_response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res:" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + stringify(error.data))
         await setSharedStore("apiResponseStatus", error.status);
         await setSharedStore("apiResponseStatusText", stringify(error.statusText));
      }
   }

   async CW_DesignOptionalZones(url = 'CWDesign/OptionalZones', designareaId) {
      try {

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         consoleLog("api endpoint: " + url)

         const startTime = Date.now();

         const response = await axios.get(config.v2apiEndPoint + url + '?DesignAreaID=' + designareaId,
            callConfig
         )
         const resTime = Date.now() - startTime;

         consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await expectToContainTextFF(JSON.stringify(response.data), "optionalZones")
            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res " + (error.statusText) + "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async CW_DesignAddOptionalArea(url = 'CWDesign/AddOptionalArea', areaId, designId) {
      try {
         // const rows = dt.hashes();

         await this.addRemoveOptionalArea(url, areaId, designId);

      } catch (error) {
         consoleError("err.res " + (error.statusText)) //+ "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async CW_DesignRemoveOptionalArea(url = 'CWDesign/RemoveOptionalArea', areaId, designId) {
      try {
         // const rows = dt.hashes();

         await this.addRemoveOptionalArea(url, areaId, designId);

      } catch (error) {
         consoleError("err.res " + (error.statusText)) //+ "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async addRemoveOptionalArea(url, areaId, designId) {
      const callConfig = {
         headers: {
            Authorization: await this.getauthorizeToken()
         }
      };
      consoleLog("api endpoint: " + url);
      const startTime = Date.now();


      const response = await axios.post(config.v2apiEndPoint + url, {
         "areaID": areaId,
         "designId": designId
      },
         callConfig
      );
      const resTime = Date.now() - startTime;

      // consoleError(url + " api errorMessage response.config: " + JSON.stringify(response.config))
      consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage));

      if (response.status == 200) {
         await this.assertResponse(response, resTime)
         await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
      } else {
         await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
      }
   }

   ////quote/ServiceOfferings?Lot_GRID=L-217930
   async getQuoteServiceOfferings(url = 'quote/ServiceOfferings', Lot_GRID) {
      try {

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         consoleLog("api endpoint: " + url)
         const startTime = Date.now();

         const response = await axios.get(config.v2apiEndPoint + url + '?Lot_GRID=' + Lot_GRID,
            callConfig
         )
         const resTime = Date.now() - startTime;

         if (response.data)
            consoleError(url + " api | response.data: " + JSON.stringify(response.data))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await expectToContainTextFF(JSON.stringify(response.data), "serviceOfferings")
            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));

         } else {

            await markAPITestFailed(url + " api response -00000: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res " + (error.statusText) + "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         //throw new APIException(error.status)

      }
   }

   async flooringdesign_ProductCategories(url = 'flooringdesign/ProductCategories') {
      try {

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         consoleLog("api endpoint: " + url)
         const startTime = Date.now();


         const response = await axios.get(config.v2apiEndPoint + url,
            callConfig
         )
         const resTime = Date.now() - startTime;

         //  consoleError(url + " api | res.data: " + JSON.stringify(response.data))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)

            await expectToContainTextFF(JSON.stringify(response.data), "productCategories")
            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res " + (error.statusText) + "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async selectAltArea(designID, grpId, isSelected) {

      await expectToContainTextFF(await getSharedStore("apiResponseJson"), `GroupHistoryId_DAAGV":${grpId},"associationGroupName_DAAGV":null,"associationGroupDescription_DAAGV":null,"isSelected_DAAGV":${isSelected}`)
   }

   async floorplan_reversible(url = 'Floorplan/reversible', floorGrid, isReversible, expectedError = false) {
      try {

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         if (isReversible != "reversible")
            expectedError = true;

         consoleLog("api endpoint: " + url + ' isReversible: ' + isReversible)
         const startTime = Date.now();


         const response = await axios.get(config.v2apiEndPoint + url + "?Floorplan_GRID=" + floorGrid,
            callConfig
         )
         const resTime = Date.now() - startTime;

         //https://HDSAPI-dev.interiorlogicgroup.com/hds/api/v2/Floorplan/reversibleFloorplan/reversible?Floorplan_GRID=FP00083

         // consoleError(url + " api | errMsgResponse: " + stringify(response))

         //consoleError(url + " api | data: " + JSON.stringify(response.data))
         consoleError(url + " api | statusText: " + JSON.stringify(response.statusText))


         if (response.status == 200) {
            await this.assertResponse(response, resTime)

            if (isReversible == "reversible")
               await expectToContainTextFF(JSON.stringify(response.data), `"allDiagramsReversible":true`)
            else
               await expectToContainTextFF(JSON.stringify(response.data), `"allDiagramsReversible":false`)

            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         // consoleError("err " + stringify(error.response))
         await markAPITestFailed(url + " API response: " + stringify(error.response))
         // await setSharedStore("apiResponseStatus", error.status);

         if (expectedError)
            await expectToContainTextFF(stringify(error.response), `"allDiagramsReversible":false`)

         if (!expectedError)
            throw new Error(stringify(error.response.data))
      }
   }

   async buyer_reversePlan(url = 'buyer/reverse-plan', lotGrid, reversePlanFlag, expectedError = false) {
      try {
         // const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         consoleLog("api endpoint: " + url)
         const startTime = Date.now();


         const response = await axios.post(config.v2apiEndPoint + url, {

            "lotGRID": lotGrid, //Trina Test-CW1
            "reversePlanFlag": reversePlanFlag

         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            //await expectToContainTextFF(JSON.stringify(response.data), "AddOptionalArea")
            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res " + (error.statusText)) //+ "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         //if (!expectedError)  // not to be executed if expected status is 500
         //   throw new APIException(error.status);
      }
   }

   async cwdesign_applyCrossrounding(url = 'cwdesign/applycrossrounding', designId, areasCount) {
      try {
         // const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         consoleLog("api endpoint: " + url + " |  crossRounding_areas: " + areasCount)
         const startTime = Date.now();


         const response = await axios.post(config.v2apiEndPoint + url, {
            "designId": designId,
         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)

            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res " + (error.statusText)) //+ "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);
         throw new Error(stringify(error.response.data))
      }
   }

   async cwdesign_getCrossrounding(url = "cwdesign/crossrounding", designId) {
      try {

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         consoleLog("api endpoint: " + url)
         const startTime = Date.now();


         const response = await axios.get(config.v2apiEndPoint + url + "?designId=" + designId,
            callConfig
         )
         const resTime = Date.now() - startTime;

         consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            //await expectToContainTextFF(JSON.stringify(response.data), 'canApplyCrossRounding');
            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
            return JSON.stringify(response.data);

         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res " + (error.statusText) + "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async getJournal(url = "journal", jobId) {
      try {

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         consoleLog("api endpoint: " + url)

         const startTime = Date.now();

         const response = await axios.get(config.v2apiEndPoint + url + "?jobId=" + jobId,
            callConfig
         )
         const resTime = Date.now() - startTime;

         consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage))

         await this.assertGetResponse(response, url, 'journalEntryId');
         await this.assertResponse(response, resTime)


      } catch (error) {
         consoleError("err.res " + (error.statusText) + "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         // throw new APIException(error.status);
      }
   }

   async flooringDesign_adjustment(url = "flooringdesign/adjustment", designId, roomGrid, adjustmentId = '') {

      try {
         // const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         consoleLog("api endpoint: " + url)

         adjustmentId = await getSharedStore("newAdjustment_id") ? await getSharedStore("newAdjustment_id") : adjustmentId
         consoleLog(url + " api | " + await getSharedStore("newAdjustment_id"))

         const startTime = Date.now();
         const response = await axios.post(config.v2apiEndPoint + url,
            {
               "id": adjustmentId,
               "designID": designId,
               "roomGRID": roomGrid,
               "externalProductId": "9FC70369-399E-EB11-AFCB-0050568014E3",
               "description": "description adjustment 001 " + designId + "--" + roomGrid + " " + randomText(),
               "amount": randomNum(2000, 1000),
               "reasonId": 3,
               "note": designId + "--" + roomGrid + " notes adjustment note001"
            },
            callConfig
         )
         const resTime = Date.now() - startTime;
         consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage))

         // consoleLog("2494: " + stringify(response))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)

            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));

            await setSharedStore("newAdjustment_id", JSON.stringify(response.data.id))


         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err.res " + (error.statusText)) //+ "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);
         throw new Error(stringify(error.response.data))
      }
   }

   async design_adjustments(url = "CWDesign/adjustments", designId, isCWadjustment = false, adjustmentId = 0) {
      try {

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         let urlPart = "?designId=" + designId + "&includeNotInUse=true&includeInstallMethods=false";

         if (isCWadjustment)
            urlPart = "?designID=" + designId;

         consoleLog("GET " + url + urlPart + " api ")
         const startTime = Date.now();

         const response = await axios.get(config.v2apiEndPoint + url + urlPart,
            callConfig
         )
         const resTime = Date.now() - startTime;

         consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage))
         await this.assertResponse(response, resTime)

         if (isCWadjustment)
            await this.assertGetResponse(response, url, 'totalAdjustmentAmount');
         else {
            await this.assertGetResponse(response, url, 'flooringAdjustment');
            if (adjustmentId > 0)
               await expectToNotToContainTextF(JSON.stringify(response.data), adjustmentId);
         }

      } catch (error) {
         // consoleError("err.res " + (error) + "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.response) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         // throw new APIException(error.status);
      }
   }

   async assertGetResponse(response, url, resText) {

      try {
         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status);
            await expectToContainTextFF(JSON.stringify(response.data), resText);
            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));

         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }
      } catch (error) {
         consoleError("error: " + error)
      }
   }

   async cwdesign_undoCrossrounding(url = 'cwdesign/undocrossrounding', designId) {
      try {
         // const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         consoleLog("api endpoint: " + url)

         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url, {

            "designId": designId,

         },
            callConfig
         )
         const resTime = Date.now() - startTime;

         consoleError(url + " api | errMsg: " + JSON.stringify(response.data.errorMessage))
         await this.assertResponse(response, resTime)

         await this.assertPostResponse(response, url);

      } catch (error) {
         consoleError("err.res " + (error.statusText)) //+ "\n" + stringify(error.response))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.statusText))
         await setSharedStore("apiResponseStatus", error.status);

         throw new Error(stringify(error.response.data))
      }
   }

   async assertPostResponse(response, url) {
      if (response.status == 200) {
         await setSharedStore("apiResponseStatus", response.status);
         //await expectToContainTextFF(JSON.stringify(response.data), "AddOptionalArea")
         await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
      } else {
         await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
      }
   }

   async validateResData(crossroundStr, str) {

      await expectToContainTextFF(crossroundStr, str)
      //await expectToContainTextFF(crossroundStr, `"isCrossRoundingApplied":true`)  /// `"isCrossRoundingApplied":true`
   }

   // ##POST /hds/api/v2/flooringdesign/CopyScenario
   async copyFlooringDesignScenario(url = 'flooringdesign//CopyScenario', dt) {
      try {
         const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         consoleLog(url + " api endpoint: " + parseInt(await getSharedStore("targetScenerioId")))

         const targetDesignId = parseInt(await getSharedStore("targetScenerioId")) ? await getSharedStore("targetScenerioId") : rows[0].targetFlooringDesignId;

         // ##POST /hds/api/v2/flooringdesign/CopyScenario
         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url,
            {
               "sourceFlooringDesignId": rows[0].sourceFlooringDesignId,
               "targetFlooringDesignId": targetDesignId,
               "doNotUseWHC": rows[0].doNotUseWHC,
               "validateOnly": rows[0].validateOnly,
            },
            callConfig
         )
         const resTime = Date.now() - startTime;

         //consoleError(url + " api | errMsg: " + stringify(response))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)

            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err 2446L-- " + stringify(error.response))
         consoleError("err.res " + (error.message))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.message))
         await setSharedStore("apiResponseStatus", error.status);
         throw new Error(stringify(error.response.data))
      }
   }

   async copyCWdesignScenario(url = 'cwdesign//CopyScenario', dt) {
      try {
         const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         consoleLog(url + " api endpoint: " + parseInt(await getSharedStore("targetScenerioId")))

         const targetDesignId = parseInt(await getSharedStore("targetScenerioId")) ? await getSharedStore("targetScenerioId") : rows[0].targetCWDesignId;

         // ##POST /hds/api/v2/flooringdesign/CopyScenario
         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url,
            {
               "sourceCWDesignId": rows[0].sourceCWDesignId,
               "targetCWDesignId": targetDesignId,
               "doNotUseWHC": rows[0].doNotUseWHC,
               "validateOnly": rows[0].validateOnly,
            },
            callConfig
         )
         const resTime = Date.now() - startTime;

         //consoleError(url + " api | errMsg: " + stringify(response))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)

            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err- " + stringify(error.response))
         // consoleError("err.res " + (error.message))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.message))
         await setSharedStore("apiResponseStatus", error.status);
         throw new Error(stringify(error.response.data))
      }
   }


   async Job_updadeCosts(url = 'job/UpdateCosts', jobId) {
      try {
         //const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };

         consoleLog(url + " api endpoint: ")

         const startTime = Date.now();

         const response = await axios.post(config.v2apiEndPoint + url,
            {
               "JobId": jobId,
               "ServiceOfferingID": 2,
            },
            callConfig
         )
         const resTime = Date.now() - startTime;

         //consoleError(url + " api | errMsg: " + stringify(response))

         if (response.status == 200) {
            await this.assertResponse(response, resTime)

            await markAPITestPassed(url + " api response message: " + JSON.stringify(response.data));
         } else {
            await markAPITestFailed(url + " api response: " + response.status + " response.data: " + JSON.stringify(response.data));
         }

      } catch (error) {
         consoleError("err 2446L-- " + stringify(error.response))
         // consoleError("err.res " + (error.message))
         await markAPITestFailed(url + " API response: " + (error.status) + " - " + (error.message))
         await setSharedStore("apiResponseStatus", error.status);
         throw new Error(stringify(error.response.data))
      }
   }

   async getCWDesignExtras(url = 'CWDesign/DesignExtras', DesignAreaId) {
      /// GET /hds/api/v2/CWDesign/DesignExtras?DesignAreaId=129585

      try {
         const startTime = Date.now();

         const response = await axios.get(config.v2apiEndPoint + url + "?DesignAreaId=" + DesignAreaId, {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await markAPITestPassed(url + " api success response " + JSON.stringify(response.statusText))

         }
      }
      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         // consoleError("error.data: " + stringify(error.response))

         throw new Error(stringify(error.response.data))
      }
   }

   async validateGetCWDesignExtras(url = 'CWDesign/DesignExtras', DesignAreaId, dt) {
      /// GET /hds/api/v2/CWDesign/DesignExtras?DesignAreaId=129585

      try {

         const rows = dt.hashes()

         const startTime = Date.now();

         const response = await axios.get(config.v2apiEndPoint + url + "?DesignAreaId=" + rows[0].designAreaID, {

            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await this.assertResponse(response, resTime)

            await markAPITestPassed(url + " api success response " + JSON.stringify(response.statusText))
            consoleLog("2580L rows[0].designExtraHistoryID " + rows[0].designExtraHistoryID)
            // Access the isSelected value for designExtraHistoryID 10032
            await this.validateDesignAreaSelected(response, rows);

         }
      } catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         //consoleError("res.config: " + stringify(error.response.config))
         // consoleError("error.data: " + stringify(error.response))

         throw new Error(stringify(error.response.data))
      }
   }

   async saveCWDesignExtra(url = 'CWDesign/DesignExtras', dt) {

      try {

         const rows = dt.hashes()

         const callConfig = {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         };
         let selected = false;
         if (rows[0].isSelected === "select")
            selected = true

         let payloadData = {
            "designId": rows[0].scenarioID, //102022,
            "designExtras": [{
               "designExtraHistoryID": rows[0].designExtraHistoryID,
               "designAreaID": rows[0].designAreaID,//,
               "isSelected": selected //true
            }]
         }

         if (rows[0].designExtraHistoryID_2) {
            payloadData = {
               "designId": rows[0].scenarioID, //102022,
               "designExtras": [{
                  "designExtraHistoryID": rows[0].designExtraHistoryID,
                  "designAreaID": rows[0].designAreaID,//,
                  "isSelected": selected //true
               },
               {
                  "designExtraHistoryID": rows[0].designExtraHistoryID_2,
                  "designAreaID": rows[0].designAreaID,//,
                  "isSelected": selected //true
               }]
            }
         }
         const startTime = Date.now();


         const response = await axios.post(config.v2apiEndPoint + url,
            payloadData,
            callConfig
         )
         const resTime = Date.now() - startTime;

         consoleError(url + " response: " + stringify(response.data))

         if (response.status === 200) {
            await this.assertResponse(response, resTime)

            consoleError(url + " reponse.data: " + JSON.stringify(response.data))
            await setSharedStore("scenarioId", JSON.stringify(response.data))

            await markAPITestPassed(url + " api success response " + JSON.stringify(response.statusText))
            // await markAPITestPassed(url + " api success response " + stringify(response.config))

         }
         else {
            await markAPITestFailed(url + " api success response " + JSON.stringify(response.data))
         }

      } catch (error) {

         consoleError(url + " error- : " + stringify(error.response))

         await markAPITestFailed(url + " api error " + error.status + " " + JSON.stringify(error.message) + " | error-code: " + error["code"])
         await setSharedStore("apiResponseStatus", error.status)

         throw new Error(stringify(error.response.data))
      }
   }

   async validateDesignAreaSelected(response, rows) {
      const isSelectedValue = (response.data).designExtras.find(item => item.designExtraHistoryID === parseInt(rows[0].designExtraHistoryID))?.isSelected;

      consoleLog("2671L isSelectedValue: " + isSelectedValue);
      //  consoleLog(url + " res.data: " + JSON.stringify(response.data))
      if (rows[0].isSelected === 'select')
         await expectToBeTrue(isSelectedValue, "isSelectedValue");

      else
         await expectToBeFalse(isSelectedValue, "isSelectedValue");
   }


   async flooringDesign_del_adjustment(url = 'flooringdesign/adjustment', dt) {
      try {

         const rows = dt.hashes();

         const adjustmentId = await getSharedStore("newAdjustment_id") ? await getSharedStore("newAdjustment_id") : rows[0].adjustmentId

         const startTime = Date.now();
         const response = await axios.delete(config.v2apiEndPoint + url + "?Id=" + adjustmentId + "&designId=" + rows[0].designId
            , {
               headers: {
                  Authorization: await this.getauthorizeToken()
               }
            })

         // consoleLog(url + " " + stringify(response))

         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await markAPITestPassed(url + " api success response " + JSON.stringify(response.data))

         }
      }
      catch (error) {
         //consoleError(url + " res: " + stringify(error.response))
         consoleError(url + " res.msg: " + (stringify(error.response.data)))

         throw new Error(stringify(error.response.data))
      }
   }

   async getflooringDesign_adjustmentReasons(url = 'flooringDesign/adjustmentReasons') {
      try {
         const startTime = Date.now();

         const response = await axios.get(config.v2apiEndPoint + url, {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         // consoleLog(url + " " + stringify(response))

         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await markAPITestPassed(url + " api success response " + JSON.stringify(response.data))

         }
      }
      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         consoleError(url + " res.msg: " + (JSON.stringify(error.response.data.message)))

         throw new Error(stringify(error.response.data))
      }
   }

   async getflooring_additional_items(url = 'flooringdesign/additionalItems', designId) {
      try {
         const startTime = Date.now();

         const response = await axios.get(config.v2apiEndPoint + url + "/?designId=" + designId, {
            headers: {
               Authorization: await this.getauthorizeToken()
            }
         })

         // consoleLog(url + " " + stringify(response))

         const resTime = Date.now() - startTime;

         if (response.status == 200) {
            await this.assertResponse(response, resTime)
            await markAPITestPassed(url + " get api success response " + JSON.stringify(response.data))

         }
      }
      catch (error) {
         consoleError(url + " res: " + stringify(error.response))
         consoleError(url + " res.msg: " + (JSON.stringify(error.response.data.message)))

         throw new Error(stringify(error.response.data))
      }
   }



   /// end of the class
}
export default new AxiosAPI();



