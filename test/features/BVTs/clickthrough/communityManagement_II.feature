@test
Feature: HDS Community_Management_II Test-Suite

	Feature Description "This Feature validates the critical functionalities in Community Management section. continued from  CM_II_"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	#CM - Open - Floor Plans - New
	@tc:2215 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_II_01_Verify_Community_FloorPlan_New
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the 'New' button is clicked in the Floor Plan List page
		Then the Community Floor Plan Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit
	@tc:2216 @clickthrough @communityManagement
	Scenario Outline: CM_II_02_Verify_Community_FloorPlan_Edit
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		Then the Community Floor Plan Editor page is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit - Upload New
	#151
	@tc:2217 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_II_03_Verify_Community_FloorPlan_Edit_Upload_New_TracerDiagram
		Given HDS Home page is displayed
		And Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		And the 'Upload New' link is clicked in the Community Floor Plan Editor page
		Then A new window for uploading new tracer diagram to the community floor plan editor page is displayed
		Then Close 'tracerDiagram' window
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit - Upload New
	@tc:2218 @clickthrough @communityManagement
	Scenario Outline: CM_II_04_Verify_Community_FloorPlan_Edit_Update_Image_link
		Given HDS Home page is displayed
		And Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		And the 'Update Image' link is clicked for the first diagram listed in the Community Floor Plan Editor page
		Then A new window for uploading new tracer diagram to the community floor plan editor page is displayed
		Then Close 'tracerDiagram' window
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit - Import Diagram
	@tc:2219 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_II_05_Verify_Community_FloorPlan_Edit_Import_TracerDiagram
		Given HDS Home page is displayed
		And Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		And the 'Import Diagrams' link is clicked in the Community Floor Plan Editor page
		Then A new window for importing tracer diagrams to the community floor plan editor page is displayed
		Then Close 'tracerDiagram' window
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit - Edit Diagram
	@tc:2220 @clickthrough @communityManagement
	Scenario Outline: CM_II_06_Verify_Community_FloorPlan_Edit_TracerDiagram
		Given HDS Home page is displayed
		And Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		And the 'Edit' link is clicked for the first diagram listed in the Community Floor Plan Editor page
		Then A Tracer diagram editor window is displayed for the floor plan
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - Edit - Create Diagram
	@tc:2221 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_II_07_Verify_Community_FloorPlan_Edit_Create_TrcerDiagram
		Given HDS Home page is displayed
		And Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the 'Edit' button is clicked for the first plan listed in the Floor Plan List page
		And the 'Create Diagram' link is clicked for the first background Image listed in the Community Floor Plan Editor page
		Then A Tracer diagram editor window is displayed for the floor plan
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  - Copy
	@tc:2222 @clickthrough @communityManagement
	Scenario Outline: CM_II_08_Verify_Community_FloorPlan_Copy
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the Copy button is clicked in the Community Floor Plan list page
		Then the Floor Plan Copy page for the community is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  - Rooms
	@tc:2223 @clickthrough @communityManagement
	Scenario Outline: CM_II_09_Verify_Community_FloorPlan_Rooms
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the 'Rooms' button is clicked for the first plan listed in the Floor Plan List page
		Then the room editor page for the Community floor plan is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  - Rooms - Add New Room
	@tc:2224 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_II_10_Verify_Community_FloorPlan_Rooms_AddNewRoom
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the 'Rooms' button is clicked for the first plan listed in the Floor Plan List page
		And the Add New Room button is clicked in the Room editor page for the community floor plan
		Then A new row is added in the Room editor page of the community floor plan
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - Flooring Take off
	@tc:2225 @clickthrough @communityManagement
	Scenario Outline: CM_II_11_Verify_Community_FloorPlan_Flooring_TakeOffs_page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the takeoff option in the Flooring drop down of the first floor plan listed is clicked
		Then the takeoff page for the community floor plan is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - Flooring Take off - Allowance Comparison
	@tc:2226 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_II_12_Verify_Community_FloorPlan_FlooringTakeOffs_AllowanceComparison
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the takeoff option in the Flooring drop down of the first floor plan listed is clicked
		And the 'Allowance Comparison' button is clicked in the commpunity floorplan Takeoffs page
		Then the Allowance Comparison modal is displayed in the Community floorplan Takeoffs page
		Then Close "AllowanceComparison" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - Flooring Take off - Edit Rule
	@tc:2227 @clickthrough @communityManagement
	Scenario Outline: CM_II_13_Verify_Community_FloorPlan_FlooringTakeOffs_editRule
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the takeoff option in the Flooring drop down of the first floor plan listed is clicked
		And the edit rule button is clicked for a randomly selected room in the community floorplan takeoff page
		Then the Edit Takeoff Extra Rule modal is displayed in the community floorplan takeoff page
		And Close "EditTakeoffExtraRule" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - Flooring Take off - Add Takeoff
	@tc:2228 @clickthrough @communityManagement
	Scenario Outline: CM_II_14_Verify_Community_FloorPlan_FlooringTakeOffs_Add_TakeOff
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the takeoff option in the Flooring drop down of the first floor plan listed is clicked
		And the Add Takeoff button is clicked in the community flooring takeoff page
		Then a new row is added to the takeoff table of the community flooring takeoff page
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# CM - Open - Floor Plans  -  - Flooring Take off - Alternate room configuration page
	#19
	@tc:2229 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_II_15_Verify_Community_FloorPlan_FlooringTakeOffs_Alternate_Room_Configuration_page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the takeoff option in the Flooring drop down of the first floor plan listed is clicked
		And the 'Alternate Room Configuration' button is clicked in the Community floor plan take off page
		Then The Alternate Room Configuration page of the community floor plan is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - Flooring Control
	#159
	@tc:2230 @clickthrough @communityManagement
	Scenario Outline: CM_II_16_Verify_Community_FloorPlan_Flooring_Control
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the Control option in the Flooring drop down of the first floor plan listed is clicked
		Then Product control By Area page of the selected Community floor plan is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - Window Treatmnt - import temlate
	#165
	@tc:2232 @clickthrough @communityManagement
	Scenario Outline: CM_II_17_Verify_Community_FloorPlan_Window_Treatment_ImportTemplate
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the Import Template option in the Window Treatments drop down of the first floor plan listed is clicked
		Then the Import Window Treatement Template modal is displayed in the Community floorplan list page
		Then Close "ImportWindowTreatementTemplate" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - CW Structure
	#161
	@tc:2233 @clickthrough @communityManagement
	Scenario Outline: CM_II_18_Verify_Community_FloorPlan_CW_Strucutre_Page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
		And the 'Structure' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		Then the community Counter and Wall structure page for the floor plan is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

## continues to CM_III -----

	# #CM - Open - Floor Plans  -  - CW Structure - Copy Area
	# #152
	# @tc:2234 @clickthrough @communityManagement
	# Scenario Outline: CM_II_19_Verify_Community_FloorPlan_CW_Strucutre_Page_CopyAreaModal
	# 	# Given HDS Home page is displayed
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Floor Plan Link under Community Management
	# 	#	And User navigates to the Community CW structure page for floor plan named testPlan2
	# 	And the 'Structure' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
	# 	#And clicked Expand All Rooms button in the community CW structure page
	# 	When clicked Kitchen room expand button in the community CW structure page
	# 	And the copy button for the area displayed is clicked in the community CW structure page
	# 	Then the modal for copying area is displayed in the community CW structure page
	# 	Then Close "CopyingArea" Modal
	# 	Examples:
	# 		| Community_Name   |
	# 		| Westford 3s PH 2 |


	# # #CM - Open - Floor Plans  -  - CW Structure - copy structure/detail
	# # #171
	# # @tc:2235 @clickthrough @communityManagement
	# # Scenario Outline: CM_II_20_Verify_Community_FloorPlan_CW_Strucutre_Page_copy Structure/detail bttn
	# # 	Given HDS Home page is displayed
	# # 	And Communities page link under Community Management Menu is clicked
	# # 	When User opens community named <Community_Name>
	# # 	And User clicks on Floor Plan Link under Community Management
	# # 	And User navigates to the Community CW structure page for floor plan
	# # 	And the Copy Structure or Detail button is clicked in the community CW structure page
	# # 	Then the Floor Plan Copy page for the community is loaded
	# # 	Examples:
	# # 		| Community_Name   |
	# # 		| Westford 3s PH 2 |

	# #CM - Open - Floor Plans  -  - CW Structure - Add New Room
	# #162
	# @tc:2238 @clickthrough @bvt @communityManagement
	# Scenario Outline: CM_II_23_Verify_Community_FloorPlan_CW_Strucutre_Page_AddNewRoom
	# 	#Given HDS Home page is displayed
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Floor Plan Link under Community Management
	# 	And the 'Structure' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
	# 	And the 'Add New Room' button is clicked in the Community CW Strucutre page
	# 	Then the modal for adding new room to the Community CW structure page is displayed
	# 	Examples:
	# 		| Community_Name   |
	# 		| Westford 3s PH 2 |

	# #CM - Open - Floor Plans  -  - CW Structure -Copy Structure/Detail
	# #163
	# @tc:2239 @clickthrough @communityManagement
	# Scenario:  CM_II_24_Verify_Community_FloorPlan_CW_Details_Page
	# 	#Given HDS Home page is displayed
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Floor Plan Link under Community Management
	# 	And the 'Details' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
	# 	Then the community Counter and Wall details page for the floor plan is loaded
	# 	Examples:
	# 		| Community_Name   |
	# 		| Westford 3s PH 2 |

#  #moved to CM_III : Expand All Rooms

# #CM - Open - Floor Plans  -  - CW Details - Expand All Rooms
# #164
# @tc:2240 @clickthrough @communityManagement
# Scenario Outline: CM_II_25_Verify_Community_FloorPlan_CW_Details_Page_ExpandAll
# 	#Given HDS Home page is displayed
# 	Given Communities page link under Community Management Menu is clicked
# 	When User opens community named <Community_Name>
# 	And User clicks on Floor Plan Link under Community Management
# 	And the 'Details' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
# 	And the Expand All Rooms button is clicked in the CW community details page
# 	Then all the rooms in the CW community details page are expanded
# 	Examples:
# 		| Community_Name   |
# 		| Westford 3s PH 2 |

# #CM - Open - Floor Plans  -  - CW Details - Collapse All Rooms
# #136
# @tc:2241 @clickthrough @bvt @communityManagement
# Scenario Outline: CM_II_26_Verify_Community_FloorPlan_CW_Details_Page_Collapse_All
# 	#Given HDS Home page is displayed
# 	Given Communities page link under Community Management Menu is clicked
# 	When User opens community named <Community_Name>
# 	And User clicks on Floor Plan Link under Community Management
# 	And the 'Details' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
# 	And the Expand All Rooms button is clicked in the CW community details page
# 	And the collapse All button is clicked in the CW community details page
# 	Then all the rooms in the CW community details page are collapsed
# 	Examples:
# 		| Community_Name   |
# 		| Westford 3s PH 2 |


# # #CM - Open - Floor Plans  -  - CW Structure - Expand All Rooms
# # #149
# @tc:2236 @clickthrough @bvt @communityManagement
# Scenario Outline: CM_II_21_Verify_Community_FloorPlan_CW_Strucutre_Page_ExpandAllRooms
# 	#Given HDS Home page is displayed
# 	Given Communities page link under Community Management Menu is clicked
# 	When User opens community named <Community_Name>
# 	And User clicks on Floor Plan Link under Community Management
# 	And the 'Structure' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
# 	And clicked Expand All Rooms button in the community CW structure page
# 	Then all the rooms in the CW community strucutre page are expanded
# 	Examples:
# 		| Community_Name   |
# 		| Westford 3s PH 2 |

# # #CM - Open - Floor Plans  -  - CW Structure - Collapse All Rooms
# # #129
# @tc:2237 @clickthrough @communityManagement
# Scenario Outline: CM_II_22_Verify_Community_FloorPlan_CW_Strucutre_Page_CollapseAllRooms
# 	#Given HDS Home page is displayed
# 	Given Communities page link under Community Management Menu is clicked
# 	When User opens community named <Community_Name>
# 	And User clicks on Floor Plan Link under Community Management
# 	And the 'Structure' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
# 	And clicked Expand All Rooms button in the community CW structure page
# 	And the Collapse All button is clicked in the CW community strucutre page
# 	Then all the rooms in the CW community strucutre page are collapsed
# 	Examples:
# 		| Community_Name   |
# 		| Westford 3s PH 2 |
