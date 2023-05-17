import { config } from '../../wdio.conf';
import { consoleError, consoleLog, expectStatusContains, expectStatusToBeOK, getDateCurrent, getSharedStore, markAPITestFailed, markAPITestPassed, pauseBrowser, randomNum, randomText, setSharedStore } from '../helpers/customcommands';
const axios = require('axios')
const fs = require('fs')
const path = require('path')
import authConfig from '../data/api/hdsAPI.json';
import extAuthConfig from '../data/api/hdsExtAPI.json';
const { parse, stringify, toJSON, fromJSON } = require('flatted');

import data from "../../test/utility/appData";
import { error } from 'console';

const envUrl = new data().getUrl()

////AXIOS GLOBALS
axios.defaults.headers.common['Content-Type'] = 'application/json'
axios.defaults.headers.common['connection'] = 'keep-alive'

class AxiosAPI {

   // async getRandomJoke(endPoint) {
   //    return await axios.get(endPoint)
   // }

   async validateToken() {

      let jsonDoc;

      if ((process.env.ENV).trim() == "QA") {
         consoleLog("validateToken env: " + process.env.ENV)

         jsonDoc = path.join(__dirname, '../data/api/hdsAPI.json');

      }
      if ((process.env.ENV).trim() == "UAT") {
         consoleLog("validateToken env: " + process.env.ENV)
         jsonDoc = path.join(__dirname, '../data/api/hdsExtAPI.json');
         //consoleLog("authConfig.authToken 00: " + (authConfig.authToken).slice(-10));
      }
      return this.jsonReader(jsonDoc, async (err, fileData) => {

         let authTokenExpirationTime,
            currentime = parseInt(new Date().getTime() / 1000);

         if (err) {
            consoleLog(err);
         } else {
            if ((process.env.ENV).trim() == "QA") {
               authTokenExpirationTime = 7140 ///119*60  //29*60 1740;  // 29 min- 30min - - 1 min
               // in sec // 1679402757

               if (currentime > (parseInt(fileData.tokenGenetrateTime) + parseInt(authTokenExpirationTime))) {
                  //consoleLog("authConfig.authToken 11: " + (authConfig.authToken).slice(-10))
                  return await this.createToken('auth/token', "token_expired")
               } else {
                  consoleLog("token_Not_Expired");
                  await markAPITestPassed("auth_token_is_valid");
                  return await setSharedStore("apiResponseStatus", 199)   /// 199 dummy status
               }
            } else if ((process.env.ENV).trim() == "UAT") {

               consoleLog(currentime + " parseInt(fileData.expires_in): " + parseInt(fileData.expires_in))
               consoleLog("parseInt(fileData.expires_in): " + (parseInt(fileData.tokenGenetrateTime)))

               if (currentime > (parseInt(fileData.tokenGenetrateTime) + parseInt(fileData.expires_in))) {
                  return await this.createTokenExt()
               } else {
                  consoleLog("access_token_Not_Expired");
                  await markAPITestPassed("access_token_is_valid");
                  return await setSharedStore("apiResponseStatus", 199)
               }
            }
         }
      })
   }

   async initializeParams(dt) {
      const rows = dt.hashes();

      // await setSharedStore("commTitleSmall", rows[0].communityName)
      await setSharedStore("communityNameFixed", rows[0].communityNameFixed)
      await setSharedStore("builderReferenceNumber", rows[0].builderReferenceNumber)
      await setSharedStore("builderRegionReference", rows[0].builderRegionReference)
      await setSharedStore("builderCommunityReferenceNumberIn", rows[0].builderCommunityReferenceNumber)
      await setSharedStore("nonExistingBuilderCommunityRefNum", rows[0].nonExistingBuilderCommunityRefNum)
      await setSharedStore("communityNameFixed", rows[0].communityNameFixed)
      await setSharedStore("closedCommunityName", rows[0].closedCommunityName)
      await setSharedStore("builderFloorplanReferenceNumberIn", rows[0].builderFloorplanReferenceNumber)
      await setSharedStore("communityRefNum", rows[0].communityRefNum)

   }
   async createCommunity(url = "community", dt) {
      try {
         const rows = dt.hashes();

         const callConfig = {
            headers: {
               Authorization: ((process.env.ENV).trim() == "UAT") ? 'Bearer ' + extAuthConfig.authToken : authConfig.authToken
            }
         };
         const refNum = rows[0].builderCommunityReferenceNumber + getDateCurrent() + randomNum(100)
         const rndText = randomText(3)
         const comm = ((process.env.ENV).trim() == "UAT") ? rndText + rows[0].communityName + '_ext_' + refNum : rndText + rows[0].communityName + '_' + refNum  // TanComm APIext_CRN2343423

         consoleLog("create community: " + comm + " config.v2apiEndPoint + url " + config.v2apiEndPoint + url)
         consoleLog("authConfig.authToken saved: " + (authConfig.authToken).slice(-12))

         const res = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": rows[0].builderReferenceNumber, /// "Taylor Morrison",
            "builderRegionReference": rows[0].builderRegionReference,
            "communityName": comm,  // apiTest TanComm_20230328_989
            "builderCommunityReferenceNumber": refNum
         },
            callConfig
         )

         // consoleLog("JSONres00_res.status-----: " + JSON.stringify(res.status));
         // consoleLog("JSONres00_headers---------: " + JSON.stringify(res.headers));
         // consoleLog("JSONres00_config---------: " + JSON.stringify(res.config));
         // consoleLog("JSONres00_request---------: " + JSON.stringify(res.request));


         //consoleLog("community() stringify(response): " + stringify(res))


         if (res.status == 200) {
            await setSharedStore("commTitleSmall", comm)
            await setSharedStore("communityNamefp", comm)
            await setSharedStore("communityRefNum", refNum)
            await setSharedStore("apiResponseStatus", res.status)

            markAPITestPassed(url + " API success response, builderCommunityReferenceNumber: " + refNum)
         } else {
            await markAPITestFailed(url + " api errorMessage: " + stringify(response.error.data) + " - Status: " + response.status + " error.response.message: " + stringify(error.response.status));
         }



         //await markAPITestPassed("COMMUNITY api response")
         // consoleLog('response.data ---------' + JSON.stringify(res));

         return res.status;

      } catch (error) {
         consoleError('Err_response error --------- ' + stringify(error));
         consoleError('Err_response.data ---------' + JSON.stringify(error.response.data));
         consoleError("Err_response.status---------" + error.response.status);
         await markAPITestFailed(JSON.stringify(error.response.message))
         await setSharedStore("apiResponseStatus", error.response.status)
         return error.response.status;
      }
   }

   async updateCommunity(url = 'community', dt, existingComm, nameOrRegion = '') {

      consoleLog('comm is existing ------: ' + existingComm)
      try {
         const rows = dt.hashes();

         let communityName = rows[0].communityName + ' edt_' + randomNum(100)

         if (await getSharedStore("communityNamefp")) {
            communityName = await getSharedStore("communityNamefp") + ' edt_' + randomNum(100)
         }

         await setSharedStore("commTitleSmall", communityName)

         let builderReferenceNumber = rows[0].builderReferenceNumber // Taylor Morrison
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
         consoleError("Err_response.status: " + stringify(error));
      }
   }

   async modifyCommunity(url, builderReferenceNumber, builderRegionReference, communityName, builderCommunityReferenceNumber, existingComm) {
      consoleLog("modifyCommunity")
      try {
         const callConfig = {
            headers: {
               Authorization: ((process.env.ENV).trim() == "UAT") ? 'Bearer ' + extAuthConfig.authToken : authConfig.authToken
            }
         };
         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": builderReferenceNumber,
            "builderRegionReference": builderRegionReference,
            "communityName": communityName,
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber
         },
            callConfig
         );

         await setSharedStore("apiResponseStatus", response.status);
         if (existingComm == "nonexisting")
            expectStatusContains(response.data.errorMessage, "Unable to find HDS Subscriber/Builder");

         await markAPITestPassed(url + " API success response");

         consoleLog("updateCommunity res.status: " + response.status);
         consoleLog("updateCommunity response.data.errorMessage: " + (response.data.errorMessage));

         //  consoleLog("updateCommunity response:--- " + stringify(response));
         return response.statusText;
      } catch (error) {
         consoleError("Err_response.status: " + stringify(error));
         await markAPITestFailed("updateCommunity api status: " + stringify(error.response))
         //await setSharedStore("apiResponseStatus", error.response.status)
         //return error.response.status;
      }
   }

   async updateFloorPlanForCommunity(url = 'floorplan', dt, builderRefNum = false) {

      try {
         const rows = dt.hashes();
         let
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,  /// "TM_BuildRefNo_2023032700102",
            planNumber = rows[0].planNumber, //"2023032701",
            planName = rows[0].planName,  //"apitest Plan2023032701 edit01",
            squareFootage = rows[0].squareFootage,
            builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber // 20230327001

         if (builderRefNum)
            builderFloorplanReferenceNumber = builderFloorplanReferenceNumber + randomNum(100)


         const callConfig = {
            headers: {
               Authorization: ((process.env.ENV).trim() == "UAT") ? 'Bearer ' + extAuthConfig.authToken : authConfig.authToken
            }
         };

         consoleLog('update floorplan---')
         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": rows[0].builderReferenceNumber, /// "Taylor Morrison",
            "builderRegionReference": rows[0].builderRegionReference,
            "builderFloorplanReferenceNumber": builderFloorplanReferenceNumber,
            "planNumber": planNumber,
            "planName": planName,
            "squareFootage": squareFootage,
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber
         },
            callConfig
         )

         await setSharedStore("apiResponseStatus", response.status)
         await markAPITestPassed("FLOORPLAN api response")

         consoleLog(stringify(response.data))

      } catch (error) {
         await markAPITestFailed("FLOORPLAN api status" + error.response.status)
         consoleLog(stringify(error.response.data))
         consoleError(stringify(error))
      }
   }

   async createFloorPlanForCommunity(url = 'floorplan', dt, commStatus = '') {
      try {

         let rows = dt.hashes();

         const
            planNumber = rows[0].planNumber + getDateCurrent(), // "2023032701",
            planName = rows[0].planName + + getDateCurrent(), //"apitest Plan2023032701",
            squareFootage = rows[0].squareFootage, // 200

            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber + getDateCurrent() + randomNum()// "TM_BuildRefNo_2023032700101 added01",

         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber // rows[0].planNumber

         if (await getSharedStore("builderCommunityReferenceNumber"))
            builderCommunityReferenceNumber = await getSharedStore("builderCommunityReferenceNumber") // rows[0].planNumber

         if (await getSharedStore("communityRefNum"))
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         await this.floorplan(url, rows, builderFloorplanReferenceNumber, planNumber, planName, squareFootage, builderCommunityReferenceNumber);
         // consoleLog(stringify(response))

      } catch (error) {
         consoleError(error)
         await markAPITestFailed("FLOORPLAN api status" + error.response.data)
         consoleError(stringify(error.response.data))

         // consoleError(stringify(error))
      }
   }

   async floorplan(url, rows, builderFloorplanReferenceNumber, planNumber, planName, squareFootage, builderCommunityReferenceNumber) {

      const callConfig = {
         headers: {
            Authorization: ((process.env.ENV).trim() == "UAT") ? 'Bearer ' + extAuthConfig.authToken : authConfig.authToken
         }
      };

      consoleLog('api endpoint: ' + url);
      const response = await axios.post(config.v2apiEndPoint + url, {
         "builderReferenceNumber": rows[0].builderReferenceNumber,
         "builderRegionReference": rows[0].builderRegionReference,
         "builderFloorplanReferenceNumber": builderFloorplanReferenceNumber,
         "planNumber": planNumber,
         "planName": planName,
         "squareFootage": squareFootage,
         "builderCommunityReferenceNumber": builderCommunityReferenceNumber
      },
         callConfig
      );

      //consoleLog("floorplan() stringify(response): " + stringify(response))

      if (parseInt(response.status) == 200) {
         await setSharedStore("apiResponseStatus", response.status);
         await setSharedStore("builderFloorplanReferenceNumber", builderFloorplanReferenceNumber);
         await setSharedStore("communityRefNum", builderCommunityReferenceNumber);

         await markAPITestPassed(url + " api success, BRN: " + builderFloorplanReferenceNumber);
         consoleLog("BFP: " + builderFloorplanReferenceNumber);
         consoleLog("CRN: " + builderCommunityReferenceNumber);

      } else {

         await markAPITestFailed(ur + " api response: " + response.status + " error.response.message: " + stringify(error.response.status));
      }
   }

   async createTokenExt() {

      consoleLog("envUrl.ssoUrl: " + envUrl.ssoUrl)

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

      let response = await axios.post(envUrl.ssoUrl, {},
         callConfig
      )
      // .then(function (response) {
      //    console.log(response);
      // })
      // .catch(function (error) {
      //    console.error((error))
      // });
      consoleLog(" response data: " + JSON.stringify(response.data));
      // consoleLog("tokenEXTApi response: " + (response.data.access_token))
      await setSharedStore("apiResponseStatus", response.status)

      await markAPITestPassed("SSOURL ACCESS TOKEN API Response")

      if (parseInt(response.status) == 200) {
         this.jsonDocfn(response)
      } else {

         return response.status; /// non-200 
      }
   }

   async createToken(url = "auth/token", token) {
      // try {
      consoleLog("api endpoint: " + url + " | " + token + " process.env.ENV:  " + process.env.ENV);

      let response = await axios.post(config.v2apiEndPoint + url, {
         grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
         assertion: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJodHRwczovL0hEU0FQSS5pbnRlcmlvcmxvZ2ljZ3JvdXAuY29tIiwic3ViIjoiNGdidGwzMG0xMjM0NTE2OWNhYmNkZWZnaCIsImF1ZCI6Imh0dHBzOi8vSERTQVBJLmludGVyaW9ybG9naWNncm91cC5jb20iLCJpYXQiOiIxNjc1MjY5NDg3IiwiZXhwIjoiMTcwMTE4OTQ4NyJ9.S8rMyq2dp6tbS_Ov0KBS1PhCY2pMjpUuTz6oO9W9m_c"
      },
         //callConfig
      )
      consoleLog("tokenApi response.status: " + response.status)

      await setSharedStore("apiResponseStatus", response.status)

      await markAPITestPassed(url + " API success response")
      //consoleLog("createtoken api response data: " + JSON.stringify(response.data));

      if (parseInt(response.status) == 200) {
         this.jsonDocfn(response);
      } else {
         return response.status; /// non-200 
      }

      // } catch (error) {
      //    consoleError(stringify(error))

      //    await markAPITestFailed("TOKEN API failed Status:" + error.response.status)
      // }
   }

   jsonDocfn(response) {

      let jsonDoc = path.join(__dirname, '../data/api/hdsAPI.json');

      if ((process.env.ENV).trim() == "UAT")
         jsonDoc = path.join(__dirname, '../data/api/hdsExtAPI.json');
      //consoleLog('jsondoc', jsonDoc);
      this.jsonReader(jsonDoc, (err, fileData) => {
         if (err) {
            consoleError(err);
         } else {
            //const authTokenExpirationTime = 1800;
            ///const currentime = (new Date().getTime() / 1000)  // in sec

            if (response.data.token) {
               fileData.authToken = response.data.token;
               authConfig.authToken = response.data.token; /// required 
               consoleLog("authConfig.slice(-12) : " + (authConfig.authToken).slice(-12));
            }
            if (response.data.access_token) {
               fileData.authToken = response.data.access_token;
               fileData.expires_in = response.data.expires_in;
               extAuthConfig.authToken = response.data.access_token;
               consoleLog("extAuthConfig.slice(-12) : " + (extAuthConfig.authToken).slice(-12));
            }

            fileData.tokenGenetrateTime = parseInt((new Date().getTime() / 1000)); // in sec

            fs.writeFile(jsonDoc, JSON.stringify(fileData, null, 2), (err) => {
               if (err)
                  consoleError(err);
               else {
                  consoleLog('writeFile done');
                  return response.status;
               }
            });
         }
      });
   }

   async validateAapiResponseStatus(api) {
      consoleLog(api + " apiResponseStatus: " + await getSharedStore('apiResponseStatus'))

      if (await getSharedStore('apiResponseStatus') == 200) {

         await expectStatusToBeOK(await getSharedStore('apiResponseStatus'), 200)  // 200 OK
         //await markAPITestPassed(api + ' api status ' + await getSharedStore('apiResponseStatus'))

      }
      else if (await getSharedStore('apiResponseStatus') == 199)
         await markAPITestPassed("TOKEN api skipped")
      else if (await getSharedStore('apiResponseStatus') >= 400)
         await markAPITestFailed("response status " + await getSharedStore('apiResponseStatus'))

      else {
         await markAPITestPassed("api response status:" + await getSharedStore('apiResponseStatus'))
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
      ///try {
      const rows = dt.hashes();
      let
         builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber, // 20230327001
         street = randomNum() + " London Lane",
         builderLotReferenceNumber = "", //rows[0].builderLotReferenceNumber + getDateCurrent() + randomNum(100),
         lotNumber = '';

      if (await getSharedStore("communityRefNum"))
         builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

      if ((rows[0].lotNumber).indexOf("xx") > 0)
         lotNumber = (rows[0].lotNumber).replace('xx', '') + getDateCurrent() + randomNum(100)
      else
         lotNumber = rows[0].lotNumber

      if ((rows[0].builderLotReferenceNumber).indexOf("xx") > 0)
         builderLotReferenceNumber = rows[0].builderLotReferenceNumber.replace('xx', '') + getDateCurrent() + randomNum(100)
      else
         builderLotReferenceNumber = rows[0].builderLotReferenceNumber


      if (address) {
         street = randomNum() + " London Lanedit"
      }
      const callConfig = {
         headers: {
            Authorization: ((process.env.ENV).trim() == "UAT") ? 'Bearer ' + extAuthConfig.authToken : authConfig.authToken
         }
      };

      consoleLog('api endpoint: ' + url)
      const response = await axios.post(config.v2apiEndPoint + url, {
         "builderReferenceNumber": rows[0].builderReferenceNumber, /// "Taylor Morrison",
         "builderRegionReference": rows[0].builderRegionReference, //"NC"
         "builderCommunityReferenceNumber": builderCommunityReferenceNumber, // "2023040499",
         "lotNumber": lotNumber, // "LN2023040511",
         "lotAddress": {
            "street": street,
            "street2": "Birmigham Street Apt",
            "city": "Leavesden City",
            "state": "CA",
            "zipCode": "95086"
         },
         "communityLotTypeId": rows[0].communityLotTypeId, // "HOMEBUYER_SPEC",
         "builderLotReferenceNumber": builderLotReferenceNumber, // "LRN040401",
         "active": rows[0].active
      },
         callConfig
      )

      //consoleLog("lot() stringify(response): " + stringify(response))

      if (parseInt(response.status) == 200) {
         await setSharedStore("apiResponseStatus", response.status)
         await setSharedStore("builderLotReferenceNumber", builderLotReferenceNumber)
         await setSharedStore("communityRefNum", builderCommunityReferenceNumber)

         await markAPITestPassed("LOT api success, builderLotReferenceNumber: " + builderLotReferenceNumber)

         if (!(await getSharedStore("commTitleSmall")))
            await setSharedStore("commTitleSmall", rows[0].communityName)

         if (lotBRN)
            expectStatusContains(response.data.errorMessage, "Detected existing active lot for lot number")

         consoleLog("builderLotReferenceNumber: " + builderLotReferenceNumber)
         //consoleLog(stringify(response))
      } else {
         await markAPITestFailed("LOT api errorMessage: " + stringify(response.request.data) + " - Status: " + response.status + " error.response.message: " + stringify(error.response.status));
      }
      // } catch (error) {
      //    consoleError(stringify(error))

      //    await markAPITestFailed("LOT api failed, error: " + error)
      //    consoleLog(stringify(error.response.data))
      // }
   }

   async buyerActionReused(url = "buyer", dt, reuseLot = 'lot') {
      try {
         const rows = dt.hashes();

         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,  // 'crn'  
            builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // 'lrn'
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber, // 'bpf'

            builderBuyerReferenceNumber = 'BYR' + getDateCurrent() + randomNum(100), // new

            addStreet = randomNum(100) + " Buyer Ave Str",
            buyerType = rows[0].type,
            lastName = rows[0].lastName,
            firstName = (rows[0].firstName).replace('xx', randomText(3))

         if (await getSharedStore("communityRefNum"))
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         if (await getSharedStore("builderLotReferenceNumber"))
            builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber")

         if (await getSharedStore("builderFloorplanReferenceNumber"))
            builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")

         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, false, buyerType, "buyerActionReused");

      } catch (error) {

         await markAPITestFailed("buyer api failed: " + error)
         consoleError(stringify(error))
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
            firstName = (rows[0].firstName).replace('xx', randomText(3))

         if (await getSharedStore("builderLotReferenceNumber"))
            builderLotReferenceNumber = await getSharedStore("builderLotReferenceNumber")

         if (await getSharedStore("communityRefNum"))
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         if (await getSharedStore("builderFloorplanReferenceNumber"))
            builderFloorplanReferenceNumber = await getSharedStore("builderFloorplanReferenceNumber")

         if (await getSharedStore("builderBuyerReferenceNumber"))
            builderBuyerReferenceNumber = await getSharedStore("builderBuyerReferenceNumber")

         if (builderBuyerReferenceNumber == "BYR")
            builderBuyerReferenceNumber = 'BYR' + getDateCurrent() + randomNum(100);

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
               builderBuyerReferenceNumber = 'BYR' + getDateCurrent() + randomNum(100);
         }

         await setSharedStore("BFP_canceled", builderFloorplanReferenceNumber)

         await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, isEdit, buyerType, "buyerAction");

      } catch (error) {
         consoleError(error)
      }
   }

   async buyerActionLot(url = "buyer", dt, isEdit = false, fpType = 'same') {

      consoleLog("url : - " + url + " | edit: " + isEdit + " fpType: " + fpType)

      const rows = dt.hashes();

      let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber,
         builderLotReferenceNumber = rows[0].builderLotReferenceNumber, // "LRN040401"
         builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber,
         builderBuyerReferenceNumber = rows[0].builderBuyerReferenceNumber,
         addStreet = randomNum(100) + " Buyer Ave Str",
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
         builderBuyerReferenceNumber = 'BYR' + getDateCurrent() + randomNum(100);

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

      consoleLog("communityRefNum: " + await getSharedStore("communityRefNum") + " | " + builderCommunityReferenceNumber)

      await this.buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, addStreet, isEdit, buyerType, "buyerActionLot");

      // } catch (error) {
      //    await markAPITestFailed("buyer api failed: " + error)
      //    consoleError(stringify(error))
      // }
   }


   async buyer(url, rows, builderCommunityReferenceNumber, builderLotReferenceNumber, builderFloorplanReferenceNumber, builderBuyerReferenceNumber, firstName, lastName, street, isEdit = false, buyerType = '', buyerMethod = 'buyer') {

      try {
         let rndNum = randomNum(10000)

         const callConfig = {
            headers: {
               Authorization: ((process.env.ENV).trim() == "UAT") ? 'Bearer ' + extAuthConfig.authToken : authConfig.authToken
            }
         };

         consoleLog("buyer(): " + config.v2apiEndPoint + url);

         const response = await axios.post(config.v2apiEndPoint + url, {

            "builderReferenceNumber": rows[0].builderReferenceNumber,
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
            "lastName": lastName,
            "active": rows[0].active,
            "designCompleteByDate": rows[0].designCompleteByDate,
            "salesContractDate": rows[0].salesContractDate,
            "type": buyerType,
            "basePrice": 300000.00,
            "designer": '',
            "homePhone": "425-222-" + rndNum,
            "workPhone": "425-333-" + rndNum,
            "otherPhone": "425-444-" + rndNum

         },
            callConfig
         );


         // if (!rows[0].active) {
         //    await markAPITestPassed(url + " API success " + response.status + " | Cancel builderBuyerReferenceNumber " + builderBuyerReferenceNumber);
         // }

         consoleLog("buyerMethod: " + buyerMethod)
         //consoleLog("response " + stringify(response));
         //consoleLog("response.request: " + stringify(response.request));

         consoleLog("CommunityRefNum: " + builderCommunityReferenceNumber)
         consoleLog("FloorplanRefNum: " + builderFloorplanReferenceNumber)
         consoleLog("LotRefNum: " + builderLotReferenceNumber)
         consoleLog("BuyerRefNum: " + builderBuyerReferenceNumber);
         //consoleLog("response.data.errorMessage: " + response.data.errorMessage);

         await expectStatusToBeOK(response.status, 200)

         if (parseInt(response.status) == 200) {
            if (isEdit)
            await markAPITestPassed(url + " API success : " + builderBuyerReferenceNumber + ", active: " + rows[0].active + ", update " + isEdit);
         else
            await markAPITestPassed(url + " API success create: " + builderBuyerReferenceNumber);

            await setSharedStore("apiResponseStatus", response.status);
            await setSharedStore("builderBuyerReferenceNumber", builderBuyerReferenceNumber);
            await setSharedStore("communityRefNum", builderCommunityReferenceNumber)
            await setSharedStore("builderFpRefNum", builderFloorplanReferenceNumber)
            await setSharedStore("builderLotRefNum", builderLotReferenceNumber)


         } else {
            consoleError("buyer() response: " + stringify(response))
            consoleError("buyer() response.message: " + stringify(response.message))
            consoleError("buyer() name: " + stringify(response.name))
            consoleError("buyer() response.config: " + stringify(response.config))
            consoleError("buyer() response.code: " + stringify(response.code))

            await markAPITestFailed("buyer api errorMessage: " + stringify(response.error.data) + " - Status: " + response.status + " error.response.message: " + stringify(error.response.status));
         }
      } catch (error) {
         consoleError(stringify(error))
      }
   }
}
export default new AxiosAPI();


