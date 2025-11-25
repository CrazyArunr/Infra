# Copyright (c) 2024, tridots and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class CostFamilyCodeGenerate(Document):
	pass

@frappe.whitelist()
def value_filter():
    value = frappe.db.get_all('Cost Family Sub Division Name', fields=['link'])
    resList = []
    for each in value:
        if each:
            resList.append(each)
    return resList
