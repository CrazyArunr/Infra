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
            "label": "Vendor Code"
        },
        {
            "fieldname": "supplier_name",
            "fieldtype": "Data",
            "label": "Vendor Name"
        },
        {
            "fieldname": "supplier_address",
            "fieldtype": "Link",
            "options":"Address",
            "label": "Vendor Place"
        },
        {
            "fieldname": "item_code",
            "fieldtype": "Link",
             "options":"Item",
            "label": "Material Code"
        },
        {
            "fieldname": "item_name",
            "fieldtype": "Data",
            "label": "Material Description"
        },
        {
            "fieldname": "uom_des",
            "fieldtype": "Data",
            "label": "UOM Des"
        },
        {
            "fieldname": "project_site_code",
            "fieldtype": "Data",
            "label": "Project/Site Code"
        },
        {
            "fieldname": "project_site_name",
            "fieldtype": "Data",
            "label": "Project/Site Name"
        },
        {
            "fieldname": "po_basic_rate",
            "fieldtype": "Data",
            "label": "PO Basic Rate"
        },
        {
            "fieldname": "po_net_rate",
            "fieldtype": "Data",
            "label": "PO Net Rate"
        },
        {
            "fieldname": "po_qty",
            "fieldtype": "Data",
            "label": "PO Qty"
        },
        {
            "fieldname": "po_amount",
            "fieldtype": "Float",
            "label": "PO Amount"
        },
        {
            "fieldname": "po_no",
            "fieldtype": "Link",
            "options":"Purchase Order",
            "label": "PO NO"
        },
        {
            "fieldname": "po_date",
            "fieldtype": "Data",
            "label": "PO Date"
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
    POI.item_name,
    PO.custom_project_code AS project_site_code,
    PO.custom_project_name AS project_site_name,
    SUM(POI.base_net_rate) AS po_basic_rate,
    SUM(POI.base_net_rate*1.18) AS po_net_rate,
    SUM(POI.qty) AS po_qty,
    SUM(POI.qty*POI.base_net_rate*1.18) AS po_amount,
    PO.name AS po_no,
    PO.transaction_date AS po_date
FROM
    `tabPurchase Order` AS PO
INNER JOIN
    `tabPurchase Order Item` AS POI
ON
    POI.parent = PO.name
INNER JOIN  
     `tabItem` AS I
ON
    I.item_code = POI.item_code
WHERE
   I.is_stock_item = "1" {conditions} 
GROUP BY
    POI.item_code,PO.name   
ORDER BY
    POI.idx         
    """
    data = frappe.db.sql(query, as_dict=True)
    return data
