Feature: HDS APIs Test Suite for Toll Brothers
    Feature Description "HDS API test scenarios for communities, floorplans, lots, buyers APIs"

    # #auth TOKEN expire after 120 min on production and QA, run this before any other test
    @api @uatapi @buyer @reuseLot @reuseLotFP @wip1
    Scenario Outline: API_01 Token api-get autorization token from hds-api
        Given validate and create access token with auth-token api
        Then the token api returns a response status 200
        Then initialize common params for api tests
            | builderReferenceNumber | builderRegionReference | communityName                     | builderCommunityReferenceNumber | nonExistingBuilderCommunityRefNum | communityNameFixed         | closedCommunityName        | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | apiTest TanComm_2023040499 edt_12 | CRN                             | 2023000001                        | apiTest TanComm_2023033039 | apiTest TanComm_2023033039 | BFP20230505220                  |

    @api @uatapi @Community @updateCommunity
    Scenario Outline: API_02_Modify a community using hds-api - Community name is changed
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        Given update community name in existing community
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN2023052423                   |
        Then the community api returns a response status 200
        # Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api

    ## Create a community in Taylor Morrison - NC subscriber - Expected 403 Forbiddon error
    @api @uatapi @community @wip
    Scenario Outline: API_02.1_Create a community for Taylor Morrison - NC subscriber
        Given create a community using hds-api for Taylor Morrison - NC subscriber
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 403

    ## Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip
    Scenario Outline: API_03_Create a buyer on a Floorplan-BRN
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN2023051643             | BFP20230516404                  | BYR                         | xxson     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details


    ### "Precondition: new buyer who has no design or quote created
    ### Updates buyer name and address, buyer type
    @api @uatapi @buyer @wip
    Scenario Outline: API_04_buyer api to update a buyer name, address and buyer_type
        Given call buyer api to update a buyer name, address and buyer_type
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN2023041914                   | LRN2023041986             | BFP20230419950                  | BYR2023041919               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details

    # # Create a buyer on a floorplan having multiple BRN Floorplan BRN expected: New buyer is created
    # # bug hds-175 - 'Comm apitest_xxxxxxx' community
    @api @uatapi @buyer @buyermultipleFpBRN @wip
    Scenario Outline: API_05_Create a buyer on a floorplan using multiple Floorplan BRNs
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200

        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName   |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm |
        Then the lot api returns a response status 200
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer details page and floorplan BRN

    # #Precondition: The lot has a floorplan assigned, as it has been used by a job which was cancelled.
    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_06_Remove a floorplan from the lot
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200


    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_07_Create a new buyer on a lot that was assigned to a cancelled job
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200


    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_08_Update buyer info created on a reused lot (same floorplan) and use the lot from the cancelled job
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200

        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

    @api @uatapi @buyer @reuseLotFP @wip
    Scenario Outline: API_09_Update buyer info created on a reused lot (different floorplan) assert the newly created floorplan
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer details page and floorplan BRN

    @api @uatapi @buyer @buyerOnActiveLot @wip
    Scenario Outline: API_10_Attempt to create a new buyer on a lot assigned to an active job
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

        Given create a new buyer on a lot assigned to an active job
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP20230516404                  | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns an error message for Community Not Ready for Buyers


    # Nvr toll brothers
    @api @uatapi @buyer @buyerNotReady @wip
    Scenario Outline: API_11_Attempt to create a buyer on community not ready for buyers
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready

        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with Community Not Ready for Buyers
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns an error message for Community Not Ready for Buyers

    #NON existing CRN used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing community
    @api @uatapi @buyer @wip
    Scenario Outline: API_12_Create a buyer on a floorplan with Non-existing Community
        Given call buyer api to create a buyer on a non-existing community
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200


    #NON existing LOT used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing lot
    @api @uatapi @buyer
    Scenario Outline: API_13_Create a buyer on a floorplan with Non-existing Lot
        Given call buyer api to create a buyer on a non-existing Lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

    ## NON-existing Floorplan
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing Floorplan
    @api @uatapi @buyer
    Scenario Outline: API_14_Create a buyer on a floorplan with Non-existing floorplan
        Given call buyer api to create a buyer on a non-existing floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN2023081629                   | LRN2023081688             | NONExistFP00edt000              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200


    #When HDS QA site is opened
    @api @uatapi @floorplan
    Scenario Outline: API_15_Modify a Floorplan for a community using hds-api
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        # Scenario Outline: API_06_Create Floorplan for a community using hds-api
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Scenario Outline: API_07_Modify a Floorplan for a community using hds-api
        Given update floorplan name and Square Footage of a floor plan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | planName         | planNumber | squareFootage | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | CRN2023050235                   | PNm041200 edit01 | PNo0404012 | 1200          | BFP040401200                    |
        Then the floorplan api returns a response status 200
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Floor Plan link under Community Management

    @api @uatapi @floorplan
    Scenario Outline: API_16_Add a new BRN to an existing floorplan
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        # Scenario Outline: API_06_Create Floorplan for a community using hds-api
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo        | PNm      | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Scenario Outline: API_08_Add a new BRN to an existing floorplan
        Given Add a new builderFloorplanReferenceNumber BRN to an existing floorplan
            | builderReferenceNumber | builderRegionReference | planNumber | planName  | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo0410014 | PNm041400 | 1400          | CRN2023050235                   | BFP050201400                    |
        Then the floorplan api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Floor Plan link under Community Management

    # Verify buyer selections	Data returned for the selected LOD. All upgrade amounts matching
    # Precondition: The job has selections for Flooring, CW and LSO Endpoint is run for each of the 5 LODs


    #Create a lot #lotNumber: LNxx : xx will be replaced dynamically LN23040402`
    @api @uatapi @lot @apiCreate
    Scenario Outline: API_17_create a homesite Lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200

    #edit a lot address # LRNxx + Date + randomNo = LRN2023041376
    @api @uatapi @lot
    Scenario Outline: API_18_modify address of a homesite Lot
        Given make a request to lot api to modify address of the lot with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023033039                      | apiTest TanComm_2023033039 |
        Then the lot api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Homesite Link under Community Management
        Then click the Homesite edit button to validate lot details


    # enums FULL_SUMMARY("FULL_SUMMARY", 1), SUMMARY_BY_TYPE("SUMMARY_BY_TYPE", 2),
    # SUMMARY_BY_TYPE_DETAIL("SUMMARY_BY_TYPE_DETAIL", 3), PRODUCT_DETAIL("PRODUCT_DETAIL", 4), ROOM_INFO("ROOM_INFO", 5);
    ### | Toll Brothers           | NVR                     | Westford3sPH2                   | TMR-WF3-010192
    ### | Pulte Homes            | GA                     | 999111                          | lot1990
    @api @uatapi @selections @wip
    Scenario Outline: API_19_get buyer selections data returned for the selected LOD and amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD      |
            | Toll Brothers          | NVL                    | 65260000                        | 65260418                  | 1   | true              | FULL_SUMMARY |
        Then the selections api returns a response status 200
    # Then validate all upgrade amounts matching

    ###| Pulte Homes            | GA                     | 999111                          | lot1990
    @api @uatapi @selections @wip
    Scenario Outline: API_20_get buyer selections data returned for the selected LOD and amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD         |
            | Toll Brothers          | NVL                    | 65260000                        | 65260418                  | 2   | true              | SUMMARY_BY_TYPE |
        Then the selections api returns a response status 200

    @api @uatapi @selections @wip
    Scenario Outline: API_21_get buyer selections data returned for the selected LOD and amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD                |
            | Toll Brothers          | NVL                    | 65260000                        | 65260418                  | 3   | true              | SUMMARY_BY_TYPE_DETAIL |

        # | Pulte Homes            | GA                     | 999111                          | lot1990                   | 3   | true              | SUMMARY_BY_TYPE_DETAIL |
        Then the selections api returns a response status 200

    ###Pulte Homes | GA | Pulte Homes            | GA                     | 999111                          | lot1990
    @api @uatapi @selections @wip
    Scenario Outline: API_22_get buyer selections data returned for the selected LOD and amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD                |
            | Toll Brothers          | NVL                    | 65260000                        | 65260418                  | 3   | true              | SUMMARY_BY_TYPE_DETAIL |

        Then the selections api returns a response status 200
    ###Pulte Homes | GA | Pulte Homes            | GA                     | 999111                          | lot1990
    @api @uatapi @selections @wip
    Scenario Outline: API_23_get buyer selections data returned for the selected LOD and amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD   |
            | Toll Brothers          | NVL                    | 65260000                        | 65260418                  | 5   | true              | ROOM_INFO |

        Then the selections api returns a response status 200

    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_24_Update a community with non-existing Subscriber
        Given update nonexisting builder Name for a community
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | 20230413001                     |
        Then the community api returns a response status 200

    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_25_Update a community with non-existing builder Region (NCAA) of Subscriber
        Given update nonexisting builder Region for a community
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | 20230413001                     |
        Then the community api returns a response status 200

    # CRN2023042512     # LRN2023042570    # BYR2023042592    # BFP20230425281    # BFP20230425362
    # BFP20230425731 (used)
    @api @uatapi @communityUpdate
    Scenario Outline: API_26_Change buyer floorplan with buyer having a design or quote
        Given call buyer api to update a buyer name, address and buyer_type having a design
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN2023081691                   | LRN2023081616             | BFP20230816777                  | BYR2023081685               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
        When open Flooring Design Scenario list page of the Buyer
        Then click on Print Preliminary Quote button

    # closed communitName: apiTest TanComm_2023040333 edt_88
    @api @uatapi @floorPlan @wip
    Scenario Outline: API_27_Attempt to create a floorplan to a closed community
        Given create a floorplan for CLOSED community using hds-api
            | builderReferenceNumber | builderRegionReference | builderFloorplanReferenceNumber | planName | planNumber | squareFootage | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | BFP                             | PNm      | PNo        | 1600          | 2023040333                      |
        Then the floorplan api returns a response status 200

    # @api @uatapi @buyer @wip
    # Scenario Outline: API_28_Attempt to change a floorplan on a job which has design selections for new Community
    #     # Step-01 Create a buyer on a floorplan
    #     Given create a community using hds-api
    #         | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
    #         | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
    #     Then the community api returns a response status 200

    #     Given I am logged in to HDS as a TollAdmin
    #     Given HDS Home page is displayed
    #     When Communities page link under Community Management Menu is clicked
    #     Then open new apitest community created using hds-api
    #     Then Builder HDS name field is Disabled
    #     Then validate Community Ready for Buyers Status is set to Not Ready
    #     Then set community Ready for Buyers Status yes and save
    #     When Contact Setup tab is opened, Keelea Krear Designer and Project Manager are selected
    #     Then Save button is clicked and verify new community_name in sub-heading

    #     # create a floorplan --BFP1
    #     Given create a floorplan for OPEN community using hds-api
    #         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #         | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN20231207_943                 | BFP                             |
    #     Then the floorplan api returns a response status 200

    #     # create a lot
    #     Given create a lot for the community with given attributes using api
    #         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName |
    #         | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN20231207_943                 | CRN231211_919 |
    #     Then the lot api returns a response status 200
        
    #     # create a buyer
    #     Given create a buyer on the floorplan and lot with given attributes
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
    #         | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxson     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
    #     Then the buyer api returns a response status 200
    #     Given I am logged in to HDS as a TollAdmin
    #     Given HDS Home page is displayed
    #     When Buyers page link under Design Center Menu is clicked
    #     When search the buyer using 'apitest' community dropdown list
    #     Then Open the Buyer page to validate the details

    #     # step2- # Then Create a flooring design for the buyer
    #     ## CREATE Flooring Design Scenario
    #     Given Flooring Design Scenario page is open for the Buyer
    #     When a new flooring design scenario is created with given attributes in datatable
    #         | Buyer_Name | Design_Scenario_Name | Design_Scenario_Comments                           | Set_Active_Scenerio | createOptionalRooms |
    #         | BYR        | Fl_DSc               | Flooring_DesignScenario notes testing comments 122 | true                | false               |

    #     # create an another floorplan - BFP2
    #     Given create a floorplan for OPEN community using hds-api
    #         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #         | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN20231207_943                 | BFP                             |
    #     Then the floorplan api returns a response status 200

    #     # Then Run the endpoint to update the buyer floorplan to a different floorplan
    #     Given update a buyer with a same lot and different floorplan with given attributes
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
    #         | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxson     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
    #     Then the buyer api returns a response status 500


    @api @uatapi @buyer @wip1
    Scenario Outline: API_29_Attempt to change a floorplan on a job which has design selections in a community

        # create a floorplan --BFP1
        Given create a new floorplan for a community with given attributes
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN231214_824                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Then Run the endpoint to update the buyer floorplan to a different floorplan
        Given update a buyer with a same lot and different floorplan with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN231214_824                   | LRN231214_83              | BFP231214_297                   | BYR231214_81                | xxson     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 500

    @api @uatapi @buyer @floorplan @wip
    Scenario Outline: API_30_create a new floorplan for a community
        # create a floorplan
        Given create a new floorplan for a community with given attributes
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN20231207_943                 | BFP                             |
        Then the floorplan api returns a response status 200

    # create a lot for a community --xxx
    @api @lot @wip
    Scenario Outline: API_31_create a new lot for a community
        Given a lot is created for a community with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN231213_968                   |
        Then the lot api returns a response status 200