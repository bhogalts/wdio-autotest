import { timeStamp } from 'console';
import { config } from '../../wdio.conf';
import { consoleLog, expectStatusContains, expectStatusToBeOK, getSharedStore, markTestFailed, markTestPassed, setSharedStore } from '../helpers/customcommands';
import BasePage from './base.page';
const axios = require('axios')
const fs = require('fs')
const path = require('path')
import authConfig from '../data/api/hdsAPI.json';

////AXIOS GLOBALS
axios.defaults.headers.common['Authorization'] = authConfig.authToken;
axios.defaults.headers.common['Content-Type'] = 'application/json'
axios.defaults.headers.common['connection'] = 'keep-alive'
//axios.defaults.baseURL['url'] = 'https://HDSAPI-dev.interiorlogicgroup.com/hds/api/v2/'

class AxiosAPI {

   // async getRandomJoke(endPoint) {
   //    return await axios.get(endPoint)
   // }

   async createCommunity(url = "community") {
      // const config = {
      //    headers: {
      //       Authorization: "bearer" + authToken
      //    }
      // };
      const jsonDoc = path.join(__dirname, '../data/api/hdsAPI.json');
      //console.log('jsondoc', jsonDoc);
      await this.jsonReader(jsonDoc, async (err, fileData) => {
         if (err) {
            console.log(err);
         } else {
            const authTokenExpirationTime = 1800;
            const currentime = (new Date().getTime() / 1000)  // in sec // 1679402757
            // console.log("fileData----------------", fileData);

            // console.log("currentime", currentime);
            // console.log('fileData.tokenGenetrateTime----------------', parseInt(fileData.tokenGenetrateTime));
            // console.log("parseInt(authTokenExpirationTime)-------------", parseInt(authTokenExpirationTime));
            // console.log("sum-------------", parseInt(fileData.tokenGenetrateTime) + parseInt(authTokenExpirationTime))

            if (currentime > (parseInt(fileData.tokenGenetrateTime) + parseInt(authTokenExpirationTime))) {
               await this.createToken()
               //console.log("fileData.authToken", fileData.authToken)
               console.log("fileData.tokenGenetrateTime", fileData.tokenGenetrateTime)
            } else {
               console.log("token is valid");
            }
         }
      })

      let communityName = "apiTest tan CommMar230321005";
      const builderCommunityReferenceNumber = 20230321005;
      await setSharedStore("commTitleSmall", communityName)

      console.log("authToken00 --------------: " + axios.defaults.headers.common['Authorization']);
      // if (editComm)
      //    communityName = communityName + 'edit_' + randomNum()
      try {
         console.log("createCommunity post call------------------------------")
         const res = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": "Taylor Morrison",
            "builderRegionReference": "NC",
            "communityName": communityName,
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber
         })

         console.log("res00----------------------: " + JSON.stringify(res.response));
         console.log("res00----------------------: " + JSON.stringify(res.data));
         console.log("res00----------------------: " + JSON.stringify(res._headers));
         //, res.status + '|' + res.statusText
         await setSharedStore("apiResponseStatus", res.status)

         expectStatusContains(res.statusText, "OK")
         //await markTestPassed("COMMUNITY api response")
         // console.log('response.data ---------' + JSON.stringify(res));

         return res.status;

      } catch (error) {
         console.error('response error --------- ' + error);
         console.error('response.data ---------' + JSON.stringify(error.response.data));
         console.error("response.status---------" + error.response.status);
         await markTestFailed(JSON.stringify(error.response.data))
         await setSharedStore("apiResponseStatus", error.response.status)
         return error.response.status;
      }
   }

   async updateCommunity(url) {

      let communityName = "apiTest tan Comm03Mar031609 edit01"
      const builderCommunityReferenceNumber = 2023022031609
      await setSharedStore("commTitleSmall", communityName)

      try {
         // console.log("in post call")
         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": "Taylor Morrison",
            "builderRegionReference": "NC",
            "communityName": communityName,
            "builderCommunityReferenceNumber": builderCommunityReferenceNumber
         },
            //  config
         )
         await setSharedStore("apiResponseStatus", response.status)
         expectStatusContains(response.statusText, "OK")
         await markTestPassed("COMMUNITY api response")

         //console.log(response);

      } catch (error) {
         await markTestFailed("COMMUNITY api failed")
         console.error(error);
      }
   }

   async createFloorPlanForCommunity(url) {
      try {
         const response = await axios.post(config.v2apiEndPoint + url, {
            "builderReferenceNumber": "Taylor Morrison",
            "builderRegionReference": "NC",
            "builderFloorplanReferenceNumber": "TM_BuilderRefNo_031601",
            "planNumber": "2023031601",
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

   async createToken(url = "auth/token") {
      try {
         console.log("createToken call -url-----: ", config.v2apiEndPoint + url);
         const response = await axios.post(config.v2apiEndPoint + url, {
            grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
            assertion: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJodHRwczovL0hEU0FQSS5pbnRlcmlvcmxvZ2ljZ3JvdXAuY29tIiwic3ViIjoiNGdidGwzMG0xMjM0NTE2OWNhYmNkZWZnaCIsImF1ZCI6Imh0dHBzOi8vSERTQVBJLmludGVyaW9ybG9naWNncm91cC5jb20iLCJpYXQiOiIxNjc1MjY5NDg3IiwiZXhwIjoiMTcwMTE4OTQ4NyJ9.S8rMyq2dp6tbS_Ov0KBS1PhCY2pMjpUuTz6oO9W9m_c"
         },
            //config
         )
         await setSharedStore("apiResponseStatus", response.status)
         expectStatusContains(response.statusText, "OK")
         await markTestPassed("TOKEN api response")
         console.log(response.data);


         const jsonDoc = path.join(__dirname, '../data/api/hdsAPI.json');
         //console.log('jsondoc', jsonDoc);
         await this.jsonReader(jsonDoc, async (err, fileData) => {
            if (err) {
               console.log(err);
            } else {
               //const authTokenExpirationTime = 1800;
               const currentime = (new Date().getTime() / 1000)  // in sec

               fileData.authToken = response.data.token;
               fileData.tokenGenetrateTime = currentime; // current time in sec -- 30 min = 1800 sec

               console.log("authToken saved ", fileData.authToken)
               console.log("new tokenGenetrateTime", fileData.tokenGenetrateTime)

               axios.defaults.headers.common['Authorization'] = response.data.token;

               fs.writeFile(jsonDoc, JSON.stringify(fileData, null, 2), err => {
                  if (err)
                     console.error(err);
               })
            }
         })
         return response.data.token;

      } catch (error) {
         await markTestFailed("TOKEN api failed")
         console.error(error);
      }
   }

   async validateAapiResponseStatus() {
      consoleLog("apiResponseStatus-------------------: " + await getSharedStore('apiResponseStatus'))
      if (await getSharedStore('apiResponseStatus') == 200) {
         await expectStatusToBeOK(await getSharedStore('apiResponseStatus'), 200)  // 200 OK
         await markTestPassed(await getSharedStore('apiResponseStatus'))
      } else
         await markTestFailed("status " + await getSharedStore('apiResponseStatus'))
   }

   async jsonReader(filePath, cback) {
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


