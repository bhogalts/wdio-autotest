Feature: DSS Sevices Test Suite
    Feature Description "DSS Sevices Test-Scenarios"

    @communitySetupV2 @wip
    Scenario Outline: DSS_01_DSS_API_Get_Material_Details
        Given make a GET request to the Material api to get details of the materialNumber <materialNumber>
        Then GET-Material api returns response status of 200 for materialNumber <materialNumber>
        Examples:
            | materialNumber |
            | 10718150       |
            | 123333         |

    ### materialNumber in the dataTable and expamle table should be same.
    @communitySetupV2 @wip
    Scenario Outline: DSS_02_DSS_API_POST_Material_Change
        Given make a POST request to the Material api with the given payload data
            | materialSource | materialNumber | Record_ID | Material_Number | Branch | Builder_Code | Contract          | Vendor    | Purchasing_Doc_Type                    | Purchasing_Group         | Reference | Cost | Cut_Cost | Scale_Quantity | Market_Cost | Freight_Cost | Contract_Valid_From | Contract_Valid_To | Deletion_Flag | Change_Date | Change_Time | erp_ReceivedDate         | erp_ProcessedDate        | erp_ProcessedStatus | erp_Comment | Drop_Eff_Date |
            | HDS            | 110003         | 5346094   | 10620321        | 3003   |              | MatCct_4600020475 | 10854_vdr | ILG Vnd Price List Purchasing_Doc_Type | TX Tile Purchasing_Group |           | 1.25 | 1.51     | 0              | 1.66        | 0.1          | 16-08-2024          | 31-12-2027        |               |             | 0           | 2025-03-12T14:07:45.553Z | 2025-03-12T14:08:26.116Z | UPD                 |             |               |
        Then the POST-Material api returns a response status 201
        Then retrieve the material details using Get-Material Api and validate the Post-Material api operation for the materialNumber <materialNumber>
        Then the GET-Material api returns a response status 200
        Examples:
            | materialNumber |
            | 110003         |
