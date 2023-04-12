@test
Feature: HDS API Test-Suite
    Feature Description "API tests"
    # #auth TOKEN expire after 30 min on production and QA, run this before any other test

    Background: common community params
        Given initialize common params for api tests
            | builderReferenceNumber | builderRegionReference | communityName                     | builderCommunityReferenceNumber | nonExistingBuilderCommunityRefNum | communityNameFixed         | closedCommunityName        |
            | Taylor Morrison        | NC                     | apiTest TanComm_2023040499 edt_12 | 20230410001                     | 20230410001                       | apiTest TanComm_2023033039 | apiTest TanComm_2023033039 |

    @api @token @wip11
    Scenario Outline: API_01 get autorization token from hds-api
        Given create a new authtoken with Token api
        Then the api response status is success-200

    #Login as HDS Admin When Hds site is launched and admin signs-in
    @api @createCommunity @wip1
    Scenario Outline: API_02_Create a community using hds-api
        Given create a community using hds-api
            | builderReferenceNumber | builderRegionReference | communityName   | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | apiTest TanComm | 20230410001                     |
        Then the api response status is success-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        Then Builder HDS name field is Disabled
        Then validate Community Ready for Buyers Status is set to Not Ready

    #When HDS QA site is opened
    @api @updateCommunity @wip1
    Scenario Outline: API_03_Update an existing community using hds-api
        Given update community name in existing community
            | builderReferenceNumber | builderRegionReference | communityName   | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | apiTest TanComm | 20230410001                     |
        Then the api response status is success-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api

    #Then the unique community is listed in search result

    @api @communityUpdate @wip
    Scenario Outline: API_04_Update a community with non-existing Subscriber
        Given update nonexisting builder Name for a community
            | builderReferenceNumber | builderRegionReference | communityName   | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | apiTest TanComm | 20230410001                     |
        Then the api response status is success-200
    #Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Communities page link under Community Management Menu is clicked
    # Then open new apiTest community created using hds-api

    @api @communityUpdate @wip
    Scenario Outline: API_05_Update a community with non-existing builder Region (NCAA) of Subscriber
        Given update nonexisting builder Region for a community
            | builderReferenceNumber | builderRegionReference | communityName   | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | apiTest TanComm | 20230410001                     |
        Then the api response status is success-200
    # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Communities page link under Community Management Menu is clicked
    # Then open new apiTest community created using hds-api

    #BFP2800212001
    @api @floorPlan @wip11
    Scenario Outline: API_06_Create Floor plan for a community using hds-api
        Given create a floorplan for OPEN community using hds-api
            | builderReferenceNumber | builderRegionReference | planNumber | planName  | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | PNo0410012 | PNm041200 | 1200          | 2023040499                      | BFP041001200                    |
        Then the api response status is success-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Floor Plan Link under Community Management
        Then open the floor plan details page

    @api @floorPlan @wip1
    Scenario Outline: API_07_Modify a Floor plan for a community using hds-api
        Given update floorplan name and Square Footage of a floor plan
            | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | planName         | planNumber | squareFootage | builderFloorplanReferenceNumber |
            | Taylor Morrison        | NC                     | 20230410001                     | PNm041200 edit01 | PNo0404012 | 1200          | BFP040401200                    |
        Then the api response status is success-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Floor Plan Link under Community Management

    @api @floorPlan @wip
    Scenario Outline: API_08_Modify a Floor plan for a community using hds-api
        Given update floorplan name and Square Footage of a floor plan
            | builderReferenceNumber | builderRegionReference | communityName   | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | apiTest TanComm | PNo03301207                     |
        Then the api response status is success-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Floor Plan Link under Community Management

    # closed communitName: apiTest TanComm_2023040333 edt_88
    @api @floorPlan @wip1
    Scenario Outline: API_09_Attempt to create a floorplan to a closed community
        Given create a floorplan for CLOSED community using hds-api
            | builderReferenceNumber | builderRegionReference | builderFloorplanReferenceNumber | planName  | planNumber | squareFootage | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | BFP040031200                    | PNm041200 | PNo0404012 | 1600          | 2023040333                      |
        Then the api response status is success-200

    # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Communities page link under Community Management Menu is clicked
    # Then open new apiTest community created using hds-api
    # And User clicks on Floor Plan Link under Community Management

    #Endpoint is run with incorrect community BRN
    @api @floorPlan @wip1
    Scenario Outline: API_10_Attempt to create a floorplan to a non-existing community
        Given create a floorplan for NonExisting community using hds-api
            | builderReferenceNumber | builderRegionReference | builderFloorplanReferenceNumber | planName  | planNumber | squareFootage | builderCommunityReferenceNumber |
            | Taylor Morrison        | NC                     | BFP040031200                    | PNm041200 | PNo0003012 | 1000          | Test2000000222                  |
        Then the api response status is success-200
    #Lot api
    #Create a lot #lotNumber: LNxx : xx will be replaced dynamically LN23040402`
    @api @lot @wip1
    Scenario Outline: API_11_create a homesite Lot
        Given make a request to lot api to create a lot for a community with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023033039                      | apiTest TanComm_2023033039 |
        Then the api response status is success-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Homesite Link under Community Management
        Then click the Homesite edit button to validate lot details

    # Attempt to create a lot to a closed community
    @api @lot @wip1
    Scenario Outline: API_12_create a homesite Lot for a closed community
        Given make a request to lot api to create a lot for a community with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023040333                      | apiTest TanComm_2023040333 edt_88 |
        Then the api response status is success-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
    # And User clicks on Homesite Link under Community Management
    # Then click the Homesite edit button to validate lot details


    # Attempt to create a lot in a non-existing community
    @api @lot @wip1
    Scenario Outline: API_13_create a homesite Lot for a NON-Existing community
        Given make a request to lot api to create a lot for a community with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023033039                      | apiTest Comm_NONExixsting009 |
        Then the api response status is success-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
    # And User clicks on Homesite Link under Community Management
    # Then click the Homesite edit button to validate lot details

    #edit a lot address # LRNxx + Date + randomNo = LRN2023041376
    @api @lot @wip1
    Scenario Outline: API_14_modify address of a homesite Lot
        Given make a request to lot api to modify address of the lot with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              |
            | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | 2023033039                      | apiTest TanComm_2023033039 |
        Then the api response status is success-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Communities page link under Community Management Menu is clicked
        Then open new apiTest community created using hds-api
        And User clicks on Homesite Link under Community Management
        Then click the Homesite edit button to validate lot details

    @api @lot @wip1
    # Update a lot (fail) -  Endpoint is run with the same lot#, different lotBRN
    Scenario Outline: API_15_modify lot with the same lot number and different lotBRN
        Given make a request to lot api to modify LotBRN of the lot with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber    | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              |
            | Taylor Morrison        | NC                     | LN2023040524 | HOMEBUYER_SPEC     | LRN2023040500             | true   | 2023033039                      | apiTest TanComm_2023033039 |
        Then the api response status is success-200
    # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Communities page link under Community Management Menu is clicked
    # Then open new apiTest community created using hds-api
    # And User clicks on Homesite Link under Community Management
    # Then click the Homesite edit button to validate lot details

    @api @lot @wip1
    # Update a lot (fail) -  Endpoint is run with the same lot#, different lotBRN
    Scenario Outline: API_16_modify lot with the same lot number and different lotBRN
        Given make a request to lot api to modify LotBRN of the lot with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber    | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              |
            | Taylor Morrison        | NC                     | LN2023040524 | HOMEBUYER_SPEC     | LRN2023040500             | true   | 2023033000000                   | apiTest TanComm_2023033039 |
        Then the api response status is success-200


    @api @lot 
    # Update a lot (fail) -  Endpoint is run with the same lot#, different lotBRN
    Scenario Outline: API_16_remove a floorplan from the lot
        Given make a request to lot api to modify LotBRN of the lot with given attributes
            | builderReferenceNumber | builderRegionReference | lotNumber    | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName              | planNumber |
            | Taylor Morrison        | NC                     | LN2023040524 | HOMEBUYER_SPEC     | LRN2023040500             | true   | 2023033000000                   | apiTest TanComm_2023033039 | ""         |
        Then the api response status is success-200

# Create a buyer on a floorplan using only one Floorplan BRN	expected: New buyer is created
# Precondition: Community Ready is set to Yes. The floorplan is set with only one floorplan BRN
# Scenario Outline:  Create a buyer on a floorplan using only one Floorplan BRN
# Create a buyer on a floorplan
# Remove a floorplan from the lot