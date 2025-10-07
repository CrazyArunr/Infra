# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe


def execute(filters=None):
    columns, data = get_columns(), get_data(filters)
    return columns, data

def get_columns():
    columns = [
        {
            "fieldname": "supplier",
            "fieldtype": "Link",
            "options": "Supplier",
            "label": "Vendor Code",
             "width":200
        },
        {
            "fieldname": "supplier_name",
            "fieldtype": "Data",
            "label": "Vendor Name",
             "width":200
        },
        {
            "fieldname": "supplier_address",
            "fieldtype": "Link",
            "options":"Address",
            "label": "Vendor Place",
             "width":200
        },
        {
            "fieldname": "item_code",
            "fieldtype": "Link",
             "options":"Item",
            "label": "Service Code",
             "width":200
        },
        {
            "fieldname": "work_name",
            "fieldtype": "Data",
            "label": "Service Description",
             "width":200
        },
        {
            "fieldname": "unit_short_form",
            "fieldtype": "Data",
            "label": "UOM Des",
             "width":200
        },
        {
            "fieldname": "custom_project_code",
            "fieldtype": "Data",
            "label": "Project/Site Code",
             "width":200
        },
        {
            "fieldname": "project_site_name",
            "fieldtype": "Data",
            "label": "Project/Site Name"
        },
        {
            "fieldname": "po_basic_rate",
            "fieldtype": "Data",
            "label": "WO Basic Rate",
             "width":200
        },
        {
            "fieldname": "po_net_rate",
            "fieldtype": "Data",
            "label": "WO Net Rate",
             "width":200
        },
        {
            "fieldname": "po_qty",
            "fieldtype": "Data",
            "label": "WO Qty",
             "width":200
        },
        {
            "fieldname": "po_amount",
            "fieldtype": "Float",
            "label": "WO Amount",
             "width":200
        },
       
    ]
    return columns

def get_data(filters):
    conditions = ""
    if filters.get("item_code"):
        conditions += f" AND POI.item_code like '{filters.get('item_code')}'"

    query = f"""
    SELECT
        PO.supplier,
        PO.supplier_name,
        PO.supplier_address,
        POI.item_code,
        SCC.work_name,
        SCC.unit_short_form,
        PO.custom_project_code,
        PO.custom_project_name AS project_site_name,
        POI.base_net_rate AS po_basic_rate,
        POI.base_net_rate * 1.18 AS po_net_rate,
        POI.qty AS po_qty,
        POI.qty * POI.base_net_rate * 1.18 AS po_amount,
        PO.name AS po_no,
        PO.transaction_date AS po_date
    FROM
        `tabPurchase Order` AS PO
    INNER JOIN
        `tabPurchase Order Item` AS POI ON POI.parent = PO.name
    INNER JOIN
        `tabItem` AS I ON I.item_code = POI.item_code
    INNER JOIN
        `tabService Code Creation` AS SCC ON SCC.service_code_generate = POI.item_code
    WHERE
        I.is_stock_item = "0" AND I.is_fixed_asset = "0" AND PO.custom_order_type = "Service Request"

        
        {conditions}    
    """
    data = frappe.db.sql(query, as_dict=True)
    return data

