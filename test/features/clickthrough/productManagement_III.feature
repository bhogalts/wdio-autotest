# @test
# Feature: HDS Product_Management_III Test-Suite

#     Feature Description "HDS-only product as a standard product and Add Modify scenarios, DevOps 16430"

#     Background: Pre Login as HDS Admin
#         Given I am logged in to HDS as a Admin

#     @E2EP @productManagement @wip
#     Scenario: PM_III_01_Create_New_Product_With_flooring_and_CW_Suitability
#         Given open Product Editor page by clicking New button on Product list page
#         When fill in the required values in the product info fields for the datatable
#             | Product_Category | Vendor         | Product_Line      | ILG_Product_Number | Style_Number | Style_Name | Material_Type | Style_Type      |
#             | Tile Rectangle   | Autotest Holly | atest_ProductLine | ILG-1122-3344-55   | 9909         | tan_teak   | Glass         | FIELD RECTANGLE |
#         Then save the page details clicking Save button


#     # Test: Set this product as a standard product (both Flooring and CW). Set it as a standard product to a take-off (both flooring and CW )
#     @E2EP @productManagement @wip1
#     Scenario: PM_III_02_Set_Product_As_a_Standard_Product_For_Flooring
#         Given Communities page link under Community Management Menu is clicked
#         When User search and opens a community named <Community_Name>
#         And User clicks on Standards Setup link under Community Management
#         And User clicks on 'Add Product' button in the Community standard setup page in Flooring
#         Then the product search modal is displayed in the community standard setup page
#         Then a new Product "tan_teak" is searched and Saved to the standard products in Tile Rectangle category in Flooring
#         Examples:
#             | Community_Name |
#             | e2ecopy        |

#     # Test: Set this product as a standard product (both Flooring and CW). Set it as a standard product to a take-off (both flooring and CW )
#     @E2EP @productManagement @wip @wip1
#     Scenario: PM_III_03_Set_Product_as_a_Standard_Product_For_CW
#         Given Communities page link under Community Management Menu is clicked
#         When User opens community named <Community_Name>
#         And User clicks on Standards Setup link under Community Management
#         When User clicks CW tab and then 'Add Product' button in the Community standard setup page
#         Then the product search modal is displayed in the community standard setup page
#         Then a new Product "tan_teak" is searched and Saved to the standard products in Tile Rectangle category in CW
#         Examples:
#             | Community_Name |
#             | e2ecopy        |

#     @E2EP @productManagement @wip
#     Scenario: PM_III_04_Add_Product_in_TakeOff_For_Flooring
#         Given Communities page link under Community Management Menu is clicked
#         When User opens community named <Community_Name>
#         When Floor Plan link under Community Management menu is clicked and open Flooring takeOffs page
#         When edit products for Flooring TakeOffs for Entry room and Save the product
#         Examples:
#             | Community_Name |
#             | e2ecopy        |

#     @E2EP @productManagement @wip
#     Scenario: PM_III_05_Add_Product_in_TakeOff_For_CW
#         Given Communities page link under Community Management Menu is clicked
#         When User opens community named <Community_Name>
#         When Floor Plan link under Community Management menu is clicked and open CW Details takeOffs page
#         When edit products for CW TakeOffs for Bath room and Save the product
#         Examples:
#             | Community_Name |
#             | e2ecopy        |

#     # Edit the HDS only product
#     # Edit a key element >
#     # Change the ILG#. > First attempt - enter the same ILG# (logic should prevent it)
#     # > Second attempt - enter a new ILG#

#     # @E2EP @productManagement @wip
#     # Scenario: PM_III_06_Edit_The_Product_With_The_Same_ILG_Product_No
#     # 	Given Open the HDS only Product list using search "tan_teak"
#     # 	When a product key, Product Line attribute is clicked an alert should appear and accepting alert, the ILG Product No value should be cleared
#     # 	Then saving the same ILG_Product_No should throw a validation

#     @E2EP @productManagement @wip
#     Scenario: PM_III_07_Edit_The_Product_With_New_ILG_Product_No
#         Given Open the HDS only Product list using search "tan_teak"
#         When a product key, Product Line attribute is clicked an alert should appear and accepting alert, the ILG Product No value should be cleared
#         Then Save the Product Editor page with new ILG_Product_No works fine

#     @E2EP @productManagement @wip
#     Scenario: PM_III_08_Validate_The_Edited_Product_With_New_ILGProductNo_In_Standard_Setups_For_Flooring
#         Given Communities page link under Community Management Menu is clicked
#         When User opens community named <Community_Name>
#         And User clicks on Standards Setup link under Community Management
#         Then validate the edited Product is listed in Flooring Standards with New ILG_Product_No
#         When CW Standard Products Tab is clicked
#         Then validate the edited Product is listed in CW Standards with New ILG_Product_No
#         Examples:
#             | Community_Name |
#             | e2ecopy        |

#     @E2EP @productManagement @wip
#     Scenario: PM_III_09_Validate_The_Product_Name_in_TakeOffs_For_The_Edited_Product_For_Flooring_and_CW
#         Given Communities page link under Community Management Menu is clicked
#         When User opens community named <Community_Name>
#         When Floor Plan link under Community Management menu is clicked and open Flooring takeOffs page
#         Then validate the edited Product name is listed in Entry room in Flooring TakeOffs
#         When clicked the Floor Plan link and open CW Details page
#         Then validate the edited Product name is listed in Bath room in CW TakeOffs
#         Examples:
#             | Community_Name |
#             | e2ecopy        |


#     # Need to do this for flooring and CW
#     # Community > Standard setup > Edit
#     # Select a different product. Select a new default
#     # Verify existing take-offs . They have changed their standard products and defaults,
#     @E2EP @productManagement @wip
#     Scenario: PM_III_10_Replace_a_Standard_Product_and_Verify_in_Flooring_and_CW_TakeOffs
#         Given Communities page link under Community Management Menu is clicked
#         When User opens community named <Community_Name>
#         And User clicks on Standards Setup link under Community Management
#         When Edit button for a product in Carpet is clicked
#         Then Search Product modal is opened with Suitability and Category dropdown options are locked
#         Then select a "Flooring" product Vendor from the dropdown option other than added Standard product, a non HDS product
#         Then select a product color and enter NSI and Sell prices and Save Standards
#         Examples:
#             | Community_Name |
#             | e2ecopy        |

#     @E2EP @productManagement @wip
#     Scenario: PM_III_11_Validate_The_Product_Name_in_TakeOffs_For_The_Edited_Product_For_Flooring_and_CW
#         Given Communities page link under Community Management Menu is clicked
#         When User opens community named <Community_Name>
#         When Floor Plan link under Community Management menu is clicked and open Flooring takeOffs page
#         Then validate the replaced Product name is listed in Flooring TakeOffs
#         Examples:
#             | Community_Name |
#             | e2ecopy        |

#     @E2EP @productManagement @wip
#     Scenario: PM_III_12_Set_Product_as_a_Standard_Product_For_CW
#         Given Communities page link under Community Management Menu is clicked
#         When User opens community named <Community_Name>
#         And User clicks on Standards Setup link under Community Management
#         When CW tab is clicked and Community Standard setup page opens, click Edit button for first product
#         # When Edit button for a CW product is clicked
#         Then select a "CW" product Vendor from the dropdown option other than added Standard product, a non HDS product
#         Then select a CW product color and Save Standards
#         Examples:
#             | Community_Name |
#             | e2ecopy        |