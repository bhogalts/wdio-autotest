@test
Feature: HDS Java-APIs V2 Test Suite
    Feature Description "HDS Java-APIs V2 Test-Scenarios"

    #auth/token
    @japiV2 @wip1
    Scenario Outline: JAPI_01_Token_api-get_autorization_token_from_HDS_Java-Apis
        Given validate and create access token with auth-token java_api
        Then token api returns a response status 200

    @japiV2 @wip
    # {{DEV_HDSAPI_V2_URL}}/hds/api/v2/flooring/flooringdesign/adjustmentreasons
    Scenario Outline: JAPI_02_Get_flooring_design_adjustment_reasons
        Given call the flooringDesign-adjustmentReasons api to get flooring design adjustment reasons
        Then flooringdesign-adjustmentReasons api returns a response status 200

    @japiV2 @wip1
    # GET {{DEV_HDSAPI_V2_URL}}/hds/api/v2/flooring/flooringdesign/adjustments
    Scenario Outline: JAPI_03_Get_flooring_design_adjustments
        Given call the flooringDesign-adjustment api to get flooring design adjustments for a designId <designId>
        Then the flooringdesign-adjustment api returns a response status 200 to designId-<designId>
        Examples:
            | designId                             |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 |
            | 81D790F18-5736-40D9-8D05-ABA1BC39829 |

    # #externalProductId
    @japiV2 @wip
    # GET {{DEV_HDSAPI_V2_URL}}/hds/api/v2/flooring/flooringdesign/adjustments
    Scenario Outline: JAPI_04__an_adjustment_for_a_Room_of_the_flooring_Design
        Given create an adjustment for a product of a room in the flooring design with given attributes
            | designId                             | roomGRID | externalProductId                    | amount |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 | 927418   | 33F8B968-399E-EB11-AFCB-0050568014E3 | 555.50 |
        Then the flooringdesign-adjustment api returns a response status 200 for designId-<designId>
        Examples:
            | designId                             |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 |

    # #externalProductId
    @japiV2 @wip
    # Post {{DEV_HDSAPI_V2_URL}}/hds/api/v2/flooring/flooringdesign/adjustments
    Scenario Outline: JAPI_05_Modify_an_adjustment_for_a_Room_of_the_flooring_Design
        Given modify the amount of an adjustment of a room in the flooring design with given attributes
            | designId                             | roomGRID | externalProductId                    | amount | id                                   |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 | 927418   | 33F8B968-399E-EB11-AFCB-0050568014E3 | 550.55 | f2b61956-835e-4b28-ba80-008be4fe478b |
        Then the flooringdesign-adjustment api returns a response status 200 for designId-<designId>
        Then validate the flooring design adjustments of the designId <designId> for the amount 550.55
        Examples:
            | designId                             |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 |

    ### Delete {{DEV_HDSAPI_V2_URL}}/hds/api/v2/flooring/flooringdesign/adjustments?designId=77D790F18-xxx&roomGRID=927417&adjustmentId=bd4d6179-xxx
    @japiV2 @wip
    Scenario Outline: JAPI_06_Delete_flooring_design_adjustment
        Given call the flooringDesign-adjustments api to delete an adjustment of a room
            | designId                             | adjustmentId                         | roomGRID |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 | f2b61956-835e-4b28-ba80-008be4fe478b | 927418   |
        Then delete-flooringdesign-adjustment api returns a response status 200

    # {{DEV_HDSAPI_V2_URL}}/hds/api/v2/flooring/product-categories
    @japiV2 @wip
    Scenario Outline: JAPI_07_Get_flooring_design_product_categories
        Given call the flooring_product-categories api to get product-categories
        Then flooring_product-categories api returns a response status 200

    # {{DEV_HDSAPI_V2_URL}}/hds/api/v2/flooring/additional-items/81D790F18-5736-40D9-8D05-ABA1BC39829
    @japiV2 @wip
    Scenario Outline: JAPI_08_Get_flooring_design_additional_items
        Given call the flooring_additional-items api to get additional-items for the design_id <designId>
        Then flooring_additional-items api returns a response status 200
        Examples:
            | designId                             |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 |

    @japiV2 @wip
    # GET {{DEV_HDSAPI_V2_URL}}/hds/api/v2/flooring/additional-items
    Scenario Outline: JAPI_09_Create_an_adjustment_for_a_Room_of_the_flooring_Design
        Given create an additional-item of a room in the flooring design with given attributes
            | designId                             | roomGRID | price | productCategoryId | additionalItemId |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 | 927418   | 5.50  | 14                |                  |
        Then the flooring_additional-items api returns a response status 200 for designId-<designId>
        Examples:
            | designId                             |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 |

    @japiV2 @wip
    # GET {{DEV_HDSAPI_V2_URL}}/hds/api/v2/flooring/additional-items
    Scenario Outline: JAPI_10_Modify_an_additional_Item_of_a_Room_for_the_flooring_Design
        Given modify an additional-item of a room in the flooring design with given attributes
            | designId                             | roomGRID | price | productCategoryId | additionalItemId                     |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 | 927418   | 6.05  | 14                | 5a934937-fc81-4fab-9f56-190e079e652f |
        Then the flooring_additional-items api returns a response status 200 for designId-<designId>
        Examples:
            | designId                             |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 |

    ### {{DEV_HDSAPI_V2_URL}}/hds/api/v2/flooring/additional-item?designId=81D790F18-xxx&roomGrid=927418&additionItemId=a7cca960-xxx
    @japiV2 @wip
    Scenario Outline: JAPI_11_Delete_flooring_design_additional-item
        Given call the flooring_additional-item api to delete an additional-item of a room
            | designId                             | additionalItemId                       | roomGRID |
            | 77D790F18-5736-40D9-8D05-ABA1BC39829 | fbe99317-d9e6-4fe5-8ec2-009f05043d52 | 927418   |
        Then delete-flooring_additional-item api returns a response status 200
