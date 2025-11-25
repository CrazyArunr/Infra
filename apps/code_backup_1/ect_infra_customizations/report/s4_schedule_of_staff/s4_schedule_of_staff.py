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
        #     "label": "Job No",
        #     "width":200
		# },
        {
            "fieldname": "category",
            "fieldtype": "Data",
            "label": "Category",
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
            "fieldname": "ps_number",
            "fieldtype": "Data",
            "label": "PS Number",
            "width":200
        },
        {
            "fieldname": "name1",
            "fieldtype": "Data",
            "label": "Name",
            "width":200
        },
        {
            "fieldname": "avlreq",
            "fieldtype": "Data",
           "label": "avlreq",
           "width":200
        },
        {
            "fieldname": "nos",
            "fieldtype": "Int",
             "label": "Nos",
             "width":200
        },
        {
            "fieldname": "discipline_code",
            "fieldtype": "Data",
            "label": "Discipline Code",
            "width":200
        },
        {
            "fieldname": "designation",
            "fieldtype": "Data",
            "label": "Designation",
            "width":200
        },
        {
            "fieldname": "activity_code",
            "fieldtype": "Data",
            "label": "Activity Code",
            "width":200
        },
        {
            "fieldname": "cadre",
            "fieldtype": "Data",
            "label": "Cadre",
            "width":200
        },
        {
            "fieldname": "requirement_from",
            "fieldtype": "Date",
            "label": "Requirement From",
            "width":200
        },
        {
            "fieldname": "requirement_to",
            "fieldtype": "Date",
            "label": "Requirement To",
            "width":200
        },
        {
            "fieldname": "reported_date",
            "fieldtype": "Date",
            "label": "Reported Date",
            "width":200
        },
        {
            "fieldname": "release_date",
            "fieldtype": "Date",
            "label": "Release Date",
             "width":200
        },
        {
            "fieldname": "man_months",
            "fieldtype": "Data",
            "label": "Man Months",
             "width":200
        },
        {
            "fieldname": "passport",
            "fieldtype": "Data",
            "label": "Passport",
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
        conditions += f" AND SOS.job_no LIKE '{filters.get('job_no')}'"
    if filters.get("month"):
        conditions += f" AND SOS.month LIKE '{filters.get('month')}'"

    data = []
    groups = set()

    query = f"""
    SELECT
        SOSD.category,
        SOSD.ps_number,
        SOS.month
    FROM
        `tabS4 Schedule Of Staff Detail` AS SOSD
    INNER JOIN
        `tabS4 Schedule Of Staff` AS SOS
    ON 
       SOS.name = SOSD.parent      
    WHERE 
        SOS.workflow_state = "Authorized"   
        {conditions}
    GROUP BY
        SOSD.category,
        SOSD.ps_number
    ORDER BY
        SOSD.idx        
    """

    result = frappe.db.sql(query, as_dict=True)
    if result:
        for row1 in result:  
            category = row1['category']
            number = row1['ps_number']
            if category not in groups:
                data.append({
                    "category": category
                })
                groups.add(category)
            
          
            query1 = f"""
            SELECT
                SOSD.category,
                SOSD.ps_number,
                SOSD.name1,
                SOSD.avlreq,
                SOSD.nos,
                SOSD.discipline_code,
                SOSD.designation,
                SOSD.activity_code,
                SOSD.cadre,
                SOSD.requirement_from,
                SOSD.requirement_to,
                SOSD.reported_date,
                SOSD.release_date,
                SOSD.man_months,
                SOSD.passport,
                SOSD.remarks,
                SOS.job_no,
                SOS.month
            FROM
                `tabS4 Schedule Of Staff Detail` AS SOSD
            INNER JOIN
                `tabS4 Schedule Of Staff` AS SOS
            ON 
                SOS.name = SOSD.parent      
            WHERE 
                SOSD.category = '{category}' AND
                SOSD.ps_number = '{number}' AND
                SOS.workflow_state = "Authorized"   
                
                {conditions}
            ORDER BY
                SOSD.idx    
            """

            result2 = frappe.db.sql(query1, as_dict=True)
            for row2 in result2:  
                data.append({
                    "ps_number": row2['ps_number'],
                    "name1": row2['name1'],
                    "avlreq": row2['avlreq'],
                    "nos": row2['nos'],
                    "discipline_code": row2['discipline_code'],
                    "designation": row2['designation'],
                    "activity_code": row2['activity_code'],
                    "cadre": row2['cadre'],
                    "requirement_from": row2['requirement_from'],
                    "requirement_to": row2['requirement_to'],
                    "reported_date": row2['reported_date'],
                    "release_date": row2['release_date'],
                    "man_months": row2['man_months'],
                    "passport": row2['passport'],
                    "remarks": row2['remarks'],
                    "month": row2['month']
                })
    
    return data

