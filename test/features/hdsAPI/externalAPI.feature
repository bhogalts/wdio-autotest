Feature: HDS APIs Test Suite for Toll Brothers
    Feature Description "HDS API test scenarios for communities, floorplans, lots, buyers APIs for Toll Brothers subscriber"

    # #auth TOKEN expire after 120 min on production and QA, run this before any other test
    @api @uatapi @buyer @reuseLot @reuseLotFP @wip1
    Scenario Outline: API_01_Token_api-get_autorization_token_from_hds-api
        Given validate and create access token with auth-token api
        Then the token api returns a response status 200
        Then initialize common params for api tests
            | builderReferenceNumber | builderRegionReference | communityName                     | builderCommunityReferenceNumber | nonExistingBuilderCommunityRefNum | communityNameFixed         | closedCommunityName        | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | apiTest TanComm_2023040499 edt_12 | CRN                             | 2023000001                        | apiTest TanComm_2023033039 | apiTest TanComm_2023033039 | BFP20230505220                  |

    @api @uatapi @Community @updateCommunity @wip1
    Scenario Outline: API_02_Create_a_community_and_Modify_Community-name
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
        Then the Community API returns response status 200 to update a community
        # Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api

    ## Create a community in Taylor Morrison - NC subscriber - Expected 403 Forbiddon error
    @api @uatapi @community @wip
    Scenario Outline: API_02.1_Attempt_to_create_a_community_for_Taylor_Morrison_NC_subscriber
        Given create a community using hds-api for Taylor Morrison - NC subscriber
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 403

    ## Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip
    Scenario Outline: API_03_Create_a_buyer_on_a_Floorplan-BRN
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a TollAdmin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for the community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN240103_329                   | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240103_329                   | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on the floorplan and lot with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN240103_329                   | LRN_stored_value          | BFP_stored_value                | BYR                         | xxson     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details


    ### "Precondition: new buyer who has no design or quote created
    ### Updates buyer name and address, buyer type
    @api @uatapi @buyer @wip
    Scenario Outline: API_04_buyer_api_to_update_a_buyer_name_address_and_buyer_type
        Given call buyer api to update a buyer name, address and buyer_type
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN2023041914                   | LRN2023041986             | BFP20230419950                  | BYR2023041919               | Fnxx      | Byrlm    | code    | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details

    # # Create a buyer on a floorplan having multiple BRN Floorplan BRN expected: New buyer is created
    # # bug hds-175 - 'Comm apitest_xxxxxxx' community
    @api @uatapi @buyer @buyermultipleFpBRN @wip
    Scenario Outline: API_05_Create_a_buyer_on_a_floorplan_using_multiple_Floorplan_BRNs
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a TollAdmin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200

        #create a floorplan
        Given create another floorplan for the community with given attributes
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName   |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm |
        Then the lot api returns a response status 200
        # create a floorplan - third
        Given create third floorplan for the community with given attributes
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer details page and floorplan BRN

    # #Precondition: The lot has a floorplan assigned, as it has been used by a job which was cancelled.
    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_06_Remove_a_floorplan_from_the_lot-Cancel_a_buyer_of_a_community
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a TollAdmin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apiTest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200


    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_07_Create_a_new_buyer_on_a_lot_that_was_assigned_to_a_cancelled_job
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a TollAdmin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apiTest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200


    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_08_Update_buyer_info_created_on_a_reused_lot_with_same_floorplan_and_use_the_lot_from_the_cancelled_job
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
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200

        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

    @api @uatapi @buyer @reuseLotFP @wip
    Scenario Outline: API_09_Update_buyer_info_created_on_a_reused_lot_with_new_floorplan_assert_the_newly_created_floorplan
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
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer details page and floorplan BRN

    @api @uatapi @buyer @buyerOnActiveLot @wip
    Scenario Outline: API_10_Attempt_to_create_a_new_buyer_on_a_lot_assigned_to_an_active_job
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
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

        Given create a new buyer on a lot assigned to an active job
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP20230516404                  | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns an error message for Community Not Ready for Buyers


    # Nvr toll brothers
    @api @uatapi @buyer @buyerNotReady @wip
    Scenario Outline: API_11_Attempt_to_create_a_buyer_on_community_not_ready_for_buyers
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
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with Community Not Ready for Buyers
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns an error message for Community Not Ready for Buyers

    #NON existing CRN used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing community
    @api @uatapi @buyer @wip
    Scenario Outline: API_12_Create_a_buyer_on_a_floorplan_with_Non-existing_Community
        Given call buyer api to create a buyer on a non-existing community
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200


    #NON existing LOT used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing lot
    @api @uatapi @buyer
    Scenario Outline: API_13_Create_a_buyer_on_a_floorplan_with_Non-existing_Lot
        Given call buyer api to create a buyer on a non-existing Lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

    ## NON-existing Floorplan
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing Floorplan
    @api @uatapi @buyer
    Scenario Outline: API_14_Create_a_buyer_on_a_floorplan_with_Non-existing_floorplan
        Given call buyer api to create a buyer on a non-existing floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN2023081629                   | LRN2023081688             | NONExistFP00edt000              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200


    #When HDS QA site is opened
    @api @uatapi @floorplan
    Scenario Outline: API_15_Modify_a_Floorplan_for_a_community_using_hds-api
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
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN2023050235                   | BFP                             |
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
    Scenario Outline: API_16_Add_a_new_BRN_to_an_existing_floorplan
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
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN2023050235                   | BFP                             |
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
    Scenario Outline: API_17_create_a_homesite_Lot_for_the_Community
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200

    #edit a lot address # LRNxx + Date + randomNo = LRN2023041376
    @api @uatapi @lot
    Scenario Outline: API_18_modify_address_of_a_homesite_Lot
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
    Scenario Outline: API_19_get_buyer_selections_data_returned_for_the_selected_LOD(1)_and_amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD      |
            | Toll Brothers          | NVL                    | 65260000                        | 65260418                  | 1   | true              | FULL_SUMMARY |
        Then the selections api returns a response status 200
    # Then validate all upgrade amounts matching

    ###| Pulte Homes            | GA                     | 999111                          | lot1990
    @api @uatapi @selections @wip
    Scenario Outline: API_20_get_buyer_selections_data_returned_for_the_selected_LOD(2)_and_amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD         |
            | Toll Brothers          | NVL                    | 65260000                        | 65260418                  | 2   | true              | SUMMARY_BY_TYPE |
        Then the selections api returns a response status 200

    @api @uatapi @selections @wip
    Scenario Outline: API_21_get_buyer_selections_data_returned_for_the_selected_LOD(3)_and_amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD                |
            | Toll Brothers          | NVL                    | 65260000                        | 65260418                  | 3   | true              | SUMMARY_BY_TYPE_DETAIL |

        # | Pulte Homes            | GA                     | 999111                          | lot1990                   | 3   | true              | SUMMARY_BY_TYPE_DETAIL |
        Then the selections api returns a response status 200

    ###Pulte Homes | GA | Pulte Homes            | GA                     | 999111                          | lot1990
    @api @uatapi @selections @wip
    Scenario Outline: API_23_get_buyer_selections_data_returned_for_the_selected_LOD(5)_and_amounts
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD   |
            | Toll Brothers          | NVL                    | 65260000                        | 65260418                  | 5   | true              | ROOM_INFO |

        Then the selections api returns a response status 200

    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_23_Update_a_community_with_non-existing_Subscriber
        Given update nonexisting builder Name for a community
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | 20230413001                     |
        Then the community api returns a response status 200

    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_24_Update_a_community_with_non-existing_builder_Region_(NCAA)_of_Subscriber
        Given update nonexisting builder Region for a community
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | 20230413001                     |
        Then the community api returns a response status 200

    # CRN2023042512     # LRN2023042570    # BYR2023042592    # BFP20230425281    # BFP20230425362
    # BFP20230425731 (used)
    @api @uatapi @communityUpdate
    Scenario Outline: API_25_Change_buyer_floorplan_with_buyer_having_a_design_or_quote
        Given call buyer api to update a buyer name, address and buyer_type having a design
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN2023081691                   | LRN2023081616             | BFP20230816777                  | BYR2023081685               | Fnxx      | Byrlm    | code    | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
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
    Scenario Outline: API_26_Attempt_to_create_a_floorplan_to_a_closed_community
        Given create a floorplan for CLOSED community using hds-api
            | builderReferenceNumber | builderRegionReference | builderFloorplanReferenceNumber | planName | planNumber | squareFootage | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | BFP                             | PN       | FP         | 1600          | 2023040333                      |
        Then the floorplan api returns a response status 200

    # @api @uatapi @buyer @wip
    # Scenario Outline: API_27_Attempt to change a floorplan on a job which has design selections for new Community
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
    #         | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxson     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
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
    #         | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxson     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
    #     Then the buyer api returns a response status 500


    @api @uatapi @buyer @wip
    Scenario Outline: API_28_Attempt_to_change_a_floorplan_on_a_job_which_has_design_selections_in_a_community

        # create a floorplan --BFP1
        Given create a new floorplan for a community with given attributes
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN231214_824                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Then Run the endpoint to update the buyer floorplan to a different floorplan
        Given update a buyer with a same lot and different floorplan with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN231214_824                   | LRN231214_83              | BFP231214_297                   | BYR231214_81                | xxson     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 500

# @api @uatapi @buyer @floorplan @wip
# Scenario Outline: API_29_create_a_new_floorplan_for_a_community
#     # create a floorplan
#     Given create a new floorplan for a community with given attributes
#         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
#         | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN20231207_943                 | BFP                             |
#     Then the floorplan api returns a response status 200

# # create a lot for a community --xxx
# @api @lot @wip
# Scenario Outline: API_30_create_a_new_lot_for_a_community
#     Given a lot is created for a community with given attributes
#         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
#         | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240103_329                   |
#     Then the lot api returns a response status 200