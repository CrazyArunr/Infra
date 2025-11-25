# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class SurplusQuantity(Document):
	pass
@frappe.whitelist()
def purchase_amount(item=None, warehouse=None):
    query = """
        SELECT
            POI.rate,
            POI.item_name
        FROM
            `tabPurchase Order Item` AS POI
        INNER JOIN
            `tabPurchase Order` AS PO
        ON
            PO.name = POI.parent
        WHERE
            POI.warehouse = %s AND POI.item_name = %s
        ORDER BY
            PO.creation DESC
        LIMIT 1;
    """
    results = frappe.db.sql(query, (warehouse, item), as_dict=True)
    if results:
        return results[0].rate
    else:
        return 0


@frappe.whitelist()
def get_items():
    query = """
        SELECT
            I.name
        FROM
            `tabItem` AS I
        WHERE
            I.is_stock_item = 1 OR I.is_fixed_asset = 1
    """
    items = frappe.db.sql(query, as_dict=True)
    
   
    names = [item['name'] for item in items]
    
    frappe.log_error("Filtered item names", names)
    return names




