@test
Feature: HDS Community_Management_III Test-Suite

	Feature Description "This Feature validates the critical functionalities in Community Management section-CW Expand ALL Rooms cases. Continued from CM_II"

	Background: Pre Login as HDS Admin
		Given I am logged in to HDS as a Admin

	#CM - Open - Floor Plans  -  - Flooring Take off
	@tc:2225 @clickthrough @communityManagement @wip
	Scenario Outline: CM_III_01_Verify_Community_FloorPlan_Flooring_TakeOffs_page
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the takeoff option in the Flooring drop down of the first floor plan listed is clicked
		Then the takeoff page for the community floor plan is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - Flooring Take off - Allowance Comparison
	@tc:2226 @clickthrough @bvt @communityManagement @wip
	Scenario Outline: CM_III_02_Verify_Community_FloorPlan_FlooringTakeOffs_AllowanceComparison
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the takeoff option in the Flooring drop down of the first floor plan listed is clicked
		And the 'Allowance Comparison' button is clicked in the community floorplan Takeoffs page
		Then the Allowance Comparison modal is displayed in the Community floorplan Takeoffs page
		Then Close "AllowanceComparison" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - Flooring Take off - Edit Rule
	@tc:2227 @clickthrough @communityManagement
	Scenario Outline: CM_III_03_Verify_Community_FloorPlan_FlooringTakeOffs_editRule
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the takeoff option in the Flooring drop down of the first floor plan listed is clicked
		And the edit rule button is clicked for a randomly selected room in the community floorplan takeoff page
		Then the Edit Takeoff Extra Rule modal is displayed in the community floorplan takeoff page
		And Close "EditTakeoffExtraRule" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - Flooring Take off - Add Takeoff
	@tc:2228 @clickthrough @communityManagement @wip
	Scenario Outline: CM_III_04_Verify_Community_FloorPlan_FlooringTakeOffs_Add_TakeOff
		Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the takeoff option in the Flooring drop down of the first floor plan listed is clicked
		And the Add Takeoff button is clicked in the community flooring takeoff page
		Then a new row is added to the takeoff table of the community flooring takeoff page
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# CM - Open - Floor Plans  -  - Flooring Take off - Alternate room configuration page
	#19
	@tc:2229 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_III_05_Verify_Community_FloorPlan_FlooringTakeOffs_Alternate_Room_Configuration_page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the takeoff option in the Flooring drop down of the first floor plan listed is clicked
		And the 'Alternate Room Configuration' button is clicked in the Community floor plan take off page
		Then The Alternate Room Configuration page of the community floor plan is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |
	#CM - Open - Floor Plans  -  - Flooring Control
	#159
	@tc:2230 @clickthrough @communityManagement
	Scenario Outline: CM_III_06_Verify_Community_FloorPlan_Flooring_Control
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the Control option in the Flooring drop down of the first floor plan listed is clicked
		Then Product control By Area page of the selected Community floor plan is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - Window Treatmnt - import temlate
	#165
	@tc:2232 @clickthrough @communityManagement
	Scenario Outline: CM_III_07_Verify_Community_FloorPlan_Window_Treatment_ImportTemplate
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the Import Template option in the Window Treatments drop down of the first floor plan listed is clicked
		Then the Import Window Treatement Template modal is displayed in the Community floorplan list page
		Then Close "ImportWindowTreatementTemplate" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans - CW Structure
	#161
	@tc:2233 @clickthrough @communityManagement
	Scenario Outline: CM_III_08_Verify_Community_FloorPlan_CW_Structure_Page
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Structure' option in the Counter & Wall dropdown of the first floorplan listed in the floor plans page is clicked
		Then the community Counter and Wall structure page for the floor plan is loaded
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - CW Structure - Copy Area
	#152
	@tc:2234 @clickthrough @communityManagement
	Scenario Outline: CM_III_09_Verify_Community_FloorPlan_CW_Structure_Page_CopyAreaModal_for_Entry
		# Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		#	And User navigates to the Community CW structure page for floor plan named testPlan2
		And the 'Structure' option in the Counter & Wall dropdown of the first floorplan listed in the floor plans page is clicked
		#When clicked Kitchen room expand button in the community CW structure page ##
		When expand button is clicked for Entry room in the community CW structure page
		And the copy button for the area displayed is clicked in the community CW structure page
		Then the modal for copying area is displayed in the community CW structure page
		Then Close "CopyingArea" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	@tc:2234 @clickthrough @communityManagement
	Scenario Outline: CM_III_10_Verify_Community_FloorPlan_CW_Structure_Page_CopyAreaModal_for_Kitchen
		# Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		#	And User navigates to the Community CW structure page for floor plan named testPlan2
		And the 'Structure' option in the Counter & Wall dropdown of the first floorplan listed in the floor plans page is clicked
		When expand button is clicked for bath room in the community CW structure page
		And the copy button for the area displayed is clicked in the community CW structure page
		Then the modal for copying area is displayed in the community CW structure page
		Then Close "CopyingArea" Modal
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |


	# #CM - Open - Floor Plans  -  - CW Structure - copy structure/detail
	# #171
	# @tc:2235 @clickthrough @communityManagement
	# Scenario Outline: CM_III_20_Verify_Community_FloorPlan_CW_Structure_Page_copy Structure/detail button
	# 	Given HDS Home page is displayed
	# 	And Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Floor Plans link under Community Management
	# 	And User navigates to the Community CW structure page for floor plan
	# 	And the Copy Structure or Detail button is clicked in the community CW structure page
	# 	Then the Floor Plan Copy page for the community is loaded
	# 	Examples:
	# 		| Community_Name   |
	# 		| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - CW Structure - Add New Room
	#162
	@tc:2238 @clickthrough @bvt @communityManagement
	Scenario Outline: CM_III_11_Verify_Community_FloorPlan_CW_Structure_Page_AddNewRoom
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Structure' option in the Counter & Wall dropdown of the first floorplan listed in the floor plans page is clicked
		And the 'Add New Room' button is clicked in the Community CW Structure page
		Then the modal for adding new room to the Community CW structure page is displayed
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	@tc:2234 @clickthrough @communityManagement @wip
	Scenario Outline: CM_III_12_Verify_Community_CW_Floorplan_Structure_Page_Edit_Description_Save_All
		# Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Structure' option in the Counter & Wall dropdown of the first floorplan listed in the floor plans page is clicked
		When expand button is clicked for Entry room in the community CW structure page
		When room description is modified with some dummy text
		Then click on Save-All button to save the data and a success message appears successfully
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	#CM - Open - Floor Plans  -  - CW Structure -Copy Structure/Detail
	#163
	@tc:2239 @clickthrough @communityManagement @wip
	Scenario Outline:  CM_III_13_Verify_Community_FloorPlan_CW_Details_Page_and_modify_Entryroom_allowance
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Details' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		Then the community Counter and Wall details page for the floor plan is loaded
		When expand button is clicked for Entry Room in the community CW Details page
		When Allowance value is modified for the room
		Then click on Save-All button to save the data and a success message appears successfully

		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# #CM - Open - Floor Plans  -  - CW Structure - Expand All Rooms
	# #149
	@tc:2236 @clickthrough @bvt @communityManagement @wip
	Scenario Outline: CM_III_14_Verify_Community_FloorPlan_CW_Structure_Page_ExpandAllRooms_and_CollapseAllRooms
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Structure' option in the Counter & Wall dropdown of the first floorplan listed in the floor plans page is clicked
		And Expand All Rooms button is clicked in the community CW structure page
		Then all the rooms in the CW community structure page are expanded
		And the Collapse All button is clicked in the CW community structure page
		Then all the rooms in the CW community structure page are collapsed
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# merged with CM_III_13
	# #CM - Open - Floor Plans  -  - CW Structure - Collapse All Rooms
	# #129
	# @tc:2237 @clickthrough @communityManagement @wip
	# Scenario Outline: CM_III_15_Verify_Community_FloorPlan_CW_Structure_Page_CollapseAllRooms
	# 	#Given HDS Home page is displayed
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Floor Plans link under Community Management
	# 	And the 'Structure' option in the Counter & Wall dropdown of the first floorplan listed in the floor plans page is clicked
	# 	And Expand All Rooms button is clicked in the community CW structure page
	# 	And the Collapse All button is clicked in the CW community structure page
	# 	Then all the rooms in the CW community structure page are collapsed
	# 	Examples:
	# 		| Community_Name   |
	# 		| Westford 3s PH 2 |
	#CM - Open - Floor Plans  -  - CW Details - Expand All Rooms
	#164
	@tc:2240 @clickthrough @communityManagement @wip
	Scenario Outline: CM_III_16_Verify_Community_FloorPlan_CW_Details_Page_ExpandAll_and_CollpseAll_Rooms
		#Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		When User opens community named <Community_Name>
		And User clicks on Floor Plans link under Community Management
		And the 'Details' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
		And the Expand All Rooms button is clicked in the CW community details page
		Then all the rooms in the CW community details page are expanded
		And the collapse All button is clicked in the CW community details page
		Then all the rooms in the CW community details page are collapsed
		Examples:
			| Community_Name   |
			| Westford 3s PH 2 |

	# #CM - Open - Floor Plans  -  - CW Details - Collapse All Rooms
	# #136
	# @tc:2242 @clickthrough @bvt @communityManagement @wip
	# Scenario Outline: CM_III_17_Verify_Community_FloorPlan_CW_Details_Page_Collapse_All
	# 	#Given HDS Home page is displayed
	# 	Given Communities page link under Community Management Menu is clicked
	# 	When User opens community named <Community_Name>
	# 	And User clicks on Floor Plans link under Community Management
	# 	And the 'Details' option in the Counter and Wall drop down of the first floor plan listed in the community floor plan page is clicked
	# 	And the Expand All Rooms button is clicked in the CW community details page
	# 	And the collapse All button is clicked in the CW community details page
	# 	Then all the rooms in the CW community details page are collapsed
	# 	Examples:
	# 		| Community_Name   |
	# 		| Westford 3s PH 2 |


	@tc:2242 @clickthrough @Floorplan @wip
	Scenario Outline: CM_III_18_Community_Floorplan_Copy_Floorplan_with_Counter_Wall_Option
		# Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		# When User opens community named <Community_Name>
		Given Open Floor Plans page under the Community Management menu for the Community_Id <Community_Id>
		And User clicks on Floor Plans link under Community Management
		When User clicks Copy button to copy floorplan to open dm__floorplan_copy page opens
		When User selects <floorplanName> from the dropdown to copy flooplan with checking the Include Counter & Wall
		And Copy button is clicked and accept the Alert to submit the page
		Examples:
			| Community_Id | Community_Name                 | floorplanName    | IncludeCW |
			| 4673         | 19Dec E2Ecopy Westford_3s_PH_2 | Copy of Eastwood | true      |

	@tc:2243 @clickthrough @floorplan @wip
	Scenario Outline: CM_III_19_Community_Floorplan_Copy_Floorplan_Without_Counter_Wall_And_Copy_CW_Strucure_Details
		# Given HDS Home page is displayed
		Given Communities page link under Community Management Menu is clicked
		Given Open Floor Plans page under the Community Management menu for the Community_Id <Community_Id>
		When User clicks Copy button to copy floorplan to open dm__floorplan_copy page opens
		When User selects <floorplanName> from the dropdown to copy flooplan without checking the Include Counter & Wall
		And Copy button is clicked and accept the Alert to submit the page
		When Edit button is clicked to open Plan Information page
		Then Floorplan Number and Name are edited and page is saved
		When User clicks on Sructure link under Counter & Wall button in Floor Plans page
		When User clicks Copy Strucure-Details button in CW Structure Editor page to copy floorplan <floorplanCopy>
		Examples:
			| Community_Id | Community_Name                 | floorplanName    | IncludeCW | floorplanCopy |
			| 4673         | 19Dec E2Ecopy Westford_3s_PH_2 | Copy of Eastwood | false     | Eastwood      |

	@tc:2244 @clickthrough @floorplan @wip1
	Scenario Outline: CM_III_20_Community_Floorplan_Delete_a_Floorplan
		Given Communities page link under Community Management Menu is clicked
		Given Open Floor Plans page under the Community Management menu for the Community_Id <Community_Id>
		When User clicks on Delete button to delete the floorplan
		Examples:
			| Community_Id |
			| 4673         |

