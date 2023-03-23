import { timeStamp } from 'console';
import { config } from '../../wdio.conf';
import { consoleError, consoleLog, expectStatusContains, expectStatusToBeOK, getSharedStore, markTestFailed, markTestPassed, pauseBrowser, setSharedStore } from '../helpers/customcommands';
import BasePage from './base.page';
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

      return this.jsonReader(jsonDoc, async (err, fileData) => {
         if (err) {
            consoleLog(err);
         } else {
            const authTokenExpirationTime = 1740;  // 29 min- 30min - - 1 min
            const currentime = (new Date().getTime() / 1000)  // in sec // 1679402757

            if (currentime > (parseInt(fileData.tokenGenetrateTime) + parseInt(authTokenExpirationTime))) {
               let sts = await this.createToken('auth/token', "token_expired")
               return sts;
            } else {
               consoleLog("token_is_valid");
               return true;
            }
         }
      })
   }

   async createCommunity(url = "community") {
      try {
         let communityName = "apiTest tan CommMar230323006";
         const builderCommunityReferenceNumber = 20230323006;
         await setSharedStore("commTitleSmall", communityName)
         const callConfig = {
            headers: {
               Authorization: authConfig.authToken
            }
         };

         consoleLog("createCommunity post call")

         const res = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": "Taylor Morrison",
            "builderRegionReference": "NC",
            "communityName": communityName,
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber
         },
            callConfig
         )

         // consoleLog("JSONres00_res.status-----: " + JSON.stringify(res.status));
         // consoleLog("JSONres00_headers---------: " + JSON.stringify(res.headers));
         // consoleLog("JSONres00_config---------: " + JSON.stringify(res.config));
         // consoleLog("JSONres00_request---------: " + JSON.stringify(res.request));
         consoleLog("JSONres00_data---------: " + JSON.stringify(res.data));

         await setSharedStore("apiResponseStatus", res.status)

         expectStatusContains(res.statusText, "OK")
         //await markTestPassed("COMMUNITY api response")
         // consoleLog('response.data ---------' + JSON.stringify(res));

         return res.status;

      } catch (error) {
         consoleError('Err_response error --------- ' + stringify(error));
         consoleError('Err_response.data ---------' + JSON.stringify(error.response.data));
         consoleError("Err_response.status---------" + error.response.status);
         await markTestFailed(JSON.stringify(error.response.data))
         await setSharedStore("apiResponseStatus", error.response.status)
         return error.response.status;
      }
   }

   async updateCommunity(url = 'community', existing) {
      try {
         let communityName = "apiTest tan Comm03Mar23006 edit03"
         const builderCommunityReferenceNumber = 20230323006
         await setSharedStore("commTitleSmall", communityName)

         const callConfig = {
            headers: {
               Authorization: authConfig.authToken
            }
         };
         consoleLog("updateCommunity call")
         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": "Taylor Morrison",
            "builderRegionReference": "NC",
            "communityName": communityName,
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber
         },
            callConfig
         )
         await setSharedStore("apiResponseStatus", response.status)
         expectStatusContains(response.statusText, "OK")
         await markTestPassed("COMMUNITY api response")

         consoleLog("updateCommunity res.status:--- " + response.status);
         return response.status;

      } catch (error) {

         consoleError("Err_response.status---------" + error.response);
         await markTestFailed("updateCommunity api status: " + JSON.stringify(error.response.data))
         await setSharedStore("apiResponseStatus", error.response.status)
         return error.response.status;
      }

   }

   async createFloorPlanForCommunity(url) {
      try {
         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": "Taylor Morrison",
            "builderRegionReference": "NC",
            "builderFloorplanReferenceNumber": "TM_BuilderRefNo_031601",
            "planNumber": "20230322001",
            "planName": "AutoTan flrPlan09",
            "squareFootage": 1800,
            "builderCommunityReferenceNumber": "2023022031601"
         },
            //config
         )

         await setSharedStore("apiResponseStatus", response.status)
         expectStatusContains(response.statusText, "OK")
         await markTestPassed("FLOORPLAN api response")

      } catch (error) {
         await markTestFailed("FLOORPLAN api failed")
         console.error(error);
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
         await markTestPassed("TOKEN api response: " + response.statusText)
         //consoleLog("createtoken api response data: " + JSON.stringify(response.data));

         if (response.status == 200) {
            const jsonDoc = path.join(__dirname, '../data/api/hdsAPI.json');
            //consoleLog('jsondoc', jsonDoc);
            this.jsonReader(jsonDoc, (err, fileData) => {
               if (err) {
                  consoleError(err);
               } else {
                  //const authTokenExpirationTime = 1800;
                  const currentime = (new Date().getTime() / 1000)  // in sec

                  fileData.authToken = response.data.token;
                  fileData.tokenGenetrateTime = currentime; // current time in sec -- 30 min = 1800 sec

                  consoleLog("authToken saved: " + (fileData.authToken).slice(-10))
                  //consoleLog("new tokenGenetrateTime: " + fileData.tokenGenetrateTime)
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
         await markTestFailed("TOKEN api failed Status:" + response.status)
         console.error(error);
      }
   }

   async validateAapiResponseStatus() {
      consoleLog("apiResponseStatus:------ " + await getSharedStore('apiResponseStatus'))
      if (await getSharedStore('apiResponseStatus') == 200) {
         await expectStatusToBeOK(await getSharedStore('apiResponseStatus'), 200)  // 200 OK
         await markTestPassed(await getSharedStore('apiResponseStatus'))
      } else
         await markTestFailed("status " + await getSharedStore('apiResponseStatus'))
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
}
export default new AxiosAPI();


