# import frappe
# from datetime import datetime

# def execute(filters=None):
#     columns, data = get_columns(), get_data(filters)
#     return columns, data

# def get_columns():
#     columns = [
#         {
#             "fieldname": "cost_centre_name",
#             "fieldtype": "Data",
#             "label": "Cost Centre Name",
#             "width": 150
#         },
#         {
#             "fieldname": "name_of_the_work_code",
#             "fieldtype": "Data",
#             "label": "WORK ID",
#             "width": 150
#         },
#         {
#             "fieldname": "name_of_work",
#             "fieldtype": "Link",
#             "options": "Name Of The Work",
#             "label": "Name Of Work",
#             "width": 150
#         },
#         {
#             "fieldname": "work_breakdown_structure_code_i",
#             "fieldtype": "Data",
#             "label": "WBS1 ID",
#             "width": 150
#         },
#         {
#             "fieldname": "work_breakdown_structure",
#             "fieldtype": "Link",
#             "options": "Work Breakdown Structure I",
#             "label": "Work Breakdown Structure I",
#             "width": 150
#         },
#         {
#             "fieldname": "work_breakdown_structure_code_ii",
#             "fieldtype": "Data",
#             "label": "WBS2 ID",
#             "width": 150
#         },
#         {
#             "fieldname": "work_breakdown_structure_ii",
#             "fieldtype": "Link",
#             "options": "Work Breakdown Structure II",
#             "label": "Work Breakdown Structure II",
#             "width": 150
#         },
#         {
#             "fieldname": "work_breakdown_structure_code_iii",
#             "fieldtype": "Data",
#             "label": "WBS3 ID",
#             "width": 150
#         },
#         {
#             "fieldname": "work_breakdown_structure_iii",
#             "fieldtype": "Link",
#             "options": "Work Breakdown Structure III",
#             "label": "Work Breakdown Structure III",
#             "width": 150
#         },
#         {
#             "fieldname": "uom",
#             "fieldtype": "Data",
#             "label": "UOM",
#             "width": 150
#         },
#         {
#             "fieldname": "boq_qty",
#             "fieldtype": "Int",
#             "label": "BOQ Qty",
#             "width": 150
#         },
#         {
#             "fieldname": "des",
#             "fieldtype": "Data",
#             "label": "Des",
#             "width": 150
#         },
#         # {
#         #     "fieldname": "start_date",
#         #     "fieldtype": "Data",
#         #     "label": "Start Date",
#         #     "width": 150
#         # },
#         # {
#         #     "fieldname": "end_date",
#         #     "fieldtype": "Data",
#         #     "label": "End Date",
#         #     "width": 150
#         # },
#         {
#             "fieldname": "duration_in_days",
#             "fieldtype": "Int",
#             "label": "Duration IN Days",
#             "width": 150
#         },
#         {
#             "fieldname": "achieved_qty",
#             "fieldtype": "Int",
#             "label": "Achieved Qty",
#             "width": 150
#         },
#         {
#             "fieldname": "current_qty",
#             "fieldtype": "Int",
#             "label": "Current Qty",
#             "width": 150
#         },
#         {
#             "fieldname": "complete_qty_on_date",
#             "fieldtype": "Int",
#             "label": "Complete Qty AS ON Date",
#             "width": 150
#         },
          
#     ]

   
#     months = frappe.db.sql_list("""
#      SELECT DATE_FORMAT(SM.date, '%%b-%%y') as month, MONTH(SM.date) AS formatted_date
#      FROM `tabSO Daily Measurement` AS SM
#      ORDER BY SM.date
#   """)

#     column = {
#             "fieldname": "qty",
#             "fieldtype": "Int",
#             "label":'months',
#             "width": 150
#         }
#     columns.append(column)

#     return columns

# def get_data(filters):
#     conditions = ""
#     if filters.get("cost_centre_name"):
#         conditions += f" AND SD.cost_centre_name LIKE '{filters.get('cost_centre_name')}'"

#     query = """
#     SELECT
#         SD.cost_centre_name,
#         SD.name_of_the_work_code,
#         SD.name_of_work,
#         SD.work_breakdown_structure_code_i,
#         SD.work_breakdown_structure,
#         SD.work_breakdown_structure_code_ii,
#         SD.work_breakdown_structure_ii,
#         SD.work_breakdown_structure_code_iii,
#         SD.work_breakdown_structure_iii,
#         SD.uom,
#         SD.boq_qty,
#         SD.duration_in_days,
#         'Plan' AS des,
#         SD.achieved_qty,
#         SD.current_qty,
#         SD.planned AS qty
#     FROM
#        `tabS0 Daily` AS SD
#     WHERE
#         1=1
#     GROUP BY
#            SD.name_of_the_work_code, SD.name_of_work  
#     ORDER BY
#         SD.idx
#     """

#     data = frappe.db.sql(query, filters, as_dict=True)

#     updated_data = []
#     for row1 in data:
#         name_of_the_work_code = row1['name_of_the_work_code']
#         name_of_work = row1['name_of_work']
    
#         updated_data.append({
#             "cost_centre_name": row1['cost_centre_name'],
#             "name_of_the_work_code": row1['name_of_the_work_code'],
#             "name_of_work": row1['name_of_work'],
#             "work_breakdown_structure_code_i": row1['work_breakdown_structure_code_i'],
#             "work_breakdown_structure": row1['work_breakdown_structure'],
#             "work_breakdown_structure_code_ii": row1['work_breakdown_structure_code_ii'],
#             "work_breakdown_structure_ii": row1['work_breakdown_structure_ii'],
#             "work_breakdown_structure_code_iii": row1['work_breakdown_structure_code_iii'],
#             "work_breakdown_structure_iii": row1['work_breakdown_structure_iii'],
#             "uom": row1['uom'],
#             "boq_qty": row1['boq_qty'],
#             "des": row1['des'], 
#             # "start_date": row1['start_date'],
#             # "end_date": row1['end_date'],
#             "duration_in_days": row1['duration_in_days'],
#             "achieved_qty": row1['achieved_qty'],
#             "current_qty": row1['current_qty'],
#             "qty": row1['qty'],
           
#         })

#         query_actual = """
#         SELECT
#             SD.cost_centre_name,
#             SD.name_of_the_work_code,
#             SD.name_of_work,
#             SD.work_breakdown_structure_code_i,
#             SD.work_breakdown_structure,
#             SD.work_breakdown_structure_code_ii,
#             SD.work_breakdown_structure_ii,
#             SD.work_breakdown_structure_code_iii,
#             SD.work_breakdown_structure_iii,
#             SD.uom,
#             SUM(SD.boq_qty) AS boq_qty,
#             'Actual' AS des,
#             SD.achieved_qty,
#             SD.current_qty AS qty
#         FROM
#             `tabS0 Daily` AS SD
#         WHERE
#             SD.name_of_the_work_code = %s AND
#             SD.name_of_work = %s
#         {conditions}
#         ORDER BY
#             SD.idx
#         """.format(conditions=conditions)
        
#         data_actual = frappe.db.sql(query_actual, (name_of_the_work_code, name_of_work), as_dict=True)
       
#         for row2 in data_actual:
#             updated_data.append({
#                 "des": row2['des'],
#                 # "start_date": row2['start_date'],
#                 # "end_date": row2['end_date'],
#                 # "duration_in_days": row2['duration_in_days'],
#                 "achieved_qty": row2['achieved_qty'],
#                 "qty": row2['qty'],
#                 "qty": row2['qty'],
               
                
                
                
#         })
         
#             frappe.log_error("updated_data", updated_data)

#     return updated_data


# 

import frappe

def execute(filters=None):
    columns, data = get_columns(), get_data(filters)
    return columns, data

def get_columns():
   
    months = frappe.db.sql("""
        SELECT DATE_FORMAT(SM.date, '%b-%y') as month, MONTH(SM.date) AS formatted_date
        FROM `tabSO Daily Measurement` AS SM
        GROUP BY month
        ORDER BY SM.date
    """, as_dict=True)
    
   
    columns = [
        {
            "fieldname": "name_of_the_work_code",
            "fieldtype": "Data",
            "label": "WORK ID",
            "width": 150
        },
        {
            "fieldname": "name_of_work",
            "fieldtype": "Link",
            "options": "Name Of The Work",
            "label": "Name Of Work",
            "width": 150
        },
        {
            "fieldname": "work_breakdown_structure_code_i",
            "fieldtype": "Data",
            "label": "WBS1 ID",
            "width": 150
        },
        {
            "fieldname": "work_breakdown_structure",
            "fieldtype": "Link",
            "options": "Work Breakdown Structure I",
            "label": "Work Breakdown Structure I",
            "width": 150
        },
        {
            "fieldname": "work_breakdown_structure_code_ii",
            "fieldtype": "Data",
            "label": "WBS2 ID",
            "width": 150
        },
        {
            "fieldname": "work_breakdown_structure_ii",
            "fieldtype": "Link",
            "options": "Work Breakdown Structure II",
            "label": "Work Breakdown Structure II",
            "width": 150
        },
        {
            "fieldname": "work_breakdown_structure_code_iii",
            "fieldtype": "Data",
            "label": "WBS3 ID",
            "width": 150
        },
        {
            "fieldname": "work_breakdown_structure_iii",
            "fieldtype": "Link",
            "options": "Work Breakdown Structure III",
            "label": "Work Breakdown Structure III",
            "width": 150
        },
        {
            "fieldname": "uom",
            "fieldtype": "Data",
            "label": "UOM",
            "width": 150
        },
        {
            "fieldname": "boq_qty",
            "fieldtype": "Int",
            "label": "Scope Qty",
            "width": 150
        },
        {
            "fieldname": "des",
            "fieldtype": "Data",
            "label": "Des",
            "width": 150
        },
        {
            "fieldname": "duration_in_days",
            "fieldtype": "Int",
            "label": "Duration IN Days",
            "width": 150
        },
        {
            "fieldname": "achieved_qty",
            "fieldtype": "Int",
            "label": "Achieved Qty",
            "width": 150
        },
        {
            "fieldname": "current_qty",
            "fieldtype": "Int",
            "label": "Complete Qty AS ON Date",
            "width": 150
        },
        {
            "fieldname": "balance_qty",
            "fieldtype": "Int",
            "label": "Balance Qty",
            "width": 150
        }
    ]

   
    for i, month in enumerate(months):
        column = {
            "fieldname": "qty",
            "fieldtype": "Int",
            "label": month['month'],
            "width": 150
        }
        columns.append(column)

       
        if (i + 1) % 3 == 0:
            milestone_column = {
                "fieldname": "stone",
                "fieldtype": "Int",
                "label": f"Mile Stone {i//3+1}",
                "width": 150,
                "bold": True,
                "color": "green"
            }
            columns.append(milestone_column)

    return columns

def get_data(filters):
    conditions = ""
    if filters.get("name_of_work"):
        conditions += f" AND SD.name_of_work LIKE '{filters.get('name_of_work')}'"
    if filters.get("work_breakdown_structure"):
        conditions += f" AND SD.work_breakdown_structure LIKE '{filters.get('work_breakdown_structure')}'"
    if filters.get("work_breakdown_structure_ii"):
        conditions += f" AND SD.work_breakdown_structure_ii LIKE '{filters.get('work_breakdown_structure_ii')}'"
    if filters.get("work_breakdown_structure_iii"):
        conditions += f" AND SD.work_breakdown_structure_iii LIKE '{filters.get('work_breakdown_structure_iii')}'"
   

    query = f"""
    SELECT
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
        SD.duration_in_days,
        'Plan' AS des,
        SD.achieved_qty,
        SD.current_qty,
        SD.planned AS qty,
        SD.boq_qty - SD.current_qty AS balance_qty,
        SUM(SD.planned) AS stone
    FROM
       `tabS0 Daily` AS SD
    WHERE
        SD.workflow_state = "Authorized"  
        {conditions}
    GROUP BY
            SD.work_breakdown_structure_iii, SD.work_breakdown_structure_code_iii    
    ORDER BY
        SD.idx
    """.format(conditions=conditions)

    data = frappe.db.sql(query, filters, as_dict=True)

    updated_data = []
    for row1 in data:
        work_breakdown_structure_iii = row1['work_breakdown_structure_iii']
        work_breakdown_structure_code_iii = row1['work_breakdown_structure_code_iii']
    
        updated_data.append({
           
            "name_of_the_work_code": row1['name_of_the_work_code'],
            "name_of_work": row1['name_of_work'],
            "work_breakdown_structure_code_i": row1['work_breakdown_structure_code_i'],
            "work_breakdown_structure": row1['work_breakdown_structure'],
            "work_breakdown_structure_code_ii": row1['work_breakdown_structure_code_ii'],
            "work_breakdown_structure_ii": row1['work_breakdown_structure_ii'],
            "work_breakdown_structure_code_iii": row1['work_breakdown_structure_code_iii'],
            "work_breakdown_structure_iii": row1['work_breakdown_structure_iii'],
            "uom": row1['uom'],
            "boq_qty": row1['boq_qty'],
            "des": row1['des'], 
            "duration_in_days": row1['duration_in_days'],
            "achieved_qty": row1['achieved_qty'],
            "current_qty": row1['current_qty'],
            "balance_qty": row1['balance_qty'],
            "qty": row1['qty'],
            "stone": row1['stone'],
        })

        query_actual = f"""
        SELECT
            SD.name_of_the_work_code,
            SD.name_of_work,
            SD.work_breakdown_structure_code_i,
            SD.work_breakdown_structure,
            SD.work_breakdown_structure_code_ii,
            SD.work_breakdown_structure_ii,
            SD.work_breakdown_structure_code_iii,
            SD.work_breakdown_structure_iii,
            SD.uom,
            SD.boq_qty AS boq_qty,
            'Actual' AS des,
            SD.current_qty,
            SD.achieved_qty AS qty,
            SD.boq_qty - SD.current_qty AS balance_qty,
            SUM(SD.achieved_qty) AS stone
        FROM
            `tabS0 Daily` AS SD
        WHERE
            SD.work_breakdown_structure_iii = %s AND
            SD.work_breakdown_structure_code_iii = %s AND
            SD.workflow_state = "Authorized"  
        {conditions}
        ORDER BY
            SD.idx
        """.format(conditions=conditions)
        
        data_actual = frappe.db.sql(query_actual, (work_breakdown_structure_iii, work_breakdown_structure_code_iii), as_dict=True)
       
        for row2 in data_actual:
            updated_data.append({
                "des": row2['des'],
                "current_qty": row2['current_qty'],
                "balance_qty": row2['balance_qty'],
                "qty": row2['qty'],
                "stone": row2['stone'],
            })
         
            frappe.log_error("updated_data", updated_data)

    return updated_data
