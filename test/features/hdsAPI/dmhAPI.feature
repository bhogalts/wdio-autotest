@test
Feature: HDS API: dmh api scenarios
    Feature Description "HDS API test scenarios DMH"

    #auth TOKEN expire after 30 min on production and QA, run this before any other test
    @api @dmh @wip
    Scenario Outline: DMHAPI_01 Token api-get autorization token from hds-api
        Given validate and create access token with Token api
        Then the token api returns a success status-200

    # # lifestyle/options 1- Endpoint does not return error 2- Lifestyle options are displayed on the HDS page
    # # 1. Have a new buyer who does not have any lifestyle options
    # # 2. Run the endpoint lifestyle\options
    # # 3. Verify that the LSO are displayed
    # # 4. Create a LSO quote"
    Scenario Outline: DMHAPI_02 Send Lifestyle options to new buyer
        #     ##Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
        #     Given create a community using hds-api
        #         | builderReferenceNumber | builderRegionReference | communityName | builderCommunityReferenceNumber |
        #         | Taylor Morrison        | NC                     | Comm DMHapi   | CRN                             |
        #     Then the community api returns a success status-200
        #     Given I am logged in to HDS as a Admin
        #     Given HDS Home page is displayed
        #     When Communities page link under Community Management Menu is clicked
        #     Then open new apitest community created using hds-api
        #     Then Builder HDS name field is Disabled
        #     Then validate Community Ready for Buyers Status is set to Not Ready
        #     Then set community Ready for Buyers Status yes
        #     #create a floorplan
        #     Given create a floorplan for OPEN community using hds-api
        #         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
        #         | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
        #     Then the floorplan api returns a success status-200
        #     # create a lot
        #     Given create a lot for the community with given attributes using api
        #         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
        #         | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
        #     Then the lot api returns a success status-200
        #     # create a buyer
        #     Given create a buyer on a floorplan BRN with given attributes
        #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
        #         | Taylor Morrison        | NC                     | CRN                             | LRN2023051643             | BFP20230516404                  | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
        #     Then the buyer api returns a success status-200
        #     # # Given I am logged in to HDS as a Admin
        #     # Given HDS Home page is displayed
        #     # When Buyers page link under Design Center Menu is clicked
        #     # When search the buyer using 'Comm DMHapi' community dropdown list
        #     # Then Open the Buyer page to validate the details
        ###CRN2023062727 LOT_GRDID: 222547
        #create Lifestyle options to new buyer -- LOT_GRDID manual entry
        Given Create a lifestyle option for the buyer using api
            | LOT_GRDID | quantity | itemNumber | itemName                           | transactionDate     | deposit | buyerPrice | serviceBalance | categoryName | categoryGroupName | tag  | roomGrid | isUpgrade | componentName |
            | 222547    | 1        | DMHITFC999 | TanChrome Finish - Omega Woodhurst | 2023-06-12 16:12:05 | 0.0     | 0          | 0.0            | Plumbing     | Bath Faucets      | null | 109      | false     | TanCat        |
        Then the lifestyle_options api returns a success status-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'CRN2023062727' community dropdown list
        When Open the Buyer page to validate the details
        When Lifestyle Options Link under Buyers in Design Center is clicked
        Then LS option details are visible on Option Selector page
        When Create Quote button is clicked in Options List page
        Then A quote should be successfully created for Lifestyle Options
        Then 'create Quote alert message for lifestyle options' disappears on Option Selecton page


    # "1. Use buyer from line2.
    # 2. Run the endpoint with updated cost and quantity for the exiting option
    # 3. Verify in the UI that a red bar message is displayed upon opening the buyer (message indicates that new LSO are added)
    # 4. Verify that the esisting LSO are updated"
    Scenario Outline: DMHAPI_03 Send and update Lifestyle options
        #modify Lifestyle options of new buyer
        Given Create a lifestyle option for the buyer using api
            | LOT_GRDID | quantity | itemNumber | itemName                          | transactionDate     | deposit | buyerPrice | serviceBalance | categoryName | categoryGroupName | tag  | roomGrid | isUpgrade | componentName |
            | 222547    | 2        | DMHITFC888 | TanChrome Finish - Gama Woodhurst | 2023-06-12 16:12:05 | 0.0     | 2          | 0.0            | Plumbing     | Sink Faucets      | null | 109      | false     | TanCat        |
        Then the lifestyle_options api returns a success status-200
        Given I am logged in to HDS as a Admin
        Given HDS Home page is displayed
        When Buyers page link under Design Center Menu is clicked
        When search the buyer using 'CRN2023062727' community dropdown list
        When Open the Buyer page to validate the details
        When Lifestyle Options Link under Buyers in Design Center is clicked
        Then LS option details are visible on Option Selector page
        When Create Quote button is clicked in Options List page
        Then A quote should be successfully created for Lifestyle Options
        Then 'create Quote alert message for lifestyle options' disappears on Option Selecton page

