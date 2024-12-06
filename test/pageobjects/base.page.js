import fs from 'fs';

import data from "../../test/utility/appData.js";

const envUrl = new data().getUrl()

class BasePage {

    async open() {
        /// return await browser.url('/');

        return await browser.url(envUrl.hdsBaseUrl);
    }

    async openURL(url) {
        if (url) {
            return await browser.url(url);
        } else {
            console.log('-noUrlProvided-');
        }
    }

    testDataJson(fileName) {
        const data = fs.readFileSync(`test/data/${fileName}.json`, 'utf-8');
        return JSON.parse(data);
    }
}

export default BasePage;
export { BasePage };

