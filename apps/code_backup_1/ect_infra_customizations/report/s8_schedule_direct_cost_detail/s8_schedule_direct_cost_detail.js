// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
/* eslint-disable */

frappe.query_reports["S8 Schedule Direct Cost Detail"] = {
    "filters": [
         {
            "fieldname": "select",
            "fieldtype": "Select",
            "label": "Select",
            "options": ["Material Request","Purchase Order", "Purchase Invoice"]
            
            },
         {
            "fieldname": "job_no",
            "fieldtype": "Link",
            "options": "Job Register",
            "label": "Job No",
            "reqd": 1,
            "get_query": function () {
                return {
                    filters: [
                        ["status", "=", "Authorized"],
                        ["status_mis", "=", "Authorized"],
                        ["status_warehouse", "=", "Authorized"]
                    ]
                };
            }
        },
        
       
	]
};
