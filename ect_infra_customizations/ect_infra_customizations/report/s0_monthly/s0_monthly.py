import frappe
from datetime import datetime

def execute(filters=None):
    columns, data = get_columns(), get_data(filters)
    return columns, data

def get_columns():
    columns = [
        {
            "fieldname": "cost_centre_name",
            "fieldtype": "Data",
            "label": "Cost Centre Name",
            "width": 150
        },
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
            "label": "BOQ Qty",
            "width": 150
        },
        {
            "fieldname": "des",
            "fieldtype": "Data",
            "label": "Des",
            "width": 150
        },
        {
            "fieldname": "start_date",
            "fieldtype": "Data",
            "label": "Start Date",
            "width": 150
        },
        {
            "fieldname": "end_date",
            "fieldtype": "Data",
            "label": "End Date",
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
            "label": "Current Qty",
            "width": 150
        },
        {
            "fieldname": "complete_qty_on_date",
            "fieldtype": "Int",
            "label": "Complete Qty AS ON Date",
            "width": 150
        },
          {
            "fieldname": "date",
            "fieldtype": "Data",
            "label": "Date",
            "width": 150
        },
    ]

    months = frappe.db.sql_list("""
        WITH RECURSIVE Dates AS (
            SELECT DATE_FORMAT(CURRENT_DATE, '%%Y-%%m-01') AS Date
            UNION ALL
            SELECT Date + INTERVAL 1 DAY
            FROM Dates
            WHERE Date < DATE_FORMAT(DATE_ADD(DATE_FORMAT(CURRENT_DATE, '%%Y-%%m-01'), INTERVAL 1 MONTH), '%%Y-%%m-01')
        )
        SELECT Date FROM Dates;
    """)

    for month in months:
        column = {
            "fieldname": f'{month}',
            "fieldtype": "Int",
            "label": month,
            "width": 150
        }
        columns.append(column)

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
   

    query_plan = f"""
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
        DATE_FORMAT(SD.start_date,  '%%e/%%b/%%y') AS start_date,
        DATE_FORMAT(SD.end_date,  '%%e/%%b/%%y') AS end_date,
        SD.duration_in_days,
        'Plan' AS des,
        SD.achieved_qty,
        SD.current_qty,
        SM.plan AS qty,
        DATE_FORMAT(SM.date, '%%Y-%%m-%%d') AS date
    FROM
       `tabS0 Daily` AS SD
    INNER JOIN
       `tabSO Daily Measurement` AS SM ON SM.parent = SD.name
    WHERE
        SD.workflow_state = "Authorized"  
        {conditions}
    ORDER BY
        SD.idx
    """.format(conditions=conditions)

    query_actual = f"""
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
        'Actual' AS des,
        DATE_FORMAT(SM.creation, '%%e/%%b/%%y') AS start_date,
        DATE_FORMAT(SM.modified, '%%e/%%b/%%y') AS end_date,
        DATEDIFF(SM.modified, SM.creation) AS duration_in_days,
        SD.achieved_qty,
        SD.current_qty,
        SM.actual AS qty,
        DATE_FORMAT(SM.date, '%%Y-%%m-%%d') AS date
    FROM
        `tabS0 Daily` AS SD
    INNER JOIN
        `tabSO Daily Measurement` SM ON SM.parent = SD.name
    WHERE
        SD.workflow_state = "Authorized"  
        {conditions}
    ORDER BY
        SD.idx
    """.format(conditions=conditions)

    data_plan = frappe.db.sql(query_plan, filters, as_dict=True)
    data_actual = frappe.db.sql(query_actual, filters, as_dict=True)

    updated_data = {}
    for row in data_plan:
        key = (row['name_of_the_work_code'], row['name_of_work'])
        if key not in updated_data:
            updated_data[key] = {"Plan": {}, "Actual": {}}
        updated_data[key]["Plan"].update({
            "cost_centre_name": row['cost_centre_name'],
            "name_of_the_work_code": row['name_of_the_work_code'],
            "name_of_work": row['name_of_work'],
            "work_breakdown_structure_code_i": row['work_breakdown_structure_code_i'],
            "work_breakdown_structure": row['work_breakdown_structure'],
            "work_breakdown_structure_code_ii": row['work_breakdown_structure_code_ii'],
            "work_breakdown_structure_ii": row['work_breakdown_structure_ii'],
            "work_breakdown_structure_code_iii": row['work_breakdown_structure_code_iii'],
            "work_breakdown_structure_iii": row['work_breakdown_structure_iii'],
            "uom": row['uom'],
            "boq_qty": row['boq_qty'],
            "des": row['des'],
            "start_date": row['start_date'],
            "end_date": row['end_date'],
            "duration_in_days": row['duration_in_days'],
            "achieved_qty": row['achieved_qty'],
            "current_qty": row['current_qty'],
            "dates": updated_data[key]["Plan"].get("dates", {})
        })
        updated_data[key]["Plan"]["dates"][row['date']] = row['qty']

    for row in data_actual:
        key = (row['name_of_the_work_code'], row['name_of_work'])
        if key not in updated_data:
            updated_data[key] = {"Plan": {}, "Actual": {}}
        updated_data[key]["Actual"].update({
            "cost_centre_name": row['cost_centre_name'],
            "name_of_the_work_code": row['name_of_the_work_code'],
            "name_of_work": row['name_of_work'],
            "work_breakdown_structure_code_i": row['work_breakdown_structure_code_i'],
            "work_breakdown_structure": row['work_breakdown_structure'],
            "work_breakdown_structure_code_ii": row['work_breakdown_structure_code_ii'],
            "work_breakdown_structure_ii": row['work_breakdown_structure_ii'],
            "work_breakdown_structure_code_iii": row['work_breakdown_structure_code_iii'],
            "work_breakdown_structure_iii": row['work_breakdown_structure_iii'],
            "uom": row['uom'],
            "boq_qty": row['boq_qty'],
            "des": row['des'],
            "start_date": row['start_date'],
            "end_date": row['end_date'],
            "duration_in_days": row['duration_in_days'],
            "achieved_qty": row['achieved_qty'],
            "current_qty": row['current_qty'],
            "dates": updated_data[key]["Actual"].get("dates", {})
        })
        updated_data[key]["Actual"]["dates"][row['date']] = row['qty']

    # Get the list of dates for the current month
    months = frappe.db.sql_list("""
        WITH RECURSIVE Dates AS (
            SELECT DATE_FORMAT(CURRENT_DATE, '%%Y-%%m-01') AS Date
            UNION ALL
            SELECT Date + INTERVAL 1 DAY
            FROM Dates
            WHERE Date < LAST_DAY(CURRENT_DATE)
        )
        SELECT Date FROM Dates;
    """)

    # Format the final output
    final_data = []
    for key, values in updated_data.items():
        # Plan row
        plan_row = {
            "cost_centre_name": values["Plan"].get("cost_centre_name"),
            "name_of_the_work_code": key[0],
            "name_of_work": key[1],
            "description": "Plan",
            "work_breakdown_structure_code_i": values["Plan"].get("work_breakdown_structure_code_i"),
            "work_breakdown_structure": values["Plan"].get("work_breakdown_structure"),
            "work_breakdown_structure_code_ii": values["Plan"].get("work_breakdown_structure_code_ii"),
            "work_breakdown_structure_ii": values["Plan"].get("work_breakdown_structure_ii"),
            "work_breakdown_structure_code_iii": values["Plan"].get("work_breakdown_structure_code_iii"),
            "work_breakdown_structure_iii": values["Plan"].get("work_breakdown_structure_iii"),
            "uom": values["Plan"].get("uom"),
            "boq_qty": values["Plan"].get("boq_qty"),
            "des": values["Plan"].get("des"),
            "start_date": values["Plan"].get("start_date"),
            "end_date": values["Plan"].get("end_date"),
            "duration_in_days": values["Plan"].get("duration_in_days"),
            "achieved_qty": values["Plan"].get("achieved_qty"),
            "current_qty": values["Plan"].get("current_qty"),
        }
        for month in months:
            plan_row[month] = values["Plan"]["dates"].get(month, 0)
        final_data.append(plan_row)

        # Actual row
        actual_row = {
            # "cost_centre_name": values["Actual"].get("cost_centre_name"),
            # "name_of_the_work_code": key[0],
            # "name_of_work": key[1],
            # "description": "Actual",
            # "work_breakdown_structure_code_i": values["Actual"].get("work_breakdown_structure_code_i"),
            # "work_breakdown_structure": values["Actual"].get("work_breakdown_structure"),
            # "work_breakdown_structure_code_ii": values["Actual"].get("work_breakdown_structure_code_ii"),
            # "work_breakdown_structure_ii": values["Actual"].get("work_breakdown_structure_ii"),
            # "work_breakdown_structure_code_iii": values["Actual"].get("work_breakdown_structure_code_iii"),
            # "work_breakdown_structure_iii": values["Actual"].get("work_breakdown_structure_iii"),
            # "uom": values["Actual"].get("uom"),
            # "boq_qty": values["Actual"].get("boq_qty"),
            "des": values["Actual"].get("des"),
            "start_date": values["Actual"].get("start_date"),
            "end_date": values["Actual"].get("end_date"),
            "duration_in_days": values["Actual"].get("duration_in_days"),
            "achieved_qty": values["Actual"].get("achieved_qty"),
            "current_qty": values["Actual"].get("current_qty"),
        }
        for month in months:
            actual_row[month] = values["Actual"]["dates"].get(month, 0)
        final_data.append(actual_row)

    return final_data








# def get_data(filters):
#     conditions = ""
#     if filters.get("cost_centre_name"):
#         conditions += f" AND SD.cost_centre_name LIKE '{filters.get('cost_centre_name')}'"

#     query_plan = """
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
#         DATE_FORMAT(SD.start_date,  '%%e/%%b/%%y') AS start_date,
#         DATE_FORMAT(SD.end_date,  '%%e/%%b/%%y') AS end_date,
#         SD.duration_in_days,
#         'Plan' AS des,
#         SD.achieved_qty,
#         SD.current_qty,
#         SM.plan AS qty,
#         DATE_FORMAT(SM.date, '%%Y-%%m-%%d') AS date
#     FROM
#        `tabS0 Daily` AS SD
#     INNER JOIN
#        `tabSO Daily Measurement` AS SM   
#     WHERE
#         1=1
#         {conditions}
#     ORDER BY
#         SD.idx
#     """.format(conditions=conditions)

#     query_actual = """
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
#         SD.boq_qty AS boq_qty,
#         'Actual' AS des,
#         DATE_FORMAT(SM.creation, '%%e/%%b/%%y') AS start_date,
#         DATE_FORMAT(SM.modified, '%%e/%%b/%%y') AS end_date,
#         DATEDIFF(SM.modified, SM.creation) AS duration_in_days,
#         SD.achieved_qty,
#         SD.current_qty,
#         SM.actual AS qty,
#         DATE_FORMAT(SM.date, '%%Y-%%m-%%d') AS date
#     FROM
#         `tabS0 Daily` AS SD
#     INNER JOIN
#         `tabSO Daily Measurement` SM ON SM.parent = SD.name
#     WHERE
#         1=1
#         {conditions}
#     ORDER BY
#         SD.idx
#     """.format(conditions=conditions)

#     data_plan = frappe.db.sql(query_plan, filters, as_dict=True)
#     frappe.log_er("plan", data_plan)
#     data_actual = frappe.db.sql(query_actual, filters, as_dict=True)
#     frappe.log_er("actual", data_actual)

#     updated_data = {}
#     for row in data_plan:
#         name_of_the_work_code = row['name_of_the_work_code']
#         name_of_work = row['name_of_work']
#         key = (name_of_the_work_code, name_of_work, 'Plan')

#         if key not in updated_data:
#             updated_data[key] = {
#                 "cost_centre_name": row['cost_centre_name'],
#                 "name_of_the_work_code": row['name_of_the_work_code'],
#                 "name_of_work": row['name_of_work'],
#                 "work_breakdown_structure_code_i": row['work_breakdown_structure_code_i'],
#                 "work_breakdown_structure": row['work_breakdown_structure'],
#                 "work_breakdown_structure_code_ii": row['work_breakdown_structure_code_ii'],
#                 "work_breakdown_structure_ii": row['work_breakdown_structure_ii'],
#                 "work_breakdown_structure_code_iii": row['work_breakdown_structure_code_iii'],
#                 "work_breakdown_structure_iii": row['work_breakdown_structure_iii'],
#                 "uom": row['uom'],
#                 "boq_qty": row['boq_qty'],
#                 "des": row['des'],
#                 "start_date": row['start_date'],
#                 "end_date": row['end_date'],
#                 "duration_in_days": row['duration_in_days'],
#                 "achieved_qty": row['achieved_qty'],
#                 "current_qty": row['current_qty'],
#                 "dates": {}
#             }

#         updated_data[key]['dates'][row['date']] = row['qty']

#     for row in data_actual:
#         name_of_the_work_code = row['name_of_the_work_code']
#         name_of_work = row['name_of_work']
#         key = (name_of_the_work_code, name_of_work, 'Actual')

#         if key not in updated_data:
#             updated_data[key] = {
#                 # "cost_centre_name": row['cost_centre_name'],
#                 # "name_of_the_work_code": row['name_of_the_work_code'],
#                 # "name_of_work": row['name_of_work'],
#                 # "work_breakdown_structure_code_i": row['work_breakdown_structure_code_i'],
#                 # "work_breakdown_structure": row['work_breakdown_structure'],
#                 # "work_breakdown_structure_code_ii": row['work_breakdown_structure_code_ii'],
#                 # "work_breakdown_structure_ii": row['work_breakdown_structure_ii'],
#                 # "work_breakdown_structure_code_iii": row['work_breakdown_structure_code_iii'],
#                 # "work_breakdown_structure_iii": row['work_breakdown_structure_iii'],
#                 # "uom": row['uom'],
#                 # "boq_qty": row['boq_qty'],
#                 "des": row['des'],
#                 "start_date": row['start_date'],
#                 "end_date": row['end_date'],
#                 "duration_in_days": row['duration_in_days'],
#                 "achieved_qty": row['achieved_qty'],
#                 "current_qty": row['current_qty'],
#                 "dates": {}
#             }

#         updated_data[key]['dates'][row['date']] = row['qty']

 
#     months = frappe.db.sql_list("""
#         WITH RECURSIVE Dates AS (
#             SELECT DATE_FORMAT(CURRENT_DATE, '%%Y-%%m-01') AS Date
#             UNION ALL
#             SELECT Date + INTERVAL 1 DAY
#             FROM Dates
#             WHERE Date < DATE_FORMAT(DATE_ADD(DATE_FORMAT(CURRENT_DATE, '%%Y-%%m-01'), INTERVAL 1 MONTH), '%%Y-%%m-01')
#         )
#         SELECT Date FROM Dates;
#     """)

#     final_data = []
#     for key, values in updated_data.items():
#         row = values
#         for month in months:
#             row[month] = values['dates'].get(month, 0)
#         final_data.append(row)

#     frappe.log_error("update", final_data)
#     return final_data














# def get_data(filters):
#     # Add condition for cost centre name if filter is provided
#     conditions = ""
#     if filters.get("cost_centre_name"):
#         conditions += f" AND SD.cost_centre_name LIKE '{filters.get('cost_centre_name')}'"

#     # Query to fetch plan data
#     query_plan = f"""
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
#         DATE_FORMAT(SD.start_date,  '%%e/%%b/%%y') AS start_date,
#         DATE_FORMAT(SD.end_date,  '%%e/%%b/%%y') AS end_date,
#         SD.duration_in_days,
#         'Plan' AS des,
#         SD.achieved_qty,
#         SD.current_qty,
#         SM.plan AS qty,
#         DATE_FORMAT(SM.date, '%%Y-%%m-%%d') AS date
#     FROM
#        `tabS0 Daily` AS SD
#     INNER JOIN
#        `tabSO Daily Measurement` AS SM   
#     WHERE
#         1=1
#         {conditions}
#     GROUP BY
#         SD.name_of_the_work_code, SD.name_of_work, SM.date
#     ORDER BY
#         SD.idx
#     """

#     # Query to fetch actual data
#     query_actual = f"""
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
#         SUM(SD.boq_qty) AS boq_qty,
#         'Actual' AS des,
#         DATE_FORMAT(SM.creation, '%%e/%%b/%%y') AS start_date,
#         DATE_FORMAT(SM.modified, '%%e/%%b/%%y') AS end_date,
#         DATEDIFF(SM.modified, SM.creation) AS duration_in_days,
#         SD.achieved_qty,
#         SD.current_qty,
#         SM.actual AS qty,
#         DATE_FORMAT(SM.date, '%%Y-%%m-%%d') AS date
#     FROM
#         `tabS0 Daily` AS SD
#     INNER JOIN
#         `tabSO Daily Measurement` SM ON SM.parent = SD.name
#     WHERE
#         1=1
#         {conditions}
#     GROUP BY
#         SD.name_of_the_work_code, SD.name_of_work, SM.date
#     ORDER BY
#         SD.idx
#     """

#     # Execute queries and get results
#     data_plan = frappe.db.sql(query_plan, filters, as_dict=True)
#     data_actual = frappe.db.sql(query_actual, filters, as_dict=True)

#     updated_data = {}

#     # Helper function to update data
#     def update_data(data, des):
#         for row in data:
#             key = (row['name_of_the_work_code'], row['name_of_work'], des)
#             if key not in updated_data:
#                 updated_data[key] = {
#                     "cost_centre_name": row['cost_centre_name'],
#                     "name_of_the_work_code": row['name_of_the_work_code'],
#                     "name_of_work": row['name_of_work'],
#                     "work_breakdown_structure_code_i": row['work_breakdown_structure_code_i'],
#                     "work_breakdown_structure": row['work_breakdown_structure'],
#                     "work_breakdown_structure_code_ii": row['work_breakdown_structure_code_ii'],
#                     "work_breakdown_structure_ii": row['work_breakdown_structure_ii'],
#                     "work_breakdown_structure_code_iii": row['work_breakdown_structure_code_iii'],
#                     "work_breakdown_structure_iii": row['work_breakdown_structure_iii'],
#                     "uom": row['uom'],
#                     "boq_qty": row['boq_qty'],
#                     "des": row['des'],
#                     "start_date": row['start_date'],
#                     "end_date": row['end_date'],
#                     "duration_in_days": row['duration_in_days'],
#                     "achieved_qty": row['achieved_qty'],
#                     "current_qty": row['current_qty'],
#                     "dates": {}
#                 }
#             updated_data[key]['dates'][row['date']] = row['qty']

#     # Update data for plan and actual
#     update_data(data_plan, 'Plan')
#     update_data(data_actual, 'Actual')

#     # Fetch all dates within the current month
#     months = frappe.db.sql_list("""
#         WITH RECURSIVE Dates AS (
#             SELECT DATE_FORMAT(CURRENT_DATE, '%%Y-%%m-01') AS Date
#             UNION ALL
#             SELECT Date + INTERVAL 1 DAY
#             FROM Dates
#             WHERE Date < DATE_FORMAT(DATE_ADD(DATE_FORMAT(CURRENT_DATE, '%%Y-%%m-01'), INTERVAL 1 MONTH), '%%Y-%%m-01')
#         )
#         SELECT Date FROM Dates;
#     """)

#     final_data = []
#     for key, values in updated_data.items():
#         row = values
#         for month in months:
#             row[month] = values['dates'].get(month, 0)
#         final_data.append(row)

#     frappe.log_error("update", final_data)
#     return final_data
