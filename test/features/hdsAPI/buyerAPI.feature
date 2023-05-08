@test
Feature: HDS API Test-Suite
    Feature Description "API tests"
    # #auth TOKEN expire after 30 min on production and QA, run this before any other test

    #Background: common community params

    ### scenerio Steps: 1. create buyer byr1 with crn1, fp01, lrn01
    ##2. cancel the buyer byr1
    ##3. create a floorplan fp02
    ##4. create new buyer with lrn1, fp02 for same crn1
    # CommunityRefNum | builderLotReferenceNumber | builderBuyerReferenceNumber
    # CRN2023050563   | LRN2023050580             | BYR2023050564
    @api @token @apiCreate @buyer @reuseLot1
    Scenario Outline: API_01 Token api-get autorization token from hds-api
        Given create a new authtoken with Token api
        Then the token api response status is success-200
        Then initialize common params for api tests
            | builderReferenceNumber | builderRegionReference | communityName                     | builderCommunityReferenceNumber | nonExistingBuilderCommunityRefNum | communityNameFixed         | closedCommunityName        | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | apiTest TanComm_2023040499 edt_12 | CRN2023050563                   | 2023000001                        | apiTest TanComm_2023033039 | apiTest TanComm_2023033039 | BFP20230505220                  |

    # LRN2023050580             | BFP20230505220                  | BYR2023050564
    #Login as HDS Admin When Hds site is launched and admin signs-in
    @api @createCommunity @apiCreate @buyer @reuseLot
    Scenario Outline: API_02_Create a community using hds-api
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName   | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | TanComm apiTest | CRN                             |
        Then the community api response status is success-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes

    # #BFP2800212001
    # @api @floorPlan @apiCreate @buyer @reuseLot
    # Scenario Outline: API_03_Create Floorplan for the community using hds-api
    #     Given create a floorplan for OPEN community using hds-api
    #         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #         | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN2023050235                   | BFP                             |
    #     Then the floorplan api response status is success-200
    # #Given I am logged in to HDS as a Admin
    # # Given HDS Home page is displayed
    # # When Communities page link under Community Management Menu is clicked
    # # Then open new apiTest community created using hds-api
    # # And User clicks on Floor Plan Link under Community Management
    # # Then open the floor plan details page


    # #Lot api
    # #Create a lot #lotNumber: LNxx : xx will be replaced dynamically LN23040402`
    # @api @lot @apiCreate @buyer @reuseLot
    # Scenario Outline: API_04_Create a homesite Lot
    #     Given make a request to lot api to create a lot for a community with given attributes
    #         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
    #         | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
    #     Then the lot api response status is success-200
    # # Given I am logged in to HDS as a Admin
    # # Given HDS Home page is displayed
    # # When Communities page link under Community Management Menu is clicked
    # # Then open new apiTest community created using hds-api
    # # And User clicks on Homesite Link under Community Management
    # # Then click the Homesite edit button to validate lot details

    # # Create a buyer on a floorplan using only one Floorplan BRN	expected: New buyer is created
    # ##bug hds-175 - 'TanComm apiTest_xxxxxxx' community
    # @api @apiCreate @buyer @reuseLot
    # Scenario Outline: API_05_Create a buyer on floorplan using a Floorplan BRN
    #     Given make a request to buyer api to create a buyer on a floorplan BRN with given attributes
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
    #         | Taylor Morrison        | NC                     | CRN2023042585                   | LRN2023042535             | BFP20230425158                  | BYR2023040131               | Apixx     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
    #     Then the buyer api response status is success-200
    #     # Given I am logged in to HDS as a Admin
    #     # Given HDS Home page is displayed
    #     # When Buyers page link under Design Center Menu is clicked
    #     # When search the buyer using 'TanComm apiTest' community dropdown list
    #     # Then Open the Buyer page to validate the details

    # ##Cancel a Buyer project - set the buyer status to Cancel
    # @api @cancelBuyer @buyer @reuseLot
    # Scenario Outline: API_06_Cancel a Buyer project - set the buyer status to Cancel
    #     Given make a request to buyer api to Cancel a buyer Project Status
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
    #         | Taylor Morrison        | NC                     | CRN2023050563                   | CRN2023050563   | LRN2023050580             | BFP20230505220                  | BYR2023050564               | Fnxx      | Byrlm    | code    | false  | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
    #     Then the buyer api response status is success-200

    # ## create a floorplan for same community
    # @api @floorPlan @apiCreate @buyer @reuseLot
    # Scenario Outline: API_07_Create a new Floorplan for the community using hds-api
    #     Given create a floorplan for OPEN community using hds-api
    #         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #         | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
    #     Then the floorplan api response status is success-200

    # #Lot api
    # #Create a lot #lotNumber: LNxx : xx will be replaced dynamically LN23040402`
    # @api @lot @apiCreate @buyer @reuseLot
    # Scenario Outline: API_08_Create a new homesite Lot
    #     Given make a request to lot api to create a lot for a community with given attributes
    #         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
    #         | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
    #     Then the lot api response status is success-200

    # # Create a buyer on a floorplan using only one Floorplan BRN	expected: New buyer is created
    # @api @apiCreate @buyer @reuseLot
    # Scenario Outline: API_09_Create a buyer on a floorplan for reuse_floorplan case
    #     Given make a request to buyer api to create a buyer on a floorplan reuse_floorplan
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
    #         | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | Apixx     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
    #     Then the buyer api response status is success-200
    #     # Given I am logged in to HDS as a Admin
    #     # Given HDS Home page is displayed
    #     # When Buyers page link under Design Center Menu is clicked
    #     # When search the buyer using 'TanComm apiTest' community dropdown list
    #     # Then Open the Buyer page to validate the details

    # #########################################################################################


    # # # ##create a new buyer on the cancelled buyer(job) lot
    # # # ###| CRN2023042727                   | LRN2023042774             | BFP20230427895                  | BYR |
    # # # @api @reuseLot1
    # # # Scenario Outline: API_27_Update buyer info created on a reused lot with same floorplan without a design
    # # #     Given Update buyer info created on a reused lot with same floorplan
    # # #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
    # # #         | Taylor Morrison        | NC                     | CRN2023042727                   | LRN2023042774             | BFP20230427895                  | BYR                         | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
    # # #     Then the buyer api response status is success-200
    # # #     Given I am logged in to HDS as a Admin
    # # #     Given HDS Home page is displayed
    # # #     When Buyers page link under Design Center Menu is clicked
    # # #     When search the buyer using 'TanComm apiTest' community dropdown list
    # # #     Then Open the Buyer page to validate the details


    # #Update buyer info created on a reused lot (different floorplan)
    # #1- Buyer info is updated
    # #2- The floorplan is assigned correctly and the job did not retained the old floorplan
    # #3- The cancelled job info is not updated based on the retained lot BRN
    # @api @reuseLot2
    # Scenario Outline: API_10_Update buyer info created on a reused lot with a different floorplan
    #     Given Update buyer info created on a reused lot with different floorplan
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
    #         | Taylor Morrison        | NC                     | CRN                             | LRN                       | BBFPCanceled                    | BYR                         | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
    #     Then the buyer api response status is success-200
    #     Given I am logged in to HDS as a Admin
    #     Given HDS Home page is displayed
    #     When Buyers page link under Design Center Menu is clicked
    #     When search the buyer using 'TanComm apiTest' community dropdown list
    #     Then Open the Buyer page to validate the details

