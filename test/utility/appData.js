import { consoleLog } from '../helpers/customcommands';

const data = require('../data/appCredentials.json');

export default class appData {
    getEnv() {
        consoleLog("process.env.ENV: " + process.env.ENV)

        if (process.env.ENV)
            return process.env.ENV
        else
            return process.env.ENV = "QA"
    }

    getUrl() {

        //let hdsBaseUrl, apiBaseUrl
        //consoleLog(" data.urls['QA'] " + data.urls["QA"])
        const env = (this.getEnv())
        let jsonData = JSON.parse(JSON.stringify(data.urls))
       
        if (env == 'QA') {
            return {
                hdsBaseUrl: jsonData[env],
                apiBaseUrl: jsonData["QA_API"]
            }
        }
        else if (env == 'UAT') {
            return {
                hdsBaseUrl: jsonData["UAT"],
                apiBaseUrl: jsonData["UAT_API"]
            }
        }
        // else {
        //     return {
        //         hdsBaseUrl: jsonData["QA"],
        //         apiBaseUrl: jsonData["QA_API"]
        //     }
        // }
    }

    getCredentials() {
        let username, password
        data.Admin.forEach(admin => {
            if ((admin.ENV).includes(this.getEnv())) {
                username = admin.username
                password = admin.password
            }
        });
        return { username, password }
    }
}
