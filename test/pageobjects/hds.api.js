import { config } from '../../wdio.conf';
import { consoleError, consoleLog, expectStatusContains, expectStatusToBeOK, getDateCurrent, getSharedStore, markAPITestFailed, markAPITestPassed, pauseBrowser, randomNum, setSharedStore } from '../helpers/customcommands';
const axios = require('axios')
const fs = require('fs')
const path = require('path')
import authConfig from '../data/api/hdsAPI.json';
const { parse, stringify, toJSON, fromJSON } = require('flatted');

////AXIOS GLOBALS
axios.defaults.headers.common['Content-Type'] = 'application/json'
axios.defaults.headers.common['connection'] = 'keep-alive'

class AxiosAPI {

   // async getRandomJoke(endPoint) {
   //    return await axios.get(endPoint)
   // }

   async validateToken() {
      const jsonDoc = path.join(__dirname, '../data/api/hdsAPI.json');
      //consoleLog("authConfig.authToken 00: " + (authConfig.authToken).slice(-10));

      return this.jsonReader(jsonDoc, async (err, fileData) => {
         if (err) {
            consoleLog(err);
         } else {
            const authTokenExpirationTime = 1740;  // 29 min- 30min - - 1 min
            const currentime = (new Date().getTime() / 1000)  // in sec // 1679402757

            if (currentime > (parseInt(fileData.tokenGenetrateTime) + parseInt(authTokenExpirationTime))) {
               //consoleLog("authConfig.authToken 11: " + (authConfig.authToken).slice(-10))
               return await this.createToken('auth/token', "token_expired")
            } else {
               consoleLog("token_Not_Expired");
               await markAPITestPassed("auth_token_is_valid");
               return true;
            }
         }
      })
   }

   async initializeParams(dt) {
      const rows = dt.hashes();
      
      await setSharedStore("commTitleSmall", rows[0].communityName)
      await setSharedStore("communityNameFixed", rows[0].communityNameFixed)
      await setSharedStore("builderReferenceNumber", rows[0].builderReferenceNumber)
      await setSharedStore("builderRegionReference", rows[0].builderRegionReference)
      await setSharedStore("builderCommunityReferenceNumber", rows[0].builderCommunityReferenceNumber)
      await setSharedStore("nonExistingBuilderCommunityRefNum", rows[0].nonExistingBuilderCommunityRefNum)
      await setSharedStore("communityNameFixed", rows[0].communityNameFixed)
      await setSharedStore("closedCommunityName", rows[0].closedCommunityName)

   }
   async createCommunity(url = "community", dt) {
      try {
         const rows = dt.hashes();
         //         let communityName = // "apiTest tan CommMar230327001";
         //const builderCommunityReferenceNumber = 20230327001;

         const callConfig = {
            headers: {
               Authorization: authConfig.authToken
            }
         };
         const refNum = getDateCurrent() + randomNum(100)
         const comm = rows[0].communityName + '_' + refNum;

         consoleLog("create community: " + comm)
         consoleLog("authConfig.authToken cc: " + (authConfig.authToken).slice(-10))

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
         consoleLog("JSONres00_data---------: " + JSON.stringify(res.data));

         if (res.status == 200) {
            await setSharedStore("commTitleSmall", comm)
            await setSharedStore("communityNamefp", comm)
            await setSharedStore("communityRefNum", refNum)
            await setSharedStore("apiResponseStatus", res.status)
            expectStatusContains(res.statusText, "OK")
         }

         //await markAPITestPassed("COMMUNITY api response")
         // consoleLog('response.data ---------' + JSON.stringify(res));

         return res.status;

      } catch (error) {
         consoleError('Err_response error --------- ' + stringify(error));
         consoleError('Err_response.data ---------' + JSON.stringify(error.response.data));
         consoleError("Err_response.status---------" + error.response.status);
         await markAPITestFailed(JSON.stringify(error.response.data))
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
         consoleError("Err_response.status---------" + stringify(error));
      }
   }

   async modifyCommunity(url, builderReferenceNumber, builderRegionReference, communityName, builderCommunityReferenceNumber, existingComm) {
      consoleLog("modifyCommunity")
      try {
         const callConfig = {
            headers: {
               Authorization: authConfig.authToken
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

         await markAPITestPassed("COMMUNITY api response message " + response.statusText);

         consoleLog("updateCommunity res.status:--- " + response.status);
         consoleLog("updateCommunity response.data.errorMessage:--- " + (response.data.errorMessage));

         //  consoleLog("updateCommunity response:--- " + stringify(response));
         return response.statusText;
      } catch (error) {
         consoleError("Err_response.status---------" + stringify(error));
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
            builderFloorplanReferenceNumber = builderFloorplanReferenceNumber + 'edt' + randomNum()


         const callConfig = {
            headers: {
               Authorization: authConfig.authToken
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
         expectStatusContains(response.statusText, "OK")
         await markAPITestPassed("FLOORPLAN api response")

         consoleLog(response)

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
            builderFloorplanReferenceNumber = rows[0].builderFloorplanReferenceNumber, // "TM_BuildRefNo_2023032700101 added01",
            planNumber = rows[0].planNumber, // "2023032701",
            planName = rows[0].planName, //"apitest Plan2023032701",
            squareFootage = rows[0].squareFootage // 2000
         let builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber // rows[0].planNumber

         if (await getSharedStore("builderCommunityReferenceNumber"))
            builderCommunityReferenceNumber = await getSharedStore("builderCommunityReferenceNumber") // rows[0].planNumber

         if (await getSharedStore("communityRefNum"))
            builderCommunityReferenceNumber = await getSharedStore("communityRefNum")

         const callConfig = {
            headers: {
               Authorization: authConfig.authToken
            }
         }

         consoleLog(url + ' api request')
         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": rows[0].builderReferenceNumber, /// "Taylor Morrison",
            "builderRegionReference": rows[0].builderRegionReference, /// "NC"
            "builderFloorplanReferenceNumber": builderFloorplanReferenceNumber,
            "planNumber": planNumber,
            "planName": planName,
            "squareFootage": squareFootage,
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber
         },
            callConfig
         )

         if (response.status == 200) {
            await setSharedStore("apiResponseStatus", response.status)
            expectStatusContains(response.statusText, "OK")
            await markAPITestPassed("FLOORPLAN api reponse OK")
            consoleLog(stringify(response.data))
            consoleLog(url + " api - " + builderFloorplanReferenceNumber)
         } else {
            await markAPITestFailed("FLOORPLAN api response: " + response.status)
         }
         // consoleLog(stringify(response))

      } catch (error) {
         await markAPITestFailed("FLOORPLAN api status" + error.response.data)

         consoleError(stringify(error.response.data))

         // consoleError(stringify(error))
      }
   }


   async createToken(url = "auth/token", token) {
      try {
         consoleLog("createToken call--- " + token);

         const response = await axios.post(config.v2apiEndPoint + url, {
            grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJodHRwczovL0hEU0FQSS5pbnRlcmlvcmxvZ2ljZ3JvdXAuY29tIiwic3ViIjoiNGdidGwzMG0xMjM0NTE2OWNhYmNkZWZnaCIsImF1ZCI6Imh0dHBzOi8vSERTQVBJLmludGVyaW9ybG9naWNncm91cC5jb20iLCJpYXQiOiIxNjc1MjY5NDg3IiwiZXhwIjoiMTcwMTE4OTQ4NyJ9.S8rMyq2dp6tbS_Ov0KBS1PhCY2pMjpUuTz6oO9W9m_c"
         },
            //callConfig
         )

         consoleLog("tokenApi response.status: " + response.status)

         await setSharedStore("apiResponseStatus", response.status)

         expectStatusContains(response.statusText, "OK")
         await markAPITestPassed("TOKEN api response: " + response.statusText)
         //consoleLog("createtoken api response data: " + JSON.stringify(response.data));

         if (response.status == 200) {
            const jsonDoc = path.join(__dirname, '../data/api/hdsAPI.json');
            //consoleLog('jsondoc', jsonDoc);
            this.jsonReader(jsonDoc, (err, fileData) => {
               if (err) {
                  consoleError(err);
               } else {
                  //const authTokenExpirationTime = 1800;
                  ///const currentime = (new Date().getTime() / 1000)  // in sec

                  fileData.authToken = response.data.token;
                  fileData.tokenGenetrateTime = (new Date().getTime() / 1000)  // in sec

                  authConfig.authToken = response.data.token;  /// required 

                  consoleLog("new authConfig.authToken.slice(-10) : " + (authConfig.authToken).slice(-10))

                  fs.writeFile(jsonDoc, JSON.stringify(fileData, null, 2), (err) => {
                     if (err)
                        consoleError(err);
                     else {
                        consoleLog('writeFile done')
                        return response.status;
                     }
                  })
               }
            })
         } else {
            return response.status; /// non-200 
         }

      } catch (error) {
         consoleError(stringify(error))

         await markAPITestFailed("TOKEN API failed Status:" + error.response.status)
      }
   }

   async validateAapiResponseStatus() {
      consoleLog("apiResponseStatus:------ " + await getSharedStore('apiResponseStatus'))

      if (await getSharedStore('apiResponseStatus') == 200) {
         await expectStatusToBeOK(await getSharedStore('apiResponseStatus'), 200)  // 200 OK
         await markAPITestPassed(await getSharedStore('apiResponseStatus'))
      } else if (await getSharedStore('apiResponseStatus') != 200)
         await markAPITestFailed("status " + await getSharedStore('apiResponseStatus'))
      else {
         await markAPITestPassed("auth token is Valid")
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
         let
            builderCommunityReferenceNumber = rows[0].builderCommunityReferenceNumber, // 20230327001
            street = randomNum() + " London Lane",
            builderLotReferenceNumber = "", //rows[0].builderLotReferenceNumber + getDateCurrent() + randomNum(100),
            lotNumber = '';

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
               Authorization: authConfig.authToken
            }
         };

         consoleLog('lot api---' + url)
         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": rows[0].builderReferenceNumber, /// "Taylor Morrison",
            "builderRegionReference": rows[0].builderRegionReference, //"NC"
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber,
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
            "builderCommunityReferenceNumber": rows[0].builderCommunityReferenceNumber, // "2023040499",
            "active": rows[0].active
         },
            callConfig
         )

         // consoleLog("response " + response.status)
         // consoleLog("response.data.errorMessage: " + response.data.errorMessage)
         // consoleLog("response:- " + stringify(response))

         if (response.status == 200) {

            consoleLog(stringify(response.request.data))
            await setSharedStore("apiResponseStatus", response.status)
            expectStatusContains(response.statusText, "OK")
            await markAPITestPassed("LOT api response")

            if (!(await getSharedStore("commTitleSmall")))
               await setSharedStore("commTitleSmall", rows[0].communityName)

            if (lotBRN)
               expectStatusContains(response.data.errorMessage, "Detected existing active lot for lot number")

            consoleLog(stringify(response.data))
            //consoleLog(stringify(response))
         } else {
            await markAPITestFailed("LOT api errorMessage: " + stringify(response.request.data) + " - Status: " + response.status)
         }
      } catch (error) {
         await markAPITestFailed("LOT api status" + error.response.status)
         consoleLog(stringify(error.response.data))
         consoleError(stringify(error))
      }
   }
}
export default new AxiosAPI();


