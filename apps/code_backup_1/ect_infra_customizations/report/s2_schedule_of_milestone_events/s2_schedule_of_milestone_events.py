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
            "label": "Job No"
        },
          {
            "fieldname": "month",
            "fieldtype": "Data",
            "label": "Month",
            "options" : "Months",
            "width": 200
        },
        {
            "fieldname": "description",
            "fieldtype": "Data",
            "label": "Description",
              "width":200
        },
        {
            "fieldname": "days",
            "fieldtype": "Data",
            "label": "Duration",
              "width":200
        },
        {
            "fieldname": "est_date_of_completion",
            "fieldtype": "Date",
           "label": "Estimated Date of Completion",
            "width":200
        },
        {
            "fieldname": "projected_slippage_completion",
            "fieldtype": "Date",
            "label": "Projected Slippage in Event of Completion (In Weeks))",
            "width":200
        },
        {
            "fieldname": "impact_of_problems",
            "fieldtype": "Data",
            "label": "Description and Impact of Problems",
            "width":200
        },
        {
            "fieldname": "actions_ro_be_taken",
            "fieldtype": "Data",
            "label": "Action to be Taken",
            "width":200
        },
        {
            "fieldname": "person_responsible",
            "fieldtype": "Data",
            "label": "Person Responsible",
            "width":200
        },
        {
            "fieldname": "latest_estimate",
            "fieldtype": "Date",
            "label": "Latest Estimate Project Completion Date",
            "width":200
        },
        {
            "fieldname": "projected_slippage",
            "fieldtype": "Date",
            "label": "Projected Slippage (In Weeks)",
            "width":200
        },
       
       
    ]
    return columns

def get_data(filters):
    conditions = ""
    if filters.get("job_no"):
        conditions += f" AND SM.job_no like '{filters.get('job_no')}'"
    if filters.get("month"):
        conditions += f" AND SM.month like '{filters.get('month')}'"

    

    query = f"""
    SELECT
    SM.job_no,
    SM.month,
    SME.description,
    SME.days,
    SME.est_date_of_completion,
    SME.projected_slippage_completion,
    SME.impact_of_problems,
    SME.actions_ro_be_taken,  
    SME.person_responsible,
    SME.latest_estimate,     
    SME.projected_slippage
FROM
    `tabSchedule of Milestone Events` AS SM
INNER JOIN
    `tabSchedule of Milestone Events Detail` AS SME
ON
    SME.parent = SM.name
WHERE
    SM.workflow_state = "Authorized"
    {conditions}
ORDER BY
    SME.idx
 
    """

    data = frappe.db.sql(query, as_dict=True)
    return data


