# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe

def execute(filters=None):
    columns, data = get_columns(), get_data(filters)
    return columns, data

def get_columns():
    columns = [
        {
            "fieldname": "cost_centre_name",
            "fieldtype": "data",
            "label": "Cost Centre Name",
        },
        {
            "fieldname": "name_of_the_work_code",
            "fieldtype": "Data",
            "label": "WORK ID"
        },
        {
            "fieldname": "name_of_work",
            "fieldtype": "Link",
            "options": "Name Of The Work",
            "label": "Name Of Work"
        },
        {
            "fieldname": "work_breakdown_structure_code_i",
            "fieldtype": "Data",
            "label": "WBS1 ID"
        },
        {
            "fieldname": "work_breakdown_structure",
            "fieldtype": "Link",
            "options": "Work Breakdown Structure I",
            "label": "Work Breakdown Structure I"
        },
        {
            "fieldname": "work_breakdown_structure_code_ii",
            "fieldtype": "Data",
            "label": "WBS2 ID"
        },
        {
            "fieldname": "work_breakdown_structure_ii",
            "fieldtype": "Link",
            "options": "Work Breakdown Structure II",
            "label": "Work Breakdown Structure II"
        },
        {
            "fieldname": "work_breakdown_structure_code_iii",
            "fieldtype": "Data",
            "label": "WBS3 ID"
        },
        {
            "fieldname": "work_breakdown_structure_iii",
            "fieldtype": "Link",
            "options": "Work Breakdown Structure III",
            "label": "Work Breakdown Structure III"
        },
        {
            "fieldname": "uom",
            "fieldtype": "Data",
            "label": "UOM"
        },
        {
            "fieldname": "boq_qty",
            "fieldtype": "Int",
            "label": "BOQ Qty"
        },
        {
            "fieldname": "achieved_qty",
            "fieldtype": "Int",
            "label": "Achieved Qty"
        },
        {
            "fieldname": "current_qty",
            "fieldtype": "Int",
            "label": "Current Qty"
        }
    ]
    return columns

def get_data(filters):
    conditions = ""
    if filters.get("cost_centre_name"):
        conditions += f" AND SD.cost_centre_name LIKE '{filters.get('cost_centre_name')}'"

    query = f"""
    SELECT
        SD.cost_centre_name,
       SD.name_of_the_work_code,
       SD.name_of_work,
       SD.work_breakdown_structure_code_i,
       SD.work_breakdown_structure,
       SD.work_breakdown_structure_code_ii,
       SD.work_breakdown_structure_ii,
       SD.work_breakdown_structure_code_iii,
       SD.work_breakdown_structure_iii,
       SD.uom,
       SD.boq_qty,
       SD.achieved_qty,
       SD.current_qty
    FROM
        `tabSO Daily Detail` AS SDD
    INNER JOIN
        `tabSO Daily` AS SD
    ON 
        SD.name = SDD.parent
    WHERE
        1=1
        {conditions}
    ORDER BY
        SDD.name_of_the_work_code
    """

    data = frappe.db.sql(query, as_dict=True)
    return data
