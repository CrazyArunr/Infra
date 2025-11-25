# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe

def execute(filters=None):
    if filters.get("select") == "Activity":
        columns = get_activity_columns()
        data = get_activity_data(filters)
    else:
        columns = get_measurement_columns()
        data = get_measurement_data(filters)
    return columns, data

def get_activity_columns():
    return [
        
        {
            "fieldname": "name_of_the_work_code",
            "fieldtype": "Data",
            "label": "WORK ID",
            "width":200
        },
        {
            "fieldname": "name_of_work",
            "fieldtype": "Link",
            "options": "Name Of The Work",
            "label": "Name Of Work",
            "width":200
        },
        {
            "fieldname": "work_breakdown_structure_code_i",
            "fieldtype": "Data",
            "label": "WBS1 ID",
            "width":200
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
            "label": "WBS2 ID",
            "width":200
        },
        {
            "fieldname": "work_breakdown_structure_ii",
            "fieldtype": "Link",
            "options": "Work Breakdown Structure II",
            "label": "Work Breakdown Structure II",
            "width":200
        },
        {
            "fieldname": "work_breakdown_structure_code_iii",
            "fieldtype": "Data",
            "label": "WBS3 ID",
            "width":200
        },
        {
            "fieldname": "work_breakdown_structure_iii",
            "fieldtype": "Link",
            "options": "Work Breakdown Structure III",
            "label": "Work Breakdown Structure III",
            "width":200
        },
        {
            "fieldname": "uom",
            "fieldtype": "Data",
            "label": "UOM",
            "width":200
        },
        {
            "fieldname": "boq_qty",
            "fieldtype": "Int",
            "label": "BOQ Qty",
             "width":200
        },
        {
            "fieldname": "achieved_qty",
            "fieldtype": "Int",
            "label": "Achieved Qty",
             "width":200
        },
        {
            "fieldname": "current_qty",
            "fieldtype": "Int",
            "label": "Current Qty",
             "width":200
        },
      
    ]

def get_activity_data(filters):
    conditions = ""
    if filters.get("cost_centre_name"):
        conditions += f" AND SD.cost_centre_name LIKE '{filters.get('cost_centre_name')}'"
    if filters.get("dpr_no"):
        conditions += f" AND SD.dpr_no LIKE '{filters.get('dpr_no')}'"
    if filters.get("work_ref_no"):
        conditions += f" AND SD.work_ref_no LIKE '{filters.get('work_ref_no')}'"
    if filters.get("work_description"):
        conditions += f" AND SD.work_description LIKE '{filters.get('work_description')}'"
    if filters.get("date"):
        conditions += f" AND SDM.date LIKE '{filters.get('date')}'"
    if filters.get("engineer_name"):
        conditions += f" AND SD.engineer_name LIKE '{filters.get('engineer_name')}'"
    if filters.get("section_incharge_name"):
        conditions += f" AND SD.section_incharge_name LIKE '{filters.get('section_incharge_name')}'"
    if filters.get("planning_manager_name"):
        conditions += f" AND SD.planning_manager_name LIKE '{filters.get('planning_manager_name')}'"
    if filters.get("project_manager_name"):
        conditions += f" AND SD.project_manager_name LIKE '{filters.get('project_manager_name')}'"            
    

    query = f"""
    SELECT
        SD.dpr_no,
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
        SD.current_qty,
        SD.cost_centre_name,
        SD.work_ref_no,
        SD.work_description,
        SD.dpr_no,
        SDM.date,
        SD.engineer_name,
        SD.section_incharge_name,
        SD.planning_manager_name,
        SD.project_manager_name
        
    
    FROM
        `tabS0 Daily` AS SD
    INNER JOIN
        `tabSO Daily Measurement` AS SDM
    ON
     SDM.parent = SD.name         
    WHERE
        SD.workflow_state = "Authorized"  
        {conditions}
    ORDER BY
        SD.creation ASC
    """

    return frappe.db.sql(query, as_dict=True)


def get_measurement_columns():
    return [
        {
            "fieldname": "work_breakdown_struct",
            "fieldtype": "Link",
            "label": "Work Breakdown Structure",
            "options": "S0 Baseline",
            "width":300
        },
        {
            "fieldname": "dpr_no",
            "fieldtype": "Data",
            "label": "DPR No",
             "width":200
        },
        {
            "fieldname": "location",
            "fieldtype": "Data",
            "label": "Location",
             "width":200
        },
        {
            "fieldname": "vendor_code",
            "fieldtype": "Link",
            "options": "Supplier",
            "label": "Vendor Code",
             "width":200
        },
        {
            "fieldname": "vendor_name",
            "fieldtype": "Data",
            "label": "Vendor Name",
            "width":200
        },
         {
            "fieldname": "engineer_name",
            "fieldtype": "Data",
            "label": "Engineer Name",
            "width":200,
           
        },
         {
            "fieldname": "date",
            "fieldtype": "Date",
            "label": "Date",
            "width":200
        },
        {
            "fieldname": "reference_i",
            "fieldtype": "Data",
            "label": "Reference",
            "width":200
        },
        {
            "fieldname": "reference_ii",
            "fieldtype": "Data",
            "label": "Reference II",
             "width":200
        },
        {
            "fieldname": "reference_iii",
            "fieldtype": "Data",
            "label": "Reference III",
             "width":200
        },
        {
            "fieldname": "nos",
            "fieldtype": "Data",
            "label": "NOS",
             "width":100
        },
        {
            "fieldname": "length",
            "fieldtype": "Data",
            "label": "Length",
             "width":100
        },
        {
            "fieldname": "width",
            "fieldtype": "Data",
            "label": "Width",
            "width":100
        },
        {
            "fieldname": "depth",
            "fieldtype": "Data",
            "label": "Depth",
            "width":100
        },
        {
            "fieldname": "total_qty",
            "fieldtype": "Data",
            "label": "Total Qty",
            "width":100
        },
        {
            "fieldname": "conversation_as_per_schedule",
            "fieldtype": "Data",
            "label": "Conversation As Per Schedule",
            "width":100
        },
        {
            "fieldname": "remarks",
            "fieldtype": "Data",
            "label": "Remarks",
            "width":200
        }
    ]

def get_measurement_data(filters):
    conditions = ""
    if filters.get("cost_centre_name"):
        conditions += f" AND SD.cost_centre_name LIKE '{filters.get('cost_centre_name')}'"
    if filters.get("dpr_no"):
        conditions += f" AND SD.dpr_no LIKE '{filters.get('dpr_no')}'"
    if filters.get("work_ref_no"):
        conditions += f" AND SD.work_ref_no LIKE '{filters.get('work_ref_no')}'"
    if filters.get("work_description"):
        conditions += f" AND SD.work_description LIKE '{filters.get('work_description')}'"
    if filters.get("date"):
        conditions += f" AND SDM.date LIKE '{filters.get('date')}'"
    if filters.get("engineer_name"):
        conditions += f" AND SD.engineer_name LIKE '{filters.get('engineer_name')}'"
    if filters.get("section_incharge_name"):
        conditions += f" AND SD.section_incharge_name LIKE '{filters.get('section_incharge_name')}'"
    if filters.get("planning_manager_name"):
        conditions += f" AND SD.planning_manager_name LIKE '{filters.get('planning_manager_name')}'"
    if filters.get("project_manager_name"):
        conditions += f" AND SD.project_manager_name LIKE '{filters.get('project_manager_name')}'"  
    query = f"""
    SELECT
        SD.work_breakdown_struct,
        SD.dpr_no,
        SDM.location,
        SDM.vendor_code,
        SDM.vendor_name,
        SD.engineer_name,
        SDM.date,
        SDM.reference_i,
        SDM.reference_ii,
        SDM.reference_iii,
        SDM.nos,
        SDM.length,
        SDM.width,
        SDM.depth,
        SDM.total_qty,
        SDM.conversation_as_per_schedule,
        SDM.remarks,
        SD.cost_centre_name,
        SD.work_ref_no,
        SD.work_description,
        SD.dpr_no,
        SDM.date,
        SD.section_incharge_name,
        SD.planning_manager_name,
        SD.project_manager_name
    FROM
        `tabSO Daily Measurement` AS SDM
    INNER JOIN 
        `tabS0 Daily` AS SD
    ON
        SD.name = SDM.parent  
    WHERE
        SD.workflow_state = "Authorized"  
        {conditions}
    ORDER BY
        SDM.creation,
        SDM.parent,
        SDM.idx
    """

    return frappe.db.sql(query, as_dict=True)

