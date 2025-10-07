# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt


import frappe


def execute(filters=None):
    columns, data = get_columns(), get_data(filters)
    return columns, data

def get_columns():
    columns = [
         {
           "fieldname": "job_no",
            "fieldtype": "Link",
            "options": "Job Register",
            "label": "Job No",
            "reqd": 1,
            "width":200
		},
        {
            "fieldname": "month",
            "fieldtype": "Link",
            "label": "Month",
            "options" : "Months",
            "width": 200
        },
        {
            "fieldname": "item_description",
            "fieldtype": "Data",
            "label": "Item Description",
             "width":200
        },
        {
            "fieldname": "unit",
            "fieldtype": "Data",
            "label": "UNIT",
             "width":200
        },
        {
            "fieldname": "qty",
            "fieldtype": "Int",
           "label": "Estimated Date of Completion",
            "width":200
        },
        {
            "fieldname": "date_of_start",
            "fieldtype": "Date",
             "label": "Date of Start",
              "width":200
        },
        {
            "fieldname": "date_of_completion",
            "fieldtype": "Date",
            "label": "Date of Completion",
             "width":200
        },
        {
            "fieldname": "name_of_agency",
            "fieldtype": "Data",
            "label": "Name of Agency",
             "width":200
        },
        {
            "fieldname": "status",
            "fieldtype": "Data",
            "label": "Status",
             "width":200
        },
        {
            "fieldname": "remarks",
            "fieldtype": "Data",
            "label": "Remarks",
             "width":200
        },
       
       
       
    ]
    return columns

def get_data(filters):
    conditions = ""
    if filters.get("job_no"):
        conditions += f" AND SA.job_no like '{filters.get('job_no')}'"
    if filters.get("month"):
        conditions += f" AND SA.month like '{filters.get('month')}'"

    

    query = f"""
    SELECT
    SA.job_no,
    SA.month,
    SAD.item_description,
    SAD.unit,
    SAD.qty,
    SAD.date_of_start,
    SAD.date_of_completion,
    SAD.name_of_agency,
    SAD.status,
    SAD.remarks
FROM
 `tabSchedule of Specialized Agencies` AS SA
INNER JOIN
   `tabSchedule of Specialized Agencies Detail`AS SAD
 ON
   SAD.parent = SA.name
WHERE
    SA.workflow_state = "Authorized" 
	{conditions}
    """

    data = frappe.db.sql(query, as_dict=True)
    return data
