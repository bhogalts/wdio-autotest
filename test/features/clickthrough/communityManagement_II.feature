Feature: HDS Community_Management_II Test-Suite

	Feature Description "This Feature validates the critical functionalities in Community Management Module"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	#CM - Open - Homesites
	@tc:2205 @clickthrough @communityManagement @wip
	Scenario Outline: CM_II_01_Verify_Community_Homesite_Setup_Page_Link_Click
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Homesite Link under Community Management
		Then the Community Homesite Setup page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Homesites   - Open
	@tc:2206 @clickthrough @communityManagement @bvt @wip
	Scenario Outline: CM_II_02_Verify_Community_Homesite_Setup_Page_Edit_Button_Click
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Homesite Link under Community Management
		When the Edit button for the first homesite listed in the commmunity Homesite setup page is clicked
		Then the Community Homesite Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Homesites   - New
	@tc:2207 @clickthrough @communityManagement @wip1
	Scenario Outline: CM_II_03_Verify_New_Button_Click_to_Open_Commmunity_Homesite_Setup_page
		CM_II_03_Verify_Community_Homesite_Setup_New_Button_Click
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Homesite Link under Community Management
		And the New button is clicked in the commmunity Homesite setup page
		Then the Community Homesite Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Copy Utilities
	@tc:2208 @clickthrough @communityManagement @wip1
	Scenario Outline: CM_II_04_Verify_Community_Copy_Utilities_Page
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Copy Utilities Link under Community Management
		Then the Community Copy Utilities page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |
	#CM - Open - Flooring Extra rules
	@tc:2209 @clickthrough @communityManagement @bvt
	Scenario Outline: CM_II_05_Verify_Community_Flooring_Extra_Rules_Page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Flooring Extra rules Link under Community Management
		Then the Community Flooring Extra rules page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Flooring Extra rules - New
	@tc:2210 @clickthrough @communityManagement
	Scenario Outline: CM_II_06_Verify_Community_Flooring_ExtraRules_New_Page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Flooring Extra rules Link under Community Management
		And the New button is clicked in the Flooring Extra Rules list page
		Then the Flooring Extra Rules Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Flooring Extra rules - Edit
	@tc:2211 @clickthrough @communityManagement
	Scenario Outline: CM_II_07_Verify_Community_Flooring_ExtraRules_Open_Button_Click
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Flooring Extra rules Link under Community Management
		And the first flooring extra rule is opened from the Flooring Extra Rules list page
		Then the Flooring Extra Rules Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# #CM - Open - Flooring Extra rules - New - Select a Product
	# @tc:2211 @clickthrough
	# Scenario: CM_II_8_Verify_Community_Flooring_ExtraRules_New_SelctProduct
	# 	Given HDS Home page is displayed
	# 		And Communities list page is opened
	# 		And User opens community named Bella Fiore-25522250000
	# 		And User clicks on Flooring Extra rules Link under Community Management
	# 		And the New button is clicked in the Flooring Extra Rules list page
	# 	#When the 'Select a Product' button is clicked in the Flooring Extra Rules Editor Page
	# 	#Then the flooring Extra Selector dialog is displayed in the Flooring Extra Rules Editor Page


	#CM - Open - Flooring Extra rules - New - Change Plans and Take offs
	@tc:2212 @clickthrough @communityManagement
	Scenario: CM_II_09_Verify_Community_Flooring_ExtraRules_New_ChangePlansAndTakeOffs_Button_Click
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Flooring Extra rules Link under Community Management
		And the New button is clicked in the Flooring Extra Rules list page
		And the 'Change Plans and Takeoffs' button is clicked in the Flooring Extra Rules Editor Page
		Then the Change Plans and Takeoffs dialog is displayed in the Flooring Extra Rules Editor Page
		Then Close "ChangePlansTakeoffs" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# # CM - Open - Flooring Extra rules - Edit - Change
	# @tc:2213 @clickthrough
	# Scenario: CM_II_10_Verify_Community_Flooring_ExtraRules_Open_ChangeBttn
	# 	Given HDS Home page is displayed
	# 		And Communities list page is opened
	# 		And User opens community named Bella Fiore-25522250000
	# 		And User clicks on Flooring Extra rules Link under Community Management
	# 		And the first flooring extra rule is opened from the Flooring Extra Rules list page
	# 	When the 'Change' button is clicked in the Flooring Extra Rules Editor Page
	# 	Then the flooring Extra Selector dialog is displayed in the Flooring Extra Rules Editor Page

	#CM - Open - Flooring Extra rules - Edit - Change Plans and Take offs
	@tc:2214 @clickthrough @communityManagement @bvt
	Scenario Outline: CM_II_11_Verify_Community_Flooring_ExtraRules_Open_ChangePlansAndTakeOffs_Button_Click
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When open button is clicked for community named <Community_Name>
		And User clicks on Flooring Extra rules Link under Community Management
		And the first flooring extra rule is opened from the Flooring Extra Rules list page
		And the 'Change Plans and Takeoffs' button is clicked in the Flooring Extra Rules Editor Page
		Then the Change Plans and Takeoffs dialog is displayed in the Flooring Extra Rules Editor Page
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |


	#CM - Open - Floor Plans - New
	@tc:2215 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_II_12_Verify_Community_Floorplan_New_Button_Click
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'New' button is clicked in the Floor Plan List page
		Then the Community Floor Plan Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit
	@tc:2216 @clickthrough @communityManagement
	Scenario Outline: CM_II_13_Verify_Community_Floorplan_Edit_Button_Click
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		Then the Community Floor Plan Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit - Upload New
	#151
	@tc:2217 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_II_14_Verify_Community_Floorplan_Edit_Upload_New_TracerDiagram_Link_Click
		Given HDS Home page is displayed
		And Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		And the 'Upload New' link is clicked in the Community Floor Plan Editor page
		Then a new window for uploading new tracer diagram to the community floor plan editor page is displayed
		Then Close 'tracerDiagram' window
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit - Upload New
	@tc:2218 @clickthrough @communityManagement
	Scenario Outline: CM_II_15_Verify_Community_Floorplan_Edit_Update_Image_Link_Click
		Given HDS Home page is displayed
		And Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		And the 'Update Image' link is clicked for the first diagram listed in the Community Floor Plan Editor page
		Then a new window for uploading new tracer diagram to the community floor plan editor page is displayed
		Then Close 'tracerDiagram' window
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit - Import Diagram
	@tc:2219 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_II_16_Verify_Community_Floorplan_Edit_Import_TracerDiagram_Link_Click
		Given HDS Home page is displayed
		And Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		And the 'Import Diagrams' link is clicked in the Community Floor Plan Editor page
		Then a new window for importing tracer diagrams to the community floor plan editor page is displayed
		Then Close 'tracerDiagram' window
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit - Edit Diagram
	@tc:2220 @clickthrough @communityManagement
	Scenario Outline: CM_II_17_Verify_Community_Floorplan_Edit_TracerDiagram_Link_Click
		Given HDS Home page is displayed
		And Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		And the 'Edit' link is clicked for the first diagram listed in the Community Floor Plan Editor page
		Then a Tracer diagram editor window is displayed for the floor plan
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit - Create Diagram
	@tc:2221 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_II_18_Verify_Community_Floorplan_Edit_Create_TrcerDiagram_Link_Click
		Given HDS Home page is displayed
		And Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		And the 'Create Diagram' link is clicked for the first background Image listed in the Community Floor Plan Editor page
		Then a Tracer diagram editor window is displayed for the floor plan
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  - Copy
	@tc:2222 @clickthrough @communityManagement
	Scenario Outline: CM_II_19_Verify_Community_Floorplan_Copy_Button_Click
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the Copy button is clicked in the Community Floor Plan list page
		Then the Floor Plan Copy page for the community is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  - Rooms
	@tc:2223 @clickthrough @communityManagement
	Scenario Outline: CM_II_20_Verify_Community_Floorplan_Rooms_Button_Click
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Rooms' button is clicked for the first plan listed in the Floor Plan List page
		Then the room editor page for the Community floor plan is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  - Rooms - Add New Room
	@tc:2224 @clickthrough @bvt @communityManagement1
	Scenario Outline: CM_II_21_Verify_Community_Floorplan_Rooms_AddNewRoom_Button_Click
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Rooms' button is clicked for the first plan listed in the Floor Plan List page
		And the Add New Room button is clicked in the Room editor page for the community floor plan
		Then a new row is added in the Room editor page of the community floor plan
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |
