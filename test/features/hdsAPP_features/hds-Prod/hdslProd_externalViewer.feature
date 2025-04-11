@test
Feature: HDS Design_Center_External_Viewer_Images Test-Suite

	Feature Description "This Feature validates the images loaded in CW and Flooring External_Viewer pages"
	"This feature is not included in regular hds test runs - this would run manually only after release deployed on the production - to smoke test"
	# //CW

	# https://hds.interiorlogicgroup.com/dc__external_cw_viewer.aspx?ScenarioID=97912&AreaIDs=100794,100795,100796,100797,100798,100799,100800,100801,100802,100803,100804&ui=on

	# Flooring

	# https://hds.interiorlogicgroup.com/dc__external_floorplan_viewer.aspx?subscriberID=53&fdsid=421265&roomGraphID=188556&signature=on&buyer=on

	# with anchors

	# ILG Demo, Tatooine - DMH, Plan 4042, Daniel Craig JobID=197804

	# https://hds.interiorlogicgroup.com/dc__external_floorplan_viewer.aspx?subscriberID=53&fdsid=421265&roomGraphID=188556&roomgrid=927417

	# Multi viewer

	# https://hds.interiorlogicgroup.com/dc__external_floorplan_multi_viewer.aspx?SubscriberID=110&FloorPlanIDs=40426,40431,40441,40449,40443,40446,40448,40444,40440,40445,40442,40447&reversed=0&ui=on

	# Column display and image size

	# https://hds.interiorlogicgroup.com/dc__external_cw_viewer.aspx?ScenarioID=95849&AreaIDs=92650,92652,92593&&scale=80&text=100&headline=100&colmax=4&columns=3&ui=on

	@tc:Ext01 @staging @regression @wip1
	Scenario Outline: DC_01_III_Validate_the_Images_Displayed_in_dc__external_cw_viewer_Page
		Given open the DC__external_viewer page for a CW Scenario
		Then validate the images dispalyed correctly in CW Diagram External Viewer page

	@tc:Ext02 @staging @regression @wip
	Scenario Outline: DC_02_III_Validate_the_Image_Displayed_in_dc__external_floorplan_viewer_Page
		Given open the DC__external_floorplan_viewer page for a flooring scenario
		Then validate the image dispalyed correctly in Floor Plan Diagram Tracer page

	@tc:Ext03 @staging @regression @wip
	Scenario Outline: DC_03_III_Validate_the_Image_Displayed_with_Anchor_in_dc__external_floorplan_viewer_Page
		Given open the DC__external_floorplan_viewer page for a Flooring Scenario having anchors
		Then validate the image dispalyed correctly in Floor Plan Diagram Tracer page having anchors

	@tc:Ext01 @staging @regression @wip
	Scenario Outline: DC_04_III_Validate_the_Images_Displayed_in_dc__external_cw_viewer_Page_with_column_display_and_image_size
		Given open the DC__external_viewer page for a CW Scenario with column display and image size
		Then validate the images dispalyed correctly in CW Diagram External Viewer page

	@tc:Ext04 @staging @regression @wip
		Scenario Outline: DC_05_III_Validate_the_Image_Displayed_in_dc__external_floorplan_multi_viewer_Page
		Given open the DC__external_floorplan_multi_viewer page for a Flooring Scenario
		Then validate the images dispalyed correctly in Floor Plan Diagram Multi Viewer page
		







