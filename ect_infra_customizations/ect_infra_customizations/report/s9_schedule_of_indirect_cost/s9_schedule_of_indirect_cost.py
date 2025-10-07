# # Copyright (c) 2024, tridots and contributors
# # For license information, please see license.txt



# import frappe

# def execute(filters=None):
#     columns, data = get_dynamic_columns(), get_data(filters)
#     return columns, data



# def get_dynamic_columns():
    
#     # months = frappe.db.sql_list("SELECT DISTINCT SID.month FROM `tabS9 Schedule Of Indirect Cost Detail` AS SID ORDER BY FIELD(SID.month, 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December')")
#     months = frappe.db.sql_list("""
#     SELECT DISTINCT DATE_FORMAT(SIDC.date, '%%b-%%y') AS formatted_date
#     FROM `tabS9 Schedule Of Indirect Cost Detail` AS SIDC
#     ORDER BY SIDC.date
# """)



  
#     columns = [
#         {   
#         "fieldname": "cost_family_code",
#         "fieldtype": "Link",
#         "options": "Cost Family Division",
#         "label": "Cost Family",
#         },
#     ]

    
#     for month in months:
#         column = {
#             "fieldname": f"{month}",
#             "fieldtype": "Int",
#             "label": month
#         }
#         columns.append(column)

#     return columns




# def get_data(filters):
#     conditions = ""
#     if filters.get("job_no"):
#         conditions += f" AND SID.job_no like '{filters.get('job_no')}'"
#     if filters.get("cost_family_code"):
#         conditions += f" AND SID.cost_family_code like '{filters.get('cost_family_code')}'"

#     query = f"""
#         SELECT
#             SID.cost_family_code,
#             DATE_FORMAT(SIDC.date, '%b-%y') AS month,
#             SIDC.amount,
#             SIDC.planned,
#             SIDC.achieved,
#             SIDC.cum_planned,
#             SIDC.cum_achieved
#         FROM
#             `tabS9 Schedule Of Indirect Cost Detail` AS SIDC
#         INNER JOIN
#             `tabS9 Schedule Of Indirect Cost` AS SID ON SIDC.parent = SID.name
#         WHERE
#             1=1
#             {conditions}
#     """

#     results = frappe.db.sql(query, as_dict=True)
#     frappe.log_error("ResData", results)

#     resDict = {}

#     for item in results:
#             cost_family_code = item['cost_family_code']
#             month = item['month']
#             amount = item['amount']
#             planned = item['planned']
#             achieved = item['achieved']
#             cum_planned = item['cum_planned']
#             cum_achieved = item['cum_achieved']

#             if cost_family_code not in resDict:
#                 resDict[cost_family_code] = {}

#             if month not in resDict[cost_family_code]:
#                 resDict[cost_family_code][month] = {
#                     'amount': 0,
#                     'planned': 0,
#                     'achieved': 0,
#                     'cum_planned': 0,
#                     'cum_achieved': 0
#                 }

#             resDict[cost_family_code][month]['amount'] += int(amount)
#             resDict[cost_family_code][month]['planned'] += int(planned)
#             resDict[cost_family_code][month]['achieved'] += int(achieved)
#             resDict[cost_family_code][month]['cum_planned'] += int(cum_planned)
#             resDict[cost_family_code][month]['cum_achieved'] += int(cum_achieved)

        
#     formatted_result = []

#     for cost_family_code, months in resDict.items():
#             row = {'cost_family_code': cost_family_code}
#             for month, data in months.items():
#                 row[month] = data['amount']
#             formatted_result.append(row)

      
#     total_row = {'cost_family_code': 'TOTAL'}
#     for month in set([m for v in resDict.values() for m in v.keys()]):
#             total_row[month] = str(sum(int(resDict[key].get(month, {'amount': 0})['amount']) for key in resDict.keys()))

#     formatted_result.append(total_row)

      
#     planned_row = {'cost_family_code': 'PLANNED'}
#     for month in set([m for v in resDict.values() for m in v.keys()]):
#             planned_row[month] = str(sum(int(resDict[key].get(month, {'planned': 0})['planned']) for key in resDict.keys()))

#     formatted_result.append(planned_row)

       
#     achieved_row = {'cost_family_code': 'ACHIEVED'}
#     for month in set([m for v in resDict.values() for m in v.keys()]):
#             achieved_row[month] = str(sum(int(resDict[key].get(month, {'achieved': 0})['achieved']) for key in resDict.keys()))

#     formatted_result.append(achieved_row)

        
#     cum_planned_row = {'cost_family_code': 'CUM PLANNED'}
#     for month in set([m for v in resDict.values() for m in v.keys()]):
#             cum_planned_row[month] = str(sum(int(resDict[key].get(month, {'cum_planned': 0})['cum_planned']) for key in resDict.keys()))

#     formatted_result.append(cum_planned_row)

       
#     cum_achieved_row = {'cost_family_code': 'CUM ACHIEVED'}
#     for month in set([m for v in resDict.values() for m in v.keys()]):
#             cum_achieved_row[month] = str(sum(int(resDict[key].get(month, {'cum_achieved': 0})['cum_achieved']) for key in resDict.keys()))

#     formatted_result.append(cum_achieved_row)

#     frappe.log_error("cost family", formatted_result)
#     return formatted_result








# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt
import frappe

def execute(filters=None):
    columns, data = get_dynamic_columns(), get_data(filters)
    return columns, data

def get_dynamic_columns():
    months = frappe.db.sql_list("""
        SELECT DISTINCT DATE_FORMAT(SIDC.date, '%%b-%%y') AS formatted_date
        FROM `tabS9 Schedule Of Indirect Cost Detail` AS SIDC
        ORDER BY SIDC.date
    """)
    
    columns = [
        {   
            "fieldname": "cost_family_code",
            "fieldtype": "Link",
            "options": "Cost Family Division",
            "label": "Cost Family",
        },
    ]
    
    for month in months:
        column = {
            "fieldname": f"{month}",
            "fieldtype": "Int",
            "label": month
        }
        columns.append(column)

    return columns

def get_static_data():
    return [
        {"cost_family_code": "CF017A001 : Staff Salaries and Benefits : Staff Salaries and Benefits : Staff Salaries and Benefits"},
        {"cost_family_code": "CF018A001 : Common Workmen at Site : Common Workmen at Site : Common Workmen at Site"},
        {"cost_family_code": "CF019A001 : Provident Funds and Other Funds : Provident Funds and Other Funds : Provident Funds and Other Funds"},
        {"cost_family_code": "CF020A001 : Welfare Expenses : Welfare Expenses : Welfare Expenses"},
        {"cost_family_code": "CF021A001 : Other Rates and Taxes : Other Rates and Taxes : Other Rates and Taxes"},
        {"cost_family_code": "CF022A001 : Power & Water : Power & Water : Power & Water"},
        {"cost_family_code": "CF023A001 : Packing & Forwarding : Packing & Forwarding : Packing & Forwarding"},
        {"cost_family_code": "CF024A001 : Travelling Expenses : Travelling Expenses : Travelling Expenses"},
        {"cost_family_code": "CF025A001 : Conveyance Expenses : Conveyance Expenses : Conveyance Expenses"},
        {"cost_family_code": "CF026A001 : Transport Expenses : Transport Expenses : Transport Expenses"},
        {"cost_family_code": "CF027A001 : Insurance : Insurance : Insurance"},
        {"cost_family_code": "CF028A001 : Bank Charges : Bank Charges : Bank Charges"},
        {"cost_family_code": "CF029A001 : Post & Telegraph : Post & Telegraph : Post & Telegraph"},
        {"cost_family_code": "CF030A001 : Printing & Stationery : Printing & Stationery : Printing & Stationery"},
        {"cost_family_code": "CF031A001 : Repairs & Maintenance : Repairs & Maintenance : Repairs & Maintenance"},
        {"cost_family_code": "CF032A001 : Sundries : Sundries : Sundries"},
        {"cost_family_code": "CF033A001 : Temporary Structure AND Furnitures & Fixtures (Project office & Labour Colony) : Temporary Structure AND Furnitures & Fixtures (Project office & Labour Colony) : Temporary Structure AND Furnitures & Fixtures (Project office & Labour Colony)"},
        {"cost_family_code": "CF034A001 : Professional Fees : Professional Fees : Professional Fees"},
        {"cost_family_code": "CF035A001 : Hire Charges Of Misc P & M : Hire Charges Of Misc P & M : Hire Charges Of Misc P & M"},
        {"cost_family_code": "CF036A001 : CSR : CSR : CSR"},
        {"cost_family_code": "CF037001 : General Electrical /Mechanical Materials : General Electrical /Mechanical Materials : General Electrical /Mechanical Materials"},
        {"cost_family_code": "CF038A001 : Contingency : Contingency : Contingency"},
        {"cost_family_code": "CF039A001 : Safety Expenses : Safety Expenses : Safety Expenses"},
        {"cost_family_code": "CF040A001 : Quality Inspection Test & Services : Quality Inspection Test & Services : Quality Inspection Test & Services"},
        {"cost_family_code": "CF041A001 : Quality Material : Quality Material : Quality Material"}
    ]

def get_data(filters):
    conditions = ""
    if filters.get("job_no"):
        conditions += f" AND SID.job_no = '{filters.get('job_no')}'"
    if filters.get("cost_family_code"):
        conditions += f" AND SID.cost_family_code = '{filters.get('cost_family_code')}'"

    query = f"""
        SELECT
            SID.job_no,
            SID.output AS cost_family_code,
            DATE_FORMAT(SIDC.date, '%b-%y') AS month,
            SIDC.amount AS total,
            SIDC.amount,
            SIDC.planned,
            SIDC.achieved,
            SIDC.cum_planned,
            SIDC.cum_achieved
        FROM
            `tabS9 Schedule Of Indirect Cost Detail` AS SIDC
        INNER JOIN
            `tabS9 Schedule Of Indirect Cost` AS SID ON SIDC.parent = SID.name
        WHERE
           SID.workflow_state = "Authorized"  
          {conditions}
    """

    results = frappe.db.sql(query, as_dict=True)
    frappe.log_error("ResData", results)

    resDict = {}
    for item in results:
        cost_family_code = item['cost_family_code']
        month = item['month']
        amount = int(item['amount'])
        planned = int(item['planned'])
        achieved = int(item['achieved'])
        cum_planned = int(item['cum_planned'])
        cum_achieved = int(item['cum_achieved'])

        if cost_family_code not in resDict:
            resDict[cost_family_code] = {}

        if month not in resDict[cost_family_code]:
            resDict[cost_family_code][month] = {
                'amount': 0,
                'planned': 0,
                'achieved': 0,
                'cum_planned': 0,
                'cum_achieved': 0
            }

        resDict[cost_family_code][month]['amount'] += amount
        resDict[cost_family_code][month]['planned'] += planned
        resDict[cost_family_code][month]['achieved'] += achieved
        resDict[cost_family_code][month]['cum_planned'] += cum_planned
        resDict[cost_family_code][month]['cum_achieved'] += cum_achieved

    formatted_result = []
    static_data = get_static_data()
    static_codes = [item['cost_family_code'] for item in static_data]

    for cost_family_code in static_codes:
        row = {'cost_family_code': cost_family_code}
        for month, data in resDict.get(cost_family_code, {}).items():
            row[month] = data['amount']
           
        formatted_result.append(row)
        # frappe.log_error("formated", formatted_result)

    
        total_row = {'cost_family_code': 'TOTAL'}
    for month in set([m for v in resDict.values() for m in v.keys()]):
            total_row[month] = str(sum(int(resDict[key].get(month, {'amount': 0})['amount']) for key in resDict.keys()))

    formatted_result.append(total_row)

      
    planned_row = {'cost_family_code': 'PLANNED'}
    for month in set([m for v in resDict.values() for m in v.keys()]):
            planned_row[month] = str(sum(int(resDict[key].get(month, {'planned': 0})['planned']) for key in resDict.keys()))

    formatted_result.append(planned_row)

       
    achieved_row = {'cost_family_code': 'ACHIEVED'}
    for month in set([m for v in resDict.values() for m in v.keys()]):
            achieved_row[month] = str(sum(int(resDict[key].get(month, {'achieved': 0})['achieved']) for key in resDict.keys()))

    formatted_result.append(achieved_row)

        
    cum_planned_row = {'cost_family_code': 'CUM PLANNED'}
    for month in set([m for v in resDict.values() for m in v.keys()]):
            cum_planned_row[month] = str(sum(int(resDict[key].get(month, {'cum_planned': 0})['cum_planned']) for key in resDict.keys()))

    formatted_result.append(cum_planned_row)

       
    cum_achieved_row = {'cost_family_code': 'CUM ACHIEVED'}
    for month in set([m for v in resDict.values() for m in v.keys()]):
            cum_achieved_row[month] = str(sum(int(resDict[key].get(month, {'cum_achieved': 0})['cum_achieved']) for key in resDict.keys()))

    formatted_result.append(cum_achieved_row)

    frappe.log_error("cost family", formatted_result)
    return formatted_result































































































