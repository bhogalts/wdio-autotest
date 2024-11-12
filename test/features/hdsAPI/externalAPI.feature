Feature: HDS-APIs Integrations Test-Suite
    Feature Description "HDS-APIs for Toll Brothers Subscriber"

    # #auth TOKEN expire after 120 min on production and QA, run this before any other test
    @api @uatapi @buyer @reuseLot @reuseLotFP @wip1
    Scenario Outline: API_01_Token_api-get_autorization_token_from_hds-api
        Given validate and create access token with auth-token api
        Then token api returns a response status 200
        Then initialize common params for api tests
            | builderReferenceNumber | builderRegionReference | communityName             | builderCommunityReferenceNumber | nonExistingBuilderCommunityRefNum | communityNameFixed                | closedCommunityName        | builderFloorplanReferenceNumber |
            | BLD0003                | NVR                    | SA Toll-NVR CRN241011_275 | CRN241011_275                   | 2023000001                        | cocComm apitest_ext CRN241011_275 | apiTest TanComm_2023033039 | BFP241011_716                   |
        Given I am logged in to HDS as a TollAdmin

    ## Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip1
    Scenario Outline: API_04_Create_a_Buyer_with_a_Type__Spec_Home_Buyer_on_a_Floorplan-BRN
        # #create a floorplan
        # Given create a floorplan for the community using hds-api
        #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #     | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN240209_134                   | BFP                             |
        # Then floorplans api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | BLD0003                | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240209_134                   |
        Then lots api returns a response status 200
        # create a buyer
        Given create a buyer on the lot and floorplan with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type            |
            | BLD0003                | NVR                    | CRN240209_134                   | LRN_stored_value          | BFP_stored_value                | BYR                         | xx byr24  | SHB      |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home Buyer |
        Then buyers api returns a response status 200
    # ##Given I am logged in to HDS as a TollAdmin
    # Given HDS Home page is displayed
    # When Buyers page link under Design Center Menu is clicked
    # When search the buyer using 'Comm apitest' community dropdown list
    # Then Open the Buyer page to validate the details
    # Then validate buyer type on the buyer details page


    ## Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip
    Scenario Outline: API_05_Modify_a_Buyer_From_Spec_Home_Buyer_to_Spec_Home
        # update a buyer
        Given call buyer api to update buyer_name, address, buyer_type and base_price
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      | basePrice |
            | BLD0003                | NVR                    | CRN240208_205                   | LRN240208_564             | BFP240208_59                    | BYR240208_60                | xxman SP  | Byr24    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home | 50504     |
        Then buyers api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'testing' community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page

    @api @uatapi @buyer @buyerOneFpBRN @wip
    Scenario Outline: API_06_Modify_a_Buyer_From_Spec_Home_Buyer_to_Spec_Home
        # update a buyer
        Given call buyer api to update buyer_name, address, buyer_type and base_price
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type            | basePrice |
            | BLD0003                | NVR                    | CRN240208_205                   | LRN240208_564             | BFP240208_59                    | BYR240208_60                | xxson     | ByrSHB   |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home Buyer | 50504     |
        Then buyers api returns a response status 200
    # ##Given I am logged in to HDS as a TollAdmin
    # Given HDS Home page is displayed
    # When Buyers page link under Design Center Menu is clicked
    # When search the buyer using 'Comm apitest' community dropdown list
    # Then Open the Buyer page to validate the details
    # Then validate buyer type on the buyer details page

    ## Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
    @api @uatapi @buyer @buyerOneFpBRN @wip
    Scenario Outline: API_07_Create_a_Buyer_with_a_Type__Spec_Home_on_a_HOMEBUYER_SPEC_lot
        # #create a floorplan
        # Given create a floorplan for the community using hds-api
        #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #     | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN240205_451                   | BFP                             |
        # Then floorplans api returns a response status 200

        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | BLD0003                | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240205_451                   | SA Toll-NVR CRN241011_275 |
        Then lots api returns a response status 200
        # create a buyer
        Given create a buyer on the lot and floorplan with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | BLD0003                | NVR                    | CRN240205_451                   | LRN_stored_value          | BFP_stored_value                | BYR                         | xxbyr     | ByrSH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then buyers api returns a response status 200
    # ##Given I am logged in to HDS as a TollAdmin
    # Given HDS Home page is displayed
    # When Buyers page link under Design Center Menu is clicked
    # When search the buyer using 'Comm apitest' community dropdown list
    # Then Open the Buyer page to validate the details
    # Then validate buyer type on the buyer details page

    @api @uatapi @buyer @buyerOneFpBRN @wip
    Scenario Outline: API_08_Modify_a_Buyer_from_Spec_Home_to_Spec_Home_Buyer
        # update a buyer
        Given call buyer api to update buyer_name, address, buyer_type and base_price
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type            | basePrice |
            | BLD0003                | NVR                    | CRN240208_205                   | LRN240208_564             | BFP240208_59                    | BYR240208_60                | xxson     | ByrSHB   |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home Buyer | 50503     |
        Then buyers api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page

    @api @uatapi @buyer @buyerOneFpBRN @wip
    Scenario Outline: API_09_Modify_a_Buyer_from_Spec_Home_Buyer_to_Spec_Home
        # update a buyer
        Given call buyer api to update buyer_name, address, buyer_type and base_price
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       | basePrice |
            | BLD0003                | NVR                    | CRN240208_205                   | LRN240208_564             | BFP240208_59                    | BYR240208_60                | xxson     | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home | 50502     |
        Then buyers api returns a response status 200
        # ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page

    ### "Precondition: new buyer who has no design or quote created
    ### Updates buyer name and address, buyer type
    @api @uatapi @buyer @wip
    Scenario Outline: API_10_buyer_api_to_update_a_buyer_name_address_and_buyer_type_to_Model_Home
        Given call buyer api to update buyer_name, address, buyer_type and base_price
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       | basePrice |
            | BLD0003                | NVR                    | CRN240208_205                   | LRN240208_564             | BFP240208_59                    | BYR240208_60                | xxson     | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home | 50501     |
        Then buyers api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using apitest community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page

    # # FP1 -- BFP241011_330
    # # FP2 -- BFP241011_739
    # # FP3 -- BFP241011_29
    # # # Create a buyer on a floorplan having multiple BRN Floorplan BRN expected: New buyer is created
    # @api @uatapi @buyer @buyermultipleFpBRN @wip
    # Scenario Outline: API_11_Create_a_Spec_Home_buyer_on_a_floorplan_using_multiple_Floorplan_BRNs
    #     # #create a floorplan
    #     # Given create a floorplan for OPEN community using hds-api
    #     #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #     #     | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
    #     # Then floorplans api returns a response status 200

    #     # #create a floorplan
    #     # Given create another floorplan for the community with given attributes
    #     #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #     #     | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
    #     # Then floorplans api returns a response status 200

    #     # # create a lot
    #     Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
    #         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName   |
    #         | BLD0003                | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | apiTest TanComm |
    #     Then lots api returns a response status 200
    #     # # create a floorplan - third
    #     # Given create third floorplan for the community with given attributes
    #     #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #     #     | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
    #     # Then floorplans api returns a response status 200

    #     # create a buyer
    #     Given create a buyer on the lot and floorplan BRN with given attributes
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type            |
    #         | BLD0003                | NVR                    | CRN241011_275                   | LRN                       | BFP                             | BYR                         | xxapi     | ByrSHB   |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home Buyer |
    #     Then buyers api returns a response status 200
    #     ##Given I am logged in to HDS as a TollAdmin
    #     Given HDS Home page is displayed
    #     When Buyers page link under Design Center Menu is clicked
    #     When search the buyer using 'Comm apitest' community dropdown list
    #     Then Open the Buyer details page and floorplan BRN

    # #Precondition: The lot has a floorplan assigned, as it has been used by a job which was cancelled.
    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_12_Remove_a_floorplan_from_the_lot-Cancel_a_buyer_of_a_community
        # # create a floorplan
        # Given create a floorplan for OPEN community using hds-api
        #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #     | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        # Then floorplans api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | BLD0003                | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then lots api returns a response status 200
        # # create a buyer
        # Given create a buyer on the lot and floorplan BRN with given attributes
        #     | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
        #     | BLD0003                | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        # Then buyers api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | BLD0003                | NVR                    | CRN                             | CRN             | LRN                       | BFP241011_450                   | BYR                         | false  | Fnxx      | ByrSP    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then buyers api returns a response status 200

    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_13_Create_a_new_buyer_on_a_lot_that_was_assigned_to_a_cancelled_job
        # create a floorplan  BFP241011_959
        # Given create a floorplan for OPEN community using hds-api
        #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #     | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        # Then floorplans api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | BLD0003                | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then lots api returns a response status 200
        # create a buyer
        Given create a buyer on the lot and floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0003                | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then buyers api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | BLD0003                | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | ByrSH    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then buyers api returns a response status 200
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0003                | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then buyers api returns a response status 200

    @api @uatapi @buyer @reuseLot @wip
    Scenario Outline: API_14_Update_buyer_info_created_on_a_reused_lot_with_same_floorplan_and_use_the_lot_from_the_cancelled_job
        # create a floorplan BFP241011_330
        # Given create a floorplan for OPEN community using hds-api
        #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #     | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        # Then floorplans api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | BLD0003                | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             |
        Then lots api returns a response status 200
        # create a buyer
        Given create a buyer on the lot and floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0003                | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then buyers api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | BLD0003                | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | ByrSH    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then buyers api returns a response status 200

        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0003                | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then buyers api returns a response status 200

    @api @uatapi @buyer @reuseLotFP @wip
    Scenario Outline: API_15_Update_buyer_info_created_on_a_reused_lot_with_new_floorplan_and_use_the_lot_from_the_cancelled_job
        #create a floorplan BFP241011_288
        # Given create a floorplan for OPEN community using hds-api
        #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #     | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN240515_305                   | BFP                             |
        # Then floorplans api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | BLD0003                | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240207_837                   | SA Toll-NVR CRN241011_275 |
        Then lots api returns a response status 200
        # create a buyer
        Given create a buyer on the lot and floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0003                | NVR                    | CRN                             | LRN                       | BFP241011_330                   | BYR                         | xxapi     | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then buyers api returns a response status 200
        # Cancel a buyer
        Given call buyer api to Cancel a buyer
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | CommunityRefNum | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | active | firstName | lastName | address | designCompleteByDate     | salesContractDate        | type      |
            | BLD0003                | NVR                    | CRN                             | CRN             | LRN                       | BFP                             | BYR                         | false  | Fnxx      | ByrSH    | code    | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then buyers api returns a response status 200
        #create a floorplan BFP241011_288
        # Given create a floorplan for OPEN community using hds-api
        #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #     | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        # Then floorplans api returns a response status 200
        # create a buyer
        Given call buyer api to create a buyer on a floorplan reuse_floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0003                | NVR                    | CRN                             | LRN                       | BFP241011_288                   | BYR                         | xxapi     | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then buyers api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
        Then validate buyer type on the buyer details page

    @api @uatapi @buyer @buyerOnActiveLot @wip
    Scenario Outline: API_16_Attempt_to_create_a_new_buyer_on_a_lot_assigned_to_an_active_job
        # #create a floorplan
        # Given create a floorplan for OPEN community using hds-api
        #     | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #     | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN                             | BFP                             |
        # Then floorplans api returns a response status 200
        # create a lot
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | BLD0003                | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP                             | SA Toll-NVR CRN241011_275 |
        Then lots api returns a response status 200
        # create a buyer
        Given create a buyer on the lot and floorplan BRN with given attributes
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0003                | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | BYRMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then buyers api returns a response status 200

        Given create a new buyer on a lot assigned to an active job
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0003                | NVR                    | CRN                             | LRN                       | BFP                             | BYR                         | xxapi     | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then buyers api returns a response status 500

    # Nvr toll brothers
    @api @uatapi @buyer @buyerNotReady @wip
    Scenario Outline: API_17_Attempt_to_create_a_buyer_on_community_not_ready_for_buyers
        # create a buyer
        Given create a buyer on a floorplan BRN with Community Not Ready for Buyers
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | BLD0003                | NVR                    | CRN240205_483                   | LRN240205_505             | FBRN20240001                    | BYR123123123                | xxapi     | ByrSH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then buyers api returns a response status 500

    #NON existing CRN used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing community
    @api @uatapi @buyer @wip
    Scenario Outline: API_18_Create_a_buyer_on_a_floorplan_with_Non-existing_Community
        Given call buyer api to create a buyer on a non-existing community
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0003                | NVR                    | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then buyers api returns a response status 500

    #NON existing LOT used
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing lot
    @api @uatapi @buyer @wip
    Scenario Outline: API_19_Create_a_buyer_on_a_floorplan_with_Non-existing_Lot
        Given call buyer api to create a buyer on a non-existing Lot
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0003                | NVR                    | 2023033000000                   | LRN2023041562             | BFP041501200edt103              | BYR2023040131               | Autoxx    | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then buyers api returns a response status 500

    ## NON-existing Floorplan
    ####| CRN2023033000 | LRN2023041562 | BFP041501200edt103 | BYR2023040131
    ## Attempt to create a buyer in a non-existing Floorplan
    @api @uatapi @buyer @wip
    Scenario Outline: API_20_Create_a_buyer_on_a_floorplan_with_Non-existing_floorplan
        Given call buyer api to create a buyer on a non-existing floorplan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
            | BLD0003                | NVR                    | CRN2023081629                   | LRN2023081688             | NONExistFP00edt000              | BYR2023040131               | Autoxx    | ByrMH    |         | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Model Home |
        Then buyers api returns a response status 500

    # #When HDS QA site is opened
    # @api @uatapi @floorplan @wip
    # Scenario Outline: API_21_Modify_a_Floorplan_for_a_community_using_hds-api
    #     # Scenario Outline: API_06_Create Floorplan for a community using hds-api
    #     Given create a floorplan for OPEN community using hds-api
    #         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #         | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN240207_837                   | BFP                             |
    #     Then floorplans api returns a response status 200

    #     # Scenario Outline: API_07_Modify_Floorplan_name_and_Square_Footage_of_a_floorplan
    #     Given update floorplan name and Square Footage of a floorplan
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | planName         | planNumber | squareFootage | builderFloorplanReferenceNumber |
    #         | BLD0003                | NVR                    | CRN240207_837                   | PNm041200 edit01 | PNo0404012 | 1200          | BFP240207_887                   |
    #     Then floorplans api returns a response status 200

    #     Given HDS Home page is displayed
    #     When Communities page link under Community Management Menu is clicked
    #     Then open new apiTest community created using hds-api
    #     And User clicks on Floor Plans link under Community Management

    # @api @uatapi @floorplan
    # Scenario Outline: API_22_Add_a_new_BRN_to_an_existing_floorplan
    #     # Scenario Outline: API_06_Create Floorplan for a community using hds-api
    #     Given create a floorplan for OPEN community using hds-api
    #         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #         | BLD0003                | NVR                    | FP         | PN       | 1200          | CRN240206_416                   | BFP                             |
    #     Then floorplans api returns a response status 200

    # # Scenario Outline: API_08_Add a new BRN to an existing floorplan
    # Given Add a new builderFloorplanReferenceNumber BRN to an existing floorplan
    #     | builderReferenceNumber | builderRegionReference | planNumber | planName  | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #     | BLD0003                | NVR                    | PNo0410014 | PNm041400 | 1400          | CRN240206_416                   | BFP050201400                    |
    # Then floorplans api returns a response status 200
    # ##Given I am logged in to HDS as a TollAdmin
    # Given HDS Home page is displayed
    # When Communities page link under Community Management Menu is clicked
    # Then open new apiTest community created using hds-api
    # And User clicks on Floor Plans link under Community Management

    # Verify buyer selections	Data returned for the selected LOD. All upgrade amounts matching
    # Precondition: The job has selections for Flooring, CW and LSO Endpoint is run for each of the 5 LODs

    #Create a lot #lotNumber: LNxx : xx will be replaced dynamically LN23040402`
    @api @uatapi @lot @apiCreate
    Scenario Outline: API_23_create_a_homesite_Lot_with_CommunityLotType_as_HOMEBUYER_SPEC
        Given create a lot for the community with communityLotType as HOMEBUYER_SPEC
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | BLD0003                | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | CRN240207_837                   |
        Then lots api returns a response status 200

    #edit a lot address # LRNxx + Date + randomNo = LRN2023041376
    @api @uatapi @lot
    Scenario Outline: API_24_modify_address_of_a_homesite_Lot
        Given make a request to lot api to modify address of the lot with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber |
            | BLD0003                | NVR                    | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023033039                      |
        Then lots api returns a response status 200
        ##Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Homesite Link under Community Management
        Then click the Homesite edit button to validate lot details

    # enums FULL_SUMMARY("FULL_SUMMARY", 1), SUMMARY_BY_TYPE("SUMMARY_BY_TYPE", 2),
    # SUMMARY_BY_TYPE_DETAIL("SUMMARY_BY_TYPE_DETAIL", 3), PRODUCT_DETAIL("PRODUCT_DETAIL", 4), ROOM_INFO("ROOM_INFO", 5);
    ## for integration api - PRODUCT_DETAIL("PRODUCT_DETAIL", 4), ROOM_INFO("ROOM_INFO", 5) - alphanumeric application
    @api @uatapi @selections @wip
    Scenario Outline: API_25_Get_buyer_Selections_details_of_a_Lot_with_FULL_SUMMARY_LOD(1)
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD      |
            | BLD0003                | NVL                    | 65260000                        | 65260418                  | 1   | true              | FULL_SUMMARY |
        Then selections api returns a response status 200
    # Then validate all upgrade amounts matching

    @api @uatapi @selections @wip
    Scenario Outline: API_26_Get_buyer_Selections_details_of_a_Lot_with_SUMMARY_BY_TYPE_LOD(2)
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD         |
            | BLD0003                | NVL                    | 65260000                        | 65260418                  | 2   | true              | SUMMARY_BY_TYPE |
        Then selections api returns a response status 200

    @api @uatapi @selections @wip
    Scenario Outline: API_27_Get_buyer_Selections_details_of_a_Lot_with_SUMMARY_BY_TYPE_DETAIL_LOD(3)
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD                |
            | BLD0003                | NVL                    | 65260000                        | 65260418                  | 3   | true              | SUMMARY_BY_TYPE_DETAIL |
        Then selections api returns a response status 200

    @api @uatapi @selections @wip
    Scenario Outline: API_28_Get_buyer_Selections_details_of_a_Lot_with_ROOM_INFO_LOD(5)
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD   |
            | BLD0003                | NVL                    | 65260000                        | 65260418                  | 5   | true              | ROOM_INFO |
        Then selections api returns a response status 200

    @api @uatapi @selections @wip
    Scenario Outline: API_29_Get_buyer_Selections_details_of_a_Lot_with_PRODUCT_DETAIL_LOD(4)
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD        |
            | BLD0003                | NVR                    | 77800000                        | L-221238                  | 4   | true              | PRODUCT_DETAIL |
        Then selections api returns a response status 200

    @api @uatapi @selections @wip
    Scenario Outline: API_30_Get_buyer_Selections_details_of_a_Lot_with_PRODUCT_DETAIL_LOD(4)_And_Partial_Upgrade_Enabled
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD        |
            | BLD0003                | NVR                    | 77800000                        | L-221236                  | 4   | true              | PRODUCT_DETAIL |
        Then selections api returns a response status 200

    @api @uatapi @selections @wip
    Scenario Outline: API_31_Get_buyer_Selections_details_of_a_Lot_with_ROOM_INFO_LOD(5)_And_Partial_Upgrade_Enabled_for_the_Community
        Given get buyer selections data returned for the selected LOD
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | lod | partialSelections | UAT_LOD   |
            | BLD0003                | NVR                    | 77800000                        | L-221261                  | 5   | true              | ROOM_INFO |
        Then selections api returns a response status 200

    @api @uatapi @communityUpdate @wip
    Scenario Outline: API_32_Change_buyer_floorplan_with_buyer_having_a_design_or_quote
        Given call buyer api to update a buyer name, address and buyer_type having a design
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type      |
            | BLD0003                | NVR                    | CRN240207_837                   | LRN240207_113             | BFP240207_645                   | BYR240207_8                 | Fnxx      | ByrSH    | code    | true   | 2024-12-01T15:50:38.567Z | 2024-12-01T15:50:38.567Z | Spec Home |
        Then buyers api returns a response status 200
        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'Comm apitest' community dropdown list
        Then Open the Buyer page to validate the details
    # When open Flooring Design Scenario list page of the Buyer
    # Then click on Print Preliminary Quote button

    # closed communitName: apiTest TanComm_2023040333 edt_88
    @api @uatapi @floorPlan @wip
    Scenario Outline: API_33_Attempt_to_create_a_floorplan_to_a_closed_community
        Given create a floorplan for CLOSED community using hds-api
            | builderReferenceNumber | builderRegionReference | builderFloorplanReferenceNumber | planName | planNumber | squareFootage | builderCommunityReferenceNumber |
            | BLD0003                | NVR                    | BFP                             | PN       | FP         | 1600          | 2023040333                      |
        Then floorplans api returns a response status 200

    ## Create a community in Taylor Morrison - NC subscriber - Expected 403 Forbiddon error
    @api @uatapi @community @wip
    Scenario Outline: API_Attempt_to_create_a_community_for_Taylor_Morrison_NC_subscriber
        Given create a community using hds-api for Taylor Morrison - NC subscriber
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | BLD0001                | NC                     | Comm apitest  | CRN                             |
        Then Communities api returns a response status 403

    @api @uatapi @Community @updateCommunity @wip
    Scenario Outline: API_Create_a_community_and_Modify_Community-name
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | BLD0003                | NVR                    | Comm apitest  | CRN                             |
        Then Communities api returns a response status 200

        Given I am logged in to HDS as a TollAdmin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apitest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready
        Then set community Ready for Buyers Status yes and save

        Given update community name of an existing community using the api
            | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
            | BLD0003                | NVR                    | Comm apitest  | CRN2023052423                   |
        Then the Communities API returns response status 200 to update a community
# # ##Given I am logged in to HDS as a TollAdmin
# Given HDS Home page is displayed
# When Communities page link under Community Management Menu is clicked
# Then open updated community details page
