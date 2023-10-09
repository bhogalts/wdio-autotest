@test
Feature: HDS APIs Test Suite
    Feature Description "HDS API test scenarios for community, floorplan, lot, buyer APIs - the UI tests are not executed on HDS site"

    ##  Background: Validate access token
    ##     Given validate and create access token with Token api

    ## auth TOKEN expire after 120 min on production and QA, run this before any other test
    @api @uatapi @buyer @reuseLot @reuseLotFP @wip1
    Scenario Outline: API_01 Token api-get autorization token from hds-api
        Given validate and create access token with auth-token api
        Then the token api returns a response status 200
        Then initialize common params for api tests
            | builderReferenceNumber | builderRegionReference | communityName                     | builderCommunityReferenceNumber | nonExistingBuilderCommunityRefNum | communityNameFixed         | closedCommunityName        | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | apiTest TanComm_2023040499 edt_12 | CRN                             | 2023000001                        | apiTest TanComm_2023033039 | apiTest TanComm_2023033039 | BFP20230505220                  |

    @api @uatapi @Community @updateCommunity
    Scenario Outline: API_02_Modify a community using hds-api - Community name is changed
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        Given update community name in an existing community
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN2023052423                   |
        Then the community api returns a response status 200
    # # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Communities page link under Community Management Menu is clicked
    # Then open new apitest community created using hds-api

    # # Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip1
    Scenario Outline: API_03_Create a buyer on a floorplan using one Floorplan BRN
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN2023051643             | BFP20230516404                  | BYR                         | xxson     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
    # # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Buyers page link under Design Center Menu is clicked
    # When search the buyer using 'Comm apitest' community dropdown list
    # Then Open the Buyer page to validate the details

    ### "Precondition: new buyer who has no design or quote created
    ### Updates buyer name and address, buyer type
    @api @uatapi @buyer @wip
    Scenario Outline: API_04_buyer api to update a buyer name, address and buyer_type
        Given call buyer api to update a buyer name, address and buyer_type
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN2023041914                   | LRN2023041986             | BFP20230419950                  | BYR2023041919               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
    # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Buyers page link under Design Center Menu is clicked
    # When search the buyer using 'Comm apitest' community dropdown list
    # Then Open the Buyer page to validate the details

    # # Create a buyer on a floorplan having multiple BRN Floorplan BRN expected: New buyer is created
    # # bug hds-175 - 'Comm apitest_xxxxxxx' community
    @api @uatapi @buyer @buyermultipleFpBRN @wip
    Scenario Outline: API_05_Create a buyer on a floorplan using multiple Floorplan BRNs
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200

        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName   |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm |
        Then the lot api returns a response status 200
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
    # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Buyers page link under Design Center Menu is clicked
    # When search the buyer using 'Comm apitest' community dropdown list
    # Then Open the Buyer details page and floorplan BRN

    # #Precondition: The lot has a floorplan assigned, as it has been used by a job which was cancelled.
    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_06_Remove a floorplan from the lot
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200


    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_07_Create a new buyer on a lot that was assigned to a cancelled job
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200


    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_08_Update buyer info created on a reused lot (same floorplan) and use the lot from the cancelled job
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200

        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

    @api @uatapi @buyer @reuseLotFP @wip
    Scenario Outline: API_09_Update buyer info created on a reused lot (different floorplan) assert the newly created floorplan
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
    # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Buyers page link under Design Center Menu is clicked
    # When search the buyer using 'Comm apitest' community dropdown list
    # Then Open the Buyer details page and floorplan BRN

    @api @uatapi @buyer @buyerOnActiveLot
    Scenario Outline: API_10_Attempt to create a new buyer on a lot assigned to an active job
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

        Given create a new buyer on a lot assigned to an active job
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP20230516404                  | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns an error message

    @api @uatapi @buyer @buyerNotReady @wip
    Scenario Outline: API_11_Attempt to create a buyer on community not ready for buyers
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready

        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with Community Not Ready for Buyers
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns an error message for Community Not Ready for Buyers

    #NON existing CRN used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing community
    @api @uatapi @buyer @wip
    Scenario Outline: API_12_Create a buyer on a floorplan with Non-existing Community
        Given call buyer api to create a buyer on a non-existing community
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200


    #NON existing LOT used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing lot
    @api @uatapi @buyer
    Scenario Outline: API_13_Create a buyer on a floorplan with Non-existing Lot
        Given call buyer api to create a buyer on a non-existing Lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

    ## NON-existing Floorplan
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing Floorplan
    @api @uatapi @buyer @wip1
    Scenario Outline: API_14_Create a buyer on a floorplan with Non-existing floorplan
        Given call buyer api to create a buyer on a non-existing floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN2023081629                   | LRN2023081688             | NONExistFP00edt000              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

    ## NON-existing Floorplan and LOT
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing Floorplan
    @api @uatapi @buyer @wip1
    Scenario Outline: API_15_Create a buyer on a floorplan with Non-existing floorplan and Lot
        Given call buyer api to create a buyer on a non-existing floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN2023081629                   | LRN2308NONO00             | NONExistFP00edt000              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

    #When HDS QA site is opened
    @api @uatapi @floorplan
    Scenario Outline: API_16_Modify a Floorplan for a community using hds-api
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        # Scenario Outline: API_06_Create Floorplan for a community using hds-api
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Scenario Outline: API_07_Modify a Floorplan for a community using hds-api
        Given update floorplan name and Square Footage of a floor plan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | planName         | planNumber | squareFootage | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | CRN2023050235                   | PNm041200 edit01 | PNo0404012 | 1200          | BFP040401200                    |
        Then the floorplan api returns a response status 200
    # Given HDS Home page is displayed
    # When Communities page link under Community Management Menu is clicked
    # Then open new apiTest community created using hds-api
    # And User clicks on Floor Plan link under Community Management

    @api @uatapi @floorplan
    Scenario Outline: API_17_Add a new BRN to an existing floorplan
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        # Scenario Outline: API_06_Create Floorplan for a community using hds-api
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Scenario Outline: API_08_Add a new BRN to an existing floorplan
        Given Add a new builderFloorplanReferenceNumber BRN to an existing floorplan
            | builderReferenceNumber | builderRegionReference | planNumber | planName  | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo0410014 | PNm041400 | 1400          | CRN2023050235                   | BFP050201400                    |
        Then the floorplan api returns a response status 200
    # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Communities page link under Community Management Menu is clicked
    # Then open new apiTest community created using hds-api
    # And User clicks on Floor Plan link under Community Management

    # Verify buyer selections	Data returned for the selected LOD. All upgrade amounts matching
    # Precondition: The job has selections for Flooring, CW and LSO Endpoint is run for each of the 5 LODs


    #Create a lot #lotNumber: LNxx : xx will be replaced dynamically LN23040402`
    @api @uatapi @lot @apiCreate
    Scenario Outline: API_18_create a homesite Lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200

    #edit a lot address # LRNxx + Date + randomNo = LRN2023041376
    @api @uatapi @lot
    Scenario Outline: API_19_modify address of a homesite Lot
        Given make a request to lot api to modify address of the lot with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023033039                      | apiTest TanComm_2023033039 |
        Then the lot api returns a response status 200
    # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Communities page link under Community Management Menu is clicked
    # Then open new apiTest community created using hds-api
    # And User clicks on Homesite Link under Community Management
    # Then click the Homesite edit button to validate lot details


    # enums FULL_SUMMARY("FULL_SUMMARY", 1), SUMMARY_BY_TYPE("SUMMARY_BY_TYPE", 2),
    # SUMMARY_BY_TYPE_DETAIL("SUMMARY_BY_TYPE_DETAIL", 3), PRODUCT_DETAIL("PRODUCT_DETAIL", 4), ROOM_INFO("ROOM_INFO", 5);
    ### | Taylor Morrison           | NC                     | Westford3sPH2                   | TMR-WF3-010192
    ### | Pulte Homes            | GA                     | 999111                          | lot1990
    @api @uatapi @selections @wip
    Scenario Outline: API_20_get buyer selections data returned for the selected LOD and amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD      |
            | Pulte Homes            | GA                     | 999111                          | lot1990                   | 1   | true              | FULL_SUMMARY |
        Then the selections api returns a response status 200
    # Then validate all upgrade amounts matching

    ###| Pulte Homes            | GA                     | 999111                          | lot1990
    @api @uatapi @selections @wip
    Scenario Outline: API_21_get buyer selections data returned for the selected LOD and amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD         |
            | Pulte Homes            | GA                     | 999111                          | lot1990                   | 2   | true              | SUMMARY_BY_TYPE |
        Then the selections api returns a response status 200

    @api @uatapi @selections @wip
    Scenario Outline: API_22_get buyer selections data returned for the selected LOD and amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD                |
            | Pulte Homes            | GA                     | 999111                          | lot1990                   | 3   | true              | SUMMARY_BY_TYPE_DETAIL |
        Then the selections api returns a response status 200

    ###Pulte Homes | GA | Pulte Homes            | GA                     | 999111                          | lot1990
    @api @uatapi @selections @wip
    Scenario Outline: API_23_get buyer selections data returned for the selected LOD and amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD        |
            | Pulte Homes            | GA                     | 999111                          | lot1990                   | 4   | true              | PRODUCT_DETAIL |
        Then the selections api returns a response status 200
    ###Pulte Homes | GA | Pulte Homes            | GA                     | 999111                          | lot1990
    @api @uatapi @selections @wip
    Scenario Outline: API_24_get buyer selections data returned for the selected LOD and amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD   |
            | Pulte Homes            | GA                     | 999111                          | lot1990                   | 5   | true              | ROOM_INFO |
        Then the selections api returns a response status 200

    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_25_Update a community with non-existing Subscriber
        Given update nonexisting builder Name for a community
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | 20230413001                     |
        Then the community api returns a response status 200

    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_26_Update a community with non-existing builder Region (NCAA) of Subscriber
        Given update nonexisting builder Region for a community
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | 20230413001                     |
        Then the community api returns a response status 200

    # CRN2023042512     # LRN2023042570    # BYR2023042592    # BFP20230425281    # BFP20230425362
    # BFP20230425731 (used)
    @api @uatapi @communityUpdate
    Scenario Outline: API_27_Change buyer floorplan with buyer having a design or quote
        Given call buyer api to update a buyer name, address and buyer_type having a design
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN2023081691                   | LRN2023081616             | BFP20230816777                  | BYR2023081685               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
    # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Buyers page link under Design Center Menu is clicked
    # When search the buyer using 'Comm apitest' community dropdown list
    # Then Open the Buyer page to validate the details
    # When open Flooring Design Scenario list page of the Buyer
    # Then click on Print Preliminary Quote button

    # closed communitName: apiTest TanComm_2023040333 edt_88
    @api @uatapi @floorPlan @wip
    Scenario Outline: API_28_Attempt to create a floorplan to a closed community
        Given create a floorplan for CLOSED community using hds-api
            | builderReferenceNumber | builderRegionReference | builderFloorplanReferenceNumber | planName | planNumber | squareFootage | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | BFP                             | PNm      | PNo        | 1600          | 2023040333                      |
        Then the floorplan api returns a response status 200


######################################################################################################################################

# @test
###  Feature: HDS API Test-Suite prevou
# #     Feature Description "HDS API's scenarios"
# #     # #auth TOKEN expire after 30 min on production and QA, run this before any other test

# #     #Background: common community params

# #     @api @token @wip11 @apiCreate
# #     Scenario Outline: API_01 get autorization token from hds-api
# #         Given validate and create access token with Token api
# #         Then the token api returns a success status 200
# #         Then initialize common params for api tests
# #             | builderReferenceNumber | builderRegionReference | communityName                     | builderCommunityReferenceNumber | nonExistingBuilderCommunityRefNum | communityNameFixed         | closedCommunityName        | builderFloorplanReferenceNumber |
# #             | Taylor Morrison        | NC                     | apiTest TanComm_2023040499 edt_12 | 20230413001                     | 2023000001                        | apiTest TanComm_2023033039 | apiTest TanComm_2023033039 | BFP041001200                    |


# #     #Login as HDS Admin When Hds site is launched and admin signs-in
# #     @api @createCommunity @wip11 @apiCreate
# #     Scenario Outline: API_02_Create a community using hds-api
# #         Given create a community using hds-api
# #             | builderReferenceNumber | builderRegionReference | communityName   | builderCommunityReferenceNumber |
# #             | Taylor Morrison        | NC                     | TanComm apitest | CRN                             |
# #         Then the community api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Communities page link under Community Management Menu is clicked
# #         Then open new apiTest community created using hds-api
# #         Then Builder HDS name field is Disabled
# #         Then validate Community Ready for Buyers Status is set to Not Ready
# #         Then set community Ready for Buyers Status yes and save

# #     #When HDS QA site is opened
# #     @api @updateCommunity @wip1
# #     Scenario Outline: API_03_Update an existing community using hds-api
# #         Given update community name in an existing community
# #             | builderReferenceNumber | builderRegionReference | communityName   | builderCommunityReferenceNumber |
# #             | Taylor Morrison        | NC                     | TanComm apiTest | CRN2023052423                   |
# #         Then the community api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Communities page link under Community Management Menu is clicked
# #         Then open new apiTest community created using hds-api

# #     #Then the unique community is listed in search result

# #     @api @communityUpdate @wip
# #     Scenario Outline: API_04_Update a community with non-existing Subscriber
# #         Given update nonexisting builder Name for a community
# #             | builderReferenceNumber | builderRegionReference | communityName   | builderCommunityReferenceNumber |
# #             | Taylor Morrison        | NC                     | TanComm apiTest | 20230413001                     |
# #         Then the community api returns a success status 200
# #     #Given I am logged in to HDS as a Admin
# #     # Given HDS Home page is displayed
# #     # When Communities page link under Community Management Menu is clicked
# #     # Then open new apiTest community created using hds-api

# #     @api @communityUpdate @wip
# #     Scenario Outline: API_05_Update a community with non-existing builder Region (NCAA) of Subscriber
# #         Given update nonexisting builder Region for a community
# #             | builderReferenceNumber | builderRegionReference | communityName   | builderCommunityReferenceNumber |
# #             | Taylor Morrison        | NC                     | TanComm apiTest | 20230413001                     |
# #         Then the community api returns a success status 200
# #     # Given I am logged in to HDS as a Admin
# #     # Given HDS Home page is displayed
# #     # When Communities page link under Community Management Menu is clicked
# #     # Then open new apiTest community created using hds-api

# #     #BFP2800212001
# #     @api @floorPlan @wip1 @apiCreate
# #     Scenario Outline: API_06_Create Floorplan for a community using hds-api
# #         Given create a floorplan for OPEN community using hds-api
# #             | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
# #             | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN2023050235                   | BFP                             |
# #         Then the floorplan api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #     # Given HDS Home page is displayed
# #     # When Communities page link under Community Management Menu is clicked
# #     # Then open new apiTest community created using hds-api
# #     # And User clicks on Floor Plan link under Community Management
# #     # Then open the floor plan details page

# #     @api @floorPlan @wip1
# #     Scenario Outline: API_07_Modify a Floorplan for a community using hds-api
# #         Given update floorplan name and Square Footage of a floor plan
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | planName         | planNumber | squareFootage | builderFloorplanReferenceNumber |
# #             | Taylor Morrison        | NC                     | CRN2023050235                   | PNm041200 edit01 | PNo0404012 | 1200          | BFP040401200                    |
# #         Then the floorplan api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Communities page link under Community Management Menu is clicked
# #         Then open new apiTest community created using hds-api
# #         And User clicks on Floor Plan link under Community Management

# #     @api @floorPlan @wip1
# #     Scenario Outline: API_08_Add a new BRN to an existing floorplan
# #         Given Add a new builderFloorplanReferenceNumber BRN to an existing floorplan
# #             | builderReferenceNumber | builderRegionReference | planNumber | planName  | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
# #             | Taylor Morrison        | NC                     | PNo0410014 | PNm041400 | 1400          | CRN2023050235                   | BFP050201400                    |
# #         Then the floorplan api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Communities page link under Community Management Menu is clicked
# #         Then open new apiTest community created using hds-api
# #         And User clicks on Floor Plan link under Community Management

# #     # closed communitName: apiTest TanComm_2023040333 edt_88
# #     @api @floorPlan @wip1
# #     Scenario Outline: API_09_Attempt to create a floorplan to a closed community
# #         Given create a floorplan for CLOSED community using hds-api
# #             | builderReferenceNumber | builderRegionReference | builderFloorplanReferenceNumber | planName  | planNumber | squareFootage | builderCommunityReferenceNumber |
# #             | Taylor Morrison        | NC                     | BFP040031200                    | PNm041200 | PNo0404012 | 1600          | 2023040333                      |
# #         Then the floorplan api returns a success status 200

# #     # Given I am logged in to HDS as a Admin
# #     # Given HDS Home page is displayed
# #     # When Communities page link under Community Management Menu is clicked
# #     # Then open new apiTest community created using hds-api
# #     # And User clicks on Floor Plan link under Community Management

# #     #Endpoint is run with incorrect community BRN
# #     @api @floorPlan @wip1
# #     Scenario Outline: API_10_Attempt to create a floorplan to a non-existing community
# #         Given create a floorplan for NonExisting community using hds-api
# #             | builderReferenceNumber | builderRegionReference | builderFloorplanReferenceNumber | planName  | planNumber | squareFootage | builderCommunityReferenceNumber |
# #             | Taylor Morrison        | NC                     | BFP040031200                    | PNm041200 | PNo0003012 | 1000          | Test2000000222                  |
# #         Then the floorplan api returns a success status 200
# #     #Lot api
# #     #Create a lot #lotNumber: LNxx : xx will be replaced dynamically LN23040402`
# #     @api @lot @apiCreate @wip1
# #     Scenario Outline: API_11_create a homesite Lot
# #         Given create a lot for the community with given attributes using api
# #             | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
# #             | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
# #         Then the lot api returns a success status 200

# #     #edit a lot address # LRNxx + Date + randomNo = LRN2023041376
# #     @api @lot @wip1
# #     Scenario Outline: API_14_modify address of a homesite Lot
# #         Given make a request to lot api to modify address of the lot with given attributes
# #             | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              |
# #             | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023033039                      | apiTest TanComm_2023033039 |
# #         Then the lot api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Communities page link under Community Management Menu is clicked
# #         Then open new apiTest community created using hds-api
# #         And User clicks on Homesite Link under Community Management
# #         Then click the Homesite edit button to validate lot details

# #     # Attempt to create a lot to a closed community
# #     @api @lot @wip1
# #     Scenario Outline: API_12_create a homesite Lot for a closed community
# #         Given create a lot for the community with given attributes using api
# #             | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
# #             | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023040333                      | apiTest TanComm_2023040333 edt_88 |
# #         Then the lot api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Communities page link under Community Management Menu is clicked
# #         Then open new apiTest community created using hds-api
# #     # And User clicks on Homesite Link under Community Management
# #     # Then click the Homesite edit button to validate lot details


# #     # Attempt to create a lot in a non-existing community
# #     @api @lot @wip1
# #     Scenario Outline: API_13_create a homesite Lot for a NON-Existing community
# #         Given create a lot for the community with given attributes using api
# #             | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                |
# #             | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023033039                      | apiTest Comm_NONExixsting009 |
# #         Then the lot api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Communities page link under Community Management Menu is clicked
# #         Then open new apiTest community created using hds-api
# #     # And User clicks on Homesite Link under Community Management
# #     # Then click the Homesite edit button to validate lot details



# #     @api @lot @wip1
# #     # Update a lot (fail) -  Endpoint is run with the same lot#, different lotBRN
# #     Scenario Outline: API_15_modify lot with the same lot number and different lotBRN
# #         Given make a request to lot api to modify LotBRN of the lot with given attributes
# #             | builderReferenceNumber | builderRegionReference | lotNumber    | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              |
# #             | Taylor Morrison        | NC                     | LN2023040524 | HOMEBUYER_SPEC     | LRN2023040500             | true   | 2023033039                      | apiTest TanComm_2023033039 |
# #         Then the lot api returns a success status 200
# #     # Given I am logged in to HDS as a Admin
# #     # Given HDS Home page is displayed
# #     # When Communities page link under Community Management Menu is clicked
# #     # Then open new apiTest community created using hds-api
# #     # And User clicks on Homesite Link under Community Management
# #     # Then click the Homesite edit button to validate lot details

# #     @api @lot @wip1
# #     # Update a lot (fail) -  Endpoint is run with the same lot#, different lotBRN
# #     Scenario Outline: API_16_modify lot with the same lot number and different lotBRN
# #         Given make a request to lot api to modify LotBRN of the lot with given attributes
# #             | builderReferenceNumber | builderRegionReference | lotNumber    | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              |
# #             | Taylor Morrison        | NC                     | LN2023040524 | HOMEBUYER_SPEC     | LRN2023040500             | true   | 2023033000000                   | apiTest TanComm_2023033039 |
# #         Then the lot api returns a success status 200


# #     @api @lot
# #     # Update a lot (fail) -  Endpoint is run with the same lot#, different lotBRN
# #     Scenario Outline: API_17_remove a floorplan from the lot
# #         Given make a request to lot api to modify LotBRN of the lot with given attributes
# #             | builderReferenceNumber | builderRegionReference | lotNumber    | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              | planNumber |
# #             | Taylor Morrison        | NC                     | LN2023040524 | HOMEBUYER_SPEC     | LRN2023040500             | true   | 2023033000000                   | apiTest TanComm_2023033039 | ""         |
# #         Then the lot api returns a success status 200

# #     # Precondition: Community Ready is set to Yes. The floorplan is set with only one floorplan BRN
# #     # Scenario Outline:  Create a buyer on a floorplan using only one Floorplan BRN
# #     # Create a buyer on a floorplan
# #     # Remove a floorplan from the lot

# #     # Create a buyer on a floorplan using only one Floorplan BRN	expected: New buyer is created
# #     ##bug hds-175 - 'TanComm apiTest_xxxxxxx' community
# #     @api @buyer @apiCreate @wip1
# #     Scenario Outline: API_18_Create a buyer on a floorplan using one Floorplan BRN
# #         Given create a buyer on a floorplan BRN with given attributes
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
# #             | Taylor Morrison        | NC                     | CRN2023042585                   | LRN2023042535             | BFP20230425158                  | BYR2023040131               | Apixx     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
# #         Then the buyer api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Buyers page link under Design Center Menu is clicked
# #         When search the buyer using 'TanComm apiTest' community dropdown list
# #         Then Open the Buyer page to validate the details

# #     ##bug hds-175 - 'TanComm apiTest_xxxxxxx' community
# #     @api @buyer @wip1
# #     Scenario Outline: API_19_Create a buyer on a floorplan using multiple Floorplan BRNs
# #         Given call buyer api to create a buyer on multiple floorplan BRNs with given attributes
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
# #             | Taylor Morrison        | NC                     | 2023033086                      | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
# #         Then the buyer api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Buyers page link under Design Center Menu is clicked
# #         When search the buyer using 'TanComm apiTest' community dropdown list
# #         Then Open the Buyer page to validate the details

# #     #NON existing CRN used
# #     ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
# #     ## Attempt to create a buyer in a non-existing community
# #     @api @buyer @wip1
# #     Scenario Outline: API_19_Create a buyer on a floorplan with Non-existing Community
# #         Given call buyer api to create a buyer on a non-existing community
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
# #             | Taylor Morrison        | NC                     | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
# #         Then the buyer api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Buyers page link under Design Center Menu is clicked
# #         When search the buyer using 'TanComm apiTest' community dropdown list
# #         Then Open the Buyer page to validate the details

# #     #NON existing BFP used
# #     ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
# #     ## Attempt to create a buyer in a non-existing Floorplan
# #     @api @buyer @wip1
# #     Scenario Outline: API_19_Create a buyer on a floorplan with Non-existing Floorplan
# #         Given call buyer api to create a buyer on a non-existing Floorplan
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
# #             | Taylor Morrison        | NC                     | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
# #         Then the buyer api returns a success status 200

# #     #NON existing LOT used
# #     ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
# #     ## Attempt to create a buyer in a non-existing Floorplan
# #     @api @buyer @wip1
# #     Scenario Outline: API_19_Create a buyer on a floorplan with Non-existing Lot
# #         Given call buyer api to create a buyer on a non-existing Lot
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
# #             | Taylor Morrison        | NC                     | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
# #         Then the buyer api returns a success status 200



# #     # "Precondition: new buyer who has no design or quote created
# #     # Updates buyer name and address
# #     # Updates buyer type "
# #     @api @buyer @wip1
# #     Scenario Outline: API_20_buyer api to update a buyer name, address and buyer_type
# #         Given call buyer api to update a buyer name, address and buyer_type
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #             | Taylor Morrison        | NC                     | CRN2023041914                   | LRN2023041986             | BFP20230419950                  | BYR2023041919               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #         Then the buyer api returns a success status 200
# #     # Given I am logged in to HDS as a Admin
# #     # Given HDS Home page is displayed
# #     # When Buyers page link under Design Center Menu is clicked
# #     # When search the buyer using 'TanComm apiTest' community dropdown list
# #     # Then Open the Buyer page to validate the details

# #     @api @buyer @wip1
# #     Scenario Outline: API_21_buyer api to update a buyer name, address and buyer_type
# #         Given call buyer api to update a buyer name, address and buyer_type
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address  | active | designCompleteByDate     | salesContractDate        | type      |
# #             | Taylor Morrison        | NC                     | CRN202304199                    | TMR-B55-00015             | BFP2023041440                   |                             | Apix      | Byrauto  | use code | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #         Then the buyer api returns a success status 200
# #     # Given I am logged in to HDS as a Admin
# #     # Given HDS Home page is displayed
# #     # When Buyers page link under Design Center Menu is clicked
# #     # When search the buyer using 'TanComm apiTest' community dropdown list
# #     # Then Open the Buyer page to validate the details

# #     ##Attempt to create a buyer on community not ready for buyers
# #     ##bug hds-175 - 'TanComm apiTest_xxxxxxx' community

# #     # CRN2023042529
# #     # LRN2023042560
# #     # BYR2023042512
# #     # BFP20230425147 (used)
# #     # BFP20230425283
# #     # BFP20230425400
# #     @api @wip1
# #     Scenario Outline: API_22_Change buyer floorplan with buyer having no design and no quote
# #         Given call buyer api to update a buyer name, address and buyer_type
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #             | Taylor Morrison        | NC                     | CRN2023042529                   | LRN2023042560             | BFP20230425147                  | BYR2023042512               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #         Then the buyer api returns a success status 200


# #     # CRN2023042512
# #     # LRN2023042570
# #     # BYR2023042592
# #     # BFP20230425281
# #     # BFP20230425362
# #     # BFP20230425731 (used)
# #     @api @wip1
# #     Scenario Outline: API_23_Change buyer floorplan with buyer having a design or quote
# #         Given call buyer api to update a buyer name, address and buyer_type
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #             | Taylor Morrison        | NC                     | CRN2023042512                   | LRN2023042570             | BFP20230425281                  | BYR2023042592               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #         Then the buyer api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Buyers page link under Design Center Menu is clicked
# #         When search the buyer using 'TanComm apiTest' community dropdown list
# #         Then Open the Buyer page to validate the details
# #         When open Flooring Design Scenario list page of the Buyer
# #         Then click on Print Preliminary Quote button


# #     # BFP20230425158
# #     # CRN2023042585
# #     # byr20230401312023042534
# #     # LRN2023042535
# #     #--- BYR2023042744

# #     @api
# #     Scenario Outline: API_24_Attempt to create a new buyer on a lot assigned to an active job
# #         Given call buyer api to update a buyer name, address and buyer_type
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #             | Taylor Morrison        | NC                     | CRN2023042585                   | LRN2023042535             | BFP20230425158                  | BYR                         | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #         Then the buyer api returns a success status 200

# #     #New buyer is created
# #     #Precondition: a cancelled job which lot can be reused

# #     @api @wip1
# #     Scenario Outline: API_25_Create a new buyer on a lot that was assigned to a cancelled job
# #         Given call buyer api to update a buyer name, address and buyer_type
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #             | Taylor Morrison        | NC                     | CRN2023042585                   | LRN2023042535             | BFP20230425158                  | BYR                         | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #         Then the buyer api returns a success status 200

# #     ##|CRN2023050235 | LRN2023050285 | BFP20230502774 | BYR2023050225
# #     ## CRN2023050237 | LRN2023050275 | BFP20230502297 | BYR2023050265 // allot used FP to above buyer

# #     ### CRN2023042727 | LRN2023042774             | BFP20230427895                 | BYR2023042744
# #     @api @wip1 @reuseLot1 @reuseLot2
# #     Scenario Outline: API_26_cancel a buyer project - set the buyer status active to false for Cancelled
# #         Given call buyer api to Cancel a buyer Status
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #             | Taylor Morrison        | NC                     | CRN2023050235                   | LRN2023050285             | BFP20230502774                  | BYR2023050225               | Fnxx      | Byrlm    | code    | false  | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #         Then the buyer api returns a success status 200


# #     ###| CRN2023042727                   | LRN2023042774             | BFP20230427895                  | BYR |
# #     @api @wip1 @reuseLot1
# #     Scenario Outline: API_27_Update buyer info created on a reused lot with same floorplan without a design
# #         Given Update buyer info created on a reused lot with same floorplan
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #             | Taylor Morrison        | NC                     | CRN2023042727                   | LRN2023042774             | BFP20230427895                  | BYR                         | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #         Then the buyer api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Buyers page link under Design Center Menu is clicked
# #         When search the buyer using 'TanComm apiTest' community dropdown list
# #         Then Open the Buyer page to validate the details


# #     ###|CRN2023042760                   | LRN2023042722             | BFP20230427490                  | BYR2023042743
# #     @api @wip1 @reuseLot1
# #     Scenario Outline: API_28_Update buyer info created on a reused lot with a different floorplan
# #         Given Update buyer info created on a reused lot with same floorplan
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #             | Taylor Morrison        | NC                     | CRN2023042760                   | LRN2023042722             | BFP20230427490                  | BYR2023042743               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #         Then the buyer api returns a success status 200
# #         Given I am logged in to HDS as a Admin
# #         Given HDS Home page is displayed
# #         When Buyers page link under Design Center Menu is clicked
# #         When search the buyer using 'apiTest' community dropdown list
# #         Then Open the Buyer page to validate the details

# #     @api @wip1
# #     Scenario Outline: API_29_Activate a buyer project - set the buyer status active to true for Active
# #         Given call buyer api to Active a buyer Status
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #             | Taylor Morrison        | NC                     | CRN2023042727                   | LRN2023042774             | BFP20230427895                  | BYR2023042744               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #         Then the buyer api returns a success status 200

# # #Update buyer info created on a reused lot (different floorplan)
# # #1- Buyer info is updated
# # #2- The floorplan is assigned correctly and the job did not retained the old floorplan
# # #3- The cancelled job info is not updated based on the retained lot BRN

# # ## CRN2023050235 | LRN2023050285 | BFP20230502774 | BYR2023050225  /// create two BFPs for
# # ## CRN2023050237 | LRN2023050275 | BFP20230502297 | BYR2023050265 // allot used FP to above buyer

# # # @api @wip1 @reuseLot2
# # # Scenario Outline: API_28_Update buyer info created on a reused lot with a different floorplan
# # #     Given Update buyer info created on a reused lot with a different floorplan
# # #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# # #         | Taylor Morrison        | NC                     | CRN2023050235                   | LRN2023050285             | BFP20230502774                  | BYR2023050225               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# # #     Then the buyer api returns a success status 200
# # #     Given I am logged in to HDS as a Admin
# # #     Given HDS Home page is displayed
# # #     When Buyers page link under Design Center Menu is clicked
# # #     When search the buyer using 'TanComm apiTest' community dropdown list
# # #     Then Open the Buyer page to validate the details

