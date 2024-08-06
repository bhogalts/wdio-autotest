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
            //return process.env.ENV = "QAMAINT"
             return process.env.ENV = "DMH"
            //return process.env.ENV = "UAT"
            //return process.env.ENV = "STAGING"

            //return process.env.ENV = "HDSJAVADEV"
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

    getComment1024() {
        return ` 1024 The origins of the conflict date back to the 7th century, when the Bulgars under Khan Asparukh established a state along the Danube in one of the provinces of the Eastern Roman Empire. As a result, the Bulgarian state fought a series of wars with Byzantium in order to secure its continued existence.[1]

In 968, Bulgaria was invaded from the north by the Kievan Prince Sviatoslav.[2] By that time, the Bulgarian Empire, which had once threatened the existence of Byzantium under the reign of Simeon, had lost much of its power.[3] During the conflict, the Kievan raids were repeatedly defeated by the Byzantines, who were also at war with the Bulgarians, a continuous conflict since the fall of the Bulgarian capital Preslav in 971. This war had resulted in the Bulgarian Emperor Boris II being forced to renounce his Imperial title in Constantinople, and eastern Bulgaria came under Byzantine rule.[4] The Byzantines assumed that this act would signify the end of independent Bulgaria, but the western Bulgarian [5][6] `
    }

    getComment2048() {
        return ` 2048 aLorem ipsum odor amet, consectetuer adipiscing elit. Suscipit commodo luctus suscipit potenti pulvinar vehicula. Mus pharetra fringilla sagittis; placerat fringilla metus natoque. Penatibus rutrum venenatis arcu quam egestas blandit. Phasellus elementum auctor velit faucibus imperdiet ante molestie varius. Gravida condimentum faucibus platea aptent eu.

Tincidunt dictumt eget porttitor laoreet feugiat. Est primis placerat tellus; duis ligula turpis. Magnis potenti facilisi laoreet justo tortor at. Metus natoque lobortis iaculis ultrices aptent pretium fames. Convallis euismod posuere sem imperdiet dolor ac. Ornare quis elit nisl justo class, id ex.

Curae nisi pharetra magnis felis litora malesuada. Per quis condimentum lobortis pretium et lobortis urna ligula. Varius aenean amet rutrum suspendisse imperdiet consequat augue porta convallis. Mattis hac rhoncus porta non eu volutpat nam sodales. Inceptos euismod ante nisl lacus proin; et tempor eget. Hac dolor senectus tellus viverra nam ullamcorper vel. Consequat venenatis sit finibus malesuada morbi vel aliquet cursus adipiscing. Tellus blandit purus iaculis ornare amet sit porta iaculis. Tristique nisl eros ligula adipiscing quis non.

Platea praesent per enim per congue. Leo donec vivamus dui pretium et nulla malesuada. Vehicula mi erat, vestibulum maximus potenti vitae? Proin cubilia consectetur integer auctor non suspendisse porta mus. Nostra tortor scelerisque sociosqu netus magna dignissim morbi fusce congue. Accumsan at proin vivamus id eu placerat fermentum justo. Senectus fusce facilisi faucibus dignissim quisque vel faucibus.

Risus tempor dignissim ut sem etiam vel ipsum justo quisque. Dignissim dolor cubilia taciti dolor molestie sem praesent. Elit maecenas eget tempor aliquet pulvinar sapien ligula. Pellentesque proin diam taciti potenti ultrices. Convallis ultricies hac vehicula magnis maecenas dis. Platea libero bibendum integer vel vivamus luctus faucibus penatibus. Malesuada est praesent aenean hac egetone billin 2024`
    }

    getComment8k() {
        return ` 8kLorem ipsum odor amet, consectetuer adipiscing elit. Quisque finibus litora consectetur etiam, metus magnis ridiculus. Gravida nisl eget nibh massa commodo. Scelerisque dapibus nullam sollicitudin enim dui ipsum. Magna diam hac metus potenti efficitur volutpat fermentum ex vulputate. Montes convallis eros turpis porttitor maximus feugiat quis. Volutpat non tellus arcu elit potenti molestie luctus.

Pellentesque accumsan suspendisse scelerisque consequat faucibus rhoncus donec rhoncus. Quisque neque ultrices tempor neque montes. Condimentum congue a lacinia fames maximus mattis feugiat. Bibendum egestas eget et risus magnis mattis. Nulla consequat pretium elit quam, mus luctus est est arcu. Habitasse scelerisque eleifend sociosqu ac felis. Maximus lacus arcu consequat eleifend vestibulum consectetur. Aliquam dapibus dolor malesuada, nisi placerat tellus varius nibh.

Donec cubilia condimentum aenean per orci tristique aenean ac tellus. Euismod gravida rutrum per suscipit montes convallis vitae sociosqu. Parturient sapien litora phasellus fames scelerisque rhoncus neque litora aenean. Aenean fames nibh himenaeos penatibus sociosqu ipsum. Aliquam metus eros sociosqu congue nam natoque dui. Tempor pulvinar facilisi pulvinar ex elit.

Adipiscing porta malesuada diam metus sapien adipiscing magnis sagittis. Tempus bibendum dignissim pretium sollicitudin lorem dignissim scelerisque pretium. Ligula litora laoreet sit odio varius eget. Finibus leo dictum lectus; facilisi netus euismod fames. Dignissim phasellus metus; quisque finibus netus enim. Ridiculus at imperdiet est habitasse parturient facilisi placerat. Enim fusce torquent rhoncus fringilla venenatis non sociosqu venenatis. Dictum ex quis nostra praesent lobortis dis consectetur risus. Mattis dis dictum congue inceptos molestie.

Tempus a dolor mauris vestibulum ligula maecenas. Nulla blandit nulla erat turpis leo aliquet posuere etiam. Arcu interdum maximus cursus tristique nunc fringilla. Nec egestas quam phasellus class rutrum est consequat nec. Iaculis gravida amet curabitur sodales aliquet aliquet. Nam mollis blandit blandit senectus litora. Felis metus rutrum condimentum elementum dis. Taciti duis diam ut feugiat nisi phasellus sem cras.

Pharetra varius non vehicula aenean facilisis. Suscipit magnis potenti eu parturient justo vulputate. Torquent aliquet elementum iaculis rutrum pharetra. Ridiculus netus justo varius amet, dolor euismod platea? Hac urna semper inceptos at ac; sed nisi potenti. Condimentum adipiscing justo cras sollicitudin facilisi leo torquent diam. Luctus laoreet aliquet cubilia proin erat, quisque faucibus elit magnis. Lobortis quis scelerisque euismod porttitor id quisque; justo pellentesque.

Aptent etiam varius suspendisse nulla praesent mattis. Leo phasellus posuere malesuada luctus cursus porta efficitur quisque. Pretium tempus netus porttitor fermentum tempor enim. Taciti purus rutrum ligula blandit pellentesque odio fermentum? Facilisi neque vehicula interdum convallis montes; sem litora. Facilisi at placerat ullamcorper dictumst tortor. Faucibus placerat elementum pretium convallis molestie integer faucibus, dis auctor.

Rutrum justo imperdiet commodo platea magnis. Dolor eget tortor dictum facilisi aptent lobortis vehicula. Tempus massa gravida sociosqu mus potenti aenean adipiscing rutrum hendrerit. Tempor luctus ante vivamus suspendisse neque nisi commodo. Nullam consequat eros mattis maximus sapien facilisi litora aliquam? Duis dui ullamcorper aliquet est rhoncus suspendisse. Accumsan ipsum elementum sollicitudin ut nam lacinia. Interdum habitant cursus cubilia sed consequat ultricies varius risus. Hendrerit sit egestas vivamus rhoncus vulputate ridiculus porta cras primis.

Lacinia senectus auctor et eu ac odio. Metus cubilia natoque accumsan nascetur elit ridiculus. Malesuada quisque maecenas pretium magnis diam tortor dolor quisque varius. Aliquet risus dis parturient fringilla enim est; finibus leo. Feugiat turpis curabitur dolor quam libero dapibus dolor. Arcu volutpat sem ex; dignissim enim enim vulputate. Ultrices placerat curabitur pulvinar fringilla eleifend etiam tempor.

Arcu libero pharetra duis feugiat cras erat rutrum. Nec ad sapien vel vel leo dictum himenaeos. Efficitur efficitur proin diam malesuada mi mi pulvinar. Lacus habitant commodo imperdiet vehicula ultricies sodales quam. Vestibulum fringilla dictumst nostra placerat id. Fusce mattis molestie varius erat neque proin convallis? Pharetra amet rhoncus pharetra viverra duis primis auctor lectus. Sapien consequat leo vitae maecenas ridiculus at potenti. Est conubia magna sit fusce scelerisque tempor nullam sed pretium. Justo phasellus sagittis tellus fermentum magna gravida porttitor ipsum.

Ultricies tempor habitant conubia congue; nec per leo. Facilisi fusce cursus sodales vulputate integer donec volutpat pulvinar. Amorbi efficitur lacus magna dui non, cras facilisis. At at morbi quis per auctor lacinia. Lobortis fames ipsum sollicitudin interdum rhoncus senectus magnis. Mi donec neque suspendisse eleifend, primis suspendisse. Dictum lectus sagittis facilisis eu integer diam natoque morbi. Fermentum ad ex aenean etiam finibus nam metus. In eleifend viverra urna montes primis non sit inceptos sem. Ornare orci interdum senectus ex accumsan dictum.

Mauris velit enim augue adipiscing amet vivamus et. Erat curae dis dictumst convallis porta arcu cras? Cubilia ultrices at aptent semper fermentum volutpat ad. Justo justo ultricies curabitur aenean conubia proin etiam. Vivamus pharetra quis auctor suspendisse tempus. Purus eleifend dui fringilla; finibus consequat suscipit elementum. Mauris velit tortor faucibus morbi facilisis eros etiam taciti. Et dis penatibus per euismod libero commodo facilisi euismod suspendisse.

Pretium ultrices orci laoreet quis ac lobortis luctus vestibulum. Efficitur elit vulputate litora taciti; tempor himenaeos nec cursus. Class litora sociosqu mattis habitasse netus suspendisse natoque consectetur nibh. Potenti etiam cubilia; lobortis in nec venenatis. Cras habitant maecenas curabitur dignissim nascetur curae curabitur hac. Nam suscipit a lacus adipiscing ornare tellus. Penatibus ut natoque augue hac auctor sem, cursus egestas ex.

Gravida penatibus donec mi efficitur suscipit. Diam rutrum nam sociosqu facilisi amet. Nostra cras nulla sit cras convallis tellus ipsum. Sapien eget pulvinar habitasse dictumst porta molestie ac. Hendrerit commodo aliquet cursus class primis hac. Est suscipit quisque facilisis; vitae semper scelerisque tristique. Erat id feugiat ante ex augue curabitur ante. Pharetra fermentum elit maximus tortor nunc amet rutrum senectus mollis.

Mauris mauris morbi aenean turpis aliquam nostra penatibus sit. Magnis curabitur libero interdum curabitur, vivamus eros sagittis. Blandit fermentum scelerisque neque; suscipit nibh odio eleifend. Elementum felis sagittis nunc lacinia fringilla augue malesuada. Nunc ligula vehicula neque fusce non orci rutrum. Nulla rhoncus etiam conubia dolor, magna mi facilisis molestie. Porta nascetur efficitur metus massa; purus primis. Torquent nam interdum bibendum netus odio lectus torquent.

Vehicula erat nibh nam; mus felis aliquam blandit. Mus sit felis fusce ex lacinia amet mauris. Pellentesque ullamcorper nec mi taciti lacinia sollicitudin. Scelerisque velit tellus interdum ridiculus quam tempor natoque vivamus. Ex dictum non luctus ultricies varius imperdiet habitasse tempus. Est dolor elementum sem aptent magna porttitor tortor platea. Lacinia est facilisi laoreet volutpat class rutrum augue rhoncus. Scelerisque vitae consectetur nisl; nec placerat vel hendrerit per a. Tempus quisque vitae, posuere turpis finibus vulputate.

Facilisi integer pulvinar platea; adipiscing risus diam quisque phasellus. Habitasse ridiculus turpis luctus viverra taciti justo, auctor scelerisque. Ad euismod amet dictumst porttitor ridiculus efficitur a non. Elit senectus quam fringilla luctus; nostra lobortis mollis consequat? Convallis scelerisque nulla dolor vivamus mollis aliquet blandit? Ornare nulla inceptos rhoncus elementum sollicitudin.


`
    }
}
