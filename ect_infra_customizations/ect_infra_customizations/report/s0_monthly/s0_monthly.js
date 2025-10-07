// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
/* eslint-disable */

frappe.query_reports["S0 Monthly"] = {
	"filters": [
    
        {
            "fieldname": "name_of_work",
            "fieldtype": "Link",
            "label": "Name OF Work",
            "options": "Name Of The Work",
        },
        {
            "fieldname": "work_breakdown_structure",
            "fieldtype": "Link",
            "label": "Work Breakdown Structure",
            "options": "Work Breakdown Structure I"
        },
        {
            "fieldname": "work_breakdown_structure_ii",
            "fieldtype": "Link",
            "label": "Work Breakdown Structure II",
            "options": "Work Breakdown Structure II"
        },
        {
            "fieldname": "work_breakdown_structure_iii",
            "fieldtype": "Link",
            "label": "Work Breakdown Structure III",
            "options": "Work Breakdown Structure III"
        },
       
    ],
        after_datatable_render: table_instance => {
        frappe.query_report.datatable.removeColumn(0)},
};
