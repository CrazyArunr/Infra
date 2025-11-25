import frappe

def execute(filters=None):
    columns = get_columns()
    data = get_data(filters)
    return columns, data

def get_columns():
    columns = [
        {
            "fieldname": "service_code_generate",
            "fieldtype": "Link",
            "options": "Service Code Creation",
            "label": "Service Code Generate",
            "width":200
        },
        {
            "fieldname": "final_output",
            "fieldtype": "Small Text",
            "label": "Service Description",
            "width":200
        },
         {
            "fieldname": "unit_short_form",
            "fieldtype": "Data",
            "label": "UOM Desc",
            "width":200
        },
        {
            "fieldname": "nature_of_work",
            "fieldtype": "Link",
            "options": "Nature Of Work",
            "label": "Nature Of Work",
            "width":200
        },
        {
            "fieldname": "service_group_code",
            "fieldtype": "Data",
            "label": "Service Group Desc",
            "width":200
        },
        {
            "fieldname": "service_group",
            "fieldtype": "Link",
            "options": "Service Group",
            "label": "Service Group Code",
            "width":200
        },
        {
            "fieldname": "status",
            "fieldtype": "Select",
            "label": "Service Status",
            "options":["Active","Inactive"],
            "width":200
        },
        {
            "fieldname": "last_purchase_rate",
            "fieldtype": "Data",
            "label": "Last WO Net Rate",
            "width":200
        },
        {
            "fieldname": "custom_supplier_detail",
            "fieldtype": "Small Text",
            "label": "No Of Vendors",
            "width":200
        },
        {
            "fieldname": "creation",
            "fieldtype": "Data",
            "label": "Created On",
            "width":200
        },
    ]
    return columns

def get_data(filters):
    conditions = ""
    if filters.get("service_group"):
        conditions += f" AND SCC.service_group = '{filters.get('service_group')}'"
    if filters.get("nature_of_work"):
        conditions += f" AND SCC.nature_of_work = '{filters.get('nature_of_work')}'"

    query = f"""
        SELECT
            SCC.service_code_generate,
            SCC.final_output,
            SCC.unit_short_form,
            SCC.nature_of_work,
            SCC.service_group_code,
            SCC.service_group,
            SCC.status,
            I.last_purchase_rate,
            I.custom_supplier_detail,
            POI.creation
            
            
        FROM
            `tabService Code Creation` AS SCC
        INNER JOIN 
           `tabItem` AS I
        ON
          I.custom_service_code = SCC.service_code_generate
       INNER JOIN
        `tabPurchase Order Item` AS POI ON POI.item_code = I.item_code 
          
        WHERE 1=1 
        {conditions}
    """

    data = frappe.db.sql(query, as_dict=True)
    return data
