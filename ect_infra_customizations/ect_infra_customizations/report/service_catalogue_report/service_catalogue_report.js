// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
/* eslint-disable */

frappe.query_reports["Service Catalogue Report"] = {
	"filters": [
        {
            "fieldname": "service_group",
            "fieldtype": "Link",
            "options":"Service Group",
			"label": "Service Group",
		},
		{
            "fieldname": "nature_of_work",
            "fieldtype": "Link",
            "options":"Nature Of Work",
			"label": "Nature Of Work",
			
        },
         {
            "fieldname": "service_code_generate",
            "fieldtype": "Link",
            "options": "Service Code Creation",
            "label": "Service Code Generate",
        },
	]
};
