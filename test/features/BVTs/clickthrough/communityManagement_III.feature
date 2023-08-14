@test
Feature: HDS Community_Management_III Test-Suite

	Feature Description "This Feature validates the critical functionalities in Community Management section-CW Expand ALL Rooms cases. Continued from CM_II"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	#CM - Open - Floor Plans  -  - CW Structure - Copy Area
	#152
	@tc:2234 @clickthrough @communityManagement1
	Scenario Outline: CM_III_19_Verify_Community_FloorPlan_CW_Strucutre_Page_CopyAreaModal_for_Entry
		# Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan link under Community Management
		#	And User navigates to the Community CW structure page for floor plan named testPlan2
		And the 'Structure' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		#And clicked Expand All Rooms button in the community CW structure page
		#When clicked Kitchen room expand button in the community CW structure page ##
		When clicked Entry room expand button in the community CW structure page
		And the copy button for the area displayed is clicked in the community CW structure page
		Then the modal for copying area is displayed in the community CW structure page
		 Then Close "CopyingArea" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

@tc:2234 @clickthrough @communityManagement1
	Scenario Outline: CM_III_19.1_Verify_Community_FloorPlan_CW_Strucutre_Page_CopyAreaModal_for_Kitchen
		# Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan link under Community Management
		#	And User navigates to the Community CW structure page for floor plan named testPlan2
		And the 'Structure' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		#And clicked Expand All Rooms button in the community CW structure page
		When clicked Kitchen room expand button in the community CW structure page
		And the copy button for the area displayed is clicked in the community CW structure page
		Then the modal for copying area is displayed in the community CW structure page
		 Then Close "CopyingArea" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |


	# #CM - Open - Floor Plans  -  - CW Structure - copy structure/detail
	# #171
	# @tc:2235 @clickthrough @communityManagement
	# Scenario Outline: CM_II_20_Verify_Community_FloorPlan_CW_Strucutre_Page_copy Structure/detail button
	# 	Given HDS Home page is displayed
	# 	And Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Floor Plan link under Community Management
	# 	And User navigates to the Community CW structure page for floor plan
	# 	And the Copy Structure or Detail button is clicked in the community CW structure page
	# 	Then the Floor Plan Copy page for the community is loaded
	# 	Examples:
	# 		| Community_Name   |
	# 		| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - CW Structure - Add New Room
	#162
	@tc:2238 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_III_23_Verify_Community_FloorPlan_CW_Strucutre_Page_AddNewRoom
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan link under Community Management
		And the 'Structure' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		And the 'Add New Room' button is clicked in the Community CW Strucutre page
		Then the modal for adding new room to the Community CW structure page is displayed
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - CW Structure -Copy Structure/Detail
	#163
	@tc:2239 @clickthrough @communityManagement
	Scenario:  CM_III_24_Verify_Community_FloorPlan_CW_Details_Page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan link under Community Management
		And the 'Details' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		Then the community Counter and Wall details page for the floor plan is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |



	# #CM - Open - Floor Plans  -  - CW Structure - Expand All Rooms
	# #149
	@tc:2236 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_III_21_Verify_Community_FloorPlan_CW_Strucutre_Page_ExpandAllRooms
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan link under Community Management
		And the 'Structure' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		And clicked Expand All Rooms button in the community CW structure page
		Then all the rooms in the CW community strucutre page are expanded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# #CM - Open - Floor Plans  -  - CW Structure - Collapse All Rooms
	# #129
	@tc:2237 @clickthrough @communityManagement
	Scenario Outline: CM_III_22_Verify_Community_FloorPlan_CW_Strucutre_Page_CollapseAllRooms
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan link under Community Management
		And the 'Structure' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		And clicked Expand All Rooms button in the community CW structure page
		And the Collapse All button is clicked in the CW community strucutre page
		Then all the rooms in the CW community strucutre page are collapsed
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |
	#CM - Open - Floor Plans  -  - CW Details - Expand All Rooms
	#164
	@tc:2240 @clickthrough @communityManagement
	Scenario Outline: CM_III_25_Verify_Community_FloorPlan_CW_Details_Page_ExpandAll
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan link under Community Management
		And the 'Details' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		And the Expand All Rooms button is clicked in the CW community details page
		Then all the rooms in the CW community details page are expanded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - CW Details - Collapse All Rooms
	#136
	@tc:2241 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_III_26_Verify_Community_FloorPlan_CW_Details_Page_Collapse_All
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan link under Community Management
		And the 'Details' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		And the Expand All Rooms button is clicked in the CW community details page
		And the collapse All button is clicked in the CW community details page
		Then all the rooms in the CW community details page are collapsed
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |



