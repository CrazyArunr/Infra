
# # # Copyright (c) 2024, tridots and contributors
# # # For license information, please see license.txt

# # import frappe


# # def execute(filters=None):
# #     columns, data = get_columns(), get_data(filters)
# #     return columns, data

# # def get_columns():
# #     columns = [
# #          {
# #             "fieldname": "project_code",
# #             "fieldtype": "Data",
# #             "label": "Job No"
# # 		},
# #         {
# #             "fieldname": "month",
# #             "fieldtype": "Link",
# #             "options":"Months",
# #             "label": "Month"
# # 		},
# #         {
# #             "fieldname": "planned",
# #             "fieldtype": "Float",
# #             "label": "Planned"
# #         },
# #         {
# #             "fieldname": "achieved",
# #             "fieldtype": "Float",
# #             "label": "Achieved"
# #         },
# #         {
# #             "fieldname": "cum_planned",
# #             "fieldtype": "Float",
# #             "label": " CUM Planned"
# #         },
# #         {
# #             "fieldname": "cum_achieved",
# #             "fieldtype": "Float",
# #             "label": "CUM Achieved"
# #         },
       
       
# #     ]
# #     return columns

# # def get_data(filters):
# #     conditions = ""
# #     if filters.get("project_code"):
# #         conditions += f" AND SD.project_code like '{filters.get('project_code')}'"

    

# #     query = f"""
# #     SELECT
			
# #             SD.project_code,
# # 			SDC.month,
# #             SDC.planned,
# #             SDC.achieved,
# #             SDC.cum_planned,
# #             SDC.cum_achieved
# #     FROM
# #         `tabS8 Schedule Direct Cost Detail` AS SDC
# #     INNER JOIN
# #           `tabS8 Schedule Direct Cost`  AS SD 
# #     WHERE 
# #     1=1 
# #     ORDER BY
# #      SDC.idx   
# #     {conditions}
# #     """

# #     data = frappe.db.sql(query, as_dict=True)
# #     return data

#  {
#             "fieldname": "select",
#             "fieldtype": "Select",
#             "label": "Select",
#             "options": ["Material Request","Purchase Order", "Purchase Invoice"]
            
#             },
import frappe

def execute(filters=None):
    if filters.get("select") == "Material Request":
        columns = get_material_columns()
        data = get_material_data(filters)
    elif(filters.get("select") == "Purchase Order"):
        columns = get_purchase_columns()
        data = get_purchase_data(filters)
    else:
         columns = get_purchase_invoice_columns()
         data = get_purchase_invoice_data(filters)   
    return columns, data



def get_material_columns():
    columns = [
         {
            "fieldname": "job_code",
            "fieldtype": "Data",
            "label": "Job No"
		},
        {
            "fieldname": "month",
            "fieldtype": "Link",
            "options":"Months",
            "label": "Month"
		},
        {
            "fieldname": "planned",
            "fieldtype": "Float",
            "label": "Planned"
        },
        {
            "fieldname": "material_request_achieved",
            "fieldtype": "Float",
            "label": "Achieved"
        },
        {
            "fieldname": "cum_planned",
            "fieldtype": "Float",
            "label": " CUM Planned"
        },
        {
            "fieldname": "cum_achieved",
            "fieldtype": "Float",
            "label": "CUM Achieved"
        },
       
       
    ]
    return columns

def get_material_data(filters):
    conditions = ""
    if filters.get("job_code"):
        conditions += f" AND SDC.job_code like '{filters.get('job_code')}'"

    

    query = f"""
    SELECT
     SDC.job_code,
     SDCD.month,
     SDCD.planned,
     SDCD.material_request_achieved,
     SDCD.cum_planned,
     SDCD.cum_achieved
    FROM
      `tabS8 Schedule Direct Cost Detail` AS SDCD
    INNER JOIN
      `tabS8 Schedule Direct Cost` AS SDC 
    ON
      SDC.name = SDCD.parent
    WHERE
     SDC.workflow_state = "Authorized"     
    {conditions}
    """

    data = frappe.db.sql(query, as_dict=True)
    return data


def get_purchase_columns():
    columns = [
       { "fieldname": "job_no",
            "fieldtype": "Link",
            "options": "Job Register",
            "label": "Job No",
            "reqd": 1,
       },
        {
            "fieldname": "month",
            "fieldtype": "Link",
            "options":"Months",
            "label": "Month"
		},
        {
            "fieldname": "planned",
            "fieldtype": "Float",
            "label": "Planned"
        },
        {
            "fieldname": "purchase_order_achieved",
            "fieldtype": "Float",
            "label": "Achieved"
        },
        {
            "fieldname": "cum_planned",
            "fieldtype": "Float",
            "label": " CUM Planned"
        },
        {
            "fieldname": "cum_achieved",
            "fieldtype": "Float",
            "label": "CUM Achieved"
        },
       
       
    ]
    return columns

def get_purchase_data(filters):
    conditions = ""
    if filters.get("job_code"):
        conditions += f" AND SDC.job_code like '{filters.get('job_code')}'"

    

    query = f"""
    SELECT
     SDC.job_code,
     SDCD.month,
     SDCD.planned,
     SDCD.purchase_order_achieved,
     SDCD.cum_planned,
     SDCD.cum_achieved
    FROM
      `tabS8 Schedule Direct Cost Detail` AS SDCD
    INNER JOIN
      `tabS8 Schedule Direct Cost` AS SDC 
    ON
      SDC.name = SDCD.parent  
    WHERE
    SDC.workflow_state = "Authorized"    
    {conditions}
    """

    data = frappe.db.sql(query, as_dict=True)
    return data


def get_purchase_invoice_columns():
    columns = [
         {
            "fieldname": "job_code",
            "fieldtype": "Data",
            "label": "Job No"
		},
        {
            "fieldname": "month",
            "fieldtype": "Link",
            "options":"Months",
            "label": "Month"
		},
        {
            "fieldname": "planned",
            "fieldtype": "Float",
            "label": "Planned"
        },
        {
            "fieldname": "achieved",
            "fieldtype": "Float",
            "label": "Achieved"
        },
        {
            "fieldname": "cum_planned",
            "fieldtype": "Float",
            "label": " CUM Planned"
        },
        {
            "fieldname": "cum_achieved",
            "fieldtype": "Float",
            "label": "CUM Achieved"
        },
       
       
    ]
    return columns

def get_purchase_invoice_data(filters):
    conditions = ""
    if filters.get("job_code"):
        conditions += f" AND SDC.job_code like '{filters.get('job_code')}'"

    

    query = f"""
    SELECT
     SDC.job_code,
     SDCD.month,
     SDCD.planned,
     SDCD.purchase_order_achieved,
     SDCD.cum_planned,
     SDCD.cum_achieved
    FROM
      `tabS8 Schedule Direct Cost Detail` AS SDCD
    INNER JOIN
      `tabS8 Schedule Direct Cost` AS SDC 
    ON
      SDC.name = SDCD.parent 
    WHERE
      SDC.workflow_state = "Authorized"     
    {conditions}
    """

    data = frappe.db.sql(query, as_dict=True)
    return data