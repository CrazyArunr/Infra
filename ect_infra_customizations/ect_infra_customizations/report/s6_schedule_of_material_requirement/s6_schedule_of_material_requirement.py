import frappe

def execute(filters=None):
    columns = get_dynamic_columns()
    data = get_data(filters)
    return columns, data

def get_dynamic_columns():
    months = frappe.db.sql_list("""
        SELECT DISTINCT DATE_FORMAT(SMR.date, '%%b-%%y') AS formatted_date
        FROM `tabS6 Schedule Of Material Requirement` AS SMR
        ORDER BY SMR.date
    """)

    columns = [
        {
            "fieldname": "group",
            "fieldtype": "Data",
            "label": "Group",
            "width": 200
        },
        {
            "fieldname": "item",
            "fieldtype": "Data",
            "label": "Item",
            "width": 200
        },
        {
            "fieldname": "des",
            "fieldtype": "Data",
            "label": "DES",
            "width": 200
        },
        {
            "fieldname": "uom",
            "fieldtype": "Data",
            "label": "UOM",
            "width": 100
        },
        {
            "fieldname": "month",  
            "fieldtype": "Link",
            "label": "Month",
            "options": "Months",
            "width": 120
        },
        {
            "fieldname": "balance",
            "fieldtype": "Data",
            "label": "Balance",
            "width": 100
        },
        {
            "fieldname": "req",
            "fieldtype": "Data",
            "label": "Req",
            "width": 100
        },
    ]

    for month in months:
        column = {
            "fieldname": "qty",
            "fieldtype": "Data",
            "label": month,
            "width": 100
        }
        columns.append(column)

    return columns

def get_data(filters):
    conditions = ""
    if filters.get("job_no"):
        conditions += f" AND SMR.job_no like '{filters.get('job_no')}'"
    if filters.get("month"):
        conditions += f" AND SMR.month like '{filters.get('month')}'"

    data = []
    groups = set() 

    query1 = f"""
        SELECT
            SMRD.item,
            SMRD.group,
            SMR.job_no,
            SMR.month
        FROM
            `tabS6 Schedule Of Material Requirement Detail` AS SMRD
        INNER JOIN
            `tabS6 Schedule Of Material Requirement` AS SMR
        ON
            SMRD.parent = SMR.name
        WHERE
            SMR.workflow_state = "Authorized"
            {conditions}
        GROUP BY
            SMRD.group,
            SMRD.item
        ORDER BY
            SMRD.idx;
    """

    results1 = frappe.db.sql(query1, as_dict=True)
    if results1:
        for row1 in results1:
            group1 = row1['group']
            item1 = row1['item']
            
            if group1 not in groups:
                data.append({
                    "group": group1,
                })
                groups.add(group1)

            query2 = f"""
                SELECT
                    SMRD.group,
                    SMRD.item AS item,
                    "Planned" AS des,
                    SMRD.uom AS uom,
                    SMRD.plan AS qty,
                    SMRD.balance,
                    SMRD.req,
                    SMR.job_no,
                    SMR.month
                FROM
                    `tabS6 Schedule Of Material Requirement Detail` AS SMRD
                INNER JOIN
                    `tabS6 Schedule Of Material Requirement` AS SMR ON SMRD.parent = SMR.name
                WHERE
                    SMRD.group = '{group1}' 
                    AND SMRD.item = '{item1}' 
                    AND SMR.workflow_state = "Authorized" 
                    {conditions}
                GROUP BY
                    SMRD.group,
                    SMRD.item
                ORDER BY
                    SMRD.idx;
            """

            results2 = frappe.db.sql(query2, as_dict=True)
            for row2 in results2:
                data.append({
                    "item": row2['item'],
                    "des": row2['des'],
                    "uom": row2['uom'],
                    "qty": row2['qty'],
                    "balance": row2['balance'],
                    "req": row2['req'],
                    "month": row2['month'] 
                })

            query3 = f"""
                SELECT
                    SMRD.group,
                    SMRD.item AS item,
                    "Actual" AS des,
                    SMRD.uom AS uom,
                    SMRD.plan AS qty,
                    SMRD.balance,
                    SMRD.req,
                    SMR.job_no,
                    SMR.month
                FROM
                    `tabS6 Schedule Of Material Requirement Detail` AS SMRD
                INNER JOIN
                    `tabS6 Schedule Of Material Requirement` AS SMR ON SMRD.parent = SMR.name 
                WHERE
                    SMRD.group = '{group1}' 
                    AND SMRD.item = '{item1}' 
                    AND SMR.workflow_state = "Authorized" 
                    {conditions}
                GROUP BY
                    SMRD.group, SMRD.item    
                ORDER BY    
                    SMRD.idx 
            """

            results3 = frappe.db.sql(query3, as_dict=True)
            for row3 in results3:
                data.append({
                    "item": row3['item'],
                    "des": row3['des'],
                    "uom": row3['uom'],
                    "qty": row3['qty'],
                    "balance": row3['balance'],
                    "req": row3['req'],
                    "month": row3['month']
                })

    return data




# import frappe

# def execute(filters=None):
#   columns = get_dynamic_columns()
#   data = get_data(filters)

  
#   return columns, data

# def get_dynamic_columns():
#   months = frappe.db.sql_list("""
#      SELECT DISTINCT DATE_FORMAT(SMR.date, '%%b-%%y') AS formatted_date
#      FROM `tabS6 Schedule Of Material Requirement` AS SMR
#      ORDER BY SMR.date
#   """)

#   columns = [
#       {
#       "fieldname": "group",
#       "fieldtype": "Data",
#       "label": "Group",
#        "width":200
#     },
#     {
#       "fieldname": "item",
#       "fieldtype": "Data",
#       "label": "Item",
#        "width":200
#     },
#     {
#       "fieldname": "des",
#       "fieldtype": "Data",
#       "label": "DES",
#        "width":200
#     },
#     {
#       "fieldname": "uom",
#       "fieldtype": "Data",
#       "label": "UOM",
#        "width":100
#     },
   
#       {
#       "fieldname": "balance",
#       "fieldtype": "Data",
#       "label": "Balance",
#        "width":100
#     },
#        {
#       "fieldname": "req",
#       "fieldtype": "Data",
#       "label": "Req",
#        "width":100
#     },
#   ]

#   for month in months:
#     column = {
#       "fieldname": "qty",
#       "fieldtype": "Data",
#       "label": month,
#        "width":100
#     }
#     columns.append(column)

#   return columns

# def get_data(filters):
#     conditions = ""
#     if filters.get("job_no"):
#         conditions += f" AND SMR.job_no like '{filters.get('job_no')}'"
    
    
    
#     data = []
#     groups = set() 

#     query1 = f"""
#         SELECT
#             SMRD.item,
#             SMRD.group,
#             SMR.job_no,
#             SMR.month
#         FROM
#             `tabS6 Schedule Of Material Requirement Detail` AS SMRD
#         INNER JOIN
#             `tabS6 Schedule Of Material Requirement` AS SMR
#         ON
#             SMRD.parent = SMR.name
#         WHERE
#             SMR.workflow_state = "Authorized"
#            {conditions}
#         GROUP BY
#             SMRD.group,
#             SMRD.item
#         ORDER BY
#             SMRD.idx;


#     """

#     results1 = frappe.db.sql(query1, as_dict=True)
#     if results1:
#         for row1 in results1:
#             group1 = row1['group']
#             item1 = row1['item']
            
#             if group1 not in groups:
#                 data.append({
#                     "group": group1,
#                 })
#                 groups.add(group1)

#             query2 = f"""
#               SELECT
#                 SMRD.group,
#                 SMRD.item AS item,
#                 "Planned" AS des,
#                 SMRD.uom AS uom,
#                 SMRD.plan AS qty,
#                 SMRD.balance,
#                 SMRD.req,
#                 SMR.job_no,
#                  SMR.month
#             FROM
#                 `tabS6 Schedule Of Material Requirement Detail` AS SMRD
#             INNER JOIN
#                 `tabS6 Schedule Of Material Requirement` AS SMR ON SMRD.parent = SMR.name
#             WHERE
#                 SMRD.group = '{group1}' 
#                 AND SMRD.item = '{item1}' 
#                 AND SMR.workflow_state = "Authorized" 
#                 {conditions}
#             GROUP BY
#                 SMRD.group,
#                 SMRD.item
#             ORDER BY
#                 SMRD.idx;
   
#             """

#             results2 = frappe.db.sql(query2, as_dict=True)
#             for row2 in results2:
#                 data.append({
#                     "item": row2['item'],
#                     "des": row2['des'],
#                     "uom": row2['uom'],
#                     "qty": row2['qty'],
#                     "balance": row2['balance'],
#                     "req": row2['req']
#                 })

#             query3 = f"""
#                 SELECT
#                     SMRD.group,
#                     SMRD.item AS item,
#                     "Actual" AS des,
#                     SMRD.uom AS uom,
#                     SMRD.plan AS qty,
#                     SMRD.balance,
#                     SMRD.req,
#                     SMR.job_no,
#                     SMR.month
#                 FROM
#                     `tabS6 Schedule Of Material Requirement Detail` AS SMRD
#                 INNER JOIN
#                     `tabS6 Schedule Of Material Requirement` AS SMR ON SMRD.parent = SMR.name 
#                WHERE
#                 SMRD.group = '{group1}' 
#                 AND SMRD.item = '{item1}' 
#                 AND SMR.workflow_state = "Authorized" 
#                 {conditions}
#                 GROUP BY
#                 SMRD.group,SMRD.item    
#                 ORDER BY    
#                     SMRD.idx 
#             """

#             results3 = frappe.db.sql(query3, as_dict=True)
#             for row3 in results3:
#                 data.append({
#                     "item": row3['item'],
#                     "des": row3['des'],
#                     "uom": row3['uom'],
#                     "qty": row3['qty'],
#                     "balance": row3['balance'],
#                     "req": row3['req']
#                 })

#     return data


  
  

# def get_data():
#     data = []

#     query1 = """
#         SELECT
#             SMRD.group,
#             SMRD.item
#         FROM
#             `tabS6 Schedule Of Material Requirement Detail` AS SMRD
#         INNER JOIN
#             `tabS6 Schedule Of Material Requirement` AS SMR ON SMRD.parent = SMR.name
#         WHERE
#             1=1
#         ORDER BY
#             SMRD.idx 
            
#     """

#     results1 = frappe.db.sql(query1, as_dict=True)
#     if results1:
#         for row1 in results1:
#             group1 = row1['group']
#             item1 = row1 ['item']
#             data.append({
# 				  "group": row1['group'],
      
# 			 })
#             query2 = f"""
#                 SELECT
#                     SMRD.group,
#                     SMRD.item AS item,
#                     "Planned" AS des,
#                     SMRD.uom AS uom,
#                     SMRD.plan As qty,
#                     SMRD.balance,
#                     SMRD.req
                   
#                 FROM
#                     `tabS6 Schedule Of Material Requirement Detail` AS SMRD
#                 INNER JOIN
#                     `tabS6 Schedule Of Material Requirement` AS SMR ON SMRD.parent = SMR.name
#                 WHERE
#                     SMRD.group = '{group1}' AND SMRD.item = '{item1}'
#                 ORDER BY
#                  SMRD.idx    
#             """

#             results2 = frappe.db.sql(query2, as_dict=True)
#             for row2 in results2:
#                 group1 = row1['group']
#                 data.append({
                   
                   
#                     "item": row2['item'],
#                     "des": row2['des'],
#                     "uom": row2['uom'],
#                     "qty": row2['qty'],
#                     "balance": row2['balance'],
#                     "req": row2['req']
#                 })
                
#             query3 = f"""
#                 SELECT
#                     SMRD.group,
#                     SMRD.item AS item,
#                     "Actual" AS des,
#                     SMRD.uom AS uom,
#                     SMRD.plan As qty,
#                     SMRD.balance,
#                     SMRD.req
#                 FROM
#                     `tabS6 Schedule Of Material Requirement Detail` AS SMRD
#                 INNER JOIN
#                     `tabS6 Schedule Of Material Requirement` AS SMR ON SMRD.parent = SMR.name
#                 WHERE
#                       SMRD.group = '{group1}' AND SMRD.item = '{item1}'
#                 ORDER BY    
#                 SMRD.idx 
#             """

#             results2 = frappe.db.sql(query3, as_dict=True)
#             for row2 in results2:    
#              data.append({
                  
#                     "item": row2['item'],
#                     "des": row2['des'],
#                     "uom": row2['uom'],
#                     "qty": row2['qty'],
#                     "balance": row2['balance'],
#                     "req": row2['req']
#                 })

#     return data