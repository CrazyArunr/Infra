# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt
import frappe

def execute(filters=None):
    columns, data = get_dynamic_columns(), get_data(filters)
    return columns, data

def get_dynamic_columns():
    months = frappe.db.sql_list("""
        SELECT DISTINCT DATE_FORMAT(SLR.date, '%%b-%%y') AS formatted_date
        FROM `tabS5 Schedule Of Labour Requirement` AS SLR
        ORDER BY SLR.date
    """)

    columns = [
        {
            "fieldname": "group",
            "fieldtype": "Data",
            "label": "Group",
            "width": 200
        },
        {
            "fieldname": "month", 
            "fieldtype": "Link",
            "label": "Month",
            "options": "Months",
            "width": 200
        },
        {
            "fieldname": "category",
            "fieldtype": "Data",
            "label": "Category",
            "width": 200
        },
        {
            "fieldname": "total",
            "fieldtype": "Data",
            "label": "Total",
            "width": 200
        },
    ]

    # ✅ Add dynamic columns for each month
    for month in months:
        column = {
            "fieldname": f"{month}",
            "fieldtype": "Int",
            "label": month,
            "width": 150
        }
        columns.append(column)

    return columns

def get_data(filters):
    data = []
    conditions = ""

    if filters.get("job_no"):
        conditions += f" AND SL.job_no LIKE '{filters.get('job_no')}'"

    query1 = f"""
        SELECT DISTINCT
            SLR.group,
            SLR.category,
            SL.month
        FROM
            `tabS5 Schedule Of Labour Requirement Detail` AS SLR
        INNER JOIN
            `tabS5 Schedule Of Labour Requirement` AS SL
        ON
            SLR.parent = SL.name     
        WHERE
            SL.workflow_state = "Authorized"   
            {conditions}
        ORDER BY    
            SLR.idx    
    """

    results1 = frappe.db.sql(query1, as_dict=True)
    resDict = {}
    unique_months = set()

    if results1:
        for row1 in results1:
            group1 = row1['group']
            category1 = row1['category']
            selected_month = row1.get("month")

            query2 = f"""
                SELECT
                    DATE_FORMAT(SL.date, '%b-%y') AS month,
                    SLR.group,
                    SLR.category,
                    SLR.qty,
                    SLR.plan AS planned,
                    SLR.actual AS achieved,
                    SLR.cum_planned,
                    SLR.cum_actual AS cum_achieved,
                    SL.month
                FROM
                    `tabS5 Schedule Of Labour Requirement Detail` AS SLR
                INNER JOIN
                    `tabS5 Schedule Of Labour Requirement` AS SL
                ON
                    SLR.parent = SL.name     
                WHERE
                    SLR.group = '{group1}' AND
                    SLR.category = '{category1}' AND
                    SL.workflow_state = "Authorized"   
                    {conditions}
                ORDER BY
                    SL.date    
            """
            results2 = frappe.db.sql(query2, as_dict=True)
            for row2 in results2:
                category = row2['category']
                month = row2['month']
                qty = int(row2['qty'] or 0)
                planned = int(row2['planned'] or 0)
                achieved = int(row2['achieved'] or 0)
                cum_planned = int(row2['cum_planned'] or 0)
                cum_achieved = int(row2['cum_achieved'] or 0)

                unique_months.add(month)

                if group1 not in resDict:
                    resDict[group1] = {}

                if category not in resDict[group1]:
                    resDict[group1][category] = {}

                if month not in resDict[group1][category]:
                    resDict[group1][category][month] = {
                        'qty': 0,
                        'planned': 0,
                        'achieved': 0,
                        'cum_planned': 0,
                        'cum_achieved': 0
                    }

                resDict[group1][category][month]['qty'] += qty
                resDict[group1][category][month]['planned'] += planned
                resDict[group1][category][month]['achieved'] += achieved
                resDict[group1][category][month]['cum_planned'] += cum_planned
                resDict[group1][category][month]['cum_achieved'] += cum_achieved

    unique_months = sorted(unique_months)
    formatted_result = []

    for group, categories in resDict.items():
        for category, months in categories.items():
            row = {
                'group': group,
                'category': category,
                'month': filters.get("month") or ""  # populate month column from filter (or blank)
            }
            for month in unique_months:
                row[month] = months.get(month, {}).get('qty', 0)
            formatted_result.append(row)

    def add_total_row(label, key):
        total_row = {'group': '', 'category': label, 'month': ''}
        for month in unique_months:
            total_row[month] = sum(resDict[group][category][month].get(key, 0) for group in resDict for category in resDict[group] if month in resDict[group][category])
        formatted_result.append(total_row)

    add_total_row('TOTAL', 'qty')
    add_total_row('PLANNED', 'planned')
    add_total_row('ACHIEVED', 'achieved')
    add_total_row('CUM PLANNED', 'cum_planned')
    add_total_row('CUM ACHIEVED', 'cum_achieved')

    frappe.log_error("cost family", formatted_result)
    return formatted_result


# import frappe


# def execute(filters=None):
#     columns, data = get_dynamic_columns(), get_data(filters)
#     return columns, data

# def get_dynamic_columns():
#     months = frappe.db.sql_list("""
#         SELECT DISTINCT DATE_FORMAT(SLR.date, '%%b-%%y') AS formatted_date
#         FROM `tabS5 Schedule Of Labour Requirement` AS SLR
#         ORDER BY SLR.date
#     """)

#     columns = [
#         {
#             "fieldname": "group",
#             "fieldtype": "Data",
#             "label": "Group",
#              "width":200
#         },
#         {
#             "fieldname": "month",
#             "fieldtype": "Link",
#             "label": "Month",
#             "options" : "Months",
#             "width": 200
#         },
#         {
#             "fieldname": "category",
#             "fieldtype": "Data",
#             "label": "Category",
#              "width":200
#         },
       
#         # {
#         #     "fieldname": "qty",
#         #     "fieldtype": "Data",
#         #     "label": "QTY",
#         #      "width":200
#         # },
#         {
#             "fieldname": "total",
#             "fieldtype": "Data",
#             "label": "Total",
#              "width":200
#         },
      
#     ]

#     for month in months:
#         column = {
#             "fieldname": f"{month}",
#             "fieldtype": "Int",
#             "label": month,
#             "width":150
#         }
#         columns.append(column)

#     return columns






# def get_data(filters):
#     data = []
#     conditions = ""

#     if filters.get("job_no"):
#         conditions += f" AND SL.job_no LIKE '{filters.get('job_no')}'"

#     query1 = f"""
#         SELECT
#             DISTINCT SLR.group,
#             SLR.category,
#             SL.month
#         FROM
            
#             `tabS5 Schedule Of Labour Requirement Detail` AS SLR
#         INNER JOIN
#             `tabS5 Schedule Of Labour Requirement` AS SL
#         ON
#             SLR.parent = SL.name     
#         WHERE
#             SL.workflow_state = "Authorized"   
#             {conditions}
#         ORDER BY    
#             SLR.idx    
#     """

#     results1 = frappe.db.sql(query1, as_dict=True)
#     resDict = {}
#     unique_months = set()

#     if results1:
#         for row1 in results1:
#             group1 = row1['group']
#             category1 = row1['category']
            
#             query2 = f"""
#                 SELECT
#                     DATE_FORMAT(SL.date, '%b-%y') AS month,
#                     SLR.group,
#                     SLR.category,
#                     SLR.qty,
#                     SLR.plan AS planned,
#                     SLR.actual AS achieved,
#                     SLR.cum_planned,
#                     SLR.cum_actual AS cum_achieved,
#                     SL.month
#                 FROM
#                     `tabS5 Schedule Of Labour Requirement Detail` AS SLR
#                 INNER JOIN
#                     `tabS5 Schedule Of Labour Requirement` AS SL
#                 ON
#                     SLR.parent = SL.name     
#                 WHERE
#                     SLR.group = '{group1}' AND
#                     SLR.category = '{category1}' AND
#                     SL.workflow_state = "Authorized"   
#                     {conditions}
#                 ORDER BY
#                     SL.date    
#             """
#             results2 = frappe.db.sql(query2, as_dict=True)
#             for row2 in results2:
#                 category = row2['category']
#                 month = row2['month']
#                 qty = int(row2['qty'] or 0)
#                 planned = int(row2['planned'] or 0)
#                 achieved = int(row2['achieved'] or 0)
#                 cum_planned = int(row2['cum_planned'] or 0)
#                 cum_achieved = int(row2['cum_achieved'] or 0)

#                 unique_months.add(month)

#                 if group1 not in resDict:
#                     resDict[group1] = {}

#                 if category not in resDict[group1]:
#                     resDict[group1][category] = {}

#                 if month not in resDict[group1][category]:
#                     resDict[group1][category][month] = {
#                         'qty': 0,
#                         'planned': 0,
#                         'achieved': 0,
#                         'cum_planned': 0,
#                         'cum_achieved': 0
#                         # 'month': month
#                     }

#                 resDict[group1][category][month]['qty'] += qty
#                 resDict[group1][category][month]['planned'] += planned
#                 resDict[group1][category][month]['achieved'] += achieved
#                 resDict[group1][category][month]['cum_planned'] += cum_planned
#                 resDict[group1][category][month]['cum_achieved'] += cum_achieved

#     unique_months = sorted(unique_months)
#     formatted_result = []

#     for group, categories in resDict.items():
#         for category, months in categories.items():
#             row = {
#                 'group': group,
#                 'category': category
#             }
#             for month in unique_months:
#                 row[month] = months.get(month, {}).get('qty', 0)
#             formatted_result.append(row)

#     def add_total_row(label, key):
#         total_row = {'group': '', 'category': label}
#         for month in unique_months:
#             total_row[month] = sum(resDict[group][category][month].get(key, 0) for group in resDict for category in resDict[group] if month in resDict[group][category])
#         formatted_result.append(total_row)

#     add_total_row('TOTAL', 'qty')
#     add_total_row('PLANNED', 'planned')
#     add_total_row('ACHIEVED', 'achieved')
#     add_total_row('CUM PLANNED', 'cum_planned')
#     add_total_row('CUM ACHIEVED', 'cum_achieved')
#     add_total_row('Month', 'month')
    

#     frappe.log_error("cost family", formatted_result)
#     return formatted_result






# def get_data(filters):
#     data = []
#     conditions = ""

#     if filters.get("job_no"):
#         conditions += f" AND SL.job_no LIKE '{filters.get('job_no')}'"

#     query1 = f"""
#         SELECT
#             SLR.group,
#             SLR.category
#         FROM
#             `tabS5 Schedule Of Labour Requirement Detail` AS SLR
#         WHERE
#             1=1
#             {conditions}
#         ORDER BY    
#             SLR.idx    
#     """

#     results1 = frappe.db.sql(query1, as_dict=True)
#     resDict = {}
#     if results1:
#         for row1 in results1:
#             group1 = row1['group']
            
#             query2 = f"""
#                 SELECT
#                     DATE_FORMAT(SL.date, '%b-%y') AS month,
#                     SLR.group,
#                     SLR.category,
#                     SLR.qty,
#                     SLR.plan AS planned,
#                     SLR.actual AS achieved,
#                     SLR.cum_planned,
#                     SLR.cum_actual AS cum_achieved
#                 FROM
#                     `tabS5 Schedule Of Labour Requirement Detail` AS SLR
#                 INNER JOIN
#                     `tabS5 Schedule Of Labour Requirement` AS SL
#                 ON
#                     SLR.parent = SL.name     
#                 WHERE
#                     SLR.group = '{group1}'
#                     {conditions}
#                 ORDER BY
#                     SLR.idx    
#             """
#             results2 = frappe.db.sql(query2, as_dict=True)
#             for row2 in results2:
#                 category = row2['category']
#                 month = row2['month']
#                 qty = int(row2['qty'] or 0)
#                 planned = int(row2['planned'] or 0)
#                 achieved = int(row2['achieved'] or 0)
#                 cum_planned = int(row2['cum_planned'] or 0)
#                 cum_achieved = int(row2['cum_achieved'] or 0)

#                 if group1 not in resDict:
#                     resDict[group1] = {}

#                 if category not in resDict[group1]:
#                     resDict[group1][category] = {}

#                 if month not in resDict[group1][category]:
#                     resDict[group1][category][month] = {
#                         'qty': 0,
#                         'planned': 0,
#                         'achieved': 0,
#                         'cum_planned': 0,
#                         'cum_achieved': 0
#                     }

#                 resDict[group1][category][month]['qty'] += qty
#                 resDict[group1][category][month]['planned'] += planned
#                 resDict[group1][category][month]['achieved'] += achieved
#                 resDict[group1][category][month]['cum_planned'] += cum_planned
#                 resDict[group1][category][month]['cum_achieved'] += cum_achieved

#     formatted_result = []
#     unique_months = {month for group in resDict.values() for categories in group.values() for month in categories.keys()}
#     unique_months = sorted(unique_months)

#     for group, categories in resDict.items():
#         for category, months in categories.items():
#             row = {
#                 'group': group,
#                 'category': category
#             }
#             for month in unique_months:
#                 row[month] = months.get(month, {}).get('qty', 0)
#             row['planned'] = sum(months[month]['planned'] for month in months)
#             row['achieved'] = sum(months[month]['achieved'] for month in months)
#             row['cum_planned'] = sum(months[month]['cum_planned'] for month in months)
#             row['cum_achieved'] = sum(months[month]['cum_achieved'] for month in months)
#             formatted_result.append(row)

#     def add_total_row(label, key):
#         total_row = {'group': 'TOTAL', 'category': label}
#         for month in unique_months:
#             total_row[month] = sum(resDict[group][category][month].get(key, 0) for group in resDict for category in resDict[group] if month in resDict[group][category])
#         total_row['planned'] = sum(resDict[group][category][month].get('planned', 0) for group in resDict for category in resDict[group] for month in unique_months if month in resDict[group][category])
#         total_row['achieved'] = sum(resDict[group][category][month].get('achieved', 0) for group in resDict for category in resDict[group] for month in unique_months if month in resDict[group][category])
#         total_row['cum_planned'] = sum(resDict[group][category][month].get('cum_planned', 0) for group in resDict for category in resDict[group] for month in unique_months if month in resDict[group][category])
#         total_row['cum_achieved'] = sum(resDict[group][category][month].get('cum_achieved', 0) for group in resDict for category in resDict[group] for month in unique_months if month in resDict[group][category])
#         formatted_result.append(total_row)

#     add_total_row('QTY', 'qty')
#     add_total_row('PLANNED', 'planned')
#     add_total_row('ACHIEVED', 'achieved')
#     add_total_row('CUM PLANNED', 'cum_planned')
#     add_total_row('CUM ACHIEVED', 'cum_achieved')

#     frappe.log_error("cost family", formatted_result)
#     return formatted_result




































































# def get_data(filters):
#     data = []
#     conditions = ""
#     if filters.get("job_no"):
#         conditions += f" AND SLR.job_no LIKE '{filters.get('job_no')}'"

#     query1 = f"""
#         SELECT
#             SLR.group
#         FROM
#             `tabS5 Schedule Of Labour Requirement Detail` AS SLR
#         WHERE
#             1=1
#             {conditions}
       
#     """

#     results1 = frappe.db.sql(query1, as_dict=True)
#     if results1:
#         resDict = {}
#         for row1 in results1:
#             group1 = row1['group']
#             data.append({
#                 "group": row1['group'],
#             })
#             query2 = f"""
#                 SELECT
#                     DATE_FORMAT(SL.date, '%b-%y') AS month,
#                     SLR.group,
#                     SLR.category,
#                     SLR.qty,
#                     SLR.plan AS planned,
#                     SLR.actual AS achieved,
#                     SLR.cum_planned,
#                     SLR.cum_actual AS cum_achieved
#                 FROM
#                     `tabS5 Schedule Of Labour Requirement Detail` AS SLR
#                 INNER JOIN
#                     `tabS5 Schedule Of Labour Requirement` AS SL
#                 ON
#                     SLR.parent = SL.name     
#                 WHERE
#                     SLR.group = '{group1}'
#                     {conditions}
               
#             """
#             results2 = frappe.db.sql(query2, as_dict=True)
#             for row2 in results2:
#                 group2 = row2['group']
#                 frappe.log_error("group2",group2)
#                 category = row2['category']
#                 month = row2['month']
#                 qty = row2['qty']
#                 planned = row2['planned']
#                 achieved = row2['achieved']
#                 cum_planned = row2['cum_planned']
#                 cum_achieved = row2['cum_achieved']

#                 if category not in resDict:
#                     resDict[category] = {}
#                     resDict[group2] = {}
                    
#                 if month not in resDict[category]:
#                     resDict[category][month] = {
                        
#                         'qty': 0,
#                         'planned': 0,
#                         'achieved': 0,
#                         'cum_planned': 0,
#                         'cum_achieved': 0
#                     }

#                 resDict[category][month]['qty'] += int(qty)
#                 resDict[category][month]['planned'] += int(planned)
#                 resDict[category][month]['achieved'] += int(achieved)
#                 resDict[category][month]['cum_planned'] += int(cum_planned)
#                 resDict[category][month]['cum_achieved'] += int(cum_achieved)

#     formatted_result = []

#     for category, months in resDict.items():
     
#          for month, data in months.items():
#             row = {
#                 'category': category,
#                 'group': group2,
#                  month: data['qty']
#             }
#             frappe.log_error("row",row)
#             frappe.log_error("for",formatted_result)
#             formatted_result.append(row)

#     # Calculate total quantity for each month
#     total_row = {'category': 'TOTAL'}
#     unique_months = {month for v in resDict.values() for month in v.keys()}
#     for month in unique_months:
#         total_row[month] = str(sum(int(resDict[key][month]['qty']) for key in resDict.keys() if month in resDict[key]))

#     formatted_result.append(total_row)

#     planned_row = {'category': 'PLANNED'}
#     for month in unique_months:
#         planned_row[month] = str(sum(int(resDict[key][month]['planned']) for key in resDict.keys() if month in resDict[key]))

#     formatted_result.append(planned_row)

#     achieved_row = {'category': 'ACTUAL'}
#     for month in unique_months:
#         achieved_row[month] = str(sum(int(resDict[key][month]['achieved']) for key in resDict.keys() if month in resDict[key]))

#     formatted_result.append(achieved_row)

#     cum_planned_row = {'category': 'CUM PLANNED'}
#     for month in unique_months:
#         cum_planned_row[month] = str(sum(int(resDict[key][month]['cum_planned']) for key in resDict.keys() if month in resDict[key]))

#     formatted_result.append(cum_planned_row)

#     cum_achieved_row = {'category': 'CUM ACTUAL'}
#     for month in unique_months:
#         cum_achieved_row[month] = str(sum(int(resDict[key][month]['cum_achieved']) for key in resDict.keys() if month in resDict[key]))

#     formatted_result.append(cum_achieved_row)

#     frappe.log_error("cost family", formatted_result)
#     return formatted_result




# def get_data(filters):
#     data = []
#     conditions = ""
#     if filters.get("job_no"):
#         conditions += f" AND SLR.job_no LIKE '{filters.get('job_no')}'"

#     query1 = f"""
#         SELECT
#             SLR.group,
#             SLR.category
#         FROM
#             `tabS5 Schedule Of Labour Requirement Detail` AS SLR
#         WHERE
#             1=1
#             {conditions}
#     """

#     results1 = frappe.db.sql(query1, as_dict=True)
#     resDict = {}
#     if results1:
#         for row1 in results1:
#             group1 = row1['group']
#             data.append({
#                 "group": row1['group'],
#             })
#             query2 = f"""
#                 SELECT
#                     DATE_FORMAT(SL.date, '%b-%y') AS month,
#                     SLR.group,
#                     SLR.category,
#                     SLR.qty,
#                     SLR.plan AS planned,
#                     SLR.actual AS achieved,
#                     SLR.cum_planned,
#                     SLR.cum_actual AS cum_achieved
#                 FROM
#                     `tabS5 Schedule Of Labour Requirement Detail` AS SLR
#                 INNER JOIN
#                     `tabS5 Schedule Of Labour Requirement` AS SL
#                 ON
#                     SLR.parent = SL.name     
               
#                     {conditions}
#             """
#             results2 = frappe.db.sql(query2, as_dict=True)
#             for row2 in results2:
#                 group = row2['group']
#                 frappe.log_error("group2", group)
#                 category = row2['category']
#                 month = row2['month']
#                 qty = int(row2['qty'] or 0)  # Convert to int and handle None
#                 planned = int(row2['planned'] or 0)
#                 achieved = int(row2['achieved'] or 0)
#                 cum_planned = int(row2['cum_planned'] or 0)
#                 cum_achieved = int(row2['cum_achieved'] or 0)

#                 if category not in resDict:
#                     resDict[category] = {}

#                 if month not in resDict[category]:
#                     resDict[category][month] = {
#                         'qty': 0,
#                         'planned': 0,
#                         'achieved': 0,
#                         'cum_planned': 0,
#                         'cum_achieved': 0
#                     }

#                 resDict[category][month]['qty'] += qty
#                 resDict[category][month]['planned'] += planned
#                 resDict[category][month]['achieved'] += achieved
#                 resDict[category][month]['cum_planned'] += cum_planned
#                 resDict[category][month]['cum_achieved'] += cum_achieved

#     formatted_result = []

#     for category, months in resDict.items():
#         for month, data in months.items():
#             row = {
#                 'group': group,
#                 'category': category,
#                  month: data['qty'],
#                 # 'qty': data['qty'],
#                 'planned': data['planned'],
#                 'achieved': data['achieved'],
#                 'cum_planned': data['cum_planned'],
#                 'cum_achieved': data['cum_achieved']
#             }
#             formatted_result.append(row)

#     def add_total_row(label, key):
#         total_row = {'category': label}
#         for month in unique_months:
#             total_row[month] = sum(resDict[cat][month][key] for cat in resDict if month in resDict[cat])
#         formatted_result.append(total_row)

#     unique_months = {month for months in resDict.values() for month in months.keys()}

#     add_total_row('TOTAL', 'qty')
#     add_total_row('PLANNED', 'planned')
#     add_total_row('ACTUAL', 'achieved')
#     add_total_row('CUM PLANNED', 'cum_planned')
#     add_total_row('CUM ACTUAL', 'cum_achieved')

#     frappe.log_error("cost family", formatted_result)
#     return formatted_result