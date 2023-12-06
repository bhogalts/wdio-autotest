import { consoleLog } from '../helpers/customcommands';

const data = require('../data/appCredentials.json');

export default class appData {
    getEnv() {
        consoleLog("ENV: " + process.env.ENV)

        if (process.env.ENV)
            return process.env.ENV.trim()
        else
            //// QA, UAT, DMH
            return process.env.ENV = "QA"
        //return process.env.ENV = "DMH"
        // return process.env.ENV = "UAT"

    }

    getPageTitle() {
        const env = (this.getEnv())
        let titleJsonData = JSON.parse(JSON.stringify(data.pageTitles))

        if (env == 'QA') {
            return {
                HDS_QA_PageTitle: titleJsonData["HDS_QA_PageTitle"]
            }
        }
        if (env == 'DMH') {
            return titleJsonData["HDS_DMH_UAT_PageTitle"]

        }
    }

    getSubscriber() {
        const env = (this.getEnv())
        let subsJsonData = JSON.parse(JSON.stringify(data.subscribers))

        if (env === 'QA') {
            return {
                HDS_QA_Subscriber: subsJsonData["HDS_QA_Subscriber"]
            }
        }
        if (env === 'DMH') {
            return {
                HDS_DMH_UAT_Subscriber: subsJsonData["HDS_DMH_UAT_Subscriber"]
            }
        }
        if (env === 'HDSJAVA') {
            return {
                HDS_DMH_UAT_Subscriber: subsJsonData["HDS_QAMAINT_Subscriber"]
            }
        }
        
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
                hdsBaseUrl: jsonData[env],
                apiBaseUrl: jsonData["UAT_API"],
                ssoUrl: jsonData["SSO_URL"]
            }
        } else if (env == 'DMH') {
            return {
                hdsBaseUrl: jsonData["HDS_DMH_UAT"],
                apiBaseUrl: jsonData["HDS_API_DMH_UAT"],
            }
        }
        else if (env == 'HDSJAVA') {
            return {
                hdsBaseUrl: jsonData["QAMAINT"],
                apiBaseUrl: jsonData["HDS_JAVA_API_DEV"],
            }
        }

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
