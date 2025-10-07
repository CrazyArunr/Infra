// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
/* eslint-disable */

frappe.query_reports["S0 Daily Activity"] = {
	"filters": [
	         {
            "fieldname": "select",
            "fieldtype": "Select",
            "label": "Select",
            "options": ["Activity","Measurement"]
            
            },
            {
				"fieldname": "cost_centre_name",
				"fieldtype": "Data",
				"label": "Cost Centre Name",
				
		    },
		    {
				"fieldname": "work_ref_no",
				"fieldtype": "Data",
				"label": "Work Ref No",
				
		    },
		    {
				"fieldname": "work_description",
				"fieldtype": "Data",
				"label": "Work Description",
				
		    },
			{
				"fieldname": "dpr_no",
				"fieldtype": "Data",
				"label": "DPR No",
				
			},
			{
				"fieldname": "date",
				"fieldtype": "Date",
				"label": "DPR Date",
			},
			{
				"fieldname": "engineer_name",
				"fieldtype": "Link",
				"label": "Engineer Name",
				"options": "Employee"
			},
			{
				"fieldname": "section_incharge_name",
				"fieldtype": "Link",
				"label": "Section Incharge Name",
				"options": "Employee"
		   },
			{
				"fieldname": "planning_manager_name",
				"fieldtype": "Link",
				"label": "Planning Manager Name",
				"options": "Employee"
				
		    },
			{
				"fieldname": "project_manager_name",
				"fieldtype": "Link",
				"label": "Project Manager Name",
				"options": "Employee"
				
			},
			
	]
};
