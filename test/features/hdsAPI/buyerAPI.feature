@test
Feature: HDS API: buyer api
    Feature Description "HDS API test scenarios create and update buyer information"
    # #auth TOKEN expire after 30 min on production and QA, run this before any other test

    @api @buyer @reuseLot @reuseLotFP @wip1
    Scenario Outline: API_01 Token api-get autorization token from hds-api
        Given create a new access token with Token api
        Then the token api returns a success status-200
        Then initialize common params for api tests
            | builderReferenceNumber | builderRegionReference | communityName                     | builderCommunityReferenceNumber | nonExistingBuilderCommunityRefNum | communityNameFixed         | closedCommunityName        | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | apiTest TanComm_2023040499 edt_12 | CRN                             | 2023000001                        | apiTest TanComm_2023033039 | apiTest TanComm_2023033039 | BFP20230505220                  |

    # # Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    # # bug hds-175 - 'TanComm apiTest_xxxxxxx' community
    @api @buyer @buyerOneFpBRN
    Scenario Outline: API_02_Create a buyer on a floorplan using one Floorplan BRN
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a success status-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a success status-200
        # create a lot
        Given make a request to lot api to create a lot for a community with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a success status-200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN2023051643             | BFP20230516404                  | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a success status-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details

    # # Create a buyer on a floorplan having multiple BRN Floorplan BRN expected: New buyer is created
    # # bug hds-175 - 'TanComm apiTest_xxxxxxx' community
    @api @buyer @buyermultipleFpBRN
    Scenario Outline: API_03_Create a buyer on a floorplan using multiple Floorplan BRNs
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a success status-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a success status-200

        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a success status-200
        # create a lot
        Given make a request to lot api to create a lot for a community with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName   |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm |
        Then the lot api returns a success status-200
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a success status-200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a success status-200
    # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Buyers page link under Design Center Menu is clicked
    # When search the buyer using 'Comm apitest' community dropdown list
    # Then Open the Buyer details page and floorplan BRN


    @api @buyer @reuseLot
    Scenario Outline: API_04_Update buyer info created on a reused lot (same floorplan) and Use the lot from the cancelled job
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a success status-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a success status-200
        # create a lot
        Given make a request to lot api to create a lot for a community with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a success status-200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a success status-200
        # Cancel a buyer
        Given make a request to buyer api to Cancel a buyer Status
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a success status-200
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a success status-200
        # create a buyer
        Given make a request to buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns an error message

    @api @buyer @reuseLotFP
    Scenario Outline: API_05_Update buyer info created on a reused lot (different floorplan) assert the newly created floorplan
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a success status-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a success status-200
        # create a lot
        Given make a request to lot api to create a lot for a community with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a success status-200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a success status-200
        # Cancel a buyer
        Given make a request to buyer api to Cancel a buyer Status
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a success status-200
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a success status-200
        # create a buyer
        Given make a request to buyer api to create a buyer on a floorplan reuse_floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a success status-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer details page and floorplan BRN

    @api @buyer @buyerOnActiveLot
    Scenario Outline: API_06_Attempt to create a new buyer on a lot assigned to an active job
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a success status-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a success status-200
        # create a lot
        Given make a request to lot api to create a lot for a community with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a success status-200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a success status-200

        Given create a new buyer on a lot assigned to an active job
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP20230516404                  | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns an error message


    @api @buyer @buyerOnNotReady @wip
    Scenario Outline: API_07_Attempt to create a buyer on community not ready for buyers
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a success status-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready

        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a success status-200
        # create a lot
        Given make a request to lot api to create a lot for a community with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a success status-200
        # create a buyer
        Given create a buyer on a floorplan BRN with Community Not Ready for Buyers
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns an error message for Community Not Ready for Buyers

    #NON existing CRN used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing community
    @api @buyer @wip
    Scenario Outline: API_08_Create a buyer on a floorplan with Non-existing Community
        Given make a request to buyer api to create a buyer on a non-existing community
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a success status-200


    #NON existing LOT used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing Floorplan
    @api @buyer
    Scenario Outline: API_09_Create a buyer on a floorplan with Non-existing Lot
        Given make a request to buyer api to create a buyer on a non-existing Lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a success status-200



# # # "Precondition: new buyer who has no design or quote created
# # # Updates buyer name and address
# # # Updates buyer type "
# # @api @buyer @wip1
# # Scenario Outline: API_20_buyer api to update a buyer name, address and buyer_type
# #     Given make a request to buyer api to update a buyer name, address and buyer_type
# #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #         | Taylor Morrison        | NC                     | CRN2023041914                   | LRN2023041986             | BFP20230419950                  | BYR2023041919               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #     Then the buyer api returns a success status-200
# # # Given I am logged in to HDS as a Admin
# # # Given HDS Home page is displayed
# # # When Buyers page link under Design Center Menu is clicked
# # # When search the buyer using 'TanComm apiTest' community dropdown list
# # # Then Open the Buyer page to validate the details

# #     @api @buyer @wip1
# #     Scenario Outline: API_21_buyer api to update a buyer name, address and buyer_type
# #         Given make a request to buyer api to update a buyer name, address and buyer_type
# #             | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address  | active | designCompleteByDate     | salesContractDate        | type      |
# #             | Taylor Morrison        | NC                     | CRN202304199                    | TMR-B55-00015             | BFP2023041440                   |                             | Apix      | Byrauto  | use code | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #         Then the buyer api returns a success status-200
# # # Given I am logged in to HDS as a Admin
# # # Given HDS Home page is displayed
# # # When Buyers page link under Design Center Menu is clicked
# # # When search the buyer using 'TanComm apiTest' community dropdown list
# # # Then Open the Buyer page to validate the details


# # # CRN2023042529
# # # LRN2023042560
# # # BYR2023042512
# # # BFP20230425147 (used)
# # # BFP20230425283
# # # BFP20230425400
# # @api @wip1
# # Scenario Outline: API_22_Change buyer floorplan with buyer having no design and no quote
# #     Given make a request to buyer api to update a buyer name, address and buyer_type
# #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #         | Taylor Morrison        | NC                     | CRN2023042529                   | LRN2023042560             | BFP20230425147                  | BYR2023042512               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #     Then the buyer api returns a success status-200


# # # CRN2023042512
# # # LRN2023042570
# # # BYR2023042592
# # # BFP20230425281
# # # BFP20230425362
# # # BFP20230425731 (used)
# # @api @wip1
# # Scenario Outline: API_23_Change buyer floorplan with buyer having a design or quote
# #     Given make a request to buyer api to update a buyer name, address and buyer_type
# #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
# #         | Taylor Morrison        | NC                     | CRN2023042512                   | LRN2023042570             | BFP20230425281                  | BYR2023042592               | Fnxx      | Byrlm    | code    | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Spec Home |
# #     Then the buyer api returns a success status-200
# #     Given I am logged in to HDS as a Admin
# #     Given HDS Home page is displayed
# #     When Buyers page link under Design Center Menu is clicked
# #     When search the buyer using 'TanComm apiTest' community dropdown list
# #     Then Open the Buyer page to validate the details
# #     When open Flooring Design Scenario list page of the Buyer
# #     Then click on Print Preliminary Quote button

