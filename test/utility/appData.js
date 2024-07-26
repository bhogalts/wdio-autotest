import { consoleLog } from '../helpers/customcommands';

const data = require('../data/appCredentials.json');

export default class appData {
    getEnv() {
        consoleLog("ENV: " + process.env.ENV)

        if (process.env.ENV)
            return process.env.ENV.trim()
        else
            //// QA, UAT, DMH, HDSJAVA, HDSJAVAUAT
            //return process.env.ENV = "HDSAPIQA"
            //return process.env.ENV = "QA"
            return process.env.ENV = "DMH"
        //return process.env.ENV = "UAT"
        //return process.env.ENV = "STAGING"

        //  return process.env.ENV = "HDSJAVADEV"
        // return process.env.ENV = "HDSJAVAUAT"

    }

    getPageTitle() {
        const env = (this.getEnv())
        let titleJsonData = JSON.parse(JSON.stringify(data.pageTitles))

        if (env === 'QA') {
            return {
                HDS_QA_PageTitle: titleJsonData["HDS_QA_PageTitle"]
            }
        } else if (env === 'DMH') {
            return titleJsonData["HDS_DMH_UAT_PageTitle"]
        } else if (env === 'STAGING') {
            return titleJsonData["HDS_STAGING_PageTitle"]
        } else if (env === 'HDSJAVADEV') {
            return titleJsonData["HDS_HDSJAVADEV_PageTitle"]
        } else if (env === 'UAT') {
            return titleJsonData["HDS_DMH_UAT_PageTitle"]
        } else if (env === 'HDSAPIQA') {
            return titleJsonData["HDS_QAMAINT_PageTitle"]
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
        if (env === 'STAGING') {
            return {
                HDS_DMH_UAT_Subscriber: subsJsonData["HDS_STAGING_Subscriber"]
            }
        }
        if (env === 'DMH') {
            return {
                HDS_DMH_UAT_Subscriber: subsJsonData["HDS_DMH_UAT_Subscriber"]
            }
        }
        if (env === 'HDSJAVADEV') {
            return {
                HDS_DMH_UAT_Subscriber: subsJsonData["HDS_QAMAINT_Subscriber"]
            }
        }
        if (env === 'HDSJAVAUAT') {
            return {
                HDS_DMH_UAT_Subscriber: subsJsonData["HDS_DMH_UAT_Subscriber"]
            }
        }
        if (env === 'HDSAPIQA') {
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

        if (env === 'QA') {
            return {
                hdsBaseUrl: jsonData[env],
                apiBaseUrl: jsonData["QA_API"]
            }
        }
        if (env === 'HDSAPI') {
            return {
                hdsBaseUrl: jsonData[env],
                apiBaseUrl: jsonData["QA_API"]
            }
        }
        if (env === 'STAGING') {
            return {
                hdsBaseUrl: jsonData[env],
                apiBaseUrl: ""  /// no api configured on staging
            }
        }
        else if (env === 'UAT') {
            return {
                hdsBaseUrl: jsonData[env],
                apiBaseUrl: jsonData["UAT_API"],
                ssoUrl: jsonData["SSO_URL"],
                UAT_Oauth2_URL: jsonData["UAT_Oauth2_URL"]
            }
        } else if (env === 'DMH') {
            return {
                hdsBaseUrl: jsonData["HDS_DMH_UAT"],
                apiBaseUrl: jsonData["HDS_API_DMH_UAT"],
            }
        } else if (env === 'HDSJAVADEV') {
            return {
                hdsBaseUrl: jsonData["HDS_QAMAINT"],
                apiBaseUrl: jsonData["HDS_JAVA_API_DEV"],
            }
        } else if (env === 'HDSJAVAUAT') {
            return {
                hdsBaseUrl: jsonData["HDS_DMH_UAT"],
                apiBaseUrl: jsonData["HDS_JAVA_API_UAT"],
            }
        }
        else if (env === 'HDSAPIQA') {
            return {
                hdsBaseUrl: jsonData["HDS_QAMAINT"],
                apiBaseUrl: jsonData["HDS_API_QA"],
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
