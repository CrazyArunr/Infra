// Copyright (c) 2024, tridots and contributors
// For license information, please see license.txt
/* eslint-disable */

frappe.query_reports["SO Daily"] = {
    "filters": [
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
            "fieldname": "dpr_date",
            "fieldtype": "Date",
            "label": "DPR Date",
        },
        {
            "fieldname": "engineer_name",
            "fieldtype": "Data",
            "label": "Engineer Name",
        },
        {
            "fieldname": "section_incharge_name",
            "fieldtype": "Data",
            "label": "Section Incharge Name",
        },
        {
            "fieldname": "planning_manager_name",
            "fieldtype": "Data",
            "label": "Planning Manager Name",
        },
        {
            "fieldname": "project_manager_name",
            "fieldtype": "Data",
            "label": "Project Manager Name",
        },
    ]
}
