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
      this.name = "JAPI_response_status";
   }
}

class Axiosj_API {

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
               return await this.createJToken()
            } else {
               consoleLog("JAPI_token_Not_Expired");
               await markAPITestPassed("JAPI_auth_token_is_valid");
               return await setSharedStore("apiResponseStatus", 199)   /// 199 dummy status
            }

         }
      })
   }

   async createJToken() {
      try {

         /// create JWT
         const token = this.createJWT()

         consoleError("J_token: " + token)

         await setSharedStore("apiResponseStatus", token)

         await markAPITestPassed("HDS_Java_API success response")

         this.jsonDocfn(token)
         // if (parseInt(response.status) == 200) {
         //    this.jsonDocfn(response);
         // } else {
         //    return response.status; /// non-200 
         // }

      } catch (error) {
         consoleError(stringify(error))

         // consoleError("(error): " + JSON.stringify(error.response.message))
         // await markAPITestFailed(url + " API status: " + (error.response.status) + " - response message" + (error.response.message) + " - " + JSON.stringify(error.response.data))
         // await setSharedStore("apiResponseStatus", error.response.status);

         // throw new APIException(error.response.status);
      }
   }

   jsonDocfn(response) {

      //consoleLog("jsonDocfn(response): " + JSON.stringify(response.status.))

      let jsonDoc;

      jsonDoc = path.join(__dirname, '../data/api/hdsJ_API.json');

      consoleLog('jsondoc1: ' + jsonDoc);

      this.jsonReader(jsonDoc, (err, fileData) => {
         if (err) {
            consoleError(err);
         } else {
            if (response) {
               fileData.authToken = response;
               authJConfig.authToken = response; /// required 

               setSharedStore("auth_token", authJConfig.authToken)

               consoleLog("jsonDocfn authConfig.slice(-12) : " + (authJConfig.authToken).slice(-12));

            }

            fileData.tokenGenetrateTime = parseInt((new Date().getTime() / 1000)); // in sec

            fs.writeFile(jsonDoc, JSON.stringify(fileData, null, 2), (err) => {
               if (err)
                  consoleError(err);
               else {
                  consoleLog('writeFile hdsJ_API.json done - ' + getSharedStore("auth_token"));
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
      const hdsApiUrl = authJConfig.hdsApiUrl;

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

   /// end of the class
}
export default new Axiosj_API();