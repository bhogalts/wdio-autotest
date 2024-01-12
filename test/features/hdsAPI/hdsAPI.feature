Feature: HDS-API Test Suite on HDS-QA
    Feature Description "HDS API Scenarios"

    # ###auth TOKEN expire after 30 min on production and 120 mins 60 mins QA, run this before any other test
    # #auth TOKEN expire after 120 min on production and QA, run this before any other test
    @api @uatapi @buyer @reuseLot @reuseLotFP @wip @wip1
    Scenario Outline: API_01_Token_api-get_autorization_token_from_hds-api
        Given validate and create access token with auth-token api
        Then the token api returns a response status 200
        Then initialize common params for api tests
            | builderReferenceNumber | builderRegionReference | communityName                     | builderCommunityReferenceNumber | nonExistingBuilderCommunityRefNum | communityNameFixed         | closedCommunityName        | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | apiTest TanComm_2023040499 edt_12 | CRN                             | 2023000001                        | apiTest TanComm_2023033039 | apiTest TanComm_2023033039 | BFP20230505220                  |

    @api @uatapi @Community @Community @wip
    Scenario Outline: API_02_Create_a_community_using_hds-api
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200

        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

    @api @uatapi @Community @updateCommunity @wip
    Scenario Outline: API_03_Modify_a_community_the_name_of_the_Community
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save

        # community name in existing community

        Given update community name of a community for a subscriber
            | builderReferenceNumber | builderRegionReference | communityName      | builderCommunityReferenceNumber | storedCommunityCRN |
            | Taylor Morrison        | NC                     | Comm CRN231227_231 | CRN                             | CRN231227_231      |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        Then validate the details of the modified community

    # # Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip
    Scenario Outline: API_04_Create_a_buyer_on_a_Floorplan-BRN
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200

        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save

        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FP         | PN       | 1200          | createCommunityCRN              | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | createCommunityCRN              |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on the floorplan and lot with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN2023051643             | BFP20230516404                  | BYR                         | xxson     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details

    ### "Precondition: new buyer who has no design or quote created
    ### Update buyer name and address, buyer type
    @api @uatapi @buyer @wip
    Scenario Outline: API_05_buyer_api_to_update_a_buyer_name_address_and_buyer_type
        Given call buyer api to update a buyer name, address and buyer_type
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN20231027_30                  | LRN2023102757             | BFP20231027698                  | BYR2023102742               | Fnxx      | Byrlm    | code    | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details

    # # Create a buyer on a floorplan having multiple BRN Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyermultipleFpBRN @wip
    Scenario Outline: API_06_Create_a_buyer_on_a_floorplan_using_multiple_Floorplan_BRNs
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save

        # create a floorplan BRN
        Given create a floorplan for OPEN community using hds-api
        # Given create new floorplan for the community with given attributes
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FP         | PN       | 1200          | createCommunityCRN              | BFP                             |
        Then the floorplan api returns a response status 200

        # create floorplan - second
        Given create another floorplan for the community with given attributes
            | builderReferenceNumber | builderRegionReference | planNumber      | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FPNumber_stored | PN       | 1200          | createCommunityCRN              | BFP                             |
        Then the floorplan api returns a response status 200

        # create a lot on second floorplan
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | createCommunityCRN              |
        Then the lot api returns a response status 200

        # create a floorplan - third
        Given create third floorplan for the community with given attributes
            | builderReferenceNumber | builderRegionReference | planNumber      | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FPNumber_stored | PN       | 1200          | createCommunityCRN              | BFP                             |
        Then the floorplan api returns a response status 200
        # create a buyer - on third floorplan and first lot
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | createCommunityCRN              | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer details page and floorplan BRN

    @api @uatapi @floorplan @wip1
    Scenario Outline: API_6.1_Modify_a_Floorplan_for_a_community
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save

        # Create Floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Modify a Floorplan
        Given update floorplan name and Square Footage of a floor plan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | planName         | planNumber | squareFootage | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | CRN2023050235                   | PNm041200 edit01 | PNo0404012 | 1200          | BFP040401200                    |
        Then the floorplan api returns a response status 200
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Floor Plan link under Community Management

    # #Precondition: The lot has a floorplan assigned, as it has been used by a job which was cancelled.
    @api @uatapi @buyer @reuseLot @wip1
    Scenario Outline: API_07_Cancel_a_buyer_of_a_community
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apiTest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save
        ## create a floorplan
        Given create a floorplan for open community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200

    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_08_Create_a_new_buyer_on_a_lot_that_was_assigned_to_a_cancelled_job
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apiTest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200


    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_09_Update_buyer_info_created_on_a_reused_lot_(same_floorplan)_and_use_the_lot_from_the_cancelled_job
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        # create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200

        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

    @api @uatapi @buyer @reuseLotFP @wip
    Scenario Outline: API_10_Update_buyer_info_created_on_a_reused_lot_(different_floorplan)_assert_the_newly_created_floorplan
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        Then the community api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer details page and floorplan BRN

    @api @uatapi @buyer @buyerOnActiveLot @wip
    Scenario Outline: API_11_Attempt_to_create_a_new_buyer_on_a_lot_assigned_to_an_active_job
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save
        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

        Given create a new buyer on a lot assigned to an active job
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP20230516404                  | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer is not created and api returns an error message

    @api @uatapi @buyer @buyerNotReady @wip
    Scenario Outline: API_12_Attempt_to_create_a_buyer_on_community_not_ready_for_buyers
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready

        # #create a floorplan
        # Given create a floorplan for OPEN community using hds-api
        #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #     | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        # Then the floorplan api returns a response status 200
        # # create a lot
        # Given create a lot for the community with given attributes using api
        #     | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
        #     | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        # Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with Community Not Ready for Buyers
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN231215_652                   | LRN231215_100             | BFP231215_695                   | BYRnotReady99               | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns an error message for Community Not Ready for Buyers

    #NON existing CRN used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing community
    @api @uatapi @buyer
    Scenario Outline: API_13_Create_a_buyer_on_a_floorplan_with_Non-existing_Community
        Given call buyer api to create a buyer on a non-existing community
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200


    #NON existing LOT used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing lot
    @api @uatapi @buyer
    Scenario Outline: API_14_Create_a_buyer_on_a_floorplan_with_Non-existing_Lot
        Given call buyer api to create a buyer on a non-existing Lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

    ## NON-existing Floorplan
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing Floorplan
    @api @uatapi @buyer
    Scenario Outline: API_15_Create_a_buyer_on_a_floorplan_with_Non-existing_floorplan
        Given call buyer api to create a buyer on a non-existing floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN2023081629                   | LRN2023081688             | NONExistFP00edt000              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200


   

    @api @uatapi @floorplan @wip
    Scenario Outline: API_17_Add_a_new_BRN_to_an_existing_floorplan
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save

        # Given create a floorplan for OPEN community using hds-api
        #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #     | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN2023050235                   | BFP                             |
        # Then the floorplan api returns a response status 200

        # Scenario Outline: API_08_Add a new BRN to an existing floorplan
        Given Add a new builderFloorplanReferenceNumber BRN to an existing floorplan
            | builderReferenceNumber | builderRegionReference | planNumber   | planName     | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FP240101_592 | PN240101_592 | 1400          | CRN240101_287                   | BFP240101_592                   |
        Then the floorplan api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Floor Plan link under Community Management

    # Verify buyer selections	Data returned for the selected LOD. All upgrade amounts matching
    # Precondition: The job has selections for Flooring, CW and LSO Endpoint is run for each of the 5 LODs


    #Create a lot #lotNumber: LNxx : xx will be replaced dynamically LN23040402`
    @api @uatapi @lot @apiCreate
    Scenario Outline: API_18_create_a_homesite_Lot_for_th_community
        Given create a lot for the community with given attributes using api
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200

    #edit a lot address # LRNxx + Date + randomNo = LRN2023041376
    @api @uatapi @lot
    Scenario Outline: API_19_modify_address_of_a_homesite_Lot
        Given make a request to lot api to modify address of the lot with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023033039                      | apiTest TanComm_2023033039 |
        Then the lot api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Homesite Link under Community Management
        Then click the Homesite edit button to validate lot details


    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_20_Update_a_community_with_non-existing_Subscriber
        Given update nonexisting builder Name for a community
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | 20230413001                     |
        Then the community api returns a response status 200

    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_21_Update_a_community_with_non-existing_builder_Region_(NCAA)_of_Subscriber
        Given update nonexisting builder Region for a community
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | Comm apitest  | 20230413001                     |
        Then the community api returns a response status 200

    # CRN2023042512     # LRN2023042570    # BYR2023042592    # BFP20230425281    # BFP20230425362
    # BFP20230425731 (used) CRN2023081691
    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_22_Change_buyer_floorplan_with_buyer_having_a_design_or_quote
        Given call buyer api to update a buyer name, address and buyer_type having a design
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | Taylor Morrison        | NC                     | CRN2023081691                   | LRN2023081616             | BFP20230816777                  | BYR2023081685               | Fnxx      | Byrlm    | code    | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
        When open Flooring Design Scenario list page of the Buyer
        Then click on Print Preliminary Quote button

    # closed communitName: apiTest TanComm_2023040333 edt_88
    @api @uatapi @floorPlan
    Scenario Outline: API_23_Attempt_to_create_a_floorplan_to_a_closed_community
        Given create a floorplan for CLOSED community using hds-api
            | builderReferenceNumber | builderRegionReference | builderFloorplanReferenceNumber | planName | planNumber | squareFootage | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | BFP                             | PN       | FP         | 1600          | 2023040333                      |
        Then the floorplan api returns a response status 200

    # # enums FULL_SUMMARY("FULL_SUMMARY", 1), SUMMARY_BY_TYPE("SUMMARY_BY_TYPE", 2),
    # # SUMMARY_BY_TYPE_DETAIL("SUMMARY_BY_TYPE_DETAIL", 3), PRODUCT_DETAIL("PRODUCT_DETAIL", 4), ROOM_INFO("ROOM_INFO", 5);
    # ### | Taylor Morrison           | NC                     | Westford3sPH2                   | TMR-WF3-010192
    # ### | Pulte Homes            | GA                     | 999111                          | lot1990
    # @api @uatapi @selections @wip
    # Scenario Outline: API_24_get buyer selections data returned for the selected LOD:1 and amounts with FULL_SUMMARY
    #     Given get buyer selections data returned for the selected LOD
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD      |
    #         | Pulte Homes            | GA                     | 999111                          | lot1990                   | 1   | true              | FULL_SUMMARY |
    #     #               | 1   | true              | FULL_SUMMARY |
    #     Then the selections api returns a response status 200
    # # Then validate all upgrade amounts matching

    # ###| Pulte Homes            | GA                     | 999111                          | lot1990
    # @api @uatapi @selections @wip
    # Scenario Outline: API_25_get buyer selections data returned for the selected LOD:2 and amounts with SUMMARY_BY_TYPE
    #     Given get buyer selections data returned for the selected LOD
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD         |
    #         | Pulte Homes            | GA                     | 999111                          | lot1990                   | 2   | true              | SUMMARY_BY_TYPE |
    #     Then the selections api returns a response status 200

    # @api @uatapi @selections @wip
    # Scenario Outline: API_26_get buyer selections data returned for the selected LOD:3 and amounts
    #     Given get buyer selections data returned for the selected LOD
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD                |
    #         | Pulte Homes            | GA                     | 999111                          | lot1990                   | 3   | true              | SUMMARY_BY_TYPE_DETAIL |
    #     Then the selections api returns a response status 200

    # ###Pulte Homes | GA | Pulte Homes            | GA                     | 999111                          | lot1990
    # @api @uatapi @selections @wip
    # Scenario Outline: API_27_get buyer selections data returned for the selected LOD:4 and amounts with PRODUCT_DETAIL
    #     Given get buyer selections data returned for the selected LOD
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD        |
    #         | Pulte Homes            | GA                     | 999111                          | lot1990                   | 4   | true              | PRODUCT_DETAIL |
    #     Then the selections api returns a response status 200

    # ###Pulte Homes | GA | Pulte Homes            | GA                     | 999111                          | lot1990
    # @api @uatapi @selections @wip
    # Scenario Outline: API_28_get buyer selections data returned for the selected LOD:5 and amounts with ROOM_INFO
    #     Given get buyer selections data returned for the selected LOD
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD   |
    #         | Pulte Homes            | GA                     | 999111                          | lot1990                   | 5   | true              | ROOM_INFO |
    #     Then the selections api returns a response status 200


    # ## lifestyle/options 1- Endpoint does not return error 2- Lifestyle options are displayed on the HDS page
    # ## Have a new buyer who does not have any lifestyle options- # ## 2. Run the endpoint lifestyle\options # ## 3. Verify that the LSO are displayed # ## 4. Create a LSO quote"
    # ##lifestyle\options
    @community @wip @LSO @wip
    Scenario Outline: API_29_lifestyle/options_api-Send_Lifestyle_Options_To_A_New_Buyer
        #     #  s1 ##Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
        #     Given create a community using hds-api
        #         | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #         | Taylor Morrison        | NC                     | Comm DMHapi   | CRN                             |
        #     Then the community api returns a response status 200
        #     Given I am logged in to HDS as a Admin
        #     Given HDS Home page is displayed
        #     When Communities page link under Community Management Menu is clicked
        #     Then open new apitest community created using hds-api
        #     Then Builder HDS name field is Disabled
        #     Then validate Community Ready for Buyers Status is set to Not Ready
        #     Then set community Ready for Buyers Status yes and save
        #     When Contact Setup tab is opened, Keelea Krear Designer and Project Manager are selected
        #     When Service Offerings page is opened, set 'Counter & Wall' service to 'Required'
        #     Then Save button is clicked and verify new community_name in sub-heading

        #     ## s2 create a floorplan
        #     Given create a floorplan for OPEN community using hds-api
        #         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #         | Taylor Morrison        | NC                     | FP       | PN     | 1200          | CRN                             | BFP                             |
        #     Then the floorplan api returns a response status 200
        #     ## s3 create a lot
        #     Given create a lot for the community with given attributes using api
        #         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
        #         | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        #     Then the lot api returns a response status 200
        #     ## s4 create a buyer
        #     Given create a buyer on a floorplan BRN with given attributes
        #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
        #         | Taylor Morrison        | NC                     | CRN                             | LRN2023051643             | BFP20230516404                  | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        #     Then the buyer api returns a response status 200
        #     # Given I am logged in to HDS as a Admin
        #     Given HDS Home page is displayed
        #     When Buyers page link under Design Center Menu is clicked
        #     When search the buyer using 'Comm DMHapi' community dropdown list
        #     Then Open the Buyer page to validate the details

        ##CRN2023062727 LOT_GRID: 222547, 180505
        # s5 lifestyle/options create Lifestyle options to new buyer -- LOT_GRID manual entry
        Given Create a lifestyle option for the buyer using api
            | LOT_GRID | quantity | itemNumber | itemName                                                                                                                                                                              | transactionDate     | deposit | buyerPrice | serviceBalance | categoryName | categoryGroupName | tag  | roomGrid | isUpgrade | componentName |
            | L223686  | 1        | DMHITFC999 | TanChrome Finish ? 0910 02 - Omega Woodhurst Georges Feydeau (1862–1921) was a French playwright of the era known as the Belle Époque, farces. Tailleur pour dames (Ladies tailor)161 | 2023-06-12 16:12:05 | 0.0     | 0          | 0.0            | Plumbing     | Bath Faucets      | null | 109      | false     | TanCat        |
        Then the lifestyle_options api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'CRN2023092660' community
        # When Open the Buyer page to validate the details
        Then validate lifestyle options alert message on the buyer page
        When Lifestyle Options Link under Buyers in Design Center is clicked
        Then LS option details are visible on Option Selector page
        When Create Quote button is clicked in Options List page
        Then a quote should be successfully created for Lifestyle Options
        Then 'create Quote alert message for lifestyle options' disappears on Option Selecton page

    # # "1. Use above buyer
    # # 2. Run the endpoint with updated cost and quantity for the exiting option
    # # 3. Verify in the UI that a red bar message is displayed upon opening the buyer (message indicates that new LSO are added)
    # # 4. Verify that the esisting LSO are updated"
    @wip @LSO @wip
    ##222547
    Scenario Outline: API_30_lifestyle/options_api-Send_and_Update_Lifestyle_Options
        #modify Lifestyle options of new buyer
        Given Create a lifestyle option for the buyer using api
            | LOT_GRID | quantity | itemNumber | itemName                                                                                                                                                                                         | transactionDate     | deposit | buyerPrice | serviceBalance | categoryName | categoryGroupName | tag  | roomGrid | isUpgrade | componentName |
            | L223686  | 2        | DMHITFC909 | TanChrome Finish - Edit Woodhurst Georges Feydeau (1862–1921) was a French playwright of the era known as the Belle Époque, remembered for his farces. Tailleur pour dames ('Ladies' tailor')161 | 2023-06-12 16:12:05 | 0.0     | 2          | 0.0            | Plumbing     | Sink Faucets      | null | 109      | false     | TanCat        |
        Then the lifestyle_options api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'CRN2023092660' community
        # When Open the Buyer page to validate the details
        Then validate lifestyle options alert message on the buyer page
        When Lifestyle Options Link under Buyers in Design Center is clicked
        Then LS option details are visible on Option Selector page
        When Create Quote button is clicked in Options List page
        Then a quote should be successfully created for Lifestyle Options
        Then 'create Quote alert message for lifestyle options' disappears on Option Selecton page


    ##Quote/statusupdate
    # # Precondition:
    # # 1. Have a buyer which has only the Flooring service required
    # # 2. Make sure all selections are made to the flooring design, so a quote can be created
    # # Test Steps: Run the endpoint and verify that a flooring quote is created
    ###"Scenario_Ids":[427305, 101793]
    ##The service offering IDs are as follows: Flooring=4; CW=2; Lifestyle Options=1
    ##  | L222610    | Finalized  | 427307       |
    # DMH_Status: Signed
    #"LOT_GRID":"L000806",

    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: API_31_Quote/statusupdate_api-Create_Quote_for_Flooring_Service_Offering_Set_QuoteStatus_Signed
        Given Create quote for a buyer having 'Flooring' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | L222610  | Signed     | 427572   | 4                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Quote/statusupdate  -- 427343
    @api @dmh @wip
    Scenario Outline: API_32_Quote/statusupdate_api-Create_quote_for_Flooring_Service_Offering_Set_QuoteStatus_Finalized
        Given Create quote for a buyer having 'Flooring' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | L222610  | Finalized  | 427307   | 4                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##| 222611    | Finalized  | 101796       |
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: API_33_Quote/statusupdate_api-Create_Quote_for_CW_Service_Offering_Set_QuoteStatus_Finalized
        Given Create quote for a buyer having 'CW' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | L222612  | Finalized  | 101793   | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    #Create quote for two quotable service offerings
    ##| L222612    | Finalized  | 427305, 101793 |
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: API_34_Quote/statusupdate_api-Create_Quote_for_CW_And_Flooring_Service_Offerings_Set_QuoteStatus_Finalized
        Given Create quote for a buyer having both 'CW_and_Flooring' service offerings with the given attributes
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | L222612  | Finalized  | 101793      | 427305      | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    # Lifestyle Options=1, designId of flooring is assigned for LSO
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: API_35_Quote/statusupdate_api-Create_Quote_for_Lifestyle_Service_Offering
        Given Create quote for a buyer having 'Lifestyle' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | L222611  | Finalized  | 406424   | 1                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Quote/statusupdate
    #Create quote for two quotable service offerings
    @api @dmh @wip
    Scenario Outline: API_36_Quote/statusupdate_Create_Quote_for_CW_Flooring_And_Lifestyle_Options_Service_Offerings
        Given Create quote for a buyer having CW_Flooring_LSO service offerings with the given attributes
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | L222612  | Finalized  | 101793      | 406424      | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Create quote for two non-quotable service offerings
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: API_37_Quote/statusupdate_api-Create_Quote_for_Non_Quotable_CW_and_Flooring_Service_Offerings
        Given Create quote for a buyer having non-quotable service offerings for 'CW_and_Flooring'
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | L222612  | Finalized  | 101794      | 427306      | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Quote/statusupdate
    #Create quote for quotable Flooring, not quotable CW
    # Run the endpoint for flooring 1 and cw2.
    # Verify that the endpoint returns all errors for CW and does not return errors for flooring
    @api @dmh @wip
    Scenario Outline: API_38_Quote/statusupdate_api_Create_quote_for_quotable_Flooring_and_non_quotable_CW_service_offerings
        Given Create quote for a buyer having quotable Flooring and non-quotable CW service offerings for 'CW_and_Flooring'
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | L222612  | Finalized  | 101793      | 427305      | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Quote/statusupdate
    @api @dmh
    Scenario Outline: API_39_Quote/statusupdate_api-Create_quote_for_quotable_CW_and_non_quotable_Flooring_Service_Offerings
        Given Create quote for a buyer having quotable CW and non-quotable Flooring service offerings for 'CW_and_Flooring'
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | L222612  | Finalized  | 101793      | 427306      | 2                 | 2023-07-18 |               |
        Then the quote-statusupdate api returns a response status 200

    @api @dmh @wip
    #quote/QuotabilityValidation
    Scenario Outline: API_40_quote/QuotabilityValidation_api-Valdate_Flooring_Scenario_Quotability_Status
        Given validate quotatbility status for Flooring scenario with given attributes
            | LOT_GRID | designId | serviceOfferingId |
            | L222612  | 101793   | 2                 |
        Then the quote-QuotabilityValidation api returns a response status 200

    @api @dmh @wip
    #quote/QuotabilityValidation
    Scenario Outline: API_41_quote/QuotabilityValidation_api-Valdate_CW_Scenario_Quotability_Status
        Given validate quotatbility status for CW scenario with given attributes
            | LOT_GRID | designId | serviceOfferingId |
            | L222612  | 427306   | 2                 |
        Then the quote-QuotabilityValidation api returns a response status 200

    @api @dmh
    #Quote/ServiceOfferings
    Scenario Outline: API_42_Quote/ServiceOfferings_api-Returns_Allowed_Service_Offerings_for_a_Buyer_for_Which_Quote_Can_Be_Created
        Given Quote_ServiceOfferings api is called to receive service offerings for lot_grid <LOT_GRID> of a buyer for which quote can be created
        Then the Quote-ServiceOfferings api responded with a status of <responseStatus> for <LOT_GRID>
        Examples:
            | LOT_GRID | responseStatus |
            | L000416  | 200            |
            | L222876  | 400            |
            | 222663   | 400            |

    #CWDesign/create
    @api @dmh @wip
    Scenario Outline: API_43_Creates_a_New_CW_design_for_An_Existing_Buyer
        Given create a new CW design for an existing buyer using hds api with the given attributes
            | buyerBuilderReferenceNumber | DesignName             |
            | BRN222313                   | CW_DSJul1601_BRN222313 |
        Then the CWDesign-create api returns a response status 200

    ##CWDesign/AreaDetails Api --  Returns a list of all areas within a CW design
    ##Precondition: Have a CW design which has standard, optional and alternate areas
    ##designId: 101810 , 96117, 90680
    #{{url}}CWDesign/AreaDetails?designId=96117
    @api @dmh @wip
    Scenario Outline: API_44_CWDesign/AreaDetails_api_Returns_a_List_of_All_Areas_Within_a_CW_Design
        Given CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        Then the CWDesign-AreaDetails api responded with a status of <responseStatus> for <designId>
        Examples:
            | designId | responseStatus |
            | 96117    | 200            |
            | 101810   | 200            |
            | 90680    | 200            |

    ##CWDesign/AreaDetails Api --  Returns a list of all areas within a CW design
    ##Precondition: Have a CW design which has standard, optional and alternate areas
    ##designId: 101810 , 96117
    #{{url}}CWDesign/AreaDetails?designId=96117
    @api @dmh
    Scenario Outline: API_45_CWDesign/AreaDetails_api-Returns_Error_for_Non-Existing_CW_Design
        Given CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        Then the CWDesign-AreaDetails api returns a response status 400
        Examples:
            | designId |
            | 9000     |

    #     //Toll Reno, Trina Test-CW1, design Test-Alt +Opt bath (Q)
    # //93444-all DTOs
    # //93441 - no DTOs
    # //93445 - mix of active and inactive
    # //93523 - Optional area DTOs + mix of available and unavailable
    # //93448 - Alternate area DTOs
    ##{{url}}CWDesign/OptionalZones/?DesignAreaID=93444
    ## Precondition: Have a CW design which has at least one area with DTOs
    @api @dmh @wip
    Scenario Outline: API_46_CWArea/OptionalZones_api-Get_DTOs-Run_for_an_Area_With_Valid_DTOs
        Given CWDesign-OptionalZones api is called to get a list of all DTOs for the area <designAreaId>
        Then the CWDesign-OptionalZones api responded with a status of 200 for <designAreaId>
        Examples:
            | designAreaId |
            | 93444        |
            | 93441        |
            | 93445        |

    # CWArea/OptionalZones
    @api @dmh
    Scenario Outline: API_47_CWArea/OptionalZones_api_Get_DTOs-Optional_Area_DTOs_and_Mix_of_Available_and_Unavailable_DTOs
        Given CWDesign-OptionalZones api is called to get a list of all DTOs for the area <designAreaId>
        Then the CWDesign-OptionalZones api returns a response status 200
        Examples:
            | designAreaId |
            | 93523        |

    # CWArea/OptionalZones
    @api @dmh
    Scenario Outline: API_48_CWArea/OptionalZones_Get_DTOs-Alternate_Area_DTOs
        Given CWDesign-OptionalZones api is called to get a list of Alternate area DTOs for the area <designAreaId>
        Then the CWDesign-OptionalZones api returns a response status 200
        Examples:
            | designAreaId |
            | 93448        |

    # CWArea/OptionalZones
    @api @dmh @wip
    Scenario Outline: API_49_CWArea/OptionalZones_Get_DTOs-Mix_of_Active_and_Inactive_Alternate_Area_DTOs
        Given CWDesign-OptionalZones api is called to get a list of mix of active and inactive DTOs for the area <designAreaId>
        Then the CWDesign-OptionalZones api returns a response status 200
        Examples:
            | designAreaId |
            | 93445        |

    # CWArea/OptionalZones
    @api @dmh
    Scenario Outline: API_50_CWArea/OptionalZones_Get_DTOs-Run_for_an_Area_With_No_DTOs
        Given CWDesign-OptionalZones api is called to validate no DTO is retured for the area <designAreaId>
        Then the CWDesign-OptionalZones api returns a response status 200
        Examples:
            | designAreaId |
            | 93441        |

    # {{url}}CWDesign/AddOptionalArea endpoint
    # Precondition: Have a CW design which has at least one optional area available to add.
    ##| 1107385 | 95994 -- +ve case, others -ve cases
    @api @wip
    Scenario Outline: API_51_CWDesign-AddOptionalArea_api-Add_an_Optional_Area_To_a_CW_Design
        Given CWDesign-AddOptionalArea api is called to Add Optional Area Id <areaID> to a CW design Id <designId>
        Then the CWDesign-AddOptionalArea api returns a response status <responseStatus>
        Examples:
            | areaID | designId | responseStatus |
            | 93113  | 95994    | 200            |

    # {{url}}CWDesign/AddOptionalArea endpoint
    # Precondition: Have a CW design which has at least one optional area available to add.
    ##| 1107385 | 95994 -- +ve case, others -ve cases
    # @api @wip
    # Scenario Outline: API_52_Add_Non_Existing_Optional_Area_to_a_CW_Design
    #     Given CWDesign-AddOptionalArea api is called to Add Optional Area Id <areaID> to a CW design Id <designId>
    #     Then the CWDesign-AddOptionalArea api responded with a status of <responseStatus> for <areaID>
    #     Examples:
    #         | areaID    | designId | responseStatus |
    #         | 1107385   | 9599400  | 400            |
    #         | 110738500 | 95994    | 400            |

    # flooringdesign/ProductCategories
    @api @dmh
    Scenario Outline: API_53_flooringdesign/ProductCategories_HDS_Product_Category_API_for_Additional_Item
        Given HDS flooringdesign-ProductCategories API called to get Additional Items
        Then the flooringdesign-ProductCategories api returns a response status 200


    ### | 90680    | 4142           | true       |
    ### | 96117    | 4347           | true       | ScenarioID=97819
    # floorplan/reversible
    @api @dmh @wip
    Scenario Outline: API_54_CWDesign/AltAreas/update_Swaps_a_Standard_Area_with_an_Alternate_Area
        # Given CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        Given CWDesign-AltAreas-update API called to select <isSelected> Alternate area <groupHistoryId> to the design <designId>
        Then the CWDesign-AltAreas-update api returns a response status 200
        Then CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        # Then validate the design <designId> having groupHistoryId <groupHistoryId> is set to <isSelected>
        Examples:
            | designId | groupHistoryId | isSelected | areaName                         |
            #| 90680    | 4142           | false       ||
            | 97819    | 4756           | false      | Gourmet Kitchen Backsplash       |
            | 97819    | 4610           | false      | Owners Bath Shower w/ Ledge & TP |
    #| 97819    | 4757           | false       | Gourmet Kitchen Backsplash w/ Above Range to Ceiling |

    # floorplan/reversible
    @api @wip
    Scenario Outline: API_55_CWDesign/AltAreas/update_api-Swaps_a_Standard_Area_With_an_Alternate_Area
        Given CWDesign-AltAreas-update API called to select <isSelected> Alternate area <groupHistoryId> to the design <designId>
        Then the CWDesign-AltAreas-update api returns a response status 200
        Given CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        Then validate the design <designId> having groupHistoryId <groupHistoryId> is set to <isSelected>
        Examples:
            | designId | groupHistoryId | isSelected |
            | 96117    | 6587           | false      |

    # floorplan/reversible
    @api @wip
    Scenario Outline: API_56_Floorplan/reversible_api-Get_Floorplan_Reversible_Status_for_a_Floorplan_Which_is_Reversible
        Given Floorplan-reversible api is called to get reversible status for a floorplan <floorplan_GRID> which is "reversible"
        Then the Floorplan-reversible api returns a response status 200
        Examples:
            | floorplan_GRID |
            | FP00019        |

    # floorplan/reversible
    @api @wip
    Scenario Outline: API_57_Floorplan/reversible_api-Get_Floorplan_Reversible_Status_for_a_Floorplan_Which_is_Non_Reversible
        Given Floorplan-reversible api is called to get reversible status for a floorplan <floorplan_GRID> which is "non-reversible"
        Then the Floorplan-reversible api returns a response status 200
        Examples:
            | floorplan_GRID |
            | FP00073        |

    # floorplan/reversible
    @api @wip
    Scenario Outline: API_58_Floorplan/reversible_api-Get_Floorplan_Reversible_Status_for_a_Non-Existing_Floorplan
        Given Floorplan-reversible api is called to get reversible status for a floorplan <floorplan_GRID> which is "non-Existing"
        Then the Floorplan-reversible api returns a response status 500
        Examples:
            | floorplan_GRID |
            | 11001100       |

    # buyer/reverse-plan
    @api @wip
    Scenario Outline: API_59_buyer/reverse-plan_api_To_Turn_the_"Reverse_Plan"_Flag_for_a_Buyer
        Given buyer-reverse-plan API is called to turn the Reverse-Plan flag <reversePlanFlag> for the buyer with lot_grid <lotGRID>
        Then the buyer-reverse-plan api returns a response status 200 for lot_grid <lotGRID>
        Given I am logged in to HDS as a Admin
        Given Buyers Page link under Design Center Menu is clicked
        When Buyer details page with job_Id <jobId> is opened
        Then validate the reverse plan flag is turned <reversePlanFlag> for the buyer with job_Id <jobId>
        Examples:
            | lotGRID | reversePlanFlag | jobId  |
            | L000481 | true            | 201843 |
    #| 115776 | true           | 96950 |
    #| 115777 | true           | 96951 |

    # buyer/reverse-plan
    @api @wip
    Scenario Outline: API_60_buyer/reverse-plan_api_to_Turn_The_"Reverse_Plan"_Flag_Off_for_a_Buyer
        Given buyer-reverse-plan API is called to turn the Reverse-Plan flag <reversePlanFlag> for the buyer with lot_grid <lotGRID>
        Then the buyer-reverse-plan api returns a response status 200 for lot_grid <lotGRID>
        Given I am logged in to HDS as a Admin
        Given Buyers Page link under Design Center Menu is clicked
        When Buyer details page with job_Id <jobId> is opened
        Then validate the reverse plan flag is turned <reversePlanFlag> for the buyer with job_Id <jobId>
        Examples:
            | lotGRID | reversePlanFlag | jobId  |
            | L000481 | false           | 201843 |

    # # buyer/reverse-plan
    @api @wip
    Scenario Outline: API_61_buyer/reverse-plan_api_to_Turn_the_"Reverse_Plan"_Flag_for_a_buyer_with_a_Non-Reversible_Floorplan
        Given buyer-reverse-plan API is called to turn the Reverse-Plan flag <reversePlanFlag> for the buyer with lot_grid <lotGRID>
        Then the buyer-reverse-plan api returns a response status 500 for lot_grid <lotGRID>
        Examples:
            | lotGRID | reversePlanFlag | jobId  |
            | L223685 | true            | 207148 |
    # |L223680 |true | 207146|

    # {{apiURL}}cwdesign/crossrounding?designId=99215  95186 101923
    @api @wip
    Scenario Outline: API_62_cwdesign/crossrounding_api_Get_The_List_of_Areas_and_Their_State_in_Regards_To_Crossrounding
        Given cwdesign-crossrounding get the list of areas and their state in regards to crossrounding for the design_id <designId>
        Then the cwdesign-crossrounding api responded with a status of 200 for designId <designId>
        Examples:
            | designId |
            | 101923   |
    # | 95186    |
    # | 101923   |

    # {  "designID": 96139}
    # cwdesign/applycrossrounding
    #The endpoint does not error, however, no areas should be crossrounded after it's run
    @api @wip
    Scenario Outline: API_63_cwdesign/applycrossrounding_api_Run_for_a_Design_which_has_No_Cross-Roundable_Areas
        Given cwdesign-crossrounding get the list of areas and their state in regards to crossrounding for the design_id <designId>
        Given cwdesign-applycrossrounding api to apply crossrounding for a design <designId> which has "no" cross-roundable areas
        Then the cwdesign-applycrossrounding api returns a response status 200
        Then validate areas are not crossrounded for the design_id <designId>
        Examples:
            | designId |
            | 95186    |

    # cwdesign/applycrossrounding
    @api @wip
    Scenario Outline: API_64_cwdesign/applycrossrounding_api-Run_for_a_Design_Having_Two_Cross-Roundable_Areas
        Given cwdesign-crossrounding get the list of areas and their crossrounding state for the design_id <designId>
        Given cwdesign-applycrossrounding api to apply crossrounding for a design <designId> which has "two" cross-roundable areas
        Then the cwdesign-applycrossrounding api returns a response status 200
        Then validate crossrounding is applied for the design_id <designId>
        Examples:
            | designId |
            | 101922   |

    # cwdesign/applycrossrounding
    @api @wip
    Scenario Outline: API_65_cwdesign/applycrossrounding_api_Run_for_a_Design_Having_Multiple_Cross-Roundable_Areas
        Given cwdesign-crossrounding get the list of areas and their crossrounding state for the design_id <designId>
        Given cwdesign-applycrossrounding api to apply crossrounding for a design <designId> which has "multiple" cross-roundable areas
        Then the cwdesign-applycrossrounding api returns a response status 200
        Then validate crossrounding is applied for the design_id <designId>
        Examples:
            | designId |
            | 101923   |

    # journal api
    @api @wip
    Scenario Outline: API_66_cwdesign/undoCrossRounding_api-Run_for_a_Design_to_Undo_Cross_Rounding
        Given cwdesign-undocrossrounding api to apply crossrounding for a design <designId>
        Then the cwdesign-undocrossrounding api returns a response status 200
        Examples:
            | designId |
            | 101922   |

    # | 99215  |
    # | 234234 | -- non existing job_id
    @api @wip
    Scenario Outline: API_67_journal_api-Get_All_Journal_Entries_for_the_job_Id_(3)
        Given journal api returns all the journal entries for the job_id <jobId>
        Then the journal api responded with a status of <responseStatus> for <jobId>
        Examples:
            | jobId | responseStatus |
            | 99215 | 200            |
            | 96139 | 200            |

    @api @uatapi @buyer @wip
    Scenario Outline: API_68_Attempt to change a floorplan on a job which has design selections in a community
        # create a floorplan --BFP1
        Given create a new floorplan for a community with given attributes
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN231211_919                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Then Run the endpoint to update the buyer floorplan to a different floorplan
        Given update a buyer with a same lot and different floorplan with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | Taylor Morrison        | NC                     | CRN231211_919                   | LRN231211_76              | BFP231214_297                   | BYR23121130                 | xxson     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 500

    # @api @uatapi @buyer @wip
    # Scenario Outline: API_68_Attempt to change a floorplan on a job which has design selections

    #     ## Step-01 Create a buyer on a floorplan
    #     Given create a community using hds-api
    #         | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
    #         | Taylor Morrison        | NC                     | Comm apitest  | CRN                             |
    #     Then the community api returns a response status 200

    #     Given I am logged in to HDS as a Admin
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
    #         | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN231211_919                   | BFP                             |
    #     Then the floorplan api returns a response status 200
    #     # create a lot
    #     Given create a lot for the community with given attributes using api
    #         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName |
    #         | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | CRN231211_919 |
    #     Then the lot api returns a response status 200
    #     # create a buyer
    #     Given create a buyer on the floorplan and lot with given attributes
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
    #         | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxson     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
    #     Then the buyer api returns a response status 200
    #     Given I am logged in to HDS as a Admin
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
    #         | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
    #     Then the floorplan api returns a response status 200

    #     # Then Run the endpoint to update the buyer floorplan to a different floorplan
    #     Given update a buyer with a same lot and different floorplan with given attributes
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
    #         | Taylor Morrison        | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxson     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
    #     Then the buyer api returns a response status 200

    # # create a lot on second floorplan
    # @api @lot @wip
    # Scenario Outline: API_30_create_a_new_lot_for_a_community
    #     Given a lot is created for a community with given attributes
    #         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
    #         | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240101_287                   |
    #     Then the lot api returns a response status 200


    # @api @uatapi @buyer @floorplan @wip
    # Scenario Outline: API_69_Remove a floorplan from the lot
    #     # create a floorplan
    #     Given create a new floorplan for a community with given attributes
    #         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #         | Taylor Morrison        | NC                     | FP         | PN       | 1200          | CRN20231207_943                 | BFP                             |
    #     Then the floorplan api returns a response status 200
