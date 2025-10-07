// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
/* eslint-disable */

frappe.query_reports["Material Catalogue Report"] = {
	"filters":
		[
		
		    {
            "fieldname": "group_code",
            "fieldtype": "Link",
            "options":"Material Category",
			"label": "Material Category Code",
			
			
            },
			 {
            "fieldname": "name",
            "fieldtype": "Link",
            "options":"Material Group Category",
			"label": "Material Group",
			get_query: function () {
				const name = frappe.query_report.get_filter_value("group_code");
				return {
					filters: {group_code: name },
				};
			},
            },
			
			{
				"fieldname": "moc",
				"fieldtype": "Link",
                "options":"Material Class I",
				"label": "MOC",
				get_query: function () {
				const name = frappe.query_report.get_filter_value("name");
				return {
					filters: { material_category_code: name },
				};
			},
			},
			{
				"fieldname": "material_status",
				"fieldtype": "Select",
				"label": "Status",
				"options": ["","Active","Inactive"]
			},
			{
				"fieldname": "from_price",
				"fieldtype": "Currency",
				"label": "From Price",
				
			},
			{
				"fieldname": "last_price",
				"fieldtype": "Currency",
				"label": "To Price",
				
			}
    
]

	
};
