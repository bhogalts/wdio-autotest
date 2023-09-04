@test
Feature: HDS API Test Suite for DMH
    Feature Description "HDS API scenarios for DMH"

    #auth TOKEN expire after 30 min on production and QA, run this before any other test
    @api @dmh @wip @wip1
    Scenario Outline: DMHAPI_01 Token api-get autorization token from hds-api
        Given validate and create access token with Token api
        Then the token api returns a response status 200

    # ## lifestyle/options 1- Endpoint does not return error 2- Lifestyle options are displayed on the HDS page
    # ## Have a new buyer who does not have any lifestyle options- # ## 2. Run the endpoint lifestyle\options # ## 3. Verify that the LSO are displayed # ## 4. Create a LSO quote"
    # ##lifestyle\options
    # @community @wip
    # Scenario Outline: DMHAPI_02 Send Lifestyle options to new buyer
    #     #     ##Create a buyer on a floorplan using only one Floorplan BRN expected: New buyer is created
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

    #     #create a floorplan
    #     Given create a floorplan for OPEN community using hds-api
    #         | builderReferenceNumber | builderRegionReference | planNumber | planName | squareFootage | builderCommunityReferenceNumber | builderFloorplanReferenceNumber |
    #         | Taylor Morrison        | NC                     | PNo        | PNm      | 1200          | CRN                             | BFP                             |
    #     Then the floorplan api returns a response status 200
    #     # create a lot
    #     Given create a lot for the community with given attributes using api
    #         | builderReferenceNumber | builderRegionReference | lotNumber | communityLotTypeId | builderLotReferenceNumber | active | builderCommunityReferenceNumber | communityName                     |
    #         | Taylor Morrison        | NC                     | LNxx      | HOMEBUYER_SPEC     | LRNxx                     | true   | BFP20230420652                  | apiTest TanComm_2023033086 edt_96 |
    #     Then the lot api returns a response status 200
    #     # create a buyer
    #     Given create a buyer on a floorplan BRN with given attributes
    #         | builderReferenceNumber | builderRegionReference | builderCommunityReferenceNumber | builderLotReferenceNumber | builderFloorplanReferenceNumber | builderBuyerReferenceNumber | firstName | lastName | address | active | designCompleteByDate     | salesContractDate        | type       |
    #         | Taylor Morrison        | NC                     | CRN                             | LRN2023051643             | BFP20230516404                  | BYR                         | xxapi     | Byrauto  |         | true   | 2023-12-01T15:50:38.567Z | 2023-12-01T15:50:38.567Z | Model Home |
    #     Then the buyer api returns a response status 200
    #     # Given I am logged in to HDS as a Admin
    #     Given HDS Home page is displayed
    #     When Buyers page link under Design Center Menu is clicked
    #     When search the buyer using 'Comm DMHapi' community dropdown list
    #     Then Open the Buyer page to validate the details


    ###CRN2023062727 LOT_GRID: 222547, 180505
    #create Lifestyle options to new buyer -- LOT_GRID manual entry
    # Given Create a lifestyle option for the buyer using api
    #     | LOT_GRID | quantity | itemNumber | itemName                           | transactionDate     | deposit | buyerPrice | serviceBalance | categoryName | categoryGroupName | tag  | roomGrid | isUpgrade | componentName |
    #     | 180505   | 1        | DMHITFC999 | TanChrome Finish - Omega Woodhurst | 2023-06-12 16:12:05 | 0.0     | 0          | 0.0            | Plumbing     | Bath Faucets      | null | 109      | false     | TanCat        |
    # Then the lifestyle_options api returns a response status 200
    # Given I am logged in to HDS as a Admin
    # Given HDS Home page is displayed
    # When Buyers page link under Design Center Menu is clicked
    # When search the buyer using 'CRN2023062727' community dropdown list
    # When Open the Buyer page to validate the details
    # When Lifestyle Options Link under Buyers in Design Center is clicked
    # Then LS option details are visible on Option Selector page
    # When Create Quote button is clicked in Options List page
    # Then A quote should be successfully created for Lifestyle Options
    # Then 'create Quote alert message for lifestyle options' disappears on Option Selecton page

    # # "1. Use buyer from line2.
    # # 2. Run the endpoint with updated cost and quantity for the exiting option
    # # 3. Verify in the UI that a red bar message is displayed upon opening the buyer (message indicates that new LSO are added)
    # # 4. Verify that the esisting LSO are updated"

    # Scenario Outline: DMHAPI_03 Send and update Lifestyle options
    #     #modify Lifestyle options of new buyer
    #     Given Create a lifestyle option for the buyer using api
    #         | LOT_GRID | quantity | itemNumber | itemName                          | transactionDate     | deposit | buyerPrice | serviceBalance | categoryName | categoryGroupName | tag  | roomGrid | isUpgrade | componentName |
    #         | 222547    | 2        | DMHITFC888 | TanChrome Finish - Gama Woodhurst | 2023-06-12 16:12:05 | 0.0     | 2          | 0.0            | Plumbing     | Sink Faucets      | null | 109      | false     | TanCat        |
    #     Then the lifestyle_options api returns a response status 200
    #     Given I am logged in to HDS as a Admin
    #     Given HDS Home page is displayed
    #     When Buyers page link under Design Center Menu is clicked
    #     When search the buyer using 'CRN2023062727' community dropdown list
    #     When Open the Buyer page to validate the details
    #     When Lifestyle Options Link under Buyers in Design Center is clicked
    #     Then LS option details are visible on Option Selector page
    #     When Create Quote button is clicked in Options List page
    #     Then A quote should be successfully created for Lifestyle Options
    #     Then 'create Quote alert message for lifestyle options' disappears on Option Selecton page


    ##Quote/statusupdate
    # # Precondition:
    # # 1. Have a buyer which has only the Flooring service required
    # # 2. Make sure all selections are made to the flooring design, so a quote can be created
    # # Test Steps: Run the endpoint and verify that a flooring quote is created
    ###"Scenario_Ids":[427305, 101793]
    ##The service offering IDs are as follows: Flooring=4; CW=2; Lifestyle Options=1
    ##  | 222610    | Finalized  | 427307       |
    # DMH_Status: Singned
    #"LOT_GRID":"L000806",
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: DMHAPI_04_Create_quote_for_Flooring_service_offering
        Given Create quote for a buyer having 'Flooring' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | 222610   | Singned    | 427307   | 4                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: DMHAPI_05_Create_quote_for_Flooring_service_offering_Set_QouteStatus_Signed
        Given Create quote for a buyer having 'Flooring' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | 222610   | Finalized  | 427307   | 4                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##| 222611    | Finalized  | 101796       |
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: DMHAPI_06_Create_quote_for_CW_service_offering
        Given Create quote for a buyer having 'CW' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | 222611   | Finalized  | 101796   | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    #Create quote for two quotable service offerings
    ##| 222612    | Finalized  | 427305, 101793 |
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: DMHAPI_07_Create_quote_for_CW_And_Flooring_service_offerings
        Given Create quote for a buyer having both 'CW_and_Flooring' service offerings with the given attributes
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | 222612   | Finalized  | 101793      | 427305      | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    # Lifestyle Options=1, designId of flooring is assigned for LSO
    ##Quote/statusupdate
    @api @dmh @wip
    Scenario Outline: DMHAPI_08_Create_quote_for_lifestyle_service_offering
        Given Create quote for a buyer having 'Lifestyle' service offering with the given attributes
            | LOT_GRID | DMH_Status | designId | serviceOfferingId | signedOn   | designerEmail |
            | 222611   | Finalized  | 406424   | 1                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Quote/statusupdate
    #Create quote for two quotable service offerings
    @api @dmh
    Scenario Outline: DMHAPI_09_Create_quote_for_CW_Flooring_And_Lifestyle_Options_service_offerings
        Given Create quote for a buyer having CW_Flooring_LSO service offerings with the given attributes
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | 222612   | Finalized  | 101793      | 406424      | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Create quote for two non-quotable service offerings
    ##Quote/statusupdate
    @api @dmh
    Scenario Outline: DMHAPI_10_Create_quote_for_non_quotable_CW_and_Flooring_service_offerings
        Given Create quote for a buyer having non-qoutable service offerings for 'CW_and_Flooring'
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | 222612   | Finalized  | 101794      | 427306      | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Quote/statusupdate
    #Create quote for quotable Flooring, not quotable CW
    # Run the endpoint for flooring 1 and cw2.
    # Verify that the endpoint returns all errors for CW and does not return errors for flooring
    @api @dmh
    Scenario Outline: DMHAPI_11_Create_quote_for_quotable_Flooring_and_non_quotable_CW_service_offerings
        Given Create quote for a buyer having quotable Flooring and non-qoutable CW service offerings for 'CW_and_Flooring'
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | 222612   | Finalized  | 101793      | 427305      | 2                 | 2023-07-18 |               |
        Then the quote_statusupdate api returns a response status 200

    ##Quote/statusupdate
    @api @dmh
    Scenario Outline: DMHAPI_12_Create_quote_for_quotable_CW_and_non_quotable_Flooring_service_offerings
        Given Create quote for a buyer having quotable CW and non-qoutable Flooring service offerings for 'CW_and_Flooring'
            | LOT_GRID | DMH_Status | designId_CW | designId_Fr | serviceOfferingId | signedOn   | designerEmail |
            | 222612   | Finalized  | 101793      | 427306      | 2                 | 2023-07-18 |               |
        Then the quote-statusupdate api returns a response status 200

    @api @dmh
    #quote/QuotabilityValidation
    Scenario Outline: DMHAPI_13_Valdate_Flooring_Scenario_Quotability_Status
        Given validate quotatbility status for Flooring scenario with given attributes
            | LOT_GRID | designId | serviceOfferingId |
            | 222612   | 101793   | 2                 |
        Then the quote-QuotabilityValidation api returns a response status 200

    @api @dmh
    #quote/QuotabilityValidation
    Scenario Outline: DMHAPI_14_Valdate_CW_Scenario_Quotability_Status
        Given validate quotatbility status for CW scenario with given attributes
            | LOT_GRID | designId | serviceOfferingId |
            | 222612   | 427306   | 2                 |
        Then the quote-QuotabilityValidation api returns a response status 200

    @api @dmh
    #Quote/ServiceOfferings
    Scenario Outline: DMHAPI_15_API_to_return_allowed_service_offerings_for_a_buyer_for_which_quote_can_be_created
        Given Quote_ServiceOfferings api is called to receive service offerings for lot_grid <LOT_GRID> of a buyer for which quote can be created
        Then the Quote-ServiceOfferings api responded with a status of <responseStatus> for <LOT_GRID>
        Examples:
            | LOT_GRID | responseStatus |
            | L000416  | 200            |
            | L222876  | 400            |
            | 222663   | 200            |


    #CWDesign/create
    @api @dmh
    Scenario Outline: DMHAPI_16_Creates_a_new_CW_design_for_an_existing_buyer
        Given Creates a new CW design for an existing buyer using hds api with the given attributes
            | buyerBuilderReferenceNumber | DesignName   |
            | BRN222313                   | CW DSJul1601 |
        Then the CWDesign-create api returns a response status 200

    ##CWDesign/AreaDetails Api --  Returns a list of all areas within a CW design
    ##Precondition: Have a CW design which has standard, optional and alternate areas
    ##designId: 101810 , 96117, 90680
    #{{url}}CWDesign/AreaDetails?designId=96117
    @api @dmh
    Scenario Outline: DMHAPI_17_CWDesign/AreaDetails Api returns a list of all areas within a CW design
        Given CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        Then the CWDesign-AreaDetails api responded with a status of 200 for <designId>
        Examples:
            | designId |
            | 96117    |
            | 101810   |
            | 90680    |

    ##CWDesign/AreaDetails Api --  Returns a list of all areas within a CW design
    ##Precondition: Have a CW design which has standard, optional and alternate areas
    ##designId: 101810 , 96117
    #{{url}}CWDesign/AreaDetails?designId=96117
    @api @dm
    Scenario Outline: DMHAPI_18_CWDesign/AreaDetails Api returns error for non-existing CW design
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
    Scenario Outline: DMHAPI_19_CWArea/OptionalZones Get DTOs - Run for an area with valid DTOs
        Given CWDesign-OptionalZones api is called to get a list of all DTOs for the area <designAreaId>
        Then the CWDesign-OptionalZones api responded with a status of 200 for <designAreaId>
        Examples:
            | designAreaId |
            | 93444        |
            | 93441        |
            | 93445        |

    @api @dmh
    Scenario Outline: DMHAPI_20_CWArea/OptionalZones Get DTOs - Optional area DTOs and mix of available and unavailable DTOs
        Given CWDesign-OptionalZones api is called to get a list of all DTOs for the area <designAreaId>
        Then the CWDesign-OptionalZones api returns a response status 200
        Examples:
            | designAreaId |
            | 93523        |

    @api @dmh
    Scenario Outline: DMHAPI_21_CWArea/OptionalZones Get DTOs - Alternate area DTOs DTOs
        Given CWDesign-OptionalZones api is called to get a list of Alternate area DTOs for the area <designAreaId>
        Then the CWDesign-OptionalZones api returns a response status 200
        Examples:
            | designAreaId |
            | 93448        |

    @api @dmh
    Scenario Outline: DMHAPI_22_CWArea/OptionalZones Get DTOs - mix of active and inactive Alternate area DTOs
        Given CWDesign-OptionalZones api is called to get a list of mix of active and inactive DTOs for the area <designAreaId>
        Then the CWDesign-OptionalZones api returns a response status 200
        Examples:
            | designAreaId |
            | 93445        |

    @api @dmh
    Scenario Outline: DMHAPI_23_CWArea/OptionalZones Get DTOs - Run for an area with no DTOs
        Given CWDesign-OptionalZones api is called to validate no DTO is retured for the area <designAreaId>
        Then the CWDesign-OptionalZones api returns a response status 200
        Examples:
            | designAreaId |
            | 93441        |

    # {{url}}CWDesign/AddOptionalArea endpoint
    # Precondition: Have a CW design which has at least one optional area available to add.
    ##| 1107385 | 95994 -- +ve case, others -ve cases
    @api @dmh @wip
    Scenario Outline: DMHAPI_24_Add_an_optional_area_to_a_CW_design
        Given CWDesign-AddOptionalArea api is called to Add Optional Area Id <areaID> to a CW design Id <designId>
        Then the CWDesign-AddOptionalArea api returns a response status <responseStatus>
        Examples:
            | areaID  | designId | responseStatus |
            | 1107385 | 95994    | 200            |

    # {{url}}CWDesign/AddOptionalArea endpoint
    # Precondition: Have a CW design which has at least one optional area available to add.
    ##| 1107385 | 95994 -- +ve case, others -ve cases
    @api @dmh @wip
    Scenario Outline: DMHAPI_25_Add_Non_xisting_optional_area_to_a_CW_design
        Given CWDesign-AddOptionalArea api is called to Add Optional Area Id <areaID> to a CW design Id <designId>
        Then the CWDesign-AddOptionalArea api responded with a status of <responseStatus> for <areaID>
        Examples:
            | areaID    | designId | responseStatus |
            | 1107385   | 9599400  | 400            |
            | 110738500 | 95994    | 400            |

    @api @dmh
    Scenario Outline: DMHAPI_26_flooringdesign/ProductCategories HDS Product Category API for Additional Item
        Given HDS flooringdesign-ProductCategories API called to get Additional Items
        Then the flooringdesign-ProductCategories api returns a response status 200

    ### | 90680    | 4142           | true       |
    ### | 96117    | 4347           | true       |
    @api @dmh @wip
    Scenario Outline: DMHAPI_27_CWDesign/AltAreas/update Swaps a standard area with an alternate area
        Given CWDesign-AltAreas-update API called to select <isSelected> Alternate area <groupHistoryId> to the design <designId>
        Then the CWDesign-AltAreas-update api returns a response status 200
        Given CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        # Then validate the design <designId> having groupHistoryId <groupHistoryId> is set to <isSelected>
        Examples:
            | designId | groupHistoryId | isSelected |
            | 90680    | 4142           | false      |


    @api @dmh @wip
    Scenario Outline: DMHAPI_28_CWDesign/AltAreas/update Swaps a standard area with an alternate area
        Given CWDesign-AltAreas-update API called to select <isSelected> Alternate area <groupHistoryId> to the design <designId>
        Then the CWDesign-AltAreas-update api returns a response status 200
        Given CWDesign-AreaDetails api is called to get a list of all areas within a CW design <designId>
        # Then validate the design <designId> having groupHistoryId <groupHistoryId> is set to <isSelected>
        Examples:
            | designId | groupHistoryId | isSelected |
            | 96117    | 6587           | false      |

    @api @dmh @wip1
    Scenario Outline: DMHAPI_29_Floorplan/reversible get floorplan reversible status for a floorplan which is reversible
        Given Floorplan-reversible is called to get floorplan reversible status for a floorplan <floorplan_GRID> which is reversible
        Then the Floorplan-reversible api returns a response status 200
        Examples:
            | floorplan_GRID |
            | FP00083        |