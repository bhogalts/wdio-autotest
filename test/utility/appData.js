import { consoleLog } from '../helpers/customcommands.js';
import credData from '../data/appCredentials.json';

export default class appData {

    getResTimeAllowed() {
        return 8000;
    }

    getResTimeAllowedN() {
        return 8000;
    }

    getEnv() {
        consoleLog("15L ENV: " + process.env.ENV)

        if (process.env.ENV)
            return process.env.ENV.trim()
        else
            //// QA, UAT, DMH, HDSJAVA, HDSJAVAUAT
            // return process.env.ENV = "HDSAPIQA" // QAMAINT
            //return process.env.ENV = "QA"

            //return process.env.ENV = "UAT" // TollBros integration
            //return process.env.ENV = "STAGING"

            //return process.env.ENV = "HDSJAVADEV" // v1
            //return process.env.ENV = "HDSJAVAV2DEV"  // v2 JAVA
            // return process.env.ENV = "HDSJAVAUAT"
            return process.env.ENV = "DMH"
    }

    getPageTitle() {
        const env = (this.getEnv())
        let titleJsonData = JSON.parse(JSON.stringify(credData.pageTitles))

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

        let subsJsonData = JSON.parse(JSON.stringify(credData.subscribers))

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
        let jsonData = JSON.parse(JSON.stringify(credData.urls))

        if (env === 'QA') {
            return {
                hdsBaseUrl: jsonData[env],
                apiBaseUrl: jsonData["QA_API"]
            }
        }
        if (env === 'QAMAINT') {
            return {
                hdsBaseUrl: jsonData["HDS_QAMAINT"],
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
        } else if (env === 'HDSJAVAV2DEV') {
            return {
                hdsBaseUrl: jsonData["HDS_QAMAINT"],
                apiBaseUrl: jsonData["HDS_JAVA_V2_API_DEV"],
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
        credData.Admin.forEach(admin => {
            if ((admin.ENV).includes(this.getEnv())) {
                username = admin.username
                password = admin.password
            }
        });
        return { username, password }
    }

    getComment2k() {
        return ` 2048 aLorem ipsum odor amet, consectetuer adipiscing elit. Suscipit commodo luctus suscipit potenti pulvinar vehicula. Mus pharetra fringilla sagittis; placerat fringilla metus natoque. Penatibus rutrum venenatis arcu quam egestas blandit. Phasellus elementum auctor velit faucibus imperdiet ante molestie varius. Gravida condimentum faucibus platea aptent eu.

Tincidunt dictumt eget porttitor laoreet feugiat. Est primis placerat tellus; duis ligula turpis. Magnis potenti facilisi laoreet justo tortor at. Metus natoque lobortis iaculis ultrices aptent pretium fames. Convallis euismod posuere sem imperdiet dolor ac. Ornare quis elit nisl justo class, id ex.

Curae nisi pharetra magnis felis litora malesuada. Per quis condimentum lobortis pretium et lobortis urna ligula. Varius aenean amet rutrum suspendisse imperdiet consequat augue porta convallis. Mattis hac rhoncus porta non eu volutpat nam sodales. Inceptos euismod ante nisl lacus proin; et tempor eget. Hac dolor senectus tellus viverra nam ullamcorper vel. Consequat venenatis sit finibus malesuada morbi vel aliquet cursus adipiscing. Tellus blandit purus iaculis ornare amet sit porta iaculis. Tristique nisl eros ligula adipiscing quis non.

Platea praesent per enim per congue. Leo donec vivamus dui pretium et nulla malesuada. Vehicula mi erat, vestibulum maximus potenti vitae? Proin cubilia consectetur integer auctor non suspendisse porta mus. Nostra tortor scelerisque sociosqu netus magna dignissim morbi fusce congue. Accumsan at proin vivamus id eu placerat fermentum justo. Senectus fusce facilisi faucibus dignissim quisque vel faucibus.

Risus tempor dignissim ut sem etiam vel ipsum justo quisque. Dignissim dolor cubilia taciti dolor molestie sem praesent. Elit maecenas eget tempor aliquet pulvinar sapien ligula. Pellentesque proin diam taciti potenti ultrices. Convallis ultricies hac vehicula magnis maecenas dis. Platea libero bibendum integer vel vivamus luctus faucibus penatibus. Malesuada est praesent aenean hac egetone billin 2048`
    }

}
