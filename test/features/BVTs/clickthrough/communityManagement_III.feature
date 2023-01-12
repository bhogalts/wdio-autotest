@test
Feature: HDS Community_Management_III Test-Suite

	Feature Description "This Feature validates the critical functionalities in Community Management section-CW Expand ALL Rooms cases. Continued from CM_II"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin
	# #CM - Open - Floor Plans  -  - CW Structure - Expand All Rooms
	# #149
	@tc:2236 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_III_21_Verify_Community_FloorPlan_CW_Strucutre_Page_ExpandAllRooms
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plan Link under Community Management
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
		And User clicks on Floor Plan Link under Community Management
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
		And User clicks on Floor Plan Link under Community Management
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
		And User clicks on Floor Plan Link under Community Management
		And the 'Details' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		And the Expand All Rooms button is clicked in the CW community details page
		And the collapse All button is clicked in the CW community details page
		Then all the rooms in the CW community details page are collapsed
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |



