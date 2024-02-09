Feature: HDS APIs Test Suite for Toll Brothers
    Feature Description "HDS APIs: communities, floorplans, lots, buyers APIs for Toll Brothers subscriber"

    # #auth TOKEN expire after 120 min on production and QA, run this before any other test
    @api @uatapi @buyer @reuseLot @reuseLotFP @wip11
    Scenario Outline: API_01_Token_api-get_autorization_token_from_hds-api
        Given validate and create access token with auth-token api
        Then the token api returns a response status 200
        Then initialize common params for api tests
            | builderReferenceNumber | builderRegionReference | communityName                     | builderCommunityReferenceNumber | nonExistingBuilderCommunityRefNum | communityNameFixed         | closedCommunityName        | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | apiTest TanComm_2023040499 edt_12 | CRN240209_774                   | 2023000001                        | apiTest TanComm_2023033039 | apiTest TanComm_2023033039 | BFP20230505220                  |
        Given I am logged in to HDS as a TollAdmin

    @api @uatapi @Community @updateCommunity @wip11
    Scenario Outline: API_02_Create_a_community_and_Modify_Community-name
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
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
        # ##Given I am logged in to HDS as a TollAdmin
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
    @api @uatapi @buyer @buyerOneFpBRN @wip11
    Scenario Outline: API_03.1_Create_a_Buyer_with_a_Type__Spec_Home_Buyer_on_a_Floorplan-BRN

        #create a floorplan
        Given create a floorplan for the community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN240209_134                   | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240209_134                   |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on the floorplan and lot with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName        | address | active | designCompleteByDate     | salesContractDate        | type            |
            | Toll Brothers          | NVR                    | CRN240209_134                   | LRN_stored_value          | BFP_stored_value                | BYR                         | xxbyr     | Spec Home Buyer |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home Buyer |
        Then the buyer api returns a response status 200
        # ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page


    ## Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip11
    Scenario Outline: API_03.2_Modify_a_Buyer_From_Spec_Home_Buyer_to_Spec_Home
        # update a buyer
        Given call buyer api to update a buyer name, address and buyer_type
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN240208_205                   | LRN240208_564             | BFP240208_59                    | BYR240208_60                | xxson     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page

    @api @uatapi @buyer @buyerOneFpBRN @wip11
    Scenario Outline: API_03.3_Modify_a_Buyer_From_Spec_Home_Buyer_to_Spec_Home
        # update a buyer
        Given call buyer api to update a buyer name, address and buyer_type
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName        | address | active | designCompleteByDate     | salesContractDate        | type            |
            | Toll Brothers          | NVR                    | CRN240208_205                   | LRN240208_564             | BFP240208_59                    | BYR240208_60                | xxson     | Spec Home Buyer |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home Buyer |
        Then the buyer api returns a response status 200
        # ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page

    ## Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip1
    Scenario Outline: API_03.4_Create_a_Buyer_with_a_Type__Spec_Home_on_a_HOMEBUYER_SPEC_lot

        #create a floorplan
        Given create a floorplan for the community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN240205_451                   | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240205_451                   | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on the floorplan and lot with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName  | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN240205_451                   | LRN_stored_value          | BFP_stored_value                | BYR                         | xxbyr     | Spec Home |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        # ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page

    ## Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip1
    Scenario Outline: API_03.5_Modify_a_Buyer_from_Spec_Home_to_Spec_Home_Buyer
        # update a buyer
        Given call buyer api to update a buyer name, address and buyer_type
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName  | address | active | designCompleteByDate     | salesContractDate        | type            |
            | Toll Brothers          | NVR                    | CRN240208_205                   | LRN240208_564             | BFP240208_59                    | BYR240208_60                | xxson     | Spec Home |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home Buyer |
        Then the buyer api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page

    ## Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip1
    Scenario Outline: API_03.6_Modify_a_Buyer_from_Spec_Home_Buyer_to_Spec_Home
        # update a buyer
        Given call buyer api to update a buyer name, address and buyer_type
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName   | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN240208_205                   | LRN240208_564             | BFP240208_59                    | BYR240208_60                | xxson     | Model Home |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page

    ### "Precondition: new buyer who has no design or quote created
    ### Updates buyer name and address, buyer type
    @api @uatapi @buyer @wip1
    Scenario Outline: API_04_buyer_api_to_update_a_buyer_name_address_and_buyer_type_to_Model_Home
        Given call buyer api to update a buyer name, address and buyer_type
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName   | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN240208_205                   | LRN240208_564             | BFP240208_59                    | BYR240208_60                | xxson     | Model Home |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using apitest community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page

    # # Create a buyer on a floorplan having multiple BRN Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyermultipleFpBRN @wip
    Scenario Outline: API_05_Create_a_Spec_Home_buyer_on_a_floorplan_using_multiple_Floorplan_BRNs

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
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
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
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type            |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home Buyer |
        Then the buyer api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer details page and floorplan BRN

    # #Precondition: The lot has a floorplan assigned, as it has been used by a job which was cancelled.
    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_06_Remove_a_floorplan_from_the_lot-Cancel_a_buyer_of_a_community

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName   | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Model Home |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200


    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_07_Create_a_new_buyer_on_a_lot_that_was_assigned_to_a_cancelled_job

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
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


        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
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

        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN240206_416                   | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240207_837                   | apiTest TanComm_2023033086 edt_96 |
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
        ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer details page and floorplan BRN

    @api @uatapi @buyer @buyerOnActiveLot @wip
    Scenario Outline: API_10_Attempt_to_create_a_new_buyer_on_a_lot_assigned_to_an_active_job

        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName   | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Model Home |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

        Given create a new buyer on a lot assigned to an active job
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName   | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Toll Brothers          | NVR                    | CRN                             | LRN                       | BFP20230516404                  | BYR                         | xxapi     | Model Home |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer is not created and api returns an error message


    # Nvr toll brothers
    @api @uatapi @buyer @buyerNotReady @wip1
    Scenario Outline: API_11_Attempt_to_create_a_buyer_on_community_not_ready_for_buyers

        # create a buyer
        Given create a buyer on a floorplan BRN with Community Not Ready for Buyers
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName  | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN240205_483                   | LRN240205_505             | FBRN20240001                    | BYR123123123                | xxapi     | Spec Home |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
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
    @api @uatapi @floorplan @wip
    Scenario Outline: API_15_Modify_a_Floorplan_for_a_community_using_hds-api

        # Scenario Outline: API_06_Create Floorplan for a community using hds-api
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN240207_837                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Scenario Outline: API_07_Modify_Floorplan_name_and_Square_Footage_of_a_floorplan
        Given update floorplan name and Square Footage of a floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | planName         | planNumber | squareFootage | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | CRN240207_837                   | PNm041200 edit01 | PNo0404012 | 1200          | BFP240207_887                   |
        Then the floorplan api returns a response status 200

        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Floor Plan link under Community Management

    @api @uatapi @floorplan
    Scenario Outline: API_16_Add_a_new_BRN_to_an_existing_floorplan

        # Scenario Outline: API_06_Create Floorplan for a community using hds-api
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | FP         | PN       | 1200          | CRN240206_416                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Scenario Outline: API_08_Add a new BRN to an existing floorplan
        Given Add a new builderFloorplanReferenceNumber BRN to an existing floorplan
            | builderReferenceNumber | builderRegionReference | planNumber | planName  | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Toll Brothers          | NVR                    | PNo0410014 | PNm041400 | 1400          | CRN240206_416                   | BFP050201400                    |
        Then the floorplan api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Floor Plan link under Community Management

    # Verify buyer selections	Data returned for the selected LOD. All upgrade amounts matching
    # Precondition: The job has selections for Flooring, CW and LSO Endpoint is run for each of the 5 LODs


    #Create a lot #lotNumber: LNxx : xx will be replaced dynamically LN23040402`
    @api @uatapi @lot @apiCreate
    Scenario Outline: API_17_create_a_homesite_Lot_with_CommunityLotType_as_HOMEBUYER_SPEC
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240207_837                   |
        Then the lot api returns a response status 200

    #edit a lot address # LRNxx + Date + randomNo = LRN2023041376
    @api @uatapi @lot
    Scenario Outline: API_18_modify_address_of_a_homesite_Lot
        Given make a request to lot api to modify address of the lot with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Toll Brothers          | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023033039                      |
        Then the lot api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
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

    # @api @uatapi @communityUpdate @wip
    # Scenario Outline: API_23_Update_a_community_with_non-existing_Subscriber
    #     Given update nonexisting builder Name for a community
    #         | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
    #         | Toll Brothers          | NVR                    | Comm apitest  | 20230413001                     |
    #     Then the community api returns a response status 200

    # @api @uatapi @communityUpdate @wip
    # Scenario Outline: API_24_Update_a_community_with_non-existing_builder_Region_(NNN)_of_Subscriber
    #     Given update nonexisting builder Region for a community
    #         | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
    #         | Toll Brothers          | NNN                   | Comm apitest  | 20230413001                     |
    #     Then the community api returns a response status 500

    # CRN2023042512     # LRN2023042570    # BYR2023042592    # BFP20230425281    # BFP20230425362
    # BFP20230425731 (used)
    @api @uatapi @communityUpdate
    Scenario Outline: API_25_Change_buyer_floorplan_with_buyer_having_a_design_or_quote
        Given call buyer api to update a buyer name, address and buyer_type having a design
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Toll Brothers          | NVR                    | CRN2023081691                   | LRN2023081616             | BFP20230816777                  | BYR2023081685               | Fnxx      | Byrlm    | code    | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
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

