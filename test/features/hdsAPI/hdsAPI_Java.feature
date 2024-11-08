Feature: HDS Java-V1-APIs Test Suite
    Feature Description "HDS Java-APIs Test-Scenarios"

    #auth/token
    @japi @jv @buyergp @wip1
    Scenario Outline: JAPI_01_Token_api-get_autorization_token_from_HDS_Java-Apis
        Given validate and create access token with auth-token java_api
        Then token api returns a response status 200

    # auth/check
    @japi @wip
    Scenario Outline: JAPI_02_check_access_token_using_auth_check_api
        Given call auth-check api to validate access_token
        Then auth_check api returns a response status 200

    # {{HDS_API_URL}}/hds/api/v1/community/{{comGrid}}
    # ("comGrid", "COM00002")
    @japi @wip1
    Scenario Outline: JAPI_03_get_details_of_a_community
        Given get the details of a community <communityGrid>
        Then get-community api returns response status of 200 for communityGrid <communityGrid>
        Examples:
            | communityGrid |
            | COM00002      |
            | COM00008      |

    # {{HDS_API_URL}}/hds/api/v1/community/regions
    @japi @wip
    Scenario Outline: JAPI_04_get_list_of_the_regions_of_Community
        Given get the list of the regions
        Then community-regions api returns a response status 200

    # {{HDS_API_URL}}/hds/api/v1/community/subscribers?region=NVR
    @japi @wip
    Scenario Outline: JAPI_05_get_subscriber_of_a_region(3)
        Given get subscriber of a region <region>
        Then community-subscribers api responded with a status of 200 for <region>
        Examples:
            | region            |
            | LV                |
            | Pacific Northwest |
            | NVR               |

    @japi @wip
    Scenario Outline: JAPI_06_get_subscriber_of_an_non-existing_region(2)
        Given get subscriber of a region <region>
        Then community-subscribers api responded with a status of 200 for <region>
        Examples:
            | region |
            | NN     |
            | 1z1    |

    #["AZ","CA","LV","NorCal","NVL","NVR","Pacific Northwest"]
    @japi @wip
    Scenario Outline: JAPI_07_get_details_of_a_community_for_a_subscriber
        Given get details of a community <communityName> in a subscriber <subscriber>
        Then community-search api returns a response status 200
        Examples:
            | communityName  | subscriber    |
            | Tatooine - DMH | ILG Demo - CA |
    # | 18755 Old Monterey, LLC | Innovative Homes - DMH |

    @japi @wip
    Scenario Outline: JAPI_08_attempt_to_get_details_of_a_community_for_a_subscriber_with_less_than_3_characters
        Given attempt to get details of a community <communityName> with less than 3 charactors in the communityName for a subscriber <subscriber>
        Then community-search api returns a response status 400
        Examples:
            | communityName | subscriber |
            | DM            | yy         |

    # {{HDS_API_URL}}/hds/api/v1/floorplan/{{flpGrid}}
    # ("flpGrid", "FP00011")
    @japi @wip
    Scenario Outline: JAPI_09_get_the_details_of_a_floorplan
        Given get the details of a floorplan <floorplanGrid>
        Then get-floorplan api returns a response status 200
        Examples:
            | floorplanGrid |
            | FP00011       |

    # cw/design/{{sourceDesignId}}/metadata?designExternalId=toll
    @japi @wip
    Scenario Outline: JAPI_10_get_metadata_of_cw/design_sourceDesignId
        Given get metadata of cw_design_sourceDesignId <sourceDesignId>
        Then metadata api returns a response status 200
        Examples:
            | sourceDesignId |
            | 88015          |

    # cw/design
    @japi @wip
    Scenario Outline: JAPI_11_CW_Design_japi_Create_a_New_CW_design
        Given make a call to CW_Design api to add a new design to a buyer with the given attributes
            | userEmail             | designName                      | sourceDesignId |
            | buyer1@esprittest.com | CWDesign Aliquam scelerisque'30 | 88015          |
        Then cw_design api returns a response status 200
        Then validate the details of the new CW-design

    # cw/design with name more than 32 chars
    @japi @wip
    Scenario Outline: JAPI_12_CW_Design_with_design_name_with_special_charactors
        Given make a call to CW_Design api to add a new design to a buyer with the given attributes
            | userEmail             | designName                                                        | sourceDesignId |
            | buyer1@esprittest.com | CWDesign Aliquamium @ etiam erat & velit scel>erisque in60 !4'sdf | 88015          |
        Then cw_design api returns a response status 200
        Then validate the details of the new CW-design

    # cw/design with name 255 chars, limit is 256
    @japi @wip
    Scenario Outline: JAPI_13_CW_Design_with_Design_Name_With_255_Characters
        Given make a call to CW_Design api to add a new design to a buyer with the given attributes
            | userEmail             | sourceDesignId | comment | designName                                                                                                                                                                                                                                                      |
            | buyer1@esprittest.com | 88015          | comment | Lorem ipsum dolor s!t amet consectetur adip? iscing elit Maecenas pulvinar ut arcu id tristique Sed &c velit odio Vestibulum ante ipsum primis i_> faucibs orci luctus et ultrices posuere cubilia curae Phasellus sem nulla suscipit a augue at pharetra pe255 |
        Then cw_design api returns a response status 200
        Then validate the details of the new CW-design

    # # cw/design with name 260 chars, limit is 256
    # @japi @wip
    # Scenario Outline: JAPI_12_CW_Design_with_design_name_of_More_Than_260_Characters
    #     Given make a call to CW_Design api to add a new design to a buyer with the given attributes
    #         | userEmail             | designName                                                                                                                                                                                                                                                           | sourceDesignId |
    #         | buyer1@esprittest.com | Lorem ipsum dolor sit amet consectetur adipiscing elit Maecenas pu"lvinar ut arcu id tristique Sed ac velit odio Vesti'bulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae Phasellus sem nulla suscipit a augue at pharetra pel 265656 | 88015          |
    #     Then cw_design api returns a response status 200
    # # Then validate the details of the new CW-design

    # cw/design/{{designId}} 99741, 99756
    @japi @wip
    Scenario Outline: JAPI_14_CW_Design_api_get_CW_Design_details
        Given get a CW design details for a cw design_id <designId>
        Then CW_AddDesign api returns a response status 200
        Examples:
            | designId |
            | 99756    |

    # {{HDS_API_URL}}/hds/api/v1/cw/design/{{designId}}
    # this is non dynamic the input json is fixed for the designid
    # cw/AddDesign
    # | 99920    | 927417       | PIM00010        |
    # | 99920    | 927417       | PIM00033        |

    @japi @wip
    Scenario Outline: JAPI_15_CW_Update_Design_with_a_installMethod_using_japi
        Given get a CW design details for a cw design_id <designId>
        Given make a call to CW_UpdateDesign api to update a CW design <designId> with designRoomId <designRoomId> and installedMethod <installedMethod>
        Then cw_design api returns a response status 200
        Then validate CW design details for the cw design_id <designId>
        # Then validate CW design details for the cw design_id <designId> having areaUpgradeAmount <areaUpgradeAmount>
        Examples:
            | designId | designRoomId | installedMethod | comment |
            | 99920    | 927417       | PIM00010        | comment |
    # | 99920    | 927417       | PIM00033        |

    ## disable : false meane active
    # {{HDS_API_URL}}/hds/api/v1/lot
    @japi @jv @buyergp @wip
    Scenario Outline: JAPI_16_Create_a_New_Homesite_Lot_of_a_Community
        Given make a request to Lot api to create a new lot for a community
            | globalBuilderReference | globalBuilderRegion | lotNumber | lotBuilderReferenceNumber | communityBuilderReferenceNumber | disable |
            | BLD0003                | NVR                 | LOT       | LBRN                      | 64690000                        | false   |
        Then Lot api returns a response status 200

    # {{HDS_API_URL}}/hds/api/v1/lot
    @japi @jv @wip
    Scenario Outline: JAPI_17_Disable_a_lot_of_a_Community
        Given make a request to Lot api to modify the lot
            | globalBuilderReference | globalBuilderRegion | lotNumber  | lotBuilderReferenceNumber | communityBuilderReferenceNumber | disable |
            | BLD0003                | NVR                 | 2405313824 | LBRN2405313824            | 64690000                        | true    |
        Then Lot api returns a response status 200

    @japi @jv @wip
    Scenario Outline: JAPI_18_Enable_the_lot
        Given make a request to Lot api to modify the lot
            | globalBuilderReference | globalBuilderRegion | lotNumber  | lotBuilderReferenceNumber | communityBuilderReferenceNumber | disable |
            | BLD0003                | NVR                 | 2405313824 | LBRN2405313824            | 64690000                        | false   |
        Then Lot api returns a response status 200

    # FBRN 32Y44 , NR240802
    # {{HDS_API_URL}}/hds/api/v1/user
    @japi @jv @buyergp @wip @flooring
    Scenario Outline: JAPI_19_create_a_new_Buyer(User)_of_HomeBuyer_Type_on_a_Lot
        Given make a request to User api to create a new buyer on the lot
            | globalBuilderReference | globalBuilderRegion | userType  | designCompletionDate | lotBuilderReferenceNumber | builderFloorplanReferenceNumber | communityNumber | buyerEmailID          | firstName                  | lastName              |
            | BLD0003                | NVR                 | HomeBuyer | 2024-12-13 00:00:00  | LBRN2403278305            | 32Y44                           | 64690000        | autoDev@sogetthis.com | Rellow'bery Greenn 30CHARs | Japi 30CHAR'1 Man'go9 |
        Then User api returns a response status 200

    # {{HDS_API_URL}}/hds/api/v1/user/flooring-scenario
    @japi @jv @buyergp @wip
    Scenario Outline: JAPI_20_create_a_new_flooring-scenario_for_the_buyer
        Given make a request to flooring-scenario api to create a new flooring-scenario for the buyer
            | globalBuilderReference | globalBuilderRegion | userType  | designCompletionDate | lotBuilderReferenceNumber | communityNumber | buyerEmailID          | comment | builderFloorplanReferenceNumber |
            | BLD0003                | NVR                 | HomeBuyer | 2024-12-13 00:00:00  | LBRN2403278305            | 64690000        | autoDev@sogetthis.com | comment | 32Y44                           |
        Then flooring-scenario api returns a response status 200

    # {{HDS_API_URL}}/hds/api/v1/user/cw-design-scenario
    @japi @jv @buyergp @wip
    Scenario Outline: JAPI_21_create_a_new_cw-design-scenario_for_the_buyer
        Given make a request to cw-design-scenario api to create a new CW-scenario for the buyer
            | globalBuilderReference | globalBuilderRegion | userType  | designCompletionDate | lotBuilderReferenceNumber | communityNumber | buyerEmailID          | comment | builderFloorplanReferenceNumber |
            | BLD0003                | NVR                 | HomeBuyer | 2024-12-13 00:00:00  | LBRN202312065062          | 64690000        | autoDev@sogetthis.com | comment | 32Y44                           |
        Then cw-design-scenario api returns a response status 200

    # communityBuilderReferenceNumber ==communityNumber
    # {{HDS_API_URL}}/hds/api/v1/user/{{buyerEmail}}/design-scenario
    @japi @jv @buyergp @wip
    Scenario Outline: JAPI_22_get_the_details_of_a_design-scenario_of_a_buyer
        Given make a request to user_buyerEmail_design-scenario api to get details of the design-scenario for the buyer
            | lotBuilderReferenceNumber | communityBuilderReferenceNumber | builderRegion | builderReference | buyerEmail                  |
            | LBRN2403284176            | 64690000                        | NVR           | BLD0003          | 976autotestan@sogetthis.com |
        # | LBRN2403284176            | 64690000                        | NVR           | BLD0003          | 610autotestan@sogetthis.com |
        Then user_buyerEmail_design-scenario api returns a response status 200

    # scenario/prospect
    @japi @jv @buyergp @flooring @wip
    Scenario Outline: JAPI_23_Add_Flooring-Scenario_Prospect_using_japi
        Given make a call to flooring-scenario_prospect api with given attributes
            | builderReference | builderRegionReference | communityReferenceNumber | buyerReferenceNumber        | scenarioName                            | comment |
            | BLD0003          | NVR                    | 64690000                 | 734autotestan@sogetthis.com | auto activeforEnvision flrScnenario dev | comment |
        # | BLD0003          | NVR                    | 64690000                 | 610autotestan@sogetthis.com | auto activeforEnvision flrScnenario uat |
        Then scenario_prospect api returns a response status 200

    ## {{HDS_API_URL}}/hds/api/v1/scenario 410803
    ## /scenario api
    @japi @jv @buyergp @wip @flooring
    Scenario Outline: JAPI_24_Add_a_New_Flooring_Scenario_using_japi
        Given make a call to scenario api with given attributes to add a scenario
            | scenarioName    | srcScenarioId | userEmail                   | doNotUseWHC | comment |
            | autotest_410803 | 424595        | 734autotestan@sogetthis.com | true        | comment |
        # | autotest_410803 | 424884        | 610autotestan@sogetthis.com | true        |
        Then scenario api returns a response status 200

    ## {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}
    ## scenario api
    @japi @buyergp @wip
    Scenario Outline: JAPI_25_Update_a_Flooring_Scenario_Name
        Given make a call to scenario api modify a scenario with given attributes
            | scenarioId | userEmail                   | doNotUseWHC | comment | scenarioName                                               |
            | 424595     | 734autotestan@sogetthis.com | true        | comment | Aliq__uamium@2 eti.& velit scel>erisq<ue in60% 1!4'sdf edt |
        # | autotest_424595 edt | 424595     | 734autotestan@sogetthis.com | true        |

        Then update-scenario api returns a response status 200

    #//perfuser1.performance@hotmail.com
    ## {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}
    @japi @wip
    Scenario Outline: JAPI_26_Delete_a_Flooring_Scenario
        Given make a call to scenario api to Delete a scenario
            | scenarioId | userEmail                   |
            | 424595     | 734autotestan@sogetthis.com |
        # | 424884     | 345autotestan@sogetthis.com |
        Then delete-scenario api returns a response status 200

    # {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/price
    @japi @buyergp @wip1
    Scenario Outline: JAPI_27_get_Scenario_Price_of_a_Flooring_Scenario
        Given get Scenario Price of scenarioId <scenarioId>
        Then scenario-price api returns response status of 200 for scenarioId <scenarioId>
        Examples:
            | scenarioId |
            | 410609     |
            | 424595     |

    # {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/install-methods
    @japi @wip
    Scenario Outline: JAPI_28_get_the_install-methods_details_of_a_flooring_scenario
        Given get scenario-install-methods of scenarioId <scenarioId>
        Then scenario-install-methods api returns a response status 200
        Examples:
            | scenarioId |
            | 410609     |

    # {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/rooms
    @japi @wip
    Scenario Outline: JAPI_29_get_Scenario_Rooms_of_a_flooring_scenario
        Given get Scenario Rooms of scenarioId <scenarioId>
        Then Scenario Rooms api returns a response status 200
        Examples:
            | scenarioId |
            | 424581     |
    # | 410609     |

    # {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/diagrams
    @japi @wip
    Scenario Outline: JAPI_30_get_Scenario_Diagrams_of_a_Flooring_Scenario
        Given get Scenario diagrams of scenarioId <scenarioId>
        Then Scenario diagrams api returns a response status 200
        Examples:
            | scenarioId |
            | 410609     |

    # {{HDS_API_URL}}/hds/api/v1/scenario/{{scenarioId}}/rooms
    # UpdateScenarioRooms
    @japi @wip
    Scenario Outline: JAPI_31_Modify_installMethods_of_the_Room_of_a_Flooring_Scenario(2)
        Given get Scenario Rooms of scenarioId <scenarioId>
        Given make a call to scenario-rooms api to modify a room <roomId> for scenario <scenarioId> and installMethod <installMethod>
        Then scenario-rooms api returns response status of 200 for scenarioId <scenarioId>
        Then validate scenario Rooms of scenarioId <scenarioId>
        Examples:
            | scenarioId | roomId  | installMethod |
            | 424581     | 8491374 | PIM00002      |
            | 424581     | 8491374 | PIM00028      |
    # | 410878     | 8214107 |


    # {{HDS_API_URL}}/hds/api/v1/diagram/flooring/floorplan-diagrams/<FloorPlan GRID>
    @japi @wip
    Scenario Outline: JAPI_32_get_Diagrams_of_an_area_of_a_Floorplan(02)
        Given get diagrams of an area of a floorplan <FloorPlan_GRID>
        Then floorplan-diagrams api returns response status of 200 for <FloorPlan_GRID>
        Examples:
            | FloorPlan_GRID |
            | FP00001        |
            | FP01590        |

    ### /hds/api/v1/diagram/flooring/floorplan-diagram?floorPlanDiagramId=<FPDiagramID>&graphId=<graphID>
    @japi @wip
    Scenario Outline: JAPI_33_get_Diagram_details_of_an_area_for_a_FloorplanDiagramID_and_RoomGraphID(2)
        Given get diagram details of an area for a FloorplanDiagramID <FloorplanDiagramID> and RoomGraphID <RoomGraphID>
        Then floorplan-diagram api returns response status of 200 for RoomGraphID <RoomGraphID>
        Examples:
            | FloorplanDiagramID | RoomGraphID |
            | 192538             | 188556      |
            | 192538             | 188558      |

