Feature: HDS-APIs UAT-DMH Test Suite
    Feature Description "HDS APIs Scenarios under Taylor_Morrison_Subscriber"

    # #auth TOKEN expire after 120 min on production and QA, run this before any other test
    @api @uatapi @buyer @reuseLot @reuseLotFP @wip1
    Scenario Outline: API_01_Token_api-get_autorization_token_from_hds-api
        Given validate and create access token with auth-token api
        Then the token api returns a response status 200
        Then initialize common params for api tests
            | builderReferenceNumber | builderRegionReference | communityName                | builderCommunityReferenceNumber | nonExistingBuilderCommunityRefNum | communityNameFixed         | closedCommunityName        | builderFloorplanReferenceNumber |
            | BLD0001                | NC                     | iehComm UATDMH CRN240819_119 | CRN240819_119                   | 2023000001                        | apiTest TanComm_2023033039 | apiTest TanComm_2023033039 | BFP20230505220                  |
    # CRN240501_820
    # Given I am logged in to HDS as a Admin

    # ###auth TOKEN expire after 30 min on production and 120 mins 60 mins QA, run this before any other test
    # @api @dmh @wip @wip
    # Scenario Outline: API_01_Token-api_get_autorization_token_from_hds-api
    #     Then a pause is given to get token_api call completed
    # # Given validate and create access token with auth-token api
    # # Then the token api returns a response status 200

    @api @uatapi @Community @wip
    Scenario Outline: API_02_Create_a_community_using_hds-api_for_Taylor_Morrison_Subscriber
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber | builderCRN |
            | BLD0001                | NC                     | Comm UATDMH   | CRN                             |            |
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
        #     | BLD0001       | NC                     | Comm apitest  | CRN                             |
        # Then the Community API returns response status 200 to create a community

        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save

        Given update community name of an existing community using the api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | BLD0001                | NC                     | shared_namen  | CRN                             |
        Then the Community API returns response status 200 to update a community
        # Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api

    # # Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip
    Scenario Outline: API_04_Create_a_buyer_on_a_Floorplan-BRN

        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | BLD0001                | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | BLD0001                | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240125_337                   | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type            |
            | BLD0001                | NC                     | CRN                             | LRN2023051643             | CRN240125_337                   | BYR                         | xxson     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home Buyer |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details


    # # Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    # @api @uatapi @buyer @buyerOneFpBRN @wip
    # Scenario Outline: API_03_Create_a_buyer_with_buyer_name_have_30_characters
    #     # Given create a community using hds-api
    #     #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
    #     #     | BLD0001       | NC                     | Comm apitest  | CRN                             |
    #     # Then the community api returns a response status 200

    #     # Given I am logged in to HDS as a Admin
    #     # Given HDS Home page is displayed
    #     # When Communities page link under Community Management Menu is clicked
    #     # Then open new apitest community created using hds-api
    #     # Then Builder HDS name field is Disabled
    #     # Then validate Community Ready for Buyers Status is set to Not Ready
    #     # Then set community Ready for Buyers Status yes and save
    #     #create a floorplan
    #     Given create a floorplan for OPEN community using hds-api
    #         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #         | BLD0001       | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
    #     Then the floorplan api returns a response status 200
    #     # create a lot
    #     Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
    #         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
    #         | BLD0001       | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240125_337                   | apiTest TanComm_2023033086 edt_96 |
    #     Then the lot api returns a response status 200
    #     # create a buyer
    #     Given create a buyer on a floorplan BRN with given attributes
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName                        | lastName        | address | active | designCompleteByDate     | salesContractDate        | type            |
    #         | BLD0001       | NC                     | CRN                             | LRN2023051643             | CRN240125_337                   | BYR                         | Tillia123123234m'son tom-1 xxson | S234234auw'1 Lc |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home Buyer |
    #     Then the buyer api returns a response status 200
    #     # Given I am logged in to HDS as a Admin
    #     Given HDS Home page is displayed
    #     When Buyers page link under Design Center Menu is clicked
    #     When search the buyer using 'Comm apitest' community dropdown list
    #     Then Open the Buyer page to validate the details

    ### "Precondition: new buyer who has no design or quote created
    ### Updates buyer name and address, buyer type
    @api @uatapi @buyer @wip
    Scenario Outline: API_05_buyer_api_to_update_a_buyer_name_address_and_buyer_type
        Given call buyer api to update a buyer name, address and buyer_type
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | BLD0001                | NC                     | CRN2023041914                   | LRN2023041986             | BFP20230419950                  | BYR2023041919               | Fnxx      | Byrlm    | code    | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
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
        #     | BLD0001       | NC                     | Comm apitest  | CRN                             |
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
            | BLD0001                | NC                     | FP         | PN       | 1200          | createCommunityCRN              | BFP                             |
        Then the floorplan api returns a response status 200

        # create floorplan - second
        Given create another floorplan for the community with given attributes
            | builderReferenceNumber | builderRegionReference | planNumber      | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | BLD0001                | NC                     | FPNumber_stored | PN       | 1200          | createCommunityCRN              | BFP                             |
        Then the floorplan api returns a response status 200

        # create a lot on second floorplan
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | BLD0001                | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | createCommunityCRN              |
        Then the lot api returns a response status 200

        # create a floorplan - third
        Given create third floorplan for the community with given attributes
            | builderReferenceNumber | builderRegionReference | planNumber      | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | BLD0001                | NC                     | FPNumber_stored | PN       | 1200          | createCommunityCRN              | BFP                             |
        Then the floorplan api returns a response status 200
        # create a buyer - on third floorplan and first lot
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | createCommunityCRN              | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer details page and floorplan BRN

    #When HDS QA site is opened
    @api @uatapi @floorplan @wip
    Scenario Outline: API_07_Modify_a_Floorplan_for_a_community_using_hds-api
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | BLD0001       | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is Ready
        # Then set community Ready for Buyers Status yes and save

        # Scenario Outline: API_06_Create Floorplan for a community using hds-api
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | BLD0001                | NC                     | FP         | PN       | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Scenario Outline: API_07_Modify a Floorplan for a community using hds-api
        Given update floorplan name and Square Footage of a floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | planName         | planNumber | squareFootage | builderFloorplanReferenceNumber |
            | BLD0001                | NC                     | CRN2023050235                   | PNm041200 edit01 | PNo0404012 | 1200          | BFP040401200                    |
        Then the floorplan api returns a response status 200
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Floor Plans link under Community Management

    # #Precondition: The lot has a floorplan assigned, as it has been used by a job which was cancelled.
    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_08_Remove_a_floorplan_from_the_lot-Cancel_a_buyer_of_a_community
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | BLD0001                | NC                     | Comm apitest  | CRN                             |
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
            | BLD0001                | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | BLD0001                | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer API returns a response status 200 to Cancel-Buyer
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | BLD0001                | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200

    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_09_Create_a_new_buyer_on_a_lot_that_was_assigned_to_a_cancelled_job
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | BLD0001       | NC                     | Comm apitest  | CRN                             |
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
            | BLD0001                | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | BLD0001                | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | BLD0001                | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer API returns response status 200 to Cancel-Buyer
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200 to reuse_lot

    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_10_Update_buyer_info_created_on_a_reused_lot_(same_floorplan)_and_use_the_lot_from_the_cancelled_job
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | BLD0001       | NC                     | Comm apitest  | CRN                             |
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
            | BLD0001                | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | BLD0001                | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | BLD0001                | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | BLD0001                | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

    @api @uatapi @buyer @reuseLotFP @wip
    Scenario Outline: API_11_Update_buyer_info_created_on_a_reused_lot_with_new_floorplan_and_use_the_lot_from_the_cancelled_job
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | BLD0001       | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apiTest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save

        #create a floorplan
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | BLD0001                | NC                     | FP         | PN       | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | BLD0001                | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | BLD0001                | NC                     | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | Byrlm    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer API returns response status 200 to Cancel-Buyer
        #create a floorplan
        Given create another floorplan for the community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | BLD0001                | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan API returns response status 200 to reuse_floorplan
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer API returns response status 200 to reuse_floorplan
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details

    @api @uatapi @buyer @buyerOnActiveLot @wip
    Scenario Outline: API_12_Attempt_to_create_a_new_buyer_on_a_lot_assigned_to_an_active_job
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | BLD0001       | NC                     | Comm apitest  | CRN                             |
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
            | BLD0001                | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        Then the floorplan api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | BLD0001                | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then the lot api returns a response status 200
        # create a buyer
        Given create a buyer on a floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 200

        Given create a new buyer on a lot assigned to an active job
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | CRN                             | LRN                       | BFP20230516404                  | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer is not created and api returns an error message

    @api @uatapi @buyer @buyerNotReady @wip
    Scenario Outline: API_13_Attempt_to_create_a_buyer_on_community_not_ready_for_buyers
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | BLD0001       | NC                     | Comm apitest  | CRN                             |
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
        #     | BLD0001       | NC                     | FP         | PN       | 1200          | CRN                             | BFP                             |
        # Then the floorplan api returns a response status 200
        # # create a lot
        # Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
        #     | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
        #     | BLD0001       | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm_2023033086 edt_96 |
        # Then the lot api returns a response status 200

        # create a buyer with Community Not Ready for Buyers
        Given create a buyer on a floorplan BRN with Community Not Ready for Buyers
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName  | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | CRN231215_115                   | LRN231215_366             | BFP231215_643                   | BYRCommNotReady01           | xxapi     | Byrautosa |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns an error message for Community Not Ready for Buyers

    #NON existing CRN used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing community
    @api @uatapi @buyer
    Scenario Outline: API_14_Create_a_buyer_on_a_floorplan_with_Non-existing_Community
        Given call buyer api to create a buyer on a non-existing community
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 500


    #NON existing LOT used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing lot
    @api @uatapi @buyer
    Scenario Outline: API_15_Create_a_buyer_on_a_floorplan_with_Non-existing_Lot
        Given call buyer api to create a buyer on a non-existing Lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 500

    ## NON-existing Floorplan
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing Floorplan
    @api @uatapi @buyer
    Scenario Outline: API_16_Create_a_buyer_on_a_floorplan_with_Non-existing_floorplan
        Given call buyer api to create a buyer on a non-existing floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0001                | NC                     | CRN2023081629                   | LRN2023081688             | NONExistFP00edt000              | BYR2023040131               | Autoxx    | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then the buyer api returns a response status 500


    @api @uatapi @floorplan @wip
    Scenario Outline: API_17_Add_a_new_BRN_to_an_existing_floorplan
        # Given create a community using hds-api
        #     | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #     | BLD0001       | NC                     | Comm apitest  | CRN                             |
        # Then the community api returns a response status 200
        # Given I am logged in to HDS as a Admin
        # Given HDS Home page is displayed
        # When Communities page link under Community Management Menu is clicked
        # Then open new apitest community created using hds-api
        # Then Builder HDS name field is Disabled
        # Then validate Community Ready for Buyers Status is set to Not Ready
        # Then set community Ready for Buyers Status yes and save

        # Scenario Outline: API_06_Create Floorplan for a community using hds-api
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | BLD0001                | NC                     | PN         | PN       | 1200          | CRN2023050235                   | BFP                             |
        Then the floorplan api returns a response status 200

        # Scenario Outline: API_08_Add a new BRN to an existing floorplan
        Given Add a new builderFloorplanReferenceNumber BRN to an existing floorplan
            | builderReferenceNumber | builderRegionReference | planNumber | planName  | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | BLD0001                | NC                     | PNo0410014 | PNm041400 | 1400          | CRN2023050235                   | BFP050201400                    |
        Then the floorplan API returns response status 200 to existing-floorplan

        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Floor Plans link under Community Management

    # Verify buyer selections	Data returned for the selected LOD. All upgrade amounts matching
    # Precondition: The job has selections for Flooring, CW and LSO Endpoint is run for each of the 5 LODs

    #Create a lot #lotNumber: LNxx : xx will be replaced dynamically LN23040402`
    @api @uatapi @lot @apiCreate
    Scenario Outline: API_18_Create_a_homesite_Lot_for_the_community
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | BLD0001                | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        Then the lot api returns a response status 200

    #edit a lot address # LRNxx + Date + randomNo = LRN2023041376
    @api @uatapi @lot
    Scenario Outline: API_19_modify_address_of_a_homesite_Lot
        Given make a request to lot api to modify address of the lot with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              |
            | BLD0001                | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023033039                      | apiTest TanComm_2023033039 |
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
            | BLD0001                | NC                     | Comm apitest  | 20230413001                     |
        Then the community api returns a response status 200

    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_21_Update_a_community_with_non-existing_builder_Region_(NCAA)_of_Subscriber
        Given update nonexisting builder Region for a community
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | BLD0001                | NC                     | Comm apitest  | 20230413001                     |
        Then the community api returns a response status 200

    # CRN2023042512     # LRN2023042570    # BYR2023042592    # BFP20230425281    # BFP20230425362
    # BFP20230425731 (used) CRN2023081691
    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_22_Change_buyer_floorplan_with_buyer_having_a_design_or_quote
        Given call buyer api to update a buyer name, address and buyer_type having a design
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | BLD0001                | NC                     | CRN20231020_27                  | LRN2023102093             | BFP2023102024                   | BYR2023102066               | Fnxx      | Byrlm    | code    | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then the buyer api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'SADesign DMHapiCRN' community dropdown list
        Then Open the Buyer page to validate the details
    # When open Flooring Design Scenario list page of the Buyer
    # Then click on Print Preliminary Quote button

    # closed communitName: apiTest TanComm_2023040333 edt_88
    @api @uatapi @floorPlan
    Scenario Outline: API_23_Attempt_to_create_a_floorplan_to_a_closed_community
        Given create a floorplan for CLOSED community using hds-api
            | builderReferenceNumber | builderRegionReference | builderFloorplanReferenceNumber | planName | planNumber | squareFootage | builderCommunityReferenceNumber |
            | BLD0001                | NC                     | BFP                             | PN       | PN         | 1600          | 2023040333                      |
        Then the floorplan api returns a response status 200

    # enums FULL_SUMMARY("FULL_SUMMARY", 1), SUMMARY_BY_TYPE("SUMMARY_BY_TYPE", 2),
    # SUMMARY_BY_TYPE_DETAIL("SUMMARY_BY_TYPE_DETAIL", 3), PRODUCT_DETAIL("PRODUCT_DETAIL", 4), ROOM_INFO("ROOM_INFO", 5);
    ### | BLD0001          | NC                     | Westford3sPH2                   | TMR-WF3-010192
    ### | Pulte Homes            | GA                     | 999111                          | lot1990
    # selections endpoint
    # @api @uatapi @selections @wip
    # Scenario Outline: API_19_get buyer selections data returned for the selected LOD:1 and amounts with FULL_SUMMARY
    #     Given get buyer selections data returned for the selected LOD
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD      |
    #         # | Pulte Homes            | GA                     | 999111                          | lot1990                   | 1   | true              | FULL_SUMMARY |
    #     #               | 1   | true              | FULL_SUMMARY |
    #     Then the selections api returns a response status 200
    # Then validate all upgrade amounts matching

    # ###| Pulte Homes            | GA                     | 999111                          | lot1990
    # @api @uatapi @selections @wip
    # Scenario Outline: API_20_get buyer selections data returned for the selected LOD:2 and amounts with SUMMARY_BY_TYPE
    #     Given get buyer selections data returned for the selected LOD
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD         |
    #         | Pulte Homes            | GA                     | 999111                          | lot1990                   | 2   | true              | SUMMARY_BY_TYPE |
    #     Then the selections api returns a response status 200

    # @api @uatapi @selections @wip
    # Scenario Outline: API_21_get buyer selections data returned for the selected LOD:3 and amounts
    #     Given get buyer selections data returned for the selected LOD
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD                |
    #         | Pulte Homes            | GA                     | 999111                          | lot1990                   | 3   | true              | SUMMARY_BY_TYPE_DETAIL |
    #     Then the selections api returns a response status 200

    # ###Pulte Homes | GA | Pulte Homes            | GA                     | 999111                          | lot1990
    # @api @uatapi @selections @wip
    # Scenario Outline: API_22_get buyer selections data returned for the selected LOD:4 and amounts with PRODUCT_DETAIL
    #     Given get buyer selections data returned for the selected LOD
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD        |
    #         | Pulte Homes            | GA                     | 999111                          | lot1990                   | 4   | true              | PRODUCT_DETAIL |
    #     Then the selections api returns a response status 200
    # ###Pulte Homes | GA | Pulte Homes            | GA                     | 999111                          | lot1990
    # @api @uatapi @selections @wip
    # Scenario Outline: API_23_get buyer selections data returned for the selected LOD:5 and amounts with ROOM_INFO
    #     Given get buyer selections data returned for the selected LOD
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD   |
    #         | Pulte Homes            | GA                     | 999111                          | lot1990                   | 5   | true              | ROOM_INFO |
    #     Then the selections api returns a response status 200


    # # ## lifestyle/options 1- Endpoint does not return error 2- Lifestyle options are displayed on the HDS page
    # # ## Have a new buyer who does not have any lifestyle options- # ## 2. Run the endpoint lifestyle\options # ## 3. Verify that the LSO are displayed # ## 4. Create a LSO quote"
    # # ##lifestyle\options
    # @community @wip @LSO @wip
    # Scenario Outline: API_28_lifestyle/options_api-Send_Lifestyle_Options_To_A_New_Buyer
    #     #  s1 ##Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    #     Given create a community using hds-api
    #         | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
    #         | BLD0001       | NC                     | Comm DMHapi   | CRN                             |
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
    #         | BLD0001       | NC                     | PN        | PN      | 1200          | CRN                             | BFP                             |
    #     Then the floorplan api returns a response status 200
    #     ## s3 create a lot
    #     Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
    #         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
    #         | BLD0001       | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
    #     Then the lot api returns a response status 200
    #     ## s4 create a buyer
    #     Given create a buyer on a floorplan BRN with given attributes
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
    #         | BLD0001       | NC                     | CRN                             | LRN2023051643             | BFP20230516404                  | BYR                         | xxapi     | Byrauto  |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
    #     Then the buyer api returns a response status 200
    #     # Given I am logged in to HDS as a Admin
    #     Given HDS Home page is displayed
    #     When Buyers page link under Design Center Menu is clicked
    #     When search the buyer using 'Comm DMHapi' community dropdown list
    #     Then Open the Buyer page to validate the details

    ##CRN2023062727 LOT_GRID: 222547, 180505
    # s5 lifestyle/options create Lifestyle options to new buyer -- LOT_GRID manual entry
    # L216438 'SADesign DMHapiCRN tan'
    @LSO @wip @wip
    Scenario Outline: API_24_lifestyle/options_api-Send_Lifestyle_Options_To_An_Existing_Buyer
        Given Create a lifestyle option for the buyer using api
            | LOT_GRID | quantity | itemNumber  | itemName                                                                                                                                                                               | transactionDate     | deposit | buyerPrice | serviceBalance | categoryName | categoryGroupName | tag  | roomGrid | isUpgrade | componentName |
            | L216438  | 1        | LSO_Item_07 | TanChrome Finish ? 0910 02 - Omega Woodhurst Georges Feydeau (1862–1921) was a French playwright of the era known as the Belle Époque, farces. Tailleur pour dames (Ladies tailor) 183 | 2023-06-12 16:12:05 | 0.0     | 0          | 0.0            | Plumbing     | Bath Faucets      | null | 109      | false     | TanCat        |
        Then the lifestyle_options api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'CRN20231020_27' community
        Then validate lifestyle options alert message on the buyer page
        When Lifestyle Options Link under Buyers in Design Center is clicked
        Then LS option details are visible on Option Selector page
        When Create Quote button is clicked in Options List page
        Then a quote should be successfully created for Lifestyle Options
        Then 'create Quote alert message for lifestyle options' disappears on Option Selecton page

    # "1. Use above buyer
    # 2. Run the endpoint with updated cost and quantity for the exiting option
    # 3. Verify in the UI that a red bar message is displayed upon opening the buyer (message indicates that new LSO are added)
    # 4. Verify that the esisting LSO are updated"

    ##222547
    @wip @LSO @wip
    Scenario Outline: API_25_lifestyle/options_api-Send_and_Update_Lifestyle_Options
        #modify Lifestyle options of new buyer
        Given Create a lifestyle option for the buyer using api
            | LOT_GRID | quantity | itemNumber | itemName                                                                                                                                                                                               | transactionDate     | deposit | buyerPrice | serviceBalance | categoryName | categoryGroupName | tag  | roomGrid | isUpgrade | componentName |
            | L216438  | 2        | DMHITFC909 | TanChrome Finish - Edit01 Woodhurst Georges Feydeau ("1862–1921<) 'was a French playwright of the era known as the Belle Époque, remembered for his farces. Tailleur pour dames ('Ladies' tailor') 201 | 2023-06-12 16:12:05 | 0.0     | 2          | 0.0            | Plumbing     | Sink Faucets      | null | 109      | false     | TanCat        |
        Then the lifestyle_options api returns a response status 200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'CRN20231020_27' community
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
    Scenario Outline: API_26_Quote/statusupdate_api-Create_Quote_for_Flooring_Service_Offering_Set_QuoteStatus_Signed
        Given Create quote for a buyer having 'Flooring' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | L000463  | Signed     | 415908   | 4                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Quote/statusupdate  -- 427343
    @api @dmh @wip
    Scenario Outline: API_27_Quote/statusupdate_api-Create_quote_for_Flooring_Service_Offering_Set_QuoteStatus_Finalized
        Given Create quote for a buyer having 'Flooring' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | L001609  | Finalized  | 416816   | 4                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##| 222611    | Finalized  | 101796       |

    ###quote/statusupdate
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: API_28_Quote/statusupdate_api-Create_Quote_for_CW_Service_Offering_Set_QuoteStatus_Finalized
        Given Create quote for a buyer having 'CW' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | L001394  | Finalized  | 104226   | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    #Create quote for two quotable service offerings
    ##| 222612    | Finalized  | 427305, 101793 |
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: API_29_Quote/statusupdate_api-Create_Quote_for_CW_And_Flooring_Service_Offerings_Set_QuoteStatus_Finalized
        Given Create quote for a buyer having both 'CW_and_Flooring' service offerings with the given attributes
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | L000480  | Finalized  | 103829      | 416816      | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    # Lifestyle Options=1, designId of flooring is assigned for LSO
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: API_30_Quote/statusupdate_api-Create_Quote_for_Lifestyle_Service_Offering
        Given Create quote for a buyer having 'Lifestyle' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | L000460  | Finalized  | 414612   | 1                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Quote/statusupdate
    #Create quote for two quotable service offerings
    @api @dmh @wip
    Scenario Outline: API_31_Quote/statusupdate_Create_Quote_for_CW_Flooring_And_Lifestyle_Options_Service_Offerings
        Given Create quote for a buyer having CW_Flooring_LSO service offerings with the given attributes
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | L001394  | Finalized  | 104226      | 406424      | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Create quote for two non-quotable service offerings
    ##Quote/statusupdate
    # @api @dmh
    # Scenario Outline: API_37_Quote/statusupdate_api-Create_Quote_for_Non_Quotable_CW_and_Flooring_Service_Offerings
    #     Given Create quote for a buyer having non-quotable service offerings for 'CW_and_Flooring'
    #         | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
    #         | 222612   | Finalized  | 101794      | 427306      | 2                 | 2023-07-18 |               |
    #     Then the quote_statusupdate api returns a response status 200

    ##Quote/statusupdate
    #Create quote for quotable Flooring, not quotable CW
    # Run the endpoint for flooring 1 and cw2.
    # Verify that the endpoint returns all errors for CW and does not return errors for flooring
    # @api @dmh
    # Scenario Outline: API_38_Quote/statusupdate_api_Create_quote_for_a_quotable_Flooring_and_a_non_quotable_CW_service_offerings
    #     Given Create quote for a buyer having quotable Flooring and non-quotable CW service offerings for 'CW_and_Flooring'
    #         | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
    #         | 222612   | Finalized  | 101793      | 427305      | 2                 | 2023-07-18 |               |
    #     Then the quote_statusupdate api returns a response status 200

    # ##Quote/statusupdate
    # @api @dmh
    # Scenario Outline: API_39_Quote/statusupdate_api-Create_quote_for_a_quotable_CW_and_non_quotable_Flooring_Service_Offerings
    #     Given Create quote for a buyer having quotable CW and non-quotable Flooring service offerings for 'CW_and_Flooring'
    #         | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
    #         | 222612   | Finalized  | 101793      | 427306      | 2                 | 2023-07-18 |               |
    #     Then the quote-statusupdate api returns a response status 200

    @api @dmh @wip
    #quote/QuotabilityValidation
    Scenario Outline: API_32_quote/QuotabilityValidation_api-Valdate_Flooring_Scenario_Quotability_Status
        Given validate quotatbility status for Flooring scenario with given attributes
            | LOT_GRID | designId | serviceOfferingId |
            | L216632  | 418324   | 4                 |
        Then the quote-QuotabilityValidation api returns a response status 200

    @api @dmh @wip
    #quote/QuotabilityValidation
    Scenario Outline: API_41_quote/QuotabilityValidation_api-Valdate_CW_Scenario_Quotability_Status
        Given validate quotatbility status for CW scenario with given attributes
            | LOT_GRID | designId | serviceOfferingId |
            | L216632  | 107556   | 2                 |
        Then the quote-QuotabilityValidation api returns a response status 200

    @api @dmh @wip
    #Quote/ServiceOfferings
    Scenario Outline: API_42_Quote/ServiceOfferings_api-Returns_Allowed_Service_Offerings_for_a_Buyer_for_Which_Quote_Can_Be_Created_(2)
        Given Quote_ServiceOfferings api is called to receive service offerings for lot_grid <LOT_GRID> of a buyer for which quote can be created
        Then the Quote-ServiceOfferings api responded with a status of <responseStatus> for <LOT_GRID>
        Examples:
            | LOT_GRID | responseStatus |
            | L216632  | 200            |
            | L216314  | 200            |

    # buyerBuilderReferenceNumber is same builderBuyerReferenceNumber
    ##BYR2023111619
    #CWDesign/create
    @api @dmh @wip
    Scenario Outline: API_43_Creates_a_New_CW_Design_for_a_Buyer
        Given create a new CW design for an existing buyer using hds api with the given attributes
            | buyerBuilderReferenceNumber | DesignName   |
            | santa@mailinator.com        | A1 CW_Design |
        Then the CWDesign-create api returns a response status 200

    ##CWDesign/AreaDetails Api --  Returns a list of all areas within a CW design
    ##Precondition: Have a CW design which has standard, optional and alternate areas
    ##designId: 101810 , 96117, 90680
    #{{url}}CWDesign/AreaDetails?designId=96117
    @api @dmh
    Scenario Outline: API_44_CWDesign/AreaDetails_api_Returns_a_List_of_All_Areas_Within_a_CW_Design_(2)
        Given CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        Then the CWDesign-AreaDetails api responded with a status of <responseStatus> for <designId>
        Examples:
            | designId | responseStatus |
            | 96117    | 200            |
            | 90680    | 200            |

    #     //Toll Reno, Trina Test-CW1, design Test-Alt +Opt bath (Q)
    # //93444-all DTOs
    # //93441 - no DTOs
    # //93445 - mix of active and inactive
    # //93523 - Optional area DTOs + mix of available and unavailable
    # //93448 - Alternate area DTOs
    ##{{url}}CWDesign/OptionalZones/?DesignAreaID=93444
    ## Precondition: Have a CW design which has at least one area with DTOs
    @api @dmh @wip
    Scenario Outline: API_46_CWArea/OptionalZones_api-Get_DTOs-Run_for_an_Area_With_Valid_DTOs_(3)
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
    @api @dmh
    Scenario Outline: API_49_CWArea/OptionalZones_Get_DTOs-Mix_of_Active_and_Inactive_Alternate_Area_DTOs
        Given CWDesign-OptionalZones api is called to get a list of mix of active and inactive DTOs for the area <designAreaId>
        Then the CWDesign-OptionalZones api returns a response status 200
        Examples:
            | designAreaId |
            | 93445        |

    # CWArea/OptionalZones
    @api @dmh1
    Scenario Outline: API_50_CWArea/OptionalZones_Get_DTOs-Run_for_an_Area_With_No_DTOs
        Given CWDesign-OptionalZones api is called to validate no DTO is retured for the area <designAreaId>
        Then the CWDesign-OptionalZones api returns a response status 200
        Examples:
            | designAreaId |
            | 93441        |


    @api @dmh1 @wip
    Scenario Outline: API_51_CWDesign-RemoveOptionalArea_api-Remove_an_Optional_Area_To_a_CW_Design
        Given CWDesign-RemoveOptionalArea api is called to remove an Optional_Area_Id <areaID> to a CW design_Id <designId>
        Then the CWDesign-RemoveOptionalArea api returns a response status <responseStatus>
        Examples:
            | areaID  | designId | responseStatus |
            | 1250369 | 115089   | 200            |
    ### testdata
    # # {{url}}CWDesign/AddOptionalArea endpoint
    # # Precondition: Have a CW design which has at least one optional area available to add.
    # ##| 1107385 | 95994 -- +ve case, others -ve cases
    @api @dmh1 @wip
    Scenario Outline: API_52_CWDesign-AddOptionalArea_api-Add_an_Optional_Area_To_a_CW_Design
        Given CWDesign-AddOptionalArea api is called to Add an Optional_Area_Id <areaID> to a CW design_Id <designId>
        Then the CWDesign-AddOptionalArea api returns a response status <responseStatus>
        Examples:
            | areaID  | designId | responseStatus |
            | 1250369 | 115089   | 200            |


    # # {{url}}CWDesign/AddOptionalArea endpoint
    # # Precondition: Have a CW design which has at least one optional area available to add.
    # ##| 1107385 | 95994 -- +ve case, others -ve casesx
    # @api @dmh1 @wip
    # Scenario Outline: API_52_Add_Non_Existing_Optional_Area_to_a_CW_Design
    #     Given CWDesign-AddOptionalArea api is called to Add Optional Area Id <areaID> to a CW design Id <designId>
    #     Then the CWDesign-AddOptionalArea api responded with a status of <responseStatus> for <areaID>
    #     Examples:
    #         | areaID    | designId | responseStatus |
    #         | 1107385   | 9599400  | 400            |

    # get flooringdesign/ProductCategories
    @api @dmh
    Scenario Outline: API_53_flooringdesign/ProductCategories-Get_HDS_Product_Category_API_for_Additional_Item
        Given HDS flooringdesign-ProductCategories API called to get Additional Items
        Then the flooringdesign-ProductCategories api returns a response status 200


    ### | 90680    | 4142           | true       |
    ### | 96117    | 4347           | true       | ScenarioID=97819

    # floorplan/reversible
    @api @dmh1 @wip
    Scenario Outline: API_54_CWDesign/AltAreas/update_Swaps_a_Standard_Area_with_an_Alternate_Area_(2)
        # Given CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        Given CWDesign-AltAreas-update API called to select <isSelected> Alternate area <groupHistoryId> to the design <designId>
        Then the CWDesign-AltAreas-update api returns a response status 200
        Then CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        # Then validate the design <designId> having groupHistoryId <groupHistoryId> is set to <isSelected>
        Examples:
            | designId | groupHistoryId | isSelected | areaName                         |
            | 97819    | 4756           | false      | Gourmet Kitchen Backsplash       |
            | 97819    | 4610           | false      | Owners Bath Shower w/ Ledge & TP |
    #| 97819    | 4757           | false       | Gourmet Kitchen Backsplash w/ Above Range to Ceiling |
    #| 90680    | 4142           | false       ||

    ### CWDesignAltAreas/update
    @api @dmh1 @wip
    Scenario Outline: API_55_CWDesignAltAreas/update_api-Swaps_a_Standard_Area_With_an_Alternate_Area
        Given CWDesign-AltAreas-update API called to select <isSelected> Alternate area <groupHistoryId> to the design <designId>
        Then the CWDesign-AltAreas-update api returns a response status 200
        Given CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        Then validate the design <designId> having groupHistoryId <groupHistoryId> is set to <isSelected>
        Examples:
            | designId | groupHistoryId | isSelected |
            | 96117    | 6587           | false      |

    # floorplan/reversible
    @api @dmh1 @wip
    Scenario Outline: API_56_Floorplan/reversible_api-Get_Floorplan_Reversible_Status_for_a_Floorplan_Which_is_Reversible
        Given Floorplan-reversible api is called to get reversible status for a floorplan <floorplan_GRID> which is "reversible"
        Then the Floorplan-reversible api returns a response status 200
        Examples:
            | floorplan_GRID |
            | FP00019        |
    ### testdata
    # # floorplan/reversible
    # @api @dmh1 @wip
    # Scenario Outline: API_57_Floorplan/reversible_api-Get_Floorplan_Reversible_Status_for_a_Floorplan_Which_is_Non_Reversible
    #     Given Floorplan-reversible api is called to get reversible status for a floorplan <floorplan_GRID> which is "non-reversible"
    #     Then the Floorplan-reversible api returns a response status 200
    #     Examples:
    #         | floorplan_GRID |
    #         | FP00001        |

    # floorplan/reversible
    @api @dmh1 @wip
    Scenario Outline: API_58_Floorplan/reversible_api-Get_Floorplan_Reversible_Status_for_a_Non-Existing_Floorplan
        Given Floorplan-reversible api is called to get reversible status for a floorplan <floorplan_GRID> which is "Non-Existing"
        Then the Floorplan-reversible api returns a response status 500
        Examples:
            | floorplan_GRID |
            | 11001100       |

    # buyer/reverse-plan
    @api @dmh1 @wip
    Scenario Outline: API_59_buyer/reverse-plan_api_To_Turn_the_"Reverse_Plan"_Flag_ON_for_a_Buyer
        Given buyer-reverse-plan API is called to turn the Reverse-Plan flag <reversePlanFlag> for the buyer with lot_grid <lotGRID>
        Then the buyer-reverse-plan api returns a response status 200 for lot_grid-<lotGRID>
        Given I am logged in to HDS as a Admin
        Given Buyers Page link under Design Center Menu is clicked
        When Buyer details page with job_Id <jobId> is opened
        Then validate the reverse plan flag is turned <reversePlanFlag> for the buyer with job_Id <jobId>
        Examples:
            | lotGRID | reversePlanFlag | jobId  |
            | L209478 | true            | 193122 |
    # | L204846 | true            | 193122 |

    # buyer/reverse-plan
    @api @dmh1 @wip
    Scenario Outline: API_60_buyer/reverse-plan_api_to_Turn_The_"Reverse_Plan"_Flag_Off_for_a_Buyer
        Given buyer-reverse-plan API is called to turn the Reverse-Plan flag <reversePlanFlag> for the buyer with lot_grid <lotGRID>
        Then the buyer-reverse-plan api returns a response status 200 for lot_grid-<lotGRID>
        Given I am logged in to HDS as a Admin
        Given Buyers Page link under Design Center Menu is clicked
        When Buyer details page with job_Id <jobId> is opened
        Then validate the reverse plan flag is turned <reversePlanFlag> for the buyer with job_Id <jobId>
        Examples:
            | lotGRID | reversePlanFlag | jobId  |
            | L209478 | false           | 193122 |

    # # buyer/reverse-plan
    # 199559 L002343
    # 199572   L002332
    @api @dmh1 @wip
    Scenario Outline: API_61_buyer/reverse-plan_api_to_Turn_the_"Reverse_Plan"_Flag_for_a_buyer_with_a_Non-Reversible_Floorplan
        Given buyer-reverse-plan API is called to turn the Reverse-Plan flag <reversePlanFlag> for the buyer with lot_grid <lotGRID>
        Then the buyer-reverse-plan api returns a response status 500 for lot_grid-<lotGRID>
        Examples:
            | lotGRID | reversePlanFlag | jobId  |
            | L002335 | true            | 199562 |

    # {{apiURL}}cwdesign/crossrounding?designId=99215  95186 101923
    @api @dmh1 @wip
    Scenario Outline: API_62_cwdesign/crossrounding_api_Get_The_List_of_Areas_and_Their_State_in_Regards_To_Crossrounding
        Given cwdesign-crossrounding get the list of areas and their state in regards to crossrounding for the design_id <designId>
        Then the cwdesign-crossrounding api responded with a status of 200 for designId <designId>
        Examples:
            | designId |
            | 97577    |
    # | 95186    |
    # | 101923   |

    # {  "designID": 96139}
    # cwdesign/applycrossrounding
    #The endpoint does not error, however, no areas should be crossrounded after it's run
    @api @dmh1 @wip
    Scenario Outline: API_63_cwdesign/applycrossrounding_api_Run_for_a_Design_which_has_No_Cross-Roundable_Areas
        Given cwdesign-crossrounding get the list of areas and their state in regards to crossrounding for the design_id <designId>
        Given cwdesign-applycrossrounding api to apply crossrounding for a design <designId> which has "no" cross-roundable areas
        Then the cwdesign-applycrossrounding api returns a response status 200
        Then validate areas are not crossrounded for the design_id <designId>
        Examples:
            | designId |
            | 95186    |

    # cwdesign/applycrossrounding  |95186|
    @api @dmh1 @wip
    Scenario Outline: API_64_cwdesign/applycrossrounding_api-Run_for_a_Design_Having_Two_Cross-Roundable_Areas
        Given cwdesign-crossrounding get the list of areas and their crossrounding state for the design_id <designId>
        Given cwdesign-applycrossrounding api to apply crossrounding for a design <designId> which has "two" cross-roundable areas
        Then the cwdesign-applycrossrounding api returns a response status 200
        Then validate crossrounding is applied for the design_id <designId>
        Examples:
            | designId |
            | 100039   |

    # cwdesign/applycrossrounding
    @api @dmh1 @wip
    Scenario Outline: API_65_cwdesign/applycrossrounding_api_Run_for_a_Design_Having_Multiple_Cross-Roundable_Areas
        Given cwdesign-crossrounding get the list of areas and their crossrounding state for the design_id <designId>
        Given cwdesign-applycrossrounding api to apply crossrounding for a design <designId> which has "multiple" cross-roundable areas
        Then the cwdesign-applycrossrounding api returns a response status 200
        Then validate crossrounding is applied for the design_id <designId>
        Examples:
            | designId |
            | 100039   |

    # journal api
    @api @dmh1 @wip
    Scenario Outline: API_66_cwdesign/undoCrossRounding_api-Run_for_a_Design_to_Undo_Cross_Rounding
        Given cwdesign-undocrossrounding api to apply crossrounding for a design <designId>
        Then the cwdesign-undocrossrounding api returns a response status 200
        Examples:
            | designId |
            | 100039   |

    # | 99215  |
    # | 234234 | -- non existing job_id
    @api @dmh1 @wip
    Scenario Outline: API_67_journal_api-Get_All_Journal_Entries_for_the_job_Id_(3)
        Given journal api returns all the journal entries for the job_id <jobId>
        Then the journal api responded with a status of <responseStatus> for <jobId>
        Examples:
            | jobId  | responseStatus |
            | 199360 | 200            |
            | 199169 | 200            |

    ## Test steps:
    ###Use data: UATDMH - ILG-ID-Boise Buyer: Douglas & Wanda Celeste Cusumano (JobID=195857) in community Bald Eagle Point
    ### Create a new flooring design scenario for the above buyer. may use the API which creates a new scenario. This will be the target scenario.
    ### Run the API to copy selections from the source scenario, to the target scenario.
    ### Have logic which verifies that selections are copied correctly - products, install methods and design extras, price adjustments, additional items, etc.
    ##POST /hds/api/v2/flooringdesign/CopyScenario
    @copyflooringSce @wip
    Scenario Outline: API_68_Flooring_Design_Scenario_copy_from_source_to_target_design_scenario_Validate_Only
        ##create the target flr design scenario using hds-ui and save flr_scenario_id from the URL
        Given I am logged in to HDS as a Admin
        Given New button is clicked in flooring design scenario list page the Buyer Id 195857
        # Given Flooring Design Scenario page is open for the Buyer
        When a new flooring design scenario is created with given attributes in datatable
            | Buyer_id | Buyer_Name              | Design_Scenario_Name | Design_Scenario_Comments                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Set_Active_Scenerio | createOptionalRooms |
            | 195857   | Douglas & Wanda Celeste | Flr design-Sce       | dmh api-copyScenario Design_Scenario_Comments When the United States entered World War II, Glenn quit college to enlist in the U.S. Army Air Corps.[21] He was not called to duty by the Army, and enlisted as a U.S. Navy aviation cadet in March 1942. Glenn attended the University of Iowa in Iowa City for pre-flight training and made his first solo flight in a military aircraft at Naval Air Station Olathe in Kansas, where he went for primary training. During advanced training at Naval Air Station Corpus Christi in Texas, he accepted an offer to transfer to the U.S. Marine Corps.[22] Having completed his flight training in March 1943, Glenn was commissioned as a second lieutenant. Glenn married Annie in a Presbyterian ceremony at College Drive Church in New Concord, Ohio, on April 6, 1943.[23] After advanced training at Camp Kearny, California, he was assigned to Marine Squadron VMJ-353, which flew R4D transport planes from there.[24] The fighter squadron VMO-155 was also at Camp Kearny flying the Grumman F4F Wildcat. Glenn approached the squadron's commander, Major J. P. Haines, who suggested that he could put in for a transfer. This was approved, and Glenn was posted to VMO-155 on July 2, 1943, two days before the squadron moved to Marine Corps Air Station El Centro in California.[25] The Wildcat was obsolete by this time, and VMO-155 re-equipped with the F4U Corsair in September 1943.[26] He was promoted to first lieutenant in October 1943, and shipped out to Hawaii in January 1944.[24] VMO-155 became part of the garrison on Midway Atoll on February 21,[27] then moved to the Marshall Islands in June 1944 and flew 57 combat missions in the area.[24][28] He received two Distinguished Flying Crosses and ten Air Medals.[29][30] At the end of his one-year tour of duty in February 1945, Glenn was assigned to Marine Corps Air Station Cherry Point in North Carolina, then to Naval Air Station Patuxent River in Maryland. He was promoted to captain in July 1945 and ordered back to Cherry Point. There, he joined VMF-913, another Corsair squadron, and learned that he had qualified for a regular commission.[24][31] In March 1946, he was assigned to Marine Corps Air Station El Toro in southern California. He volunteered for service with the occupation in North China, believing it would be a short tour. He joined VMF-218 (another Corsair squadron), which was based at Nanyuan Field near Beijing, in December 1946,[32] and flew patrol missions until VMF-218 was transferred to Guam in March 1947.[24][33] In December 1948, Glenn was re-posted to NAS Corpus Christi as a student at the Naval School of All-Weather Flight before becoming a flight instructor.[24] In July 1951, he traveled to the Amphibious Warfare School at Marine Corps Base Quantico in northern Virginia for a six-month course.[34] He then joined the staff of the commandant of the Marine Corps Schools. He maintained his proficiency (and flight pay) by flying on weekends and was only allowed four hours of flying time per month.[35] He was promoted to major in July 1952.[24] Glenn received the World War II Victory Medal, American Campaign Medal, Asiatic-Pacific Campaign Medal (with one star), Navy Occupation Service Medal (with Asia clasp), and the China Service Medal for his efforts.[36][37] | true                | true                |
        Then save the flooring design scenerio id from url query params

        Given call flooringdesign CopyScenario api to validate-only copy a Design Scenario
            | sourceFlooringDesignId | targetFlooringDesignId | doNotUseWHC | validateOnly |
            | 401108                 | 420663                 | true        | true         |
        Then the flooringdesign-CopyScenario API returns response status 200 to validateOnly-copy

    @copyflooringSce @wip
    Scenario Outline: API_69_Copy_Flooring_Design_Scenario_from_source_to_target_design_scenario
        Given call flooringdesign CopyScenario api to copy a Flooring Design Scenario from source to target_scenario
            | sourceFlooringDesignId | targetFlooringDesignId | doNotUseWHC | validateOnly |
            | 401108                 | 420663                 | true        | false        |
        Then the flooringdesign-CopyScenario api returns a response status 200
        Then validate the updated amount for the flooring design scenario
        Then validate the room details for the flooring design scenario

    ##Test steps:
    ##Create a new CW design scenario for the above buyer. may use the API which creates a new scenario. This will be the target scenario.
    ##Run the API to copy selections from the source scenario, to the target scenario.
    ##Have logic which verifies that selections are copied correctly - products, install methods and design extras,
    ##price adjustments, specialty items, DTOs, optional areas, cross-rounding;
    ###POST /hds/api/v2/cwdesign/CopyScenario
    @copyflooringSce @wip
    Scenario Outline: API_70_Copy_CW_Design_Scenario_from_source_to_target_design_scenario_Validate_Only
        ##create the target CW design scenario using hds-ui or API and save CW_Scenarioid from the URL
        Given I am logged in to HDS as a Admin
        Given New button is clicked in CW design scenario list page the Buyer Id 195857
        Then New Counter & Wall Design scenario is created with the following attributes in datatable
            | scenario_Name | designer_name | effective_Date | is_Active_Scenario |
            | CW_DSce       | HDS Juliet    | current date   | true               |
        Then save the CW design scenerio id from url query params

        Given call CWdesign CopyScenario api to validate-only copy a Design Scenario
            | sourceCWDesignId | targetCWDesignId | doNotUseWHC | validateOnly |
            | 97360            | 109672           | true        | true         |
        Then the cwdesign-CopyScenario API returns response status 200 to validateOnly-copy

    @copyCWSce @wip
    Scenario Outline: API_71_Copy_CW_Design_Scenario_from_source_to_target_design_scenario
        Given call cwdesign CopyScenario api to copy a Flooring Design Scenario from source to target_scenario
            | sourceCWDesignId | targetCWDesignId | doNotUseWHC | validateOnly |
            | 97360            | 109672           | true        | false        |
        Then the cwdesign-CopyScenario api returns a response status 200
        # Given I am logged in to HDS a/s a Admin
        Then validate the updated amount for the CW design scenario

    ## Test case should do the following:
    ##  Get the current upgrade cost for the design
    ##  Find the product on the Product editor, and add change the misc. cost
    ## Run the upgrade costs api for the above product
    ## Get the new upgrade cost for the design. It should be recalculated.

    # UATDMH, subscriber Taylor Morrison Raleigh
    # Buyer: ANGIE LUTHERTEST, design: AutoTest_UpgCosts
    # Product with upgrade costs: ARCHAIA 12" x 24" - MATTE, color ATLAS GREY, ERPID 10573933, DPC: EA361269-399E-EB11-AFCB-0050568014E3
    @copyCWSce @wip
    Scenario Outline: API_72_updateCosts_of_the_CW_Scenario_design
        Given I am logged in to HDS as a Admin
        Given get the current upgrade cost for the CW Design Scenario of the buyer with JobId 124741
        When the misc material cost of the product ARCHAIA 12" x 24" on Product Editor page is modified and Saved
        Then the Job_updateCosts API is run to update the cost of CW scenario 124741 with current product cost
        Then the Job_updateCosts api returns a response status 200
        Then validate the recalculated cost of the cw design scenario with JobId 124741

    ##### GET /hds/api/v2/CWDesign/DesignExtras?DesignAreaId=129585
    @api @uatapi @buyer @floorplan @wip
    Scenario Outline: API_73_Get_Design_Extras_for_a_CW_Design_ScenarioID
        Given CWDesign Extras api is called to get the details of a Design_Area <designAreaId>
        Then the CWDesign_designExtras api returns a response status 200 to designAreaId-<designAreaId>
        Examples:
            | designAreaId |
            | 158662       |

    ###/hds/api/v2/CWDesign/DesignExtras
    @api @uatapi @buyer @floorplan @wip
    Scenario Outline: API_74_select_a_DesignExtra_for_a_CW_Design_ScenarioID
        Given CWDesign Extras api is called to <isSelected> a Design_Area for the scenarioID
            | designAreaID | scenarioID | designExtraHistoryID |
            | 158662       | 107663     | 10032                |
        Then the CWDesign_designExtras API returns a response status 200 to designAreaID-<designAreaID>

        Then CWDesign Extras api is called to validate if Design_Area <designAreaID> is <isSelected>ed
            | designAreaID | scenarioID | designExtraHistoryID |
            | 158662       | 107663     | 10032                |
        Examples:
            | designAreaID | isSelected |
            | 158662       | select     |

    ###/hds/api/v2/CWDesign/DesignExtras
    @api @uatapi @buyer @floorplan @wip
    Scenario Outline: API_75_unselect_a_DesignExtra_for_a_CW_Design_ScenarioID
        Given CWDesign Extras api is called to <isSelected> a Design_Area for the scenarioID
            | designAreaID | scenarioID | designExtraHistoryID |
            | 158662       | 107663     | 10032                |
        Then the CWDesign_designExtras API returns a response status 200 to <designAreaID>

        Then CWDesign Extras api is called to validate if Design_Area <designAreaID> is <isSelected>ed
            | designAreaID | scenarioID | designExtraHistoryID |
            | 158662       | 107663     | 10032                |
        Examples:
            | designAreaID | isSelected |
            | 158662       | unselect   |

    ###/hds/api/v2/CWDesign/DesignExtras
    @api @uatapi @buyer @floorplan @wip
    Scenario Outline: API_76_select_two_DesignExtras_for_a_CW_Design_ScenarioID
        Given CWDesign Extras api is called to <isSelected> Design_Areas for the scenarioID
            | designAreaID | scenarioID | designExtraHistoryID | designExtraHistoryID_2 |
            | 158662       | 107663     | 10032                | 10033                  |
        Then the CWDesign_designExtras API returns a response status 200 to <designAreaID>

        Then CWDesign Extras api is called to validate if Design_Area <designAreaID> is <isSelected>ed
            | designAreaID | scenarioID | designExtraHistoryID |
            | 158662       | 107663     | 10032                |
        Examples:
            | designAreaID | isSelected |
            | 158662       | select     |

    @api @wip
    Scenario Outline: API_77_Get_the_Adjustments_applied_to_a_CW_Design
        Given CWDesign_adjustments api is called to get the Adjustments applied to a Design_Id <designId>
        Then the CWdesign_adjustments api returns a response status 200
        Examples:
            | designId |
            | 96087    |

    @api @wip
    Scenario Outline: API_78_Get_the_Adjustments_applied_to_a_Flooring_Design
        Given FlooringDesign_adjustments api is called to get the Adjustments applied to a Design_Id <designId>
        Then the FlooringDesign_adjustments api returns a response status 200
        Examples:
            | designId |
            | 379531   |
            | 427955   |

    #### adjustmentId is not passed for new an new adjustment --- thats why 0
    @api @wip
    Scenario Outline: API_79_apply_Adjustment_to_a_room_of_a_Flooring_Design
        Given FlooringDesign_adjustment api is called to add a new Adjustment to the room <roomGrid> of a Flooring_Design <designId>
        Then the FlooringDesign_adjustment api returns a response status 200
        Examples:
            | designId | roomGrid | externalProductId                    | adjustmentId |
            | 427955   | RM095258 | 9FC70369-399E-EB11-AFCB-0050568014E3 | 0            |

    # #externalProductId
    @japiV2 @wip
    # Post /hds/api/v2/flooringdesign/adjustment
    Scenario Outline: API_80_Modify_an_adjustment_of_a_Room_in_the_flooring_Design
        Given FlooringDesign_adjustment api is called to modify an Adjustment <adjustmentId> to a room <roomGrid> of a Flooring_Design <designId>
        Then the flooringdesign-adjustment api returns a response status 200 for designId-<designId>
        Examples:
            | designId | roomGrid | externalProductId                    | adjustmentId |
            | 427955   | RM095258 | 9FC70369-399E-EB11-AFCB-0050568014E3 | 48401        |

    ### Delete /hds/api/v2/flooringdesign/adjustments?designId=77D790F18-xxx&roomGRID=927417&adjustmentId=bd4d6179-xxx
    @japiV2 @wip1
    Scenario Outline: API_81_Delete_flooring_design_adjustment
        Given an adjustment of a room is deleted using flooringDesign-adjustment api
            | designId | adjustmentId | roomGRID |
            | 427955   | 49204        | RM095258 |
        Then delete-flooringdesign-adjustment api returns a response status 200
        Then validate the adjustment <adjustmentId> is deleted from FlooringDesign_adjustments list for the Design_Id <designId>
        Examples:
            | designId | adjustmentId |
            | 427955   | 49204       |