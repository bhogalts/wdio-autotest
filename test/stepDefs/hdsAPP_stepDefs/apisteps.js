import { Given } from "@cucumber/cucumber";
import pactum from 'pactum';

let spec = pactum.spec();
import jsonData from '../../data/api/getToken.json';

Given('I make a POST request to {string}', async function (url) {

   spec.post(url).withJson(jsonData).expectStatus(200);
   // await spec.toss();
   // spec.expectBodyContains("fooTedt")
})