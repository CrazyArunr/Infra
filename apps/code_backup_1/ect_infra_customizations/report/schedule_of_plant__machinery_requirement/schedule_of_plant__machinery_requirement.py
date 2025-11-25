# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe


def execute(filters=None):
    columns, data = get_columns(), get_data(filters)
    return columns, data

def get_columns():
    columns = [
        #  {
        #     "fieldname": "job_no",
        #     "fieldtype": "Link",
        #     "options":"Project Setup",
        #     "label": "Job No"
		# },
       
        {
            "fieldname": "description",
            "fieldtype": "Data",
            "label": "Description"
        },
         {
                "fieldname": "month",
                "fieldtype": "Link",
                "label": "Month",
                "options" : "Months",
                "width": 200
            },
        {
            "fieldname": "description_of_item_with_specification",
            "fieldtype": "Data",
            "label": "Description Of Item With Specification"
        },
         {
            "fieldname": "avl_dispatched",
            "fieldtype": "Data",
            "label": "Avl/Dispatched"
        },
        {
            "fieldname": "qty",
            "fieldtype": "Int",
           "label": "Qty"
        },
        {
            "fieldname": "total",
            "fieldtype": "Data",
             "label": "Total"
        },
        {
            "fieldname": "avl",
            "fieldtype": "Data",
            "label": "Avl"
        },
        {
            "fieldname": "balance",
            "fieldtype": "Data",
            "label": "Balance"
        },
        {
            "fieldname": "owner_code",
            "fieldtype": "Data",
            "label": "Owner Code"
        },
        {
            "fieldname": "requirement_from",
            "fieldtype": "Date",
            "label": "Requirement From"
        },
        {
            "fieldname": "requirement_to",
            "fieldtype": "Date",
            "label": "Requirement To"
        },
        {
            "fieldname": "release_date",
            "fieldtype": "Data",
            "label": "Release Date"
        },
        {
            "fieldname": "remarks",
            "fieldtype": "Data",
            "label": "Remarks"
        },
       
    ]
    return columns

def get_data(filters):
    conditions = ""
    if filters.get("job_no"):
        conditions += f" AND SO.job_no LIKE '{filters.get('job_no')}'"
    if filters.get("month"):
        conditions += f" AND SO.month LIKE '{filters.get('month')}'"

    data = []
    groups = set()

    query1 = f"""
    SELECT
        SOP.description,
        SOP.description_of_item_with_specification,
        SO.month
    FROM
        `tabSchedule Of Plant  Machinery Requirement Detail` AS SOP
    INNER JOIN
        `tabS3 Schedule Of Plant  Machinery Requirement` AS SO
    ON 
        SO.name = SOP.parent
    WHERE 
        1=1
        AND SO.workflow_state = "Authorized"   
        {conditions}
    GROUP BY
        SOP.description,
        SOP.description_of_item_with_specification
    ORDER BY
        SOP.idx

    """
    
    results1 = frappe.db.sql(query1, as_dict=True)
    if results1:
        for row1 in results1:
            des = row1['description']
            short_des = row1['description_of_item_with_specification']
            
            if des not in groups:
                data.append({
                    "description": des,
                })
                groups.add(des)
            
            query = f"""
            SELECT
                description,
                SOP.description_of_item_with_specification,
                SOP.avl_dispatched,
                SOP.qty,
                SOP.total,
                SOP.avl,
                SOP.balance,
                SOP.owner_code,
                SOP.requirement_from,
                SOP.requirement_to,
                SOP.release_date,
                SOP.remarks,
                SO.job_no,
                SO.month
              
            FROM
                `tabSchedule Of Plant  Machinery Requirement Detail` AS SOP
            INNER JOIN
                `tabS3 Schedule Of Plant  Machinery Requirement` AS SO
            ON 
                SO.name = SOP.parent      
            WHERE 
                1=1    
                AND SOP.description_of_item_with_specification = '{short_des}' 
                AND SOP.description = '{des}'
                AND SO.workflow_state = "Authorized" 
             GROUP BY
            SOP.description,
            SOP.description_of_item_with_specification   
            ORDER BY
              SOP.idx     
            """
            results2 = frappe.db.sql(query, as_dict=True)
            for row2 in results2:
                data.append({
                    # "description": row2['description'],
                    "description_of_item_with_specification": row2['description_of_item_with_specification'],
                    "avl_dispatched": row2['avl_dispatched'],
                    "qty": row2['qty'],
                    "total": row2['total'],
                    "avl": row2['avl'],
                    "balance": row2['balance'],
                    "owner_code": row2['owner_code'],
                    "requirement_from": row2['requirement_from'],
                    "requirement_to": row2['requirement_to'],
                    "release_date": row2['release_date'],
                    "remarks": row2['remarks'],
                    "month": row2['month']
                })
    
    return data



